/**
 * AETHER-VJ: Compiled Standalone Production Bundle (file:// & http:// compatible)
 * Generated from modular source files in /js
 */
(function() {
'use strict';

// ==================== MODULE: js/palettes.js ====================
/**
 * AETHER-VJ: Curated Cosine Gradient Palettes (Inigo Quilez Mathematical Model)
 * Formula: color(t) = a + b * cos(6.28318 * (c * t + d))
 * Designed for high-contrast LED walls, laser projection, and Resolume luma/alpha keying.
 */
const PALETTES = [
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
function interpolatePalette(palA, palB, mix, outA, outB, outC, outD) {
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
function samplePaletteHex(paletteIndex, t) {
  const p = PALETTES[paletteIndex] || PALETTES[0];
  const TAU = 6.28318530718;
  const r = Math.min(255, Math.max(0, Math.round((p.a[0] + p.b[0] * Math.cos(TAU * (p.c[0] * t + p.d[0]))) * 255)));
  const g = Math.min(255, Math.max(0, Math.round((p.a[1] + p.b[1] * Math.cos(TAU * (p.c[1] * t + p.d[1]))) * 255)));
  const b = Math.min(255, Math.max(0, Math.round((p.a[2] + p.b[2] * Math.cos(TAU * (p.c[2] * t + p.d[2]))) * 255)));
  return `rgb(${r}, ${g}, ${b})`;
}


// ==================== MODULE: js/state_extra.js ====================
/**
 * AETHER-VJ: Extra Generator Catalog & Art Profiles (Indices 120..199, Banks P..Y)
 * Brings total procedural loops from 120 to 200 across 25 thematic families.
 */
const EXTRA_GENERATORS_200 = [
  // BANK P (120..127) [NEO]: NEÓN & ESPEJOS INFINITOS
  { id: 120, bank: 'NEO', code: 'NEO-121', name: 'ESPEJO INFINITO NEÓN', shortName: 'ESPEJO NEÓN', category: 'NEÓN / ESPEJO', description: 'Marcos de neón concéntricos hundiéndose en túnel espejo infinito.' },
  { id: 121, bank: 'NEO', code: 'NEO-122', name: 'ARCOS NEÓN SUELO HÚMEDO', shortName: 'ARCOS HÚMEDOS', category: 'NEÓN / REFLEJO', description: 'Arcos neón reflejados sobre suelo negro brillante con ondas.' },
  { id: 122, bank: 'NEO', code: 'NEO-123', name: 'BARRAS NEÓN CRUZADAS 3D', shortName: 'TUBOS CRUZADOS', category: 'NEÓN / BEAT', description: 'Barras diagonales 3D alternando 2 colores al beat con sombra.' },
  { id: 123, bank: 'NEO', code: 'NEO-124', name: 'ESPEJO ROMBOS MORFEADOS', shortName: 'ESPEJO MORPH', category: 'NEÓN / MORPH', description: 'Portales espejo cambiando de rombo a triángulo, cuadrado y círculo.' },
  { id: 124, bank: 'NEO', code: 'NEO-125', name: 'ESCALERA LUMINOSA 3D', shortName: 'ESCALERA NEÓN', category: 'NEÓN / 3D', description: 'Peldaños arquitectónicos en descenso con filo luminoso neón.' },
  { id: 125, bank: 'NEO', code: 'NEO-126', name: 'CÚPULA GEODÉSICA NEÓN', shortName: 'CÚPULA NEÓN', category: 'NEÓN / ESFERA', description: 'Esfera de meridianos y paralelos neón girando en 3D.' },
  { id: 126, bank: 'NEO', code: 'NEO-127', name: 'DOBLE MARCO BEAT', shortName: 'DOBLE MARCO BEAT', category: 'NEÓN / BEAT', description: 'Marcos rectangulares alternando bordes horizontales y verticales.' },
  { id: 127, bank: 'NEO', code: 'NEO-128', name: 'CINTAS ESCULPIDAS NEÓN', shortName: 'CINTAS NEÓN', category: 'NEÓN / FLUJO', description: 'Curvas escultóricas de tubo de cristal neón ondulando en capas.' },

  // BANK Q (128..135) [LAS]: LÁSERES 3D & ABANICOS DE ESCENARIO
  { id: 128, bank: 'LAS', code: 'LAS-129', name: 'DOBLE ABANICO LÁSER', shortName: 'ABANICO LÁSER X2', category: 'LÁSER / ESCENARIO', description: 'Dos proyectores láser superiores barriendo haces cruzados.' },
  { id: 129, bank: 'LAS', code: 'LAS-130', name: 'PIRÁMIDE LÁSER 3D', shortName: 'PIRÁMIDE LÁSER', category: 'LÁSER / 3D', description: 'Jaula piramidal 3D proyectada en haces láser rotatorios.' },
  { id: 130, bank: 'LAS', code: 'LAS-131', name: 'CORTINA LÁSER AL BEAT', shortName: 'CORTINA LÁSER', category: 'LÁSER / BEAT', description: 'Cortina de rayos paralelos alternando 2 colores cada beat.' },
  { id: 131, bank: 'LAS', code: 'LAS-132', name: 'LÁSER LÍQUIDO HORIZONTE', shortName: 'LIQUID SKY', category: 'LÁSER / ONDA', description: 'Manto horizontal de láser club ondulando sobre el público.' },
  { id: 132, bank: 'LAS', code: 'LAS-133', name: '4 CAÑONES DE ESQUINA', shortName: 'QUAD LÁSER', category: 'LÁSER / RIG', description: 'Cuatro cañones láser desde las esquinas cruzando geometría.' },
  { id: 133, bank: 'LAS', code: 'LAS-134', name: 'ESTRELLA VOLUMÉTRICA', shortName: 'ESTRELLA LÁSER', category: 'LÁSER / HAZ', description: 'Estrella radial cortando neblina oscura de discoteca.' },
  { id: 134, bank: 'LAS', code: 'LAS-135', name: 'TÚNEL OCTÁGONOS LÁSER', shortName: 'OCTÁGONO LÁSER', category: 'LÁSER / TÚNEL', description: 'Octágonos láser afilados avanzando hacia cámara.' },
  { id: 135, bank: 'LAS', code: 'LAS-136', name: 'RED LÁSER & PUNTOS', shortName: 'RED NODOS LÁSER', category: 'LÁSER / PUNTOS', description: 'Haces láser conectando nodos brillantes en movimiento.' },

  // BANK R (136..143) [CYB]: TÚNELES CYBER & PORTALES 3D
  { id: 136, bank: 'CYB', code: 'CYB-137', name: 'CORREDOR CUADRADO V2', shortName: 'PASILLO CYBER', category: 'CYBER / TÚNEL', description: 'Pasillo cuadrado escalonado con costillas metálicas y neón.' },
  { id: 137, bank: 'CYB', code: 'CYB-138', name: 'BÓVEDA TRIANGULAR 3D', shortName: 'BÓVEDA TRIÁNGULO', category: 'CYBER / TÚNEL', description: 'Túnel triangular contrarrotante con neblina de profundidad.' },
  { id: 138, bank: 'CYB', code: 'CYB-139', name: 'TÚNEL PANAL HEXAGONAL', shortName: 'PANAL CYBER', category: 'CYBER / HEX', description: 'Túnel hexagonal con pulsos de datos recorriendo los bordes.' },
  { id: 139, bank: 'CYB', code: 'CYB-140', name: 'ANILLOS CROMO INFINITOS', shortName: 'ANILLOS CROMO', category: 'CYBER / METÁLICO', description: 'Anillos biselados metálicos con reflejos bicolor continuos.' },
  { id: 140, bank: 'CYB', code: 'CYB-141', name: 'PORTAL ROMBO + CUADRADO', shortName: 'PORTAL DOBLE', category: 'CYBER / PORTAL', description: 'Marcos alternos de rombo y cuadrado en giro opuesto.' },
  { id: 141, bank: 'CYB', code: 'CYB-142', name: 'TUBO DE BARRAS AL BEAT', shortName: 'TUBO LÍNEAS BEAT', category: 'CYBER / BEAT', description: 'Túnel formado por barras paralelas alternando 2 colores.' },
  { id: 142, bank: 'CYB', code: 'CYB-143', name: 'VÓRTICE DE VENTANAS', shortName: 'VÓRTICE VENTANAS', category: 'CYBER / ÓPTICO', description: 'Rejilla arquitectónica de ventanas en espiral profunda.' },
  { id: 143, bank: 'CYB', code: 'CYB-144', name: 'ANILLOS STARGATE 3D', shortName: 'STARGATE 3D', category: 'CYBER / PORTAL', description: 'Aros giratorios con segmentos iluminados estilo portal.' },

  // BANK S (144..151) [PRZ]: PRISMAS & FIGURAS 3D COLOR
  { id: 144, bank: 'PRZ', code: 'PRZ-145', name: 'OLA DE CUBOS 3D COLOR', shortName: 'CUBOS OLA 3D', category: '3D COLOR / CUBOS', description: 'Malla de cubos biselados de colores subiendo en ola con sombra.' },
  { id: 145, bank: 'PRZ', code: 'PRZ-146', name: 'MURO PIRÁMIDES 3D', shortName: 'PIRÁMIDES 3D', category: '3D COLOR / PRISMA', description: 'Caleidoscopio de pirámides facetadas con luces cambiantes.' },
  { id: 146, bank: 'PRZ', code: 'PRZ-147', name: 'CRISTALES JOYA COLOR', shortName: 'JOYAS CRISTAL', category: '3D COLOR / CRISTAL', description: 'Hexágonos traslúcidos superpuestos con reflejo biselado.' },
  { id: 147, bank: 'PRZ', code: 'PRZ-148', name: 'PISTONES MULTIFORMA 3D', shortName: 'PISTONES MORPH', category: '3D COLOR / MORPH', description: 'Columnas de formas que mutan de rombo a triángulo, cuadro y círculo.' },
  { id: 148, bank: 'PRZ', code: 'PRZ-149', name: 'TÓTEMS GIRATORIOS 3D', shortName: 'TÓTEMS COLOR', category: '3D COLOR / PILAR', description: 'Pilares verticales 3D girando en ola de fase con sombras.' },
  { id: 149, bank: 'PRZ', code: 'PRZ-150', name: 'CINTA ISOMÉTRICA 3D', shortName: 'CINTA ISO 3D', category: '3D COLOR / ISO', description: 'Bandas deslizantes de bloques isométricos de colores vivos.' },
  { id: 150, bank: 'PRZ', code: 'PRZ-151', name: 'DIAMANTE FACETADO 3D', shortName: 'DIAMANTE JOYA', category: '3D COLOR / GEM', description: 'Gran gema central rotatoria refractando tonos de paleta.' },
  { id: 151, bank: 'PRZ', code: 'PRZ-152', name: 'MURO ORIGAMI EN 3D', shortName: 'ORIGAMI 3D', category: '3D COLOR / TRI', description: 'Pared triangular plegada iluminada por barridos de color.' },

  // BANK T (152..159) [DOT]: JUEGOS DE PUNTOS, ESFERAS & MATRICES LED
  { id: 152, bank: 'DOT', code: 'DOT-153', name: 'ESFERA 3D DE PUNTOS', shortName: 'ESFERA PUNTOS 3D', category: 'PUNTOS / 3D', description: 'Globo giratorio formado por perlas LED con profundidad.' },
  { id: 153, bank: 'DOT', code: 'DOT-154', name: 'OCÉANO DE PUNTOS 3D', shortName: 'OCÉANO PUNTOS', category: 'PUNTOS / ONDA', description: 'Terreno en perspectiva de puntos brillando como olas.' },
  { id: 154, bank: 'DOT', code: 'DOT-155', name: 'PUNTOS ↔ CONSTELACIÓN', shortName: 'PUNTOS A LÍNEAS', category: 'PUNTOS / MORPH', description: 'Puntos que se estiran y conectan formando líneas luminosas.' },
  { id: 155, bank: 'DOT', code: 'DOT-156', name: 'CASCADA PUNTOS DISCO', shortName: 'CASCADA DISCO', category: 'PUNTOS / DISCO', description: 'Columnas verticales de puntos LED cayendo con destellos.' },
  { id: 156, bank: 'DOT', code: 'DOT-157', name: 'DOBLE ESPIRAL PUNTOS', shortName: 'ESPIRAL PUNTOS', category: 'PUNTOS / ESPIRAL', description: 'Dos brazos galácticos de puntos brillantes girando.' },
  { id: 157, bank: 'DOT', code: 'DOT-158', name: 'ESFERAS CROMO ONDA', shortName: 'ESFERAS CROMO', category: 'PUNTOS / 3D', description: 'Malla de bolas metálicas brillando en ondas radiales.' },
  { id: 158, bank: 'DOT', code: 'DOT-159', name: 'ANILLOS ORBITALES LED', shortName: 'ÓRBITAS PUNTOS', category: 'PUNTOS / ÓRBITA', description: 'Aros planetarios inclinados hechos de cuentas luminosas.' },
  { id: 159, bank: 'DOT', code: 'DOT-160', name: 'ECUALIZADOR PUNTOS', shortName: 'MATRIZ EQ ESPEJO', category: 'PUNTOS / ESPEJO', description: 'Matriz LED de puntos con reflejo espejo inferior en ondas.' },

  // BANK U (160..167) [STR]: PARTÍCULAS, COMETAS & LLUVIA DE SPARKS
  { id: 160, bank: 'STR', code: 'STR-161', name: 'LLUVIA DE METEORITOS', shortName: 'METEORITOS', category: 'SPARKS / COMETA', description: 'Cometas diagonales con estelas brillantes de polvo estelar.' },
  { id: 161, bank: 'STR', code: 'STR-162', name: 'EXPLOSIÓN RADIAL SPARKS', shortName: 'ESTALLIDO SPARKS', category: 'SPARKS / RADIAL', description: 'Chispas doradas y de color saliendo disparadas desde el centro.' },
  { id: 162, bank: 'STR', code: 'STR-163', name: 'BRASAS ASCENDENTES', shortName: 'BRASAS FLOTANTES', category: 'PARTÍCULAS / FUEGO', description: 'Ascuas y chispas flotando hacia arriba con turbulencia.' },
  { id: 163, bank: 'STR', code: 'STR-164', name: 'ÓRBITA DE DOS COMETAS', shortName: 'DOBLE COMETA', category: 'SPARKS / ÓRBITA', description: 'Dos cometas girando en elipse dejando rastro de chispas.' },
  { id: 164, bank: 'STR', code: 'STR-165', name: 'GALAXIA ESPIRAL 3D', shortName: 'GALAXIA 3D', category: 'PARTÍCULAS / ESPACIO', description: 'Galaxia inclinada en 3D llena de cúmulos estelares.' },
  { id: 165, bank: 'STR', code: 'STR-166', name: 'COLISIÓN DE PARTÍCULAS', shortName: 'CHOQUE SPARKS', category: 'SPARKS / ENERGÍA', description: 'Dos chorros laterales de chispas chocando en destello central.' },
  { id: 166, bank: 'STR', code: 'STR-167', name: 'NEBULOSA GLITTER', shortName: 'NEBULOSA GLITTER', category: 'PARTÍCULAS / SUAVE', description: 'Nubes cósmicas oscuras salpicadas de micro-brillos.' },
  { id: 167, bank: 'STR', code: 'STR-168', name: 'ANILLO LANZA-CHISPAS', shortName: 'ARO DE CHISPAS', category: 'SPARKS / ANILLO', description: 'Anillo de fuego giratorio lanzando chispas tangenciales.' },

  // BANK V (168..175) [WAV]: ONDAS 3D, LÍNEAS ENTRELAZADAS & FLUIDOS
  { id: 168, bank: 'WAV', code: 'WAV-169', name: 'MALLA DE SEDA 3D', shortName: 'SEDA WIREFRAME', category: 'ONDAS / LÍNEAS', description: 'Diez cintas de luz ondulando suavemente en perspectiva.' },
  { id: 169, bank: 'WAV', code: 'WAV-170', name: 'DOBLE HÉLICE LÍNEAS 3D', shortName: 'DOBLE HÉLICE 3D', category: 'ONDAS / 3D', description: 'Cadenas entrelazadas horizontales con peldaños luminosos.' },
  { id: 170, bank: 'WAV', code: 'WAV-171', name: 'BANDAS CROMO LÍQUIDO', shortName: 'BANDAS LÍQUIDAS', category: 'ONDAS / CROMO', description: 'Ondas metálicas gruesas superpuestas con bordes neón.' },
  { id: 171, bank: 'WAV', code: 'WAV-172', name: 'ONDAS EN AGUA NEGRA', shortName: 'AGUA NEGRA', category: 'ONDAS / REFLEJO', description: 'Superficie líquida oscura agitada por anillos luminosos.' },
  { id: 172, bank: 'WAV', code: 'WAV-173', name: 'LÍNEAS ONDULANTES BEAT', shortName: 'ONDAS 3D BEAT', category: 'ONDAS / BEAT', description: 'Líneas paralelas ondulantes alternando 2 colores cada beat.' },
  { id: 173, bank: 'WAV', code: 'WAV-174', name: 'MONTAÑAS ESPECTRO 3D', shortName: 'ESPECTRO 3D', category: 'ONDAS / PRO', description: 'Crestas luminosas apiladas ocultando lo que queda detrás.' },
  { id: 174, bank: 'WAV', code: 'WAV-175', name: 'TOROIDE TRENZADO 3D', shortName: 'TOROIDE LÍNEAS', category: 'ONDAS / 3D', description: 'Donut 3D envuelto en líneas trenzadas en giro continuo.' },
  { id: 175, bank: 'WAV', code: 'WAV-176', name: 'HORIZONTE SYNTHWAVE', shortName: 'HORIZONTE RETRO', category: 'ONDAS / RETRO', description: 'Rejilla infinita en perspectiva bajo sol segmentado.' },

  // BANK W (176..183) [KLD]: CALEIDOSCOPIOS & MANDALAS 3D
  { id: 176, bank: 'KLD', code: 'KLD-177', name: 'MANDALA NEÓN MORPH', shortName: 'MANDALA NEÓN', category: 'MANDALA / MORPH', description: 'Mandala sagrado de 8 ejes mutando sus formas continuamente.' },
  { id: 177, bank: 'KLD', code: 'KLD-178', name: 'CRISTAL FRACTURADO X6', shortName: 'PRISMA GLASS', category: 'CALEIDO / 3D', description: 'Espejo hexagonal de facetas brillantes girando.' },
  { id: 178, bank: 'KLD', code: 'KLD-179', name: 'LOTO DE LUZ EN CAPAS', shortName: 'LOTO DE LUZ', category: 'MANDALA / FLOR', description: 'Pétalos concéntricos luminosos en rotación alterna.' },
  { id: 179, bank: 'KLD', code: 'KLD-180', name: 'ESTRELLAS PROFUNDAS 3D', shortName: 'ESTRELLAS TÚNEL', category: 'MANDALA / 3D', description: 'Estrellas de 5 puntas brotando en profundidad neón.' },
  { id: 180, bank: 'KLD', code: 'KLD-181', name: 'ROSETÓN GÓTICO VITRAL', shortName: 'ROSETÓN VITRAL', category: 'MANDALA / VITRAL', description: 'Vidriera circular de catedral encendiendo sectores rítmicos.' },
  { id: 181, bank: 'KLD', code: 'KLD-182', name: 'MOSAICO DE ROMBOS', shortName: 'MOSAICO ROMBO', category: 'CALEIDO / ROMBOS', description: 'Tapiz simétrico deslizante de rombos iluminados.' },
  { id: 182, bank: 'KLD', code: 'KLD-183', name: 'MANDALA ESPIRAL', shortName: 'ESPIRAL X8', category: 'CALEIDO / HIPNO', description: 'Mandala en vórtice logarítmico de 8 brazos.' },
  { id: 183, bank: 'KLD', code: 'KLD-184', name: 'CELOSÍA HEXAGONAL', shortName: 'HEX CRISTAL', category: 'CALEIDO / HEX', description: 'Red cristalina hexagonal latiendo en simetría.' },

  // BANK X (184..191) [ARC]: ARQUITECTURA DE ESCENARIO & PANELES LED
  { id: 184, bank: 'ARC', code: 'ARC-185', name: 'BÓVEDA METÁLICA LED', shortName: 'BÓVEDA METAL', category: 'ARQ / ESCENARIO', description: 'Costillas metálicas monumentales recorridas por luz.' },
  { id: 185, bank: 'ARC', code: 'ARC-186', name: 'COLUMNAS ESTADIO', shortName: 'COLUMNAS LED', category: 'ARQ / REFLEJO', description: 'Columnas de escenario con barrido de foco y suelo húmedo.' },
  { id: 186, bank: 'ARC', code: 'ARC-187', name: 'PARRILLA BLINDER LED', shortName: 'BLINDERS LED', category: 'ARQ / FOCO', description: 'Matriz arquitectónica de focos cálidos en persecución.' },
  { id: 187, bank: 'ARC', code: 'ARC-188', name: 'VENTANALES CATEDRAL', shortName: 'VENTANALES 3D', category: 'ARQ / LUZ', description: 'Arcos góticos altos atravesados por haces diagonales.' },
  { id: 188, bank: 'ARC', code: 'ARC-189', name: 'LAMAS METÁLICAS VIVAS', shortName: 'LAMAS VIVAS', category: 'ARQ / PERSIANA', description: 'Persianas 3D que abren y cierran revelando luz detrás.' },
  { id: 189, bank: 'ARC', code: 'ARC-190', name: 'PUENTE TRUSS FESTIVAL', shortName: 'PUENTE TRUSS', category: 'ARQ / TRUSS', description: 'Estructura metálica frontal de festival iluminada.' },
  { id: 190, bank: 'ARC', code: 'ARC-191', name: 'AZULEJOS BASCULANTES', shortName: 'AZULEJOS 3D', category: 'ARQ / PANELES', description: 'Muro de paneles cuadrados girando en ola luminosa.' },
  { id: 191, bank: 'ARC', code: 'ARC-192', name: 'PASARELA DE PÓRTICOS', shortName: 'PASARELA ARCOS', category: 'ARQ / PASILLO', description: 'Pórticos de luz sucesivos avanzando en perspectiva.' },

  // BANK Y (192..199) [OPT2]: ILUSIONES ÓPTICAS, MOIRÉ & FINALE 200
  { id: 192, bank: 'OPT2', code: 'OPT2-193', name: 'PROGRESIÓN DE FORMAS 3D', shortName: 'PROGRESIÓN 3D', category: 'ÓPTICO / MORPH', description: 'Marcos con sombra 3D mutando ◇ → △ → □ → ⬡ → ○.' },
  { id: 193, bank: 'OPT2', code: 'OPT2-194', name: 'INTERFERENCIA MOIRÉ', shortName: 'MOIRÉ ANILLOS', category: 'ÓPTICO / MOIRÉ', description: 'Dos campos concéntricos creando ondas moiré hipnóticas.' },
  { id: 194, bank: 'OPT2', code: 'OPT2-195', name: 'ESPIRAL HIPNÓTICA', shortName: 'ESPIRAL HIPNO', category: 'ÓPTICO / ESPIRAL', description: 'Brazos logarítmicos bicolor suaves sin marear.' },
  { id: 195, bank: 'OPT2', code: 'OPT2-196', name: 'TÚNEL AJEDREZ CURVO', shortName: 'AJEDREZ TÚNEL', category: 'ÓPTICO / TÚNEL', description: 'Damero hiperbólico profundo con contraste anti-destello.' },
  { id: 196, bank: 'OPT2', code: 'OPT2-197', name: 'LABERINTO PULSANTE', shortName: 'LABERINTO', category: 'ÓPTICO / CUADROS', description: 'Anillos partidos de laberinto en rotación alterna.' },
  { id: 197, bank: 'OPT2', code: 'OPT2-198', name: 'LÍNEAS HIPERESPACIO', shortName: 'WARP LÍNEAS', category: 'ÓPTICO / VELOCIDAD', description: 'Trazos radiales veloces alrededor de un centro limpio.' },
  { id: 198, bank: 'OPT2', code: 'OPT2-199', name: 'CUBOS ESCHER COLOR', shortName: 'CUBOS ESCHER', category: 'ÓPTICO / 3D', description: 'Teselación imposible de cubos isométricos sombreados.' },
  { id: 199, bank: 'OPT2', code: 'OPT2-200', name: 'FINALE 200 (ESPEJO+SPARK)', shortName: '★ FINALE 200', category: 'FINALE / PRO', description: 'Portal morphing 3D, reflejo húmedo y chispas orbitales.' }
];
const EXTRA_CURATED_LOOKS_200 = {};
for (let id = 120; id < 200; id++) {
  const bankIdx = Math.floor((id - 120) / 8);
  const presetPalettes = [
    [16, 20, 22, 14], // NEO
    [22, 16, 28, 18], // LAS
    [18, 22, 24, 21], // CYB
    [20, 24, 26, 14], // PRZ
    [27, 22, 24, 16], // DOT
    [14, 27, 25, 22], // STR
    [21, 17, 24, 13], // WAV
    [20, 23, 27, 19], // KLD
    [28, 16, 29, 22], // ARC
    [24, 20, 27, 22]  // OPT2
  ];
  EXTRA_CURATED_LOOKS_200[id] = {
    palettes: presetPalettes[bankIdx] || [20, 22, 24, 27],
    speed: [0.18, 0.38],
    scale: [0.24, 0.52],
    complexity: [0.32, 0.66],
    thickness: [0.34, 0.58],
    chaos: [0.04, 0.16]
  };
}


// ==================== MODULE: js/state.js ====================
/**
 * AETHER-VJ: Central Reactive State & Metadata Store (Edición Evento Elegante & Intuitiva)
 * Incluye 32 Generadores Algorítmicos GLSL divididos en 4 Familias claras:
 *   - BANCO C (16..23) [FLT]: Geometría Plana Pura (Sin Brillo / Sin Efectos, trazos y bloques limpios)
 *   - BANCO A (0..7)   [GEO]: Formas Geométricas 2D (Cuadrados, Triángulos, Polígonos)
 *   - BANCO B (8..15)  [KIN]: Líneas Dinámicas (Fino ⟷ Grueso) y Barridos Izq ➔ Der
 *   - BANCO D (24..31) [SPC]: Profundidad 3D, Portales y Horizontes
 */
const SHAPE_MODES = [
  { id: 0, code: 'AUTO', name: 'Automática', icon: '◈' },
  { id: 1, code: 'SQUARE', name: 'Cuadrados □', icon: '□' },
  { id: 2, code: 'TRIANGLE', name: 'Triángulos △', icon: '△' },
  { id: 3, code: 'HEXAGON', name: 'Hexágonos ⬡', icon: '⬡' },
  { id: 4, code: 'DIAMOND', name: 'Rombos ◇', icon: '◇' },
  { id: 5, code: 'LINES', name: 'Solo Líneas ≡', icon: '≡' }
];
const STYLE_MODES = [
  { id: 0, code: 'AUTO', name: '✨ Normal' },
  { id: 1, code: 'FLAT', name: '⏹ 100% Plano (Sin Brillo)' },
  { id: 2, code: 'OUTLINE', name: '📐 Solo Línea Fina' },
  { id: 3, code: 'SOLID', name: '🎨 Bloques Sólidos' }
];
const BG_FILL_MODES = [
  { id: 0, code: 'AUTO', name: '🤖 Auto Variado' },
  { id: 1, code: 'REAL', name: '🎨 Colores Reales' },
  { id: 2, code: 'LINES', name: '≡ Líneas + Degradado' },
  { id: 3, code: 'BLOCKS', name: '▦ Cuadros Sólidos' },
  { id: 4, code: 'SILK', name: '🌊 Acuarela / Seda' },
  { id: 5, code: 'BLACK', name: '⬛ Negro Puro LED' }
];
const SWEEP_MODES = [
  { id: 0, code: 'OFF', name: 'Sin Barrido' },
  { id: 1, code: 'L2R', name: '➔ Izq a Der' },
  { id: 2, code: 'R2L', name: '⬅ Der a Izq' },
  { id: 3, code: 'PINGPONG', name: '↔ Vaivén Suave' },
  { id: 4, code: 'SPLIT', name: '◄► Desde el Centro' },
  { id: 5, code: 'CURTAIN', name: '▮ Cortina Limpia' }
];
const WEIGHT_MODES = [
  { id: 0, code: 'UNIFORM', name: 'Fijo (Manual)' },
  { id: 1, code: 'BREATHE', name: '〰 Respira (Fino ⟷ Grueso)' },
  { id: 2, code: 'WAVE_LR', name: '🌊 Ola Izq ➔ Der' },
  { id: 3, code: 'ALTERNATE', name: '◫ Alternar Fino/Grueso' }
];
const EFFECT_3D_MODES = [
  { id: 0, code: 'OFF', name: '⏹ 2D Plano (Normal)' },
  { id: 1, code: 'TILT', name: '📐 Plano Flotante 3D' },
  { id: 2, code: 'EXTRUDE', name: '🧊 Relieve / Extrusión 3D' },
  { id: 3, code: 'CYLINDER', name: '🏟 Curva / Cilindro 3D' }
];
const LOGO_FX_MODES = [
  { id: 0, code: 'CLEAN', name: '⏹ Fijo Limpio' },
  { id: 1, code: 'PULSE', name: '💓 Latido BPM + Halo' },
  { id: 2, code: '3D', name: '🧊 Logo 3D con Relieve' },
  { id: 3, code: 'NEON_GLITCH', name: '⚡ Neón + Glitch RGB' },
  { id: 4, code: 'STENCIL', name: '🎭 Silueta / Máscara' },
  { id: 5, code: 'CHROME_SWEEP', name: '✨ Cromo 3D + Destello' },
  { id: 6, code: 'GOD_RAYS', name: '☀️ Rayos Volumétricos' },
  { id: 7, code: 'FIRE_PLASMA', name: '🔥 Fuego / Plasma Neón' },
  { id: 8, code: 'LASER_TRACE', name: '🖊️ Contorno Láser Vivo' },
  { id: 9, code: 'GLASS_REFRACT', name: '💎 Cristal / Vidrio 3D' },
  { id: 10, code: 'HOLO_3D', name: '🌌 Holograma 3D Escaneo' },
  { id: 11, code: 'SPARK_BURST', name: '💥 Chispas / Energía' }
];
const OVERLAY_REVEAL_MODES = [
  { id: 0, code: 'OFF', name: '⏹ Siempre Fijo' },
  { id: 1, code: 'SWEEP_LIGHT', name: '✨ Barrido Luz' },
  { id: 2, code: 'ZOOM_3D', name: '🔍 Zoom 3D' },
  { id: 3, code: 'LASER_IRIS', name: '⭕ Iris Láser' },
  { id: 4, code: 'GLITCH_IN', name: '⚡ Glitch Entrada' },
  { id: 5, code: 'SPARK_FADE', name: '💫 Polvo / Chispas' }
];
const LOGO_POS_MODES = [
  { id: 0, code: 'CENTER', name: '🎯 Centro' },
  { id: 1, code: 'TOP', name: '⬆️ Arriba Cabina' },
  { id: 2, code: 'CORNER', name: '↘️ Esquina (TV)' }
];

// ---- Textos en pantalla (nombre del DJ, mensajes, cuentas atrás) ----
const TEXT_FONTS = [
  { id: 0, name: 'Impacto', css: '900 {px}px "Arial Black", Impact, "Segoe UI Black", sans-serif' },
  { id: 1, name: 'Mono Tech', css: '800 {px}px "JetBrains Mono", Consolas, "Courier New", monospace' },
  { id: 2, name: 'Elegante', css: 'italic 700 {px}px Georgia, "Times New Roman", serif' },
  { id: 3, name: 'Redonda', css: '800 {px}px "Trebuchet MS", "Segoe UI", Verdana, sans-serif' }
];
const TEXT_FX_MODES = [
  { id: 0, name: '⏹ Limpio' },
  { id: 1, name: '💓 Latido + Halo' },
  { id: 2, name: '⚡ Neón Glitch RGB' },
  { id: 3, name: '📜 Ticker (desplazamiento)' },
  { id: 4, name: '🌊 Onda' },
  { id: 5, name: '🎭 Silueta (visual dentro)' },
  { id: 6, name: '🧊 Relieve 3D' },
  { id: 7, name: '✨ Cromo 3D + Destello' },
  { id: 8, name: '☀️ Rayos Volumétricos' },
  { id: 9, name: '🔥 Fuego / Plasma' },
  { id: 10, name: '🖊️ Neón Tubo / Contorno' },
  { id: 11, name: '💎 Cristal / Vidrio' },
  { id: 12, name: '🌌 Holograma 3D' },
  { id: 13, name: '💥 Chispas / Energía' }
];
const TEXT_POS_MODES = [
  { id: 0, name: '🎯 Centro' },
  { id: 1, name: '⬆️ Arriba' },
  { id: 2, name: '⬇️ Abajo' }
];
const TEXT_COLOR_MODES = [
  { id: 0, name: '⚪ Blanco' },
  { id: 1, name: '🎨 Color de la paleta' },
  { id: 2, name: '🌈 Arcoíris animado' }
];

// ---- Capa de vídeo / GIF / cámara en directo ----
const MEDIA_BLEND_MODES = [
  { id: 0, name: '⬛ Encima (tapa)' },
  { id: 1, name: '✨ Pantalla (suma luz)' },
  { id: 2, name: '🎭 Máscara (visual dentro del vídeo)' },
  { id: 3, name: '🔀 Diferencia' },
  { id: 4, name: '🌗 Mitad y mitad' }
];
const MEDIA_FX_MODES = [
  { id: 0, name: '⏹ Normal' },
  { id: 1, name: '💠 Bordes Neón' },
  { id: 2, name: '🎨 Duotono Paleta' },
  { id: 3, name: '🔥 Térmica' },
  { id: 4, name: '🟨 Pop-Art' },
  { id: 5, name: '👻 Fantasma' },
  { id: 6, name: '▦ Pixel LED' }
];

// ---- Transiciones del Modo Kiosco / Publicidad ----
const SIGNAGE_TRANSITIONS = [
  { id: 0, name: '✂️ Corte directo' },
  { id: 1, name: '✨ Fundido' },
  { id: 2, name: '🔍 Zoom suave' },
  { id: 3, name: '➡️ Deslizar' },
  { id: 4, name: '🪟 Cortina' },
  { id: 5, name: '💥 Iris' },
  { id: 6, name: '🎲 Aleatorio' }
];

// ---- Transiciones entre Looks guardados (en compases, sincronizadas al BPM) ----
const TRANSITION_BARS = [0, 1, 2, 4, 8, 16];

// ---- Edge blending de 2 proyectores ----
const EDGE_BLEND_MODES = [
  { id: 0, name: '⏹ Apagado' },
  { id: 1, name: '🖥🖥 2 proyectores en 1 ventana' },
  { id: 2, name: '◧ Este es el IZQUIERDO' },
  { id: 3, name: '◨ Este es el DERECHO' }
];
function defaultCorners() {
  return [[0, 0], [1, 0], [1, 1], [0, 1]];
}
function defaultMasks() {
  return [
    { enabled: false, x: 0.40, y: 0.60, w: 0.20, h: 0.30, feather: 0.01 },
    { enabled: false, x: 0.05, y: 0.05, w: 0.15, h: 0.15, feather: 0.01 },
    { enabled: false, x: 0.80, y: 0.05, w: 0.15, h: 0.15, feather: 0.01 },
    { enabled: false, x: 0.40, y: 0.05, w: 0.20, h: 0.15, feather: 0.01 }
  ];
}
function defaultCustomSlices() {
  return [
    { enabled: true,  x: 0.03, y: 0.08, w: 0.20, h: 0.84 },
    { enabled: true,  x: 0.27, y: 0.34, w: 0.46, h: 0.58 },
    { enabled: true,  x: 0.77, y: 0.08, w: 0.20, h: 0.84 },
    { enabled: false, x: 0.27, y: 0.06, w: 0.46, h: 0.22 },
    { enabled: false, x: 0.04, y: 0.08, w: 0.20, h: 0.40 },
    { enabled: false, x: 0.28, y: 0.08, w: 0.20, h: 0.40 },
    { enabled: false, x: 0.52, y: 0.08, w: 0.20, h: 0.40 },
    { enabled: false, x: 0.76, y: 0.08, w: 0.20, h: 0.40 }
  ];
}
const CUSTOM_SLICE_PRESETS = {
  'booth-totems': {
    name: '🎧 Cabina + 2 Tótems',
    slices: [
      { enabled: true,  x: 0.03, y: 0.08, w: 0.20, h: 0.84 },
      { enabled: true,  x: 0.27, y: 0.34, w: 0.46, h: 0.58 },
      { enabled: true,  x: 0.77, y: 0.08, w: 0.20, h: 0.84 },
      { enabled: false, x: 0.27, y: 0.06, w: 0.46, h: 0.22 },
      { enabled: false, x: 0.04, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.28, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.52, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.76, y: 0.08, w: 0.20, h: 0.40 }
    ]
  },
  'booth-header': {
    name: '🏟 Cabina + 2 Tótems + Cabecera',
    slices: [
      { enabled: true,  x: 0.03, y: 0.06, w: 0.20, h: 0.88 },
      { enabled: true,  x: 0.27, y: 0.36, w: 0.46, h: 0.58 },
      { enabled: true,  x: 0.77, y: 0.06, w: 0.20, h: 0.88 },
      { enabled: true,  x: 0.27, y: 0.06, w: 0.46, h: 0.24 },
      { enabled: false, x: 0.04, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.28, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.52, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.76, y: 0.08, w: 0.20, h: 0.40 }
    ]
  },
  'festival-v': {
    name: '⚡ 5 Tótems en V',
    slices: [
      { enabled: true,  x: 0.03, y: 0.06, w: 0.16, h: 0.88 },
      { enabled: true,  x: 0.22, y: 0.16, w: 0.16, h: 0.76 },
      { enabled: true,  x: 0.42, y: 0.28, w: 0.16, h: 0.62 },
      { enabled: true,  x: 0.62, y: 0.16, w: 0.16, h: 0.76 },
      { enabled: true,  x: 0.81, y: 0.06, w: 0.16, h: 0.88 },
      { enabled: false, x: 0.28, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.52, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.76, y: 0.08, w: 0.20, h: 0.40 }
    ]
  },
  'grid-2x3': {
    name: '⊞ 6 Módulos (2×3)',
    slices: [
      { enabled: true,  x: 0.04, y: 0.06, w: 0.28, h: 0.41 },
      { enabled: true,  x: 0.36, y: 0.06, w: 0.28, h: 0.41 },
      { enabled: true,  x: 0.68, y: 0.06, w: 0.28, h: 0.41 },
      { enabled: true,  x: 0.04, y: 0.53, w: 0.28, h: 0.41 },
      { enabled: true,  x: 0.36, y: 0.53, w: 0.28, h: 0.41 },
      { enabled: true,  x: 0.68, y: 0.53, w: 0.28, h: 0.41 },
      { enabled: false, x: 0.52, y: 0.08, w: 0.20, h: 0.40 },
      { enabled: false, x: 0.76, y: 0.08, w: 0.20, h: 0.40 }
    ]
  }
};
const SLICE_MODES = [
  { id: 0, code: 'FULL', name: '🖥 1 Pantalla Completa' },
  { id: 1, code: 'TOTEMS', name: '▮▮▮ Tótems Verticales' },
  { id: 2, code: 'STAGE_DJ', name: '🎧 Cabina DJ + 2 Tótems' },
  { id: 3, code: 'BANDS', name: '☰ Bandas Horizontales' },
  { id: 4, code: 'GRID', name: '⊞ Matriz de Paneles LED' },
  { id: 5, code: 'CUSTOM', name: '📐 Módulos a Medida (8)' }
];
const SLICE_OUTLINE_MODES = [
  { id: 0,  code: 'OFF',      name: '⏹ Apagado' },
  { id: 1,  code: 'SOLID',    name: '💡 Neón Fijo' },
  { id: 2,  code: 'CHASER',   name: '⚡ Chaser Perímetro' },
  { id: 3,  code: 'DUAL',     name: '🔥 Doble Chaser Opuesto' },
  { id: 4,  code: 'BEAT_SEQ', name: '🥁 Secuencia al Beat' },
  { id: 5,  code: 'PINGPONG', name: '🏓 Ping-Pong Slices' },
  { id: 6,  code: 'BASS',     name: '💓 Latido de Graves' },
  { id: 7,  code: 'CORNERS',  name: '⌜⌟ Esquinas LED' },
  { id: 8,  code: 'DASHES',   name: '━ ━ Segmentos Giratorios' },
  { id: 9,  code: 'WAVE',     name: '🌊 Ola de Barrido' },
  { id: 10, code: 'SPARK',    name: '✨ Chispas / Estrobo Borde' },
  { id: 11, code: 'MIRROR',   name: '🌈 Doble Marco + Eco' }
];
const SLICE_OUTLINE_COLORS = [
  { id: 0, name: '🎨 Paleta' },
  { id: 1, name: '⚪ Blanco LED' },
  { id: 2, name: '🥁 2 Colores Beat' },
  { id: 3, name: '🌈 Arcoíris' },
  { id: 4, name: '🧩 Color/Slice' }
];
const GENERATORS = [
  // ================= BANK A (0..7) [GEO]: FORMAS GEOMÉTRICAS 2D =================
  {
    id: 0,
    bank: 'GEO',
    code: 'GEO-01',
    name: 'MARCOS CUADRADOS CONCÉNTRICOS',
    shortName: 'MARCOS CUADRADOS',
    category: 'FORMAS 2D / CUADRADOS',
    description: 'Grandes marcos cuadrados limpios sobre fondo negro con movimiento suave.'
  },
  {
    id: 1,
    bank: 'GEO',
    code: 'GEO-02',
    name: 'PRISMAS Y TRIÁNGULOS',
    shortName: 'TRIÁNGULOS LIMPIOS',
    category: 'FORMAS 2D / TRIÁNGULOS',
    description: 'Triángulos equiláteros monumentales con evolución serena de grosor y color.'
  },
  {
    id: 2,
    bank: 'GEO',
    code: 'GEO-03',
    name: 'LÍNEAS PARALELAS DE ESCENARIO',
    shortName: 'LÍNEAS PARALELAS',
    category: 'LÍNEAS RECTAS',
    description: 'Haces de líneas rectas verticales y horizontales bien espaciadas.'
  },
  {
    id: 3,
    bank: 'GEO',
    code: 'GEO-04',
    name: 'MOSAICO DE POLÍGONOS',
    shortName: 'MOSAICO POLIGONAL',
    category: 'CUADRÍCULA SUAVE',
    description: 'Cuadrados, triángulos y hexágonos que respiran en onda suave.'
  },
  {
    id: 4,
    bank: 'GEO',
    code: 'GEO-05',
    name: 'COMPOSICIÓN BAUHAUS',
    shortName: 'ESTILO BAUHAUS',
    category: 'DISEÑO GRÁFICO',
    description: 'Coreografía minimalista de un gran cuadrado, un triángulo y una diagonal.'
  },
  {
    id: 5,
    bank: 'GEO',
    code: 'GEO-06',
    name: 'CUBOS ISOMÉTRICOS 2.5D',
    shortName: 'CUBOS ISOMÉTRICOS',
    category: 'GEOMETRÍA 2.5D',
    description: 'Malla arquitectónica de cubos isométricos y rombos limpios.'
  },
  {
    id: 6,
    bank: 'GEO',
    code: 'GEO-07',
    name: 'CRUCES Y MIRAS TÉCNICAS',
    shortName: 'CRUCES TÉCNICAS',
    category: 'PRECISIÓN / MINIMAL',
    description: 'Cruces vectoriales (+), escuadras de esquina y marcos de precisión.'
  },
  {
    id: 7,
    bank: 'GEO',
    code: 'GEO-08',
    name: 'BLOQUES GEOMÉTRICOS DE CONTRASTE',
    shortName: 'BLOQUES CONTRASTE',
    category: 'ALTO IMPACTO',
    description: 'Figuras geométricas de alto contraste que alternan contorno y relleno.'
  },

  // ================= BANK B (8..15) [KIN]: GROSORES VARIABLES Y BARRIDOS IZQ➔DER =================
  {
    id: 8,
    bank: 'KIN',
    code: 'KIN-09',
    name: 'COLUMNAS FINO ⟷ GRUESO',
    shortName: 'LÍNEAS FINO⟷GRUESO',
    category: 'GROSOR DINÁMICO',
    description: 'Columnas verticales que pasan suavemente de un hilo fino a barras anchas.'
  },
  {
    id: 9,
    bank: 'KIN',
    code: 'KIN-10',
    name: 'ESCÁNER LÁSER IZQ ➔ DER',
    shortName: 'BARRIDO IZQ➔DER',
    category: 'BARRIDO LATERAL',
    description: 'Barrido horizontal de izquierda a derecha que ilumina formas a su paso.'
  },
  {
    id: 10,
    bank: 'KIN',
    code: 'KIN-11',
    name: 'PERSIANAS EN ACORDEÓN',
    shortName: 'ONDAS ACORDEÓN',
    category: 'COMPRESIÓN SUAVE',
    description: 'Líneas verticales que se juntan y separan suavemente como un acordeón.'
  },
  {
    id: 11,
    bank: 'KIN',
    code: 'KIN-12',
    name: 'PÉNDULO HORIZONTAL DE BARRAS',
    shortName: 'PÉNDULO DE BARRAS',
    category: 'VAIVÉN ARMÓNICO',
    description: 'Barras horizontales que oscilan de izquierda a derecha en armonía.'
  },
  {
    id: 12,
    bank: 'KIN',
    code: 'KIN-13',
    name: 'PUERTAS Y PANELES DESLIZANTES',
    shortName: 'PANELES MÓVILES',
    category: 'ARQUITECTÓNICO',
    description: 'Grandes marcos rectangulares que se deslizan horizontalmente con calma.'
  },
  {
    id: 13,
    bank: 'KIN',
    code: 'KIN-14',
    name: 'FLECHAS Y CHEVRONS (>>>)',
    shortName: 'FLECHAS IZQ➔DER',
    category: 'DIRECCIONAL',
    description: 'Bandas angulares en forma de flecha avanzando con grosor variable.'
  },
  {
    id: 14,
    bank: 'KIN',
    code: 'KIN-15',
    name: 'RADAR ORTOGONAL X/Y',
    shortName: 'ESCÁNER X/Y',
    category: 'LÍNEAS DE ESCANEO',
    description: 'Dos líneas maestras (vertical y horizontal) que cruzan la pantalla.'
  },
  {
    id: 15,
    bank: 'KIN',
    code: 'KIN-16',
    name: 'PISTAS HORIZONTALES MINIMAL',
    shortName: 'PISTAS DIGITALES',
    category: 'ESTILO IKEDA SUAVE',
    description: 'Bandas horizontales limpias que se deslizan en sentidos opuestos.'
  },

  // ================= BANK C (16..23) [FLT]: GEOMETRÍA PLANA PURA (SIN BRILLO / SIN EFECTOS) =================
  {
    id: 16,
    bank: 'FLT',
    code: 'FLT-17',
    name: 'MARCOS PLANOS MINIMALISTAS',
    shortName: 'MARCOS PLANOS',
    category: '100% PLANO / SIN EFECTOS',
    description: 'De 2 a 5 grandes marcos planos sobre negro puro que cambian suavemente de color y grosor.'
  },
  {
    id: 17,
    bank: 'FLT',
    code: 'FLT-18',
    name: 'PANELES PLANOS MONDRIAN',
    shortName: 'BLOQUES MONDRIAN',
    category: '100% PLANO / DISEÑO SUIZO',
    description: 'Grandes rectángulos planos y líneas divisorias que se mueven con total calma.'
  },
  {
    id: 18,
    bank: 'FLT',
    code: 'FLT-19',
    name: 'FIGURA CENTRAL: LÍNEA ⟷ SÓLIDO',
    shortName: 'LÍNEA ⟷ RELLENO',
    category: '100% PLANO / GROSOR',
    description: 'Una gran figura geométrica cuyo borde crece suavemente desde línea fina hasta rellenarse.'
  },
  {
    id: 19,
    bank: 'FLT',
    code: 'FLT-20',
    name: 'BANDAS DE COLOR PLANO',
    shortName: 'BANDAS PLANAS',
    category: '100% PLANO / BARRAS',
    description: 'Pocas barras anchas de color sólido separadas por amplio espacio negro.'
  },
  {
    id: 20,
    bank: 'FLT',
    code: 'FLT-21',
    name: 'CAPAS DE POLÍGONOS PLANOS',
    shortName: 'CAPAS PLANAS',
    category: '100% PLANO / CAPAS',
    description: 'Polígonos planos superpuestos con bordes definidos y giro muy suave.'
  },
  {
    id: 21,
    bank: 'FLT',
    code: 'FLT-22',
    name: 'CÁPSULAS PLANAS DESLIZANTES',
    shortName: 'CÁPSULAS PLANAS',
    category: '100% PLANO / MINIMAL',
    description: 'Barras redondeadas planas (huecas y sólidas) deslizándose con elegancia.'
  },
  {
    id: 22,
    bank: 'FLT',
    code: 'FLT-23',
    name: 'INTERSECCIÓN DE DOS FIGURAS',
    shortName: 'UNIÓN DE 2 FORMAS',
    category: '100% PLANO / BOOLEANO',
    description: 'Dos grandes figuras planas que se cruzan lentamente cambiando el color donde se tocan.'
  },
  {
    id: 23,
    bank: 'FLT',
    code: 'FLT-24',
    name: 'SÍMBOLOS PLANOS (+ □ △ ○)',
    shortName: 'SÍMBOLOS PLANOS',
    category: '100% PLANO / SÍMBOLOS',
    description: 'Símbolos geométricos grandes y espaciados que engordan y adelgazan suavemente.'
  },

  // ================= BANK D (24..31) [SPC]: OBJETOS Y ESCENARIOS 3D VOLUMÉTRICOS =================
  {
    id: 24,
    bank: 'SPC',
    code: 'SPC-25',
    name: 'CUBO E HIPERCUBO 3D',
    shortName: 'CUBO / HIPERCUBO 3D',
    category: 'OBJETO 3D / WIREFRAME',
    description: 'Cubo 3D e hipercubo interior (Tesseract) flotando en perspectiva real con caras sombreadas.'
  },
  {
    id: 25,
    bank: 'SPC',
    code: 'SPC-26',
    name: 'PIRÁMIDE Y OCTAEDRO 3D',
    shortName: 'OCTAEDRO 3D + ÓRBITAS',
    category: 'OBJETO 3D / CRISTAL',
    description: 'Diamante octaédrico 3D tallado con iluminación por cara y anillos orbitales en 3D.'
  },
  {
    id: 26,
    bank: 'SPC',
    code: 'SPC-27',
    name: 'ESFERA GEODÉSICA 3D',
    shortName: 'ESFERA / GLOBO 3D',
    category: 'OBJETO 3D / ESFERA',
    description: 'Globo 3D volumétrico con meridianos y paralelos visibles por delante y por detrás.'
  },
  {
    id: 27,
    bank: 'SPC',
    code: 'SPC-28',
    name: 'GIROSCOPIO DE ANILLOS 3D',
    shortName: 'GIROSCOPIO 3D',
    category: 'OBJETO 3D / ANILLOS',
    description: 'Anillos toroidales 3D entrelazados girando en los ejes X, Y y Z con núcleo suspendido.'
  },
  {
    id: 28,
    bank: 'SPC',
    code: 'SPC-29',
    name: 'ESTRUCTURA MONOLÍTICA 3D',
    shortName: 'ARQUITECTURA 3D',
    category: 'RAYMARCHING 3D',
    description: 'Cámara recorriendo una estructura arquitectónica 3D infinita con luces y sombras.'
  },
  {
    id: 29,
    bank: 'SPC',
    code: 'SPC-30',
    name: 'PASILLO DE PÓRTICOS 3D',
    shortName: 'PÓRTICOS 3D',
    category: 'PERSPECTIVA 3D',
    description: 'Pórticos geométricos 3D unidos por vigas de profundidad que avanzan hacia cámara.'
  },
  {
    id: 30,
    bank: 'SPC',
    code: 'SPC-31',
    name: 'TERRENO Y HORIZONTE 3D',
    shortName: 'TERRENO 3D LÁSER',
    category: 'PAISAJE 3D',
    description: 'Malla topográfica 3D en perspectiva con ondas de elevación y sol geométrico al fondo.'
  },
  {
    id: 31,
    bank: 'SPC',
    code: 'SPC-32',
    name: 'CAMPO DE CUBOS 3D (PISTONES)',
    shortName: 'PISTONES 3D',
    category: 'MATRIZ 3D EXTRUIDA',
    description: 'Matriz de columnas 3D con caras superior y laterales que suben y bajan suavemente.'
  },

  // ================= BANK E (32..39) [MIN]: MINIMALISMO CINEMÁTICO, ARCOS, ECLIPSES Y RELOJES =================
  {
    id: 32,
    bank: 'MIN',
    code: 'MIN-33',
    name: 'ARCOS Y ANILLOS PARTIDOS',
    shortName: 'ARCOS PARTIDOS',
    category: 'ANILLOS / RELOJ',
    description: 'Grandes arcos circulares rotos que giran en sentidos opuestos cambiando su longitud y grosor.'
  },
  {
    id: 33,
    bank: 'MIN',
    code: 'MIN-34',
    name: 'ECLIPSE SOLAR GEOMÉTRICO',
    shortName: 'ECLIPSE GEOMÉTRICO',
    category: 'CORONA / FASES',
    description: 'Una gran figura central eclipsada lentamente por un disco oscuro creando fases elegantes.'
  },
  {
    id: 34,
    bank: 'MIN',
    code: 'MIN-35',
    name: 'PÉNDULO Y METRÓNOMO ESCÉNICO',
    shortName: 'METRÓNOMO ESCENA',
    category: 'OSCILACIÓN SUAVE',
    description: 'Gran aguja minimalista oscilando con física suave sobre un arco graduado.'
  },
  {
    id: 35,
    bank: 'MIN',
    code: 'MIN-36',
    name: 'ESCALERA DIAGONAL BAUHAUS',
    shortName: 'ESCALERA BAUHAUS',
    category: 'PELDAÑOS / PLANO',
    description: 'Peldaños geométricos escalonados que ascienden con suavidad cambiando de grosor.'
  },
  {
    id: 36,
    bank: 'MIN',
    code: 'MIN-37',
    name: 'MATRIZ DE PUNTOS Y CÍRCULOS',
    shortName: 'ONDA DE CÍRCULOS',
    category: 'PUNTOS / HALFTONE',
    description: 'Cuadrícula espaciada de círculos planos que crecen y encogen en una ola armónica.'
  },
  {
    id: 37,
    bank: 'MIN',
    code: 'MIN-38',
    name: 'ARCOS Y PÓRTICOS MONUMENTALES',
    shortName: 'ARCOS MONUMENTALES',
    category: 'ARQUITECTURA / ARCO',
    description: 'Arcos de medio punto concéntricos estilo escenario monumental de festival.'
  },
  {
    id: 38,
    bank: 'MIN',
    code: 'MIN-39',
    name: 'ONDA SENOIDAL DE COLUMNAS',
    shortName: 'ONDA DE COLUMNAS',
    category: 'BARRAS VERTICALES',
    description: 'Fila limpia de columnas cuyas alturas dibujan una onda lenta con puntas flotantes.'
  },
  {
    id: 39,
    bank: 'MIN',
    code: 'MIN-40',
    name: 'RUEDA DE SECTORES ALTERNOS',
    shortName: 'ENGRANAJE MINIMAL',
    category: 'SECTORES / GIRO',
    description: 'Anillos divididos en sectores amplios que giran lentamente como un mecanismo de precisión.'
  },

  // ================= BANK F (40..47) [MOT]: COREOGRAFÍAS DE ESCENARIO LED, CORTINAS Y SIMETRÍA =================
  {
    id: 40,
    bank: 'MOT',
    code: 'MOT-41',
    name: 'APERTURA DE CORTINA CENTRAL',
    shortName: 'CORTINA DE ESCENA',
    category: 'APERTURA IZQ/DER',
    description: 'Dos paneles laterales de barras que se abren revelando una gran figura central.'
  },
  {
    id: 41,
    bank: 'MOT',
    code: 'MOT-42',
    name: 'MARCO DE 4 ESQUINAS (DJ FRAME)',
    shortName: 'MARCO 4 ESQUINAS',
    category: 'BORDE DE PANTALLA',
    description: 'Escuadras dinámicas en las 4 esquinas que dejan el centro libre para el DJ o logo.'
  },
  {
    id: 42,
    bank: 'MOT',
    code: 'MOT-43',
    name: 'CASCADA VERTICAL DE BLOQUES',
    shortName: 'CASCADA VERTICAL',
    category: 'CAÍDA SUAVE',
    description: 'Grandes losas horizontales espaciadas que descienden con calma de arriba a abajo.'
  },
  {
    id: 43,
    bank: 'MOT',
    code: 'MOT-44',
    name: 'DIAMANTE EXPANSIVO DE GROSOR',
    shortName: 'DIAMANTE EXPANSIVO',
    category: 'FINO ➔ GRUESO ➔ FINO',
    description: 'Rombos que nacen finos en el centro, engordan a mitad de pantalla y se afinan al salir.'
  },
  {
    id: 44,
    bank: 'MOT',
    code: 'MOT-45',
    name: 'HORIZONTE DE ESPEJO SIMÉTRICO',
    shortName: 'ESPEJO HORIZONTAL',
    category: 'SIMETRÍA CENTRAL',
    description: 'Barras geométricas que crecen simétricamente hacia arriba y hacia abajo desde el centro.'
  },
  {
    id: 45,
    bank: 'MOT',
    code: 'MOT-46',
    name: 'CARRUSEL DE PÓRTICOS 2D',
    shortName: 'CARRUSEL MARCOS',
    category: 'DESFILE L➔R',
    description: 'Grandes marcos con figuras interiores que desfilan suavemente de izquierda a derecha.'
  },
  {
    id: 46,
    bank: 'MOT',
    code: 'MOT-47',
    name: 'ABANICO LÁSER TECHO / SUELO',
    shortName: 'ABANICO DE LÍNEAS',
    category: 'PEINE LÁSER',
    description: 'Haces rectos de líneas que nacen desde arriba y abajo abriéndose suavemente en abanico.'
  },
  {
    id: 47,
    bank: 'MOT',
    code: 'MOT-48',
    name: 'TÓTEM MONOLITO CENTRAL',
    shortName: 'TÓTEM CENTRAL',
    category: 'COLUMNA LED',
    description: 'Columna central imponente de bloques simétricos respirantes con laterales negros puros.'
  },

  // ================= BANK G (48..55) [PRO]: STUDIO MASTERPIECES (VISUAL LAB) =================
  {
    id: 48,
    bank: 'PRO',
    code: 'PRO-49',
    name: 'LIQUID SILK / MARBLE (GRIDFLOW)',
    shortName: 'LIQUID SILK 3D',
    category: 'COLOR LLENO / SEDA',
    description: 'Pliegues líquidos 3D marmolados a pantalla completa con relieve satinado y color rico.'
  },
  {
    id: 49,
    bank: 'PRO',
    code: 'PRO-50',
    name: 'CUBE CITY 3D ISOMÉTRICA',
    shortName: 'CUBE CITY 3D',
    category: 'COLOR LLENO / 3D',
    description: 'Ciudad 3D isométrica de cubos y cilindros vibrantes con luces, sombras y relieve.'
  },
  {
    id: 50,
    bank: 'PRO',
    code: 'PRO-51',
    name: 'CHROME VORTEX 2.0',
    shortName: 'CHROME VORTEX',
    category: 'CROMO 3D / LÁSER',
    description: 'Túnel 3D de marcos metálicos cromados retorcidos con aristas láser nítidas.'
  },
  {
    id: 51,
    bank: 'PRO',
    code: 'PRO-52',
    name: 'CRYSTAL SHARDS 3D (BLENDZ)',
    shortName: 'CRYSTAL SHARDS',
    category: 'CRISTAL 3D / COLOR',
    description: 'Explosión radial de cristales facetados 3D con reflejos especulares de estudio.'
  },
  {
    id: 52,
    bank: 'PRO',
    code: 'PRO-53',
    name: 'PARTICLE VORTEX / EMBERS',
    shortName: 'PARTICLE VORTEX',
    category: 'PARTÍCULAS 3D',
    description: 'Vórtice multicapa de partículas luminosas y núcleo vivo en profundidad 3D.'
  },
  {
    id: 53,
    bank: 'PRO',
    code: 'PRO-54',
    name: 'NEON LED MATRIX (SQR2)',
    shortName: 'NEON LED MATRIX',
    category: 'PANTALLA LED / SQR2',
    description: 'Rejilla arquitectónica subdividida con bordes nítidos, paneles sombreados y bandas cristalinas.'
  },
  {
    id: 54,
    bank: 'PRO',
    code: 'PRO-55',
    name: 'PSYCHEDELIC POP SWIRL',
    shortName: 'POP SWIRL 100%',
    category: 'DISEÑO GRÁFICO / COLOR',
    description: 'Remolino orgánico a pantalla llena en bandas de color sólido y contorno vectorial limpio.'
  },
  {
    id: 55,
    bank: 'PRO',
    code: 'PRO-56',
    name: 'CYBER CORRIDOR 3D (NIGHTFORCE)',
    shortName: 'CYBER CORRIDOR',
    category: 'PASILLO 3D / LÁSER',
    description: 'Pasillo brutalista 3D con relieves metálicos, haces láser y orbe luminoso al fondo.'
  },

  // ================= BANK H (56..63) [HOLO]: AFTERLIFE & ERIC PRYDZ 3D HOLOGRAMS =================
  {
    id: 56,
    bank: 'HOLO',
    code: 'HOLO-57',
    name: 'PRYDZ HOLOGRAMA ADN 3D',
    shortName: 'HOLO ADN 3D',
    category: 'PRYDZ / PARTÍCULAS 3D',
    description: 'Doble hélice y nube orbital de partículas holográficas 3D flotando en el espacio.'
  },
  {
    id: 57,
    bank: 'HOLO',
    code: 'HOLO-58',
    name: 'AFTERLIFE PORTAL & GOD RAYS',
    shortName: 'AFTERLIFE PORTAL',
    category: 'AFTERLIFE / MONOLITO',
    description: 'Portal monolítico luminoso suspendido en el vacío con rayos volumétricos y reflejo en el suelo.'
  },
  {
    id: 58,
    bank: 'HOLO',
    code: 'HOLO-59',
    name: 'CATEDRAL DE COLUMNAS 3D',
    shortName: 'COLUMNAS 3D',
    category: 'ARQUITECTURA / CATEDRAL',
    description: 'Columnas monumentales 3D infinitas con luces cenitales, tiras LED y suelo reflectante.'
  },
  {
    id: 59,
    bank: 'HOLO',
    code: 'HOLO-60',
    name: 'ANYMA CYBER BUSTO 3D',
    shortName: 'CYBER BUSTO 3D',
    category: 'ANYMA / ESCULTURA 3D',
    description: 'Escultura gráfica 3D cromada estilo busto cibernético con visor neón y halo holográfico.'
  },
  {
    id: 60,
    bank: 'HOLO',
    code: 'HOLO-61',
    name: 'LÁSERES VOLUMÉTRICOS ESTADIO',
    shortName: 'LÁSERES ESTADIO',
    category: 'PRYDZ / LÁSER + HUMO',
    description: 'Haces láser cruzados de estadio atravesando neblina 3D atmosférica sin parpadeos.'
  },
  {
    id: 61,
    bank: 'HOLO',
    code: 'HOLO-62',
    name: 'AGUJERO NEGRO / SINGULARIDAD',
    shortName: 'AGUJERO NEGRO',
    category: 'AFTERLIFE / CÓSMICO',
    description: 'Singularidad 3D con disco de acreción curvo, anillo de fotones y polvo estelar.'
  },
  {
    id: 62,
    bank: 'HOLO',
    code: 'HOLO-63',
    name: 'CÚPULA SPHERE LAS VEGAS 3D',
    shortName: 'SPHERE DOME 3D',
    category: 'SPHERE / BÓVEDA 3D',
    description: 'Cúpula arquitectónica 3D con costillas iluminadas, anillos ascendentes y núcleo cenital.'
  },
  {
    id: 63,
    bank: 'HOLO',
    code: 'HOLO-64',
    name: 'CIUDAD HOLOGRÁFICA PRYDZ 3D',
    shortName: 'HOLO CITY 3D',
    category: 'PRYDZ / HORIZONTE 3D',
    description: 'Vuelo sobre rascacielos monolíticos 3D con rejilla láser y gran luna eclipsada.'
  },

  // ================= BANK I (64..71) [ART]: PEXELS VJ LOOPS (ORGÁNICO, ÓPTICO, NEBULOSAS Y HIGH-KEY) =================
  {
    id: 64,
    bank: 'ART',
    code: 'ART-65',
    name: 'FILAMENTOS CÁUSTICOS / SEDA NEURAL',
    shortName: 'FILAMENTOS SEDA',
    category: 'CÁUSTICAS / ORGÁNICO',
    description: 'Hilos bioluminiscentes finos con simetría orgánica y ondas líquidas de seda.'
  },
  {
    id: 65,
    bank: 'ART',
    code: 'ART-66',
    name: 'NEBULOSA CÓSMICA & ESTRELLAS',
    shortName: 'NEBULOSA CÓSMICA',
    category: 'ESPACIO / VOLUMÉTRICO',
    description: 'Nubes espaciales multicolores con núcleo dorado brillante y campo de estrellas.'
  },
  {
    id: 66,
    bank: 'ART',
    code: 'ART-67',
    name: 'BURBUJAS IRIDISCENTES / JABÓN',
    shortName: 'BURBUJAS CRISTAL',
    category: 'ÓPTICO / BOKEH 3D',
    description: 'Esferas translúcidas con brillos iridiscentes tipo película de jabón y bokeh.'
  },
  {
    id: 67,
    bank: 'ART',
    code: 'ART-68',
    name: 'MANDALA VIDRIERA CALEIDOSCOPIO',
    shortName: 'MANDALA VIDRIERA',
    category: 'CALEIDOSCOPIO / ARTE',
    description: 'Rueda caleidoscópica tipo vidriera en colores joya con facetas luminosas.'
  },
  {
    id: 68,
    bank: 'ART',
    code: 'ART-69',
    name: 'REACTOR TRI-HAZ / PLASMA',
    shortName: 'REACTOR TRI-HAZ',
    category: 'ENERGÍA / LENS FLARE',
    description: 'Núcleo energético rotatorio con tres haces volumétricos y destellos ópticos.'
  },
  {
    id: 69,
    bank: 'ART',
    code: 'ART-70',
    name: 'CORREDOR BLANCO BRUTALISTA',
    shortName: 'BRUTALISMO BLANCO',
    category: 'HIGH-KEY / 3D ARQ.',
    description: 'Pasillo 3D en blanco luminoso puro con vigas oscuras de altísimo contraste.'
  },
  {
    id: 70,
    bank: 'ART',
    code: 'ART-71',
    name: 'REJILLA CRISTAL & LÁSER RUBÍ',
    shortName: 'CRISTAL & LÁSER',
    category: 'REFRACCIÓN / DIAGONAL',
    description: 'Malla diagonal de prismas translúcidos cruzados por haces láser y nodos.'
  },
  {
    id: 71,
    bank: 'ART',
    code: 'ART-72',
    name: 'OP-ART ESTRELLA & IRIS RETRO',
    shortName: 'OP-ART ESTRELLA',
    category: 'ILUSIÓN ÓPTICA / ZOOM',
    description: 'Estrellas op-art concéntricas e iris mecánico haciendo zoom infinito.'
  },

  // ================= BANK J (72..79) [TUN]: TÚNELES 3D INFINITOS & PORTALES NEÓN =================
  {
    id: 72,
    bank: 'TUN',
    code: 'TUN-73',
    name: 'TÚNEL PSICODÉLICO NEÓN 3D',
    shortName: 'TÚNEL PSICODÉLICO',
    category: 'TÚNEL 3D / NEÓN',
    description: 'Túnel orgánico curvado en 3D con espirales psicodélicas vibrantes y reflejo neón.'
  },
  {
    id: 73,
    bank: 'TUN',
    code: 'TUN-74',
    name: 'PORTAL INFINITO FUTURISTA 3D',
    shortName: 'PORTAL INFINITO',
    category: 'TÚNEL 3D / SCI-FI',
    description: 'Corredor futurista con marcos luminosos en perspectiva infinita y guías láser.'
  },
  {
    id: 74,
    bank: 'TUN',
    code: 'TUN-75',
    name: 'TÚNEL HEXAGONAL CYBER 3D',
    shortName: 'TÚNEL HEXAGONAL',
    category: 'TÚNEL 3D / HONEYCOMB',
    description: 'Conducto 3D en panal hexagonal metálico con pulsos luminosos viajando hacia cámara.'
  },
  {
    id: 75,
    bank: 'TUN',
    code: 'TUN-76',
    name: 'AGUJERO GUSANO CROMO LÍQUIDO',
    shortName: 'WORMHOLE LÍQUIDO',
    category: 'TÚNEL 3D / CROMO',
    description: 'Túnel fluido iridiscente con ondas de cromo líquido y reflejos especulares.'
  },
  {
    id: 76,
    bank: 'TUN',
    code: 'TUN-77',
    name: 'TÚNEL PRISMA TRIANGULAR LÁSER',
    shortName: 'TÚNEL PRISMA △',
    category: 'TÚNEL 3D / LÁSER',
    description: 'Sucesión de portales triangulares 3D en rotación progresiva y haz de neón.'
  },
  {
    id: 77,
    bank: 'TUN',
    code: 'TUN-78',
    name: 'TÚNEL HIPERESPACIO & ANILLOS',
    shortName: 'TÚNEL HIPERWARP',
    category: 'TÚNEL 3D / WARP',
    description: 'Estelas de luz hiperespacial y ondas circulares a gran velocidad en 3D.'
  },
  {
    id: 78,
    bank: 'TUN',
    code: 'TUN-79',
    name: 'TÚNEL OP-ART ESPIRAL 3D',
    shortName: 'TÚNEL OP-ART',
    category: 'TÚNEL 3D / ÓPTICO',
    description: 'Vórtice óptico curvo en espiral de alto contraste con sombreado cilíndrico.'
  },
  {
    id: 79,
    bank: 'TUN',
    code: 'TUN-80',
    name: 'VÓRTICE DE ANILLOS NEÓN 3D',
    shortName: 'ANILLOS NEÓN 3D',
    category: 'TÚNEL 3D / ESTADIO',
    description: 'Anillos luminosos 3D flotando en curva infinita sincronizados con la música.'
  },

  // ================= BANK K (80..87) [OPT]: TÚNELES ÓPTICOS & HIPNÓTICOS (PEXELS 17320176) =================
  {
    id: 80,
    bank: 'OPT',
    code: 'OPT-81',
    name: 'TÚNEL ESTRELLA 5 PUNTAS HIPNO',
    shortName: 'ESTRELLA HIPNO',
    category: 'ÓPTICO / ESTRELLA',
    description: 'Estrellas de 5 puntas concéntricas en rotación helicoidal con brillo cobalto sobre negro puro.'
  },
  {
    id: 81,
    bank: 'OPT',
    code: 'OPT-82',
    name: 'REJILLA HIPERBÓLICA NEÓN 4-EJES',
    shortName: 'REJILLA HIPERBÓLICA',
    category: 'ÓPTICO / WIREFRAME',
    description: 'Corredor de malla hiperbólica de 4 ejes convergiendo hacia un portal cuadrado central luminoso.'
  },
  {
    id: 82,
    bank: 'OPT',
    code: 'OPT-83',
    name: 'VÓRTICE POLIGONAL ENMALLADO',
    shortName: 'VÓRTICE POLIGONAL',
    category: 'ÓPTICO / MALLA',
    description: 'Polígonos en giro progresivo creando un enmallado geométrico neón hacia pupila negra.'
  },
  {
    id: 83,
    bank: 'OPT',
    code: 'OPT-84',
    name: 'ESPIRAL MOIRÉ TOPOGRÁFICA',
    shortName: 'MOIRÉ ESPIRAL',
    category: 'ILUSIÓN ÓPTICA',
    description: 'Ondas de contorno ultrafinas con interferencia óptica moiré y vibración perceptual.'
  },
  {
    id: 84,
    bank: 'OPT',
    code: 'OPT-85',
    name: 'ESPIRAL LOGARÍTMICA 3D NEÓN',
    shortName: 'ESPIRAL LOG 3D',
    category: 'TÚNEL / ESPIRAL',
    description: 'Cinta espiral logarítmica continua descendiendo en relieve 3D oscuro con arista neón.'
  },
  {
    id: 85,
    bank: 'OPT',
    code: 'OPT-86',
    name: 'TÚNEL PLACAS ENGRANAJE 3D',
    shortName: 'PLACAS ENGRANAJE',
    category: 'TÚNEL / ARMADURA',
    description: 'Placas metálicas escalonadas en espiral con biseles neón rodeando un núcleo luminoso.'
  },
  {
    id: 86,
    bank: 'OPT',
    code: 'OPT-87',
    name: 'SUNBURST POP-ART & TÚNEL CUADRADO',
    shortName: 'SUNBURST TÚNEL',
    category: 'POP-ART / 2D',
    description: 'Rayos sunburst de alto contraste enmarcando un túnel de marcos cuadrados sobre negro puro.'
  },
  {
    id: 87,
    bank: 'OPT',
    code: 'OPT-88',
    name: 'TÚNEL OCTOGONAL CIRCUITO HUD',
    shortName: 'CIRCUITO OCTOGONAL',
    category: 'SCI-FI / HUD',
    description: 'Marcos octogonales futuristas segmentados con muescas técnicas y guías radiales HUD.'
  },

  // ================= BANK L (88..95) [FLX]: FESTIVAL, LIMINAL, BOKEH & REFLEJOS 4K =================
  {
    id: 88,
    bank: 'FLX',
    code: 'FLX-89',
    name: 'CORCHETES NEÓN & RAYOS CROMÁTICOS',
    shortName: 'CORCHETES RAYOS',
    category: 'NEÓN / GOD RAYS',
    description: 'Corchetes cuadrados segmentados con aberración cyan/naranja y rayos volumétricos desde esquinas.'
  },
  {
    id: 89,
    bank: 'FLX',
    code: 'FLX-90',
    name: 'CORREDOR ACANALADO 3D & LEDS',
    shortName: 'CORREDOR ACANALADO',
    category: 'INDUSTRIAL / 3D',
    description: 'Corredor metálico inclinado de láminas paralelas con rieles láser cyan y nodos LED.'
  },
  {
    id: 90,
    bank: 'FLX',
    code: 'FLX-91',
    name: 'CÁPSULAS NEÓN HIPERESPACIO',
    shortName: 'CÁPSULAS WARP',
    category: 'TECHNO / WARP',
    description: 'Corredor hiperespacial de barras neón multicolor volando hacia cámara alrededor de vacío central.'
  },
  {
    id: 91,
    bank: 'FLX',
    code: 'FLX-92',
    name: 'TÚNEL DE ESFERAS LED BOKEH',
    shortName: 'TÚNEL ESFERAS LED',
    category: 'BOKEH / TÚNEL',
    description: 'Anillos helicoidales de esferas luminosas con desenfoque óptico bokeh hacia núcleo helado.'
  },
  {
    id: 92,
    bank: 'FLX',
    code: 'FLX-93',
    name: 'NUBE BOKEH 3D & VACÍO CENTRAL',
    shortName: 'NUBE BOKEH 3D',
    category: 'PARTÍCULAS / BOKEH',
    description: 'Nube cilíndrica de discos bokeh suaves en 3 planos rodeando un centro oscuro con microestrellas.'
  },
  {
    id: 93,
    bank: 'FLX',
    code: 'FLX-94',
    name: 'CELOSÍA SEDA CÁUSTICA ROMBO',
    shortName: 'SEDA CÁUSTICA ◇',
    category: 'CÁUSTICAS / SEDA',
    description: 'Cintas cáusticas de seda trenzada formando una celosía romboidal cálida con destellos dorados.'
  },
  {
    id: 94,
    bank: 'FLX',
    code: 'FLX-95',
    name: 'CUBO LIMINAL & ANILLOS ESPEJO',
    shortName: 'CUBO LIMINAL 3D',
    category: 'REFLEJOS / 3D',
    description: 'Corredor cúbico infinito en perspectiva exacta con plafones toro iluminados y niebla liminal.'
  },
  {
    id: 95,
    bank: 'FLX',
    code: 'FLX-96',
    name: 'SALA ESPEJO & PORTALES PRISMA',
    shortName: 'SALA ESPEJO 4K',
    category: 'REFLEJOS / ESTADIO',
    description: 'Sala espejada infinita combinando portales geométricos, anillos luminosos y reflejos en suelo y techo.'
  },

  // ================= BANK M (96..103) [PIX]: TOP PIXABAY VJ LOOPS =================
  {
    id: 96,
    bank: 'PIX',
    code: 'PIX-97',
    name: 'CAÑÓN SYNTHWAVE & SOL RETRO',
    shortName: 'SYNTHWAVE CAÑÓN',
    category: 'SYNTHWAVE / 3D',
    description: 'Vuelo por cañón wireframe low-poly con rejilla neón cian hacia un sol retro dorado en el horizonte.'
  },
  {
    id: 97,
    bank: 'PIX',
    code: 'PIX-98',
    name: 'TÚNEL VORONOI BIO-CROMO',
    shortName: 'VORONOI BIO-CROMO',
    category: 'BIO-ORGÁNICO 3D',
    description: 'Túnel orgánico celular Voronoi en obsidiana cromada con núcleo dorado luminoso y reflejos cian.'
  },
  {
    id: 98,
    bank: 'PIX',
    code: 'PIX-99',
    name: 'CÁMARA DE TRIÁNGULOS NEÓN 3D',
    shortName: 'TRIÁNGULOS NEÓN',
    category: 'ARQUITECTURA 3D',
    description: 'Corredor de placas triangulares espejo inclinadas rodeadas de tubos neón cobalto y ámbar.'
  },
  {
    id: 99,
    bank: 'PIX',
    code: 'PIX-100',
    name: 'MANDALA FRACTAL 3D (MANDELBULB)',
    shortName: 'MANDELBULB 3D',
    category: 'FRACTAL 3D',
    description: 'Escultura matemática Mandelbulb 3D simétrica de pliegues infinitos flotando sobre negro puro.'
  },
  {
    id: 100,
    bank: 'PIX',
    code: 'PIX-101',
    name: 'NUDO TOROIDE LÍQUIDO MARMOLADO',
    shortName: 'NUDO MARMOLADO',
    category: 'ESCULTURA 3D',
    description: 'Nudo tridimensional de esmalte líquido marmolado en turquesa, oro y cobalto con brillo estudio.'
  },
  {
    id: 101,
    bank: 'PIX',
    code: 'PIX-102',
    name: 'GALAXIA ESPIRAL DE PARTÍCULAS ORO',
    shortName: 'GALAXIA ORO 3D',
    category: 'PARTÍCULAS / ORO',
    description: 'Miles de destellos y cintas de partículas doradas girando en espiral hacia un núcleo cálido.'
  },
  {
    id: 102,
    bank: 'PIX',
    code: 'PIX-103',
    name: 'CALEIDOSCOPIO CRISTAL CATEDRAL',
    shortName: 'CRISTAL CATEDRAL',
    category: 'CALEIDOSCOPIO',
    description: 'Prisma caleidoscópico simétrico de vitrales láser en magenta eléctrico, ultravioleta y cobalto.'
  },
  {
    id: 103,
    bank: 'PIX',
    code: 'PIX-104',
    name: 'TÚNEL PENTÁGONO & RAYOS LÁSER',
    shortName: 'PENTÁGONO LÁSER',
    category: 'TÚNEL LÁSER 3D',
    description: 'Túnel sin fin de pórticos pentagonales neón rodeado de haces láser radiales a alta velocidad.'
  },

  // ================= BANK N (104..111) [RIG]: STAGE ARCHITECTURAL LED RIG PACK =================
  {
    id: 104,
    bank: 'RIG',
    code: 'RIG-105',
    name: 'BÓVEDA CHEVRON A-FRAME',
    shortName: 'BÓVEDA CHEVRON',
    category: 'STAGE RIG / LED',
    description: 'Bóveda arquitectónica en V invertida con vigas oscuras y barras LED blancas paralelas en perspectiva.'
  },
  {
    id: 105,
    bank: 'RIG',
    code: 'RIG-106',
    name: 'ROMBO 4-EJES & TUBOS LED',
    shortName: 'ROMBO TUBOS LED',
    category: 'STAGE RIG / LED',
    description: 'Simetría cuádruple con gran rombo central biselado, chevrones internos y abanicos de tubos LED.'
  },
  {
    id: 106,
    bank: 'RIG',
    code: 'RIG-107',
    name: 'BANDA CORREDOR & PERSIANAS',
    shortName: 'CORREDOR PERSIANA',
    category: 'STAGE RIG / LED',
    description: 'Franja panorámica con pasillo iluminado entre persianas metálicas verticales cepilladas.'
  },
  {
    id: 107,
    bank: 'RIG',
    code: 'RIG-108',
    name: 'ALAS ANGULARES & PUENTE LED',
    shortName: 'ALAS & PUENTE LED',
    category: 'STAGE RIG / LED',
    description: 'Eje vertical profundo flanqueado por alas con barras LED diagonales y puente horizontal de luz.'
  },
  {
    id: 108,
    bank: 'RIG',
    code: 'RIG-109',
    name: 'CELOSÍA MULTI-ROMBO LED',
    shortName: 'MULTI-ROMBO LED',
    category: 'STAGE RIG / LED',
    description: 'Mandala arquitectónico simétrico de múltiples rombos anidados sobre rejilla de tubos LED.'
  },
  {
    id: 109,
    bank: 'RIG',
    code: 'RIG-110',
    name: 'PARRILLA TECHO & LOUVERS 3D',
    shortName: 'PARRILLA TECHO 3D',
    category: 'STAGE RIG / 3D',
    description: 'Techo y suelo arquitectónicos en perspectiva 3D con listones metálicos y persecuciones LED.'
  },
  {
    id: 110,
    bank: 'RIG',
    code: 'RIG-111',
    name: 'MURO HEXAGONAL & TUBOS LED',
    shortName: 'MURO HEX LED',
    category: 'STAGE RIG / LED',
    description: 'Muro de marcos hexagonales biselados rellenos de tubos LED blancos en direcciones alternas.'
  },
  {
    id: 111,
    bank: 'RIG',
    code: 'RIG-112',
    name: 'CRUZ MONOLITO & BASTIDOR LED',
    shortName: 'CRUZ MONOLITO LED',
    category: 'STAGE RIG / LED',
    description: 'Bastidor arquitectónico en X monumental sobre cascadas convergentes de barras LED de escenario.'
  },

  // ================= BANK O (112..119) [SPK]: 3D COLOR, PUNTOS DISCO, PARTÍCULAS Y SPARKS =================
  {
    id: 112,
    bank: 'SPK',
    code: 'SPK-113',
    name: 'FIGURAS 3D COLOR CALEIDOSCOPIO',
    shortName: 'FIGURAS 3D COLOR',
    category: '3D COLOR / PRISMAS',
    description: 'Bloques 3D biselados, chevrones y prismas con colores vivos y bordes definidos en simetría x4.'
  },
  {
    id: 113,
    bank: 'SPK',
    code: 'SPK-114',
    name: 'ARCOS Y LÍNEAS 3D ENTRELAZADAS',
    shortName: 'ARCOS 3D COMBINADOS',
    category: 'LÍNEAS 3D / ESTUDIO',
    description: 'Arcos concéntricos 3D partidos con sombras suaves girando a contratiempo sobre plano oscuro.'
  },
  {
    id: 114,
    bank: 'SPK',
    code: 'SPK-115',
    name: 'TÚNEL DE PUNTOS DISCO 3D',
    shortName: 'TÚNEL PUNTOS DISCO',
    category: 'PUNTOS / CELEBRACIÓN',
    description: 'Anillos profundos de puntos LED brillantes volando hacia cámara con cambio suave de color.'
  },
  {
    id: 115,
    bank: 'SPK',
    code: 'SPK-116',
    name: 'PARTÍCULAS DISCO & BOKEH 3D',
    shortName: 'PARTÍCULAS DISCO 3D',
    category: 'PARTÍCULAS / BOKEH',
    description: 'Olas diagonales de partículas festivas multicolor y círculos bokeh en 6 planos de profundidad.'
  },
  {
    id: 116,
    bank: 'SPK',
    code: 'SPK-117',
    name: 'VÓRTICE ESPIRAL DE PARTÍCULAS',
    shortName: 'ESPIRAL EMBER RING',
    category: 'PARTÍCULAS / ESPIRAL',
    description: 'Anillo luminoso con centro negro expulsando miles de chispas en brazos espirales.'
  },
  {
    id: 117,
    bank: 'SPK',
    code: 'SPK-118',
    name: 'ONDA DE METEORITOS & CHISPAS',
    shortName: 'METEORITO V WAVE',
    category: 'SPARKS / ESPACIO',
    description: 'Dos ríos simétricos de polvo de estrellas convergiendo en un destello central sobre cielo nocturno.'
  },
  {
    id: 118,
    bank: 'SPK',
    code: 'SPK-119',
    name: 'LÍNEAS 3D TRENZADAS EN ÓRBITA',
    shortName: 'LÍNEAS 3D TRENZADAS',
    category: 'LÍNEAS 3D / ORBITAL',
    description: 'Cintas luminosas en 3D cruzándose por delante y por detrás con oclusión real de profundidad.'
  },
  {
    id: 119,
    bank: 'SPK',
    code: 'SPK-120',
    name: 'FUENTES DE FUEGO FRÍO & SPARKS',
    shortName: 'FUENTE SPARKS 3D',
    category: 'SPARKS / FUEGO FRÍO',
    description: 'Tres surtidores parabólicos de chispas de escenario con estelas brillantes al ritmo del bombo.'
  },
  ...EXTRA_GENERATORS_200
];

/**
 * Curated Art-Director looks pairing each flagship loop with flattering designer palettes
 * and clean macro boundaries (no muddy feedback, no random RGB clash, no chaotic strobes).
 */
const CURATED_ART_LOOKS = {
  // BANK A (0..7) [GEO]: FORMAS GEOMÉTRICAS 2D
  0:  { palettes: [12, 13, 6, 10], speed: [0.18, 0.34], scale: [0.22, 0.44], complexity: [0.25, 0.55], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  1:  { palettes: [13, 15, 3, 12], speed: [0.18, 0.34], scale: [0.20, 0.44], complexity: [0.25, 0.55], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  2:  { palettes: [12, 9, 13, 0],  speed: [0.18, 0.36], scale: [0.22, 0.46], complexity: [0.28, 0.55], thickness: [0.32, 0.58], chaos: [0.04, 0.14] },
  3:  { palettes: [14, 11, 10, 15], speed: [0.18, 0.34], scale: [0.24, 0.48], complexity: [0.30, 0.58], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },
  4:  { palettes: [14, 10, 6, 3],  speed: [0.16, 0.30], scale: [0.18, 0.36], complexity: [0.25, 0.50], thickness: [0.35, 0.58], chaos: [0.04, 0.14] },
  5:  { palettes: [11, 13, 15, 0], speed: [0.18, 0.34], scale: [0.24, 0.48], complexity: [0.30, 0.60], thickness: [0.36, 0.60], chaos: [0.04, 0.15] },
  6:  { palettes: [12, 13, 7, 1],  speed: [0.18, 0.32], scale: [0.22, 0.45], complexity: [0.25, 0.52], thickness: [0.32, 0.56], chaos: [0.04, 0.14] },
  7:  { palettes: [14, 11, 12, 3], speed: [0.20, 0.36], scale: [0.22, 0.46], complexity: [0.28, 0.56], thickness: [0.38, 0.62], chaos: [0.05, 0.16] },

  // BANK B (8..15) [KIN]: GROSORES VARIABLES Y BARRIDOS
  8:  { palettes: [13, 12, 10, 7], speed: [0.18, 0.35], scale: [0.22, 0.46], complexity: [0.28, 0.56], thickness: [0.35, 0.62], chaos: [0.04, 0.15] },
  9:  { palettes: [12, 9, 13, 1],  speed: [0.20, 0.38], scale: [0.24, 0.46], complexity: [0.28, 0.55], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  10: { palettes: [10, 15, 13, 6], speed: [0.16, 0.32], scale: [0.22, 0.44], complexity: [0.28, 0.56], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  11: { palettes: [14, 11, 13, 0], speed: [0.18, 0.36], scale: [0.24, 0.46], complexity: [0.28, 0.56], thickness: [0.36, 0.60], chaos: [0.05, 0.15] },
  12: { palettes: [12, 13, 9, 15], speed: [0.20, 0.38], scale: [0.22, 0.45], complexity: [0.30, 0.58], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  13: { palettes: [11, 14, 10, 3], speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.30, 0.58], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  14: { palettes: [13, 15, 11, 7], speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.28, 0.56], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  15: { palettes: [12, 10, 14, 8], speed: [0.20, 0.36], scale: [0.22, 0.44], complexity: [0.28, 0.56], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },

  // BANK C (16..23) [FLT]: PLANOS GRÁFICOS DE ESTUDIO
  16: { palettes: [10, 14, 13, 15], speed: [0.16, 0.32], scale: [0.20, 0.42], complexity: [0.25, 0.52], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  17: { palettes: [11, 14, 6, 10],  speed: [0.16, 0.28], scale: [0.20, 0.40], complexity: [0.25, 0.52], thickness: [0.35, 0.58], chaos: [0.04, 0.12] },
  18: { palettes: [14, 11, 10, 15], speed: [0.16, 0.32], scale: [0.20, 0.42], complexity: [0.28, 0.55], thickness: [0.36, 0.62], chaos: [0.04, 0.14] },
  19: { palettes: [13, 12, 10, 3],  speed: [0.16, 0.30], scale: [0.20, 0.42], complexity: [0.26, 0.52], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  20: { palettes: [15, 10, 11, 6],  speed: [0.16, 0.30], scale: [0.20, 0.40], complexity: [0.28, 0.55], thickness: [0.35, 0.58], chaos: [0.05, 0.16] },
  21: { palettes: [10, 13, 14, 15], speed: [0.18, 0.34], scale: [0.22, 0.44], complexity: [0.26, 0.52], thickness: [0.36, 0.60], chaos: [0.05, 0.16] },
  22: { palettes: [14, 11, 15, 0],  speed: [0.16, 0.32], scale: [0.20, 0.42], complexity: [0.26, 0.54], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  23: { palettes: [12, 13, 14, 7],  speed: [0.16, 0.32], scale: [0.22, 0.44], complexity: [0.28, 0.55], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },

  // BANK D (24..31) [SPC]: OBJETOS VOLUMÉTRICOS 3D
  24: { palettes: [12, 13, 6, 1],   speed: [0.18, 0.32], scale: [0.22, 0.45], complexity: [0.30, 0.60], thickness: [0.35, 0.58], chaos: [0.05, 0.18] },
  25: { palettes: [13, 15, 4, 6],   speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.32, 0.62], thickness: [0.35, 0.60], chaos: [0.05, 0.18] },
  26: { palettes: [11, 13, 15, 10], speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.32, 0.62], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  27: { palettes: [12, 6, 13, 1],   speed: [0.18, 0.34], scale: [0.24, 0.48], complexity: [0.32, 0.60], thickness: [0.35, 0.60], chaos: [0.05, 0.18] },
  28: { palettes: [12, 13, 10, 9],  speed: [0.20, 0.38], scale: [0.24, 0.48], complexity: [0.34, 0.64], thickness: [0.36, 0.62], chaos: [0.05, 0.18] },
  29: { palettes: [12, 13, 15, 0],  speed: [0.20, 0.38], scale: [0.24, 0.48], complexity: [0.35, 0.62], thickness: [0.35, 0.58], chaos: [0.05, 0.18] },
  30: { palettes: [10, 3, 13, 7],   speed: [0.18, 0.34], scale: [0.26, 0.50], complexity: [0.35, 0.62], thickness: [0.35, 0.58], chaos: [0.08, 0.22] },
  31: { palettes: [11, 14, 15, 13], speed: [0.18, 0.36], scale: [0.26, 0.50], complexity: [0.35, 0.64], thickness: [0.38, 0.62], chaos: [0.05, 0.16] },

  // BANK E (32..39) [MIN]: ARCOS, ECLIPSES Y MINIMALISMO CINEMÁTICO
  32: { palettes: [13, 10, 15, 6],  speed: [0.16, 0.30], scale: [0.22, 0.44], complexity: [0.28, 0.56], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  33: { palettes: [10, 6, 5, 13],   speed: [0.16, 0.30], scale: [0.20, 0.40], complexity: [0.25, 0.50], thickness: [0.36, 0.62], chaos: [0.04, 0.14] },
  34: { palettes: [12, 10, 15, 6],  speed: [0.16, 0.30], scale: [0.22, 0.44], complexity: [0.26, 0.52], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  35: { palettes: [14, 11, 10, 3],  speed: [0.16, 0.32], scale: [0.22, 0.44], complexity: [0.28, 0.55], thickness: [0.38, 0.62], chaos: [0.04, 0.14] },
  36: { palettes: [11, 14, 13, 15], speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.30, 0.58], thickness: [0.36, 0.60], chaos: [0.05, 0.15] },
  37: { palettes: [12, 6, 13, 10],  speed: [0.16, 0.30], scale: [0.22, 0.42], complexity: [0.28, 0.54], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  38: { palettes: [13, 11, 14, 10], speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.30, 0.58], thickness: [0.36, 0.60], chaos: [0.05, 0.16] },
  39: { palettes: [15, 10, 12, 6],  speed: [0.16, 0.30], scale: [0.22, 0.44], complexity: [0.28, 0.56], thickness: [0.36, 0.62], chaos: [0.04, 0.14] },

  // BANK F (40..47) [MOT]: COREOGRAFÍAS DE ESCENARIO Y TÓTEMS
  40: { palettes: [14, 12, 10, 11], speed: [0.18, 0.34], scale: [0.22, 0.44], complexity: [0.28, 0.56], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  41: { palettes: [10, 12, 13, 15], speed: [0.16, 0.32], scale: [0.22, 0.42], complexity: [0.26, 0.52], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  42: { palettes: [11, 13, 15, 6],  speed: [0.16, 0.32], scale: [0.22, 0.46], complexity: [0.28, 0.55], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  43: { palettes: [12, 15, 13, 10], speed: [0.18, 0.34], scale: [0.22, 0.44], complexity: [0.28, 0.55], thickness: [0.38, 0.62], chaos: [0.04, 0.14] },
  44: { palettes: [13, 14, 11, 12], speed: [0.18, 0.34], scale: [0.24, 0.48], complexity: [0.30, 0.58], thickness: [0.36, 0.62], chaos: [0.04, 0.14] },
  45: { palettes: [14, 10, 11, 15], speed: [0.18, 0.34], scale: [0.22, 0.44], complexity: [0.28, 0.55], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },
  46: { palettes: [12, 9, 13, 1],   speed: [0.20, 0.36], scale: [0.24, 0.48], complexity: [0.30, 0.60], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  47: { palettes: [12, 13, 10, 6],  speed: [0.18, 0.34], scale: [0.24, 0.46], complexity: [0.28, 0.56], thickness: [0.36, 0.60], chaos: [0.04, 0.14] },

  // BANK G (48..55) [PRO]: STUDIO MASTERPIECES (VISUAL LAB)
  48: { palettes: [10, 15, 3, 6],   speed: [0.18, 0.34], scale: [0.22, 0.48], complexity: [0.35, 0.65], thickness: [0.40, 0.62], chaos: [0.10, 0.25] },
  49: { palettes: [11, 14, 0, 15],  speed: [0.18, 0.36], scale: [0.28, 0.55], complexity: [0.40, 0.70], thickness: [0.40, 0.60], chaos: [0.05, 0.18] },
  50: { palettes: [12, 9, 13, 1],   speed: [0.22, 0.42], scale: [0.25, 0.50], complexity: [0.35, 0.65], thickness: [0.35, 0.65], chaos: [0.05, 0.20] },
  51: { palettes: [15, 10, 11, 14], speed: [0.18, 0.35], scale: [0.26, 0.52], complexity: [0.38, 0.68], thickness: [0.38, 0.62], chaos: [0.08, 0.22] },
  52: { palettes: [5, 13, 10, 4],   speed: [0.20, 0.40], scale: [0.28, 0.56], complexity: [0.40, 0.68], thickness: [0.38, 0.60], chaos: [0.10, 0.25] },
  53: { palettes: [7, 13, 12, 11],  speed: [0.22, 0.40], scale: [0.24, 0.50], complexity: [0.40, 0.72], thickness: [0.35, 0.60], chaos: [0.05, 0.18] },
  54: { palettes: [14, 11, 10, 3],  speed: [0.18, 0.34], scale: [0.25, 0.50], complexity: [0.32, 0.58], thickness: [0.32, 0.55], chaos: [0.08, 0.22] },
  55: { palettes: [12, 13, 0, 9],   speed: [0.22, 0.42], scale: [0.28, 0.52], complexity: [0.35, 0.65], thickness: [0.35, 0.58], chaos: [0.05, 0.18] },

  // BANK H (56..63) [HOLO]: AFTERLIFE & ERIC PRYDZ
  56: { palettes: [17, 16, 13, 12], speed: [0.18, 0.36], scale: [0.26, 0.52], complexity: [0.36, 0.68], thickness: [0.34, 0.60], chaos: [0.06, 0.20] },
  57: { palettes: [16, 17, 12, 6],  speed: [0.16, 0.32], scale: [0.24, 0.48], complexity: [0.32, 0.62], thickness: [0.36, 0.62], chaos: [0.04, 0.16] },
  58: { palettes: [16, 12, 17, 13], speed: [0.20, 0.38], scale: [0.26, 0.52], complexity: [0.35, 0.66], thickness: [0.35, 0.60], chaos: [0.04, 0.16] },
  59: { palettes: [16, 17, 12, 15], speed: [0.16, 0.34], scale: [0.24, 0.48], complexity: [0.34, 0.64], thickness: [0.36, 0.62], chaos: [0.05, 0.18] },
  60: { palettes: [17, 12, 16, 13], speed: [0.20, 0.40], scale: [0.28, 0.56], complexity: [0.38, 0.68], thickness: [0.34, 0.60], chaos: [0.05, 0.18] },
  61: { palettes: [16, 6, 17, 15],  speed: [0.18, 0.34], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.36, 0.62], chaos: [0.06, 0.18] },
  62: { palettes: [17, 16, 13, 15], speed: [0.18, 0.36], scale: [0.26, 0.52], complexity: [0.36, 0.66], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  63: { palettes: [17, 16, 12, 0],  speed: [0.20, 0.40], scale: [0.26, 0.52], complexity: [0.36, 0.66], thickness: [0.35, 0.60], chaos: [0.04, 0.16] },

  // BANK I (64..71) [ART]: PEXELS VJ LOOPS
  64: { palettes: [18, 13, 19, 17], speed: [0.18, 0.36], scale: [0.26, 0.52], complexity: [0.35, 0.68], thickness: [0.34, 0.60], chaos: [0.06, 0.20] },
  65: { palettes: [18, 15, 19, 17], speed: [0.16, 0.32], scale: [0.24, 0.50], complexity: [0.36, 0.68], thickness: [0.35, 0.60], chaos: [0.06, 0.20] },
  66: { palettes: [18, 13, 14, 10], speed: [0.16, 0.34], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.06, 0.20] },
  67: { palettes: [19, 15, 14, 18], speed: [0.18, 0.36], scale: [0.26, 0.52], complexity: [0.36, 0.68], thickness: [0.35, 0.60], chaos: [0.05, 0.18] },
  68: { palettes: [18, 17, 14, 12], speed: [0.20, 0.40], scale: [0.26, 0.52], complexity: [0.36, 0.68], thickness: [0.34, 0.60], chaos: [0.05, 0.18] },
  69: { palettes: [1, 16, 17, 12],  speed: [0.20, 0.40], scale: [0.25, 0.52], complexity: [0.35, 0.65], thickness: [0.35, 0.60], chaos: [0.04, 0.16] },
  70: { palettes: [19, 12, 18, 15], speed: [0.18, 0.38], scale: [0.26, 0.52], complexity: [0.35, 0.66], thickness: [0.34, 0.60], chaos: [0.05, 0.18] },
  71: { palettes: [13, 17, 14, 19], speed: [0.20, 0.38], scale: [0.26, 0.54], complexity: [0.35, 0.66], thickness: [0.35, 0.60], chaos: [0.04, 0.16] },

  // BANK J (72..79) [TUN]: 3D TUNNELS & INFINITY PORTALS
  72: { palettes: [20, 14, 0, 21],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.35, 0.66], thickness: [0.34, 0.60], chaos: [0.06, 0.18] },
  73: { palettes: [21, 17, 12, 20], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },
  74: { palettes: [21, 13, 18, 12], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  75: { palettes: [20, 18, 14, 21], speed: [0.18, 0.36], scale: [0.25, 0.52], complexity: [0.35, 0.65], thickness: [0.34, 0.58], chaos: [0.06, 0.18] },
  76: { palettes: [21, 20, 0, 13],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },
  77: { palettes: [17, 21, 20, 12], speed: [0.22, 0.38], scale: [0.26, 0.52], complexity: [0.36, 0.68], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  78: { palettes: [20, 12, 14, 21], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.35, 0.60], chaos: [0.05, 0.18] },
  79: { palettes: [21, 20, 13, 17], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.60], chaos: [0.05, 0.18] },

  // BANK K (80..87) [OPT]: HYPNOTIC OPTICAL TUNNELS
  80: { palettes: [22, 17, 21, 1],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.05, 0.16] },
  81: { palettes: [21, 22, 7, 17],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  82: { palettes: [23, 20, 22, 7],  speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  83: { palettes: [1, 22, 17, 16],  speed: [0.18, 0.34], scale: [0.22, 0.48], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.05, 0.16] },
  84: { palettes: [22, 21, 13, 20], speed: [0.20, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.60], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  85: { palettes: [22, 21, 7, 17],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  86: { palettes: [23, 14, 20, 13], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.35, 0.60], chaos: [0.04, 0.14] },
  87: { palettes: [22, 17, 1, 21],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },

  // BANK L (88..95) [FLX]: FESTIVAL, LIMINAL, BOKEH & CHROMATIC REFLECTIONS
  88: { palettes: [24, 21, 0, 22],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.05, 0.16] },
  89: { palettes: [24, 5, 21, 12],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },
  90: { palettes: [20, 14, 24, 22], speed: [0.22, 0.38], scale: [0.24, 0.52], complexity: [0.36, 0.68], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  91: { palettes: [22, 17, 25, 21], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.35, 0.60], chaos: [0.05, 0.16] },
  92: { palettes: [25, 13, 18, 22], speed: [0.16, 0.32], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.35, 0.60], chaos: [0.04, 0.14] },
  93: { palettes: [23, 19, 10, 24], speed: [0.18, 0.34], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  94: { palettes: [25, 1, 16, 22],  speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  95: { palettes: [24, 25, 21, 20], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.16] },

  // BANK M (96..103) [PIX]: TOP PIXABAY VJ LOOPS
  96:  { palettes: [26, 21, 24, 0],  speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.32, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  97:  { palettes: [27, 24, 22, 16], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  98:  { palettes: [24, 27, 21, 22], speed: [0.22, 0.38], scale: [0.24, 0.52], complexity: [0.34, 0.66], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },
  99:  { palettes: [1, 16, 22, 27],  speed: [0.16, 0.32], scale: [0.24, 0.48], complexity: [0.30, 0.60], thickness: [0.32, 0.56], chaos: [0.04, 0.14] },
  100: { palettes: [27, 26, 13, 14], speed: [0.18, 0.34], scale: [0.24, 0.48], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  101: { palettes: [6, 27, 19, 24],  speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  102: { palettes: [20, 23, 21, 26], speed: [0.20, 0.38], scale: [0.24, 0.52], complexity: [0.34, 0.66], thickness: [0.34, 0.58], chaos: [0.05, 0.16] },
  103: { palettes: [20, 26, 18, 21], speed: [0.22, 0.38], scale: [0.24, 0.52], complexity: [0.32, 0.66], thickness: [0.34, 0.60], chaos: [0.05, 0.16] },

  // BANK N (104..111) [RIG]: STAGE ARCHITECTURAL LED RIG PACK
  104: { palettes: [28, 1, 29, 16], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  105: { palettes: [28, 1, 29, 22], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  106: { palettes: [28, 1, 29, 16], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  107: { palettes: [28, 1, 29, 16], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  108: { palettes: [28, 1, 29, 22], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  109: { palettes: [28, 1, 29, 16], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  110: { palettes: [28, 1, 29, 22], speed: [0.18, 0.36], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  111: { palettes: [28, 1, 29, 16], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },

  // BANK O (112..119) [SPK]: 3D COLOR, PUNTOS DISCO, PARTÍCULAS Y SPARKS
  112: { palettes: [20, 21, 16, 26], speed: [0.22, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.66], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  113: { palettes: [18, 22, 24, 28], speed: [0.20, 0.36], scale: [0.24, 0.48], complexity: [0.32, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  114: { palettes: [27, 24, 22, 16], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.15] },
  115: { palettes: [24, 25, 20, 22], speed: [0.18, 0.34], scale: [0.24, 0.50], complexity: [0.34, 0.66], thickness: [0.35, 0.60], chaos: [0.04, 0.14] },
  116: { palettes: [14, 27, 24, 21], speed: [0.22, 0.38], scale: [0.24, 0.50], complexity: [0.34, 0.64], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  117: { palettes: [22, 17, 25, 28], speed: [0.20, 0.36], scale: [0.24, 0.50], complexity: [0.34, 0.62], thickness: [0.34, 0.58], chaos: [0.04, 0.14] },
  118: { palettes: [16, 22, 20, 29], speed: [0.20, 0.38], scale: [0.24, 0.50], complexity: [0.36, 0.68], thickness: [0.32, 0.56], chaos: [0.04, 0.15] },
  119: { palettes: [27, 14, 24, 21], speed: [0.22, 0.40], scale: [0.26, 0.52], complexity: [0.34, 0.66], thickness: [0.34, 0.58], chaos: [0.05, 0.16] },
  ...EXTRA_CURATED_LOOKS_200
};

/**
 * Presets del Asistente Fácil (Wizard de 1 Clic para técnicos sin experiencia)
 */
const WIZARD_PRESETS = [
  {
    id: 'AUTO_PRO_56',
    icon: '✨',
    title: 'TODO EN AUTO (200 LOOPS PRO)',
    badge: 'RECOMENDADO',
    desc: 'Recorre los 200 loops en 25 familias (Neón/Espejos, Láseres, Túneles Cyber, Prismas 3D, Puntos, Sparks, Ondas, Mandalas, Stage Rig y más) más de 3 horas sin repetir.',
    pool: 'ALL',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 124,
    speed: 0.24,
    styleMode: 0,
    startGen: 48,
    palettes: [10, 11, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]
  },
  {
    id: 'NEON_LASER_200',
    icon: '⚡',
    title: 'NEÓN, ESPEJOS, LÁSER & CYBER',
    badge: 'NUEVO 200',
    desc: '24 visuales de espejos neón infinitos, abanicos láser de escenario y túneles cyber 3D.',
    pool: 'WIZ_NEON_LASER',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 128,
    speed: 0.26,
    styleMode: 0,
    startGen: 120,
    palettes: [16, 18, 20, 22, 28]
  },
  {
    id: 'DOTS_SPARKS_200',
    icon: '🎆',
    title: 'PUNTOS DISCO, PARTÍCULAS & SPARKS',
    badge: 'NUEVO 200',
    desc: '24 visuales de esferas/túneles de puntos, constelaciones, cometas, galaxias 3D y fuentes de chispas.',
    pool: 'WIZ_DOTS_SPARKS',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 152,
    palettes: [14, 22, 24, 25, 27]
  },
  {
    id: 'PRISMS_KALEIDO_200',
    icon: '💎',
    title: 'PRISMAS 3D, ONDAS & MANDALAS',
    badge: 'NUEVO 200',
    desc: '40 visuales de prismas 3D multicolor, ondas seda, caleidoscopios, arquitectura LED e ilusiones ópticas.',
    pool: 'WIZ_PRISMS_KLD',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 124,
    speed: 0.24,
    styleMode: 0,
    startGen: 144,
    palettes: [20, 21, 23, 24, 26, 27]
  },
  {
    id: 'SPARKS_3D_PACK',
    icon: '🎆',
    title: '3D COLOR, PUNTOS & SPARKS (PIXABAY)',
    badge: 'NUEVO 120',
    desc: '8 visuales de prismas 3D multicolor, arcos combinados, túneles de puntos disco, partículas bokeh, espirales de fuego y chispas.',
    pool: 'SPK',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 112,
    palettes: [20, 22, 24, 27, 14, 16]
  },
  {
    id: 'STAGE_RIG_LED',
    icon: '💡',
    title: 'STAGE LED RIG (TECHNO / ARQUITECTURA)',
    badge: 'NUEVO 112',
    desc: '8 escenarios arquitectónicos con tubos LED blancos, persianas metálicas, rombos simétricos y puente central de luz.',
    pool: 'RIG',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 128,
    speed: 0.28,
    styleMode: 0,
    startGen: 104,
    palettes: [28, 1, 29, 16, 22]
  },
  {
    id: 'BEAT_LINES_DARK',
    icon: '⬛',
    title: 'LÍNEAS BEAT · FONDO NEGRO',
    badge: 'CADA BEAT',
    desc: 'Líneas paralelas y tubos LED alternando 2 colores entre sí en cada beat sobre fondo negro puro.',
    pool: 'WIZ_LINES_BEAT',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    bgFillMode: 5,
    lineBeatMode: 1,
    startGen: 2,
    palettes: [0, 20, 24, 26, 21, 12]
  },
  {
    id: 'BEAT_LINES_BG',
    icon: '🎨',
    title: 'LÍNEAS BEAT · FONDO COLOR',
    badge: 'CADA BEAT',
    desc: 'Bandas de fondo entre líneas alternando 2 colores en cada beat con separadores luminosos de alto contraste.',
    pool: 'WIZ_LINES_BEAT',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    bgFillMode: 2,
    lineBeatMode: 2,
    startGen: 8,
    palettes: [20, 14, 24, 0, 23, 11]
  },
  {
    id: 'BEAT_LINES_HYBRID',
    icon: '⚡',
    title: 'LÍNEAS BEAT · HÍBRIDO AUTO',
    badge: 'CADA BEAT',
    desc: 'Combina automáticamente fondo negro con líneas bicolor y bandas de color alternas al ritmo de cada beat.',
    pool: 'WIZ_LINES_BEAT',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    bgFillMode: 0,
    lineBeatMode: 3,
    startGen: 104,
    palettes: [24, 20, 26, 21, 0, 14]
  },
  {
    id: 'PIXABAY_BEST',
    icon: '🎬',
    title: 'TOP PIXABAY (SYNTHWAVE, 3D & FRACTAL)',
    badge: 'NUEVO 104',
    desc: 'Cañón Synthwave, túnel Voronoi bio-cromo, triángulos neón, Mandelbulb 3D, nudo marmolado, galaxia oro, cristal catedral y pentágono láser.',
    pool: 'PIX',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 96,
    palettes: [26, 27, 24, 20, 21]
  },
  {
    id: 'FESTIVAL_CINEMA',
    icon: '🪩',
    title: 'REFLEJOS, BOKEH & CINE 4K',
    badge: 'NUEVO 4K',
    desc: 'Corredor liminal espejo, túnel acanalado con LEDs, corchetes con god rays, esferas bokeh y seda cáustica.',
    pool: 'FLX',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 88,
    palettes: [24, 25, 22, 23, 20]
  },
  {
    id: 'OPTICAL_HYPNO',
    icon: '👁️',
    title: 'ÓPTICO & TÚNELES HIPNO',
    badge: 'NUEVO PEXELS',
    desc: 'Estrella 5 puntas hipnótica, rejilla hiperbólica, vórtice poligonal, moiré, espiral 3D y sunburst.',
    pool: 'OPT',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 80,
    palettes: [22, 23, 21, 17, 20]
  },
  {
    id: 'TUNNELS_3D',
    icon: '🌀',
    title: 'TÚNELES 3D INFINITOS (NEÓN)',
    badge: 'NUEVO 3D',
    desc: '8 túneles 3D psicodélicos, portales infinitos futuristas, panal hexagonal, prisma láser e hiperespacio.',
    pool: 'TUN',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 72,
    palettes: [20, 21, 0, 14, 17]
  },
  {
    id: 'ORGANIC_ART',
    icon: '🧬',
    title: 'ORGÁNICO & ÓPTICO (PEXELS ART)',
    badge: 'VARIEDAD PEXELS',
    desc: 'Cáusticas de seda, nebulosas, burbujas, mandalas vidriera, op-art y pasillo blanco.',
    pool: 'ART',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 124,
    speed: 0.24,
    styleMode: 0,
    startGen: 64,
    palettes: [18, 19, 15, 14, 17]
  },
  {
    id: 'AFTERLIFE_HOLO',
    icon: '🌌',
    title: 'AFTERLIFE / HOLO (ANYMA & PRYDZ)',
    badge: '3D ESTADIO',
    desc: 'Columnas 3D, busto cibernético, portales monolíticos, láseres con humo y holografía.',
    pool: 'HOLO',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 124,
    speed: 0.24,
    styleMode: 0,
    startGen: 57,
    palettes: [16, 17, 12, 13, 15]
  },
  {
    id: 'TECHNO',
    icon: '⚡',
    title: 'TECHNO / UNDERGROUND',
    badge: 'CLUB',
    desc: 'Túneles cromados, pasillos 3D, láseres y geometría oscura de club nocturno.',
    pool: 'WIZ_TECHNO',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 132,
    speed: 0.30,
    styleMode: 0,
    startGen: 50,
    palettes: [12, 9, 13, 8, 1]
  },
  {
    id: 'FULL_COLOR',
    icon: '🌈',
    title: 'FIESTA / FULL COLOR',
    badge: 'VISUAL LAB',
    desc: 'Pantallas 100% llenas de color vivo, ciudades 3D, seda líquida y pop gráfico.',
    pool: 'WIZ_COLOR',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 49,
    palettes: [14, 11, 10, 0, 3, 15]
  },
  {
    id: 'ELEGANTE',
    icon: '🥂',
    title: 'ELEGANTE / BODA / LENTO',
    badge: 'SUAVE',
    desc: 'Movimiento muy lento y elegante (seda, arcos, eclipses), cero agresividad.',
    pool: 'WIZ_CHILL',
    mode: 'HYPNOTIC_SLOW',
    triggerBars: 32,
    bpm: 108,
    speed: 0.16,
    styleMode: 0,
    startGen: 48,
    palettes: [10, 6, 3, 13, 15]
  },
  {
    id: 'FESTIVAL',
    icon: '🔥',
    title: 'HORA PUNTA / DROP FESTIVAL',
    badge: 'ENERGÍA',
    desc: 'Cambios más rápidos y visuales de máximo impacto para el momento top.',
    pool: 'PRO_MIX',
    mode: 'FESTIVAL_PEAK',
    triggerBars: 8,
    bpm: 128,
    speed: 0.38,
    styleMode: 0,
    startGen: 51,
    palettes: [12, 14, 11, 13, 0]
  },
  {
    id: 'DJ_LOGO',
    icon: '🎧',
    title: 'FONDO LIMPIO PARA LOGO DJ',
    badge: 'CABINA',
    desc: 'Marcos, arcos y fondos equilibrados para que el logo o texto del DJ destaque.',
    pool: 'WIZ_LOGO',
    mode: 'HYPNOTIC_SLOW',
    triggerBars: 32,
    bpm: 124,
    speed: 0.20,
    styleMode: 0,
    startGen: 41,
    palettes: [10, 12, 13, 6, 15]
  }
];
const MACRO_DEFS = [
  {
    key: 'speed',
    index: 0,
    code: '1',
    name: 'VELOCIDAD',
    sub: 'Lento ⟷ Rápido',
    defaultVal: 0.22,
    defaultLfo: 'OFF',
    defaultDepth: 0.10,
    defaultRate: 0.12,
    audioBand: 'none',
    audioAmount: 0.0
  },
  {
    key: 'scale',
    index: 1,
    code: '2',
    name: 'CANTIDAD / ZOOM',
    sub: 'Pocas grandes ⟷ Más',
    defaultVal: 0.24,
    defaultLfo: 'OFF',
    defaultDepth: 0.15,
    defaultRate: 0.12,
    audioBand: 'none',
    audioAmount: 0.15
  },
  {
    key: 'complexity',
    index: 2,
    code: '3',
    name: 'CAPAS / DETALLE',
    sub: 'Simple ⟷ Complejo',
    defaultVal: 0.25,
    defaultLfo: 'OFF',
    defaultDepth: 0.15,
    defaultRate: 0.12,
    audioBand: 'none',
    audioAmount: 0.15
  },
  {
    key: 'thickness',
    index: 3,
    code: '4',
    name: 'GROSOR DE LÍNEA',
    sub: 'Fina ⟷ Rellena',
    defaultVal: 0.38,
    defaultLfo: 'SINE',
    defaultDepth: 0.26,
    defaultRate: 0.12,
    audioBand: 'bass',
    audioAmount: 0.30
  },
  {
    key: 'rotation',
    index: 4,
    code: '5',
    name: 'INCLINACIÓN / GIRO',
    sub: '0% = Totalmente Recto',
    defaultVal: 0.00,
    defaultLfo: 'OFF',
    defaultDepth: 0.12,
    defaultRate: 0.10,
    audioBand: 'none',
    audioAmount: 0.0
  },
  {
    key: 'chaos',
    index: 5,
    code: '6',
    name: 'MOVIMIENTO EXTRA',
    sub: 'Quieto ⟷ Desplazado',
    defaultVal: 0.08,
    defaultLfo: 'OFF',
    defaultDepth: 0.15,
    defaultRate: 0.12,
    audioBand: 'none',
    audioAmount: 0.15
  },
  {
    key: 'strobe',
    index: 6,
    code: '7',
    name: 'PARPADEO BPM',
    sub: '0% = Sin Parpadeo',
    defaultVal: 0.00,
    defaultLfo: 'OFF',
    defaultDepth: 0.10,
    defaultRate: 0.25,
    audioBand: 'none',
    audioAmount: 0.20
  },
  {
    key: 'colorShift',
    index: 7,
    code: '8',
    name: 'CAMBIO DE COLOR',
    sub: 'Velocidad de Paleta',
    defaultVal: 0.12,
    defaultLfo: 'OFF',
    defaultDepth: 0.10,
    defaultRate: 0.05,
    audioBand: 'none',
    audioAmount: 0.05
  }
];
const LFO_WAVES = ['OFF', 'SINE', 'TRI', 'PERLIN', 'STEP'];
const AUTOPILOT_MODES = {
  HYPNOTIC_SLOW: {
    id: 'HYPNOTIC_SLOW',
    name: '🌿 SUAVE / ELEGANTE (EVENTO)',
    desc: 'Movimiento lento, pocas figuras grandes sobre fondo negro, cero parpadeo y cero efectos (Ideal para pantallas de evento)',
    lfoSpeedMult: 0.25,
    lfoDepthMult: 0.55,
    crossfadeDurationSec: 6.5,
    fxProbability: 0.0,
    strobeCeiling: 0.0,
    chaosCeiling: 0.15
  },
  CLUB_DYNAMIC: {
    id: 'CLUB_DYNAMIC',
    name: '🎵 CLUB EQUILIBRADO',
    desc: 'Evolución constante y rítmica de formas geométricas, grosores y colores sin marear',
    lfoSpeedMult: 0.55,
    lfoDepthMult: 0.80,
    crossfadeDurationSec: 4.5,
    fxProbability: 0.0,
    strobeCeiling: 0.10,
    chaosCeiling: 0.30
  },
  FESTIVAL_PEAK: {
    id: 'FESTIVAL_PEAK',
    name: '⚡ ENERGÍA / DROP',
    desc: 'Cambios más rápidos y mayor contraste para momentos fuertes de la sesión',
    lfoSpeedMult: 1.00,
    lfoDepthMult: 1.05,
    crossfadeDurationSec: 2.2,
    fxProbability: 0.25,
    strobeCeiling: 0.45,
    chaosCeiling: 0.55
  },
  FULL_RANDOM_CHAOS: {
    id: 'FULL_RANDOM_CHAOS',
    name: '🔥 CAOS CREATIVO',
    desc: 'Variación intensa de formas, barridos y efectos para momentos puntuales',
    lfoSpeedMult: 1.35,
    lfoDepthMult: 1.25,
    crossfadeDurationSec: 1.2,
    fxProbability: 0.55,
    strobeCeiling: 0.70,
    chaosCeiling: 0.75
  }
};
const BAR_STEP_OPTIONS = [0, 1, 4, 8, 16];
const BAR_STEP_SEQUENCES = {
  speed:      [0.18, 0.46, 0.24, 0.62, 0.16, 0.36],
  scale:      [0.14, 0.58, 0.26, 0.80, 0.18, 0.44],
  complexity: [0.16, 0.54, 0.26, 0.72, 0.20, 0.42],
  thickness:  [0.18, 0.68, 0.32, 0.84, 0.24, 0.52],
  rotation:   [0.00, 0.25, 0.50, 0.75, 0.125, 0.875],
  chaos:      [0.04, 0.42, 0.15, 0.64, 0.08, 0.32],
  strobe:     [0.00, 0.00, 0.00, 0.30],
  colorShift: [0.08, 0.45, 0.20, 0.68]
};
function createInitialState() {
  const macros = {};
  for (const def of MACRO_DEFS) {
    macros[def.key] = {
      base: def.defaultVal,
      modulated: def.defaultVal,
      lfoWave: def.defaultLfo,
      lfoDepth: def.defaultDepth,
      lfoRate: def.defaultRate,
      lfoPhaseOffset: def.index * 0.713,
      audioBand: def.audioBand,
      audioAmount: def.audioAmount,
      barStepBars: 0,       // 0 = Fijo/Manual | 1, 4, 8, 16 = Salta de golpe cada X compases
      barStepIndex: 0       // Índice actual dentro de BAR_STEP_SEQUENCES[key]
    };
  }

  return {
    // Session & Engine Telemetry
    sessionStartTime: performance.now(),
    renderTime: 0,
    accumulatedPhase: 0,
    entropySeed: Math.random() * 1000,
    fps: 60,
    frameTimeMs: 16.6,
    resolutionScale: 1.0,
    bgMode: 'SOLID',          // 'SOLID' | 'ALPHA' | 'CHROMA'
    bgFillMode: 0,            // 0: Auto Variado, 1: Colores Reales, 2: Líneas+Degradado, 3: Cuadros, 4: Acuarela/Seda, 5: Negro Puro
    bgFillAutoResolved: 1,    // Valor efectivo cuando bgFillMode === 0 (rota 1 -> 2 -> 3 -> 4)
    lineBeatMode: 0,          // 0: Normal, 1: Líneas Bicolor/Beat (Negro), 2: Fondo Bicolor/Beat, 3: Híbrido Auto
    uiHidden: (typeof window !== 'undefined' && window.location && window.location.search.includes('kiosk=1')),
    simpleUiMode: true,       // Abre por defecto en MODO FÁCIL / INTUITIVO
    helpModalOpen: false,
    logoDataUrl: '',          // Imagen PNG transparente activa en Base64/DataURL
    logoSlots: [null, null, null, null], // 4 Memorias rápidas de Logos de DJs para la sesión
    presets: [null, null, null, null, null, null, null, null], // 8 Looks completos guardados (Apertura, Pico, Cierre...)
    autoQuality: true,        // Baja/sube la resolución interna sola si la GPU no llega a los FPS de la pantalla
    transition: { bars: 4 },  // Transición al cargar un Look: 0 = corte, 1/2/4/8/16 compases
    calmColor: true,          // 🐢 Color suave (anti-feria): los colores cambian muy despacio y sin saltos
    colorPhase: 0.0,          // Deriva de color acumulada (la calcula el Autopilot)
    colorOffset: 0.0,         // Desplazamiento de color del fader 8 con límite de velocidad
    cameras: [],              // Cámaras detectadas [{ deviceId, label }]
    text: {
      enabled: false,         // Mostrar texto encima de los visuales
      content: '',            // Texto (máx. 140 caracteres, '\n' = 2 líneas)
      font: 0,                // TEXT_FONTS
      fxMode: 1,              // TEXT_FX_MODES
      reveal: 0,              // OVERLAY_REVEAL_MODES (0 = Siempre fijo, 1..5 = Auto-Reveal)
      pos: 0,                 // TEXT_POS_MODES
      scale: 0.5,             // Tamaño (0.15 .. 1.0)
      opacity: 1.0,           // Opacidad (0.1 .. 1.0)
      colorMode: 0,           // TEXT_COLOR_MODES
      backdrop: 0.4,          // Sombra protectora detrás del texto
      scrollSpeed: 0.5,       // Velocidad del ticker
      version: 0              // Sube cuando cambia el texto o la fuente (regenera la textura)
    },
    media: {
      enabled: false,         // Mostrar la capa de vídeo / GIF / cámara
      source: 'none',         // 'none' | 'file' | 'camera'
      url: '',                // '/media/xxx.mp4' o 'blob:...'
      kind: 'video',          // 'video' | 'gif' | 'image'
      name: '',
      opacity: 1.0,
      blend: 0,               // MEDIA_BLEND_MODES
      fx: 0,                  // MEDIA_FX_MODES
      fit: 0,                 // 0: Llenar | 1: Encajar | 2: Estirar X×Y
      mirror: false,          // Espejo horizontal (cámara)
      beatZoom: 0.0,          // Golpe de zoom con el bombo
      speed: 1.0,             // Velocidad de reproducción
      cameraId: '',
      version: 0
    },
    signage: {
      enabled: false,         // true = Modo Kiosco Publicidad (arranca solo al encender el Mini-PC)
      useAllMedia: true,      // true = reproduce todos los vídeos/fotos de /media/ | false = solo playlist
      playlist: [],           // [{ url, kind, name }] cuando useAllMedia=false o para ordenar elementos
      slideSeconds: 8,        // segundos por foto/GIF en el carrusel (2..300)
      fit: 0,                 // 0: Llenar (Cover) | 1: Encajar (Contain) | 2: Estirar exacto X×Y
      transition: 1,          // 0: Corte | 1: Fundido | 2: Zoom | 3: Deslizar | 4: Cortina | 5: Iris | 6: Aleatorio
      fadeSeconds: 0.7,       // duración total de la transición (0.4 = rápido, 0.8 = suave, 1.5 = lento)
      transModeActive: 1,     // modo efectivo durante la transición (1..5)
      transProgress: 0.0,     // progreso GPU (0 = visible, 1 = oculto)
      transDir: 0.0,          // -1 = saliendo, +1 = entrando
      paused: false,
      currentIndex: 0,
      totalItems: 0,
      currentName: '',
      remainingSec: 0
    },
    media2: {
      enabled: false,         // Capa de vídeo / foto para Zona 2 de Publicidad
      source: 'none',         // 'none' | 'file' | 'camera'
      url: '',
      kind: 'video',
      name: '',
      opacity: 1.0,
      blend: 0,
      fx: 0,
      fit: 0,
      mirror: false,
      beatZoom: 0.0,
      speed: 1.0,
      cameraId: '',
      version: 0
    },
    signage2: {
      enabled: false,         // Zona 2 independiente (mismo HDMI, coordenadas X, Y, Ancho, Alto en píxeles)
      x: 512,
      y: 0,
      width: 1024,
      height: 512,
      useAllMedia: false,     // false = Zona 2 reproduce solo los archivos marcados en su propia playlist
      playlist: [],
      slideSeconds: 8,
      fit: 0,                 // 0: Llenar (Cover) | 1: Encajar (Contain) | 2: Estirar exacto X×Y
      transition: 1,          // 0: Corte | 1: Fundido | 2: Zoom | 3: Deslizar | 4: Cortina | 5: Iris | 6: Aleatorio
      fadeSeconds: 0.7,
      transModeActive: 1,
      transProgress: 0.0,
      transDir: 0.0,
      paused: false,
      currentIndex: 0,
      totalItems: 0,
      currentName: '',
      remainingSec: 0
    },
    midi: {
      supported: false,       // El navegador soporta Web MIDI
      enabled: false,         // El usuario ha activado la escucha de MIDI Clock
      receiving: false,       // Llegan pulsos de reloj ahora mismo
      deviceName: '',         // Nombre del dispositivo que envía el reloj
      clockBpm: 0             // BPM medido por el reloj MIDI
    },

    // Global Shape, Render Style, Kinetic Sweep & Line-Weight Modulators
    shapeMode: 0,             // 0: AUTO, 1: SQUARES, 2: TRIANGLES, 3: HEXAGONS, 4: DIAMONDS, 5: LINES
    styleMode: 0,             // 0: Normal (Estudio / PRO con color e iluminación)
    sweepMode: 0,             // 0: OFF, 1: L->R, 2: R->L, 3: PING-PONG, 4: SPLIT, 5: CURTAIN WIPE
    weightMode: 1,            // 1: Respira suavemente entre línea fina y gruesa
    pureFlatBypassFx: true,   // Mantiene la imagen nítida sin borrosidades ni RGBs aleatorios
    activeBankTab: 'PRO',     // Arranca en el banco 'PRO' (Visual Lab) para máximo impacto gráfico
    autopilotBankPool: 'ALL', // Rota por los 56 loops mejorados a nivel PRO para sesiones largas sin repetición
    activeWizardPreset: 'AUTO_PRO_56',
    wizardSpeed: 'normal',

    // Dual-Deck A/B Generator & Crossfade State
    deckA: 48,                // Arranca en PRO-49: LIQUID SILK / MARBLE (color pleno con relieve)
    deckB: 49,                // Deck B en PRO-50: CUBE CITY 3D
    crossfade: 0.0,
    autoCrossfading: false,
    crossfadeStartVal: 0.0,
    crossfadeTargetVal: 0.0,
    crossfadeElapsed: 0.0,
    crossfadeDuration: 6.5,

    // Palette State
    paletteActive: 10,        // GRIDFLOW SILK (Terracota, Carmesí y Oro)
    paletteTarget: 10,
    paletteMix: 0.0,
    autoRotatePalette: true,

    // 8 Real-Time Macro Parameters
    macros,

    // 6-Stage Post-Processing FX Rack + Efecto 3D Global + Logo PNG DJ en Vivo
    fx: {
      effect3d: {
        mode: 0,                // 0: 2D Normal, 1: Plano Flotante 3D, 2: Relieve / Extrusión 3D, 3: Curva / Cilindro 3D
        amount: 0.55            // Profundidad / Inclinación 3D (0.10 .. 1.0)
      },
      logo: {
        enabled: false,         // Mostrar / Ocultar Logo PNG encima de los visuales
        fxMode: 1,              // 0..11 (LOGO_FX_MODES)
        reveal: 0,              // 0..5 (OVERLAY_REVEAL_MODES)
        scale: 0.44,            // Tamaño del Logo (0.15 .. 1.0)
        opacity: 0.96,          // Opacidad del Logo (0.10 .. 1.0)
        backdrop: 0.65,         // Sombra oscura protectora detrás del logo para que se lea siempre perfecto (0.0 .. 1.0)
        pos: 0,                 // 0: Centro, 1: Arriba Cabina, 2: Esquina Inferior Derecha
        tint: false,            // false: Color/Blanco original del PNG, true: Teñir con la paleta activa
        aspect: 2.4,            // Proporción ancho/alto del PNG (se auto-calcula al subir imagen)
        activeSlot: 0,          // Slot activo (0..3)
        version: 0              // Contador de sincronización cuando cambia la imagen
      },
      mapping: {
        offsetX: 0.0,           // Mover Pantalla Izquierda ⟷ Derecha (-0.80 .. +0.80)
        offsetY: 0.0,           // Mover Pantalla Abajo ⟷ Arriba (-0.80 .. +0.80)
        scaleX: 1.0,            // Ancho de Pantalla (0.15 .. 1.50)
        scaleY: 1.0,            // Alto de Pantalla (0.15 .. 1.50)
        keystoneX: 0.0,         // Corrección Trapezoidal Horizontal (-0.60 .. +0.60)
        keystoneY: 0.0,         // Corrección Trapezoidal Vertical (-0.60 .. +0.60)
        sliceMode: 0,           // 0: 1 Pantalla, 1: Tótems Verticales, 2: Cabina DJ + 2 Tótems, 3: Bandas Horizontales, 4: Matriz LED, 5: Módulos a Medida (8)
        sliceCount: 3,          // Número de Tótems/Slices (2 a 6)
        sliceGap: 0.04,         // Hueco negro entre Slices (0.00 .. 0.18)
        sliceClone: true,       // true: Re-encuadrar visual en cada Slice | false: Cortar como máscara
        sliceOutlineMode: 0,    // 0..11 (SLICE_OUTLINE_MODES)
        sliceOutlineWidth: 0.35,// Grosor del borde animado (0.05 .. 1.0)
        sliceOutlineIntensity: 0.90, // Brillo / intensidad del outline (0.10 .. 1.0)
        sliceOutlineSpeed: 0.50,// Velocidad de recorrido / chaser (0.05 .. 1.0)
        sliceOutlineColor: 0,   // 0..4 (SLICE_OUTLINE_COLORS)
        sliceOutlineOnly: false,// true = Fondo negro puro + solo contornos de los slices
        sliceOutlineAuto: false,// true = Cambia automáticamente de efecto de outline cada 8 compases
        customSlices: defaultCustomSlices(), // Hasta 8 módulos rectangulares a medida (x, y, w, h en 0..1 desde arriba-izq.)
        showTestGrid: false,    // Muestra Carta de Ajuste / Rejilla de Encuadre en pantalla
        cornerPin: false,       // Corner-pin: arrastrar las 4 esquinas para encajar en cualquier superficie
        corners: defaultCorners(),  // Proyector 1: TL, TR, BR, BL (x→derecha, y→abajo, 0..1)
        corners2: defaultCorners(), // Proyector 2 (solo edge blending "2 proyectores en 1 ventana")
        masks: defaultMasks(),  // 4 máscaras negras rectangulares (tapar cabina, columnas, puertas...)
        ledScalerEnabled: false,// Escalador por píxeles exactos X × Y para pantallas LED más pequeñas (modo enviadora NovaStar/Colorlight)
        ledWidthPx: 1024,       // Ancho en píxeles de la pantalla LED (X)
        ledHeightPx: 512,       // Alto en píxeles de la pantalla LED (Y)
        ledOffsetXPx: 0,        // Desplazamiento X en píxeles desde el borde izquierdo (0 por defecto en enviadoras LED)
        ledOffsetYPx: 0,        // Desplazamiento Y en píxeles desde el borde superior (0 por defecto en enviadoras LED)
        ledAnchor: 'top-left',  // 'top-left' (esquina superior izquierda 0,0) | 'center' (centrado en la pantalla)
        ledKeepAspect: true     // true = mantiene formas sin deformar | false = estira el 16:9 al tamaño X×Y
      },
      edgeBlend: {
        mode: 0,                // 0: Apagado, 1: 2 proyectores en 1 ventana, 2: Izquierdo, 3: Derecho
        overlap: 0.15,          // Zona de solape (fracción del ancho de cada proyector)
        gamma: 2.2,             // Gamma del proyector para que el solape no se vea más brillante
        curve: 2.0              // Suavidad de la rampa de fundido
      },
      output: {
        brightness: 1.0,        // Brillo general de salida (0.10 .. 1.00) — imprescindible en pantallas LED de salas pequeñas
        colorTemp: 0.0          // Temperatura de color (-1.0 = Frío/Azulado .. 0 = Neutro .. +1.0 = Cálido/Ámbar)
      },
      safeStrobe: true,         // Limita cualquier parpadeo/estrobo a un máximo de 3 destellos por segundo (seguridad fotosensible)
      kaleidoscope: {
        enabled: false,
        wet: 0.50,
        axes: 2
      },
      rgbShift: {
        enabled: false,
        wet: 0.16
      },
      feedback: {
        enabled: false,
        wet: 0.25
      },
      glitch: {
        enabled: false,
        wet: 0.40
      },
      pixelate: {
        enabled: false,
        wet: 0.35
      },
      flashMomentary: false,
      invertKill: false,
      bwMonochrome: false,
      blackout: false,
      strobeBurst: false
    },

    // Master BPM Clock & Rhythm Engine
    bpm: {
      value: 126.0,
      multiplier: 1.0,
      beatPhase: 0.0,
      barPhase: 0.0,
      totalBeats: 0,
      currentBeatInBar: 1,
      currentBar: 1,
      lastTapTimes: [],
      syncPulse: 0.0
    },

    // Web Audio API FFT Reactivity
    audio: {
      enabled: false,
      simMode: false,
      deviceId: 'default',
      gain: 1.25,
      reactivityAmount: 0.55,
      bass: 0.0,
      mid: 0.0,
      high: 0.0,
      subKickPulse: 0.0
    },

    // 8-Hour Autopilot Brain (Configurado por defecto en modo SUAVE / ELEGANTE)
    autopilot: {
      enabled: true,
      mode: 'HYPNOTIC_SLOW',
      lfoMasterEnabled: true,
      autoSceneEnabled: true,
      triggerUnit: 'BARS',
      triggerBars: 32,
      triggerSeconds: 45,
      barsElapsedInScene: 0,
      secondsElapsedInScene: 0,
      sceneProgress: 0.0,
      lastBarNumber: 1,
      scenesPlayed: 1,
      historyQueue: [48]
    },

    // Mutación Automática por Vuelta de Loops ("AUTO" individual en cada familia de efectos)
    autoMods: {
      changeEvery: 'LAP',      // 'LAP' = Cambia al completar 1 vuelta entera de loops | 'SCENE' = Cambia en cada loop
      lapsCompleted: 0,        // Vueltas completas de todos los loops de la familia activa
      loopsInCurrentLap: 1,    // Posición del loop actual dentro de la vuelta (ej. 1 / 8 o 1 / 200)
      lapTotalLoops: 200,      // Total de loops en la vuelta actual (200 en modo ALL)
      visitedInLap: [48],      // Loops ya mostrados en la vuelta actual (evita repetir hasta dar la vuelta entera)
      postFxStep: 0,           // Paso actual de combinación de Efectos Opcionales cuando postFx está en AUTO
      shape: false,            // 🤖 AUTO Figura Geométrica (Automática, Cuadrados, Triángulos, Hexágonos, Rombos, Líneas)
      style: false,            // 🤖 AUTO Acabado Visual (Normal, 100% Plano, Solo Línea Fina, Bloques Sólidos)
      weight: false,           // 🤖 AUTO Grosor de Línea (Fijo, Respira Fino↔Grueso, Ola Izq→Der, Alternar)
      sweep: false,            // 🤖 AUTO Barrido Lateral (Sin Barrido, Izq→Der, Der→Izq, Vaivén, Centro, Cortina)
      effect3d: false,         // 🤖 AUTO Modo 3D en Vivo (2D Plano, Plano Flotante 3D, Relieve 3D, Cilindro 3D)
      postFx: false,           // 🤖 AUTO Efectos Opcionales (Sin Efectos, Espejo 2X/4X, RGB, Estela Suave, Malla LED)
      logoFx: false,           // 🤖 AUTO Efecto Dinámico del Logo DJ (Fijo, Latido, 3D, Neón, Silueta)
      textFx: false,           // 🤖 AUTO Efecto del Texto (Limpio, Latido, Neón, Ticker, Onda, Silueta, 3D)
      mediaFx: false           // 🤖 AUTO Efecto de Vídeo/Cámara (Normal, Bordes Neón, Duotono, Térmica, Pop-Art...)
    }
  };
}


// ==================== MODULE: js/shaders/common.glsl.js ====================
/**
 * AETHER-VJ: Shared WebGL2 GLSL Mathematical Library (#version 300 es)
 * Includes:
 *   - Sub-pixel Anti-Aliased Flat Vector Primitives (fwidth SVG-grade crispness, Zero Glow)
 *   - Rigid Orthographic Non-Tunnel Coordinate Transform
 *   - Dynamic Line-Weight Engine (Morphing Thin 1px <-> Giant Monolith Bars)
 *   - Global Directional Sweep Engine (L->R, R->L, Ping-Pong, Center Split, Curtain Wipe)
 *   - Exact 2D Signed Distance Fields (Square, Triangle, Hexagon, Rhombus, Circle, Capsule)
 */
const VERTEX_SHADER_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPosition;
out vec2 vUv;

void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
const COMMON_GLSL_HEADER = `#version 300 es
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

// ============================================================================
// CINEMA 3D STUDIO SHADING HELPERS (BEVEL + RAYMARCH 3-POINT LIGHTING)
// ============================================================================

vec3 rot3X(vec3 v, float a) {
  float s = sin(a), c = cos(a);
  return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z);
}

vec3 rot3Y(vec3 v, float a) {
  float s = sin(a), c = cos(a);
  return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z);
}

float sdRoundBox3D(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

float sdCrystalOcta3D(vec3 p, float s) {
  p = abs(p);
  float m = p.x + p.y + p.z - s;
  vec3 q;
  if (3.0 * p.x < m) q = p.xyz;
  else if (3.0 * p.y < m) q = p.yzx;
  else if (3.0 * p.z < m) q = p.zxy;
  else return m * 0.57735027;
  float k = clamp(0.5 * (q.z - q.y + s), 0.0, s);
  return length(vec3(q.x, q.y - s + k, q.z - k));
}

float sdHexPrism3D(vec3 p, vec2 h) {
  const vec3 k = vec3(-0.8660254, 0.5, 0.57735027);
  p = abs(p);
  p.xy -= 2.0 * min(dot(k.xy, p.xy), 0.0) * k.xy;
  vec2 d = vec2(
    length(p.xy - vec2(clamp(p.x, -k.z * h.x, k.z * h.x), h.x)) * sign(p.y - h.x),
    p.z - h.y
  );
  return min(max(d.x, d.y), 0.0) + length(max(d, 0.0));
}

/**
 * 3-Point Cinema Studio Shading for Raymarched 3D Geometry
 */
vec3 studioShade3D(vec3 n, vec3 rd, vec3 baseCol, vec3 accentCol, float ao) {
  vec3 keyDir = normalize(vec3(-0.55, 0.72, 0.78));
  vec3 fillDir = normalize(vec3(0.68, -0.45, 0.52));
  vec3 viewDir = normalize(-rd);

  float diff = 0.20 + 0.80 * max(dot(n, keyDir), 0.0);
  float fillDiff = max(dot(n, fillDir), 0.0) * 0.28;
  vec3 halfVec = normalize(keyDir + viewDir);
  float spec = pow(max(dot(n, halfVec), 0.0001), 28.0);
  float fresnel = pow(max(1.0 - max(dot(n, viewDir), 0.0), 0.0001), 2.4);

  vec3 specTint = mix(baseCol, vec3(1.0), 0.52);
  vec3 col = baseCol * (diff * 0.92 + fillDiff) * ao
           + accentCol * fillDiff * 0.35 * ao
           + specTint * spec * 0.68 * ao
           + accentCol * fresnel * 0.52;
  return col;
}

/**
 * Cinema4D-style 3D Bevel & Dome Shader for 2D SDF Figures
 * Eliminates flat "MS Paint" fills by computing true bevel normals, key+fill light,
 * specular edge glint, and Fresnel rim from the SDF gradient.
 */
vec3 shadeBevelShape(float d, vec2 grad, float bevelW, vec3 baseCol, vec3 accentCol, float sheen) {
  float mask = flatFill(d);
  if (mask <= 0.001) return vec3(0.0);
  float bw = max(bevelW, 0.006);
  float edgeT = clamp(-d / bw, 0.0, 1.0);
  float slope = smoothstep(1.0, 0.0, edgeT);
  vec2 gn = grad / max(length(grad), 0.0001);
  vec3 n = normalize(vec3(gn * (0.16 + slope * 1.18), max(0.32, 1.0 - slope * 0.56)));

  vec3 keyDir = normalize(vec3(-0.54, 0.72, 0.84));
  vec3 fillDir = normalize(vec3(0.65, -0.52, 0.45));
  float diff = 0.30 + 0.70 * max(dot(n, keyDir), 0.0);
  float bounce = max(dot(n, fillDir), 0.0) * 0.24;
  vec3 h = normalize(keyDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, h), 0.0001), 24.0) * (0.42 + 0.48 * sheen);
  float fresnel = pow(max(1.0 - max(n.z, 0.0), 0.0001), 2.2) * (0.30 + 0.32 * sheen);
  float chamferRim = flatStroke(d + bw * 0.14, max(bw * 0.12, 0.002)) * 0.32;
  float aoEdge = mix(0.76, 1.0, smoothstep(0.0, 0.35, edgeT));

  vec3 specCol = mix(baseCol, vec3(1.0), 0.48);
  vec3 lit = baseCol * (diff + bounce * 0.4) * aoEdge
           + accentCol * (bounce * 0.35 + fresnel)
           + specCol * (spec + chamferRim);
  return lit * mask;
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
    // 1. STUDIO COLOR SURFACE (Degradado arquitectónico con bisel sutil, cero Paint plano)
    vec3 outerCol = proPalette(0.10) * (0.20 + 0.05 * sin(uTime * 0.22)) * exp(-dot(pCentered, pCentered) * 0.35);
    float morphClock = uTime * 0.10 + uEntropy * 0.19;
    float idxA = floor(morphClock);
    float blend = smoothstep(0.70, 0.98, fract(morphClock));
    float dInner = mix(
      bgMorphShapeSDF(pCentered, aspectVec, idxA, uTime),
      bgMorphShapeSDF(pCentered, aspectVec, idxA + 1.0, uTime),
      blend
    );
    float insidePanel = flatFill(dInner);
    float innerBevel = smoothstep(-0.22, 0.0, dInner) * insidePanel;
    float panelRim = flatStroke(dInner, 0.009);
    float innerRing = flatStroke(dInner + 0.16, 0.005);
    vec3 innerCol = proPalette(0.52) * (0.28 + 0.10 * innerBevel + 0.06 * uBeatPulse);
    vec3 rimCol = proPalette(0.84) * 0.72;
    studioBg = mix(outerCol, innerCol, insidePanel)
             + rimCol * (panelRim * 0.38 + innerRing * 0.22);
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
    vec3 colDeep = proPalette(0.62) * 0.18;
    float breathGain = 0.82 + 0.12 * uBeatPulse + 0.06 * sin(uTime * 0.45);
    if (resolveLineBeatMode(false) == 2) {
      vec3 bandAlt = beatAltColor(lineId);
      vec3 oppAlt = mix(vec3(1.0), beatAltColor(lineId + 1.0), 0.30);
      studioBg = (mix(bandAlt * 0.42, bandAlt * 0.68, gradFromLine) + oppAlt * tripletMask * 0.30) * breathGain;
    } else {
      studioBg = (mix(colDeep, colLine * 0.56, gradFromLine) + colLine * tripletMask * 0.26) * breathGain;
    }
  } else if (bgMode == 3) {
    // 3. PANELES ARQUITECTÓNICOS BISELADOS (Relieve 3D limpio en vez de mosaico Paint plano)
    float gridN = floor(2.0 + uScale * 3.0);
    vec2 gUv = (uv - 0.5) * gridN;
    vec2 cid = floor(gUv + 0.5);
    vec2 f = fract(gUv + 0.5);
    vec2 fc = f - 0.5;
    float ch = hash21(cid);
    float toneStep = floor(ch * 3.0) / 3.0;
    vec3 cellCol = proPalette(0.12 + toneStep * 0.78);
    float cellGrad = mix(0.22, 0.46, smoothstep(-0.35, 0.35, fc.x * 0.5 + fc.y * 0.85));
    float tileType = mod(abs(cid.x + cid.y) + floor(uTime * 0.12), 3.0);
    float dTile = (tileType < 0.5)
      ? sdBox2D(fc, vec2(0.41))
      : ((tileType < 1.5) ? sdDiamond(fc, 0.37) : sdCircle(fc, 0.38));
    float tileFill = flatFill(dTile);
    float border = flatStroke(dTile, 0.012);
    float bevelRim = smoothstep(-0.12, 0.0, dTile) * tileFill * 0.16;
    vec3 tileBack = proPalette(0.08 + toneStep * 0.4) * 0.11;
    studioBg = mix(tileBack, cellCol * cellGrad + proPalette(0.88) * bevelRim, tileFill)
             + proPalette(0.88) * border * 0.24;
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
  float fgMask = smoothstep(0.012, 0.11, fgLuma);
  float specPop = pow(max(fgLuma, 0.0001), 2.2) * (0.14 + 0.08 * uBeatPulse);
  vec3 fgAccent = proPalette(0.76);
  vec3 fgBoost = fg * (1.08 + 0.06 * uBeatPulse) + fgAccent * specPop * 0.26;

  // En modo Colores Reales, mantener contraste limpio del primer plano sobre el fondo oscuro biselado
  if (bgMode == 1) {
    fgBoost = mix(fgBoost, fgAccent * fgLuma * 1.20, 0.12);
  }

  vec3 comp = mix(studioBg * 0.72, fgBoost, fgMask);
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


// ==================== MODULE: js/shaders/generators_extra_1.glsl.js ====================
/**
 * AETHER-VJ: Extra Shaders Pack 1 — Banks P..T (Indices 120..159)
 *   - BANK P (120..127) [NEO]: Neón & Espejos Infinitos
 *   - BANK Q (128..135) [LAS]: Láseres 3D & Abanicos de Escenario
 *   - BANK R (136..143) [CYB]: Túneles Cyber & Portales 3D
 *   - BANK S (144..151) [PRZ]: Prismas & Figuras 3D Color
 *   - BANK T (152..159) [DOT]: Juegos de Puntos, Esferas & Matrices LED
 */

// ============================================================================
// BANK P (120..127) [NEO]: NEÓN & ESPEJOS INFINITOS
// ============================================================================

const SHADER_NEO_INFINITY_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.24;
  float zoom = mix(0.85, 1.45, uScale);
  vec2 q = p * zoom;
  vec3 col = vec3(0.0);
  const int MIRRORS = 10;
  float w = mix(0.007, 0.024, uThickness);
  for (int i = 0; i < MIRRORS; i++) {
    float fi = float(i);
    float z = fract(fi / float(MIRRORS) + t * 0.35);
    float rad = 0.06 * exp(z * 2.9);
    float twist = sin(t * 0.8 + fi * 0.35) * (0.12 + uChaos * 0.28) * (1.0 - z);
    vec2 rp = (q - vec2(sin(t * 0.5) * 0.08 * (1.0 - z), 0.0)) * rot2D(twist);
    float d = sdRoundedBox(rp, vec2(rad * 1.15, rad * 0.82), rad * 0.14);
    float dRefl = sdRoundedBox(rp * 1.06, vec2(rad * 1.15, rad * 0.82), rad * 0.14);
    float fade = smoothstep(0.05, 0.25, z) * smoothstep(1.0, 0.82, z);
    vec3 cNeon = proPalette(fract(z * 0.55 + t * 0.10));
    col += renderNeonTube(d, w * (0.4 + 0.7 * z), cNeon) * fade * 0.85;
    col += cNeon * exp(-abs(dRefl) * 14.0) * fade * 0.22;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_WET_ARCH_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float horizonY = -0.18;
  bool isFloor = (p.y < horizonY);
  vec2 rp = p;
  if (isFloor) {
    float dy = horizonY - p.y;
    float ripple = sin(dy * 42.0 - t * 3.8 + sin(p.x * 12.0 + t)) * 0.016 * min(dy * 2.5, 1.0);
    rp = vec2(p.x + ripple, horizonY + dy * 1.15);
  }
  rp.y -= horizonY + 0.36;
  vec3 col = vec3(0.0);
  const int ARCHES = 8;
  float w = mix(0.008, 0.025, uThickness);
  for (int i = 0; i < ARCHES; i++) {
    float fi = float(i);
    float z = fract(fi / float(ARCHES) + t * 0.30);
    float sc = 0.14 * exp(z * 2.5) * mix(0.85, 1.25, uScale);
    vec2 ap = rp;
    ap.y = max(ap.y, 0.0);
    float dCircleTop = length(vec2(ap.x, rp.y - 0.15 * sc)) - 0.45 * sc;
    float dLegs = abs(abs(rp.x) - 0.45 * sc);
    float dArch = (rp.y > 0.15 * sc) ? dCircleTop : min(dLegs, max(rp.y - 0.15 * sc, -0.55 * sc - rp.y));
    float clipBot = step(-0.55 * sc, rp.y);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z) * clipBot;
    vec3 cArch = proPalette(fract(z * 0.4 + fi * 0.08 + t * 0.06));
    col += renderNeonTube(abs(dArch), w * (0.4 + 0.6 * z), cArch) * fade;
  }
  if (isFloor) {
    float floorFade = exp(-(horizonY - p.y) * 3.2) * 0.55;
    col *= floorFade;
    col += proPalette(0.55) * exp(-abs(p.y - horizonY) * 45.0) * 0.45;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_CROSSED_TUBES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float spacing = mix(0.32, 0.16, uScale);
  vec3 col = vec3(0.0);
  int lbm = resolveLineBeatMode(true);
  for (int layer = 0; layer < 2; layer++) {
    float fl = float(layer);
    float dir = (layer == 0) ? 1.0 : -1.0;
    vec2 qp = p * rot2D(0.55 * dir + sin(t * 0.35 + fl) * 0.18);
    float coord = qp.x / spacing + t * dir * 0.65;
    float id = floor(coord + 0.5);
    float fx = fract(coord + 0.5) - 0.5;
    float dTube = abs(fx) * spacing;
    float dSh = abs(fx - 0.09) * spacing;
    float w = mix(0.006, 0.026, uThickness);
    float occ = smoothstep(w * 3.2, w * 0.8, dSh) * 0.55;
    vec3 tubeCol = (lbm == 1 || lbm == 2) ? beatAltColor(id + fl) : proPalette(fract(id * 0.14 + fl * 0.45 + t * 0.04));
    if (layer == 1) col *= (1.0 - occ);
    col += renderNeonTube(dTube, w, tubeCol) * (0.72 + 0.25 * uBeatPulse);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_MIRROR_DIAMONDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.25;
  vec3 col = vec3(0.0);
  float prog = t * 0.7 + uComplexity * 2.5;
  const float eps = 0.004;
  const int N = 9;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.06 * exp(z * 2.95) * mix(0.85, 1.35, uScale);
    float ph = prog + fi * 0.2;
    vec2 qp = p * rot2D(sin(t * 0.45 + fi * 0.3) * 0.35);
    float d = sdMorphProg(qp, r, ph);
    float dBand = abs(d) - mix(0.014, 0.038, uThickness) * (0.4 + 0.75 * z);
    float dx = abs(sdMorphProg(qp + vec2(eps, 0.0), r, ph)) - abs(d);
    float dy = abs(sdMorphProg(qp + vec2(0.0, eps), r, ph)) - abs(d);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.82, z);
    vec3 c = proPalette(fract(z * 0.5 + fi * 0.11));
    vec3 cAcc = proPalette(fract(z * 0.5 + fi * 0.11 + 0.42));
    // Soft ambient occlusion halo strictly beneath this crystalline frame
    col *= (1.0 - smoothstep(0.06, -0.01, dBand) * 0.40 * fade);
    col += shadeBevelShape(dBand, vec2(dx, dy) / eps, 0.018, c * 0.75, cAcc, 0.8) * fade;
    col += renderNeonTube(d, mix(0.004, 0.015, uThickness), c) * fade * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_STAIRCASE_GLOW = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  // Pintar de atras (z=1) hacia adelante (z=0) para oclusion 3D limpia
  for (int i = 7; i >= 0; i--) {
    float fi = float(i);
    float z = fract(fi / 8.0 - t * 0.32);
    float yTop = mix(-0.75, 0.85, z);
    float wStep = mix(0.95, 0.22, z) * mix(0.85, 1.25, uScale);
    float hStep = 0.060 * (1.12 - 0.38 * z);
    float swayX = sin(t + fi * 0.4) * 0.06 * uChaos;
    vec2 sp = p - vec2(swayX, yTop);
    float dStep = sdRoundedBox(sp, vec2(wStep, hStep), 0.012);
    float dLip = abs(sp.y - hStep * 0.85) + step(wStep, abs(sp.x)) * 2.0;
    vec3 cStep = proPalette(fract(fi * 0.14 + t * 0.05));
    vec3 cAcc = proPalette(fract(fi * 0.14 + 0.48));

    // Sombra bajo el escalon proyectada sobre el escalon inferior
    float dUnder = sdBox2D(p - vec2(swayX, yTop - hStep * 1.45), vec2(wStep * 0.98, hStep * 0.65));
    float underShadow = smoothstep(0.04, -0.02, dUnder) * 0.58;
    col *= (1.0 - underShadow * (1.0 - flatFill(dStep)));

    vec2 grad = vec2(sp.x, sp.y * 1.4);
    float depthDim = mix(0.95, 0.32, z);
    vec3 stepBody = shadeBevelShape(dStep, grad, 0.024, cStep * 0.46, cAcc, 0.65) * depthDim;
    float fillMask = flatFill(dStep);
    col = mix(col, stepBody, fillMask);
    col += renderNeonTube(dLip, mix(0.004, 0.015, uThickness), cStep) * smoothstep(1.0, 0.05, z) * 0.95;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_GEODESIC_DOME = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float rad = mix(0.62, 0.92, uScale);
  float r = length(p);
  vec3 col = vec3(0.0);
  if (r < rad) {
    float z = sqrt(max(rad * rad - r * r, 0.0001));
    vec3 sp = normalize(vec3(p.x, p.y, z));
    float ca = cos(t * 0.65), sa = sin(t * 0.65);
    sp.xz = mat2(ca, -sa, sa, ca) * sp.xz;
    float cb = cos(t * 0.35), sb = sin(t * 0.35);
    sp.yz = mat2(cb, -sb, sb, cb) * sp.yz;
    float latLines = abs(fract(sp.y * (4.0 + uComplexity * 6.0)) - 0.5);
    float lonLines = abs(fract((atan(sp.z, sp.x) / TAU) * (6.0 + uComplexity * 8.0)) - 0.5);
    float gridD = min(latLines, lonLines * max(length(sp.xz), 0.15));
    float lw = mix(0.015, 0.06, uThickness);
    float rim = exp(-abs(r - rad) * 28.0) * 0.55;
    vec3 cDome = proPalette(fract(sp.y * 0.4 + t * 0.08));
    col += renderNeonTube(gridD, lw, cDome) * (0.45 + 0.55 * z / rad);
    col += proPalette(0.55) * rim;
  } else {
    float aura = exp(-(r - rad) * 14.0) * 0.42;
    col += proPalette(0.55) * aura;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_DOUBLE_FRAME_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  float swap = beatSwapFactor();
  const int RINGS = 7;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.25);
    float sx = 0.08 * exp(z * 2.7) * mix(0.9, 1.2, uScale);
    float sy = sx * 0.72;
    float w = mix(0.005, 0.025, uThickness);
    vec2 ap = abs(p);
    float dH = abs(ap.y - sy) + step(sx, ap.x) * 2.0;
    float dV = abs(ap.x - sx) + step(sy, ap.y) * 2.0;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 c1 = mix(proPalette(0.12), proPalette(0.62), swap);
    vec3 c2 = mix(proPalette(0.62), proPalette(0.12), swap);
    col += renderNeonTube(dH, w, c1) * fade;
    col += renderNeonTube(dV, w, c2) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_NEO_SCULPT_RIBBONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec3 col = vec3(0.0);
  float w = mix(0.008, 0.032, uThickness);
  float num = 5.0 + floor(uComplexity * 4.0);
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    if (fi >= num) break;
    float yCurve = 0.45 * sin(p.x * (1.8 + fi * 0.25) - t + fi * 0.8) * cos(t * 0.3 + fi * 0.4);
    float d = abs(p.y - yCurve);
    vec3 cRib = proPalette(fract(fi * 0.15 + p.x * 0.15 + t * 0.05));
    col += renderNeonTube(d, w * (0.65 + 0.35 * sin(t + fi)), cRib) * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK Q (128..135) [LAS]: LÁSERES 3D & ABANICOS DE ESCENARIO
// ============================================================================

const SHADER_LAS_DUAL_FAN_CROSS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float rays = floor(6.0 + uComplexity * 8.0);
  float w = mix(0.003, 0.018, uThickness);
  for (int s = 0; s < 2; s++) {
    float signX = (s == 0) ? -1.0 : 1.0;
    vec2 orig = vec2(signX * (0.72 + 0.15 * sin(t * 0.4)), 0.96);
    vec2 rel = p - orig;
    float ang = atan(rel.x, -rel.y) + sin(t * 0.75) * 0.35 * signX;
    float dist = length(rel);
    float sector = fract(ang * rays / PI + 0.5) - 0.5;
    float dRay = abs(sector) * dist * (PI / rays);
    float coneMask = smoothstep(0.95, 0.55, abs(atan(rel.x, -rel.y)));
    vec3 cLas = (s == 0) ? proPalette(0.14) : proPalette(0.60);
    col += cLas * (exp(-dRay / max(w, 0.002)) * 0.85 + smoothstep(w * 0.9, w * 0.2, dRay) * 0.5) * coneMask * exp(-dist * 0.55);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_PYRAMID_CAGE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float sc = mix(0.55, 0.92, uScale);
  float angY = t * 0.75;
  vec3 apex = vec3(0.0, 0.65 * sc, 0.0);
  vec2 b0 = vec2(cos(angY), sin(angY)) * sc * 0.75;
  vec2 b1 = vec2(-sin(angY), cos(angY)) * sc * 0.75;
  vec2 b2 = -b0;
  vec2 b3 = -b1;
  float yBase = -0.45 * sc;
  vec2 pA = apex.xy / (2.0 + 0.25 * sin(t));
  vec2 q0 = vec2(b0.x, yBase + b0.y * 0.38);
  vec2 q1 = vec2(b1.x, yBase + b1.y * 0.38);
  vec2 q2 = vec2(b2.x, yBase + b2.y * 0.38);
  vec2 q3 = vec2(b3.x, yBase + b3.y * 0.38);
  float dMin = min(min(sdSegment(p, pA, q0), sdSegment(p, pA, q1)), min(sdSegment(p, pA, q2), sdSegment(p, pA, q3)));
  float dBase = min(min(sdSegment(p, q0, q1), sdSegment(p, q1, q2)), min(sdSegment(p, q2, q3), sdSegment(p, q3, q0)));
  float w = mix(0.004, 0.022, uThickness);
  vec3 col = renderNeonTube(dMin, w, proPalette(0.18)) + renderNeonTube(dBase, w * 0.85, proPalette(0.65));
  col += proPalette(0.40) * exp(-length(p - pA) * 6.0) * (0.35 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_BEAT_CURTAIN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  float cols = floor(6.0 + uScale * 14.0);
  float tilt = sin(t * 0.45) * 0.18;
  vec2 q = p * rot2D(tilt);
  float coord = q.x * cols * 0.5;
  float id = floor(coord + 0.5);
  float fx = abs(fract(coord + 0.5) - 0.5);
  float w = mix(0.008, 0.085, uThickness);
  float pulse = 0.55 + 0.45 * sin(t * 1.4 + id * 0.55);
  float dBeam = fx / (cols * 0.5);
  vec3 cLas = beatAltColor(id);
  float fog = exp(-abs(q.y) * 0.65) * 0.25;
  vec3 col = renderNeonTube(dBeam, w * 0.25, cLas) * pulse + cLas * fog * smoothstep(0.25, 0.0, fx);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_HORIZON_SHEET = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float w = mix(0.006, 0.032, uThickness);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float wave = 0.16 * sin(p.x * (2.5 + fi * 0.4) - t * 1.6 + fi * 0.9) * cos(p.x * 1.4 + t * 0.5);
    float d = abs(p.y - (wave + (fi - 2.5) * 0.10 * mix(0.4, 1.4, uScale)));
    vec3 c = proPalette(fract(fi * 0.16 + p.x * 0.12 + t * 0.06));
    col += renderNeonTube(d, w * 0.55, c) * (0.55 + 0.45 * uBeatPulse);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_QUAD_CANNONS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);
  float w = mix(0.004, 0.020, uThickness);
  for (int c = 0; c < 4; c++) {
    float sx = (c == 0 || c == 2) ? -1.05 : 1.05;
    float sy = (c < 2) ? 0.92 : -0.92;
    vec2 orig = vec2(sx, sy);
    vec2 tgt = vec2(sin(t * 0.7 + float(c) * 1.57) * 0.45, cos(t * 0.55 + float(c) * 1.57) * 0.35);
    vec2 dir = normalize(tgt - orig);
    vec2 perp = vec2(-dir.y, dir.x);
    float d1 = abs(dot(p - orig, perp));
    float d2 = abs(dot(p - orig, perp * rot2D(0.18 + 0.1 * sin(t))));
    float d3 = abs(dot(p - orig, perp * rot2D(-0.18 - 0.1 * sin(t))));
    float dMin = min(d1, min(d2, d3));
    vec3 cCanon = proPalette(fract(float(c) * 0.25 + t * 0.08));
    col += renderNeonTube(dMin, w, cCanon) * exp(-length(p - orig) * 0.35);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_VOLUMETRIC_STAR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.35;
  float beams = floor(8.0 + uComplexity * 16.0);
  float sector = abs(fract(a * beams / TAU) - 0.5);
  float dBeam = sector * r * (TAU / beams);
  float haze = smoothstep(0.45, 0.0, sector) * exp(-r * 1.1) * 0.28;
  vec3 cLas = proPalette(fract(floor(a * beams / TAU) * 0.14 + t * 0.05));
  float w = mix(0.003, 0.018, uThickness);
  vec3 col = renderNeonTube(dBeam, w, cLas) * smoothstep(0.05, 0.22, r) + cLas * haze;
  col += proPalette(0.15) * exp(-r * 6.5) * (0.45 + 0.35 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_OCTAGON_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec3 col = vec3(0.0);
  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.32);
    float rad = 0.05 * exp(z * 3.1) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D(t * 0.25 + fi * 0.22);
    vec2 ap = abs(qp);
    float dOct = max(max(ap.x, ap.y), (ap.x + ap.y) * 0.7071) - rad;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.55 + fi * 0.09));
    col += renderNeonTube(abs(dOct), mix(0.004, 0.020, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_LAS_NODE_LOCK_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float sc = mix(0.65, 1.25, uScale);
  vec2 n0 = vec2(sin(t * 0.9), cos(t * 0.7)) * 0.55 * sc;
  vec2 n1 = vec2(cos(t * 0.8 + 2.1), sin(t * 1.1 + 1.0)) * 0.62 * sc;
  vec2 n2 = vec2(sin(t * 1.2 + 4.2), cos(t * 0.6 + 3.0)) * 0.58 * sc;
  vec2 n3 = vec2(cos(t * 0.7 + 5.1), sin(t * 0.95 + 2.5)) * 0.50 * sc;
  float dLine = min(min(sdSegment(p, n0, n1), sdSegment(p, n1, n2)), min(sdSegment(p, n2, n3), sdSegment(p, n3, n0)));
  dLine = min(dLine, min(sdSegment(p, n0, n2), sdSegment(p, n1, n3)));
  float dNodes = min(min(length(p - n0), length(p - n1)), min(length(p - n2), length(p - n3)));
  float w = mix(0.004, 0.018, uThickness);
  vec3 col = renderNeonTube(dLine, w, proPalette(0.20)) + renderNeonTube(dNodes - 0.045, w * 1.1, proPalette(0.68));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK R (136..143) [CYB]: TÚNELES CYBER & PORTALES 3D
// ============================================================================

const SHADER_CYB_STEPPED_SQUARE_V2 = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int FRAMES = 11;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float r = 0.055 * exp(z * 3.05) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D(sin(t * 0.4) * 0.15 * (1.0 - z));
    float dBox = sdBox2D(qp, vec2(r * 1.15, r * 0.85));
    float wall = smoothstep(0.03 * r, 0.0, abs(dBox));
    vec3 slit = renderNeonTube(dBox, mix(0.004, 0.016, uThickness), proPalette(fract(fi * 0.14 + t * 0.06)));
    float fade = smoothstep(0.04, 0.20, z) * smoothstep(1.0, 0.84, z);
    col += (vec3(0.09, 0.11, 0.14) * wall + slit * 0.88) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_TRIANGLE_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  const int N = 11;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.05 * exp(z * 3.15) * mix(0.85, 1.25, uScale);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    vec2 qp = p * rot2D(t * 0.22 * dir + fi * 0.18);
    float d = sdEquilateralTriangle(qp, r);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.45 + fi * 0.11));
    col += renderNeonTube(d, mix(0.004, 0.022, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_HEX_DATA_TUNNEL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec3 col = vec3(0.0);
  const int RINGS = 10;
  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.28);
    float r = 0.055 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    float d = sdHexagon(p * rot2D(t * 0.14 + fi * 0.06), r);
    float ang = atan(p.y, p.x);
    float dataPulse = 0.35 + 0.65 * smoothstep(0.5, 0.95, sin(ang * 6.0 - t * 3.5 + fi));
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(z * 0.55 + t * 0.08));
    col += renderNeonTube(d, mix(0.004, 0.020, uThickness), c) * dataPulse * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_CHROME_RINGS_HALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  float r = length(p);
  float a = atan(p.y, p.x);
  float depth = 1.0 / max(r, 0.08) + t * 2.4;
  float ringF = abs(fract(depth * (0.4 + uComplexity * 0.5)) - 0.5);
  float sheen = 0.5 + 0.5 * cos(a * 2.0 - t * 1.4);
  float w = mix(0.02, 0.12, uThickness);
  float ringMask = smoothstep(w * 1.3, w * 0.3, ringF);
  float holeFade = smoothstep(0.08, 0.24, r);
  vec3 col = mix(proPalette(0.18), proPalette(0.62), sheen) * ringMask * (0.55 + 0.45 * sheen) * holeFade;
  col += proPalette(0.45) * exp(-abs(ringF - w * 0.5) * 24.0) * holeFade * 0.35;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_CROSS_PORTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int N = 10;
  for (int i = 0; i < N; i++) {
    float fi = float(i);
    float z = fract(fi / float(N) + t * 0.28);
    float r = 0.05 * exp(z * 3.0) * mix(0.85, 1.3, uScale);
    vec2 qp = p * rot2D((mod(fi, 2.0) < 0.5 ? 0.0 : PI * 0.25) + t * 0.2 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    float d = sdSquare(qp, r);
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = beatAltColor(fi);
    col += renderNeonTube(d, mix(0.005, 0.020, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_PARALLEL_BAR_TUBE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float r = length(p);
  float a = atan(p.y, p.x);
  float lanes = floor(12.0 + uScale * 16.0);
  float laneCoord = (a / TAU) * lanes + sin(r * 4.0 - t * 2.2) * (0.25 + uComplexity * 0.45);
  float id = floor(laneCoord + 0.5);
  float dist = abs(fract(laneCoord + 0.5) - 0.5) * r * (TAU / lanes);
  float depthFade = smoothstep(0.08, 0.26, r);
  float seg = 0.55 + 0.45 * sin(r * 14.0 - t * 4.0);
  vec3 col = renderNeonTube(dist, mix(0.004, 0.018, uThickness), beatAltColor(id)) * depthFade * seg;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_WINDOW_VORTEX = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = max(length(p), 0.06);
  float a = atan(p.y, p.x);
  vec2 logUv = vec2(log(r) * (2.2 + uScale * 1.4) - t * 1.8, (a / TAU) * 8.0 + sin(t * 0.4) * 0.5);
  vec2 cid = floor(logUv);
  vec2 f = fract(logUv) - 0.5;
  float dWin = abs(sdBox2D(f, vec2(0.36, 0.36)));
  float mask = smoothstep(0.08, 0.02, dWin) * smoothstep(0.06, 0.24, r);
  vec3 c = proPalette(fract(hash21(cid) * 0.5 + cid.x * 0.12 + t * 0.05));
  vec3 col = renderNeonTube(dWin, mix(0.02, 0.08, uThickness), c) * smoothstep(0.06, 0.24, r) + c * mask * 0.22;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CYB_STARGATE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = (0.22 + fi * 0.12) * mix(0.8, 1.2, uScale);
    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float glyph = step(0.32, fract((a * 12.0 / TAU) + t * 0.45 * dir + fi * 0.25));
    float dRing = abs(r - rad);
    vec3 c = proPalette(fract(fi * 0.18 + t * 0.05));
    col += renderNeonTube(dRing, mix(0.005, 0.018, uThickness), c) * mix(0.35, 1.0, glyph);
  }
  col += proPalette(0.62) * exp(-abs(r - 0.16) * 22.0) * (0.45 + 0.35 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK S (144..151) [PRZ]: PRISMAS & FIGURAS 3D COLOR
// ============================================================================

const SHADER_PRZ_FLOATING_CUBES_WAVE = `${COMMON_GLSL_HEADER}
float cubeFieldDist144(vec3 q, float t, float amp, out vec2 bestCid, out float bestH) {
  vec2 c0 = floor(q.xz);
  vec2 f0 = fract(q.xz) - 0.5;
  float sx = (f0.x >= 0.0) ? 1.0 : -1.0;
  float sz = (f0.y >= 0.0) ? 1.0 : -1.0;
  float dMin = 1e5;
  bestCid = c0;
  bestH = 0.0;
  for (int ix = 0; ix < 2; ix++) {
    for (int iz = 0; iz < 2; iz++) {
      vec2 cid = c0 + vec2(float(ix) * sx, float(iz) * sz);
      vec2 lc = q.xz - (cid + 0.5);
      float h = amp * (sin(cid.x * 0.62 + cid.y * 0.52 - t * 2.0) * 0.7 + cos(length(cid) * 0.52 - t * 1.4) * 0.3);
      float dBox = sdRoundBox3D(vec3(lc.x, q.y - h, lc.y), vec3(0.34, 0.52, 0.34), 0.055);
      if (dBox < dMin) {
        dMin = dBox;
        bestCid = cid;
        bestH = h;
      }
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float sc = mix(1.9, 3.8, uScale);
  float amp = 0.28 + 0.20 * uComplexity;

  vec2 camCenter = vec2(t * 0.65, -t * 0.42);
  vec3 ro = vec3(camCenter.x, 4.2, camCenter.y) + vec3(-2.8, 0.0, -2.8);
  vec3 ta = vec3(camCenter.x, -0.1, camCenter.y);
  vec3 ww = normalize(ta - ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rayOrg = ro + (uu * p.x + vv * p.y) * sc;
  vec3 rd = normalize(ww);

  float marchT = max(0.0, (0.85 - rayOrg.y) / min(rd.y, -0.05));
  bool hit = false;
  vec2 cid = vec2(0.0);
  float h = 0.0;
  for (int i = 0; i < 36; i++) {
    vec3 q = rayOrg + rd * marchT;
    if (q.y < -0.95) break;
    float d = cubeFieldDist144(q, t, amp, cid, h);
    if (d < 0.0025) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.92, 0.012, 0.25);
  }

  vec3 col = proPalette(0.62) * 0.045 * exp(-dot(p, p) * 0.7);
  if (hit) {
    vec3 pos = rayOrg + rd * marchT;
    vec2 f = pos.xz - (cid + 0.5);
    vec3 lc = vec3(f.x, pos.y - h, f.y);
    float eps = 0.005;
    vec3 n = normalize(vec3(
      sdRoundBox3D(lc + vec3(eps, 0.0, 0.0), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(eps, 0.0, 0.0), vec3(0.34, 0.52, 0.34), 0.055),
      sdRoundBox3D(lc + vec3(0.0, eps, 0.0), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(0.0, eps, 0.0), vec3(0.34, 0.52, 0.34), 0.055),
      sdRoundBox3D(lc + vec3(0.0, 0.0, eps), vec3(0.34, 0.52, 0.34), 0.055) - sdRoundBox3D(lc - vec3(0.0, 0.0, eps), vec3(0.34, 0.52, 0.34), 0.055)
    ));
    float ao = clamp(0.55 + 0.45 * smoothstep(-0.42, 0.45, pos.y - h), 0.35, 1.0);
    float hashVal = hash21(cid);
    vec3 baseCol = proPalette(fract(hashVal * 0.65 + (sin(t * 0.4 + cid.x * 0.35) * 0.5 + 0.5) * 0.28));
    vec3 accCol = proPalette(fract(hashVal * 0.65 + 0.46));
    col = studioShade3D(n, rd, baseCol, accCol, ao);
    float topEdge = smoothstep(0.04, 0.0, abs(pos.y - h - 0.46));
    col += accCol * topEdge * 0.16;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_TILED_PYRAMIDS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 q = abs(p) * mix(1.6, 3.8, uScale);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = hash21(cid);

  // Piramide 3D autentica: 4 planos triangulares con normales 3D reales inclinadas
  float d1 = f.x + f.y;
  float d2 = f.x - f.y;
  vec2 sx = (d1 > 0.0) ? ((d2 > 0.0) ? vec2(1.0, 0.0) : vec2(0.0, 1.0)) : ((d2 > 0.0) ? vec2(0.0, -1.0) : vec2(-1.0, 0.0));
  float heightScale = 0.55 + 0.45 * sin(t * 1.3 + dot(cid, vec2(0.75, 0.95)) + h * TAU);
  vec3 n = normalize(vec3(sx * (0.75 + 0.35 * heightScale), 0.72));

  // Luz de estudio giratoria 3D + Fresnel en aristas
  vec3 lightDir = normalize(vec3(cos(t * 0.65) * 0.75, sin(t * 0.52) * 0.68, 0.82));
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.22 + 0.78 * max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfV), 0.0001), 24.0);

  float groove = min(abs(d1), abs(d2)) * 0.7071;
  float border = min(0.5 - abs(f.x), 0.5 - abs(f.y));
  float minCrease = min(groove, border);
  float ao = smoothstep(0.0, 0.09, minCrease);
  float peak = smoothstep(0.18, 0.0, length(f)) * 0.24;

  vec3 baseCol = proPalette(fract(h * 0.55 + heightScale * 0.25 + (sx.x * 0.12 + sx.y * 0.08)));
  vec3 ridgeCol = proPalette(fract(h * 0.55 + 0.52));
  vec3 col = baseCol * diff * mix(0.45, 1.0, ao)
           + mix(baseCol, vec3(1.0), 0.5) * spec * 0.58 * ao
           + ridgeCol * (smoothstep(0.025, 0.004, minCrease) * 0.32 + peak);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_JEWEL_FACETS = `${COMMON_GLSL_HEADER}
float jewelScene146(vec3 pos, float t, float sc, out int hitId) {
  float dMin = 1e5;
  hitId = 0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec3 center = vec3(
      sin(t * 0.58 + fi * 1.25) * 0.62,
      cos(t * 0.46 + fi * 1.65) * 0.42,
      sin(t * 0.38 + fi * 2.1) * 0.35
    ) * sc;
    vec3 lp = pos - center;
    lp = rot3Y(lp, t * (0.55 + fi * 0.08) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0));
    lp = rot3X(lp, t * 0.42 + fi * 0.7);
    float rad = (0.20 + 0.05 * sin(t + fi)) * sc;
    float dObj = (mod(fi, 2.0) < 0.5)
      ? sdCrystalOcta3D(lp, rad * 1.35)
      : sdHexPrism3D(lp, vec2(rad * 0.85, rad * 0.52));
    if (dObj < dMin) {
      dMin = dObj;
      hitId = i;
    }
  }
  return dMin;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float sc = mix(0.85, 1.28, uScale);

  vec3 ro = vec3(0.0, 0.0, -2.15);
  vec3 rd = normalize(vec3(p, 1.65));

  float marchT = 0.7;
  bool hit = false;
  int hitId = 0;
  for (int i = 0; i < 34; i++) {
    vec3 pos = ro + rd * marchT;
    float d = jewelScene146(pos, t, sc, hitId);
    if (d < 0.0025) {
      hit = true;
      break;
    }
    marchT += clamp(d, 0.015, 0.18);
    if (marchT > 3.8) break;
  }

  vec3 col = proPalette(0.65) * 0.045 * exp(-dot(p, p) * 0.9);
  if (hit) {
    vec3 pos = ro + rd * marchT;
    int dummy;
    float eps = 0.003;
    vec3 n = normalize(vec3(
      jewelScene146(pos + vec3(eps, 0.0, 0.0), t, sc, dummy) - jewelScene146(pos - vec3(eps, 0.0, 0.0), t, sc, dummy),
      jewelScene146(pos + vec3(0.0, eps, 0.0), t, sc, dummy) - jewelScene146(pos - vec3(0.0, eps, 0.0), t, sc, dummy),
      jewelScene146(pos + vec3(0.0, 0.0, eps), t, sc, dummy) - jewelScene146(pos - vec3(0.0, 0.0, eps), t, sc, dummy)
    ));
    vec3 cMain = proPalette(fract(float(hitId) / 6.0 + t * 0.06));
    vec3 cAcc = proPalette(fract(float(hitId) / 6.0 + 0.45 + t * 0.06));
    float ao = clamp(0.6 + 0.4 * (1.0 - (marchT - 1.2) * 0.3), 0.4, 1.0);
    col = studioShade3D(n, rd, cMain, cAcc, ao);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_MULTI_PISTONS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 grid = p * vec2(mix(2.0, 5.0, uScale), mix(1.5, 3.5, uScale));
  vec2 cid = floor(grid);
  vec2 f = fract(grid) - 0.5;
  float h = hash21(cid);
  float prog = t * 0.8 + cid.x * 0.45 + cid.y * 0.65;
  float rad = 0.22 + 0.12 * sin(t * 1.6 + h * TAU);

  // Alojamiento empotrado oscuro debajo de cada piston 3D
  float dSocket = sdMorphProg(f, min(0.41, rad + 0.09), prog);
  float socketRim = flatStroke(dSocket, 0.008);
  float socketShade = mix(1.0, 0.28, flatFill(dSocket));

  float eps = 0.005;
  float d = sdMorphProg(f, rad, prog);
  float dx = sdMorphProg(f + vec2(eps, 0.0), rad, prog) - d;
  float dy = sdMorphProg(f + vec2(0.0, eps), rad, prog) - d;

  vec3 cMain = proPalette(fract(h * 0.85 + floor(prog) * 0.12));
  vec3 cAcc = proPalette(fract(h * 0.85 + floor(prog) * 0.12 + 0.45));
  vec3 col = cAcc * (socketRim * 0.25 + (1.0 - socketShade) * 0.08);
  vec3 piston = shadeBevelShape(d, vec2(dx, dy) / eps, 0.075, cMain, cAcc, 0.85);
  col = mix(col, piston, flatFill(d));
  col += renderNeonTube(d, 0.009, cAcc) * 0.55;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ROTATING_TOTEMS = `${COMMON_GLSL_HEADER}
float totemField148(vec3 q, float t, out float outId, out float outSpin) {
  outId = floor(q.x + 0.5);
  float fx = fract(q.x + 0.5) - 0.5;
  outSpin = t * 1.2 + outId * 0.65;
  vec3 lp = vec3(fx, q.y, q.z);
  lp = rot3Y(lp, outSpin);
  float halfH = 0.92 + 0.14 * sin(outId * 0.9 + t);
  float dCol = sdRoundBox3D(lp, vec3(0.24, halfH, 0.12), 0.04);
  float wall = 0.5 - abs(fx) + 0.03;
  return min(dCol, wall);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float cols = mix(2.2, 4.6, uScale);
  vec3 ro = vec3(0.0, 0.0, -2.55);
  vec3 rayOrg = vec3(p.x * cols * 0.5, p.y, -2.55);
  vec3 rd = normalize(vec3(p.x * 0.14, p.y * 0.10, 1.0));

  float marchT = 1.65;
  bool hit = false;
  float hitId = 0.0;
  float hitSpin = 0.0;
  for (int i = 0; i < 32; i++) {
    vec3 q = rayOrg + rd * marchT;
    float d = totemField148(q, t, hitId, hitSpin);
    if (d < 0.003) {
      hit = true;
      break;
    }
    marchT += clamp(d * 0.85, 0.02, 0.22);
    if (marchT > 4.2) break;
  }

  vec3 col = proPalette(0.6) * 0.04 * exp(-abs(p.y) * 1.4);
  if (hit) {
    vec3 pos = rayOrg + rd * marchT;
    float fx = fract(pos.x + 0.5) - 0.5;
    float halfH = 0.92 + 0.14 * sin(hitId * 0.9 + t);
    vec3 lp = rot3Y(vec3(fx, pos.y, pos.z), hitSpin);
    float eps = 0.006;
    vec3 localN = normalize(vec3(
      sdRoundBox3D(lp + vec3(eps, 0.0, 0.0), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(eps, 0.0, 0.0), vec3(0.24, halfH, 0.12), 0.04),
      sdRoundBox3D(lp + vec3(0.0, eps, 0.0), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(0.0, eps, 0.0), vec3(0.24, halfH, 0.12), 0.04),
      sdRoundBox3D(lp + vec3(0.0, 0.0, eps), vec3(0.24, halfH, 0.12), 0.04) - sdRoundBox3D(lp - vec3(0.0, 0.0, eps), vec3(0.24, halfH, 0.12), 0.04)
    ));
    vec3 n = rot3Y(localN, -hitSpin);
    vec3 baseCol = proPalette(fract(abs(hitId) * 0.15 + 0.10));
    vec3 accCol = proPalette(fract(abs(hitId) * 0.15 + 0.55));
    col = studioShade3D(n, rd, baseCol, accCol, 0.92);
    float edgeStrip = smoothstep(0.035, 0.0, abs(abs(lp.x) - 0.22));
    col += accCol * edgeStrip * 0.22;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ISO_CONVEYOR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  const mat2 iso = mat2(1.0, 0.0, 0.57735, 1.1547);
  vec2 q = (iso * p) * mix(1.8, 3.8, uScale);
  float band = floor(q.y);
  float dir = (mod(band, 2.0) < 0.5) ? 1.0 : -1.0;
  q.x += t * dir * 1.15;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float h = hash21(cid);

  // Bloques 3D biselados en banda transportadora con sombreado de normales reales
  float dBox = sdRoundedBox(f, vec2(0.37, 0.37), 0.055);
  float bevelW = 0.09;
  vec2 grad = sign(f) * smoothstep(0.0, 0.18, abs(f));
  vec3 cBase = proPalette(fract(h * 0.72 + band * 0.16));
  vec3 cAcc = proPalette(fract(h * 0.72 + band * 0.16 + 0.44));

  // Canal de carril oscuro debajo de cada bloque
  float trackRail = smoothstep(0.45, 0.36, abs(f.y)) * 0.06;
  vec3 col = cAcc * trackRail;
  vec3 blockLit = shadeBevelShape(dBox, grad, bevelW, cBase, cAcc, 0.80);
  col = mix(col, blockLit, flatFill(dBox));
  // Arista superior iluminada para acentuar el volumen del bloque
  float chamferHighlight = flatStroke(dBox + 0.025, 0.008) * smoothstep(-0.2, 0.35, f.y - f.x);
  col += mix(cAcc, vec3(1.0), 0.45) * chamferHighlight * 0.42;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_CENTER_DIAMOND_3D = `${COMMON_GLSL_HEADER}
float jewelCutSdf150(vec3 q, float t) {
  q = rot3Y(q, t * 0.65);
  q = rot3X(q, 0.34 + 0.20 * sin(t * 0.42));
  vec3 qCut = rot3Y(q, 0.785398);
  float dOctA = sdCrystalOcta3D(q * vec3(1.0, 0.78, 1.0), 0.74);
  float dOctB = sdCrystalOcta3D(qCut * vec3(1.0, 0.85, 1.0), 0.76);
  float dTable = abs(q.y) - 0.56; // Corona plana estilo diamante tallado
  return max(max(dOctA, dOctB), dTable);
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float sc = mix(0.85, 1.32, uScale);
  vec3 ro = vec3(0.0, 0.0, -2.05);
  vec3 rd = normalize(vec3(p / sc, 1.65));

  float marchT = 0.6;
  bool hit = false;
  for (int i = 0; i < 36; i++) {
    vec3 pos = ro + rd * marchT;
    float d = jewelCutSdf150(pos, t);
    if (d < 0.002) {
      hit = true;
      break;
    }
    marchT += clamp(d, 0.01, 0.16);
    if (marchT > 3.6) break;
  }

  float aura = exp(-length(p / sc) * 2.4) * (0.18 + 0.10 * uBeatPulse);
  vec3 col = proPalette(0.22) * aura;
  if (hit) {
    vec3 pos = ro + rd * marchT;
    float eps = 0.0025;
    vec3 n = normalize(vec3(
      jewelCutSdf150(pos + vec3(eps, 0.0, 0.0), t) - jewelCutSdf150(pos - vec3(eps, 0.0, 0.0), t),
      jewelCutSdf150(pos + vec3(0.0, eps, 0.0), t) - jewelCutSdf150(pos - vec3(0.0, eps, 0.0), t),
      jewelCutSdf150(pos + vec3(0.0, 0.0, eps), t) - jewelCutSdf150(pos - vec3(0.0, 0.0, eps), t)
    ));
    float facetHue = fract(atan(n.z, n.x) / TAU + n.y * 0.35 + t * 0.06);
    vec3 baseCol = proPalette(facetHue);
    vec3 accCol = proPalette(fract(facetHue + 0.42));
    // Dispersion cromatica interna en las facetas de cristal
    vec3 refr = refract(rd, n, 0.72);
    float disp = 0.5 + 0.5 * sin(dot(refr, vec3(7.0, 5.0, 6.0)) + t);
    vec3 gemCol = mix(baseCol, accCol, disp * 0.45);
    col = studioShade3D(n, rd, gemCol, accCol, 0.96);
    col += mix(accCol, vec3(1.0), 0.55) * pow(max(1.0 - max(dot(n, -rd), 0.0), 0.0001), 3.0) * 0.45;
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_PRZ_ORIGAMI_WALL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 g = p * mix(2.0, 4.6, uScale);
  g.x += 0.28 * sin(g.y * 1.4 + t);
  vec2 cid = floor(g);
  vec2 f = fract(g);
  float upper = step(f.y, f.x);
  vec2 tid = cid * 2.0 + vec2(upper, 0.0);
  float h = hash21(tid);

  // Normales 3D analiticas para cada cara triangular plegada
  float foldWave = sin(t * 1.3 + dot(cid, vec2(0.75, 0.55)) + upper * 1.9);
  vec3 n = normalize(vec3(
    (upper > 0.5 ? 0.58 : -0.58) * (0.65 + 0.35 * foldWave),
    (upper > 0.5 ? -0.42 : 0.42) * (0.65 + 0.35 * foldWave),
    0.78
  ));
  vec3 lightDir = normalize(vec3(cos(t * 0.52) * 0.65, 0.62, 0.78));
  vec3 halfV = normalize(lightDir + vec3(0.0, 0.0, 1.0));
  float diff = 0.24 + 0.76 * max(dot(n, lightDir), 0.0);
  float spec = pow(max(dot(n, halfV), 0.0001), 22.0);

  float fold = abs(f.x - f.y) * 0.7071;
  float edge = min(fold, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
  float ao = smoothstep(0.0, 0.065, edge);

  vec3 c = proPalette(fract(h * 0.75 + upper * 0.28 + t * 0.05));
  vec3 cAcc = proPalette(fract(h * 0.75 + 0.52));
  vec3 col = c * diff * mix(0.42, 1.0, ao)
           + mix(c, vec3(1.0), 0.48) * spec * 0.52 * ao
           + cAcc * smoothstep(0.022, 0.003, edge) * 0.26;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK T (152..159) [DOT]: JUEGOS DE PUNTOS, ESFERAS & MATRICES LED
// ============================================================================

const SHADER_DOT_SPHERE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float rad = mix(0.55, 0.88, uScale);
  float r = length(p);
  vec3 col = vec3(0.0);
  if (r < rad) {
    float z = sqrt(max(rad * rad - r * r, 0.0001));
    vec3 sp = normalize(vec3(p.x, p.y, z));
    float cY = cos(t * 0.7), sY = sin(t * 0.7);
    sp.xz = mat2(cY, -sY, sY, cY) * sp.xz;
    float rings = floor(10.0 + uComplexity * 10.0);
    float latId = floor((sp.y * 0.5 + 0.5) * rings);
    float latF = fract((sp.y * 0.5 + 0.5) * rings) - 0.5;
    float lonPerRing = max(6.0, floor(rings * 2.0 * sqrt(max(1.0 - sp.y * sp.y, 0.05))));
    float lonF = fract((atan(sp.z, sp.x) / TAU + 0.5) * lonPerRing) - 0.5;
    float dDot = length(vec2(lonF, latF));
    float dSize = mix(0.14, 0.36, uThickness);
    float mask = smoothstep(dSize * 1.2, dSize * 0.3, dDot);
    vec3 cDot = proPalette(fract(latId / rings + t * 0.08));
    col += cDot * mask * (0.35 + 0.65 * z / rad);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_OCEAN_WAVE_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float persp = 1.0 / max(0.85 - p.y * 0.65, 0.14);
  vec2 gp = vec2(p.x * persp * mix(1.4, 3.0, uScale), persp * 2.2 - t * 2.4);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float swell = 0.5 + 0.5 * sin(cid.x * 0.55 + cid.y * 0.45 - t * 2.0);
  float dDot = length(f);
  float dotSz = mix(0.12, 0.36, uThickness) * (0.55 + 0.45 * swell);
  float fade = smoothstep(0.95, 0.2, p.y) * smoothstep(1.2, 0.1, abs(p.y + 0.3));
  vec3 c = proPalette(fract(swell * 0.55 + cid.y * 0.04));
  col += c * (smoothstep(dotSz, dotSz * 0.2, dDot) + exp(-dDot * 8.0) * 0.38) * fade;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_CONSTELLATION_MORPH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec2 gp = p * mix(2.5, 6.0, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float h = hash21(cid);
  vec2 pt = (vec2(sin(t + h * TAU), cos(t * 0.8 + h * TAU)) * 0.28);
  float dDot = length(f - pt);
  float phase = 0.5 + 0.5 * sin(t * 0.65 + (cid.x + cid.y) * 0.4);
  // Punto redondo que se alarga y conecta en línea de constelación con su vecino
  vec2 neighbor = vec2(1.0 + sin(t + hash21(cid + vec2(1.0, 0.0)) * TAU) * 0.28, cos(t * 0.8 + hash21(cid + vec2(1.0, 0.0)) * TAU) * 0.28);
  float linkLen = smoothstep(0.25, 0.85, phase);
  float dLine = sdSegment(f, pt, mix(pt, neighbor, linkLen));
  float dUnion = min(dDot - mix(0.06, 0.14, uThickness), dLine - mix(0.015, 0.045, uThickness));
  vec3 c = proPalette(fract(h * 0.75 + phase * 0.25));
  vec3 col = renderNeonTube(dUnion, 0.025, c);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_DISCO_CASCADE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  float cols = floor(8.0 + uScale * 14.0);
  vec2 gp = vec2(p.x * cols * 0.5, p.y * cols * 0.5);
  float colId = floor(gp.x + 0.5);
  float hCol = hash21(vec2(colId, 7.3));
  gp.y += t * (1.2 + hCol * 1.4);
  vec2 cid = floor(gp + vec2(0.5, 0.0));
  vec2 f = fract(gp + vec2(0.5, 0.0)) - 0.5;
  float d = length(f);
  float sz = mix(0.14, 0.36, uThickness);
  float spark = 0.35 + 0.65 * sin(cid.y * 0.7 + hCol * TAU);
  vec3 c = proPalette(fract(hCol * 0.8 + cid.y * 0.06));
  vec3 col = c * (smoothstep(sz, sz * 0.25, d) + exp(-d * 9.0) * 0.45) * spark;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_DOUBLE_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p) / mix(0.85, 1.35, uScale);
  float a = atan(p.y, p.x);
  float logR = log(max(r, 0.05));
  float spiralAng = a - logR * (2.5 + uComplexity * 2.5) - t * 1.4;
  vec2 sp = vec2(logR * 7.5 - t * 1.8, (spiralAng / TAU) * 24.0);
  vec2 f = fract(sp) - 0.5;
  float armMask = 0.25 + 0.75 * pow(max(0.5 + 0.5 * cos(spiralAng * 2.0), 0.0001), 2.0);
  float d = length(f);
  float sz = mix(0.12, 0.32, uThickness);
  vec3 c = proPalette(fract(r * 0.45 + t * 0.08));
  vec3 col = c * (smoothstep(sz, sz * 0.25, d) + exp(-d * 9.5) * 0.4) * armMask * smoothstep(0.05, 0.16, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_CHROME_BALLS_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 gp = p * mix(2.4, 5.8, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float wave = 0.5 + 0.5 * sin(length(cid) * 0.7 - t * 2.4);
  float rad = mix(0.18, 0.44, uThickness * 0.5 + wave * 0.5);
  float d = length(f);
  vec3 col = vec3(0.0);
  if (d < rad) {
    float z = sqrt(max(rad * rad - d * d, 0.0001)) / rad;
    vec3 n = vec3(f / max(rad, 0.01), z);
    float diff = max(dot(n, normalize(vec3(0.45, 0.65, 0.6))), 0.15);
    float spec = pow(max(dot(n, normalize(vec3(0.35, 0.55, 0.85))), 0.0001), 12.0) * 0.55;
    vec3 cBall = proPalette(fract(wave * 0.5 + hash21(cid) * 0.25));
    col = cBall * diff + vec3(0.86) * spec * cBall;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_ORBITAL_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    vec2 qp = p * rot2D(fi * 0.42 + sin(t * 0.3 + fi) * 0.25);
    qp.y *= (1.6 + 0.6 * sin(t * 0.4 + fi));
    float rad = (0.34 + fi * 0.10) * mix(0.85, 1.25, uScale);
    float a = atan(qp.y, qp.x) + t * (0.45 + fi * 0.08) * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float beads = 24.0;
    float beadF = abs(fract((a / TAU) * beads) - 0.5);
    float dDot = length(vec2(length(qp) - rad, beadF * rad * (TAU / beads)));
    float sz = mix(0.008, 0.024, uThickness);
    vec3 c = proPalette(fract(fi * 0.17 + t * 0.06));
    col += c * (smoothstep(sz, sz * 0.25, dDot) + exp(-dDot / max(sz * 2.2, 0.003)) * 0.45);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_DOT_MATRIX_EQ_MIRROR = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  bool isMirror = (p.y < 0.0);
  float absY = abs(p.y);
  float cols = floor(10.0 + uScale * 14.0);
  float rows = 10.0;
  vec2 gp = vec2(p.x * cols * 0.5, absY * rows);
  float colId = floor(gp.x + 0.5);
  float rowId = floor(gp.y);
  vec2 f = fract(gp + vec2(0.5, 0.0)) - 0.5;
  float level = (0.25 + 0.72 * (0.5 + 0.5 * sin(colId * 0.55 - t * 2.2)) * (0.6 + 0.4 * cos(colId * 0.3 + t * 1.4))) * rows;
  float lit = step(rowId, level);
  float dDot = length(f);
  float sz = mix(0.14, 0.34, uThickness);
  vec3 c = proPalette(fract((rowId / rows) * 0.65 + 0.15));
  float reflFade = isMirror ? exp(-absY * 2.8) * 0.45 : 1.0;
  vec3 col = c * (smoothstep(sz, sz * 0.25, dDot) + exp(-dDot * 8.0) * 0.35) * lit * reflFade;
  col += proPalette(0.55) * exp(-absY * 42.0) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
const EXTRA_SHADERS_P_TO_T = [
  // BANK P (120..127) [NEO]
  SHADER_NEO_INFINITY_MIRROR,
  SHADER_NEO_WET_ARCH_HALL,
  SHADER_NEO_CROSSED_TUBES_3D,
  SHADER_NEO_MIRROR_DIAMONDS,
  SHADER_NEO_STAIRCASE_GLOW,
  SHADER_NEO_GEODESIC_DOME,
  SHADER_NEO_DOUBLE_FRAME_BEAT,
  SHADER_NEO_SCULPT_RIBBONS,
  // BANK Q (128..135) [LAS]
  SHADER_LAS_DUAL_FAN_CROSS,
  SHADER_LAS_PYRAMID_CAGE_3D,
  SHADER_LAS_BEAT_CURTAIN,
  SHADER_LAS_HORIZON_SHEET,
  SHADER_LAS_QUAD_CANNONS,
  SHADER_LAS_VOLUMETRIC_STAR,
  SHADER_LAS_OCTAGON_TUNNEL,
  SHADER_LAS_NODE_LOCK_GRID,
  // BANK R (136..143) [CYB]
  SHADER_CYB_STEPPED_SQUARE_V2,
  SHADER_CYB_TRIANGLE_VAULT,
  SHADER_CYB_HEX_DATA_TUNNEL,
  SHADER_CYB_CHROME_RINGS_HALL,
  SHADER_CYB_CROSS_PORTAL,
  SHADER_CYB_PARALLEL_BAR_TUBE,
  SHADER_CYB_WINDOW_VORTEX,
  SHADER_CYB_STARGATE_RINGS,
  // BANK S (144..151) [PRZ]
  SHADER_PRZ_FLOATING_CUBES_WAVE,
  SHADER_PRZ_TILED_PYRAMIDS_3D,
  SHADER_PRZ_JEWEL_FACETS,
  SHADER_PRZ_MULTI_PISTONS_3D,
  SHADER_PRZ_ROTATING_TOTEMS,
  SHADER_PRZ_ISO_CONVEYOR,
  SHADER_PRZ_CENTER_DIAMOND_3D,
  SHADER_PRZ_ORIGAMI_WALL,
  // BANK T (152..159) [DOT]
  SHADER_DOT_SPHERE_3D,
  SHADER_DOT_OCEAN_WAVE_3D,
  SHADER_DOT_CONSTELLATION_MORPH,
  SHADER_DOT_DISCO_CASCADE,
  SHADER_DOT_DOUBLE_SPIRAL,
  SHADER_DOT_CHROME_BALLS_3D,
  SHADER_DOT_ORBITAL_RINGS,
  SHADER_DOT_MATRIX_EQ_MIRROR
];


// ==================== MODULE: js/shaders/generators_extra_2.glsl.js ====================
/**
 * AETHER-VJ: Extra Shaders Pack 2 — Banks U..Y (Indices 160..199)
 *   - BANK U (160..167) [STR]: Partículas, Cometas & Lluvia de Sparks
 *   - BANK V (168..175) [WAV]: Ondas 3D, Líneas Entrelazadas & Fluidos
 *   - BANK W (176..183) [KLD]: Caleidoscopios & Mandalas 3D
 *   - BANK X (184..191) [ARC]: Arquitectura de Escenario & Paneles LED
 *   - BANK Y (192..199) [OPT2]: Ilusiones Ópticas, Moiré & Finale 200
 */

// ============================================================================
// BANK U (160..167) [STR]: PARTÍCULAS, COMETAS & LLUVIA DE SPARKS
// ============================================================================

const SHADER_STR_DIAGONAL_METEORS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  const int METEORS = 10;
  for (int i = 0; i < METEORS; i++) {
    float fi = float(i);
    float h = hash21(vec2(fi * 3.1, 9.7));
    float cyc = fract(t * (0.45 + h * 0.35) + fi / float(METEORS));
    vec2 start = vec2(-1.45 + h * 1.9, 1.15);
    vec2 dir = normalize(vec2(0.82, -0.78));
    vec2 head = start + dir * cyc * 2.95;
    vec2 tail = head - dir * mix(0.28, 0.62, uThickness);
    float dSeg = sdSegment(p, tail, head);
    float along = clamp(dot(p - tail, dir) / max(length(head - tail), 0.01), 0.0, 1.0);
    float w = mix(0.004, 0.018, uThickness) * along;
    float fade = smoothstep(0.0, 0.12, cyc) * smoothstep(1.0, 0.72, cyc);
    vec3 c = proPalette(fract(h + fi * 0.12));
    col += c * (exp(-dSeg / max(w * 1.8, 0.003)) * along + exp(-length(p - head) * 18.0) * 0.65) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_RADIAL_SPARK_BURST = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);
  float bass = 1.0 + 0.25 * (uAudioFFT.x + uBeatPulse);
  const int SPARKS = 14;
  for (int i = 0; i < SPARKS; i++) {
    float fi = float(i);
    float cyc = fract(t * 0.45 + fi / float(SPARKS));
    float a = hash21(vec2(fi, 4.2)) * TAU + sin(t * 0.2 + fi) * 0.2;
    vec2 dir = vec2(cos(a), sin(a));
    float rad = cyc * 1.35 * bass * mix(0.8, 1.25, uScale);
    vec2 head = dir * rad;
    vec2 tail = dir * max(0.0, rad - 0.18 * (0.4 + cyc));
    float dSeg = sdSegment(p, tail, head);
    float fade = smoothstep(0.02, 0.15, cyc) * smoothstep(1.0, 0.65, cyc);
    vec3 c = proPalette(fract(fi * 0.14 + cyc * 0.35));
    col += c * (exp(-dSeg * mix(55.0, 22.0, uThickness)) + exp(-length(p - head) * 16.0) * 0.5) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_RISING_EMBERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.38;
  vec3 col = vec3(0.0);
  for (int l = 0; l < 4; l++) {
    float fl = float(l);
    vec2 gp = p * (3.5 + fl * 2.2) * mix(0.8, 1.3, uScale);
    gp.y -= t * (1.5 + fl * 0.45);
    gp.x += sin(gp.y * 0.6 + t + fl) * (0.25 + uChaos * 0.35);
    vec2 cid = floor(gp);
    vec2 f = fract(gp) - 0.5;
    float h = hash21(cid + fl * 17.0);
    if (h > (0.42 - uComplexity * 0.22)) {
      vec2 off = (vec2(h, fract(h * 11.7)) - 0.5) * 0.52;
      float d = length(f - off);
      float sz = mix(0.06, 0.18, uThickness) * (1.0 - fl * 0.15);
      float glow = smoothstep(sz * 1.4, sz * 0.2, d) + exp(-d * 10.0) * 0.45;
      float riseFade = smoothstep(-0.95, -0.35, p.y) * smoothstep(1.05, 0.15, p.y);
      vec3 c = mix(proPalette(0.14), proPalette(0.72), fract(h * 1.3));
      col += c * glow * riseFade * (0.85 - fl * 0.14);
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_TWIN_COMET_ORBIT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.42;
  vec3 col = vec3(0.0);
  float rad = mix(0.42, 0.72, uScale);
  for (int c = 0; c < 2; c++) {
    float baseA = t * 1.65 + float(c) * PI;
    vec3 cCom = (c == 0) ? proPalette(0.16) : proPalette(0.62);
    for (int j = 0; j < 10; j++) {
      float fj = float(j);
      float ang = baseA - fj * 0.16;
      vec2 pos = vec2(cos(ang) * rad * 1.25, sin(ang) * rad * 0.72);
      float jitter = (hash21(vec2(fj, float(c) + floor(t * 8.0))) - 0.5) * 0.04;
      float d = length(p - pos - vec2(jitter));
      float fade = exp(-fj * 0.28);
      col += cCom * exp(-d * mix(28.0, 12.0, uThickness)) * fade * 0.55;
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_SPIRAL_GALAXY_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 tp = vec2(p.x, p.y * 1.75) * rot2D(t * 0.22);
  float r = length(tp) / mix(0.85, 1.35, uScale);
  float a = atan(tp.y, tp.x);
  float arms = 2.0 + floor(uComplexity * 3.0);
  float armWave = 0.5 + 0.5 * cos(a * arms - log(max(r, 0.04)) * 3.6 - t * 1.1);
  vec2 starGrid = vec2(log(max(r, 0.04)) * 12.0 - t * 0.8, (a / TAU) * 32.0);
  vec2 cid = floor(starGrid);
  float h = hash21(cid);
  float star = smoothstep(0.28, 0.04, length(fract(starGrid) - 0.5)) * step(0.45 - 0.25 * armWave, h);
  float coreGlow = exp(-r * 3.8) * 0.45;
  vec3 cGal = mix(proPalette(0.62), proPalette(0.16), smoothstep(0.8, 0.1, r));
  vec3 col = cGal * (coreGlow + star * (0.4 + 0.6 * armWave) * smoothstep(1.3, 0.12, r));
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_SPARK_COLLISION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.40;
  vec3 col = vec3(0.0);
  vec2 sp = vec2(abs(p.x), p.y);
  float waveY = sin(sp.x * 3.5 - t * 2.2) * 0.18 * smoothstep(0.0, 0.6, sp.x);
  float bandD = abs(sp.y - waveY);
  vec2 stGrid = vec2(sp.x * 22.0 + t * 4.2, (sp.y - waveY) * 26.0);
  vec2 cid = floor(stGrid);
  float h = hash21(cid);
  float dotM = smoothstep(0.30, 0.05, length(fract(stGrid) - 0.5)) * step(0.35, h);
  float streamEnv = smoothstep(0.14, 0.0, bandD);
  vec3 cStream = mix(proPalette(0.16), proPalette(0.60), step(0.0, p.x));
  col += cStream * streamEnv * (0.28 + dotM * 0.90);
  col += proPalette(0.38) * exp(-length(p) * 5.2) * (0.52 + 0.32 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_GLITTER_NEBULA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.24;
  float neb = 0.5 + 0.5 * sin(p.x * 2.2 + cos(p.y * 2.8 - t) + t * 0.6) * cos(p.y * 2.4 - sin(p.x * 1.9 + t * 0.5));
  vec3 col = proPalette(fract(neb * 0.45 + 0.2)) * pow(max(neb, 0.0001), 2.2) * 0.42;
  for (int k = 0; k < 3; k++) {
    float fk = float(k);
    vec2 gp = p * (10.0 + fk * 7.0) * mix(0.8, 1.3, uScale) + vec2(t * (0.4 + fk * 0.2), -t * 0.2);
    vec2 cid = floor(gp);
    float h = hash21(cid + fk * 23.0);
    if (h > 0.68) {
      float tw = 0.45 + 0.55 * sin(t * 4.5 + h * TAU);
      float d = length(fract(gp) - 0.5);
      col += proPalette(fract(h * 1.2 + fk * 0.18)) * exp(-d * 14.0) * tw * 0.72;
    }
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_STR_FIRE_SPARK_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float ringR = mix(0.32, 0.56, uScale);
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = proPalette(0.14) * exp(-abs(r - ringR) * 18.0) * (0.55 + 0.35 * cos(a * 3.0 - t * 2.4));
  const int EMITS = 12;
  for (int i = 0; i < EMITS; i++) {
    float fi = float(i);
    float cyc = fract(t * 0.55 + fi / float(EMITS));
    float launchA = (fi / float(EMITS)) * TAU + floor(t * 0.55 + fi / float(EMITS)) * 1.3;
    vec2 tang = vec2(-sin(launchA), cos(launchA));
    vec2 norm = vec2(cos(launchA), sin(launchA));
    vec2 orig = norm * ringR;
    vec2 pos = orig + (tang * 0.75 + norm * 0.45) * cyc;
    vec2 tail = orig + (tang * 0.75 + norm * 0.45) * max(0.0, cyc - 0.14);
    float d = sdSegment(p, tail, pos);
    float fade = smoothstep(0.02, 0.15, cyc) * smoothstep(1.0, 0.55, cyc);
    col += mix(proPalette(0.14), proPalette(0.75), cyc) * exp(-d * 38.0) * fade * 0.85;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK V (168..175) [WAV]: ONDAS 3D, LÍNEAS ENTRELAZADAS & FLUIDOS
// ============================================================================

const SHADER_WAV_SILK_MESH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  float lines = 10.0;
  for (int i = 0; i < 10; i++) {
    float fi = float(i);
    float ratio = fi / (lines - 1.0);
    float yBase = mix(-0.62, 0.62, ratio);
    float wave = 0.18 * sin(p.x * (2.0 + ratio * 2.5) - t * 1.4 + fi * 0.55) * cos(p.x * 1.2 + t * 0.7);
    float d = abs(p.y - (yBase + wave));
    vec3 c = proPalette(fract(ratio * 0.65 + t * 0.05));
    col += renderNeonTube(d, mix(0.004, 0.015, uThickness), c) * 0.62;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_DOUBLE_HELIX_LINES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec3 col = vec3(0.0);
  float w = mix(0.007, 0.025, uThickness);
  for (int s = 0; s < 2; s++) {
    float ph = float(s) * PI;
    float y = 0.42 * sin(p.x * mix(2.2, 4.5, uScale) - t * 1.5 + ph);
    float z = cos(p.x * mix(2.2, 4.5, uScale) - t * 1.5 + ph);
    float d = abs(p.y - y);
    vec3 c = (s == 0) ? proPalette(0.16) : proPalette(0.62);
    float depthShade = mix(0.40, 1.0, z * 0.5 + 0.5);
    col += renderNeonTube(d, w, c) * depthShade;
  }
  // Peldaños conectores entre las dos hélices
  float rungs = floor(8.0 + uComplexity * 10.0);
  float rxCoord = p.x * rungs * 0.5 - t * 1.5 / TAU * rungs * 0.5;
  float rx = fract(rxCoord + 0.5) - 0.5;
  float xCenter = (floor(rxCoord + 0.5) + t * 1.5 / TAU * rungs * 0.5) / (rungs * 0.5);
  float yA = 0.42 * sin(xCenter * mix(2.2, 4.5, uScale) - t * 1.5);
  float dRung = max(abs(rx) / (rungs * 0.5), abs(p.y) - abs(yA));
  col += renderNeonTube(dRung, w * 0.55, proPalette(0.40)) * 0.52;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_LIQUID_CHROME_BANDS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float yC = 0.35 * sin(p.x * (1.8 + fi * 0.35) + t * 1.2 + fi * 1.1) + (fi - 2.5) * 0.16;
    float halfH = 0.065 + 0.02 * cos(p.x * 2.5 - t);
    float d = abs(p.y - yC) - halfH;
    float sheen = smoothstep(-halfH, halfH, p.y - yC);
    vec3 c = proPalette(fract(fi * 0.16 + p.x * 0.18 + t * 0.05));
    col = mix(col, c * mix(0.28, 0.92, sheen), flatFill(d) * 0.85);
    col += renderNeonTube(abs(d), mix(0.004, 0.014, uThickness), c) * 0.65;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_BLACK_WATER_RIPPLES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec2 gp = vec2(p.x, p.y * 1.65);
  float d1 = length(gp - vec2(-0.45, 0.1));
  float d2 = length(gp - vec2(0.45, -0.1));
  float r1 = sin(d1 * mix(16.0, 32.0, uScale) - t * 2.6) * exp(-d1 * 1.2);
  float r2 = sin(d2 * mix(16.0, 32.0, uScale) - t * 2.2) * exp(-d2 * 1.2);
  float h = r1 + r2;
  float crest = smoothstep(0.35, 0.95, h);
  vec3 col = mix(proPalette(0.62), proPalette(0.18), 0.5 + 0.5 * r1) * crest * (0.75 + 0.25 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_PARALLEL_3D_BEAT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float num = floor(8.0 + uScale * 14.0);
  float warpY = p.y + 0.18 * sin(p.x * 2.8 - t * 1.6) + 0.08 * cos(p.x * 5.2 + t);
  float coord = warpY * num * 0.5;
  float id = floor(coord + 0.5);
  float dist = abs(fract(coord + 0.5) - 0.5);
  float w = mix(0.03, 0.22, uThickness);
  float zShade = 0.55 + 0.45 * cos(p.x * 2.8 - t * 1.6 + id * 0.4);
  vec3 c = beatAltColor(id) * zShade;
  vec3 col = renderNeonTube(dist, w * 0.35, c);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_STACKED_SPECTRUM = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  const int RIDGES = 9;
  for (int i = 0; i < RIDGES; i++) {
    float fi = float(i);
    float z = fi / float(RIDGES - 1);
    float baseY = mix(0.55, -0.68, z);
    float amp = (0.14 + 0.12 * uBeatPulse) * (0.4 + 0.6 * z);
    float h = baseY + amp * (0.5 + 0.5 * sin(p.x * (4.0 + fi) - t * 1.8) * cos(p.x * 7.0 + fi * 2.1));
    float below = step(p.y, h);
    float dLine = abs(p.y - h);
    vec3 c = proPalette(fract(z * 0.6 + t * 0.06));
    col *= (1.0 - below * 0.92); // Oculta montañas traseras limpiamente
    col += renderNeonTube(dLine, mix(0.005, 0.016, uThickness), c);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_TORUS_LINES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  float r = length(p);
  float a = atan(p.y, p.x);
  float majorR = mix(0.45, 0.65, uScale);
  float minorR = 0.28;
  float ringDist = abs(r - majorR);
  vec3 col = vec3(0.0);
  if (ringDist < minorR) {
    float z = sqrt(max(minorR * minorR - ringDist * ringDist, 0.0001)) / minorR;
    float tubeAng = asin(clamp((r - majorR) / minorR, -0.99, 0.99));
    float braid = abs(fract((a / TAU) * 8.0 + (tubeAng / TAU) * 4.0 - t * 0.8) - 0.5);
    float braid2 = abs(fract((a / TAU) * 8.0 - (tubeAng / TAU) * 4.0 + t * 0.8) - 0.5);
    float d = min(braid, braid2);
    vec3 c = proPalette(fract(a / TAU + t * 0.08));
    col = renderNeonTube(d, mix(0.02, 0.09, uThickness), c) * (0.4 + 0.6 * z);
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_WAV_SYNTH_HORIZON_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  vec3 col = vec3(0.0);
  float hor = -0.05;
  if (p.y > hor) {
    float dSun = length(p - vec2(0.0, 0.32));
    float sunSlices = step(0.18, fract(p.y * 16.0 - t * 0.5));
    float sun = smoothstep(0.38, 0.35, dSun) * (p.y > 0.25 ? 1.0 : sunSlices);
    col += mix(proPalette(0.14), proPalette(0.85), smoothstep(0.0, 0.65, p.y)) * sun;
  } else {
    float z = 1.0 / max(hor - p.y, 0.02);
    vec2 g = vec2(p.x * z * 1.4, z * 1.2 - t * 2.2);
    float lines = min(abs(fract(g.x) - 0.5), abs(fract(g.y) - 0.5));
    float fade = smoothstep(22.0, 1.2, z);
    col += renderNeonTube(lines, mix(0.015, 0.055, uThickness), proPalette(0.62)) * fade;
  }
  col += proPalette(0.18) * exp(-abs(p.y - hor) * 38.0) * 0.55;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK W (176..183) [KLD]: CALEIDOSCOPIOS & MANDALAS 3D
// ============================================================================

const SHADER_KLD_NEON_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.25;
  float sec = TAU / 8.0;
  float fa = abs(mod(a, sec) - sec * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float rad = (0.16 + fi * 0.13) * mix(0.85, 1.25, uScale);
    float d = sdMorphProg(kp - vec2(rad, 0.0), 0.14 + 0.04 * sin(t + fi), t * 0.5 + fi);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.17 + t * 0.06))) * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_PRISM_GLASS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  float r = length(p);
  float a = atan(p.y, p.x) + t * 0.18;
  float sec = TAU / 6.0;
  float fa = abs(mod(a, sec) - sec * 0.5);
  vec2 kp = vec2(cos(fa), sin(fa)) * r * mix(1.8, 3.8, uScale);
  vec2 gp = kp + vec2(t * 0.55, 0.0);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float dTile = sdRoundedBox(f, vec2(0.41, 0.41), 0.05);
  vec3 cBase = proPalette(fract(hash21(cid) + t * 0.08));
  vec3 cAcc = proPalette(fract(hash21(cid) + 0.45 + t * 0.08));
  vec3 col = shadeBevelShape(dTile, sign(f) * smoothstep(0.0, 0.18, abs(f)), 0.11, cBase, cAcc, 0.90);
  col += cAcc * flatStroke(dTile, 0.008) * 0.35;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_LIGHT_LOTUS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float petals = 6.0 + mod(fi, 2.0) * 6.0;
    float rotA = a + t * 0.2 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0);
    float petalR = (0.18 + fi * 0.11 + 0.06 * cos(rotA * petals)) * mix(0.85, 1.25, uScale);
    float d = abs(r - petalR);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.16 + t * 0.05))) * 0.78;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_STAR_DEPTH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float z = fract(fi / 8.0 + t * 0.28);
    float sc = 0.06 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    float starR = sc * (0.72 + 0.28 * cos((a + t * 0.35 + fi * 0.2) * 5.0));
    float d = abs(r - starR);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    col += renderNeonTube(d, mix(0.004, 0.018, uThickness), proPalette(fract(z * 0.6 + fi * 0.1))) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_GOTHIC_ROSETTE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  float r = length(p) / mix(0.85, 1.25, uScale);
  float a = atan(p.y, p.x) + t * 0.16;
  float petals = 12.0;
  float sec = floor((a / TAU + 0.5) * petals);
  float fA = abs(fract((a / TAU + 0.5) * petals) - 0.5);
  float ring = fract(r * 3.5);
  float lead = min(fA * r * 2.5, abs(ring - 0.5) * 0.4);
  float glassMask = smoothstep(0.015, 0.04, lead) * smoothstep(0.95, 0.88, r);
  float lit = 0.55 + 0.45 * sin(sec * 0.8 + floor(r * 3.5) * 1.3 - t * 2.0);
  vec3 col = proPalette(fract(sec / petals + floor(r * 3.5) * 0.22)) * glassMask * lit;
  col += proPalette(0.16) * smoothstep(0.03, 0.005, lead) * smoothstep(0.95, 0.85, r) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_DIAMOND_MOSAIC = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 q = abs(p) * rot2D(PI * 0.25) * mix(2.0, 4.8, uScale);
  q += vec2(sin(t * 0.4), cos(t * 0.35)) * 0.8;
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float d = sdDiamond(f, 0.35);
  vec3 c = proPalette(fract(hash21(cid) * 0.75 + t * 0.06));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.75 + 0.45 + t * 0.06));
  vec3 col = shadeBevelShape(d, sign(f), 0.10, c * 0.85, cAcc, 0.88);
  col += renderNeonTube(d, mix(0.008, 0.022, uThickness), cAcc) * 0.65;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_SPIRAL_MANDALA = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);
  float tw = a + log(max(r, 0.05)) * 2.2 - t * 0.9;
  float sec = TAU / 8.0;
  float fa = abs(mod(tw, sec) - sec * 0.5);
  float rings = abs(fract(log(max(r, 0.05)) * 2.8 + t * 0.7) - 0.5);
  float d = min(fa * r * 1.4, rings * 0.35);
  vec3 col = renderNeonTube(d, mix(0.008, 0.025, uThickness), proPalette(fract(r * 0.4 + t * 0.08))) * smoothstep(0.04, 0.16, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_KLD_HEX_CRYSTAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec2 q = p * rot2D(t * 0.12) * mix(2.0, 5.0, uScale);
  float r = length(q);
  float dHex = abs(sdHexagon(q, 0.45));
  vec2 rep = mod(q + vec2(0.5), vec2(1.0)) - 0.5;
  float dCell = sdHexagon(rep, 0.36 + 0.08 * sin(t * 1.5 + length(floor(q + 0.5))));
  vec3 c = proPalette(fract(r * 0.22 + t * 0.06));
  vec3 col = renderNeonTube(dCell, mix(0.01, 0.032, uThickness), c) + renderNeonTube(dHex, 0.02, proPalette(0.58)) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK X (184..191) [ARC]: ARQUITECTURA DE ESCENARIO & PANELES LED
// ============================================================================

const SHADER_ARC_METAL_RIB_VAULT = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  const int RIBS = 10;
  for (int i = 0; i < RIBS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RIBS) + t * 0.26);
    float r = 0.06 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    vec2 ap = vec2(abs(p.x), p.y + 0.15);
    float dVault = max(ap.x - r, ap.y - r * 0.85);
    float rib = smoothstep(0.04, 0.0, abs(dVault));
    float travel = 0.35 + 0.65 * smoothstep(0.6, 0.95, sin(p.y * 4.0 - t * 3.2 + fi));
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    col += (vec3(0.06, 0.07, 0.09) * rib + renderNeonTube(dVault, mix(0.004, 0.015, uThickness), proPalette(fract(fi * 0.12 + 0.1))) * travel) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_STADIUM_COLUMNS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  bool isFloor = (p.y < -0.35);
  float py = isFloor ? (-0.35 + (-0.35 - p.y) * 1.4) : p.y;
  float cols = floor(5.0 + uScale * 9.0);
  float cx = p.x * cols * 0.5;
  float id = floor(cx + 0.5);
  float fx = fract(cx + 0.5) - 0.5;
  float halfW = mix(0.09, 0.28, uThickness);
  float beamGlow = exp(-abs(id - sin(t * 0.8) * cols * 0.45) * 0.55);
  float dCol = sdRoundedBox(vec2(fx, py - 0.15), vec2(halfW, 0.58), 0.03);
  float cylX = clamp(fx / max(halfW, 0.01), -1.0, 1.0);
  float cylZ = sqrt(max(1.0 - cylX * cylX, 0.0001));
  vec3 cylN = normalize(vec3(cylX, 0.15, cylZ));
  float cylDiff = 0.25 + 0.75 * max(dot(cylN, normalize(vec3(-0.45, 0.65, 0.78))), 0.0);
  float cylSpec = pow(max(dot(cylN, normalize(vec3(-0.22, 0.50, 0.90))), 0.0001), 22.0) * 0.55;
  vec3 c = proPalette(fract(abs(id) * 0.14 + 0.1));
  vec3 col = (c * cylDiff * (0.45 + 0.55 * beamGlow) + mix(c, vec3(1.0), 0.5) * cylSpec) * flatFill(dCol)
           + renderNeonTube(dCol, 0.012, c) * (0.35 + 0.65 * beamGlow);
  if (isFloor) col *= exp(-(-0.35 - p.y) * 3.8) * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_BLINDER_GRID = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  vec2 gp = p * vec2(mix(3.0, 6.0, uScale), mix(2.0, 4.0, uScale));
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float d = length(f);
  float h = hash21(cid);
  float chase = 0.25 + 0.75 * smoothstep(0.3, 0.9, sin(cid.x * 0.9 - t * 2.5 + cid.y * 0.6));
  float lamp = exp(-d * mix(8.5, 4.5, uThickness)) * chase;
  vec3 c = proPalette(fract(h * 0.35 + 0.12));
  vec3 col = c * lamp + c * smoothstep(0.18, 0.06, d) * chase * 0.45;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_CATHEDRAL_WINDOWS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  float cols = 3.0 + floor(uScale * 3.0);
  float cx = p.x * cols * 0.5;
  float id = floor(cx + 0.5);
  float fx = fract(cx + 0.5) - 0.5;
  float dArch = max(abs(fx) - 0.36, abs(p.y) - 0.72);
  float topArc = length(vec2(fx, p.y - 0.36)) - 0.36;
  float frame = (p.y > 0.36) ? topArc : dArch;
  float shaft = 0.3 + 0.7 * smoothstep(-0.3, 0.6, sin(fx * 6.0 + p.y * 2.0 - t * 1.4 + id));
  vec3 c = proPalette(fract(abs(id) * 0.22 + 0.15));
  vec3 col = c * flatFill(frame) * shaft * 0.38 + renderNeonTube(abs(frame), mix(0.008, 0.022, uThickness), c) * 0.82;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_KINETIC_LOUVERS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float slats = floor(6.0 + uScale * 10.0);
  float sy = p.y * slats * 0.5;
  float id = floor(sy + 0.5);
  float fy = fract(sy + 0.5) - 0.5;
  float open = 0.5 + 0.5 * sin(id * 0.55 - t * 2.2 + p.x * 1.4);
  float slatH = mix(0.42, 0.12, open);
  float dSlat = abs(fy) - slatH;
  float gapGlow = smoothstep(slatH, slatH + 0.08, abs(fy));
  vec3 cMetal = vec3(0.07, 0.08, 0.10) * mix(0.6, 1.2, fy + 0.5);
  vec3 cNeon = proPalette(fract(id * 0.09 + t * 0.05));
  vec3 col = mix(cNeon * (0.45 + 0.55 * open), cMetal, flatFill(dSlat)) + renderNeonTube(abs(dSlat), 0.015, cNeon) * 0.45;
  col += cNeon * gapGlow * 0.25;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_TRUSS_BRIDGE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  vec2 ap = abs(p);
  float w = mix(0.005, 0.020, uThickness);
  float bridgeY = 0.22 + 0.08 * sin(t * 0.7);
  float dChord = min(abs(ap.y - bridgeY), abs(ap.y - (bridgeY + 0.22)));
  float braceF = abs(fract(ap.x * (4.0 + uScale * 6.0)) - 0.5);
  float dBraces = max(braceF * 0.22, ap.y - (bridgeY + 0.22));
  dBraces = max(dBraces, bridgeY - ap.y);
  float dSide = min(abs(ap.x - 0.65), abs(ap.x - 0.85));
  vec3 col = renderNeonTube(dChord, w, proPalette(0.18))
           + renderNeonTube(dBraces, w * 0.7, proPalette(0.52)) * 0.72
           + renderNeonTube(dSide, w * 0.9, proPalette(0.78)) * (0.5 + 0.5 * uBeatPulse);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_TILTING_TILES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec2 gp = p * mix(2.5, 5.8, uScale);
  vec2 cid = floor(gp);
  vec2 f = fract(gp) - 0.5;
  float ang = cid.x * 0.68 + cid.y * 0.48 - t * 2.0;
  float tilt = cos(ang);
  vec2 tp = vec2(f.x / max(0.28, abs(tilt)), f.y);
  float d = sdRoundedBox(tp, vec2(0.39, 0.39), 0.055);
  vec3 n = normalize(vec3(sin(ang) * 0.72, f.y * 0.28, max(0.32, abs(tilt))));
  vec3 kDir = normalize(vec3(-0.48, 0.68, 0.76));
  float diff = 0.28 + 0.72 * max(dot(n, kDir), 0.0);
  float spec = pow(max(dot(n, normalize(kDir + vec3(0.0, 0.0, 1.0))), 0.0001), 24.0) * 0.68;
  vec3 c = proPalette(fract(hash21(cid) * 0.5 + (tilt * 0.5 + 0.5) * 0.35));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.5 + 0.45));
  vec3 col = (c * diff + mix(cAcc, vec3(1.0), 0.5) * spec) * flatFill(d) + renderNeonTube(d, 0.012, cAcc) * 0.62;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_ARC_RUNWAY_GATES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.32;
  vec3 col = vec3(0.0);
  const int GATES = 9;
  for (int i = 0; i < GATES; i++) {
    float fi = float(i);
    float z = fract(fi / float(GATES) + t * 0.32);
    float sc = 0.06 * exp(z * 2.95) * mix(0.85, 1.25, uScale);
    vec2 qp = p - vec2(0.0, -0.15 * (1.0 - z));
    float dGate = max(abs(qp.x) - sc * 0.9, abs(qp.y) - sc * 1.15);
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);
    vec3 c = proPalette(fract(fi * 0.14 + t * 0.06));
    col += renderNeonTube(dGate, mix(0.005, 0.018, uThickness), c) * fade;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

// ============================================================================
// BANK Y (192..199) [OPT2]: ILUSIONES ÓPTICAS, MOIRÉ & FINALE 200
// ============================================================================

const SHADER_OPT2_MORPH_PROGRESSION = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);
  float prog = t * 0.75 + uComplexity * 2.5;
  const float eps = 0.005;
  const int FRAMES = 9;
  for (int i = 0; i < FRAMES; i++) {
    float fi = float(i);
    float z = fract(fi / float(FRAMES) + t * 0.26);
    float r = 0.055 * exp(z * 2.95) * mix(0.85, 1.3, uScale);
    float ph = prog + fi * 0.25;
    vec2 qp = p * rot2D(sin(t * 0.4 + fi * 0.2) * 0.22);
    float d = sdMorphProg(qp, r, ph);
    float w = mix(0.012, 0.036, uThickness) * (0.45 + 0.65 * z);
    float dBand = abs(d) - w;
    vec2 grad = vec2(
      abs(sdMorphProg(qp + vec2(eps, 0.0), r, ph)) - abs(d),
      abs(sdMorphProg(qp + vec2(0.0, eps), r, ph)) - abs(d)
    ) / eps;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.85, z);
    vec3 c = proPalette(fract(z * 0.65 + fi * 0.11));
    vec3 cAcc = proPalette(fract(z * 0.65 + fi * 0.11 + 0.45));
    col *= (1.0 - smoothstep(0.06, -0.01, dBand) * 0.42 * fade);
    col += shadeBevelShape(dBand, grad, min(w * 0.7, 0.02), c * 0.80, cAcc, 0.82) * fade;
    col += renderNeonTube(d, mix(0.004, 0.014, uThickness), c) * fade * 0.72;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_MOIRE_RINGS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float freq = mix(10.0, 24.0, uScale);
  vec2 c1 = vec2(sin(t * 0.6) * 0.28, cos(t * 0.45) * 0.18);
  vec2 c2 = -c1;
  float r1 = sin(length(p - c1) * freq - t * 2.0);
  float r2 = sin(length(p - c2) * freq - t * 2.0);
  float moire = smoothstep(0.2, 0.95, abs(r1 * r2));
  vec3 col = mix(proPalette(0.18), proPalette(0.68), 0.5 + 0.5 * r1) * moire * 0.82;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_LOG_SPIRAL = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = length(p);
  float a = atan(p.y, p.x);
  float arms = 4.0 + floor(uComplexity * 6.0);
  float v = sin(a * arms + log(max(r, 0.03)) * mix(4.0, 10.0, uScale) - t * 2.2);
  float mask = smoothstep(-0.2, 0.6, v);
  float depthShade = smoothstep(0.04, 0.32, r);
  vec3 col = mix(proPalette(0.14), proPalette(0.62), mask) * (0.2 + 0.8 * mask) * depthShade;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_HYPER_CHECKER = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  float r = max(length(p), 0.05);
  float a = atan(p.y, p.x);
  float u = (a / TAU) * 12.0 + sin(r * 2.0 - t) * 0.4;
  float v = (1.0 / r) * mix(0.6, 1.4, uScale) - t * 1.8;
  float chk = mod(floor(u) + floor(v), 2.0);
  vec3 col = mix(proPalette(0.14) * 0.25, proPalette(0.58) * 0.85, chk) * smoothstep(0.06, 0.25, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_PULSE_LABYRINTH = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  vec3 col = vec3(0.0);
  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    float rad = (0.14 + fi * 0.11) * mix(0.85, 1.25, uScale);
    vec2 qp = p * rot2D(t * 0.25 * (mod(fi, 2.0) < 0.5 ? 1.0 : -1.0) + fi * 0.35);
    float a = atan(qp.y, qp.x);
    float gapMask = step(0.18, fract(a * 2.0 / TAU + 0.5));
    float d = abs(sdSquare(qp, rad));
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(fi * 0.14 + t * 0.05))) * gapMask;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_WARP_SPEED_LINES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.44;
  float r = length(p);
  float a = atan(p.y, p.x);
  float rays = 36.0;
  float sec = floor((a / TAU + 0.5) * rays);
  float fA = abs(fract((a / TAU + 0.5) * rays) - 0.5);
  float h = hash21(vec2(sec, 3.7));
  float streak = fract(1.0 / max(r, 0.08) * 0.45 - t * (1.2 + h * 1.2));
  float dash = smoothstep(0.15, 0.4, streak) * smoothstep(0.95, 0.7, streak);
  float d = fA * r * (TAU / rays);
  vec3 col = renderNeonTube(d, mix(0.003, 0.012, uThickness), proPalette(fract(h + t * 0.06))) * dash * smoothstep(0.08, 0.25, r);
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_ESCHER_CUBES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.28;
  const mat2 iso = mat2(1.0, 0.0, 0.57735, 1.1547);
  vec2 q = (iso * p) * mix(1.6, 3.8, uScale) + vec2(t * 0.4, -t * 0.3);
  vec2 cid = floor(q);
  vec2 f = fract(q) - 0.5;
  float side = (f.x + f.y > 0.0) ? ((f.x > f.y) ? 0.0 : 1.0) : 2.0;
  vec3 n = (side < 0.5)
    ? normalize(vec3(0.0, 0.26, 0.96))
    : ((side < 1.5) ? normalize(vec3(-0.78, -0.34, 0.52)) : normalize(vec3(0.72, -0.46, 0.50)));
  vec3 kDir = normalize(vec3(-0.48 + 0.22 * sin(t * 0.5), 0.74, 0.78));
  float diff = 0.24 + 0.76 * max(dot(n, kDir), 0.0);
  float spec = pow(max(dot(n, normalize(kDir + vec3(0.0, 0.0, 1.0))), 0.0001), 24.0) * 0.52;
  float dEdge = min(min(0.5 - abs(f.x), 0.5 - abs(f.y)), abs(f.x + f.y) * 0.7071);
  float ao = smoothstep(0.0, 0.065, dEdge);
  vec3 c = proPalette(fract(hash21(cid) * 0.45 + side * 0.22 + t * 0.04));
  vec3 cAcc = proPalette(fract(hash21(cid) * 0.45 + 0.48 + t * 0.04));
  vec3 col = (c * diff * mix(0.45, 1.0, ao) + mix(c, vec3(1.0), 0.5) * spec * ao)
           + renderNeonTube(dEdge, 0.008, cAcc) * 0.36 * ao;
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_OPT2_FINALE_200 = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.30;
  bool isFloor = (p.y < -0.32);
  vec2 rp = isFloor ? vec2(p.x + sin((-0.32 - p.y) * 34.0 - t * 3.5) * 0.015, -0.32 + (-0.32 - p.y) * 1.2) : p;
  vec3 col = vec3(0.0);
  float prog = t * 0.75 + uComplexity * 2.0;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = fract(fi / 6.0 + t * 0.28);
    float r = 0.06 * exp(z * 2.8) * mix(0.85, 1.25, uScale);
    float d = sdMorphProg(rp - vec2(0.0, 0.08), r, prog + fi * 0.25);
    float fade = smoothstep(0.05, 0.22, z) * smoothstep(1.0, 0.82, z);
    col += renderNeonTube(d, mix(0.005, 0.018, uThickness), proPalette(fract(z * 0.5 + fi * 0.14))) * fade;
  }
  for (int s = 0; s < 6; s++) {
    float fs = float(s);
    float a = t * 1.4 + fs * (TAU / 6.0);
    vec2 sp = vec2(cos(a) * 0.65, sin(a * 2.0) * 0.35 + 0.08);
    col += proPalette(0.16) * exp(-length(rp - sp) * 22.0) * 0.65;
  }
  if (isFloor) {
    col *= exp(-(-0.32 - p.y) * 3.2) * 0.48;
    col += proPalette(0.55) * exp(-abs(p.y + 0.32) * 40.0) * 0.45;
  }
  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
const EXTRA_SHADERS_U_TO_Y = [
  // BANK U (160..167) [STR]
  SHADER_STR_DIAGONAL_METEORS,
  SHADER_STR_RADIAL_SPARK_BURST,
  SHADER_STR_RISING_EMBERS,
  SHADER_STR_TWIN_COMET_ORBIT,
  SHADER_STR_SPIRAL_GALAXY_3D,
  SHADER_STR_SPARK_COLLISION,
  SHADER_STR_GLITTER_NEBULA,
  SHADER_STR_FIRE_SPARK_RING,
  // BANK V (168..175) [WAV]
  SHADER_WAV_SILK_MESH_3D,
  SHADER_WAV_DOUBLE_HELIX_LINES,
  SHADER_WAV_LIQUID_CHROME_BANDS,
  SHADER_WAV_BLACK_WATER_RIPPLES,
  SHADER_WAV_PARALLEL_3D_BEAT,
  SHADER_WAV_STACKED_SPECTRUM,
  SHADER_WAV_TORUS_LINES_3D,
  SHADER_WAV_SYNTH_HORIZON_3D,
  // BANK W (176..183) [KLD]
  SHADER_KLD_NEON_MANDALA,
  SHADER_KLD_PRISM_GLASS,
  SHADER_KLD_LIGHT_LOTUS,
  SHADER_KLD_STAR_DEPTH_3D,
  SHADER_KLD_GOTHIC_ROSETTE,
  SHADER_KLD_DIAMOND_MOSAIC,
  SHADER_KLD_SPIRAL_MANDALA,
  SHADER_KLD_HEX_CRYSTAL,
  // BANK X (184..191) [ARC]
  SHADER_ARC_METAL_RIB_VAULT,
  SHADER_ARC_STADIUM_COLUMNS,
  SHADER_ARC_BLINDER_GRID,
  SHADER_ARC_CATHEDRAL_WINDOWS,
  SHADER_ARC_KINETIC_LOUVERS,
  SHADER_ARC_TRUSS_BRIDGE,
  SHADER_ARC_TILTING_TILES_3D,
  SHADER_ARC_RUNWAY_GATES,
  // BANK Y (192..199) [OPT2]
  SHADER_OPT2_MORPH_PROGRESSION,
  SHADER_OPT2_MOIRE_RINGS,
  SHADER_OPT2_LOG_SPIRAL,
  SHADER_OPT2_HYPER_CHECKER,
  SHADER_OPT2_PULSE_LABYRINTH,
  SHADER_OPT2_WARP_SPEED_LINES,
  SHADER_OPT2_ESCHER_CUBES,
  SHADER_OPT2_FINALE_200
];


// ==================== MODULE: js/shaders/generators.glsl.js ====================
/**
 * AETHER-VJ: 32 Complete Production-Grade GLSL Fragment Shaders
 *   - BANK A (0..7)  [GEO]: Orthographic 2D Geometry, Squares, Triangles & Polygons
 *   - BANK B (8..15) [KIN]: Dynamic Line Weights (Thin <-> Giant), L-to-R Sweeps & Kinetic Arrays
 *   - BANK C (16..23)[FLT]: Pure Flat Vector Graphics (Zero Glow / Zero FX, Color & Stroke Morphing)
 *   - BANK D (24..31)[SPC]: Architectural Portals, Horizon Grids, Vector Topography, 3D SDF & Audio Geometry
 */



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

  // Vecteezy-inspired 3D Triplet Frames (Solid + Pill-Dashed + Micro-Dotted) morphing smoothly
  const int NUM_FRAMES = 8;
  float numActive = float(3 + int(uComplexity * 5.0));
  float morphT = uTime * 0.14 + uEntropy * 0.13;
  float baseShape = floor(morphT);
  float blend = smoothstep(0.70, 0.98, fract(morphT));
  float flowRate = 0.16;

  for (int i = 0; i < NUM_FRAMES; i++) {
    float fi = float(i);
    if (fi >= numActive) break;
    float z = fract(fi / numActive + uTime * flowRate);
    float radius = 0.07 * exp(z * 2.95) * (0.82 + uScale * 0.40);

    float baseW = mix(0.0022, 0.018 + uThickness * 0.022, z * z);
    float gap = baseW * 2.6 + 0.012 * z;
    float dirSign = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float rotStep = (1.0 - z) * (0.28 + uChaos * 0.45) * dirSign + sin(uTime * 0.26 + fi * 0.4) * 0.18;
    vec2 sway = vec2(cos(uTime * 0.31), sin(uTime * 0.25)) * (0.14 + uChaos * 0.16) * (1.0 - z);

    vec2 qp = (p - sway) * rot2D(rotStep);
    float dFrame = (uShapeMode > 0)
      ? sdShape(qp, radius, 1)
      : mix(geoFrameSdf0(qp, radius, baseShape + fi), geoFrameSdf0(qp, radius, baseShape + fi + 1.0), blend);

    float angU = atan(qp.y, qp.x) / TAU;
    float tripletMask = renderTripletStroke(dFrame, angU, baseW, gap, 24.0, 72.0);
    float depthFade = smoothstep(0.03, 0.20, z) * smoothstep(1.0, 0.85, z);

    vec3 frameCol = mix(tripletHueColor(z * 0.15), proPalette(0.18 + z * 0.55), 0.35);
    color += frameCol * tripletMask * depthFade * 0.88;
  }

  if (uStyleMode == 0) color = color / (1.0 + color * 0.25);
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
  float gridScale = mix(1.4, 3.6, uScale);
  p *= gridScale;

  const mat2 toIso = mat2(1.0, 0.0, 0.577350269, 1.154700538);
  vec2 isoP = toIso * p;

  vec2 baseId = floor(isoP);
  if (mod(baseId.y, 2.0) < 0.5) {
    isoP.x += sin(uTime * 0.32 + baseId.y) * uChaos * 0.42;
  }

  vec2 f = fract(isoP) - 0.5;
  vec2 id = floor(isoP);
  float cellHash = hash21(id);

  float bevel = 0.065 + 0.035 * sin(uTime * 0.45 + cellHash * TAU);
  float dOuter = min(0.5 - bevel - abs(f.x), 0.5 - bevel - abs(f.y));
  float dDiag = abs(f.x + f.y) * 0.7071;
  float cubeWire = min(abs(dOuter), dDiag);

  // Cubo isometrico con normales 3D analiticas (3 caras: superior, izquierda, derecha) + AO en juntas
  float faceId = (f.x + f.y > 0.0) ? ((f.x > f.y) ? 0.0 : 1.0) : 2.0;
  vec3 n = (faceId < 0.5)
    ? normalize(vec3(0.0, 0.25, 0.96))
    : ((faceId < 1.5) ? normalize(vec3(-0.78, -0.35, 0.52)) : normalize(vec3(0.72, -0.48, 0.50)));

  float pulseWave = 0.5 + 0.5 * sin(dot(id, vec2(0.5, 0.7)) - uTime * 0.50);
  vec3 keyDir = normalize(vec3(-0.45 + 0.25 * sin(uTime * 0.4), 0.72, 0.78));
  float diff = 0.22 + 0.78 * max(dot(n, keyDir), 0.0);
  vec3 halfV = normalize(keyDir + vec3(0.0, 0.0, 1.0));
  float spec = pow(max(dot(n, halfV), 0.0001), 22.0);
  float ao = smoothstep(0.0, 0.075, max(dOuter, 0.0)) * smoothstep(0.0, 0.045, dDiag);

  float glow = computeDynamicWeight(p, id.x + id.y, 0.005, 0.042);
  vec3 colFace = proPalette(fract(cellHash * 0.28 + faceId * 0.14 + pulseWave * 0.12));
  vec3 colEdge = proPalette(fract(pulseWave * 0.32 + 0.48));

  vec3 color = (colFace * diff * mix(0.45, 1.0, ao) + mix(colFace, vec3(1.0), 0.5) * spec * 0.52 * ao)
             * (0.45 + 0.55 * pulseWave) * smoothstep(-0.01, 0.02, dOuter);
  color += renderNeonTube(cubeWire, glow * 0.32, colEdge) * 0.58 * ao;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  if (uStyleMode == 0) color = color / (1.0 + color * 0.25);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_TECH_VECTORS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float density = floor(1.0 + uScale * 3.0);
  vec2 grid = p * density * 0.5;
  vec2 cellId = floor(grid + 0.5 * mod(density, 2.0));
  vec2 f = fract(grid + 0.5 * mod(density, 2.0)) - 0.5;

  float cellHash = hash21(cellId);
  float glow = computeDynamicWeight(p, cellHash * 6.0, 0.005, 0.045);

  // Puntos 3D -> Crucetas HUD -> Reticulas morfeadas
  float modeWave = 0.5 + 0.5 * sin(uTime * 0.28 + dot(cellId, vec2(0.35, 0.25)));
  float dotRadius = mix(0.085, 0.024, modeWave);
  float armLen = mix(0.03, 0.46, smoothstep(0.25, 0.88, modeWave));

  float dDot = sdCircle(f, dotRadius);
  float dCross = min(
    sdBox2D(f, vec2(armLen, glow * 0.42)),
    sdBox2D(f, vec2(glow * 0.42, armLen))
  );
  float dUnion = min(dDot, dCross);

  vec2 absF = abs(f);
  float bracketBox = abs(max(absF.x, absF.y) - 0.40);
  float cornerMask = step(0.22, max(absF.x, absF.y)) * step(min(absF.x, absF.y), 0.18);
  float brackets = flatStroke(bracketBox, glow * 0.50) * (1.0 - cornerMask);

  float targetProg = uTime * 0.18 + cellHash * 3.0;
  float dTarget = sdMorphProg(f, 0.24, targetProg);
  const float eps = 0.005;
  vec2 tGrad = vec2(
    sdMorphProg(f + vec2(eps, 0.0), 0.24, targetProg) - dTarget,
    sdMorphProg(f + vec2(0.0, eps), 0.24, targetProg) - dTarget
  ) / eps;

  vec3 colMain = proPalette(cellHash * 0.35 + 0.15);
  vec3 colAccent = proPalette(0.60 + modeWave * 0.2);

  vec3 color = vec3(0.0);
  if (uComplexity > 0.25) {
    color += shadeBevelShape(dTarget, tGrad, 0.055, colAccent * 0.42, colMain, 0.72) * 0.55;
    color += renderNeonTube(dTarget, glow * 0.35, colAccent) * 0.72;
  }
  color += shadeBevelShape(dDot, f, 0.035, colMain * 0.85, colAccent, 0.85);
  color += renderNeonTube(dUnion, glow * 0.42, colMain) * 0.78;
  color += colMain * brackets * 0.55;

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

  float lanes = floor(1.0 + uComplexity * 3.0); // 1 a 4 carriles amplios
  float laneY = p.y * lanes * 0.5 + 0.5 * lanes;
  float laneId = floor(laneY);
  float localY = fract(laneY) - 0.5;

  float dir = (mod(laneId, 2.0) < 0.5) ? 1.0 : -1.0;
  float laneSpeed = 0.22 + hash11(laneId * 13.7) * 0.18;
  float scanPhase = fract(uTime * laneSpeed + laneId * 0.25);

  float normX = (dir > 0.0) ? vUv.x : (1.0 - vUv.x);
  float trailDist = fract(scanPhase - normX);
  float headDist = abs(normX - scanPhase);

  float headWidth = computeDynamicWeight(p, laneId, 0.004, 0.032);
  float laserHead = renderTripletStroke(headDist, p.y + uTime * 0.45 * dir, headWidth, headWidth * 2.5 + 0.014, 6.0, 18.0);

  float gridCols = floor(3.0 + uScale * 6.0);
  vec2 cellUv = vec2(fract(p.x * gridCols * 0.5) - 0.5, localY);
  float wakeSize = clamp((1.0 - trailDist * 1.45), 0.0, 1.0) * 0.36;

  float dWakeShape = sdShape(cellUv, wakeSize, 1);
  float wakeGeom = renderTripletStroke(dWakeShape, atan(cellUv.y, cellUv.x) / TAU, 0.012, 0.030, 16.0, 48.0) * smoothstep(0.75, 0.0, trailDist);
  float laneBorder = flatFill(abs(localY) - 0.44);

  int lbm = resolveLineBeatMode(false);
  vec3 colHead = (lbm > 0)
    ? beatAltColor(laneId)
    : mix(tripletHueColor(laneId * 0.06), iqPalette(laneId * 0.22 + 0.5), 0.35);
  vec3 colTrail = (lbm > 0)
    ? beatAltColor(laneId + 1.0)
    : mix(tripletHueColor(trailDist * 0.14), iqPalette(trailDist * 0.45 + laneId * 0.18), 0.40);

  if (lbm == 2) {
    vec3 bandCol = beatAltColor(laneId) * 0.52;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(laneId + 1.0), 0.25);
    float scanMask = clamp(laserHead * 0.85 + wakeGeom * 0.72, 0.0, 1.0);
    color = mix(bandCol, sepCol, scanMask) * laneBorder;
  } else {
    color = (colHead * laserHead * 0.85 + colTrail * wakeGeom * 0.72) * laneBorder;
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

  float baseFreq = mix(2.2, 6.2, uScale);
  float modWave = sin(p.x * 1.4 - uTime * 0.55);

  float warpedX = p.x * baseFreq + modWave * (1.2 + uComplexity * 1.8);
  float lineId = floor(warpedX);
  float f = abs(fract(warpedX) - 0.5);

  float compression = 0.5 + 0.5 * cos(p.x * 1.4 - uTime * 0.55);
  float strokeW = computeDynamicWeight(p, lineId, 0.006, 0.075) * (0.28 + 0.85 * compression);
  strokeW = clamp(strokeW, 0.005, 0.085);

  float alongY = p.y * 0.90 - uTime * 0.35 * ((mod(lineId, 2.0) < 0.5) ? 1.0 : -1.0);
  float bar = renderTripletStroke(f - strokeW * 0.45, alongY, strokeW * 0.55, strokeW * 0.75 + 0.035, 4.0, 12.0);
  float verticalMargin = flatFill(abs(p.y) - 0.84);

  int lbm = resolveLineBeatMode(false);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    color = beatAltColor(lineId) * bar * verticalMargin * 1.02;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(lineId) * 0.56;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(lineId + 1.0), 0.25);
    color = mix(bandCol, sepCol, clamp(bar, 0.0, 1.0)) * verticalMargin;
  } else {
    vec3 col = mix(tripletHueColor(compression * 0.16 + lineId * 0.03), iqPalette(compression * 0.45 + lineId * 0.08), 0.35);
    color = col * bar * verticalMargin * 0.90;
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

  float numRows = floor(3.0 + uScale * 7.0);
  float rowCoord = p.y * numRows * 0.5;
  float rowId = floor(rowCoord);
  float localY = fract(rowCoord) - 0.5;

  float harmonicPhase = uTime * 0.36 + rowId * (0.28 + uComplexity * 0.42);
  float sweepX = sin(harmonicPhase) * 0.78;
  float sweepX2 = -sweepX * 0.85;

  float barHalfW = computeDynamicWeight(p, rowId, 0.025, 0.24);
  float prog = uTime * 0.16 + rowId * 0.45;

  vec2 q1 = vec2(p.x - sweepX, localY * 0.42);
  vec2 q2 = vec2(p.x - sweepX2, localY * 0.42);

  // Carril oscuro empotrado + pieza 1 (bisel 3D) + pieza 2 contrarrotante
  const float eps = 0.005;
  float d1 = sdMorphProg(q1, barHalfW, prog);
  float d2 = sdMorphProg(q2, barHalfW * 0.72, prog + 1.5);
  vec2 g1 = vec2(
    sdMorphProg(q1 + vec2(eps, 0.0), barHalfW, prog) - d1,
    sdMorphProg(q1 + vec2(0.0, eps), barHalfW, prog) - d1
  ) / eps;

  float rowMask = flatFill(abs(localY) - 0.39);
  float railSlot = flatStroke(localY, 0.012) * 0.14;

  vec3 col1 = proPalette(rowId * 0.10 + 0.10);
  vec3 col2 = proPalette(rowId * 0.10 + 0.55);

  vec3 color = col1 * railSlot;
  vec3 pad1 = shadeBevelShape(d1, g1, 0.055, col1 * 0.72, col2, 0.78);
  color = mix(color, pad1, flatFill(d1));
  color += renderNeonTube(d1, 0.014, col1) * 0.72;
  color += renderNeonTube(d2, 0.013, col2) * 0.75;
  color *= rowMask;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_SLIDING_MONOLITHS = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float panelsX = floor(1.0 + uScale * 3.0);
  float panelsY = floor(1.0 + uComplexity * 2.0);

  vec2 grid = vec2(p.x * panelsX * 0.5, p.y * panelsY * 0.5);
  vec2 panelId = floor(grid);
  vec2 localUv = fract(grid) - 0.5;

  float h = hash21(panelId);
  float doorSlide = sin(uTime * 0.36 + h * TAU) * 0.24;
  vec2 doorP = localUv - vec2(doorSlide, 0.0);
  float borderW = computeDynamicWeight(p, panelId.x + panelId.y * 3.0, 0.008, 0.05);

  // Compuertas monolito 3D biseladas + reflejo infinito interior sin sombra rota
  const float eps = 0.005;
  float prog = uTime * 0.12 + h * 2.0;
  float dDoor = sdMorphProg(doorP, 0.38, prog);
  vec2 dGrad = vec2(
    sdMorphProg(doorP + vec2(eps, 0.0), 0.38, prog) - dDoor,
    sdMorphProg(doorP + vec2(0.0, eps), 0.38, prog) - dDoor
  ) / eps;
  float dMirror1 = sdMorphProg(doorP * 1.32, 0.38, prog);
  float dMirror2 = sdMorphProg(doorP * 1.75, 0.38, prog);

  float slitPos = cos(uTime * 0.48 + panelId.x) * 0.22;
  float dSlit = abs(doorP.x - slitPos) - 0.008;
  float innerSlit = flatFill(dSlit) * flatFill(dDoor);

  vec3 colFrame = proPalette(h * 0.5 + 0.1);
  vec3 colMirror = proPalette(h * 0.5 + 0.38);
  vec3 colSlit = proPalette(0.65);

  vec3 doorBody = shadeBevelShape(dDoor, dGrad, 0.08, colFrame * 0.35, colMirror, 0.75);
  vec3 color = doorBody;
  color += renderNeonTube(dDoor, borderW * 0.42, colFrame) * 0.80;
  color += renderNeonTube(dMirror1, borderW * 0.28, colMirror) * 0.55;
  color += renderNeonTube(dMirror2, borderW * 0.20, colSlit) * 0.34;
  color += colSlit * innerSlit * 0.65;

  color = proStageFinish(color, vUv);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

const SHADER_CHEVRON_LANES = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);

  float numLanes = floor(1.0 + uComplexity * 2.5); // 1 a 3 carriles limpios
  float laneCoord = p.y * numLanes * 0.5;
  float laneId = floor(laneCoord);
  float localY = fract(laneCoord) - 0.5;

  float dir = (mod(laneId, 2.0) < 0.5) ? 1.0 : -1.0;
  float foldAngle = 0.65 + uChaos * 0.35;
  float chevFreq = floor(2.0 + uScale * 4.0); // 2 a 6 chevrons grandes y claros
  float chevX = (p.x * dir + abs(localY) * foldAngle) * chevFreq * 0.5 - uTime * 0.45;

  float chevId = floor(chevX);
  float f = abs(fract(chevX) - 0.5);

  float w = computeDynamicWeight(p, chevId + laneId * 4.0, 0.006, 0.070);
  float alongC = abs(localY) * 2.5 - uTime * 0.55;
  float chevron = renderTripletStroke(f - w * 0.42, alongC, w * 0.52, w * 0.75 + 0.04, 4.0, 12.0);
  float laneMask = flatFill(abs(localY) - 0.42);

  int lbm = resolveLineBeatMode(false);
  vec3 color = vec3(0.0);
  if (lbm == 1) {
    color = beatAltColor(chevId + laneId) * chevron * laneMask * 1.02;
  } else if (lbm == 2) {
    vec3 bandCol = beatAltColor(chevId + laneId) * 0.56;
    vec3 sepCol = mix(vec3(1.0), beatAltColor(chevId + laneId + 1.0), 0.25);
    color = mix(bandCol, sepCol, clamp(chevron, 0.0, 1.0)) * laneMask;
  } else {
    vec3 col = mix(tripletHueColor(chevId * 0.05 + laneId * 0.08), iqPalette(chevId * 0.14 + laneId * 0.25), 0.35);
    color = col * chevron * laneMask * 0.90;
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
  vec3 color = vec3(0.0);

  float scanX1 = sin(uTime * 0.38) * 1.15;
  float scanY1 = cos(uTime * 0.31) * 0.78;

  float w = computeDynamicWeight(p, 1.0, 0.004, 0.022);

  float beamX1 = renderTripletStroke(p.x - scanX1, p.y - uTime * 0.40, w, w * 2.6 + 0.015, 5.0, 15.0);
  float beamY1 = renderTripletStroke(p.y - scanY1, p.x + uTime * 0.40, w, w * 2.6 + 0.015, 5.0, 15.0);

  float gridScale = floor(2.0 + uScale * 3.0);
  vec2 grid = p * gridScale * 0.5;
  vec2 cellId = floor(grid);
  vec2 cellUv = fract(grid) - 0.5;
  float cellHash = hash21(cellId);

  int polyType = 1 + int(mod(abs(cellId.x + cellId.y), 3.0));
  float dPoly = sdShape(cellUv, 0.28, polyType);
  float polyStroke = renderTripletStroke(dPoly, atan(cellUv.y, cellUv.x) / TAU, w * 0.85, w * 2.0 + 0.025, 16.0, 48.0);

  float prox = exp(-min(abs(p.x - scanX1), abs(p.y - scanY1)) * 2.8);
  float baseVis = 0.18 + 0.82 * prox;

  int lbm = resolveLineBeatMode(false);
  vec3 colGrid = (lbm > 0)
    ? beatAltColor(cellId.x + cellId.y)
    : mix(tripletHueColor(prox * 0.14), iqPalette(cellHash * 0.4 + prox * 0.25), 0.35);
  vec3 colLaser = (lbm > 0) ? beatAltColor(cellId.x + cellId.y + 1.0) : tripletHueColor(0.22);

  if (lbm == 2) {
    vec3 bandCol = beatAltColor(cellId.x + cellId.y) * 0.50;
    vec3 sepCol = mix(vec3(1.0), colLaser, 0.28);
    color = mix(bandCol, sepCol, clamp(polyStroke * baseVis * 0.8 + (beamX1 + beamY1) * 0.7, 0.0, 1.0));
  } else {
    color = colGrid * polyStroke * baseVis * 0.82
          + colLaser * (beamX1 + beamY1) * 0.72;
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

  float rows = floor(4.0 + uScale * 5.0); // 4 a 9 carriles limpios sin huecos vacíos
  float rowH = 1.72 / rows;
  float gy = p.y / rowH + rows * 0.5;
  float rowId = floor(gy);
  float ly = (fract(gy) - 0.5) * rowH;
  float inStage = step(0.0, rowId) * step(rowId, rows - 0.5);

  float cellW = rowH * mix(1.95, 1.35, uComplexity);
  float rowDir = (mod(abs(rowId), 2.0) < 0.5) ? 1.0 : -1.0;
  float laneSpeed = (0.36 + hash21(vec2(rowId, 3.7)) * 0.30) * rowH;
  float gx = (p.x - uTime * laneSpeed * rowDir) / cellW;
  float cellId = floor(gx);
  float lx = (fract(gx) - 0.5) * cellW;

  float cellHash = hash21(vec2(cellId, rowId));
  float phase = uTime * 0.55 + cellHash * TAU + rowId * 0.85;
  float morph = 0.5 + 0.5 * sin(phase);

  float rad = rowH * mix(0.14, 0.25, clamp(uThickness * 0.78 + 0.22 * uBeatPulse, 0.05, 1.0));
  float maxHalfLen = max(0.01, cellW * 0.30 - rad);
  float isOrbCell = step(0.5, mod(abs(cellId + rowId), 2.0));
  float halfLen = mix(mix(rad * 0.25, maxHalfLen, morph), 0.0, isOrbCell);

  float swayX = sin(uTime * 0.72 + cellHash * TAU) * (cellW * 0.04) * (0.2 + 0.8 * uChaos);
  vec2 qp = vec2(lx - swayX, ly);

  // SDF isotrópico exacto (cápsula perfectamente redonda en los extremos o esfera pura)
  float dCap = sdSegment(qp, vec2(-halfLen, 0.0), vec2(halfLen, 0.0)) - rad;
  float cellFade = smoothstep(rowH * 0.48, rowH * 0.28, abs(ly))
                 * smoothstep(cellW * 0.48, cellW * 0.30, abs(lx))
                 * inStage;
  float fillMask = flatFill(dCap) * cellFade;

  // Acabado satinado luminoso (gradiente suave + brillo superior limpio, cero sombras negras)
  float horizT = clamp((qp.x / max(halfLen + rad, 0.01)) * 0.5 + 0.5, 0.0, 1.0);
  vec3 colA = proPalette(fract(rowId * 0.16 + cellHash * 0.22));
  vec3 colB = proPalette(fract(rowId * 0.16 + cellHash * 0.22 + 0.36));
  vec3 pillGrad = mix(colA, colB, horizT);

  float topCurve = clamp((qp.y / max(rad, 0.005)) * 0.5 + 0.5, 0.0, 1.0);
  float satinSheen = mix(0.76, 1.06, smoothstep(0.08, 0.92, topCurve));
  float specLine = smoothstep(0.58, 0.94, topCurve) * smoothstep(-rad * 0.08, -rad * 0.42, dCap) * 0.26;

  vec3 solidCol = pillGrad * satinSheen + mix(colB, vec3(1.0), 0.52) * specLine;
  float borderW = mix(0.003, 0.010, uThickness);
  float strokeMask = flatStroke(dCap, borderW) * cellFade;

  vec3 color = vec3(0.0);
  if (uStyleMode == 1 || uStyleMode == 2) {
    color = mix(pillGrad * strokeMask * 0.95, solidCol * fillMask, (uStyleMode == 1) ? 0.85 : 0.0);
    color += colB * strokeMask * 0.45;
  } else {
    float aura = exp(-max(dCap, 0.0) / max(rowH * 0.16, 0.015)) * 0.24 * cellFade;
    float isOutlineOnly = mod(abs(cellId * 2.0 + rowId), 3.0) < 0.5 ? 1.0 : 0.0;
    vec3 fillPart = solidCol * fillMask * mix(0.92, 0.32, isOutlineOnly);
    color = fillPart + pillGrad * aura + renderNeonTube(dCap, borderW * 0.68, mix(colB, colA, isOrbCell)) * 0.72 * cellFade;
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

  float zoom = mix(0.7, 2.5, uScale);
  p *= zoom;

  // Desplazamiento de elevación 3D suave sobre el horizonte
  float waveElev = sin(p.x * 2.2 + uTime * 0.65) * (0.04 + uComplexity * 0.14);
  float horizonDist = abs(p.y - waveElev) + 0.04;
  float fovZ = 1.15 / horizonDist;
  vec2 gridUv = vec2(p.x * fovZ * 0.65, fovZ + uTime * 1.2);

  float density = mix(1.2, 3.8, uScale);
  vec2 cell = fract(gridUv * density) - 0.5;
  vec2 cellId = floor(gridUv * density);

  float glowWidth = computeDynamicWeight(p, cellId.x, 0.006, 0.09);
  float lineX = renderStrokeOrStyle(cell.x, glowWidth);
  float lineY = renderStrokeOrStyle(cell.y, glowWidth);

  float depthFade = exp(-horizonDist * 0.30) * smoothstep(0.03, 0.22, horizonDist);
  float gridEnergy = max(lineX, lineY) * depthFade;

  float horizonLaser = renderStrokeOrStyle(p.y - waveElev, glowWidth * 0.45);

  vec3 colGrid = iqPalette(cellId.y * 0.05);
  vec3 colHorizon = iqPalette(0.60);

  vec3 color = colGrid * gridEnergy * 0.75 + colHorizon * horizonLaser * 0.80;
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

  int numArcs = 3 + int(uScale * 4.0); // 3 a 7 anillos de arco bien separados
  for (int i = 0; i < 7; i++) {
    if (i >= numArcs) break;
    float fi = float(i);
    float ringR = 0.18 + fi * (0.68 / float(numArcs));

    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float speed = (0.28 + fi * 0.06) * dir;
    float segCount = 1.0 + floor(mod(fi + uComplexity * 3.0, 3.0)); // 1, 2 o 3 arcos por anillo
    float anglePhase = fract((a + uTime * speed) / TAU * segCount);

    // Longitud del arco respira suavemente
    float arcLen = 0.35 + 0.35 * (0.5 + 0.5 * sin(uTime * 0.45 + fi * 1.1));
    float angularMask = smoothstep(arcLen + 0.02, arcLen - 0.02, anglePhase) * smoothstep(0.0, 0.02, anglePhase);

    float w = computeDynamicWeight(p, fi, 0.005, 0.048);
    float ringStroke = renderStrokeOrStyle(r - ringR, w) * angularMask;
    float haloArc = exp(-abs(r - ringR) * 18.0) * 0.24 * angularMask;

    vec3 col = proPalette(fi * 0.18 + arcLen * 0.25);
    color = max(color, col * (ringStroke + haloArc));
  }
  color += proPalette(0.85) * exp(-r * 3.8) * (0.22 + 0.14 * uBeatPulse);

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

  float cols = floor(3.0 + uScale * 6.0);
  vec2 grid = p * cols * 0.5;
  vec2 cellId = floor(grid + 0.5);
  vec2 f = fract(grid + 0.5) - 0.5;

  float wave = 0.5 + 0.5 * sin(length(cellId) * (0.55 + uComplexity * 0.4) - uTime * 0.72);
  float morphState = 0.5 + 0.5 * sin(uTime * 0.28 + dot(cellId, vec2(0.25, 0.35)));
  float rad = mix(0.05, 0.30, clamp(uThickness * (0.25 + 0.90 * wave) + uAudioFFT.x * 0.18, 0.02, 0.36));

  // Esferas/capsulas 3D brillantes conectadas (sin sombra rota)
  float prog = uTime * 0.18 + length(cellId) * 0.3;
  float dDot = sdMorphProg(f, rad, prog);
  float lineReach = mix(0.04, 0.50, smoothstep(0.35, 0.90, morphState));
  float dBar = sdRoundedBox(f, vec2(lineReach, rad * 0.34), rad * 0.32);
  float dShape = min(dDot, dBar);

  const float eps = 0.005;
  float dx = min(sdMorphProg(f + vec2(eps, 0.0), rad, prog), sdRoundedBox(f + vec2(eps, 0.0), vec2(lineReach, rad * 0.34), rad * 0.32)) - dShape;
  float dy = min(sdMorphProg(f + vec2(0.0, eps), rad, prog), sdRoundedBox(f + vec2(0.0, eps), vec2(lineReach, rad * 0.34), rad * 0.32)) - dShape;

  float isRing = mod(abs(cellId.x + cellId.y), 2.0);
  vec3 col = proPalette(fract(wave * 0.45 + length(cellId) * 0.06));
  vec3 rimCol = proPalette(fract(wave * 0.45 + 0.52));

  vec3 nodeLit = shadeBevelShape(dShape, vec2(dx, dy) / eps, max(rad * 0.55, 0.03), col * mix(0.90, 0.45, isRing), rimCol, 0.88);
  vec3 color = nodeLit + renderNeonTube(dShape, 0.014, mix(col, rimCol, isRing)) * 0.72;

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
 * 47. MOT-47: ABANICO LÁSER DE TECHO Y SUELO (Top/Bottom Laser Fan)
 * Haces de líneas rectas que nacen desde arriba y abajo abriéndose suavemente en abanico.
 */
const SHADER_MOT_LASER_FAN = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  vec3 color = vec3(0.0);

  vec2 originTop = vec2(sin(uTime * 0.35) * 0.35, 1.15);
  vec2 relTop = p - originTop;
  float aTop = atan(relTop.x, -relTop.y);

  float rays = floor(4.0 + uScale * 10.0);
  float rayCoord = aTop * rays / PI;
  float rayId = floor(rayCoord + 0.5);
  float rayDist = abs(fract(rayCoord + 0.5) - 0.5) * length(relTop) * (PI / rays);

  float w = computeDynamicWeight(p, rayId, 0.003, 0.032);
  float fanSpread = 0.45 + 0.35 * (0.5 + 0.5 * sin(uTime * 0.45));
  float inFan = smoothstep(fanSpread + 0.05, fanSpread, abs(aTop));
  float topBeams = renderStrokeOrStyle(rayDist, w) * inFan;

  vec3 colTop = iqPalette(rayId * 0.10);
  color += colTop * topBeams * 0.85;

  if (uComplexity > 0.30) {
    vec2 originBot = vec2(-sin(uTime * 0.35) * 0.35, -1.15);
    vec2 relBot = p - originBot;
    float aBot = atan(relBot.x, relBot.y);
    float botDist = abs(fract(aBot * rays / PI + 0.5) - 0.5) * length(relBot) * (PI / rays);
    float botBeams = renderStrokeOrStyle(botDist, w * 0.85) * smoothstep(fanSpread + 0.05, fanSpread, abs(aBot));
    color += iqPalette(0.55) * botBeams * 0.70;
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
float cityHeight(vec2 cell, float t) {
  float r = hash21(cell);
  float w1 = sin(cell.x * 0.42 + t * 0.85) * cos(cell.y * 0.38 - t * 0.72);
  float w2 = sin((cell.x + cell.y) * 0.28 - t * 1.10);
  float baseH = mix(0.28, 1.45, r);
  float dyn = (0.5 + 0.5 * (w1 * 0.65 + w2 * 0.35)) * (0.45 + 0.55 * uComplexity);
  return clamp(baseH * (0.55 + 0.65 * dyn) + uBeatPulse * 0.16 * r, 0.15, 1.85);
}

float cityColSdf49(vec2 f, float rnd, int shapeType) {
  if (shapeType == 1) return length(f) - 0.37; // Cilindro
  if (shapeType == 2) return sdHexagon(f, 0.38); // Columna hexagonal
  if (shapeType == 3) return sdDiamond(f, 0.36); // Prisma rombo / octaedro
  float halfW = mix(0.32, 0.42, fract(rnd * 7.3));
  return sdRoundedBox(f, vec2(halfW), 0.05); // Cubo biselado
}

bool insideCityColumn(vec3 pos, float t, out vec2 outCell, out float outH, out float outRnd, out int outShape) {
  outCell = floor(pos.xy);
  outH = cityHeight(outCell, t);
  outRnd = hash21(outCell + vec2(3.1, 7.7));
  outShape = int(mod(floor(outRnd * 4.0) + floor(t * 0.06 + (outCell.x + outCell.y) * 0.5), 4.0));
  if (pos.z > outH) return false;
  vec2 f = fract(pos.xy) - 0.5;
  return cityColSdf49(f, outRnd, outShape) <= 0.0;
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.68;
  float gridScale = mix(2.8, 5.2, uScale);

  // Proyeccion isometrica ortografica sobre una cuadricula 2D extruida
  vec2 isoBase = vec2(p.x * 0.7071 + p.y * 1.25, -p.x * 0.7071 + p.y * 1.25) * gridScale;
  isoBase += vec2(t * 0.28, -t * 0.16);

  vec3 rd = normalize(vec3(0.54, 0.54, -0.78));
  vec3 ro = vec3(isoBase, 0.0) - rd * 3.1;

  bool hit = false;
  float hitT = 0.0;
  vec2 hitCell = vec2(0.0);
  float hitH = 0.0;
  float hitRnd = 0.0;
  int hitShape = 0;

  float prevT = 0.0;
  for (int i = 0; i < 34; i++) {
    float marchT = 0.15 + float(i) * 0.125;
    vec3 pos = ro + rd * marchT;
    if (pos.z <= 0.0) {
      break;
    }
    vec2 c;
    float h, rnd;
    int shp;
    if (insideCityColumn(pos, t, c, h, rnd, shp)) {
      hit = true;
      hitT = marchT;
      hitCell = c;
      hitH = h;
      hitRnd = rnd;
      hitShape = shp;
      break;
    }
    prevT = marchT;
  }

  vec3 color;
  if (hit) {
    // Refinado binario para bordes nitidos sin ruido de pasos
    float lo = prevT;
    float hi = hitT;
    for (int j = 0; j < 4; j++) {
      float mid = 0.5 * (lo + hi);
      vec2 c;
      float h, rnd;
      int shp;
      if (insideCityColumn(ro + rd * mid, t, c, h, rnd, shp)) {
        hi = mid;
        hitCell = c;
        hitH = h;
        hitRnd = rnd;
        hitShape = shp;
      } else {
        lo = mid;
      }
    }

    vec3 hp = ro + rd * hi;
    vec2 cf = fract(hp.xy) - 0.5;
    float topDist = abs(hp.z - hitH);
    vec3 baseCol = proPalette(hitRnd * 1.15 + hitH * 0.22 + float(hitShape) * 0.14);
    float edgeHighlight = 0.0;
    float shade = 0.72;

    if (topDist < 0.055) {
      // Cara superior brillante + bisel luminoso
      shade = 1.15;
      float edgeMetric = abs(cityColSdf49(cf, hitRnd, hitShape));
      edgeHighlight = smoothstep(0.07, 0.0, edgeMetric) * 0.35;
    } else if (hitShape == 0) {
      // Caras laterales izquierda vs derecha del cubo isometrico
      bool xFace = abs(cf.x) > abs(cf.y);
      shade = xFace ? 0.84 : 0.48;
      edgeHighlight = smoothstep(0.08, 0.0, abs(abs(cf.x) - abs(cf.y))) * 0.16;
    } else {
      // Gradiente normal 2D analítico para cilindros, hexágonos y rombos
      vec2 e = vec2(0.015, 0.0);
      vec2 grad2D = normalize(vec2(
        cityColSdf49(cf + e.xy, hitRnd, hitShape) - cityColSdf49(cf - e.xy, hitRnd, hitShape),
        cityColSdf49(cf + e.yx, hitRnd, hitShape) - cityColSdf49(cf - e.yx, hitRnd, hitShape)
      ) + vec2(0.0001));
      float sideLight = clamp(dot(grad2D, normalize(vec2(-0.75, -0.35))), -1.0, 1.0);
      shade = 0.62 + 0.42 * sideLight;
    }

    float heightAO = smoothstep(0.0, 0.6, hp.z) * 0.30 + 0.70;
    color = baseCol * shade * heightAO + vec3(edgeHighlight);
  } else {
    // Suelo arquitectonico de la ciudad (color intenso de escena)
    float planeT = -ro.z / rd.z;
    vec3 gp = ro + rd * max(planeT, 0.0);
    vec2 gCell = floor(gp.xy);
    vec2 gf = abs(fract(gp.xy) - 0.5);
    float seam = smoothstep(0.45, 0.50, max(gf.x, gf.y));
    vec3 floorCol = proPalette(hash21(gCell) * 0.5 + 0.2) * 0.42;
    color = mix(floorCol, floorCol * 0.55, seam);
  }

  color = proGrade(color);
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
  float t = uTime * 0.71;

  float r = length(p);
  float a = atan(p.y, p.x);

  // Fondo metalico oscuro con reflejo anisótropo suave
  float envSpec = 0.5 + 0.5 * cos(a * 4.0 + t * 0.5);
  vec3 color = mix(vec3(0.03, 0.04, 0.06), proPalette(0.10) * 0.18, envSpec * 0.65);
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

    // Cuerpo metalico cromado ancho + filo laser nitido
    float bodyBand = flatStroke(dPoly, frameThick);
    float rimLaser = flatStroke(abs(dPoly) - frameThick * 0.88, 0.0085);

    if (bodyBand > 0.001 || rimLaser > 0.001) {
      float qAng = atan(q.y, q.x);
      float chromeSheen = 0.35 + 0.65 * pow(0.5 + 0.5 * cos(qAng * 2.0 + z * 6.0 - t * 0.9), 2.5);
      float bevel = smoothstep(frameThick, 0.0, abs(dPoly));
      vec3 chromeCol = mix(vec3(0.14, 0.16, 0.20), vec3(0.92, 0.95, 1.0), chromeSheen * bevel);
      vec3 laserCol = proPalette(0.08 + fi * 0.06) * (1.25 + uBeatPulse * 0.30);

      float depthFade = smoothstep(0.02, 0.26, z) * smoothstep(1.0, 0.82, z);
      vec3 ringCol = chromeCol * (0.45 + 0.55 * depthFade);
      color = mix(color, ringCol, bodyBand * depthFade);
      color += laserCol * rimLaser * depthFade;
    }
  }

  // Destello sutil en el nucleo del tunel
  color += proPalette(0.25) * exp(-r * 6.5) * 0.45;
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
void evalCrystalVoronoi(vec2 uv, float t, out float outEdge, out float outCellId, out vec2 outGrad) {
  vec2 iSt = floor(uv);
  vec2 fSt = fract(uv);
  float minD1 = 8.0;
  float minD2 = 8.0;
  vec2 bestOffset = vec2(0.0);
  vec2 bestSeed = vec2(0.0);

  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 nb = vec2(float(x), float(y));
      vec2 pt = hash22(iSt + nb);
      pt = 0.5 + 0.42 * sin(t * 0.75 + TAU * pt);
      vec2 diff = nb + pt - fSt;
      float d = dot(diff, diff);
      if (d < minD1) {
        minD2 = minD1;
        minD1 = d;
        bestOffset = diff;
        bestSeed = pt;
      } else if (d < minD2) {
        minD2 = d;
      }
    }
  }
  outEdge = sqrt(minD2) - sqrt(minD1);
  outCellId = hash21(bestSeed * 19.3);
  outGrad = normalize(bestOffset + vec2(0.0001));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.61;

  float r = length(p);
  float ang = atan(p.y, p.x);

  // Coordenadas comprimidas radialmente para generar astillas/cristales que nacen del centro
  float scaleN = mix(2.2, 4.4, uScale);
  vec2 radialShardUv = vec2(ang * 2.546479, log(max(r, 0.04)) * scaleN - t * 0.65);

  float edge1, id1, edge2, id2;
  vec2 grad1, grad2;
  evalCrystalVoronoi(radialShardUv, t, edge1, id1, grad1);
  evalCrystalVoronoi(p * (scaleN * 0.75) + vec2(t * 0.12, -t * 0.08), t * 0.7, edge2, id2, grad2);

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

  float ridge = smoothstep(0.08, 0.008, min(edge1, edge2 * 1.2));
  vec3 color = crystal * (0.45 + 0.75 * diff);
  color += mix(colB, vec3(1.0), 0.65) * spec1 * 0.70;
  color += colA * spec2 * 0.40;
  color += mix(crystal, vec3(1.0), 0.72) * ridge * 0.65;

  // Vineteado minimo para profundizar el centro sin perder cobertura de color
  color *= mix(0.62, 1.08, smoothstep(0.05, 0.95, r));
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
  float yaw = sin(t * 0.42) * 0.48 + uRotation * 0.4;
  float pitch = 0.08 * cos(t * 0.35);
  p.xz *= rot2D(yaw);
  p.yz *= rot2D(pitch);

  // Cráneo + mandíbula estilizada (geométrica cromada)
  vec3 qHead = p - vec3(0.0, 0.24, 0.0);
  float skull = length(qHead * vec3(1.12, 0.90, 1.0)) - 0.42;
  float jaw = length((qHead - vec3(0.0, -0.20, -0.06)) * vec3(1.38, 1.10, 1.15)) - 0.30;
  float head = sminH(skull, jaw, 0.14);

  // Cuello y hombros arquitectónicos
  float neck = max(length(p.xz - vec2(0.0, 0.04)) - 0.15, abs(p.y + 0.24) - 0.28);
  vec3 qSh = (p - vec3(0.0, -0.56, 0.02)) * vec3(0.55, 1.45, 1.15);
  float shoulders = length(qSh) - 0.42;
  float bust = sminH(head, sminH(neck, shoulders, 0.08), 0.10);

  // Visor cibernético neón incrustado
  vec3 qVisor = qHead - vec3(0.0, -0.02, -0.34);
  float visor = length(max(abs(qVisor) - vec3(0.24, 0.048, 0.10), 0.0)) - 0.02;

  // Aureola holográfica giratoria detrás de la cabeza
  vec3 qHalo = p - vec3(0.0, 0.34, 0.18);
  qHalo.xy *= rot2D(t * 0.3);
  float halo = length(vec2(length(qHalo.xy) - 0.64, qHalo.z)) - mix(0.014, 0.036, uThickness);

  float d = min(bust, min(visor, halo));
  float mat = (d == visor || d == halo) ? 1.0 : 0.0;
  return vec2(d, mat);
}

vec3 calcBustNormal(vec3 p, float t) {
  vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    mapCyberBust(p + e.xyy, t).x - mapCyberBust(p - e.xyy, t).x,
    mapCyberBust(p + e.yxy, t).x - mapCyberBust(p - e.yxy, t).x,
    mapCyberBust(p + e.yyx, t).x - mapCyberBust(p - e.yyx, t).x
  ));
}

void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.61;

  float camZ = -2.25 + uScale * 0.55;
  vec3 ro = vec3(0.0, 0.0, camZ);
  vec3 rd = normalize(vec3(p, 1.55));

  vec3 cChrome = mix(proPalette(0.45), vec3(0.92, 0.95, 1.0), 0.45);
  vec3 cNeon = proPalette(0.84);
  vec3 cVoid = proPalette(0.08);

  // Fondo monolito con haz de luz vertical tipo Afterlife
  float shaft = exp(-abs(p.x) * 3.2) * (0.20 + 0.14 * uBeatPulse);
  float gridLine = exp(-abs(fract(p.y * 8.0 + t * 0.25) - 0.5) * 28.0) * 0.08;
  vec3 color = cVoid * 0.10 + cNeon * (shaft + gridLine * shaft * 2.5);

  float dist = 0.0;
  float minD = 100.0;
  vec2 res = vec2(100.0);
  for (int i = 0; i < 42; i++) {
    vec3 pos = ro + rd * dist;
    res = mapCyberBust(pos, t);
    minD = min(minD, res.x);
    if (res.x < 0.003 || dist > 5.0) break;
    dist += max(res.x * 0.82, 0.015);
  }

  // Aura holográfica alrededor de la silueta
  color += cNeon * exp(-minD * 18.0) * 0.35;

  if (res.x < 0.015) {
    vec3 hitP = ro + rd * dist;
    vec3 n = calcBustNormal(hitP, t);
    vec3 lightDir = normalize(vec3(0.55, 0.75, -0.65));
    float diff = max(dot(n, lightDir), 0.0);
    float fresnel = pow(max(1.0 - abs(dot(n, -rd)), 0.0001), 2.5);
    float scanBands = 0.65 + 0.35 * sin(hitP.y * 36.0 - t * 3.0);

    if (res.y > 0.5) {
      color = mix(cNeon, vec3(1.0), 0.45) * (0.85 + uBeatPulse * 0.35);
    } else {
      vec3 surf = cChrome * (0.18 + 0.75 * diff) * mix(1.0, scanBands, 0.35 + 0.45 * uComplexity);
      surf += cNeon * fresnel * (0.75 + uBeatPulse * 0.30);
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
  float t = uTime * 0.57;

  vec3 cPrimary = proPalette(0.18);
  vec3 cAccent = mix(proPalette(0.65), vec3(0.95, 0.98, 1.0), 0.45);
  vec3 cDeep = proPalette(0.90);

  // Niebla iluminada realista de recinto
  float smoke = proFbm(vec2(p.x * 1.8 - t * 0.14, p.y * 2.2 + t * 0.10));
  float haze = smoothstep(0.15, 0.90, smoke);
  vec3 color = cDeep * 0.08 * (0.5 + haze);

  int origins = 2 + int(uComplexity * 2.5);
  float raysPerFan = floor(4.0 + uScale * 6.0);
  float beamW = mix(0.004, 0.022, uThickness);

  for (int i = 0; i < 4; i++) {
    if (i >= origins) break;
    float fi = float(i);
    float xOrg = mix(-0.95, 0.95, (fi + 0.5) / float(origins));
    vec2 org = vec2(xOrg, 0.92 + 0.05 * sin(t + fi));
    vec2 rel = p - org;
    float rDist = length(rel);
    float ang = atan(rel.x, -rel.y) + sin(t * (0.55 + fi * 0.18) + fi * 1.4) * (0.42 + uChaos * 0.35);

    float sector = ang * raysPerFan / PI;
    float rayId = floor(sector + 0.5);
    float rayDist = abs(fract(sector + 0.5) - 0.5) * rDist * (PI / raysPerFan);

    float inFan = smoothstep(0.75, 0.45, abs(ang));
    float core = exp(-rayDist / beamW);
    float volHaze = exp(-rayDist / (beamW * 6.0)) * (0.28 + 0.72 * haze);

    vec3 beamCol = mix(cPrimary, cAccent, fract(fi * 0.37 + rayId * 0.11));
    color += beamCol * (core * 0.65 + volHaze * 0.48) * inFan * exp(-rDist * 0.35);
    // Foco emisor superior
    color += cAccent * exp(-rDist * 18.0) * 0.65;
  }

  // Horizonte inferior con reflejo láser
  color += cPrimary * exp(-abs(p.y + 0.72) * 18.0) * (0.30 + 0.25 * haze + 0.15 * uBeatPulse);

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
    float streakMask = smoothstep(0.0, 0.18, streakCell) * smoothstep(0.92, 0.28, streakCell);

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
  float t = uTime * 0.95;

  vec3 cGlow = mix(proPalette(0.28), vec3(0.22, 0.55, 1.0), 0.35);
  vec3 cCore = mix(proPalette(0.82), vec3(0.96, 0.98, 1.0), 0.72);
  vec3 color = vec3(0.0);

  float depthBase = fract(t * 0.65);
  float ribbonW = mix(0.010, 0.036, uThickness);
  float twistAmt = 0.14 + uComplexity * 0.24 + uRotation * 0.22;

  for (int i = 0; i < 20; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.38;
    float persp = 1.65 / max(z, 0.15);
    float depthFade = exp(-z * 0.22);

    vec2 axisShift = vec2(0.10 + 0.10 * sin(z * 0.35 - t * 0.4), 0.06 * cos(z * 0.3 - t * 0.35)) * (0.35 + uChaos * 0.65) * z * 0.22;
    vec2 qp = (p - axisShift) * rot2D(z * twistAmt - t * 0.42);
    float dStar = sdStar5Opt80(qp, 0.46 * persp * (1.06 - 0.14 * uScale), 0.46);

    float crisp = exp(-abs(dStar) / max(ribbonW * persp * 0.32, 0.0032));
    float bloom = exp(-abs(dStar) * mix(16.0, 7.0, uThickness));

    color += (cCore * crisp * 0.92 + cGlow * bloom * 0.52) * depthFade * (0.85 + 0.22 * uBeatPulse);
  }

  color += cGlow * exp(-length(p - vec2(0.04, 0.0)) * 5.2) * 0.45;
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
  float t = uTime * 0.90;

  float ang = atan(p.y, p.x);
  float numRays = 16.0 + floor(uComplexity * 12.0);
  float rays = smoothstep(-0.06, 0.06, sin(ang * numRays + t * 0.9 * (uRotation > 0.5 ? -1.0 : 1.0)));

  vec3 cSunA = proPalette(0.24);
  vec3 cSunB = proPalette(0.68) * 0.24;
  vec3 color = mix(cSunB, cSunA, rays);

  // Máscara cuadrada central negra con marcos en zoom infinito
  float boxBoundary = 0.52 - 0.10 * uScale;
  float dMask = max(abs(p.x), abs(p.y)) - boxBoundary;
  float insideMask = flatFill(dMask);
  color = mix(color, vec3(0.0), insideMask);

  // Anillos cuadrados concéntricos avanzando dentro de la ventana
  float depthBase = fract(t * 0.75);
  float lineW = mix(0.010, 0.038, uThickness);
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    float z = (fi + (1.0 - depthBase)) * 0.45;
    float persp = 0.55 / max(z, 0.18);
    float dSq = sdSquare(p, persp);
    float stroke = flatStroke(dSq, lineW * persp * 0.45) * insideMask;
    vec3 sqCol = mix(cSunA, proPalette(0.86), fract(fi * 0.2));
    color = mix(color, sqCol * (0.9 + 0.25 * uBeatPulse), stroke * exp(-z * 0.24));
  }

  float rim = flatStroke(dMask, 0.012);
  color += mix(cSunA, vec3(1.0), 0.35) * rim;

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
  vec2 q = p - curveShift * smoothstep(0.95, 0.10, length(p));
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
  vec3 color = vec3(0.0);

  // 3 capas de discos bokeh desplazándose en túnel cilíndrico alrededor de vacío central
  for (int layer = 0; layer < 3; layer++) {
    float fl = float(layer);
    float scaleG = (5.5 - fl * 1.35) * (0.85 + 0.30 * uScale);
    vec2 radialMove = p * (1.0 - fract(t * (0.18 + fl * 0.07)) * 0.45) * scaleG;
    vec2 g = radialMove + vec2(fl * 4.7, -t * (0.35 + fl * 0.20));
    vec2 cid = floor(g);
    vec2 cf = fract(g) - 0.5;

    float hSeed = hash21(cid + fl * 19.3);
    vec2 off = (vec2(hash21(cid * 1.7 + fl), hash21(cid * 2.3 - fl)) - 0.5) * 0.52;
    float d = length(cf - off);

    float edgeDist = smoothstep(0.14, 0.85, r);
    float discRad = mix(0.12, 0.34, fract(hSeed * 3.7)) * (0.65 + 0.65 * edgeDist) * (0.75 + 0.45 * uThickness);
    float softEdge = mix(0.03, 0.16, edgeDist);
    float disc = (1.0 - smoothstep(discRad - softEdge, discRad + softEdge, d)) * step(0.46 - 0.14 * uComplexity, hSeed);

    vec3 pCol = mix(proPalette(fract(hSeed * 1.9 + fl * 0.24)), vec3(1.0), 0.25);
    color += pCol * disc * (0.42 + 0.28 * fl) * edgeDist * (0.88 + 0.20 * uBeatPulse);
  }

  // Centro circular sereno oscuro con micropartículas lejanas
  float stars = step(0.975, hash21(floor(p * 65.0 + t * 2.0))) * smoothstep(0.35, 0.05, r) * 0.38;
  color += proPalette(0.84) * stars;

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
  float t = uTime * 0.32;
  float zoom = mix(0.85, 1.55, uScale);
  vec2 q = p * zoom;

  // Fondo plano gris carbón mate con sutil foco cenital de estudio
  float vign = exp(-dot(q, q) * 0.65);
  vec3 col = vec3(0.042, 0.046, 0.054) * (0.65 + 0.45 * vign);

  // Fondo oscuro estudio mate + sombras de los 7 anillos proyectadas SOLO sobre el fondo
  const int RINGS = 7;
  float r = length(q);
  vec2 sp = q - vec2(0.026, -0.036);
  float sR = length(sp);

  for (int s = 0; s < RINGS; s++) {
    float fs = float(s);
    float sRad = 0.14 + fs * 0.118;
    float sHalf = mix(0.028, 0.048, uThickness) * (1.0 + 0.12 * sin(t + fs));
    float sDir = (mod(fs, 2.0) < 0.5) ? 1.0 : -1.0;
    float sRot = t * (0.55 + fs * 0.14) * sDir + fs * 0.85;
    float sSeg = (mod(fs, 2.0) < 0.5) ? 2.0 : 3.0;
    float sSpan = 0.34 - uComplexity * 0.06;
    float sAng = fract((atan(sp.y, sp.x) + sRot) * sSeg / TAU);
    float sArc = smoothstep(0.055, 0.0, abs(sAng - 0.5) - sSpan);
    float sSh = smoothstep(0.035, -0.01, abs(sR - sRad) - sHalf) * sArc * 0.58;
    col *= (1.0 - sSh);
  }

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float radius = 0.14 + fi * 0.118;
    float halfThick = mix(0.026, 0.048, uThickness) * (1.0 + 0.12 * sin(t + fi));

    float dir = (mod(fi, 2.0) < 0.5) ? 1.0 : -1.0;
    float rotA = t * (0.55 + fi * 0.14) * dir + fi * 0.85;
    float segCount = (mod(fi, 2.0) < 0.5) ? 2.0 : 3.0;
    float arcSpan = 0.34 - uComplexity * 0.06;

    float ang = fract((atan(q.y, q.x) + rotA) * segCount / TAU);
    float dRad = abs(r - radius) - halfThick;
    float radMask = flatFill(dRad);
    float angMask = smoothstep(0.015, 0.0, abs(ang - 0.5) - arcSpan);
    float segMask = radMask * angMask;

    // Perfil toroidal 3D real: normal radial + z de tubo redondo + especular de estudio
    float tubeSigned = clamp((r - radius) / max(halfThick, 0.005), -1.0, 1.0);
    float tubeZ = sqrt(max(1.0 - tubeSigned * tubeSigned, 0.0001));
    vec2 rDir = q / max(r, 0.0001);
    vec3 arcN = normalize(vec3(rDir * tubeSigned, tubeZ));
    float arcDiff = 0.28 + 0.72 * max(dot(arcN, normalize(vec3(-0.52, 0.72, 0.82))), 0.0);
    float arcSpec = pow(max(dot(arcN, normalize(vec3(-0.32, 0.52, 0.88))), 0.0001), 24.0) * 0.62;
    float arcFres = pow(max(1.0 - arcN.z, 0.0001), 2.2) * 0.32;

    vec3 arcCol = (i == 1)
      ? vec3(0.72, 0.77, 0.84)
      : proPalette(fract(fi * 0.16 + 0.05));
    vec3 arcLit = arcCol * arcDiff + mix(arcCol, vec3(1.0), 0.55) * arcSpec + arcCol * arcFres;

    col = mix(col, arcLit, segMask * 0.96);
  }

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
  float t = uTime * 0.28;
  float r = length(p);
  float a = atan(p.y, p.x);

  vec3 col = vec3(0.0);
  const int RINGS = 14;
  float dotsPerRing = floor(18.0 + uComplexity * 18.0);
  float dotBaseSize = mix(0.006, 0.018, uThickness) * mix(0.85, 1.35, uScale);
  float bass = uAudioFFT.x * 0.30 + uBeatPulse * 0.20;

  for (int i = 0; i < RINGS; i++) {
    float fi = float(i);
    float z = fract(fi / float(RINGS) + t * 0.22);
    float ringR = 0.045 * exp(z * 3.35) * mix(0.85, 1.25, uScale);

    // Leve rotación en espiral entre anillos pares/impares
    float aOff = a + sin(t * 0.4 + z * 3.0) * (0.08 + uChaos * 0.14);
    float sector = TAU / dotsPerRing;
    float dotIdx = floor((aOff + PI) / sector + 0.5);
    float centerA = dotIdx * sector - PI;
    vec2 dotPos = vec2(cos(centerA), sin(centerA)) * ringR;

    // Ajuste inverso rápido al ángulo sin rotación
    vec2 rp = vec2(
      cos(centerA - sin(t * 0.4 + z * 3.0) * (0.08 + uChaos * 0.14)),
      sin(centerA - sin(t * 0.4 + z * 3.0) * (0.08 + uChaos * 0.14))
    ) * ringR;

    float dDot = length(p - rp);
    float sz = dotBaseSize * (0.35 + 1.85 * z) * (1.0 + 0.18 * bass);
    float core = smoothstep(sz * 1.15, sz * 0.32, dDot);
    float halo = exp(-dDot / max(sz * 2.4, 0.003)) * 0.55;
    float fade = smoothstep(0.04, 0.22, z) * smoothstep(1.0, 0.84, z);

    vec3 dotCol = proPalette(fract(z * 0.35 + t * 0.12 + mod(fi, 2.0) * 0.08));
    col += dotCol * (core + halo) * fade;
  }

  // Aura ambiental sutil en el borde exterior como foco disco
  float outerWash = smoothstep(0.28, 1.05, r) * 0.14;
  col += proPalette(fract(t * 0.12)) * outerWash;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 115. SPK-116: ENJAMBRE DE PARTÍCULAS DISCO & BOKEH 3D (Pixabay 6436)
 * Olas diagonales de partículas festivasmulticolor con desenfoque bokeh de profundidad de campo.
 */
const SHADER_SPK_CONFETTI_BOKEH_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.26;
  vec3 col = vec3(0.0);

  const int LAYERS = 6;
  float density = mix(3.2, 6.8, uScale);

  for (int l = 0; l < LAYERS; l++) {
    float fl = float(l);
    float depth = fl / float(LAYERS - 1); // 0 = cerca, 1 = fondo
    float planeScale = mix(1.4, 4.2, depth) * (density / 4.5);
    float angle = 0.28 * sin(t * 0.35 + fl * 0.8) + fl * 0.42;

    vec2 drift = vec2(t * (0.42 - depth * 0.18), sin(t * 0.3 + fl) * 0.35);
    vec2 lp = (p * rot2D(angle) + drift) * planeScale;

    vec2 cid = floor(lp);
    vec2 f = fract(lp) - 0.5;
    float h1 = hash21(cid + vec2(fl * 13.7, 5.3));
    float h2 = hash21(cid * 1.7 + vec2(9.1, fl * 21.3));

    if (h1 > (0.28 - uComplexity * 0.18)) {
      vec2 jitter = (vec2(h1, h2) - 0.5) * 0.58;
      vec2 dp = f - jitter;
      float dist = length(dp);

      // Desenfoque Bokeh en planos cercanos/lejanos, chispa nítida en plano medio
      float dofBlur = abs(depth - 0.42);
      float rad = mix(0.06, 0.26, dofBlur * 1.6) * mix(0.75, 1.35, uThickness);
      float orb = smoothstep(rad + 0.04 + dofBlur * 0.22, max(rad * 0.35, 0.005), dist);
      float twinkle = 0.55 + 0.45 * sin(t * 3.2 + h2 * TAU);
      float glint = exp(-dist * dist * (35.0 - 20.0 * dofBlur)) * twinkle * 0.7;

      // Banda diagonal ondulante estilo ola de partículas
      float waveGate = 0.45 + 0.55 * sin(p.x * 2.2 - p.y * 1.6 - t * 1.1 + fl);
      vec3 pCol = proPalette(fract(h2 * 1.2 + fl * 0.14));
      col += pCol * (orb * 0.55 + glint) * waveGate * mix(0.85, 0.40, depth);
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 116. SPK-117: VÓRTICE DE PARTÍCULAS EN ONDA ESPIRAL (Pixabay 220232)
 * Anillo brillante alrededor de un centro negro expulsando miles de chispas en brazos espirales.
 */
const SHADER_SPK_SPIRAL_EMBER_RING = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float r = length(p) / mix(0.85, 1.35, uScale);
  float a = atan(p.y, p.x);

  float coreR = 0.17;
  float maskOutsideCore = smoothstep(coreR * 0.85, coreR * 1.15, r);
  float outerFade = smoothstep(1.38, 0.32, r);

  // Dos crecientes incandescentes girando en el borde del anillo interior
  float crescent = pow(max(0.5 + 0.5 * cos(a * 2.0 - t * 1.8), 0.0001), 3.0);
  float ringBand = exp(-pow(max(abs(r - coreR), 0.0) * 16.0, 1.5));
  vec3 hotGold = proPalette(0.14);
  vec3 emberCol = proPalette(0.72);
  vec3 col = mix(emberCol, hotGold, 0.65) * ringBand * (0.45 + 0.75 * crescent);

  // Brazos logarítmicos en espiral llenos de partículas / chispas
  float spiralTwist = 2.6 + uComplexity * 2.8;
  float logR = log(max(r, 0.05));
  float spiralAng = a - logR * spiralTwist - t * 1.35;

  float arms = 3.0 + floor(uComplexity * 4.0);
  float armEnvelope = pow(max(0.5 + 0.5 * cos(spiralAng * arms), 0.0001), 1.6);

  // Doble escala polar de partículas discretas viajando hacia fuera
  vec3 sparks = vec3(0.0);
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    vec2 spCoord = vec2(logR * (10.0 + fk * 8.0) - t * (1.8 + fk * 0.6), (spiralAng / TAU) * (36.0 + fk * 28.0));
    vec2 spId = floor(spCoord);
    vec2 spF = fract(spCoord) - 0.5;
    float h = hash21(spId + vec2(fk * 19.3, 4.7));
    if (h > (0.34 - 0.18 * armEnvelope)) {
      vec2 off = (vec2(h, hash21(spId + 3.1)) - 0.5) * 0.52;
      float d = length(spF - off);
      float dotSize = mix(0.08, 0.24, uThickness) * (1.1 - fk * 0.25);
      float pt = smoothstep(dotSize * 1.4, dotSize * 0.2, d);
      float glow = exp(-d * 10.0) * 0.45;
      float radialHeat = smoothstep(1.1, coreR, r);
      vec3 cPt = mix(emberCol, hotGold, radialHeat * 0.75 + h * 0.25);
      sparks += cPt * (pt + glow) * (0.35 + 0.65 * armEnvelope);
    }
  }

  col += sparks * maskOutsideCore * outerFade;
  col *= (1.0 + 0.22 * uBeatPulse);

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 117. SPK-118: ONDA DE METEORITOS & CHISPAS ESTELARES EN V (Pixabay 199583)
 * Cielo azul profundo nocturno con dos ríos simétricos de partículas chocando en destello central.
 */
const SHADER_SPK_METEOR_V_WAVE = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.34;
  float bass = uAudioFFT.x * 0.30 + uBeatPulse * 0.25;

  // Fondo cielo azul medianoche profundo con leve degradado
  vec3 cSky = mix(vec3(0.008, 0.015, 0.042), vec3(0.018, 0.042, 0.11), smoothstep(1.2, 0.0, length(p)));
  vec3 col = cSky;

  // Estrellas de fondo parpadeando suavemente
  vec2 starCell = floor(p * 18.0);
  vec2 starF = fract(p * 18.0) - 0.5;
  float sh = hash21(starCell);
  if (sh > 0.76) {
    float sd = length(starF - (vec2(sh, fract(sh * 13.7)) - 0.5) * 0.55);
    float tw = 0.45 + 0.55 * sin(t * 2.6 + sh * TAU);
    col += vec3(0.55, 0.78, 0.96) * exp(-sd * 18.0) * tw * 0.42;
  }

  // Dos estelas simétricas en V superior y eco inferior convergiendo en el centro (x=0, y=-0.04)
  vec2 symP = vec2(abs(p.x), p.y + 0.04);
  float slopeTop = mix(0.45, 0.68, uScale * 0.5 + 0.3);
  float dTop = abs(symP.y - symP.x * slopeTop);
  float dBot = abs(symP.y + symP.x * slopeTop * 0.85);

  float bandWTop = mix(0.055, 0.115, uThickness) * (1.0 + symP.x * 0.35);
  float bandWBot = bandWTop * 1.45;
  float inTop = smoothstep(bandWTop, 0.0, dTop);
  float inBot = smoothstep(bandWBot, 0.0, dBot) * 0.58;

  // Polvo de partículas chispeantes viajando hacia el vértice central
  vec2 dustUvTop = vec2(symP.x * 26.0 + t * 4.5, (symP.y - symP.x * slopeTop) * 32.0);
  vec2 dId = floor(dustUvTop);
  vec2 dF = fract(dustUvTop) - 0.5;
  float dh = hash21(dId);
  float dDot = smoothstep(0.32, 0.06, length(dF - (vec2(dh, fract(dh * 7.3)) - 0.5) * 0.5)) * step(0.28, dh);

  vec2 dustUvBot = vec2(symP.x * 20.0 - t * 3.0, (symP.y + symP.x * slopeTop * 0.85) * 24.0);
  vec2 bId = floor(dustUvBot);
  float bh = hash21(bId + 41.2);
  float bDot = smoothstep(0.36, 0.08, length(fract(dustUvBot) - 0.5)) * step(0.42, bh);

  vec3 cCyan = proPalette(fract(0.35 + symP.x * 0.18));
  vec3 cCobalt = proPalette(0.62);
  col += mix(cCobalt, cCyan, 0.65) * (inTop * (0.28 + dDot * 0.95) + inBot * (0.18 + bDot * 0.72));

  // Destello central controlado + rayos radiales suaves en el vértice de choque
  float apexR = length(vec2(p.x, p.y + 0.04));
  float apexA = atan(p.y + 0.04, p.x);
  float rays = pow(max(0.5 + 0.5 * cos(apexA * 10.0 + t * 0.6), 0.0001), 4.0);
  float coreFlare = exp(-apexR * (7.5 - 2.0 * bass)) * (0.55 + 0.35 * rays);
  col += mix(cCyan, vec3(0.84, 0.90, 0.96), 0.45) * coreFlare;

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 118. SPK-119: CINTAS Y LÍNEAS 3D TRENZADAS (Interweaving 3D Light Ribbons)
 * 8 órbitas luminosas en 3D cruzándose por delante y por detrás con oclusión real de profundidad.
 */
const SHADER_SPK_INTERWEAVE_LINES_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.36;
  float zoom = mix(0.85, 1.45, uScale);
  vec2 q = p * zoom;

  vec3 col = vec3(0.0);
  float bestZ = -99.0;
  float lineW = mix(0.008, 0.028, uThickness);
  float numRibbons = 5.0 + floor(uComplexity * 3.99);

  for (int i = 0; i < 8; i++) {
    float fi = float(i);
    if (fi >= numRibbons) break;

    float phase = fi * 0.785 + t * (0.55 + mod(fi, 2.0) * 0.25);
    float tilt = fi * (PI / 8.0) + sin(t * 0.35 + fi) * (0.25 + uChaos * 0.35);
    vec2 rp = q * rot2D(tilt);

    float ampY = 0.24 + 0.28 * cos(t * 0.42 + fi * 1.1);
    float curveY = ampY * sin(rp.x * (2.2 + mod(fi, 3.0) * 0.6) + phase);
    float curveZ = cos(rp.x * (2.2 + mod(fi, 3.0) * 0.6) + phase); // profundidad 3D (+ delante, - detrás)

    float d = abs(rp.y - curveY);
    float mask = smoothstep(lineW * 1.35, lineW * 0.25, d);
    float glow = exp(-d / max(lineW * 2.4, 0.004)) * 0.45;
    float envX = smoothstep(1.35, 0.45, abs(rp.x));

    float depthShade = mix(0.32, 1.05, curveZ * 0.5 + 0.5);
    vec3 ribCol = proPalette(fract(fi * 0.14 + 0.08 + t * 0.04)) * depthShade;

    // Oclusión por Z: si pasa por delante, oscurece levemente la cinta de atrás dando cruce 3D real
    float occShadow = smoothstep(lineW * 3.8, lineW * 1.1, d) * envX;
    if (curveZ >= bestZ && mask > 0.05) {
      col *= (1.0 - occShadow * 0.68);
      col = max(col, ribCol * (mask + glow) * envX);
      bestZ = mix(bestZ, curveZ, mask);
    } else {
      col += ribCol * (mask * (1.0 - occShadow * 0.25) + glow * 0.6) * envX * 0.78;
    }
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;

/**
 * 119. SPK-120: FUENTES DE FUEGO FRÍO & CHISPAS 3D (Stage Cold Sparks Fountain)
 * Tres surtidores parabólicos de chispas doradas y multicolor subiendo con gravedad real al ritmo.
 */
const SHADER_SPK_SPARK_FOUNTAIN_3D = `${COMMON_GLSL_HEADER}
void main() {
  vec2 p = transformOrthoCoords(vUv);
  float t = uTime * 0.48;
  float bass = uAudioFFT.x * 0.35 + uBeatPulse * 0.28;
  vec3 col = vec3(0.0);

  // 3 boquillas de fuego frío en la base del escenario
  float spread = mix(0.65, 1.05, uScale);
  const int JETS = 12;

  for (int n = 0; n < 3; n++) {
    float fn = float(n) - 1.0;
    vec2 origin = vec2(fn * spread * 0.72, -0.92);

    for (int j = 0; j < JETS; j++) {
      float fj = float(j);
      float seed = hash21(vec2(fn * 17.0 + 3.0, fj * 11.3));
      float cycle = fract(t * (0.45 + seed * 0.25) + fj / float(JETS) + float(n) * 0.33);

      float vx = (seed - 0.5) * (0.75 + uChaos * 0.55) - fn * 0.14;
      float vy = (1.65 + 0.55 * fract(seed * 9.7) + 0.45 * bass) * mix(0.82, 1.15, uScale);
      float grav = 1.15;

      // Posición instantánea de la chispa principal y su estela inmediata
      vec2 spPos = origin + vec2(vx * cycle * 1.45, vy * cycle - 0.5 * grav * cycle * cycle * 1.65);
      float tailT = max(cycle - 0.085, 0.0);
      vec2 spTail = origin + vec2(vx * tailT * 1.45, vy * tailT - 0.5 * grav * tailT * tailT * 1.65);

      float dSeg = sdSegment(p, spTail, spPos);
      float lifeAlpha = smoothstep(0.0, 0.08, cycle) * smoothstep(1.0, 0.55, cycle);
      float w = mix(0.006, 0.022, uThickness) * (1.0 - cycle * 0.35);

      float streak = exp(-dSeg / max(w * 1.6, 0.004)) * lifeAlpha;
      float sparkHead = exp(-length(p - spPos) / max(w * 2.2, 0.005)) * lifeAlpha;

      vec3 spCol = mix(proPalette(0.14 + float(n) * 0.08), proPalette(0.75 + seed * 0.2), cycle * 0.65);
      col += spCol * (streak * 0.62 + sparkHead * 0.55);
    }

    // Resplandor cálido en la boquilla del escenario
    float dNoz = length(p - origin);
    col += proPalette(0.14) * exp(-dNoz * 5.2) * (0.32 + 0.35 * bass);
  }

  vec3 color = proGrade(col);
  color = applyGlobalSweep(color);
  color *= computeStrobeGain();
  fragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}
`;
const GENERATOR_SHADERS = [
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
  ...EXTRA_SHADERS_U_TO_Y
];


// ==================== MODULE: js/shaders/postfx.glsl.js ====================
/**
 * AETHER-VJ: Master A/B Crossfade, Ping-Pong Feedback & 6-Stage Post-FX Rack Shader
 * Engineered for Resolume Arena Luma/Alpha keying and 60 FPS GPU execution.
 */
const FEEDBACK_COMPOSITE_SHADER_SRC = `#version 300 es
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

void main() {
  // Smooth S-curve power-preserving crossfade between Deck A and Deck B
  float mixVal = smoothstep(0.0, 1.0, uCrossfade);

  vec3 colA = vec3(0.0);
  vec3 colB = vec3(0.0);

  if (mixVal < 0.999) {
    colA = texture(uTexDeckA, vUv).rgb;
  }
  if (mixVal > 0.001) {
    colB = texture(uTexDeckB, vUv).rgb;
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
const POSTFX_RACK_SHADER_SRC = `#version 300 es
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
const SIGNAGE_ZONE_SHADER_SRC = `#version 300 es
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


// ==================== MODULE: js/engine/textLayer.js ====================
/**
 * AETHER-VJ: Generador de textura de texto
 * Dibuja el texto (1-3 líneas) en blanco sobre transparente; el shader le aplica color, halo, glitch, ticker, onda, 3D...
 */

const BASE_FONT_PX = 170;
const MAX_CANVAS_W = 4096;
function renderTextCanvas(canvas, content, fontIndex) {
  const fontDef = TEXT_FONTS[fontIndex] || TEXT_FONTS[0];
  const lines = String(content || '')
    .slice(0, 140)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0)
    .slice(0, 3);
  if (lines.length === 0) lines.push(' ');

  const ctx = canvas.getContext('2d');
  let fontPx = BASE_FONT_PX;
  const fontFor = (px) => fontDef.css.replace('{px}', String(px));

  ctx.font = fontFor(fontPx);
  let maxW = 1;
  for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width);

  let pad = Math.round(fontPx * 0.28);
  if (maxW + pad * 2 > MAX_CANVAS_W) {
    fontPx = Math.max(40, Math.floor(fontPx * (MAX_CANVAS_W - pad * 2) / maxW));
    ctx.font = fontFor(fontPx);
    maxW = 1;
    for (const l of lines) maxW = Math.max(maxW, ctx.measureText(l).width);
    pad = Math.round(fontPx * 0.28);
  }

  const lineH = Math.round(fontPx * 1.12);
  const w = Math.min(MAX_CANVAS_W, Math.ceil(maxW + pad * 2));
  const h = Math.ceil(lineH * lines.length + pad * 2);
  canvas.width = w;
  canvas.height = h;

  ctx.clearRect(0, 0, w, h);
  ctx.font = fontFor(fontPx);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.lineJoin = 'round';
  for (let i = 0; i < lines.length; i++) {
    const y = pad + lineH * (i + 0.5);
    ctx.fillText(lines[i], w / 2, y);
  }
  return w / h;
}


// ==================== MODULE: js/engine/outputMapping.js ====================
/**
 * AETHER-VJ: Mapeo de salida avanzado
 * - Corner-pin (homografía de 4 esquinas) para encajar la imagen en cualquier superficie inclinada.
 * - Utilidades puras (sin DOM) para poder probarlas en Node.
 */

/**
 * Homografía que lleva el cuadrado unidad (0,0),(1,0),(1,1),(0,1) a las 4 esquinas dadas.
 * Devuelve la matriz 3x3 por filas [a,b,c,d,e,f,g,h,1].
 */
function squareToQuad(corners) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = corners;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  let a, b, c, d, e, f, g, h;
  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) {
    a = x1 - x0; b = x2 - x1; c = x0;
    d = y1 - y0; e = y2 - y1; f = y0;
    g = 0; h = 0;
  } else {
    const den = dx1 * dy2 - dx2 * dy1;
    if (Math.abs(den) < 1e-12) return null;
    g = (dx3 * dy2 - dx2 * dy3) / den;
    h = (dx1 * dy3 - dx3 * dy1) / den;
    a = x1 - x0 + g * x1; b = x3 - x0 + h * x3; c = x0;
    d = y1 - y0 + g * y1; e = y3 - y0 + h * y3; f = y0;
  }
  return [a, b, c, d, e, f, g, h, 1];
}
function invert3x3(m) {
  const [a, b, c, d, e, f, g, h, i] = m;
  const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
  const det = a * A + b * B + c * C;
  if (Math.abs(det) < 1e-12) return null;
  const inv = 1 / det;
  return [
    A * inv, -(b * i - c * h) * inv, (b * f - c * e) * inv,
    B * inv, (a * i - c * g) * inv, -(a * f - c * d) * inv,
    C * inv, -(a * h - b * g) * inv, (a * e - b * d) * inv
  ];
}
function applyHomography(m, x, y) {
  const w = m[6] * x + m[7] * y + m[8];
  return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w, w];
}

/**
 * Escribe en `out` (Float32Array(9), orden por columnas para uniformMatrix3fv) la matriz
 * pantalla → imagen para las esquinas dadas. Devuelve false si las esquinas son degeneradas.
 */
function writeCornerPinMatrix(corners, out) {
  const fwd = Array.isArray(corners) && corners.length === 4 ? squareToQuad(corners) : null;
  const inv = fwd ? invert3x3(fwd) : null;
  if (!inv) {
    out.set([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    return false;
  }
  // Por filas -> por columnas
  out[0] = inv[0]; out[1] = inv[3]; out[2] = inv[6];
  out[3] = inv[1]; out[4] = inv[4]; out[5] = inv[7];
  out[6] = inv[2]; out[7] = inv[5]; out[8] = inv[8];
  return true;
}
function cornersKey(corners) {
  if (!Array.isArray(corners)) return '';
  let s = '';
  for (const p of corners) s += (p && p[0]) + ',' + (p && p[1]) + ';';
  return s;
}


// ==================== MODULE: js/engine/webglRenderer.js ====================
/**
 * AETHER-VJ: Zero-Allocation WebGL2 Multi-Pass GPU Rendering Engine
 * Pipeline:
 *   Pass 1: Active Deck A Generator -> fboDeckA
 *   Pass 2: Active Deck B Generator -> fboDeckB (Executed ONLY when crossfade > 0.001)
 *   Pass 3: Crossfade A/B + Ping-Pong Feedback Trails -> fboFeedback[writeIdx]
 *   Pass 4: 6-Stage Post-FX Rack + Luma/Alpha Key -> Default Screen Framebuffer
 */
class WebGLRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.width = 0;
    this.height = 0;

    // Pre-allocated Palette Uniform Float32Arrays (Zero GC in render loop)
    this.palA = new Float32Array(3);
    this.palB = new Float32Array(3);
    this.palC = new Float32Array(3);
    this.palD = new Float32Array(3);
    // Objetivo de paleta (los uniforms reales lo persiguen con suavidad)
    this._palTA = new Float32Array(3);
    this._palTB = new Float32Array(3);
    this._palTC = new Float32Array(3);
    this._palTD = new Float32Array(3);
    this._palInit = false;
    this._lastPalMs = 0;

    this.quadVao = null;
    this.quadBuffer = null;

    this.generatorPrograms = [];
    this.feedbackProgram = null;
    this.postFxProgram = null;
    this.signageZoneProgram = null;

    this.fboDeckA = null;
    this.fboDeckB = null;
    this.fboFeedback = [null, null];
    this.feedbackReadIndex = 0;

    this.texLogo = null;
    this._lastLogoDataUrl = '';
    this._logoLoading = false;
    this._logoFadeVal = 0.0;

    // Capa de vídeo / GIF / cámara (MediaLayer asignada desde fuera)
    this.media = null;
    this.texMedia = null;
    this._mediaFade = 0.0;
    this._mediaW = 1;
    this._mediaH = 1;

    // Zona 2 de cartelería LED independiente
    this.media2 = null;
    this.texMedia2 = null;
    this._media2Fade = 0.0;
    this._media2W = 1;
    this._media2H = 1;

    // Texto en pantalla
    this.texText = null;
    this._textCanvas = null;
    this._textKey = '';
    this._textAspect = 4.0;
    this._textFade = 0.0;
    this._textScroll = 0.0;
    this._lastRenderTime = 0.0;

    // Corner-pin y máscaras (buffers reutilizables, cero basura por fotograma)
    this._cornerMat0 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    this._cornerMat1 = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
    this._cornerCache0 = new Float64Array(8).fill(NaN);
    this._cornerCache1 = new Float64Array(8).fill(NaN);
    this._maskRects = new Float32Array(16);
    this._maskFeather = new Float32Array(4);
    this._customSliceRects = new Float32Array(32);
    this._outlinePhase = 0.0;
    this._genAspectFactor = 1.0;

    this.contextLost = false;
    this.autoReloadOnContextLoss = false;
    this._contextWatchdog = null;
    this._initContext();
  }

  _initContext() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
      powerPreference: 'high-performance'
    });

    if (!gl) {
      throw new Error('WebGL2 is required for AETHER-VJ GPU Engine.');
    }
    this.gl = gl;

    // Handle GPU context loss recovery for 8-hour reliability
    this.canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.contextLost = true;
      console.warn('[AETHER-VJ] WebGL2 context lost. Awaiting driver recovery...');
      // Watchdog: in unattended kiosk/projector mode, reload the page if the driver doesn't give the GPU back
      if (this.autoReloadOnContextLoss) {
        if (this._contextWatchdog) clearTimeout(this._contextWatchdog);
        this._contextWatchdog = setTimeout(() => {
          if (this.contextLost) {
            console.warn('[AETHER-VJ] GPU not recovered after 5s. Reloading page...');
            window.location.reload();
          }
        }, 5000);
      }
    });

    this.canvas.addEventListener('webglcontextrestored', () => {
      console.info('[AETHER-VJ] WebGL2 context restored. Rebuilding GPU pipeline...');
      if (this._contextWatchdog) {
        clearTimeout(this._contextWatchdog);
        this._contextWatchdog = null;
      }
      this.contextLost = false;
      // Old GPU objects are invalid after a context loss: drop references so they are recreated
      this.texLogo = null;
      this._lastLogoDataUrl = '';
      this.texMedia = null;
      this.texMedia2 = null;
      this.texText = null;
      this._textKey = '';
      if (this.media) this.media.dirty = true;
      if (this.media2) this.media2.dirty = true;
      this._buildResources();
    });

    this._buildResources();
  }

  _buildResources() {
    const gl = this.gl;
    this._maxTexSize = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096);
    this._anisoExt =
      gl.getExtension('EXT_texture_filter_anisotropic') ||
      gl.getExtension('MOZ_EXT_texture_filter_anisotropic') ||
      gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic') ||
      null;
    this._maxAniso = this._anisoExt
      ? Math.min(16, gl.getParameter(this._anisoExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT) || 4)
      : 1;
    this._resizeCanvas = null;

    // 1. Fullscreen Quad VAO
    const positions = new Float32Array([
      -1.0, -1.0,
       1.0, -1.0,
      -1.0,  1.0,
      -1.0,  1.0,
       1.0, -1.0,
       1.0,  1.0
    ]);

    this.quadVao = gl.createVertexArray();
    this.quadBuffer = gl.createBuffer();
    gl.bindVertexArray(this.quadVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuffer);
    gl.bufferData(gl.ARRAY_BUFFER, positions, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    // 2. Compile all 32 Generator Programs
    const genUniformNames = [
      'uResolution', 'uTime', 'uRawTime', 'uEntropy',
      'uShapeMode', 'uStyleMode', 'uBgFillMode', 'uLineBeatMode', 'uSweepMode', 'uWeightMode',
      'uSpeed', 'uScale', 'uComplexity', 'uThickness',
      'uRotation', 'uChaos', 'uStrobe', 'uColorShift',
      'uBeatPhase', 'uBarPhase', 'uBeatPulse', 'uAudioFFT',
      'uBeatsPerSec', 'uSafeStrobe', 'uCalmColor', 'uColorPhase',
      'uPalA', 'uPalB', 'uPalC', 'uPalD'
    ];

    this.generatorPrograms = new Array(GENERATOR_SHADERS.length).fill(null);
    this._genUniformNames = genUniformNames;
    if (this._prewarmTimer) {
      clearInterval(this._prewarmTimer);
      this._prewarmTimer = null;
    }
    this._compileGenerator(0);
    if (GENERATOR_SHADERS.length > 48) this._compileGenerator(48);
    this._startShaderPrewarm();

    // 3. Compile Feedback Composite Program
    const fbUniformNames = [
      'uTexDeckA', 'uTexDeckB', 'uTexPrevFeedback',
      'uCrossfade', 'uFeedbackWet', 'uTime', 'uBeatPulse',
      'uTexMedia', 'uMediaMix', 'uMediaBlend', 'uMediaFx', 'uMediaUvScale', 'uMediaMirror',
      'uMediaZoom', 'uMediaTexel', 'uMediaAspect', 'uSignageTransMode', 'uSignageTrans', 'uAudioFFT',
      'uPalA', 'uPalB', 'uPalC', 'uPalD'
    ];
    const fbProg = this._createProgram(VERTEX_SHADER_SRC, FEEDBACK_COMPOSITE_SHADER_SRC, 'FeedbackComposite');
    this.feedbackProgram = {
      program: fbProg,
      uniforms: this._cacheUniforms(fbProg, fbUniformNames)
    };

    // 4. Compile Post-FX Rack Program
    const postUniformNames = [
      'uTexComposite', 'uResolution', 'uTime', 'uBeatPhase', 'uBeatPulse', 'uAudioFFT',
      'uKaleidoWet', 'uKaleidoAxes', 'uRgbShiftWet', 'uGlitchWet', 'uPixelateWet',
      'uEffect3DMode', 'uEffect3DAmount',
      'uTexLogo', 'uLogoEnabled', 'uLogoFxMode', 'uLogoReveal', 'uLogoScale', 'uLogoOpacity',
      'uLogoBackdrop', 'uLogoAspect', 'uLogoPos', 'uLogoTint', 'uLogoAccentCol',
      'uMapOffset', 'uMapScale', 'uMapKeystone', 'uSliceMode', 'uSliceCount',
      'uSliceGap', 'uSliceClone', 'uMapTestGrid',
      'uCustomSliceCount', 'uCustomSliceRect',
      'uSliceOutlineMode', 'uSliceOutlineWidth', 'uSliceOutlineIntensity',
      'uOutlinePhase', 'uSliceOutlineColor', 'uSliceOutlineOnly', 'uBeatIndex',
      'uMasterBright', 'uColorTemp', 'uSafeStrobe',
      'uFlash', 'uInvert', 'uMonochrome', 'uBlackout', 'uStrobeBurst', 'uBgMode',
      'uCornerOn', 'uCornerH0', 'uCornerH1',
      'uEdgeMode', 'uEdgeOverlap', 'uEdgeGamma', 'uEdgeCurve',
      'uMaskRect', 'uMaskFeather',
      'uTexText', 'uTextEnabled', 'uTextFx', 'uTextReveal', 'uTextScale', 'uTextOpacity', 'uTextBackdrop',
      'uTextAspect', 'uTextPos', 'uTextColorMode', 'uTextScroll'
    ];
    const postProg = this._createProgram(VERTEX_SHADER_SRC, POSTFX_RACK_SHADER_SRC, 'PostFxRack');
    this.postFxProgram = {
      program: postProg,
      uniforms: this._cacheUniforms(postProg, postUniformNames)
    };

    const sgZoneUniformNames = [
      'uTexMedia', 'uMediaMix', 'uUvScale', 'uTransMode', 'uTrans',
      'uMasterBright', 'uColorTemp', 'uBlackout', 'uMapTestGrid', 'uResolution', 'uBgMode'
    ];
    const sgZoneProg = this._createProgram(VERTEX_SHADER_SRC, SIGNAGE_ZONE_SHADER_SRC, 'SignageZone');
    this.signageZoneProgram = {
      program: sgZoneProg,
      uniforms: this._cacheUniforms(sgZoneProg, sgZoneUniformNames)
    };

    // 5. Allocate Reusable FBO Targets & Default DJ Logo Texture
    this.width = Math.max(64, this.canvas.clientWidth || 1280);
    this.height = Math.max(64, this.canvas.clientHeight || 720);
    this.canvas.width = this.width;
    this.canvas.height = this.height;

    this.fboDeckA = this._createFBO(this.width, this.height);
    this.fboDeckB = this._createFBO(this.width, this.height);
    this.fboFeedback[0] = this._createFBO(this.width, this.height);
    this.fboFeedback[1] = this._createFBO(this.width, this.height);

    this._initDefaultLogoTexture();
    this._lastLogoDataUrl = '';

    this.texMedia = this._createBlankTexture();
    this.texMedia2 = this._createBlankTexture();
    this.texText = this._createBlankTexture();
    this._textKey = '';
  }

  _createBlankTexture() {
    const gl = this.gl;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindTexture(gl.TEXTURE_2D, null);
    return tex;
  }

  _applyHighQualityTextureParams(gl, withMipmap = true) {
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, withMipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    if (withMipmap && this._anisoExt) {
      gl.texParameterf(gl.TEXTURE_2D, this._anisoExt.TEXTURE_MAX_ANISOTROPY_EXT, this._maxAniso);
    }
  }

  _prepareUploadSource(src) {
    if (!src) return src;
    const w = src.naturalWidth || src.videoWidth || src.width || 0;
    const h = src.naturalHeight || src.videoHeight || src.height || 0;
    const maxDim = Math.max(w, h);
    if (!maxDim || maxDim <= this._maxTexSize) return src;
    const s = this._maxTexSize / maxDim;
    const tw = Math.max(1, Math.round(w * s));
    const th = Math.max(1, Math.round(h * s));
    if (!this._resizeCanvas) this._resizeCanvas = document.createElement('canvas');
    this._resizeCanvas.width = tw;
    this._resizeCanvas.height = th;
    const ctx = this._resizeCanvas.getContext('2d');
    ctx.clearRect(0, 0, tw, th);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(src, 0, 0, tw, th);
    return this._resizeCanvas;
  }

  /** Sube el fotograma nuevo del vídeo / GIF / cámara a la GPU (solo si hay uno nuevo). */
  _syncMediaTextureObj(media, tex, onDims) {
    if (!media || !tex) return;
    media.sync();
    const src = media.pollFrame(performance.now());
    if (!src) return;
    const gl = this.gl;
    const isVideo = typeof HTMLVideoElement !== 'undefined' && src instanceof HTMLVideoElement;
    const uploadSrc = isVideo ? src : this._prepareUploadSource(src);
    try {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !isVideo);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, uploadSrc);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      this._applyHighQualityTextureParams(gl, true);
      gl.bindTexture(gl.TEXTURE_2D, null);
      if (onDims) onDims(Math.max(1, media.width), Math.max(1, media.height));
    } catch (err) {
      // Vídeo de otro origen sin CORS o fotograma no listo: se ignora este fotograma
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.bindTexture(gl.TEXTURE_2D, null);
    }
  }

  _syncMediaTexture() {
    this._syncMediaTextureObj(this.media, this.texMedia, (w, h) => {
      this._mediaW = w;
      this._mediaH = h;
    });
  }

  /** Regenera la textura del texto cuando cambia el contenido o la fuente. */
  _syncTextTexture(state) {
    const t = state.text;
    if (!t || !this.texText) return;
    const key = `${t.version || 0}|${t.font || 0}|${t.content || ''}`;
    if (key === this._textKey) return;
    this._textKey = key;
    if (!this._textCanvas) this._textCanvas = document.createElement('canvas');
    this._textAspect = renderTextCanvas(this._textCanvas, t.content || '', t.font || 0);
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.texText);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, this._textCanvas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  _updateCornerMatrix(corners, cache, out) {
    if (!Array.isArray(corners) || corners.length !== 4) return;
    let changed = false;
    for (let i = 0; i < 4; i++) {
      const p = corners[i] || [0, 0];
      const x = Number(p[0]), y = Number(p[1]);
      if (cache[i * 2] !== x || cache[i * 2 + 1] !== y) {
        cache[i * 2] = x;
        cache[i * 2 + 1] = y;
        changed = true;
      }
    }
    if (changed) writeCornerPinMatrix(corners, out);
  }

  /** Proporción extra de la imagen total cuando hay edge blending o Escalador LED por píxeles X × Y. */
  _computeGenAspectFactor(state) {
    let factor = 1.0;
    const eb = state.fx && state.fx.edgeBlend;
    if (eb && eb.mode) {
      const ov = Math.max(0.02, Math.min(0.45, Number(eb.overlap) || 0.15));
      factor = eb.mode === 1 ? (2.0 - ov) / 2.0 : (2.0 - ov);
    }
    const map = state.fx && state.fx.mapping;
    if (map && map.ledScalerEnabled && map.ledKeepAspect !== false) {
      const ledW = Math.max(32, Number(map.ledWidthPx) || 1024);
      const ledH = Math.max(32, Number(map.ledHeightPx) || 512);
      const canvasAspect = Math.max(0.1, this.width / Math.max(1, this.height));
      const ledAspect = ledW / ledH;
      factor *= ledAspect / canvasAspect;
    }
    return factor;
  }

  _initDefaultLogoTexture() {
    const gl = this.gl;
    if (!this.texLogo) {
      this.texLogo = gl.createTexture();
    }
    // Generate a crisp built-in transparent PNG emblem ("AETHER LIVE") so the user can test Logo FX immediately
    const c = document.createElement('canvas');
    c.width = 768;
    c.height = 320;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);

    // Outer geometric diamond + frame
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(24, 24, c.width - 48, c.height - 48);

    ctx.lineWidth = 4;
    ctx.strokeRect(40, 40, c.width - 80, c.height - 80);

    // Emblem text
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 78px "JetBrains Mono", "Segoe UI", sans-serif';
    ctx.fillText('AETHER // LIVE', c.width / 2, c.height / 2 - 16);

    ctx.font = '700 28px "JetBrains Mono", "Segoe UI", sans-serif';
    ctx.fillText('◈ AUTONOMOUS VISUAL ENGINE ◈', c.width / 2, c.height / 2 + 54);

    gl.bindTexture(gl.TEXTURE_2D, this.texLogo);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    this._applyHighQualityTextureParams(gl, true);
    gl.bindTexture(gl.TEXTURE_2D, null);
  }

  _syncLogoTexture(state) {
    const dataUrl = state.logoDataUrl || '';
    if (dataUrl === this._lastLogoDataUrl || this._logoLoading) return;
    if (!dataUrl) {
      this._lastLogoDataUrl = '';
      this._initDefaultLogoTexture();
      if (state.fx && state.fx.logo) state.fx.logo.aspect = 2.4;
      return;
    }

    this._logoLoading = true;
    const targetUrl = dataUrl;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      this._logoLoading = false;
      this._lastLogoDataUrl = targetUrl;
      if (this.contextLost || !this.gl || !this.texLogo) return;
      const gl = this.gl;
      const uploadImg = this._prepareUploadSource(img);
      gl.bindTexture(gl.TEXTURE_2D, this.texLogo);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, uploadImg);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.generateMipmap(gl.TEXTURE_2D);
      this._applyHighQualityTextureParams(gl, true);
      gl.bindTexture(gl.TEXTURE_2D, null);
      if (state.fx && state.fx.logo && img.width > 0 && img.height > 0) {
        state.fx.logo.aspect = Math.max(0.25, Math.min(4.5, img.width / img.height));
      }
    };
    img.onerror = () => {
      this._logoLoading = false;
      this._lastLogoDataUrl = targetUrl;
    };
    img.src = targetUrl;
  }

  _createShader(type, source, label) {
    const gl = this.gl;
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const log = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(`[AETHER-VJ Shader Compile Error - ${label}]:\n${log}`);
    }
    return shader;
  }

  _createProgram(vsSource, fsSource, label) {
    const gl = this.gl;
    const vs = this._createShader(gl.VERTEX_SHADER, vsSource, `${label}_VS`);
    const fs = this._createShader(gl.FRAGMENT_SHADER, fsSource, `${label}_FS`);
    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    // Shaders can be detached & flagged for deletion immediately after linking
    gl.detachShader(program, vs);
    gl.detachShader(program, fs);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const log = gl.getProgramInfoLog(program);
      gl.deleteProgram(program);
      throw new Error(`[AETHER-VJ Program Link Error - ${label}]:\n${log}`);
    }
    return program;
  }

  _cacheUniforms(program, names) {
    const gl = this.gl;
    const map = {};
    for (let i = 0; i < names.length; i++) {
      const name = names[i];
      map[name] = gl.getUniformLocation(program, name);
    }
    return map;
  }

  _createFBO(w, h) {
    const gl = this.gl;
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);

    gl.bindTexture(gl.TEXTURE_2D, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    return { fbo, texture, width: w, height: h };
  }

  _resizeFBOInPlace(target, w, h) {
    if (!target || (target.width === w && target.height === h)) return;
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    target.width = w;
    target.height = h;
  }

  syncResolution(scaleFactor = 1.0) {
    if (this.contextLost) return;
    const dpr = Math.min(window.devicePixelRatio || 1.0, 2.0);
    const targetW = Math.max(64, Math.floor(this.canvas.clientWidth * dpr * scaleFactor));
    const targetH = Math.max(64, Math.floor(this.canvas.clientHeight * dpr * scaleFactor));

    if (targetW !== this.width || targetH !== this.height) {
      this.width = targetW;
      this.height = targetH;
      this.canvas.width = targetW;
      this.canvas.height = targetH;

      // Resize FBO textures in-place (Zero object allocation / Zero memory leaks)
      this._resizeFBOInPlace(this.fboDeckA, targetW, targetH);
      this._resizeFBOInPlace(this.fboDeckB, targetW, targetH);
      this._resizeFBOInPlace(this.fboFeedback[0], targetW, targetH);
      this._resizeFBOInPlace(this.fboFeedback[1], targetW, targetH);
    }
  }

  _compileGenerator(idx) {
    if (idx < 0 || idx >= GENERATOR_SHADERS.length) return null;
    if (this.generatorPrograms[idx]) return this.generatorPrograms[idx];
    try {
      const prog = this._createProgram(VERTEX_SHADER_SRC, GENERATOR_SHADERS[idx], `Generator_${idx + 1}`);
      const obj = {
        program: prog,
        uniforms: this._cacheUniforms(prog, this._genUniformNames)
      };
      this.generatorPrograms[idx] = obj;
      return obj;
    } catch (err) {
      console.error(`[AETHER-VJ] Failed compiling Generator_${idx + 1}:`, err);
      return null;
    }
  }

  _getGeneratorProgram(idx) {
    if (idx < 0 || idx >= GENERATOR_SHADERS.length) idx = 0;
    return this.generatorPrograms[idx] || this._compileGenerator(idx) || this.generatorPrograms[0];
  }

  _startShaderPrewarm() {
    if (this._prewarmTimer) {
      clearInterval(this._prewarmTimer);
      this._prewarmTimer = null;
    }
    let nextIdx = 0;
    this._prewarmTimer = setInterval(() => {
      if (this.contextLost) return;
      while (nextIdx < GENERATOR_SHADERS.length && this.generatorPrograms[nextIdx]) {
        nextIdx++;
      }
      if (nextIdx >= GENERATOR_SHADERS.length) {
        clearInterval(this._prewarmTimer);
        this._prewarmTimer = null;
        return;
      }
      this._compileGenerator(nextIdx);
      nextIdx++;
    }, 150);
  }

  compileAllGenerators() {
    if (this._prewarmTimer) {
      clearInterval(this._prewarmTimer);
      this._prewarmTimer = null;
    }
    let compiled = 0;
    const failed = [];
    for (let i = 0; i < GENERATOR_SHADERS.length; i++) {
      const ok = this.generatorPrograms[i] || this._compileGenerator(i);
      if (ok) compiled++;
      else failed.push(i);
    }
    return { total: GENERATOR_SHADERS.length, compiled, failed };
  }

  _renderGeneratorPass(genIndex, targetFbo, state) {
    const gl = this.gl;
    const genObj = this._getGeneratorProgram(genIndex) || this.generatorPrograms[0];
    const u = genObj.uniforms;
    const m = state.macros;

    gl.bindFramebuffer(gl.FRAMEBUFFER, targetFbo.fbo);
    gl.viewport(0, 0, this.width, this.height);
    gl.useProgram(genObj.program);

    // Wrap time variables within safe modular period so 8+ hour sessions keep float32 precision
    const safePhaseTime = state.accumulatedPhase % 18000.0;
    const safeRawTime = state.renderTime % 18000.0;

    // Con edge blending la imagen total es más ancha que la ventana: el generador dibuja con esa proporción
    gl.uniform2f(u.uResolution, this.width * this._genAspectFactor, this.height);
    gl.uniform1f(u.uTime, safePhaseTime);
    gl.uniform1f(u.uRawTime, safeRawTime);
    gl.uniform1f(u.uEntropy, state.entropySeed);
    gl.uniform1i(u.uShapeMode, state.shapeMode || 0);
    gl.uniform1i(u.uStyleMode, state.styleMode || 0);
    const effBgFill = (state.bgFillMode === 0) ? (state.bgFillAutoResolved || 1) : (state.bgFillMode || 1);
    gl.uniform1i(u.uBgFillMode, effBgFill);
    gl.uniform1i(u.uLineBeatMode, state.lineBeatMode || 0);
    gl.uniform1i(u.uSweepMode, state.sweepMode || 0);
    gl.uniform1i(u.uWeightMode, state.weightMode || 0);

    // 8 Modulated Macro Uniforms
    gl.uniform1f(u.uSpeed, m.speed.modulated);
    gl.uniform1f(u.uScale, m.scale.modulated);
    gl.uniform1f(u.uComplexity, m.complexity.modulated);
    gl.uniform1f(u.uThickness, m.thickness.modulated);
    gl.uniform1f(u.uRotation, m.rotation.modulated);
    gl.uniform1f(u.uChaos, m.chaos.modulated);
    gl.uniform1f(u.uStrobe, m.strobe.modulated);
    gl.uniform1f(u.uColorShift, m.colorShift.modulated);

    // BPM & Audio FFT
    gl.uniform1f(u.uBeatPhase, state.bpm.beatPhase);
    gl.uniform1f(u.uBarPhase, state.bpm.barPhase);
    gl.uniform1f(u.uBeatPulse, state.bpm.syncPulse);
    gl.uniform3f(u.uAudioFFT, state.audio.bass, state.audio.mid, state.audio.high);
    gl.uniform1f(u.uBeatsPerSec, (state.bpm.value * state.bpm.multiplier) / 60.0);
    gl.uniform1i(u.uSafeStrobe, state.fx.safeStrobe !== false ? 1 : 0);
    gl.uniform1i(u.uCalmColor, state.calmColor !== false ? 1 : 0);
    gl.uniform1f(u.uColorPhase, ((state.colorPhase || 0) + (state.colorOffset || 0)) % 10000.0);

    // Interpolated Cosine Palette Coefficients
    gl.uniform3fv(u.uPalA, this.palA);
    gl.uniform3fv(u.uPalB, this.palB);
    gl.uniform3fv(u.uPalC, this.palC);
    gl.uniform3fv(u.uPalD, this.palD);

    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  renderFrame(state) {
    if (this.contextLost) return;
    const gl = this.gl;

    this.syncResolution(state.resolutionScale);

    // Update interpolated palette vectors in-place
    const palActive = PALETTES[state.paletteActive] || PALETTES[0];
    const palTarget = PALETTES[state.paletteTarget] || palActive;
    interpolatePalette(
      palActive,
      palTarget,
      state.paletteMix,
      this._palTA,
      this._palTB,
      this._palTC,
      this._palTD
    );
    // Limitador de velocidad de color: los coeficientes reales persiguen al objetivo con suavidad,
    // así ningún cambio de paleta (manual, Autopilot o Look) puede dar un salto brusco de color
    const nowMs = performance.now();
    const dtPal = this._lastPalMs ? Math.min(0.1, (nowMs - this._lastPalMs) / 1000) : 0;
    this._lastPalMs = nowMs;
    const tau = state.calmColor !== false ? 2.5 : 0.25;
    const k = this._palInit ? 1 - Math.exp(-dtPal / tau) : 1;
    this._palInit = true;
    for (let i = 0; i < 3; i++) {
      this.palA[i] += (this._palTA[i] - this.palA[i]) * k;
      this.palB[i] += (this._palTB[i] - this.palB[i]) * k;
      this.palC[i] += (this._palTC[i] - this.palC[i]) * k;
      this.palD[i] += (this._palTD[i] - this.palD[i]) * k;
    }

    gl.bindVertexArray(this.quadVao);
    this._genAspectFactor = this._computeGenAspectFactor(state);

    // Frame delta (ticker del texto)
    const dtRender = Math.max(0, Math.min(0.1, state.renderTime - this._lastRenderTime));
    this._lastRenderTime = state.renderTime;
    const isSignage = Boolean(state.signage && state.signage.enabled);

    // PASS 1 & 2: Render Decks (o fondo negro puro en Modo Kiosco Publicidad para ahorrar GPU/CPU)
    if (isSignage) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.fboDeckA.fbo);
      gl.viewport(0, 0, this.width, this.height);
      gl.clearColor(0.0, 0.0, 0.0, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT);
    } else {
      if (state.crossfade < 0.999) {
        this._renderGeneratorPass(state.deckA, this.fboDeckA, state);
      }
      if (state.crossfade > 0.001) {
        this._renderGeneratorPass(state.deckB, this.fboDeckB, state);
      }
    }

    // PASS 3: Crossfade A/B + Ping-Pong Feedback Delay / Trails
    const readIdx = this.feedbackReadIndex;
    const writeIdx = 1 - readIdx;
    const fbRead = this.fboFeedback[readIdx];
    const fbWrite = this.fboFeedback[writeIdx];
    const fbU = this.feedbackProgram.uniforms;

    gl.bindFramebuffer(gl.FRAMEBUFFER, fbWrite.fbo);
    gl.viewport(0, 0, this.width, this.height);
    gl.useProgram(this.feedbackProgram.program);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.fboDeckA.texture);
    gl.uniform1i(fbU.uTexDeckA, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.fboDeckB.texture);
    gl.uniform1i(fbU.uTexDeckB, 1);

    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, fbRead.texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(fbU.uTexPrevFeedback, 2);

    gl.uniform1f(fbU.uCrossfade, isSignage ? 0.0 : state.crossfade);
    gl.uniform1f(fbU.uFeedbackWet, (!isSignage && state.fx.feedback.enabled) ? state.fx.feedback.wet : 0.0);
    gl.uniform1f(fbU.uTime, state.renderTime % 18000.0);
    gl.uniform1f(fbU.uBeatPulse, isSignage ? 0.0 : state.bpm.syncPulse);

    // Capa de vídeo / GIF / foto / cámara
    this._syncMediaTexture();
    const med = state.media;
    const mediaReady = Boolean(this.media && this.media.ready);
    const mediaTarget = (med && med.enabled && mediaReady) ? 1.0 : 0.0;
    this._mediaFade += (mediaTarget - this._mediaFade) * (isSignage ? 0.45 : 0.12);
    if (Math.abs(mediaTarget - this._mediaFade) < 0.004) this._mediaFade = mediaTarget;

    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, this.texMedia);
    gl.uniform1i(fbU.uTexMedia, 3);
    const mediaOpacity = med ? Math.max(0, Math.min(1, Number(med.opacity ?? 1))) : 0;
    gl.uniform1f(fbU.uMediaMix, this._mediaFade * mediaOpacity);
    if (this._mediaFade > 0.003 && med) {
      const mapCfgMedia = state.fx && state.fx.mapping;
      const contentAspect = (mapCfgMedia && mapCfgMedia.ledScalerEnabled)
        ? (Math.max(32, Number(mapCfgMedia.ledWidthPx) || 1024) / Math.max(32, Number(mapCfgMedia.ledHeightPx) || 512))
        : ((this.width * this._genAspectFactor) / Math.max(1, this.height));
      const mediaAspect = this._mediaW / this._mediaH;
      let sx = 1.0, sy = 1.0;
      if (med.fit === 2) {
        // Estirar exacto al ancho × alto (X×Y) del banner LED
        sx = 1.0;
        sy = 1.0;
      } else if (med.fit === 1) {
        // Encajar: se ve el vídeo/foto entero (bandas negras)
        if (mediaAspect > contentAspect) sy = mediaAspect / contentAspect;
        else sx = contentAspect / mediaAspect;
      } else {
        // Llenar: cubre toda la pantalla recortando el sobrante
        if (mediaAspect > contentAspect) sx = contentAspect / mediaAspect;
        else sy = mediaAspect / contentAspect;
      }
      const bz = isSignage ? 0.0 : Math.max(0, Math.min(1, Number(med.beatZoom) || 0));
      gl.uniform1i(fbU.uMediaBlend, isSignage ? 0 : (med.blend || 0));
      gl.uniform1i(fbU.uMediaFx, isSignage ? 0 : (med.fx || 0));
      gl.uniform2f(fbU.uMediaUvScale, sx, sy);
      gl.uniform1i(fbU.uMediaMirror, (!isSignage && med.mirror) ? 1 : 0);
      gl.uniform1f(fbU.uMediaZoom, 1.0 + bz * (0.16 * state.bpm.syncPulse + 0.08 * state.audio.bass));
      gl.uniform2f(fbU.uMediaTexel, 1.0 / this._mediaW, 1.0 / this._mediaH);
      gl.uniform1f(fbU.uMediaAspect, mediaAspect);
      const sgState = state.signage;
      const sgMode = (isSignage && sgState && sgState.transProgress > 0.001) ? (sgState.transModeActive || 0) : 0;
      gl.uniform1i(fbU.uSignageTransMode, sgMode);
      gl.uniform2f(fbU.uSignageTrans, sgMode ? (sgState.transProgress || 0.0) : 0.0, sgMode ? (sgState.transDir || 0.0) : 0.0);
      gl.uniform3f(fbU.uAudioFFT, state.audio.bass, state.audio.mid, state.audio.high);
      gl.uniform3fv(fbU.uPalA, this.palA);
      gl.uniform3fv(fbU.uPalB, this.palB);
      gl.uniform3fv(fbU.uPalC, this.palC);
      gl.uniform3fv(fbU.uPalD, this.palD);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // Swap Feedback Ping-Pong pointer
    this.feedbackReadIndex = writeIdx;

    // PASS 4: Final Post-Processing FX Rack to Screen Framebuffer
    this._syncLogoTexture(state);

    const postU = this.postFxProgram.uniforms;
    const fx = state.fx;
    const logo = fx.logo || {
      enabled: false,
      fxMode: 1,
      scale: 0.44,
      opacity: 0.96,
      backdrop: 0.65,
      pos: 0,
      tint: false,
      aspect: 2.4
    };

    const targetFade = logo.enabled ? 1.0 : 0.0;
    this._logoFadeVal += (targetFade - this._logoFadeVal) * 0.16;
    if (Math.abs(targetFade - this._logoFadeVal) < 0.004) {
      this._logoFadeVal = targetFade;
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.width, this.height);
    gl.clearColor(0.0, 0.0, 0.0, state.bgMode === 'ALPHA' ? 0.0 : 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    let outVpX = 0;
    let outVpY = 0;
    let outVpW = this.width;
    let outVpH = this.height;
    const mapCfg = fx.mapping;
    if (mapCfg && mapCfg.ledScalerEnabled) {
      const screenW = Math.max(64, this.canvas.clientWidth || 1920);
      const screenH = Math.max(64, this.canvas.clientHeight || 1080);
      const scaleToBufX = this.width / screenW;
      const scaleToBufY = this.height / screenH;
      const ledW = Math.max(32, Math.min(8192, Number(mapCfg.ledWidthPx) || 1024));
      const ledH = Math.max(32, Math.min(8192, Number(mapCfg.ledHeightPx) || 512));
      const offX = Number(mapCfg.ledOffsetXPx) || 0;
      const offY = Number(mapCfg.ledOffsetYPx) || 0;
      const isCenter = mapCfg.ledAnchor === 'center';
      const topLeftX = isCenter ? Math.round((screenW - ledW) * 0.5) + offX : offX;
      const topLeftY = isCenter ? Math.round((screenH - ledH) * 0.5) + offY : offY;

      outVpW = Math.max(16, Math.round(ledW * scaleToBufX));
      outVpH = Math.max(16, Math.round(ledH * scaleToBufY));
      outVpX = Math.round(topLeftX * scaleToBufX);
      // En WebGL Y=0 está abajo; convertimos desde la esquina superior izquierda (0,0) de la salida HDMI
      outVpY = Math.round(this.height - (topLeftY * scaleToBufY) - outVpH);
      gl.viewport(outVpX, outVpY, outVpW, outVpH);
    }

    gl.useProgram(this.postFxProgram.program);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fbWrite.texture);
    const needCompositeMip = Boolean(
      isSignage ||
      (mapCfg && (
        mapCfg.ledScalerEnabled ||
        mapCfg.cornerPin ||
        (mapCfg.scaleX ?? 1.0) < 0.99 ||
        (mapCfg.scaleY ?? 1.0) < 0.99 ||
        Math.abs(mapCfg.keystoneX || 0) > 0.005 ||
        Math.abs(mapCfg.keystoneY || 0) > 0.005 ||
        (mapCfg.sliceMode || 0) > 0
      ))
    );
    if (needCompositeMip) {
      gl.generateMipmap(gl.TEXTURE_2D);
      this._applyHighQualityTextureParams(gl, true);
    } else {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
    gl.uniform1i(postU.uTexComposite, 0);

    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.texLogo);
    gl.uniform1i(postU.uTexLogo, 1);

    gl.uniform2f(postU.uResolution, outVpW, outVpH);
    gl.uniform1f(postU.uTime, state.renderTime % 18000.0);
    gl.uniform1f(postU.uBeatPhase, state.bpm.beatPhase);
    gl.uniform1f(postU.uBeatPulse, state.bpm.syncPulse);
    gl.uniform3f(postU.uAudioFFT, state.audio.bass, state.audio.mid, state.audio.high);

    gl.uniform1f(postU.uKaleidoWet, (!isSignage && fx.kaleidoscope.enabled) ? fx.kaleidoscope.wet : 0.0);
    gl.uniform1f(postU.uKaleidoAxes, fx.kaleidoscope.axes);
    gl.uniform1f(postU.uRgbShiftWet, (!isSignage && fx.rgbShift.enabled) ? fx.rgbShift.wet : 0.0);
    gl.uniform1f(postU.uGlitchWet, (!isSignage && fx.glitch.enabled) ? fx.glitch.wet : 0.0);
    gl.uniform1f(postU.uPixelateWet, (!isSignage && fx.pixelate.enabled) ? fx.pixelate.wet : 0.0);

    const eff3dMode = (!isSignage && fx.effect3d && typeof fx.effect3d.mode === 'number') ? fx.effect3d.mode : 0;
    const eff3dAmt = (fx.effect3d && typeof fx.effect3d.amount === 'number') ? fx.effect3d.amount : 0.55;
    gl.uniform1i(postU.uEffect3DMode, eff3dMode);
    gl.uniform1f(postU.uEffect3DAmount, eff3dAmt);

    // Dynamic DJ Logo Uniforms (oculto en modo Publicidad para no tapar los anuncios)
    gl.uniform1f(postU.uLogoEnabled, isSignage ? 0.0 : this._logoFadeVal);
    gl.uniform1i(postU.uLogoFxMode, logo.fxMode || 0);
    gl.uniform1i(postU.uLogoReveal, logo.reveal || 0);
    gl.uniform1f(postU.uLogoScale, logo.scale ?? 0.44);
    gl.uniform1f(postU.uLogoOpacity, logo.opacity ?? 0.96);
    gl.uniform1f(postU.uLogoBackdrop, logo.backdrop ?? 0.65);
    gl.uniform1f(postU.uLogoAspect, logo.aspect || 2.4);
    gl.uniform1i(postU.uLogoPos, logo.pos || 0);
    gl.uniform1i(postU.uLogoTint, logo.tint ? 1 : 0);
    // Compute active palette bright accent color for Logo Neon Halo / Tint
    const acR = Math.min(1.0, Math.max(0.15, this.palA[0] + this.palB[0] * 0.85));
    const acG = Math.min(1.0, Math.max(0.15, this.palA[1] + this.palB[1] * 0.85));
    const acB = Math.min(1.0, Math.max(0.15, this.palA[2] + this.palB[2] * 0.85));
    gl.uniform3f(postU.uLogoAccentCol, acR, acG, acB);

    // Stage Screen Mapping & Multi-Slice Uniforms
    const map = fx.mapping || {
      offsetX: 0.0, offsetY: 0.0, scaleX: 1.0, scaleY: 1.0,
      keystoneX: 0.0, keystoneY: 0.0, sliceMode: 0, sliceCount: 3,
      sliceGap: 0.04, sliceClone: true, showTestGrid: false
    };
    gl.uniform2f(postU.uMapOffset, map.offsetX || 0.0, map.offsetY || 0.0);
    gl.uniform2f(postU.uMapScale, map.scaleX ?? 1.0, map.scaleY ?? 1.0);
    gl.uniform2f(postU.uMapKeystone, map.keystoneX || 0.0, map.keystoneY || 0.0);
    gl.uniform1i(postU.uSliceMode, isSignage ? 0 : (map.sliceMode || 0));
    gl.uniform1i(postU.uSliceCount, map.sliceCount || 3);
    gl.uniform1f(postU.uSliceGap, map.sliceGap ?? 0.04);
    gl.uniform1i(postU.uSliceClone, map.sliceClone !== false ? 1 : 0);
    gl.uniform1i(postU.uMapTestGrid, map.showTestGrid ? 1 : 0);

    // Custom Rectangular Slices (up to 8 active modules packed contiguously) & Slice Outline FX
    const cSlices = Array.isArray(map.customSlices) ? map.customSlices : [];
    this._customSliceRects.fill(0.0);
    let activeCustomCount = 0;
    for (let i = 0; i < cSlices.length && activeCustomCount < 8; i++) {
      const s = cSlices[i];
      if (!s || !s.enabled) continue;
      const w = Math.max(0.0, Number(s.w) || 0);
      const h = Math.max(0.0, Number(s.h) || 0);
      if (w <= 0.005 || h <= 0.005) continue;
      this._customSliceRects[activeCustomCount * 4]     = Math.max(0.0, Math.min(0.98, Number(s.x) || 0));
      this._customSliceRects[activeCustomCount * 4 + 1] = Math.max(0.0, Math.min(0.98, Number(s.y) || 0));
      this._customSliceRects[activeCustomCount * 4 + 2] = Math.min(1.0, w);
      this._customSliceRects[activeCustomCount * 4 + 3] = Math.min(1.0, h);
      activeCustomCount++;
    }
    gl.uniform1i(postU.uCustomSliceCount, Math.max(1, activeCustomCount));
    gl.uniform4fv(postU.uCustomSliceRect, this._customSliceRects);

    const outlineSpd = map.sliceOutlineSpeed ?? 0.50;
    this._outlinePhase = (this._outlinePhase + dtRender * (0.18 + outlineSpd * 1.35)) % 10000.0;
    const activeOutlineMode = isSignage ? 0 : (map.sliceOutlineMode || 0);
    gl.uniform1i(postU.uSliceOutlineMode, activeOutlineMode);
    gl.uniform1f(postU.uSliceOutlineWidth, map.sliceOutlineWidth ?? 0.35);
    gl.uniform1f(postU.uSliceOutlineIntensity, map.sliceOutlineIntensity ?? 0.90);
    gl.uniform1f(postU.uOutlinePhase, this._outlinePhase);
    gl.uniform1i(postU.uSliceOutlineColor, map.sliceOutlineColor || 0);
    gl.uniform1i(postU.uSliceOutlineOnly, (!isSignage && map.sliceOutlineOnly) ? 1 : 0);
    gl.uniform1f(postU.uBeatIndex, Math.floor(state.bpm.totalBeats || 0));

    // Output Master & Photosensitive Safety
    const out = fx.output || { brightness: 1.0, colorTemp: 0.0 };
    gl.uniform1f(postU.uMasterBright, out.brightness ?? 1.0);
    gl.uniform1f(postU.uColorTemp, out.colorTemp || 0.0);
    gl.uniform1i(postU.uSafeStrobe, fx.safeStrobe !== false ? 1 : 0);

    gl.uniform1f(postU.uFlash, (!isSignage && fx.flashMomentary) ? 1.0 : 0.0);
    gl.uniform1f(postU.uInvert, (!isSignage && fx.invertKill) ? 1.0 : 0.0);
    gl.uniform1f(postU.uMonochrome, (!isSignage && fx.bwMonochrome) ? 1.0 : 0.0);
    gl.uniform1f(postU.uBlackout, fx.blackout ? 1.0 : 0.0);
    gl.uniform1f(postU.uStrobeBurst, (!isSignage && fx.strobeBurst) ? 1.0 : 0.0);
    const bgModeInt = state.bgMode === 'ALPHA' ? 1 : (state.bgMode === 'CHROMA' ? 2 : 0);
    gl.uniform1i(postU.uBgMode, bgModeInt);

    // Corner-pin por proyector
    const pinOn = Boolean(map.cornerPin);
    gl.uniform1i(postU.uCornerOn, pinOn ? 1 : 0);
    if (pinOn) {
      this._updateCornerMatrix(map.corners, this._cornerCache0, this._cornerMat0);
      this._updateCornerMatrix(map.corners2 || map.corners, this._cornerCache1, this._cornerMat1);
      gl.uniformMatrix3fv(postU.uCornerH0, false, this._cornerMat0);
      gl.uniformMatrix3fv(postU.uCornerH1, false, this._cornerMat1);
    }

    // Edge blending
    const eb = fx.edgeBlend || { mode: 0, overlap: 0.15, gamma: 2.2, curve: 2.0 };
    gl.uniform1i(postU.uEdgeMode, eb.mode || 0);
    gl.uniform1f(postU.uEdgeOverlap, eb.overlap ?? 0.15);
    gl.uniform1f(postU.uEdgeGamma, eb.gamma ?? 2.2);
    gl.uniform1f(postU.uEdgeCurve, eb.curve ?? 2.0);

    // Máscaras negras
    const masks = Array.isArray(map.masks) ? map.masks : [];
    for (let i = 0; i < 4; i++) {
      const mk = masks[i];
      const on = mk && mk.enabled;
      this._maskRects[i * 4] = on ? Number(mk.x) || 0 : 0;
      this._maskRects[i * 4 + 1] = on ? Number(mk.y) || 0 : 0;
      this._maskRects[i * 4 + 2] = on ? Math.max(0, Number(mk.w) || 0) : 0;
      this._maskRects[i * 4 + 3] = on ? Math.max(0, Number(mk.h) || 0) : 0;
      this._maskFeather[i] = on ? Math.max(0.0005, Number(mk.feather) || 0.01) : 0.001;
    }
    gl.uniform4fv(postU.uMaskRect, this._maskRects);
    gl.uniform1fv(postU.uMaskFeather, this._maskFeather);

    // Texto en pantalla
    const txt = state.text;
    this._syncTextTexture(state);
    const hasText = Boolean(!isSignage && txt && txt.enabled && String(txt.content || '').trim().length > 0);
    const textTarget = hasText ? 1.0 : 0.0;
    this._textFade += (textTarget - this._textFade) * 0.14;
    if (Math.abs(textTarget - this._textFade) < 0.004) this._textFade = textTarget;
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.texText);
    gl.uniform1i(postU.uTexText, 2);
    gl.uniform1f(postU.uTextEnabled, this._textFade);
    if (txt && this._textFade > 0.004) {
      const tScale = Math.max(0.08, Math.min(1.2, Number(txt.scale) || 0.5));
      const textWidthUnits = Math.max(0.05, 0.42 * tScale * this._textAspect * 1.35);
      const viewW = (this.width * this._genAspectFactor) / Math.max(1, this.height);
      const screensPerSec = 0.04 + Math.max(0.05, Math.min(1, Number(txt.scrollSpeed) || 0.5)) * 0.36;
      this._textScroll = (this._textScroll + dtRender * screensPerSec * viewW / textWidthUnits) % 1000.0;
      gl.uniform1i(postU.uTextFx, txt.fxMode || 0);
      gl.uniform1i(postU.uTextReveal, txt.reveal || 0);
      gl.uniform1f(postU.uTextScale, tScale);
      gl.uniform1f(postU.uTextOpacity, txt.opacity ?? 1.0);
      gl.uniform1f(postU.uTextBackdrop, txt.backdrop ?? 0.4);
      gl.uniform1f(postU.uTextAspect, this._textAspect);
      gl.uniform1i(postU.uTextPos, txt.pos || 0);
      gl.uniform1i(postU.uTextColorMode, txt.colorMode || 0);
      gl.uniform1f(postU.uTextScroll, this._textScroll);
    }

    gl.drawArrays(gl.TRIANGLES, 0, 6);

    // ZONA 2 INDEPENDIENTE (mismo HDMI, coordenadas X, Y, Ancho, Alto en píxeles)
    const sg2 = state.signage2;
    if (this.media2 && (!isSignage || !sg2 || !sg2.enabled)) {
      this.media2.sync();
      this._media2Fade = 0.0;
    }
    if (isSignage && sg2 && sg2.enabled && this.signageZoneProgram && this.texMedia2) {
      this._syncMediaTextureObj(this.media2, this.texMedia2, (w, h) => {
        this._media2W = w;
        this._media2H = h;
      });
      const med2 = state.media2;
      const media2Ready = Boolean(this.media2 && this.media2.ready);
      const media2Target = (med2 && med2.enabled && media2Ready) ? 1.0 : 0.0;
      this._media2Fade += (media2Target - this._media2Fade) * 0.45;
      if (Math.abs(media2Target - this._media2Fade) < 0.004) this._media2Fade = media2Target;

      const screenW = Math.max(64, this.canvas.clientWidth || 1920);
      const screenH = Math.max(64, this.canvas.clientHeight || 1080);
      const scaleX2 = this.width / screenW;
      const scaleY2 = this.height / screenH;
      const z2W = Math.max(32, Math.min(8192, Number(sg2.width) || 512));
      const z2H = Math.max(32, Math.min(8192, Number(sg2.height) || 256));
      const z2X = Math.max(0, Math.min(8192, Number(sg2.x) || 0));
      const z2Y = Math.max(0, Math.min(8192, Number(sg2.y) || 0));

      const z2VpW = Math.max(16, Math.round(z2W * scaleX2));
      const z2VpH = Math.max(16, Math.round(z2H * scaleY2));
      const z2VpX = Math.round(z2X * scaleX2);
      const z2VpY = Math.round(this.height - (z2Y * scaleY2) - z2VpH);

      const contentAspect2 = z2W / z2H;
      const mediaAspect2 = this._media2W / Math.max(1, this._media2H);
      let sx2 = 1.0;
      let sy2 = 1.0;
      const fit2 = Number(sg2.fit) || 0;
      if (fit2 === 2) {
        sx2 = 1.0;
        sy2 = 1.0;
      } else if (fit2 === 1) {
        if (mediaAspect2 > contentAspect2) sy2 = mediaAspect2 / contentAspect2;
        else sx2 = contentAspect2 / mediaAspect2;
      } else {
        if (mediaAspect2 > contentAspect2) sx2 = contentAspect2 / mediaAspect2;
        else sy2 = mediaAspect2 / contentAspect2;
      }

      const z2U = this.signageZoneProgram.uniforms;
      const sg2Mode = (sg2.transProgress > 0.001) ? (sg2.transModeActive || 0) : 0;
      const media2Opacity = med2 ? Math.max(0, Math.min(1, Number(med2.opacity ?? 1))) : 0;

      gl.enable(gl.SCISSOR_TEST);
      gl.scissor(z2VpX, z2VpY, z2VpW, z2VpH);
      gl.viewport(z2VpX, z2VpY, z2VpW, z2VpH);
      gl.useProgram(this.signageZoneProgram.program);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.texMedia2);
      gl.uniform1i(z2U.uTexMedia, 0);
      gl.uniform1f(z2U.uMediaMix, this._media2Fade * media2Opacity);
      gl.uniform2f(z2U.uUvScale, sx2, sy2);
      gl.uniform1i(z2U.uTransMode, sg2Mode);
      gl.uniform2f(z2U.uTrans, sg2Mode ? (sg2.transProgress || 0.0) : 0.0, sg2Mode ? (sg2.transDir || 0.0) : 0.0);
      gl.uniform1f(z2U.uMasterBright, out.brightness ?? 1.0);
      gl.uniform1f(z2U.uColorTemp, out.colorTemp || 0.0);
      gl.uniform1f(z2U.uBlackout, fx.blackout ? 1.0 : 0.0);
      gl.uniform1i(z2U.uMapTestGrid, map.showTestGrid ? 1 : 0);
      gl.uniform2f(z2U.uResolution, z2VpW, z2VpH);
      gl.uniform1i(z2U.uBgMode, bgModeInt);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      gl.disable(gl.SCISSOR_TEST);
      gl.viewport(0, 0, this.width, this.height);
    }

    gl.bindVertexArray(null);
  }
}


// ==================== MODULE: js/engine/audioAnalyzer.js ====================
/**
 * AETHER-VJ: Web Audio API Real-Time FFT Analyzer & Techno Line-Check Simulator
 * Extracts normalized Bass (20-160Hz), Mid (160-2000Hz), and High (2000-16000Hz) envelopes.
 */
class AudioAnalyzer {
  constructor(state) {
    this.state = state;
    this.audioCtx = null;
    this.analyser = null;
    this.sourceNode = null;
    this.mediaStream = null;
    this.fftData = null;
    this.isListening = false;
  }

  async enableMicrophone(deviceId = 'default') {
    try {
      this.stopMicrophone();

      const constraints = {
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
          ...(deviceId && deviceId !== 'default' ? { deviceId: { exact: deviceId } } : {})
        },
        video: false
      };

      this.mediaStream = await navigator.mediaDevices.getUserMedia(constraints);

      if (!this.audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        this.audioCtx = new AudioContextClass();
      }
      if (this.audioCtx.state === 'suspended') {
        await this.audioCtx.resume();
      }

      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.72;

      this.sourceNode = this.audioCtx.createMediaStreamSource(this.mediaStream);
      this.sourceNode.connect(this.analyser);

      this.fftData = new Uint8Array(this.analyser.frequencyBinCount);
      this.isListening = true;
      this.state.audio.enabled = true;
      this.state.audio.simMode = false;
      return true;
    } catch (err) {
      console.warn('[AETHER-VJ] Microphone / Line-In access denied or unavailable, switching to BPM Synth Sim:', err);
      // Fallback to Internal BPM Techno Envelope Simulator so audio reactivity still works
      this.enableSimMode();
      return false;
    }
  }

  enableSimMode() {
    this.stopMicrophone();
    this.state.audio.enabled = true;
    this.state.audio.simMode = true;
  }

  stopMicrophone() {
    if (this.sourceNode) {
      try { this.sourceNode.disconnect(); } catch (_) {}
      this.sourceNode = null;
    }
    if (this.mediaStream) {
      this.mediaStream.getTracks().forEach((t) => t.stop());
      this.mediaStream = null;
    }
    this.isListening = false;
    this.state.audio.enabled = false;
    this.state.audio.simMode = false;
    this.state.audio.bass = 0.0;
    this.state.audio.mid = 0.0;
    this.state.audio.high = 0.0;
  }

  async listAudioDevices() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) {
      return [];
    }
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      return devices.filter((d) => d.kind === 'audioinput');
    } catch (_) {
      return [];
    }
  }

  update(dt) {
    const audio = this.state.audio;
    if (!audio.enabled) {
      audio.bass *= 0.85;
      audio.mid *= 0.85;
      audio.high *= 0.85;
      return;
    }

    const gain = audio.gain * audio.reactivityAmount;

    if (audio.simMode) {
      // Internal Festival Techno FFT Envelope Simulator synced to BPM
      const beatPhase = this.state.bpm.beatPhase;
      const barPhase = this.state.bpm.barPhase;
      const t = this.state.renderTime;

      // 4/4 Sub-Bass Kick on every beat
      const kickEnv = Math.pow(Math.max(0.0, 1.0 - beatPhase * 2.6), 2.2);
      // Off-beat 909 Open Hi-Hat (peaks at beatPhase = 0.5)
      const hatPhase = (beatPhase + 0.5) % 1.0;
      const hatEnv = Math.pow(Math.max(0.0, 1.0 - hatPhase * 3.5), 2.0) * 0.85;
      // 16th-note Acid Mid-Arpeggio
      const sixteenth = (beatPhase * 4.0) % 1.0;
      const midEnv = Math.pow(Math.max(0.0, 1.0 - sixteenth * 2.2), 1.8) * (0.45 + 0.45 * Math.sin(barPhase * 6.283 + t));

      audio.bass = Math.min(1.0, kickEnv * gain);
      audio.mid = Math.min(1.0, midEnv * gain);
      audio.high = Math.min(1.0, hatEnv * gain);
      return;
    }

    if (this.isListening && this.analyser && this.fftData) {
      this.analyser.getByteFrequencyData(this.fftData);

      // Assuming ~48kHz sample rate, 1024 FFT => ~46.8Hz per bin (512 bins)
      // Bass: bins 1..5 (~46Hz - 230Hz)
      let bassSum = 0;
      for (let i = 1; i <= 5; i++) bassSum += this.fftData[i];
      const rawBass = (bassSum / (5 * 255)) * gain;

      // Mid: bins 6..42 (~280Hz - 2000Hz)
      let midSum = 0;
      for (let i = 6; i <= 42; i++) midSum += this.fftData[i];
      const rawMid = (midSum / (37 * 255)) * gain * 1.25;

      // High: bins 43..180 (~2000Hz - 8500Hz)
      let highSum = 0;
      for (let i = 43; i <= 180; i++) highSum += this.fftData[i];
      const rawHigh = (highSum / (138 * 255)) * gain * 1.6;

      // Fast attack, smooth release envelope follower
      const attack = Math.min(1.0, dt * 28.0);
      const release = Math.min(1.0, dt * 8.5);

      audio.bass += (rawBass - audio.bass) * (rawBass > audio.bass ? attack : release);
      audio.mid += (rawMid - audio.mid) * (rawMid > audio.mid ? attack : release);
      audio.high += (rawHigh - audio.high) * (rawHigh > audio.high ? attack : release);

      audio.bass = Math.min(1.0, Math.max(0.0, audio.bass));
      audio.mid = Math.min(1.0, Math.max(0.0, audio.mid));
      audio.high = Math.min(1.0, Math.max(0.0, audio.high));
    }
  }
}


// ==================== MODULE: js/engine/autopilotBrain.js ====================
/**
 * AETHER-VJ: 8-Hour Autonomous State Machine ("THE AUTOPILOT BRAIN"),
 * Master BPM Rhythm Clock & 8-Channel Multi-Wave LFO Modulator.
 */


const MORPH_FX_KEYS = ['kaleidoscope', 'rgbShift', 'feedback', 'glitch', 'pixelate'];

function smooth01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}
class AutopilotBrain {
  constructor(state) {
    this.state = state;
    // Target macro base values for smooth organic drift during Autopilot transitions
    this.macroBaseTargets = {};
    for (const def of MACRO_DEFS) {
      this.macroBaseTargets[def.key] = state.macros[def.key].base;
    }
    // Transición de Look en curso (fundido de N compases) y la que espera al próximo beat
    this.pendingMorph = null;
    this.morph = null;
  }

  /**
   * Programa una transición completa hacia un Look guardado durante `bars` compases.
   * Empieza en el próximo beat para que caiga a ritmo.
   */
  queueLookMorph(preset, bars) {
    if (!preset) return;
    this.pendingMorph = { preset, bars: Math.max(1, Number(bars) || 4) };
  }

  _beginLookMorph(p, bars) {
    const st = this.state;
    const beatsPerSec = Math.max(0.5, (st.bpm.value * st.bpm.multiplier) / 60.0);
    const duration = Math.max(0.5, (bars * 4) / beatsPerSec);

    // 1. Valores de partida (antes de que el cambio de escena los aleatorice)
    const fromMacros = {};
    for (const def of MACRO_DEFS) fromMacros[def.key] = st.macros[def.key].base;
    const fromFx = {};
    for (const k of MORPH_FX_KEYS) {
      const f = st.fx[k];
      fromFx[k] = f && f.enabled ? f.wet : 0;
    }
    const from3d = st.fx.effect3d ? { ...st.fx.effect3d } : { mode: 0, amount: 0.55 };

    // 2. Comportamiento del Autopilot del Look
    if (p.autopilot) {
      st.autopilot.enabled = Boolean(p.autopilot.enabled);
      if (p.autopilot.mode) st.autopilot.mode = p.autopilot.mode;
      if (p.autopilot.pool) st.autopilotBankPool = p.autopilot.pool;
      if (p.autopilot.triggerUnit) st.autopilot.triggerUnit = p.autopilot.triggerUnit;
      if (p.autopilot.triggerBars) st.autopilot.triggerBars = p.autopilot.triggerBars;
      if (p.autopilot.triggerSeconds) st.autopilot.triggerSeconds = p.autopilot.triggerSeconds;
    }

    // 3. Fundido del visual (A/B) con la duración exacta de los compases
    if (typeof p.gen === 'number' && GENERATORS[p.gen]) {
      this.triggerNextScene(p.gen);
    }
    st.crossfadeDuration = duration;

    // 4. Paleta (avanza junto al crossfade)
    if (typeof p.palette === 'number' && PALETTES[p.palette]) {
      st.paletteActive = st.paletteTarget;
      st.paletteTarget = p.palette;
      st.paletteMix = 0.0;
    }
    if (typeof p.autoRotatePalette === 'boolean') st.autoRotatePalette = p.autoRotatePalette;

    // 5. Formas de onda de los LFO y rutas de audio cambian al momento; los valores se funden
    const toMacros = {};
    for (const def of MACRO_DEFS) {
      const src = p.macros ? p.macros[def.key] : null;
      const m = st.macros[def.key];
      toMacros[def.key] = src && typeof src.base === 'number' ? src.base : fromMacros[def.key];
      if (src) {
        if (src.lfoWave) m.lfoWave = src.lfoWave;
        if (typeof src.lfoDepth === 'number') m.lfoDepth = src.lfoDepth;
        if (typeof src.lfoRate === 'number') m.lfoRate = src.lfoRate;
        if (src.audioBand) m.audioBand = src.audioBand;
        if (typeof src.audioAmount === 'number') m.audioAmount = src.audioAmount;
      }
      // Deshace la aleatorización del cambio de escena: partimos del valor actual
      m.base = fromMacros[def.key];
    }

    // 6. Efectos: los que se encienden entran desde 0, los que se apagan se desvanecen
    const toFx = {};
    for (const k of MORPH_FX_KEYS) {
      const target = p.fx && p.fx[k] ? p.fx[k] : null;
      const f = st.fx[k];
      toFx[k] = target && target.enabled ? (target.wet ?? f.wet) : 0;
      if (target && typeof target.axes === 'number') f.axes = target.axes;
      f.enabled = fromFx[k] > 0.001 || toFx[k] > 0.001;
      f.wet = fromFx[k];
    }

    this.morph = {
      preset: p,
      elapsed: 0,
      duration,
      fromMacros,
      toMacros,
      fromFx,
      toFx,
      from3d,
      to3d: p.effect3d ? { mode: p.effect3d.mode || 0, amount: p.effect3d.amount ?? 0.55 } : from3d,
      discreteApplied: false
    };
  }

  _applyMorphDiscrete(p) {
    const st = this.state;
    if (typeof p.shapeMode === 'number') st.shapeMode = p.shapeMode;
    if (typeof p.styleMode === 'number') st.styleMode = p.styleMode;
    if (typeof p.weightMode === 'number') st.weightMode = p.weightMode;
    if (typeof p.sweepMode === 'number') st.sweepMode = p.sweepMode;
    if (typeof p.pureFlatBypassFx === 'boolean') st.pureFlatBypassFx = p.pureFlatBypassFx;
  }

  _updateLookMorph(dt) {
    const mo = this.morph;
    if (!mo) return;
    const st = this.state;
    mo.elapsed += dt;
    const raw = Math.min(1, mo.elapsed / mo.duration);
    const t = smooth01(raw);

    for (const def of MACRO_DEFS) {
      const k = def.key;
      const v = mo.fromMacros[k] + (mo.toMacros[k] - mo.fromMacros[k]) * t;
      st.macros[k].base = v;
      this.macroBaseTargets[k] = v;
    }
    for (const k of MORPH_FX_KEYS) {
      st.fx[k].wet = mo.fromFx[k] + (mo.toFx[k] - mo.fromFx[k]) * t;
    }

    // 3D: si cambia de modo, baja a plano en la primera mitad y sube el nuevo en la segunda
    if (!st.fx.effect3d) st.fx.effect3d = { mode: 0, amount: 0.55 };
    if (mo.from3d.mode === mo.to3d.mode) {
      st.fx.effect3d.amount = mo.from3d.amount + (mo.to3d.amount - mo.from3d.amount) * t;
    } else if (raw < 0.5) {
      st.fx.effect3d.mode = mo.from3d.mode;
      st.fx.effect3d.amount = Math.max(0.1, mo.from3d.amount * (1 - smooth01(raw * 2)));
    } else {
      st.fx.effect3d.mode = mo.to3d.mode;
      st.fx.effect3d.amount = Math.max(0.1, mo.to3d.amount * smooth01((raw - 0.5) * 2));
    }

    if (!mo.discreteApplied && raw >= 0.5) {
      mo.discreteApplied = true;
      this._applyMorphDiscrete(mo.preset);
    }

    if (raw >= 1) {
      const p = mo.preset;
      for (const def of MACRO_DEFS) {
        st.macros[def.key].base = mo.toMacros[def.key];
        this.macroBaseTargets[def.key] = mo.toMacros[def.key];
      }
      for (const k of MORPH_FX_KEYS) {
        const target = p.fx && p.fx[k] ? p.fx[k] : null;
        if (target) {
          st.fx[k].enabled = Boolean(target.enabled);
          if (typeof target.wet === 'number') st.fx[k].wet = target.wet;
        } else {
          st.fx[k].enabled = mo.toFx[k] > 0.001;
        }
      }
      st.fx.effect3d.mode = mo.to3d.mode;
      st.fx.effect3d.amount = mo.to3d.amount;
      this.morph = null;
    }
  }

  /**
   * Smooth 1D Perlin-like multi-sine procedural noise (non-repeating prime ratios)
   */
  _proceduralNoise1D(x) {
    return (
      Math.sin(x * 1.0) * 0.45 +
      Math.sin(x * 2.3183 + 1.7) * 0.30 +
      Math.sin(x * 4.7321 + 4.1) * 0.15 +
      Math.cos(x * 7.1937 + 2.8) * 0.10
    );
  }

  /**
   * Evaluates the selected LFO waveform in range [-1.0, +1.0]
   */
  _evaluateLfoWave(waveType, time, rate, phaseOffset, bpmState, speedMult) {
    if (waveType === 'OFF') return 0.0;

    const effectiveFreq = (0.04 + rate * 0.85) * speedMult;
    const phase = time * effectiveFreq + phaseOffset;

    switch (waveType) {
      case 'SINE':
        return Math.sin(phase * Math.PI * 2.0);

      case 'TRI': {
        const f = ((phase % 1.0) + 1.0) % 1.0;
        return f < 0.5 ? (f * 4.0 - 1.0) : (3.0 - f * 4.0);
      }

      case 'PERLIN':
        return this._proceduralNoise1D(phase * 2.2 + phaseOffset * 5.0);

      case 'STEP': {
        // Beat-synchronized stepped sequencer
        const stepDiv = rate > 0.65 ? 4.0 : (rate > 0.35 ? 2.0 : 1.0);
        const stepIndex = Math.floor((bpmState.totalBeats + bpmState.beatPhase) * stepDiv + phaseOffset * 8.0);
        const h = Math.sin(stepIndex * 127.1 + phaseOffset * 311.7) * 43758.5453;
        const norm = h - Math.floor(h);
        return norm * 2.0 - 1.0;
      }

      default:
        return 0.0;
    }
  }

  /**
   * Tap Tempo handler: averages last 4 taps
   */
  registerTapTempo() {
    const now = performance.now();
    const taps = this.state.bpm.lastTapTimes;

    if (taps.length > 0 && now - taps[taps.length - 1] > 2500) {
      taps.length = 0;
    }
    taps.push(now);
    if (taps.length > 5) taps.shift();

    if (taps.length >= 2) {
      let sumIntervals = 0;
      for (let i = 1; i < taps.length; i++) {
        sumIntervals += taps[i] - taps[i - 1];
      }
      const avgMs = sumIntervals / (taps.length - 1);
      const computedBpm = Math.round((60000 / avgMs) * 10) / 10;
      this.state.bpm.value = Math.min(220, Math.max(60, computedBpm));
    }
  }

  /**
   * Devuelve la lista de IDs de loops activos según la familia seleccionada en el Piloto Automático
   */
  _getAllowedGenerators() {
    const bankPool = this.state.autopilotBankPool || 'ALL';
    const WIZ_POOLS = {
      WIZ_TECHNO: [50, 55, 57, 58, 60, 68, 69, 70, 72, 73, 74, 76, 77, 79, 80, 81, 82, 84, 85, 87, 88, 89, 90, 94, 95, 96, 97, 98, 99, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 113, 117, 118, 119, 120, 122, 128, 129, 130, 136, 137, 138, 140, 141, 184, 185, 188, 191, 53, 52, 24, 25, 27, 29, 0, 2, 6, 9, 12, 46, 47],
      WIZ_COLOR:  [48, 49, 51, 54, 64, 65, 66, 67, 70, 71, 72, 75, 78, 79, 80, 82, 86, 90, 92, 93, 96, 100, 101, 102, 103, 112, 113, 114, 115, 116, 118, 119, 144, 145, 146, 147, 148, 149, 150, 151, 168, 170, 176, 177, 178, 199, 4, 5, 7, 16, 17, 18, 22, 26, 30, 31, 40, 45],
      WIZ_CHILL:  [48, 51, 52, 56, 61, 62, 64, 65, 66, 91, 92, 94, 97, 99, 100, 101, 105, 106, 108, 114, 115, 116, 117, 152, 153, 154, 162, 164, 166, 168, 171, 178, 32, 33, 34, 35, 36, 37, 38, 39, 17, 20, 23, 41, 42],
      WIZ_LOGO:   [41, 40, 45, 47, 48, 50, 52, 57, 58, 104, 105, 107, 109, 121, 126, 143, 159, 185, 32, 33, 37, 0, 1, 18, 21, 24, 29],
      WIZ_LINES_BEAT: [2, 8, 9, 10, 13, 14, 15, 19, 104, 105, 106, 107, 108, 109, 110, 111, 122, 126, 130, 141, 172],
      WIZ_NEON_LASER: [120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143],
      WIZ_DOTS_SPARKS: [112, 113, 114, 115, 116, 117, 118, 119, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167],
      WIZ_PRISMS_KLD: [144, 145, 146, 147, 148, 149, 150, 151, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199]
    };
    const EXTRA_STUDIO_BANKS = new Set(['NEO', 'LAS', 'CYB', 'PRZ', 'DOT', 'STR', 'WAV', 'KLD', 'ARC', 'OPT2']);
    return GENERATORS.filter((g) => {
      if (WIZ_POOLS[bankPool]) return WIZ_POOLS[bankPool].includes(g.id);
      if (EXTRA_STUDIO_BANKS.has(bankPool)) return g.bank === bankPool;
      if (bankPool === 'PRO') return g.bank === 'PRO';
      if (bankPool === 'HOLO') return g.bank === 'HOLO';
      if (bankPool === 'ART') return g.bank === 'ART';
      if (bankPool === 'TUN') return g.bank === 'TUN';
      if (bankPool === 'OPT') return g.bank === 'OPT';
      if (bankPool === 'FLX') return g.bank === 'FLX';
      if (bankPool === 'PIX') return g.bank === 'PIX';
      if (bankPool === 'RIG') return g.bank === 'RIG';
      if (bankPool === 'SPK') return g.bank === 'SPK';
      if (bankPool === 'PRO_MIX') {
        return EXTRA_STUDIO_BANKS.has(g.bank) || g.bank === 'PRO' || g.bank === 'HOLO' || g.bank === 'ART' || g.bank === 'TUN' || g.bank === 'OPT' || g.bank === 'FLX' || g.bank === 'PIX' || g.bank === 'RIG' || g.bank === 'SPK' || g.bank === 'SPC' || [4, 17, 33, 37].includes(g.id);
      }
      if (bankPool === 'FLAT_GEO_KIN') return !EXTRA_STUDIO_BANKS.has(g.bank) && g.bank !== 'SPC' && g.bank !== 'PRO' && g.bank !== 'HOLO' && g.bank !== 'ART' && g.bank !== 'TUN' && g.bank !== 'OPT' && g.bank !== 'FLX' && g.bank !== 'PIX' && g.bank !== 'RIG' && g.bank !== 'SPK';
      if (bankPool === 'FLT') return g.bank === 'FLT';
      if (bankPool === 'MIN') return g.bank === 'MIN';
      if (bankPool === 'MOT') return g.bank === 'MOT';
      if (bankPool === 'KIN') return g.bank === 'KIN';
      if (bankPool === 'GEO') return g.bank === 'GEO';
      if (bankPool === 'SPC') return g.bank === 'SPC';
      return true;
    }).map((g) => g.id);
  }

  /**
   * Comprueba si TODAS las opciones de modificadores están en modo 🤖 AUTO
   */
  areAllAutoModsActive() {
    const st = this.state;
    const am = st.autoMods;
    if (!am) return false;
    return Boolean(
      st.autopilot.enabled &&
      st.autoRotatePalette &&
      am.shape &&
      am.style &&
      am.weight &&
      am.sweep &&
      am.effect3d &&
      am.postFx &&
      am.logoFx &&
      am.textFx &&
      am.mediaFx
    );
  }

  /**
   * Activa o desactiva "🤖 PONER TODO EN AUTO" con un solo clic (Modo Director de Arte:
   * cero RGB shifts, cero estrobos raros, cero blur sucio por feedback).
   */
  setAllAutoMods(enable) {
    const st = this.state;
    const on = Boolean(enable);
    if (!st.autoMods) st.autoMods = {};
    const am = st.autoMods;
    if (on) {
      st.autopilot.enabled = true;
      st.autopilot.lfoMasterEnabled = true;
      st.calmColor = true;
      if (st.fx) {
        st.fx.safeStrobe = true;
        if (st.fx.rgbShift) st.fx.rgbShift.enabled = false;
        if (st.fx.glitch) st.fx.glitch.enabled = false;
        if (st.fx.pixelate) st.fx.pixelate.enabled = false;
        if (st.fx.feedback) st.fx.feedback.enabled = false;
        if (st.fx.kaleidoscope) st.fx.kaleidoscope.enabled = false;
      }
      if (st.macros && st.macros.strobe) {
        st.macros.strobe.base = 0.0;
        st.macros.strobe.modulated = 0.0;
        st.macros.strobe.lfoWave = 'OFF';
        this.macroBaseTargets.strobe = 0.0;
      }
      if (st.autopilotBankPool === 'FLT' || st.autopilotBankPool === 'PRO') {
        st.autopilotBankPool = 'ALL';
      }
    }
    st.autoRotatePalette = on;
    am.shape = on;
    am.style = on;
    am.weight = on;
    am.sweep = on;
    am.effect3d = on;
    am.postFx = on;
    am.logoFx = on;
    am.textFx = on;
    am.mediaFx = on;
  }

  /**
   * Avanza al siguiente valor cada opción que tenga su botón "🤖 AUTO" activado,
   * respetando las reglas del Director de Arte (sin apilar 3D sobre loops 3D, sin rgbShift/blur destructivo).
   */
  stepAutoModifiers(forceManual = false) {
    const st = this.state;
    const am = st.autoMods || {};
    const activeGen = st.crossfade >= 0.5 ? st.deckB : st.deckA;
    const isProGen = activeGen >= 48;
    const is3dGen = isProGen || (activeGen >= 24 && activeGen <= 31);

    // 1. Figura Geométrica (0..5)
    if (am.shape) {
      st.shapeMode = (st.shapeMode + 1) % SHAPE_MODES.length;
    }

    // 2. Acabado Visual (0..3) — En loops PRO mantenemos siempre 0 (Normal de Estudio)
    if (am.style) {
      if (isProGen) {
        st.styleMode = 0;
      } else {
        st.styleMode = (st.styleMode + 1) % STYLE_MODES.length;
        if (st.styleMode === 1 && !am.postFx) {
          st.fx.kaleidoscope.enabled = false;
          st.fx.rgbShift.enabled = false;
          st.fx.feedback.enabled = false;
          st.fx.glitch.enabled = false;
          st.fx.pixelate.enabled = false;
        }
      }
    }

    // 3. Grosor Dinámico de Línea (0..3)
    if (am.weight) {
      st.weightMode = (st.weightMode + 1) % WEIGHT_MODES.length;
    }

    // 4. Barrido de Escenario (0..5) — Quita y Pon natural para no saturar nunca la imagen
    if (am.sweep) {
      if (isProGen || (activeGen >= 8 && activeGen <= 15)) {
        st.sweepMode = 0;
      } else if (st.sweepMode !== 0) {
        st.sweepMode = 0;
      } else if (Math.random() < 0.35) {
        st.sweepMode = 1 + Math.floor(Math.random() * 5);
      } else {
        st.sweepMode = 0;
      }
    }

    // 5. Efecto 3D en Vivo (0..3) — Nunca apilar deformación 3D encima de loops que ya son 3D/PRO
    if (am.effect3d) {
      if (!st.fx.effect3d) st.fx.effect3d = { mode: 0, amount: 0.55 };
      if (is3dGen) {
        st.fx.effect3d.mode = 0;
      } else {
        st.fx.effect3d.mode = (st.fx.effect3d.mode + 1) % EFFECT_3D_MODES.length;
        if (st.fx.effect3d.mode > 0) {
          st.fx.effect3d.amount = Math.round((0.40 + Math.random() * 0.30) * 100) / 100;
        }
      }
    }

    // 6. Post-FX limpio de estudio (3 pasos: Limpio -> Espejo 2X sutil solo en 2D -> Limpio)
    if (am.postFx) {
      am.postFxStep = ((am.postFxStep || 0) + 1) % 3;
      const step = am.postFxStep;
      st.fx.kaleidoscope.enabled = false;
      st.fx.rgbShift.enabled = false;
      st.fx.feedback.enabled = false;
      st.fx.glitch.enabled = false;
      st.fx.pixelate.enabled = false;

      if (step === 1 && !is3dGen) {
        st.pureFlatBypassFx = false;
        st.fx.kaleidoscope.enabled = true;
        st.fx.kaleidoscope.axes = 2;
        st.fx.kaleidoscope.wet = 0.50;
      } else {
        st.pureFlatBypassFx = true;
      }
    }

    // 7. Efecto Dinámico del Logo DJ (sin Neón+Glitch aleatorio si estamos en Director de Arte)
    if (am.logoFx && st.fx.logo) {
      const safeLogoModes = [0, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11];
      const nextIdx = (safeLogoModes.indexOf(st.fx.logo.fxMode) + 1) % safeLogoModes.length;
      st.fx.logo.fxMode = safeLogoModes[nextIdx];
    }

    // 8. Efecto del Texto (evitar Glitch RGB en automático)
    if (am.textFx && st.text) {
      const safeTextModes = [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13];
      const nextIdx = (safeTextModes.indexOf(st.text.fxMode) + 1) % safeTextModes.length;
      st.text.fxMode = safeTextModes[nextIdx];
    }

    // 9. Efecto de Vídeo / Cámara (0..6)
    if (am.mediaFx && st.media) {
      st.media.fx = (st.media.fx + 1) % MEDIA_FX_MODES.length;
    }

    // 10. Paleta de Color curada
    if (forceManual && st.autoRotatePalette) {
      const look = CURATED_ART_LOOKS[activeGen];
      st.paletteActive = st.paletteTarget;
      if (look && Array.isArray(look.palettes) && look.palettes.length > 0) {
        const candidates = look.palettes.filter((p) => p !== st.paletteActive);
        const pool = candidates.length > 0 ? candidates : look.palettes;
        st.paletteTarget = pool[Math.floor(Math.random() * pool.length)];
      } else {
        st.paletteTarget = (st.paletteActive + 1) % PALETTES.length;
      }
      st.paletteMix = 0.0;
      this._lastPaletteChangeSec = st.renderTime || 0;
    }
  }

  /**
   * Triggers a smooth A/B GPU Crossfade to the specified generator (or chooses an intelligent next generator)
   */
  triggerNextScene(forcedGeneratorId = null) {
    const st = this.state;
    const modeCfg = AUTOPILOT_MODES[st.autopilot.mode] || AUTOPILOT_MODES.CLUB_DYNAMIC;
    if (!st.autoMods) {
      st.autoMods = {
        changeEvery: 'LAP',
        lapsCompleted: 0,
        loopsInCurrentLap: 1,
        lapTotalLoops: 8,
        visitedInLap: [],
        postFxStep: 0
      };
    }
    const am = st.autoMods;

    // Determine currently dominant deck (0 = Deck A, 1 = Deck B)
    const onDeckB = st.crossfade >= 0.5;
    const currentGen = onDeckB ? st.deckB : st.deckA;

    const allowedGens = this._getAllowedGenerators();
    am.lapTotalLoops = Math.max(1, allowedGens.length);
    if (!Array.isArray(am.visitedInLap)) am.visitedInLap = [];
    // Limpiar de visitedInLap los loops que no pertenezcan al banco activo actual
    am.visitedInLap = am.visitedInLap.filter((id) => allowedGens.includes(id));

    let nextGen = forcedGeneratorId;
    let lapCompletedNow = false;

    if (nextGen === null || nextGen === undefined) {
      const currentBank = GENERATORS[currentGen]?.bank;
      // Buscar loops de la familia activa que aún NO hayan salido en esta vuelta
      const unvisited = allowedGens.filter(
        (id) => id !== currentGen && !am.visitedInLap.includes(id)
      );

      if (unvisited.length > 0) {
        const recentFiltered = unvisited.filter((id) => !st.autopilot.historyQueue.includes(id));
        const basePool = recentFiltered.length > 0 ? recentFiltered : unvisited;
        const diffBank = basePool.filter((id) => GENERATORS[id]?.bank !== currentBank);
        const pool = diffBank.length > 0 ? diffBank : basePool;
        nextGen = pool[Math.floor(Math.random() * pool.length)];
      } else {
        // ¡Se ha completado una vuelta entera de todos los loops de la familia activa!
        lapCompletedNow = true;
        am.lapsCompleted = (am.lapsCompleted || 0) + 1;
        am.visitedInLap = [];
        const freshPool = allowedGens.filter((id) => id !== currentGen);
        const diffFresh = freshPool.filter((id) => GENERATORS[id]?.bank !== currentBank);
        const pool = diffFresh.length > 0 ? diffFresh : freshPool;
        nextGen = pool.length > 0
          ? pool[Math.floor(Math.random() * pool.length)]
          : allowedGens[0];
      }
    }

    if (allowedGens.includes(nextGen) && !am.visitedInLap.includes(nextGen)) {
      am.visitedInLap.push(nextGen);
    }
    am.loopsInCurrentLap = Math.max(1, am.visitedInLap.length);

    // Si el Auto Barrido está encendido y pasamos a un loop PRO o de Barrido propio, descansar sin barrido extra
    if (am.sweep && (nextGen >= 48 || (nextGen >= 8 && nextGen <= 15))) {
      st.sweepMode = 0;
    }

    // Si el Fondo/Relleno está en "Auto Variado" (0), rotar en cada escena entre Colores Reales, Líneas, Cuadros y Acuarela
    if ((st.bgFillMode || 0) === 0) {
      if ((st.lineBeatMode || 0) === 3) {
        st.bgFillAutoResolved = (st.bgFillAutoResolved === 5) ? 2 : 5;
      } else {
        const bgChoices = [1, 2, 3, 4].filter((v) => v !== (st.bgFillAutoResolved || 1));
        st.bgFillAutoResolved = bgChoices[Math.floor(Math.random() * bgChoices.length)] || 1;
      }
    }

    // Si acabamos de completar la vuelta entera de loops (o si está configurado en cada cambio de loop),
    // rotamos todas las opciones que tengan su botón 🤖 AUTO activado:
    if (am.changeEvery === 'SCENE' || lapCompletedNow) {
      this.stepAutoModifiers(false);
    }

    // Track in anti-repetition history queue (keep last 4 scenes)
    st.autopilot.historyQueue.push(nextGen);
    if (st.autopilot.historyQueue.length > 5) {
      st.autopilot.historyQueue.shift();
    }

    // Assign new generator to the opposite deck and initiate crossfade
    if (onDeckB) {
      st.deckA = nextGen;
      st.crossfadeStartVal = st.crossfade;
      st.crossfadeTargetVal = 0.0;
    } else {
      st.deckB = nextGen;
      st.crossfadeStartVal = st.crossfade;
      st.crossfadeTargetVal = 1.0;
    }

    st.crossfadeElapsed = 0.0;
    st.crossfadeDuration = modeCfg.crossfadeDurationSec;
    st.autoCrossfading = true;

    // Rotate Palette if autoRotatePalette is active (using curated palettes when available)
    if (st.autoRotatePalette) {
      const calm = st.calmColor !== false;
      const nowSec = st.renderTime || 0;
      const sinceLastPal = nowSec - (this._lastPaletteChangeSec || -999);
      const stillBlending = st.paletteActive !== st.paletteTarget && st.paletteMix < 0.95;
      const look = CURATED_ART_LOOKS[nextGen];

      if (look && Array.isArray(look.palettes) && look.palettes.length > 0) {
        if (!look.palettes.includes(st.paletteTarget) || lapCompletedNow || (!stillBlending && sinceLastPal >= 20.0)) {
          st.paletteActive = st.paletteTarget;
          const candidates = look.palettes.filter((p) => p !== st.paletteActive);
          const pool = candidates.length > 0 ? candidates : look.palettes;
          st.paletteTarget = pool[Math.floor(Math.random() * pool.length)];
          st.paletteMix = 0.0;
          this._lastPaletteChangeSec = nowSec;
        }
      } else if (lapCompletedNow || !calm || (!stillBlending && sinceLastPal >= 25.0)) {
        st.paletteActive = st.paletteTarget;
        let nextPal = calm
          ? (st.paletteActive + 1) % PALETTES.length
          : (st.paletteActive + 1 + Math.floor(Math.random() * 3)) % PALETTES.length;
        if (nextPal === st.paletteActive) nextPal = (nextPal + 1) % PALETTES.length;
        st.paletteTarget = nextPal;
        st.paletteMix = 0.0;
        this._lastPaletteChangeSec = nowSec;
      }
    }

    // Reset scene timers
    st.autopilot.barsElapsedInScene = 0;
    st.autopilot.secondsElapsedInScene = 0;
    st.autopilot.sceneProgress = 0.0;
    st.autopilot.scenesPlayed += 1;

    // Evolve macro base targets & FX rack coherently if Autopilot is enabled
    if (st.autopilot.enabled) {
      this._mutateSceneParameters(modeCfg, nextGen);
    }
  }

  /**
   * Mutates Macro base targets & Post-FX Rack according to the active 8-hour Evolution Mode
   * Prioritizes curated Art Director boundaries for PRO & showcase loops (zero blurry/strobe chaos).
   */
  _mutateSceneParameters(modeCfg, nextGen) {
    const st = this.state;
    const isCalm = st.autopilot.mode === 'HYPNOTIC_SLOW' || st.autopilot.mode === 'CLUB_DYNAMIC';
    const isProGen = nextGen >= 48;
    const is3dGen = isProGen || (nextGen >= 24 && nextGen <= 31);
    const look = CURATED_ART_LOOKS[nextGen];
    const wizMult = st.wizardSpeed === 'slow' ? 0.55 : (st.wizardSpeed === 'fast' ? 1.45 : 1.0);

    if (look) {
      const randRange = (pair) => pair[0] + Math.random() * (pair[1] - pair[0]);
      const energyBoost = isCalm ? 1.0 : 1.25;
      this.macroBaseTargets.speed = Math.min(0.82, randRange(look.speed) * energyBoost * wizMult);
      this.macroBaseTargets.scale = randRange(look.scale);
      this.macroBaseTargets.complexity = randRange(look.complexity);
      this.macroBaseTargets.thickness = randRange(look.thickness);
      this.macroBaseTargets.rotation = 0.00;
      this.macroBaseTargets.chaos = randRange(look.chaos);
      this.macroBaseTargets.strobe = 0.00;
      this.macroBaseTargets.colorShift = 0.08 + Math.random() * 0.10;
      if (isProGen) st.styleMode = 0;
      if (is3dGen && st.fx.effect3d) st.fx.effect3d.mode = 0;
    } else if (isCalm) {
      this.macroBaseTargets.speed = Math.min(0.82, (0.16 + Math.random() * 0.16) * wizMult);
      this.macroBaseTargets.scale = 0.14 + Math.random() * 0.26;      // Pocas figuras grandes
      this.macroBaseTargets.complexity = 0.15 + Math.random() * 0.28; // Capas limpias
      this.macroBaseTargets.thickness = 0.30 + Math.random() * 0.36;
      this.macroBaseTargets.rotation = 0.00;                          // Siempre recto (0°) para no marear
      this.macroBaseTargets.chaos = 0.04 + Math.random() * 0.12;
      this.macroBaseTargets.strobe = 0.00;                            // Cero parpadeo
      this.macroBaseTargets.colorShift = 0.06 + Math.random() * 0.12; // Deriva de color muy lenta
    } else {
      this.macroBaseTargets.speed = Math.min(0.85, (0.22 + Math.random() * 0.30) * wizMult);
      this.macroBaseTargets.scale = 0.22 + Math.random() * 0.42;
      this.macroBaseTargets.complexity = 0.22 + Math.random() * 0.45;
      this.macroBaseTargets.thickness = 0.32 + Math.random() * 0.40;
      this.macroBaseTargets.rotation = st.autopilot.mode === 'FULL_RANDOM_CHAOS' ? (Math.random() * 0.35) : 0.0;
      this.macroBaseTargets.chaos = Math.min(modeCfg.chaosCeiling, 0.08 + Math.random() * 0.32);
      this.macroBaseTargets.strobe = 0.00;
      this.macroBaseTargets.colorShift = st.calmColor !== false ? (0.08 + Math.random() * 0.14) : (0.16 + Math.random() * 0.24);
    }

    // Mantener la nitidez en PRO/curated o cuando el modo limpio/AUTO esté activo
    const isFlatGen = (nextGen >= 16 && nextGen <= 23) || st.pureFlatBypassFx || st.styleMode === 1 || isCalm || isProGen || Boolean(look);
    if (st.autoMods && st.autoMods.postFx) {
      if (isProGen) {
        st.fx.kaleidoscope.enabled = false;
        st.fx.rgbShift.enabled = false;
        st.fx.feedback.enabled = false;
        st.fx.glitch.enabled = false;
        st.fx.pixelate.enabled = false;
      }
      return;
    }
    if (isFlatGen) {
      st.fx.kaleidoscope.enabled = false;
      st.fx.rgbShift.enabled = false;
      st.fx.feedback.enabled = false;
      st.fx.glitch.enabled = false;
      st.fx.pixelate.enabled = false;
      return;
    }

    const p = modeCfg.fxProbability;
    const allowChaosFx = st.autopilot.mode === 'FULL_RANDOM_CHAOS';
    st.fx.kaleidoscope.enabled = !is3dGen && Math.random() < p * 0.45;
    st.fx.kaleidoscope.axes = 2;
    st.fx.kaleidoscope.wet = 0.45;
    st.fx.rgbShift.enabled = allowChaosFx && Math.random() < 0.25;
    st.fx.rgbShift.wet = 0.12;
    st.fx.feedback.enabled = false;
    st.fx.glitch.enabled = allowChaosFx && Math.random() < 0.20;
    st.fx.glitch.wet = 0.14;
    st.fx.pixelate.enabled = false;
  }

  /**
   * Botón "🆘 PÁNICO": vuelve al instante a un look seguro y limpio pase lo que pase.
   * Quita apagón, destello, estrobo, invertido, B/N, 3D y efectos, y aplica el preset de calma.
   * No toca el mapping ni el logo (la pantalla sigue calibrada y el logo del DJ sigue donde estaba).
   */
  applyPanic() {
    const st = this.state;
    this.morph = null;
    this.pendingMorph = null;
    st.fx.blackout = false;
    st.fx.flashMomentary = false;
    st.fx.strobeBurst = false;
    st.fx.invertKill = false;
    st.fx.bwMonochrome = false;
    st.fx.safeStrobe = true;
    st.shapeMode = 0;
    st.autopilot.enabled = true;
    st.autopilot.lfoMasterEnabled = true;
    this.applyCalmStagePreset();
    if (st.fx.mapping) st.fx.mapping.showTestGrid = false;
    this.triggerNextScene(18);
  }

  /**
   * Botón "🌿 MODO CALMA (EVENTO ELEGANTE)":
   * Calma inmediatamente la pantalla: quita giros, quita parpadeos, deja pocas figuras grandes sobre negro
   * y desactiva todos los efectos de distorsión.
   */
  applyCalmStagePreset() {
    const st = this.state;
    st.autopilot.mode = 'HYPNOTIC_SLOW';
    st.autopilot.triggerBars = 32;
    st.styleMode = 1; // 100% Plano (Sin Brillo)
    st.weightMode = 1; // Respira suave Fino <-> Grueso
    st.sweepMode = 0;  // Sin barrido extra
    st.pureFlatBypassFx = true;

    // Apagar todos los efectos post-procesado
    if (st.fx.effect3d) st.fx.effect3d.mode = 0;
    st.fx.kaleidoscope.enabled = false;
    st.fx.rgbShift.enabled = false;
    st.fx.feedback.enabled = false;
    st.fx.glitch.enabled = false;
    st.fx.pixelate.enabled = false;
    st.fx.flashMomentary = false;
    st.fx.invertKill = false;
    st.fx.bwMonochrome = false;
    st.fx.strobeBurst = false;

    const calmValues = {
      speed: { val: 0.20, lfo: 'OFF' },
      scale: { val: 0.20, lfo: 'OFF' },
      complexity: { val: 0.20, lfo: 'OFF' },
      thickness: { val: 0.36, lfo: 'SINE' },
      rotation: { val: 0.00, lfo: 'OFF' },
      chaos: { val: 0.05, lfo: 'OFF' },
      strobe: { val: 0.00, lfo: 'OFF' },
      colorShift: { val: 0.10, lfo: 'OFF' }
    };
    st.calmColor = true;

    for (const def of MACRO_DEFS) {
      const cfg = calmValues[def.key];
      if (cfg) {
        st.macros[def.key].base = cfg.val;
        st.macros[def.key].modulated = cfg.val;
        st.macros[def.key].lfoWave = cfg.lfo;
        st.macros[def.key].audioBand = def.key === 'thickness' ? 'bass' : 'none';
        this.macroBaseTargets[def.key] = cfg.val;
      }
    }
  }

  /**
   * Aplica con 1 clic un Preset del Asistente Fácil (Wizard) para técnicos sin experiencia.
   * Configura banco de loops, velocidad, BPM, paletas seguras y limpia cualquier efecto destructivo.
   */
  applyWizardPreset(presetId) {
    const preset = WIZARD_PRESETS.find((p) => p.id === presetId);
    if (!preset) return false;
    const st = this.state;

    this.morph = null;
    this.pendingMorph = null;

    if (st.fx) {
      st.fx.blackout = false;
      st.fx.flashMomentary = false;
      st.fx.strobeBurst = false;
      st.fx.invertKill = false;
      st.fx.bwMonochrome = false;
      st.fx.safeStrobe = true;
      if (st.fx.effect3d) st.fx.effect3d.mode = 0;
      if (st.fx.feedback) st.fx.feedback.enabled = false;
      if (st.fx.rgbShift) st.fx.rgbShift.enabled = false;
      if (st.fx.glitch) st.fx.glitch.enabled = false;
      if (st.fx.pixelate) st.fx.pixelate.enabled = false;
      if (st.fx.kaleidoscope) st.fx.kaleidoscope.enabled = false;
      if (st.fx.mapping) st.fx.mapping.showTestGrid = false;
    }

    st.calmColor = true;
    st.pureFlatBypassFx = true;
    st.shapeMode = 0;
    st.styleMode = preset.styleMode ?? 0;
    st.weightMode = 1;
    st.sweepMode = 0;
    st.lineBeatMode = preset.lineBeatMode ?? 0;
    if (typeof preset.bgFillMode === 'number') {
      st.bgFillMode = preset.bgFillMode;
      if (st.lineBeatMode === 3 && preset.bgFillMode === 0) {
        st.bgFillAutoResolved = 5;
      }
    }

    st.autopilotBankPool = preset.pool;
    st.autopilot.enabled = true;
    st.autopilot.autoSceneEnabled = true;
    st.autopilot.lfoMasterEnabled = true;
    st.autopilot.mode = preset.mode;
    st.autopilot.triggerUnit = 'BARS';
    st.autopilot.triggerBars = preset.triggerBars;
    st.autoRotatePalette = true;

    if (st.bpm) st.bpm.value = preset.bpm;

    if (!st.autoMods) st.autoMods = {};
    st.autoMods.shape = false;
    st.autoMods.style = false;
    st.autoMods.postFx = false;
    st.autoMods.effect3d = false;
    st.autoMods.visitedInLap = [];
    st.autoMods.lapsCompleted = 0;

    if (st.macros) {
      for (const def of MACRO_DEFS) {
        if (st.macros[def.key]) {
          st.macros[def.key].barStepBars = 0;
        }
      }
      if (st.macros.speed) {
        st.macros.speed.base = preset.speed;
        st.macros.speed.modulated = preset.speed;
        this.macroBaseTargets.speed = preset.speed;
      }
      if (st.macros.strobe) {
        st.macros.strobe.base = 0.0;
        st.macros.strobe.modulated = 0.0;
        st.macros.strobe.lfoWave = 'OFF';
        this.macroBaseTargets.strobe = 0.0;
      }
      if (st.macros.rotation) {
        st.macros.rotation.base = 0.0;
        st.macros.rotation.modulated = 0.0;
        this.macroBaseTargets.rotation = 0.0;
      }
    }

    if (Array.isArray(preset.palettes) && preset.palettes.length > 0 && PALETTES[preset.palettes[0]]) {
      st.paletteActive = st.paletteTarget;
      st.paletteTarget = preset.palettes[0];
      st.paletteMix = 0.0;
      st.paletteFastFade = true;
    }

    st.activeWizardPreset = preset.id;
    st.wizardSpeed = preset.id === 'ELEGANTE' ? 'slow' : (preset.id === 'FESTIVAL' ? 'fast' : 'normal');

    this.triggerNextScene(preset.startGen);
    st.autopilot.barsElapsedInScene = 0;
    st.autopilot.secondsElapsedInScene = 0;
    st.autopilot.sceneProgress = 0.0;
    return true;
  }

  /**
   * Ajusta con 1 clic el ritmo de movimiento desde el Asistente Fácil ('slow' | 'normal' | 'fast').
   * Desacoplado de los compases para no pisar la selección de cada cuántos compases cambiar.
   */
  applyWizardSpeed(level) {
    const st = this.state;
    const cfgMap = {
      slow:   { speed: 0.14, mode: 'HYPNOTIC_SLOW' },
      normal: { speed: 0.26, mode: 'CLUB_DYNAMIC' },
      fast:   { speed: 0.44, mode: 'FESTIVAL_PEAK' }
    };
    const cfg = cfgMap[level];
    if (!cfg) return false;

    st.wizardSpeed = level;
    st.autopilot.mode = cfg.mode;
    if (st.macros && st.macros.speed) {
      st.macros.speed.barStepBars = 0;
      st.macros.speed.base = cfg.speed;
      st.macros.speed.modulated = cfg.speed;
      this.macroBaseTargets.speed = cfg.speed;
    }
    return true;
  }

  /**
   * Cambia directamente cada cuántos compases cambia el visual desde el Asistente Fácil (4, 8, 16, 32, 64).
   * Desacoplado de la velocidad para no pisar 'Más lento / Normal / Más rápido'.
   */
  applyWizardBars(bars) {
    const st = this.state;
    const target = Math.max(4, Math.min(128, Math.round(Number(bars) || 16)));
    st.autopilot.enabled = true;
    st.autopilot.autoSceneEnabled = true;
    st.autopilot.triggerUnit = 'BARS';
    st.autopilot.triggerBars = target;
    st.autopilot.barsElapsedInScene = 0;
    st.autopilot.secondsElapsedInScene = 0;
    st.autopilot.sceneProgress = 0.0;
    return true;
  }

  /**
   * Randomizes macro parameters immediately (for user "MUTATE / RANDOMIZE" action)
   */
  randomizeMacrosNow() {
    const modeCfg = AUTOPILOT_MODES[this.state.autopilot.mode] || AUTOPILOT_MODES.CLUB_DYNAMIC;
    const activeGen = this.state.crossfade >= 0.5 ? this.state.deckB : this.state.deckA;
    this._mutateSceneParameters(modeCfg, activeGen);
    for (const def of MACRO_DEFS) {
      const k = def.key;
      this.state.macros[k].base = Math.min(1.0, Math.max(0.0, this.macroBaseTargets[k]));
    }
  }

  /**
   * Main per-frame update for BPM clock, LFOs, Crossfade transitions, and 8-Hour Autopilot
   */
  update(dt) {
    const st = this.state;
    const modeCfg = AUTOPILOT_MODES[st.autopilot.mode] || AUTOPILOT_MODES.CLUB_DYNAMIC;

    // 1. Update Master BPM Clock & Phase
    const effectiveBpm = st.bpm.value * st.bpm.multiplier;
    const beatsPerSec = effectiveBpm / 60.0;
    const beatDelta = dt * beatsPerSec;

    const prevBeatFloor = Math.floor(st.bpm.totalBeats);
    st.bpm.totalBeats += beatDelta;
    const newBeatFloor = Math.floor(st.bpm.totalBeats);

    st.bpm.beatPhase = st.bpm.totalBeats % 1.0;
    st.bpm.barPhase = (st.bpm.totalBeats / 4.0) % 1.0;
    st.bpm.currentBeatInBar = (newBeatFloor % 4) + 1;
    st.bpm.currentBar = Math.floor(newBeatFloor / 4) + 1;

    // Trigger beat sync pulse on every beat boundary
    if (newBeatFloor > prevBeatFloor) {
      st.bpm.syncPulse = 1.0;

      // Una transición de Look programada arranca justo en el beat
      if (this.pendingMorph) {
        const pm = this.pendingMorph;
        this.pendingMorph = null;
        this._beginLookMorph(pm.preset, pm.bars);
      }

      // Track bar progression for Bar-synced Auto-Scene Morphing & Per-Macro Bar-Step Jumps
      if (st.bpm.currentBar > st.autopilot.lastBarNumber) {
        st.autopilot.lastBarNumber = st.bpm.currentBar;
        st.autopilot.barsElapsedInScene += 1;

        // Salto de golpe cada X compases (1, 4, 8 o 16 compases) en cualquiera de los 8 Faders Maestros
        const barZeroIdx = Math.max(0, st.bpm.currentBar - 1);
        for (const def of MACRO_DEFS) {
          const m = st.macros[def.key];
          const everyBars = Number(m.barStepBars) || 0;
          if (everyBars > 0 && barZeroIdx % everyBars === 0) {
            const seq = BAR_STEP_SEQUENCES[def.key] || [0.2, 0.6, 0.35, 0.75];
            m.barStepIndex = ((m.barStepIndex || 0) + 1) % seq.length;
            const nextVal = seq[m.barStepIndex];
            m.base = nextVal;
            m.modulated = nextVal;
            this.macroBaseTargets[def.key] = nextVal;
          }
        }

        // Rotación automática de efecto de Outline cada 8 compases si está activada
        if (st.fx.mapping && st.fx.mapping.sliceOutlineAuto && barZeroIdx > 0 && barZeroIdx % 8 === 0) {
          st.fx.mapping.sliceOutlineMode = ((st.fx.mapping.sliceOutlineMode || 0) % 11) + 1;
        }
      }
    } else {
      st.bpm.syncPulse *= Math.pow(0.04, dt);
    }

    // 2. Advance Continuous Phase Integral based on Speed Macro
    const speedVal = st.macros.speed.modulated;
    const speedFactor = 0.12 + speedVal * speedVal * 2.8;
    st.accumulatedPhase += dt * speedFactor;

    // Slowly drift entropy seed over 8 hours so procedural coordinates never repeat
    st.entropySeed = (st.entropySeed + dt * 0.0037) % 10000.0;

    // 3. Smoothly glide Macro Base values toward Autopilot targets when Autopilot is active
    this._updateLookMorph(dt);
    if (st.autopilot.enabled && !this.morph) {
      const glideRate = Math.min(1.0, dt * 0.45 * modeCfg.lfoSpeedMult);
      for (const def of MACRO_DEFS) {
        const k = def.key;
        const m = st.macros[k];
        // Si este fader está en modo Salto por Compases (1, 4, 8, 16), mantener el salto de golpe limpio
        if ((Number(m.barStepBars) || 0) > 0) continue;
        const target = this.macroBaseTargets[k];
        if (target !== undefined) {
          m.base += (target - m.base) * glideRate;
        }
      }
    }

    // 4. Evaluate 8 Multi-Wave LFOs + Audio FFT Routing -> Macro Modulated Values
    for (const def of MACRO_DEFS) {
      const m = st.macros[def.key];
      let lfoDelta = 0.0;

      if (st.autopilot.lfoMasterEnabled && m.lfoWave !== 'OFF') {
        const waveVal = this._evaluateLfoWave(
          m.lfoWave,
          st.renderTime,
          m.lfoRate,
          m.lfoPhaseOffset,
          st.bpm,
          modeCfg.lfoSpeedMult
        );
        lfoDelta = waveVal * m.lfoDepth * 0.45 * modeCfg.lfoDepthMult;
      }

      let audioDelta = 0.0;
      if (st.audio.enabled && m.audioBand !== 'none') {
        const bandLevel = st.audio[m.audioBand] || 0.0;
        audioDelta = bandLevel * m.audioAmount * 0.55;
      }

      m.modulated = Math.min(1.0, Math.max(0.0, m.base + lfoDelta + audioDelta));
    }

    // 5. Update Active A/B Crossfade & Palette Interpolation
    if (st.autoCrossfading) {
      st.crossfadeElapsed += dt;
      const t = Math.min(1.0, st.crossfadeElapsed / Math.max(0.1, st.crossfadeDuration));
      st.crossfade = st.crossfadeStartVal + (st.crossfadeTargetVal - st.crossfadeStartVal) * t;

      if (t >= 1.0) {
        st.crossfade = st.crossfadeTargetVal;
        st.autoCrossfading = false;
      }
    }

    // 5.5 Color suave (anti-feria): automática en 16s; selección manual/Wizard en ~1s
    const calm = st.calmColor !== false;
    if (st.paletteActive !== st.paletteTarget) {
      const minPalSec = calm ? 16.0 : 1.5;
      const palDur = st.paletteFastFade ? 1.0 : Math.max(minPalSec, st.autoCrossfading ? st.crossfadeDuration : 2.0);
      st.paletteMix = Math.min(1.0, st.paletteMix + dt / palDur);
      if (st.paletteMix >= 1.0) {
        st.paletteActive = st.paletteTarget;
        st.paletteMix = 0.0;
        st.paletteFastFade = false;
      }
    } else if (st.paletteFastFade) {
      st.paletteFastFade = false;
    }
    const cs = st.macros.colorShift.modulated;
    // Vueltas de color por segundo: en modo suave, una vuelta completa tarda entre ~65 s (fader al 100%) y ~14 min (fader al 0%)
    const driftRate = calm ? (0.0012 + cs * 0.014) : (0.03 + cs * 0.18);
    st.colorPhase = ((st.colorPhase || 0) + dt * driftRate) % 10000.0;
    // El fader 8 (y su LFO/audio) desplaza el tono con límite de velocidad para que nunca dé saltos
    const offTarget = cs * (calm ? 0.35 : 1.6);
    const maxStep = (calm ? 0.008 : 0.45) * dt;
    const off = st.colorOffset || 0;
    st.colorOffset = off + Math.max(-maxStep, Math.min(maxStep, offTarget - off));

    // 6. Auto-Scene Morphing Timer (Bars or Seconds)
    if (st.autopilot.enabled && st.autopilot.autoSceneEnabled && !st.autoCrossfading) {
      st.autopilot.secondsElapsedInScene += dt;

      if (st.autopilot.triggerUnit === 'BARS') {
        const totalBarsTarget = Math.max(1, st.autopilot.triggerBars);
        const exactBars = st.autopilot.barsElapsedInScene + st.bpm.barPhase;
        st.autopilot.sceneProgress = Math.min(1.0, exactBars / totalBarsTarget);

        if (st.autopilot.barsElapsedInScene >= totalBarsTarget) {
          this.triggerNextScene();
        }
      } else {
        const targetSec = Math.max(4, st.autopilot.triggerSeconds);
        st.autopilot.sceneProgress = Math.min(1.0, st.autopilot.secondsElapsedInScene / targetSec);

        if (st.autopilot.secondsElapsedInScene >= targetSec) {
          this.triggerNextScene();
        }
      }
    }
  }
}


// ==================== MODULE: js/engine/presetManager.js ====================
/**
 * AETHER-VJ: Preset Manager ("Looks" completos guardables)
 * Guarda y recupera en un solo toque: visual activo, paleta, los 8 faders con sus LFOs,
 * forma/acabado/grosor/barrido, efecto 3D, rack de efectos y comportamiento del piloto automático.
 * No guarda la imagen del logo ni el mapping (eso depende del DJ y del local, no del "look").
 */


const FX_KEYS = ['kaleidoscope', 'rgbShift', 'feedback', 'glitch', 'pixelate'];
function capturePreset(st) {
  const dominantGen = st.crossfade >= 0.5 ? st.deckB : st.deckA;
  const gen = GENERATORS[dominantGen] || GENERATORS[0];
  const pal = PALETTES[st.paletteTarget] || PALETTES[0];

  const macros = {};
  for (const def of MACRO_DEFS) {
    const m = st.macros[def.key];
    macros[def.key] = {
      base: m.base,
      lfoWave: m.lfoWave,
      lfoDepth: m.lfoDepth,
      lfoRate: m.lfoRate,
      audioBand: m.audioBand,
      audioAmount: m.audioAmount,
      barStepBars: m.barStepBars || 0
    };
  }

  const fx = {};
  for (const k of FX_KEYS) {
    fx[k] = { ...st.fx[k] };
  }

  return {
    name: `${gen.shortName} · ${pal.name}`,
    savedAt: Date.now(),
    gen: dominantGen,
    palette: st.paletteTarget,
    autoRotatePalette: st.autoRotatePalette,
    shapeMode: st.shapeMode,
    styleMode: st.styleMode,
    weightMode: st.weightMode,
    sweepMode: st.sweepMode,
    pureFlatBypassFx: st.pureFlatBypassFx,
    effect3d: { ...(st.fx.effect3d || { mode: 0, amount: 0.55 }) },
    macros,
    fx,
    autopilot: {
      enabled: st.autopilot.enabled,
      mode: st.autopilot.mode,
      pool: st.autopilotBankPool,
      triggerUnit: st.autopilot.triggerUnit,
      triggerBars: st.autopilot.triggerBars,
      triggerSeconds: st.autopilot.triggerSeconds
    }
  };
}
function applyPreset(st, autopilot, p) {
  if (!p) return;

  // Transición sincronizada al BPM: el Autopilot funde todo durante N compases empezando en el próximo beat
  const bars = st.transition ? Number(st.transition.bars) || 0 : 0;
  if (autopilot && bars > 0 && typeof autopilot.queueLookMorph === 'function') {
    autopilot.queueLookMorph(p, bars);
    return;
  }
  applyPresetImmediate(st, autopilot, p, true);
}

/**
 * Aplica el Look al instante (modo "Corte"). Si `cut` es true el cambio de visual es casi inmediato.
 */
function applyPresetImmediate(st, autopilot, p, cut = false) {
  if (!p) return;

  // 1. Autopilot behaviour first, so the scene change below respects it
  if (p.autopilot) {
    st.autopilot.enabled = Boolean(p.autopilot.enabled);
    if (p.autopilot.mode) st.autopilot.mode = p.autopilot.mode;
    if (p.autopilot.pool) st.autopilotBankPool = p.autopilot.pool;
    if (p.autopilot.triggerUnit) st.autopilot.triggerUnit = p.autopilot.triggerUnit;
    if (p.autopilot.triggerBars) st.autopilot.triggerBars = p.autopilot.triggerBars;
    if (p.autopilot.triggerSeconds) st.autopilot.triggerSeconds = p.autopilot.triggerSeconds;
  }

  // 2. Smooth crossfade to the stored generator (this may randomize targets; we override them right after)
  if (autopilot && typeof p.gen === 'number' && GENERATORS[p.gen]) {
    autopilot.triggerNextScene(p.gen);
    if (cut) st.crossfadeDuration = 0.25;
  }

  // 3. Palette (overrides any auto-rotation done by the scene change)
  if (typeof p.palette === 'number' && PALETTES[p.palette]) {
    st.paletteActive = st.paletteTarget;
    st.paletteTarget = p.palette;
    st.paletteMix = 0.0;
  }
  if (typeof p.autoRotatePalette === 'boolean') st.autoRotatePalette = p.autoRotatePalette;

  // 4. Shape / Style / Weight / Sweep
  if (typeof p.shapeMode === 'number') st.shapeMode = p.shapeMode;
  if (typeof p.styleMode === 'number') st.styleMode = p.styleMode;
  if (typeof p.weightMode === 'number') st.weightMode = p.weightMode;
  if (typeof p.sweepMode === 'number') st.sweepMode = p.sweepMode;
  if (typeof p.pureFlatBypassFx === 'boolean') st.pureFlatBypassFx = p.pureFlatBypassFx;

  // 5. 3D effect
  if (p.effect3d) {
    st.fx.effect3d = { mode: p.effect3d.mode || 0, amount: p.effect3d.amount ?? 0.55 };
  }

  // 6. FX rack
  if (p.fx) {
    for (const k of FX_KEYS) {
      if (p.fx[k]) st.fx[k] = { ...st.fx[k], ...p.fx[k] };
    }
  }

  // 7. Macros + LFOs (glide smoothly via autopilot targets)
  if (p.macros) {
    for (const def of MACRO_DEFS) {
      const src = p.macros[def.key];
      if (!src) continue;
      const m = st.macros[def.key];
      if (typeof src.base === 'number') {
        if (autopilot && autopilot.macroBaseTargets) {
          autopilot.macroBaseTargets[def.key] = src.base;
        }
        if (!st.autopilot.enabled) m.base = src.base;
      }
      if (src.lfoWave) m.lfoWave = src.lfoWave;
      if (typeof src.lfoDepth === 'number') m.lfoDepth = src.lfoDepth;
      if (typeof src.lfoRate === 'number') m.lfoRate = src.lfoRate;
      if (src.audioBand) m.audioBand = src.audioBand;
      if (typeof src.audioAmount === 'number') m.audioAmount = src.audioAmount;
      if (typeof src.barStepBars === 'number') m.barStepBars = src.barStepBars;
    }
  }
}


// ==================== MODULE: js/engine/persistence.js ====================
/**
 * AETHER-VJ: Persistencia de configuración
 * Guarda automáticamente Mapping, Slices, Brillo, Límite de Estrobo, Presets y Memorias de Logos
 * para que la caja (Mini-PC / Raspberry Pi) arranque exactamente igual tras un corte de luz.
 *
 *  - Con servidor (http://localhost:8080): se guarda en el disco en aether-config.json (sin límite práctico de tamaño).
 *  - Sin servidor (doble clic en index.html): se guarda en localStorage del navegador (los logos pueden no caber).
 */

const LS_CONFIG_KEY = 'aether_vj_config_v1';
const LS_LOGOS_KEY = 'aether_vj_logos_v1';
const SAVE_INTERVAL_SEC = 1.5;
class Persistence {
  constructor(state, syncBridge) {
    this.state = state;
    this.syncBridge = syncBridge;
    this.loaded = false;
    this.useServer = typeof window !== 'undefined' && window.location.protocol.startsWith('http');
    this.lastSmallJson = '';
    this.lastLogoVersion = -1;
    this.saveAccum = 0;
    this.saving = false;
    this.lastSaveOk = true;
  }

  _buildSmallSnapshot() {
    const st = this.state;
    const logo = st.fx.logo;
    const macroBarSteps = {};
    const macroAudioBands = {};
    if (st.macros) {
      for (const k of Object.keys(st.macros)) {
        macroBarSteps[k] = Number(st.macros[k].barStepBars) || 0;
        macroAudioBands[k] = st.macros[k].audioBand || 'none';
      }
    }
    return {
      version: 1,
      mapping: st.fx.mapping,
      output: st.fx.output,
      safeStrobe: st.fx.safeStrobe !== false,
      calmColor: st.calmColor !== false,
      bgFillMode: Number(st.bgFillMode) || 0,
      lineBeatMode: Number(st.lineBeatMode) || 0,
      autoRotatePalette: Boolean(st.autoRotatePalette),
      autopilotBankPool: st.autopilotBankPool,
      macroBarSteps,
      macroAudioBands,
      autoMods: st.autoMods ? {
        changeEvery: st.autoMods.changeEvery || 'LAP',
        shape: Boolean(st.autoMods.shape),
        style: Boolean(st.autoMods.style),
        weight: Boolean(st.autoMods.weight),
        sweep: Boolean(st.autoMods.sweep),
        effect3d: Boolean(st.autoMods.effect3d),
        postFx: Boolean(st.autoMods.postFx),
        logoFx: Boolean(st.autoMods.logoFx),
        textFx: Boolean(st.autoMods.textFx),
        mediaFx: Boolean(st.autoMods.mediaFx)
      } : null,
      presets: st.presets,
      autoQuality: st.autoQuality,
      logoSettings: {
        enabled: logo.enabled,
        fxMode: logo.fxMode,
        reveal: logo.reveal || 0,
        pos: logo.pos,
        scale: logo.scale,
        opacity: logo.opacity,
        backdrop: logo.backdrop,
        tint: logo.tint,
        activeSlot: logo.activeSlot,
        aspect: logo.aspect
      },
      edgeBlend: st.fx.edgeBlend,
      transition: st.transition,
      text: st.text ? {
        enabled: st.text.enabled,
        content: st.text.content,
        font: st.text.font,
        fxMode: st.text.fxMode,
        reveal: st.text.reveal || 0,
        pos: st.text.pos,
        scale: st.text.scale,
        opacity: st.text.opacity,
        colorMode: st.text.colorMode,
        backdrop: st.text.backdrop,
        scrollSpeed: st.text.scrollSpeed
      } : null,
      // Los vídeos locales (blob:) no sobreviven a un reinicio: solo se guardan los del servidor y la cámara
      media: st.media ? {
        enabled: st.media.enabled && st.media.source !== 'none' && !String(st.media.url || '').startsWith('blob:'),
        source: String(st.media.url || '').startsWith('blob:') ? 'none' : st.media.source,
        url: String(st.media.url || '').startsWith('blob:') ? '' : st.media.url,
        kind: st.media.kind,
        name: st.media.name,
        opacity: st.media.opacity,
        blend: st.media.blend,
        fx: st.media.fx,
        fit: st.media.fit,
        mirror: st.media.mirror,
        beatZoom: st.media.beatZoom,
        speed: st.media.speed,
        cameraId: st.media.cameraId
      } : null,
      signage: st.signage ? {
        enabled: Boolean(st.signage.enabled),
        useAllMedia: st.signage.useAllMedia !== false,
        playlist: Array.isArray(st.signage.playlist) ? st.signage.playlist.slice(0, 200) : [],
        slideSeconds: Math.max(2, Math.min(300, Number(st.signage.slideSeconds) || 8)),
        fit: [0, 1, 2].includes(Number(st.signage.fit)) ? Number(st.signage.fit) : 0,
        transition: Math.max(0, Math.min(6, Math.round(Number(st.signage.transition ?? 1)))),
        fadeSeconds: Math.max(0, Math.min(3, Number(st.signage.fadeSeconds) || 0))
      } : null,
      signage2: st.signage2 ? {
        enabled: Boolean(st.signage2.enabled),
        x: Math.max(0, Math.min(7680, Math.round(Number(st.signage2.x) || 0))),
        y: Math.max(0, Math.min(4320, Math.round(Number(st.signage2.y) || 0))),
        width: Math.max(64, Math.min(7680, Math.round(Number(st.signage2.width) || 1024))),
        height: Math.max(64, Math.min(4320, Math.round(Number(st.signage2.height) || 512))),
        useAllMedia: Boolean(st.signage2.useAllMedia),
        playlist: Array.isArray(st.signage2.playlist) ? st.signage2.playlist.slice(0, 200) : [],
        slideSeconds: Math.max(2, Math.min(300, Number(st.signage2.slideSeconds) || 8)),
        fit: [0, 1, 2].includes(Number(st.signage2.fit)) ? Number(st.signage2.fit) : 0,
        transition: Math.max(0, Math.min(6, Math.round(Number(st.signage2.transition ?? 1)))),
        fadeSeconds: Math.max(0, Math.min(3, Number(st.signage2.fadeSeconds) || 0))
      } : null
    };
  }

  _buildLogoSnapshot() {
    return {
      logoDataUrl: this.state.logoDataUrl || '',
      logoSlots: this.state.logoSlots
    };
  }

  _applyConfig(cfg) {
    if (!cfg || typeof cfg !== 'object') return;
    const st = this.state;

    if (cfg.mapping && typeof cfg.mapping === 'object') {
      st.fx.mapping = Object.assign(st.fx.mapping || {}, cfg.mapping);
      // Never boot with the calibration grid covering the show
      st.fx.mapping.showTestGrid = false;
      const m = st.fx.mapping;
      const fallbackSlices = defaultCustomSlices();
      const rawSlices = Array.isArray(m.customSlices) ? m.customSlices : fallbackSlices;
      m.customSlices = fallbackSlices.map((def, idx) => {
        const s = rawSlices[idx];
        if (!s || typeof s !== 'object') return { ...def };
        return {
          enabled: Boolean(s.enabled),
          x: Math.max(0, Math.min(0.96, Number.isFinite(Number(s.x)) ? Number(s.x) : def.x)),
          y: Math.max(0, Math.min(0.96, Number.isFinite(Number(s.y)) ? Number(s.y) : def.y)),
          w: Math.max(0.04, Math.min(1.0, Number.isFinite(Number(s.w)) ? Number(s.w) : def.w)),
          h: Math.max(0.04, Math.min(1.0, Number.isFinite(Number(s.h)) ? Number(s.h) : def.h))
        };
      });
      m.sliceOutlineMode = Math.max(0, Math.min(11, Math.round(Number(m.sliceOutlineMode) || 0)));
      m.sliceOutlineWidth = Math.max(0.05, Math.min(1.0, Number.isFinite(Number(m.sliceOutlineWidth)) ? Number(m.sliceOutlineWidth) : 0.35));
      m.sliceOutlineIntensity = Math.max(0.10, Math.min(1.0, Number.isFinite(Number(m.sliceOutlineIntensity)) ? Number(m.sliceOutlineIntensity) : 0.90));
      m.sliceOutlineSpeed = Math.max(0.05, Math.min(1.0, Number.isFinite(Number(m.sliceOutlineSpeed)) ? Number(m.sliceOutlineSpeed) : 0.50));
      m.sliceOutlineColor = Math.max(0, Math.min(4, Math.round(Number(m.sliceOutlineColor) || 0)));
      m.sliceOutlineOnly = Boolean(m.sliceOutlineOnly);
      m.sliceOutlineAuto = Boolean(m.sliceOutlineAuto);
    }
    if (cfg.output && typeof cfg.output === 'object') {
      st.fx.output = Object.assign(st.fx.output || {}, cfg.output);
    }
    if (cfg.edgeBlend && typeof cfg.edgeBlend === 'object') {
      st.fx.edgeBlend = Object.assign(st.fx.edgeBlend || {}, cfg.edgeBlend);
    }
    if (cfg.transition && typeof cfg.transition.bars === 'number') {
      st.transition.bars = cfg.transition.bars;
    }
    if (cfg.text && typeof cfg.text === 'object' && st.text) {
      Object.assign(st.text, cfg.text);
      st.text.version = (st.text.version || 0) + 1;
    }
    if (cfg.media && typeof cfg.media === 'object' && st.media) {
      const m = cfg.media;
      const okUrl = typeof m.url === 'string' && (m.url === '' || /^\/media\/[^/\\]+$/.test(m.url));
      Object.assign(st.media, m, { url: okUrl ? m.url : '' });
      if (st.media.source === 'file' && !st.media.url) st.media.source = 'none';
      if (st.media.source === 'none') st.media.enabled = false;
      st.media.version = (st.media.version || 0) + 1;
    }
    if (cfg.signage && typeof cfg.signage === 'object' && st.signage) {
      const sg = cfg.signage;
      st.signage.enabled = Boolean(sg.enabled);
      st.signage.useAllMedia = sg.useAllMedia !== false;
      st.signage.slideSeconds = Math.max(2, Math.min(300, Number(sg.slideSeconds) || 8));
      st.signage.fit = [0, 1, 2].includes(Number(sg.fit)) ? Number(sg.fit) : 0;
      st.signage.fadeSeconds = Math.max(0, Math.min(3, Number(sg.fadeSeconds) || 0));
      st.signage.transition = (sg.transition !== undefined)
        ? Math.max(0, Math.min(6, Math.round(Number(sg.transition) || 0)))
        : (st.signage.fadeSeconds > 0.02 ? 1 : 0);
      if (Array.isArray(sg.playlist)) {
        st.signage.playlist = sg.playlist
          .filter((it) => it && typeof it.url === 'string' && /^\/media\/[^/\\]+$/.test(it.url))
          .slice(0, 200)
          .map((it) => ({
            url: it.url,
            kind: ['video', 'gif', 'image'].includes(it.kind) ? it.kind : 'video',
            name: String(it.name || it.url.split('/').pop() || '').slice(0, 80)
          }));
      }
      st.signage.paused = false;
    }
    if (cfg.signage2 && typeof cfg.signage2 === 'object' && st.signage2) {
      const sg2 = cfg.signage2;
      st.signage2.enabled = Boolean(sg2.enabled);
      st.signage2.x = Math.max(0, Math.min(7680, Math.round(Number(sg2.x) || 0)));
      st.signage2.y = Math.max(0, Math.min(4320, Math.round(Number(sg2.y) || 0)));
      st.signage2.width = Math.max(64, Math.min(7680, Math.round(Number(sg2.width) || 1024)));
      st.signage2.height = Math.max(64, Math.min(4320, Math.round(Number(sg2.height) || 512)));
      st.signage2.useAllMedia = Boolean(sg2.useAllMedia);
      st.signage2.slideSeconds = Math.max(2, Math.min(300, Number(sg2.slideSeconds) || 8));
      st.signage2.fit = [0, 1, 2].includes(Number(sg2.fit)) ? Number(sg2.fit) : 0;
      st.signage2.fadeSeconds = Math.max(0, Math.min(3, Number(sg2.fadeSeconds) || 0));
      st.signage2.transition = (sg2.transition !== undefined)
        ? Math.max(0, Math.min(6, Math.round(Number(sg2.transition) || 0)))
        : (st.signage2.fadeSeconds > 0.02 ? 1 : 0);
      if (Array.isArray(sg2.playlist)) {
        st.signage2.playlist = sg2.playlist
          .filter((it) => it && typeof it.url === 'string' && /^\/media\/[^/\\]+$/.test(it.url))
          .slice(0, 200)
          .map((it) => ({
            url: it.url,
            kind: ['video', 'gif', 'image'].includes(it.kind) ? it.kind : 'video',
            name: String(it.name || it.url.split('/').pop() || '').slice(0, 80)
          }));
      }
      st.signage2.paused = false;
    }
    if (typeof cfg.safeStrobe === 'boolean') {
      st.fx.safeStrobe = cfg.safeStrobe;
    }
    if (typeof cfg.calmColor === 'boolean') {
      st.calmColor = cfg.calmColor;
    }
    if (typeof cfg.bgFillMode === 'number') {
      st.bgFillMode = Math.max(0, Math.min(5, cfg.bgFillMode | 0));
    }
    if (typeof cfg.lineBeatMode === 'number') {
      st.lineBeatMode = Math.max(0, Math.min(3, cfg.lineBeatMode | 0));
    }
    if (typeof cfg.autoRotatePalette === 'boolean') {
      st.autoRotatePalette = cfg.autoRotatePalette;
    }
    if (typeof cfg.autopilotBankPool === 'string' && cfg.autopilotBankPool) {
      st.autopilotBankPool = cfg.autopilotBankPool;
    }
    if (cfg.macroBarSteps && typeof cfg.macroBarSteps === 'object' && st.macros) {
      for (const k of Object.keys(cfg.macroBarSteps)) {
        if (st.macros[k]) {
          const bars = Number(cfg.macroBarSteps[k]) || 0;
          st.macros[k].barStepBars = [0, 1, 4, 8, 16].includes(bars) ? bars : 0;
        }
      }
    }
    if (cfg.macroAudioBands && typeof cfg.macroAudioBands === 'object' && st.macros) {
      for (const k of Object.keys(cfg.macroAudioBands)) {
        if (st.macros[k] && ['none', 'bass', 'mid', 'high'].includes(cfg.macroAudioBands[k])) {
          st.macros[k].audioBand = cfg.macroAudioBands[k];
        }
      }
    }
    if (cfg.autoMods && typeof cfg.autoMods === 'object') {
      if (!st.autoMods) st.autoMods = {};
      if (cfg.autoMods.changeEvery === 'SCENE' || cfg.autoMods.changeEvery === 'LAP') {
        st.autoMods.changeEvery = cfg.autoMods.changeEvery;
      }
      for (const k of ['shape', 'style', 'weight', 'sweep', 'effect3d', 'postFx', 'logoFx', 'textFx', 'mediaFx']) {
        if (typeof cfg.autoMods[k] === 'boolean') {
          st.autoMods[k] = cfg.autoMods[k];
        }
      }
    }
    if (typeof cfg.autoQuality === 'boolean') {
      st.autoQuality = cfg.autoQuality;
    }
    if (Array.isArray(cfg.presets)) {
      for (let i = 0; i < st.presets.length; i++) {
        st.presets[i] = cfg.presets[i] || null;
      }
    }
    if (Array.isArray(cfg.logoSlots)) {
      for (let i = 0; i < st.logoSlots.length; i++) {
        st.logoSlots[i] = typeof cfg.logoSlots[i] === 'string' ? cfg.logoSlots[i] : null;
      }
    }

    const ls = cfg.logoSettings;
    if (ls && typeof ls === 'object') {
      const logo = st.fx.logo;
      for (const k of ['fxMode', 'reveal', 'pos', 'scale', 'opacity', 'backdrop', 'activeSlot', 'aspect']) {
        if (typeof ls[k] === 'number') logo[k] = ls[k];
      }
      if (typeof ls.tint === 'boolean') logo.tint = ls.tint;
    }

    if (typeof cfg.logoDataUrl === 'string' && cfg.logoDataUrl) {
      const wasEnabled = Boolean(ls && ls.enabled);
      this.syncBridge.setLogoDataUrl(cfg.logoDataUrl, null);
      st.fx.logo.enabled = wasEnabled;
    } else if (ls && typeof ls.enabled === 'boolean') {
      st.fx.logo.enabled = ls.enabled;
    }
  }

  async load() {
    let cfg = null;

    if (this.useServer) {
      try {
        const resp = await fetch('/api/config', { cache: 'no-store' });
        if (resp.ok) {
          const data = await resp.json();
          if (data && data.ok) cfg = data.config || {};
        }
      } catch (_) {
        cfg = null;
      }
      if (cfg === null) {
        // Page served by another static server without our API: fall back to the browser storage
        this.useServer = false;
      }
    }

    if (!this.useServer) {
      try {
        const small = localStorage.getItem(LS_CONFIG_KEY);
        const logos = localStorage.getItem(LS_LOGOS_KEY);
        cfg = Object.assign({}, small ? JSON.parse(small) : {}, logos ? JSON.parse(logos) : {});
      } catch (_) {
        cfg = {};
      }
    }

    this._applyConfig(cfg);

    this.lastSmallJson = JSON.stringify(this._buildSmallSnapshot());
    this.lastLogoVersion = this.state.fx.logo.version;
    this.loaded = true;
  }

  async _save(smallSnap, includeLogos) {
    this.saving = true;
    try {
      if (this.useServer) {
        const config = includeLogos ? { ...smallSnap, ...this._buildLogoSnapshot() } : smallSnap;
        const resp = await fetch('/api/config', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ config })
        });
        this.lastSaveOk = resp.ok;
      } else {
        localStorage.setItem(LS_CONFIG_KEY, JSON.stringify(smallSnap));
        if (includeLogos) {
          try {
            localStorage.setItem(LS_LOGOS_KEY, JSON.stringify(this._buildLogoSnapshot()));
          } catch (_) {
            // Logos too big for browser storage: keep at least the mapping/presets saved
            console.warn('[AETHER-VJ] Los logos no caben en el almacenamiento del navegador. Usa el servidor (INICIAR-SERVIDOR-WIFI.bat) para guardarlos.');
          }
        }
        this.lastSaveOk = true;
      }
    } catch (_) {
      this.lastSaveOk = false;
    }
    this.saving = false;
  }

  tick(dt) {
    if (!this.loaded || this.saving) return;
    this.saveAccum += dt;
    if (this.saveAccum < SAVE_INTERVAL_SEC) return;
    this.saveAccum = 0;

    const smallSnap = this._buildSmallSnapshot();
    const smallJson = JSON.stringify(smallSnap);
    const logoVersion = this.state.fx.logo.version;
    const logosChanged = logoVersion !== this.lastLogoVersion;

    if (smallJson === this.lastSmallJson && !logosChanged) return;

    this.lastSmallJson = smallJson;
    this.lastLogoVersion = logoVersion;
    this._save(smallSnap, logosChanged);
  }
}


// ==================== MODULE: js/engine/midiClock.js ====================
/**
 * AETHER-VJ: Sincronización por MIDI Clock (Web MIDI API)
 * Escucha el reloj MIDI que envían las mesas de DJ (Pioneer DJM, Allen & Heath Xone, Rane...),
 * controladoras, Ableton Live o Traktor, y ajusta solo el BPM y la fase del compás.
 *
 * Mensajes usados:
 *   0xF8 Timing Clock (24 pulsos por negra)   → cálculo del BPM
 *   0xFA Start / 0xFB Continue                → alinea el inicio del compás
 *   0xFC Stop                                 → deja de seguir el reloj (el BPM se queda fijo)
 *
 * Nota: Chrome solo permite Web MIDI en contexto seguro, por eso hay que abrir la consola
 * desde http://localhost:8080 (servidor) y no con doble clic en el archivo.
 */

const PPQN = 24;
const TICK_WINDOW = 96;           // 4 negras de historial para un BPM estable
const RECEIVE_TIMEOUT_MS = 1200;  // Sin pulsos durante este tiempo = reloj perdido
class MidiClock {
  constructor(state) {
    this.state = state;
    this.access = null;
    this.tickTimes = new Float64Array(TICK_WINDOW);
    this.tickCount = 0;
    this.tickWriteIdx = 0;
    this.ticksSinceStart = 0;
    this.lastTickTime = 0;
    this.pendingBarAlign = false;
    this.smoothedBpm = 0;
    this._onMessage = this._onMessage.bind(this);

    this.state.midi.supported = typeof navigator !== 'undefined' && typeof navigator.requestMIDIAccess === 'function';
  }

  async enable() {
    const midi = this.state.midi;
    if (!midi.supported) {
      midi.enabled = false;
      return { ok: false, error: 'Este navegador no soporta MIDI. Usa Chrome o Chromium.' };
    }
    try {
      if (!this.access) {
        this.access = await navigator.requestMIDIAccess({ sysex: false });
        this.access.onstatechange = () => this._bindInputs();
      }
      this._bindInputs();
      midi.enabled = true;
      return { ok: true };
    } catch (err) {
      midi.enabled = false;
      return { ok: false, error: 'Permiso MIDI denegado o no disponible (abre la consola desde http://localhost:8080).' };
    }
  }

  disable() {
    const midi = this.state.midi;
    midi.enabled = false;
    midi.receiving = false;
    midi.clockBpm = 0;
    if (this.access) {
      this.access.inputs.forEach((input) => {
        input.onmidimessage = null;
      });
    }
    this._resetTicks();
  }

  _bindInputs() {
    if (!this.access) return;
    const names = [];
    this.access.inputs.forEach((input) => {
      input.onmidimessage = this._onMessage;
      names.push(input.name || 'MIDI');
    });
    if (!this.state.midi.receiving) {
      this.state.midi.deviceName = names.length ? names.join(', ') : '';
    }
  }

  _resetTicks() {
    this.tickCount = 0;
    this.tickWriteIdx = 0;
    this.smoothedBpm = 0;
  }

  _onMessage(event) {
    if (!this.state.midi.enabled) return;
    const data = event.data;
    if (!data || data.length === 0) return;
    const status = data[0];
    const now = event.timeStamp || performance.now();

    if (status === 0xF8) {
      this._handleTick(now, event.target ? event.target.name : '');
    } else if (status === 0xFA || status === 0xFB) {
      this.ticksSinceStart = 0;
      this.pendingBarAlign = status === 0xFA;
      this._resetTicks();
    } else if (status === 0xFC) {
      this.state.midi.receiving = false;
      this._resetTicks();
    }
  }

  _handleTick(now, deviceName) {
    const midi = this.state.midi;

    // A long gap means the clock restarted: drop old history so BPM doesn't average across the gap
    if (this.lastTickTime && now - this.lastTickTime > 500) {
      this._resetTicks();
    }
    this.lastTickTime = now;
    midi.receiving = true;
    if (deviceName) midi.deviceName = deviceName;

    this.tickTimes[this.tickWriteIdx] = now;
    this.tickWriteIdx = (this.tickWriteIdx + 1) % TICK_WINDOW;
    if (this.tickCount < TICK_WINDOW) this.tickCount += 1;

    // Need at least half a beat of ticks for a usable estimate
    if (this.tickCount >= PPQN / 2) {
      const newestIdx = (this.tickWriteIdx - 1 + TICK_WINDOW) % TICK_WINDOW;
      const oldestIdx = this.tickCount < TICK_WINDOW ? 0 : this.tickWriteIdx;
      const span = this.tickTimes[newestIdx] - this.tickTimes[oldestIdx];
      const intervals = this.tickCount - 1;
      if (span > 0 && intervals > 0) {
        const msPerTick = span / intervals;
        const rawBpm = 60000 / (msPerTick * PPQN);
        if (rawBpm >= 40 && rawBpm <= 240) {
          this.smoothedBpm = this.smoothedBpm ? this.smoothedBpm * 0.85 + rawBpm * 0.15 : rawBpm;
          const rounded = Math.round(this.smoothedBpm * 10) / 10;
          midi.clockBpm = rounded;
          this.state.bpm.value = Math.min(220, Math.max(60, rounded));
        }
      }
    }

    // Beat boundary: gently lock our beat phase to the incoming clock (only at x1, otherwise phase is meaningless)
    this.ticksSinceStart += 1;
    if (this.ticksSinceStart % PPQN === 0) {
      const bpm = this.state.bpm;
      if (this.pendingBarAlign) {
        // After a MIDI Start, snap to the next bar downbeat
        bpm.totalBeats = Math.ceil(bpm.totalBeats / 4) * 4;
        this.pendingBarAlign = false;
      } else if (bpm.multiplier === 1) {
        const frac = bpm.totalBeats - Math.floor(bpm.totalBeats);
        const correction = frac > 0.5 ? (1 - frac) : -frac;
        bpm.totalBeats += correction * 0.5;
      }
    }
  }

  update() {
    const midi = this.state.midi;
    if (midi.receiving && performance.now() - this.lastTickTime > RECEIVE_TIMEOUT_MS) {
      midi.receiving = false;
      this._resetTicks();
    }
  }
}


// ==================== MODULE: js/engine/mediaLayer.js ====================
/**
 * AETHER-VJ: Capa de Vídeo / GIF / Imagen / Cámara en directo
 * Carga el material que trae el DJ (MP4, WEBM, MOV, GIF animado, PNG/JPG) o una webcam USB
 * y entrega cada fotograma nuevo al renderizador WebGL para mezclarlo con los visuales y aplicarle efectos.
 */

const MAX_GIF_SIDE = 960;
function detectMediaKind(nameOrType = '') {
  const s = String(nameOrType).toLowerCase();
  if (s.includes('gif')) return 'gif';
  if (/(^image\/)|\.(png|jpe?g|webp|bmp|svg)(\?|$)/.test(s)) return 'image';
  return 'video';
}
class MediaLayer {
  constructor(state, stateKey = 'media') {
    this.state = state;
    this.stateKey = stateKey;
    this.video = null;
    this.image = null;
    this.stream = null;

    // GIF animado (WebCodecs ImageDecoder, decodificación perezosa fotograma a fotograma)
    this.gifDecoder = null;
    this.gifFrameCount = 0;
    this.gifFrameIndex = 0;
    this.gifBitmap = null;
    this.gifNextAt = 0;
    this.gifDecoding = false;
    this.gifToken = 0;

    this.currentKey = '';
    this.width = 0;
    this.height = 0;
    this.dirty = false;
    this.ready = false;
    this.lastError = '';
    this._blobUrl = '';
    this._rvfcActive = false;
    this.singleLoop = true;
    this.onVideoEnded = null;
    this.onMediaError = null;
  }

  get isPlaying() {
    const m = this.state[this.stateKey];
    return this.ready && m && m.enabled;
  }

  _sourceKey() {
    const m = this.state[this.stateKey];
    if (!m || m.source === 'none') return '';
    if (m.source === 'camera') return `camera|${m.cameraId || ''}|${m.version || 0}`;
    return `file|${m.url}|${m.version || 0}`;
  }

  /** Comprueba si el estado pide otro material y lo carga. Llamar una vez por fotograma. */
  sync() {
    const key = this._sourceKey();
    if (key !== this.currentKey) {
      this.currentKey = key;
      this._teardown();
      const m = this.state[this.stateKey];
      if (key) {
        if (m.source === 'camera') {
          this._startCamera(m.cameraId);
        } else if (m.kind === 'gif') {
          this._loadGif(m.url);
        } else if (m.kind === 'image') {
          this._loadImage(m.url);
        } else {
          this._loadVideo(m.url);
        }
      }
    }

    // Velocidad de reproducción en vivo y bucle único/lista
    const m = this.state[this.stateKey];
    if (this.video && m && m.source === 'file') {
      const rate = Math.max(0.25, Math.min(2.0, Number(m.speed) || 1.0));
      if (Math.abs(this.video.playbackRate - rate) > 0.001) {
        this.video.playbackRate = rate;
      }
      const wantLoop = Boolean(this.singleLoop);
      if (this.video.loop !== wantLoop) {
        this.video.loop = wantLoop;
      }
    }
  }

  /**
   * Devuelve la fuente a subir a la GPU si hay un fotograma nuevo (o null si no hace falta subir nada).
   */
  pollFrame(nowMs) {
    if (!this.ready) return null;

    if (this.video) {
      const v = this.video;
      if (v.readyState < 2 || v.videoWidth === 0) return null;
      const m = this.state[this.stateKey];
      if (v.paused && m && m.source === 'file') {
        v.play().catch(() => {});
      }
      this.width = v.videoWidth;
      this.height = v.videoHeight;
      if (this._rvfcActive) {
        if (!this.dirty) return null;
        this.dirty = false;
      }
      return v;
    }

    if (this.gifDecoder) {
      this._advanceGif(nowMs);
      if (this.dirty && this.gifBitmap) {
        this.dirty = false;
        return this.gifBitmap;
      }
      return null;
    }

    if (this.image && this.dirty) {
      this.dirty = false;
      return this.image;
    }
    return null;
  }

  async refreshCameras() {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.enumerateDevices) return [];
      const devices = await navigator.mediaDevices.enumerateDevices();
      const cams = devices
        .filter((d) => d.kind === 'videoinput')
        .map((d, i) => ({ deviceId: d.deviceId, label: d.label || `Cámara ${i + 1}` }));
      this.state.cameras = cams;
      return cams;
    } catch (_) {
      return [];
    }
  }

  /** Carga un fichero local (consola de PC) sin pasar por el servidor. */
  loadBlob(file) {
    if (!file) return;
    if (this._blobUrl) {
      try { URL.revokeObjectURL(this._blobUrl); } catch (_) {}
    }
    const url = URL.createObjectURL(file);
    this._blobUrl = url;
    const m = this.state[this.stateKey];
    m.source = 'file';
    m.url = url;
    m.kind = detectMediaKind(file.type || file.name);
    m.name = file.name || 'vídeo local';
    m.enabled = true;
    m.version = (m.version || 0) + 1;
  }

  _teardown() {
    this.ready = false;
    this.dirty = false;
    this.lastError = '';
    this._rvfcActive = false;
    this.gifToken += 1;

    if (this.video) {
      try {
        this.video.pause();
        this.video.removeAttribute('src');
        this.video.srcObject = null;
        this.video.load();
      } catch (_) {}
      this.video = null;
    }
    if (this.stream) {
      try { this.stream.getTracks().forEach((t) => t.stop()); } catch (_) {}
      this.stream = null;
    }
    if (this.gifDecoder) {
      try { this.gifDecoder.close(); } catch (_) {}
      this.gifDecoder = null;
    }
    if (this.gifBitmap) {
      try { this.gifBitmap.close(); } catch (_) {}
      this.gifBitmap = null;
    }
    this.gifDecoding = false;
    this.image = null;
  }

  _createVideoElement() {
    const v = document.createElement('video');
    v.muted = true;
    v.defaultMuted = true;
    v.loop = Boolean(this.singleLoop);
    v.playsInline = true;
    v.autoplay = true;
    v.preload = 'auto';
    v.crossOrigin = 'anonymous';
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    return v;
  }

  _watchVideoFrames(v) {
    if (typeof v.requestVideoFrameCallback !== 'function') return;
    this._rvfcActive = true;
    const onFrame = () => {
      if (this.video !== v) return;
      this.dirty = true;
      v.requestVideoFrameCallback(onFrame);
    };
    v.requestVideoFrameCallback(onFrame);
  }

  _loadVideo(url) {
    const v = this._createVideoElement();
    this.video = v;
    v.onloadeddata = () => {
      if (this.video !== v) return;
      this.width = v.videoWidth;
      this.height = v.videoHeight;
      this.ready = true;
      this.dirty = true;
      v.play().catch(() => {});
    };
    v.onended = () => {
      if (this.video !== v || v.loop) return;
      if (typeof this.onVideoEnded === 'function') this.onVideoEnded();
    };
    v.onerror = () => {
      if (this.video !== v) return;
      this.lastError = 'No se pudo reproducir el vídeo (formato no soportado o fichero dañado).';
      console.warn('[AETHER-VJ] Media error:', url);
      if (typeof this.onMediaError === 'function') this.onMediaError(url);
    };
    this._watchVideoFrames(v);
    v.src = url;
    v.load();
  }

  async _startCamera(deviceId) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.lastError = 'Este navegador no permite usar la cámara.';
      return;
    }
    const token = this.gifToken;
    try {
      const constraints = {
        audio: false,
        video: {
          width: { ideal: 1280 },
          height: { ideal: 720 },
          frameRate: { ideal: 30 }
        }
      };
      if (deviceId) constraints.video.deviceId = { exact: deviceId };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      if (token !== this.gifToken) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      this.stream = stream;
      const v = this._createVideoElement();
      v.loop = false;
      this.video = v;
      v.onloadeddata = () => {
        if (this.video !== v) return;
        this.width = v.videoWidth;
        this.height = v.videoHeight;
        this.ready = true;
        this.dirty = true;
        v.play().catch(() => {});
      };
      this._watchVideoFrames(v);
      v.srcObject = stream;
      // Con permiso ya concedido, los nombres de las cámaras son visibles
      this.refreshCameras();
    } catch (err) {
      this.lastError = 'No se pudo abrir la cámara: ' + (err && err.name ? err.name : 'error');
      console.warn('[AETHER-VJ] Camera error:', err);
    }
  }

  _loadImage(url) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (this.image !== img) return;
      this.width = img.naturalWidth;
      this.height = img.naturalHeight;
      this.ready = true;
      this.dirty = true;
    };
    img.onerror = () => {
      this.lastError = 'No se pudo cargar la imagen.';
      if (typeof this.onMediaError === 'function') this.onMediaError(url);
    };
    this.image = img;
    img.src = url;
  }

  async _loadGif(url) {
    const token = this.gifToken;
    if (typeof window.ImageDecoder === 'undefined') {
      // Sin WebCodecs: se muestra el primer fotograma como imagen fija
      this._loadImage(url);
      return;
    }
    try {
      const resp = await fetch(url);
      const buf = await resp.arrayBuffer();
      if (token !== this.gifToken) return;
      const decoder = new window.ImageDecoder({ data: buf, type: 'image/gif' });
      await decoder.tracks.ready;
      if (token !== this.gifToken) {
        decoder.close();
        return;
      }
      this.gifDecoder = decoder;
      this.gifFrameCount = Math.max(1, decoder.tracks.selectedTrack ? decoder.tracks.selectedTrack.frameCount : 1);
      this.gifFrameIndex = 0;
      this.gifNextAt = 0;
      this.ready = true;
      this._decodeGifFrame(0, token);
    } catch (err) {
      console.warn('[AETHER-VJ] GIF decode error, using static image:', err);
      if (token === this.gifToken) this._loadImage(url);
    }
  }

  async _decodeGifFrame(index, token) {
    if (!this.gifDecoder || this.gifDecoding) return;
    this.gifDecoding = true;
    try {
      const result = await this.gifDecoder.decode({ frameIndex: index });
      const frame = result.image;
      if (token !== this.gifToken) {
        frame.close();
        return;
      }
      const fw = frame.displayWidth || frame.codedWidth;
      const fh = frame.displayHeight || frame.codedHeight;
      const s = Math.min(1, MAX_GIF_SIDE / Math.max(fw, fh));
      const bmp = await createImageBitmap(frame, {
        resizeWidth: Math.max(1, Math.round(fw * s)),
        resizeHeight: Math.max(1, Math.round(fh * s))
      });
      // Duración del fotograma en µs (los GIF sin duración van a 10 fps)
      const durMs = frame.duration ? frame.duration / 1000 : 100;
      frame.close();
      if (token !== this.gifToken) {
        bmp.close();
        return;
      }
      if (this.gifBitmap) this.gifBitmap.close();
      this.gifBitmap = bmp;
      this.width = bmp.width;
      this.height = bmp.height;
      this.gifFrameIndex = index;
      const speed = Math.max(0.25, Math.min(2.0, Number(this.state.media.speed) || 1.0));
      this.gifNextAt = performance.now() + Math.max(20, durMs) / speed;
      this.dirty = true;
    } catch (err) {
      // Fin de pista o fotograma dañado: vuelve al principio
      this.gifFrameIndex = -1;
      this.gifNextAt = performance.now() + 100;
    } finally {
      this.gifDecoding = false;
    }
  }

  _advanceGif(nowMs) {
    if (!this.gifDecoder || this.gifDecoding || this.gifFrameCount <= 1) return;
    if (nowMs >= this.gifNextAt) {
      const next = (this.gifFrameIndex + 1) % this.gifFrameCount;
      this._decodeGifFrame(next, this.gifToken);
    }
  }
}


// ==================== MODULE: js/engine/signagePlayer.js ====================
/**
 * AETHER-VJ: Reproductor de Kiosco de Publicidad / Cartelería LED (Digital Signage)
 * Reproduce en bucle 24/7 un vídeo o un carrusel temporizado de fotos/GIFs/vídeos
 * desde /media/ en las proporciones X×Y y brillo configurados.
 */
class SignagePlayer {
  constructor(state, mediaLayer, syncBridge, signageKey = 'signage', mediaKey = 'media') {
    this.state = state;
    this.media = mediaLayer;
    this.syncBridge = syncBridge;
    this.signageKey = signageKey;
    this.mediaKey = mediaKey;
    this.libraryItems = [];
    this.slideElapsed = 0;
    this.loadingElapsed = 0;
    this.fadePhase = 'idle'; // 'idle' | 'out' | 'in'
    this.fadeElapsed = 0;
    this.pendingIndex = -1;
    this._lastRandomMode = 1;
    this._refreshing = false;
  }

  _sg() {
    return this.state[this.signageKey];
  }

  _med() {
    return this.state[this.mediaKey];
  }

  _buildValidEntry(it) {
    return {
      url: it.url,
      kind: ['video', 'gif', 'image'].includes(it.kind) ? it.kind : 'video',
      name: String(it.name || it.file || it.url.split('/').pop() || '').slice(0, 80)
    };
  }

  _getActiveItems() {
    const sg = this._sg();
    if (!sg) return [];
    const libByUrl = new Map();
    for (let i = 0; i < this.libraryItems.length; i++) {
      const it = this.libraryItems[i];
      if (it && it.url) libByUrl.set(it.url, this._buildValidEntry(it));
    }

    const customList = Array.isArray(sg.playlist)
      ? sg.playlist
          .filter((it) => it && typeof it.url === 'string' && /^\/media\/[^/\\]+$/.test(it.url))
          .filter((it) => libByUrl.size === 0 || libByUrl.has(it.url))
          .map((it) => libByUrl.get(it.url) || this._buildValidEntry(it))
      : [];

    if (sg.useAllMedia === false) {
      return customList;
    }

    // Todos los archivos de /media/, respetando el orden previo de playlist primero
    const seen = new Set();
    const merged = [];
    for (let i = 0; i < customList.length; i++) {
      if (!seen.has(customList[i].url)) {
        seen.add(customList[i].url);
        merged.push(customList[i]);
      }
    }
    for (let i = 0; i < this.libraryItems.length; i++) {
      const it = this.libraryItems[i];
      if (it && it.url && !seen.has(it.url)) {
        seen.add(it.url);
        merged.push(this._buildValidEntry(it));
      }
    }
    return merged;
  }

  async refreshLibrary(forceEnsurePlaying = false) {
    if (this._refreshing) return;
    if (typeof window === 'undefined' || !window.location.protocol.startsWith('http')) return;
    this._refreshing = true;
    try {
      const res = await fetch('/api/media-list', { cache: 'no-store' });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok && Array.isArray(data.items)) {
        // Dejar orden cronológico de subida por defecto para que las secuencias queden ordenadas
        this.libraryItems = data.items.slice().reverse();
        const libUrls = new Set(this.libraryItems.map((it) => it.url));
        const sg = this._sg();
        const med = this._med();
        if (sg && Array.isArray(sg.playlist) && sg.playlist.length) {
          sg.playlist = sg.playlist.filter((it) => it && libUrls.has(it.url));
        }
        if (sg && sg.enabled) {
          const active = this._getActiveItems();
          sg.totalItems = active.length;
          if (active.length === 0) {
            sg.currentIndex = 0;
            sg.currentName = '';
            sg.remainingSec = 0;
          } else {
            const curUrl = med ? med.url : '';
            const curMatch = active.findIndex((it) => it.url === curUrl);
            if (curMatch >= 0 && !forceEnsurePlaying) {
              sg.currentIndex = curMatch;
              sg.currentName = active[curMatch].name;
              if (this.media) {
                this.media.singleLoop = (active.length === 1 && active[curMatch].kind === 'video');
              }
            } else {
              this.goTo(curMatch >= 0 ? curMatch : 0, true);
            }
          }
        }
      }
    } catch (_) {
      // Sin servidor HTTP disponible
    } finally {
      this._refreshing = false;
    }
  }

  onConfigLoaded() {
    if (this.media) {
      this.media.onVideoEnded = () => {
        const sg = this._sg();
        if (sg && sg.enabled && !sg.paused) {
          this.next(false);
        }
      };
      this.media.onMediaError = () => {
        const sg = this._sg();
        if (sg && sg.enabled && sg.totalItems > 1) {
          this.next(true);
        }
      };
    }
    this.refreshLibrary(true);
  }

  activate(enable) {
    const sg = this._sg();
    if (!sg) return;
    sg.enabled = Boolean(enable);
    this.fadePhase = 'idle';
    this.fadeElapsed = 0;
    this.slideElapsed = 0;
    this.loadingElapsed = 0;
    sg.transProgress = 0.0;
    sg.transDir = 0.0;

    const m = this._med();
    if (sg.enabled) {
      sg.paused = false;
      if (m) {
        m.blend = 0;
        m.fx = 0;
        m.beatZoom = 0;
        m.mirror = false;
        m.speed = 1.0;
        m.fit = [0, 1, 2].includes(Number(sg.fit)) ? Number(sg.fit) : 0;
        m.opacity = 1.0;
      }
      this.refreshLibrary(true);
    } else {
      if (this.media) this.media.singleLoop = true;
      if (m) {
        m.opacity = 1.0;
        // En Zona 2: al apagarla, liberar inmediatamente su decodificador de vídeo/imagen
        if (this.mediaKey !== 'media') {
          m.enabled = false;
          m.source = 'none';
          m.url = '';
          m.version = (m.version || 0) + 1;
        }
      }
    }
  }

  _commitItem(idx, items) {
    const sg = this._sg();
    const m = this._med();
    if (!sg || !m || !items.length) return;
    const safeIdx = ((idx % items.length) + items.length) % items.length;
    const item = items[safeIdx];

    sg.currentIndex = safeIdx;
    sg.totalItems = items.length;
    sg.currentName = item.name || item.url.split('/').pop() || '';
    this.slideElapsed = 0;
    this.loadingElapsed = 0;

    if (this.media) {
      this.media.singleLoop = (items.length === 1 && item.kind === 'video');
    }

    m.source = 'file';
    m.url = item.url;
    m.kind = item.kind || 'video';
    m.name = sg.currentName;
    m.blend = 0;
    m.fx = 0;
    m.beatZoom = 0;
    m.mirror = false;
    m.speed = 1.0;
    m.fit = [0, 1, 2].includes(Number(sg.fit)) ? Number(sg.fit) : 0;
    m.enabled = true;
    m.version = (m.version || 0) + 1;
  }

  goTo(index, immediate = false) {
    const sg = this._sg();
    const m = this._med();
    if (!sg) return;
    const items = this._getActiveItems();
    sg.totalItems = items.length;
    if (!items.length) {
      sg.currentIndex = 0;
      sg.currentName = '';
      sg.remainingSec = 0;
      if (m && this.mediaKey !== 'media') {
        m.enabled = false;
        m.source = 'none';
        m.url = '';
        m.version = (m.version || 0) + 1;
      }
      return;
    }

    const trans = Number.isFinite(Number(sg.transition))
      ? Math.max(0, Math.min(6, Math.round(Number(sg.transition))))
      : ((Number(sg.fadeSeconds) || 0) > 0.02 ? 1 : 0);
    const fadeSec = Math.max(0, Math.min(3, Number(sg.fadeSeconds) || 0.7));
    if (immediate || trans === 0 || fadeSec <= 0.02 || items.length <= 1) {
      this.fadePhase = 'idle';
      sg.transProgress = 0.0;
      sg.transDir = 0.0;
      if (m) m.opacity = 1.0;
      this._commitItem(index, items);
      return;
    }

    let activeMode = trans;
    if (trans === 6) {
      const pool = [1, 2, 3, 4, 5].filter((mode) => mode !== this._lastRandomMode);
      activeMode = pool[Math.floor(Math.random() * pool.length)] || 1;
      this._lastRandomMode = activeMode;
    } else {
      activeMode = Math.max(1, Math.min(5, trans));
    }
    sg.transModeActive = activeMode;
    sg.transProgress = 0.0;
    sg.transDir = -1.0;
    this.pendingIndex = index;
    this.fadePhase = 'out';
    this.fadeElapsed = 0;
  }

  goToUrl(url) {
    const items = this._getActiveItems();
    const idx = items.findIndex((it) => it.url === url);
    this.goTo(idx >= 0 ? idx : 0, true);
  }

  next(immediate = false) {
    const sg = this._sg();
    if (!sg) return;
    this.goTo((sg.currentIndex || 0) + 1, immediate);
  }

  prev(immediate = false) {
    const sg = this._sg();
    if (!sg) return;
    this.goTo((sg.currentIndex || 0) - 1, immediate);
  }

  update(dt) {
    const sg = this._sg();
    const m = this._med();
    if (!sg || !sg.enabled || !m) return;

    // Mantener imagen limpia de publicidad sin mezcla ni deformaciones DJ
    m.blend = 0;
    m.fx = 0;
    m.beatZoom = 0;
    m.fit = [0, 1, 2].includes(Number(sg.fit)) ? Number(sg.fit) : 0;

    const items = this._getActiveItems();
    sg.totalItems = items.length;

    if (!items.length) {
      sg.currentIndex = 0;
      sg.currentName = '';
      sg.remainingSec = 0;
      m.opacity = 1.0;
      if (this.mediaKey !== 'media' && m.source !== 'none') {
        m.enabled = false;
        m.source = 'none';
        m.url = '';
        m.version = (m.version || 0) + 1;
      }
      return;
    }

    if (sg.currentIndex >= items.length) {
      this._commitItem(0, items);
    }
    const curItem = items[sg.currentIndex] || items[0];
    sg.currentName = curItem.name || '';
    if (this.media) {
      this.media.singleLoop = (items.length === 1 && curItem.kind === 'video');
    }

    // Gestión de transición GPU (out -> swap -> in)
    const halfFade = Math.max(0.05, (Math.max(0, Math.min(3, Number(sg.fadeSeconds) || 0.7))) * 0.5);
    m.opacity = 1.0;
    if (this.fadePhase === 'out') {
      this.fadeElapsed += dt;
      const t = Math.min(1, this.fadeElapsed / halfFade);
      sg.transProgress = t;
      sg.transDir = -1.0;
      if (t >= 1) {
        this._commitItem(this.pendingIndex, items);
        this.fadePhase = 'in';
        this.fadeElapsed = 0;
        sg.transProgress = 1.0;
        sg.transDir = 1.0;
      }
      return;
    } else if (this.fadePhase === 'in') {
      this.fadeElapsed += dt;
      const t = Math.min(1, this.fadeElapsed / halfFade);
      sg.transProgress = 1.0 - t;
      sg.transDir = 1.0;
      if (t >= 1) {
        this.fadePhase = 'idle';
        sg.transProgress = 0.0;
        sg.transDir = 0.0;
      }
    } else {
      sg.transProgress = 0.0;
      sg.transDir = 0.0;
    }

    if (sg.paused) return;

    // Temporizador del carrusel si hay 2 o más elementos
    if (items.length > 1) {
      if (curItem.kind === 'video') {
        const v = this.media ? this.media.video : null;
        if (v && Number.isFinite(v.duration) && v.duration > 0) {
          sg.remainingSec = Math.max(0, Math.ceil(v.duration - (v.currentTime || 0)));
          this.loadingElapsed = 0;
        } else {
          sg.remainingSec = 0;
          this.loadingElapsed += dt;
          if (this.loadingElapsed > 12) {
            this.loadingElapsed = 0;
            this.next(true);
          }
        }
      } else {
        const slideSec = Math.max(2, Math.min(300, Number(sg.slideSeconds) || 8));
        this.slideElapsed += dt;
        sg.remainingSec = Math.max(0, Math.ceil(slideSec - this.slideElapsed));
        if (this.slideElapsed >= slideSec) {
          this.slideElapsed = 0;
          this.next(false);
        }
      }
    } else {
      this.slideElapsed = 0;
      sg.remainingSec = 0;
    }
  }
}


// ==================== MODULE: js/engine/logoProcessor.js ====================
/**
 * AETHER-VJ: Logo inteligente
 * - Acepta PNG, JPG, WEBP y SVG (se rasteriza a alta resolución).
 * - Quita el fondo blanco / negro / de color uniforme con borde suave y sin halo (descontaminación de color).
 * - Recorta automáticamente el espacio vacío alrededor y limita a 1024 px para que la GPU vaya fluida.
 */

const MAX_SIDE = 2048;
const MIN_SVG_SIDE = 2048;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo leer la imagen del logo.'));
    img.src = src;
  });
}

function isSvgDataUrl(dataUrl) {
  return /^data:image\/svg\+xml/i.test(dataUrl);
}

/**
 * Analiza el borde de la imagen: devuelve si ya es transparente y el color medio del fondo si es uniforme.
 */
function analyzeBorder(data, w, h) {
  let count = 0;
  let transparent = 0;
  let sr = 0, sg = 0, sb = 0;
  const samples = [];
  const step = Math.max(1, Math.floor((w + h) / 400));
  const visit = (x, y) => {
    const i = (y * w + x) * 4;
    count++;
    if (data[i + 3] < 200) {
      transparent++;
      return;
    }
    sr += data[i]; sg += data[i + 1]; sb += data[i + 2];
    samples.push(i);
  };
  for (let x = 0; x < w; x += step) { visit(x, 0); visit(x, h - 1); }
  for (let y = 0; y < h; y += step) { visit(0, y); visit(w - 1, y); }

  const opaque = samples.length;
  const transparentRatio = count > 0 ? transparent / count : 0;
  if (opaque === 0) return { transparentRatio, uniform: false, bg: null };

  const bg = [sr / opaque, sg / opaque, sb / opaque];
  let close = 0;
  for (const i of samples) {
    const dr = data[i] - bg[0], dg = data[i + 1] - bg[1], db = data[i + 2] - bg[2];
    if (Math.sqrt(dr * dr + dg * dg + db * db) < 40) close++;
  }
  return { transparentRatio, uniform: close / opaque > 0.85, bg };
}

function keyOutBackground(data, bg, tolLow = 22, tolHigh = 70) {
  const [br, bgc, bb] = bg;
  for (let i = 0; i < data.length; i += 4) {
    const a0 = data[i + 3];
    if (a0 === 0) continue;
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const dr = r - br, dg = g - bgc, db = b - bb;
    const d = Math.sqrt(dr * dr + dg * dg + db * db);
    if (d <= tolLow) {
      data[i + 3] = 0;
      continue;
    }
    if (d >= tolHigh) continue;
    // Borde antialias: alfa suave + recuperar el color real del logo sin el halo del fondo
    let t = (d - tolLow) / (tolHigh - tolLow);
    t = t * t * (3 - 2 * t);
    const a = Math.max(0.02, t);
    data[i] = Math.max(0, Math.min(255, (r - br * (1 - a)) / a));
    data[i + 1] = Math.max(0, Math.min(255, (g - bgc * (1 - a)) / a));
    data[i + 2] = Math.max(0, Math.min(255, (b - bb * (1 - a)) / a));
    data[i + 3] = Math.round(a0 * a);
  }
}

function findOpaqueBounds(data, w, h) {
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    const row = y * w * 4;
    for (let x = 0; x < w; x++) {
      if (data[row + x * 4 + 3] > 10) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return null;
  return { minX, minY, maxX, maxY };
}

/**
 * @param {string} dataUrl  Imagen original (PNG/JPG/WEBP/SVG en dataURL)
 * @param {'auto'|'white'|'black'|'none'} mode
 * @returns {Promise<{dataUrl: string, aspect: number, removed: boolean}>}
 */
async function processLogoDataUrl(dataUrl, mode = 'auto') {
  const img = await loadImage(dataUrl);
  let srcW = img.naturalWidth || img.width;
  let srcH = img.naturalHeight || img.height;
  const svg = isSvgDataUrl(dataUrl);
  if (!srcW || !srcH) {
    // SVG sin tamaño declarado
    srcW = 1024;
    srcH = 512;
  }

  let scale = Math.min(1, MAX_SIDE / Math.max(srcW, srcH));
  if (svg) scale = MIN_SVG_SIDE / Math.max(srcW, srcH); // Vectorial: siempre nítido a 1024 px
  const w = Math.max(1, Math.round(srcW * scale));
  const h = Math.max(1, Math.round(srcH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, w, h);

  const imgData = ctx.getImageData(0, 0, w, h);
  const data = imgData.data;
  let removed = false;

  if (mode !== 'none') {
    const info = analyzeBorder(data, w, h);
    let bg = null;
    if (mode === 'white') bg = [255, 255, 255];
    else if (mode === 'black') bg = [0, 0, 0];
    else if (info.transparentRatio < 0.5 && info.uniform) bg = info.bg; // auto: solo si el fondo es liso
    if (bg) {
      keyOutBackground(data, bg);
      removed = true;
    }
  }

  // Recorte automático del espacio vacío (con un pequeño margen para los halos/neón)
  const bounds = findOpaqueBounds(data, w, h);
  ctx.putImageData(imgData, 0, 0);
  if (!bounds) {
    return { dataUrl: canvas.toDataURL('image/png'), aspect: w / h, removed };
  }
  const bw = bounds.maxX - bounds.minX + 1;
  const bh = bounds.maxY - bounds.minY + 1;
  const pad = Math.round(Math.max(bw, bh) * 0.04);
  const cx = Math.max(0, bounds.minX - pad);
  const cy = Math.max(0, bounds.minY - pad);
  const cw = Math.min(w - cx, bw + pad * 2);
  const ch = Math.min(h - cy, bh + pad * 2);

  const out = document.createElement('canvas');
  out.width = cw;
  out.height = ch;
  out.getContext('2d').drawImage(canvas, cx, cy, cw, ch, 0, 0, cw, ch);
  return { dataUrl: out.toDataURL('image/png'), aspect: cw / ch, removed };
}


// ==================== MODULE: js/engine/syncBridge.js ====================
/**
 * AETHER-VJ: High-Speed 60Hz Projector Synchronization Bridge
 * Synchronizes Master Console state with the Clean Output Projector Window
 * via BroadcastChannel and direct window reference for zero-latency Resolume / NDI / Spout capture.
 */





function evalPaletteRgb(paletteIndex, t) {
  const pal = PALETTES[paletteIndex] || PALETTES[0];
  if (!pal || !pal.a || !pal.b || !pal.c || !pal.d) return [0, 220, 255];
  const TAU = Math.PI * 2;
  const out = [0, 0, 0];
  for (let i = 0; i < 3; i++) {
    const val = pal.a[i] + pal.b[i] * Math.cos(TAU * (pal.c[i] * t + pal.d[i]));
    out[i] = Math.max(0, Math.min(255, Math.round(Math.max(0, Math.min(1, val)) * 255)));
  }
  return out;
}

const TEXT_PROPS = new Set(['enabled', 'content', 'font', 'fxMode', 'reveal', 'pos', 'scale', 'opacity', 'colorMode', 'backdrop', 'scrollSpeed']);
const MEDIA_PROPS = new Set(['enabled', 'opacity', 'blend', 'fx', 'fit', 'mirror', 'beatZoom', 'speed']);
const MASK_PROPS = new Set(['enabled', 'x', 'y', 'w', 'h', 'feather']);
const EDGE_PROPS = new Set(['mode', 'overlap', 'gamma', 'curve']);

function clampNum(v, lo, hi, fallback) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, n));
}
class SyncBridge {
  constructor(state, role = 'master') {
    this.state = state;
    this.role = role; // 'master' | 'projector'
    this.channel = null;
    this.projectorWindow = null;
    this.isProjectorConnected = false;
    this.lastHeartbeat = 0;
    this.autopilot = null;
    this.onBankChanged = null;
    this._lastSyncedLogoVersion = -1;
    this.remoteConnected = false;
    this.media = null;              // MediaLayer (para cámaras y ficheros locales)
    this.signage = null;            // SignagePlayer (para Modo Kiosco Publicidad)
    this.signage2 = null;           // SignagePlayer Zona 2 independiente
    this.edgeModeOverride = null;   // Ventana de proyector con ?blend=left|right
    this.logoProcessing = false;

    // Reusable compact payload object to avoid memory allocation per frame
    this.packet = {
      type: 'STATE_SYNC',
      renderTime: 0,
      accumulatedPhase: 0,
      entropySeed: 0,
      shapeMode: 0,
      styleMode: 0,
      sweepMode: 0,
      weightMode: 1,
      resolutionScale: 1.0,
      bgMode: 'SOLID',
      bgFillMode: 0,
      bgFillAutoResolved: 1,
      lineBeatMode: 0,
      deckA: 0,
      deckB: 1,
      crossfade: 0,
      paletteActive: 0,
      paletteTarget: 0,
      paletteMix: 0,
      macros: {
        speed: 0,
        scale: 0,
        complexity: 0,
        thickness: 0,
        rotation: 0,
        chaos: 0,
        strobe: 0,
        colorShift: 0
      },
      bpm: {
        beatPhase: 0,
        barPhase: 0,
        syncPulse: 0
      },
      audio: {
        bass: 0,
        mid: 0,
        high: 0
      },
      fx: {
        effect3dMode: 0,
        effect3dAmount: 0.55,
        logoEnabled: false,
        logoFxMode: 1,
        logoReveal: 0,
        logoScale: 0.44,
        logoOpacity: 0.96,
        logoBackdrop: 0.65,
        logoPos: 0,
        logoTint: false,
        logoAspect: 2.4,
        logoVersion: 0,
        kaleidoEnabled: false,
        kaleidoWet: 0,
        kaleidoAxes: 4,
        rgbShiftEnabled: false,
        rgbShiftWet: 0,
        feedbackEnabled: false,
        feedbackWet: 0,
        glitchEnabled: false,
        glitchWet: 0,
        pixelateEnabled: false,
        pixelateWet: 0,
        flashMomentary: false,
        invertKill: false,
        bwMonochrome: false,
        blackout: false,
        strobeBurst: false
      }
    };

    this._initChannel();
    this._initRemoteBridge();
  }

  attachControllers(autopilot, onBankChanged) {
    this.autopilot = autopilot;
    this.onBankChanged = onBankChanged;
  }

  attachMedia(mediaLayer) {
    this.media = mediaLayer;
  }

  attachSignage(signagePlayer) {
    this.signage = signagePlayer;
  }

  attachSignage2(signagePlayer2) {
    this.signage2 = signagePlayer2;
  }

  /**
   * Logo inteligente: quita el fondo, recorta y normaliza antes de ponerlo en pantalla.
   */
  processAndSetLogo(dataUrl, slotIndex, mode = 'auto') {
    if (typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image')) return;
    const st = this.state;
    this.logoProcessing = true;
    processLogoDataUrl(dataUrl, mode)
      .then((res) => {
        this.setLogoDataUrl(res.dataUrl, slotIndex);
        st.fx.logo.aspect = Math.max(0.25, Math.min(4.5, res.aspect));
        st.fx.logo.enabled = true;
      })
      .catch((err) => {
        console.warn('[AETHER-VJ] Logo processing failed, using original:', err);
        this.setLogoDataUrl(dataUrl, slotIndex);
        st.fx.logo.enabled = true;
      })
      .finally(() => {
        this.logoProcessing = false;
        this._pushStatusToRemoteServer();
      });
  }

  setLogoDataUrl(dataUrl, slotIndex = null) {
    const st = this.state;
    if (slotIndex !== null && slotIndex >= 0 && slotIndex < 4) {
      st.logoSlots[slotIndex] = dataUrl;
      st.fx.logo.activeSlot = slotIndex;
    }
    st.logoDataUrl = dataUrl || '';
    st.fx.logo.version = (st.fx.logo.version || 0) + 1;
    st.fx.logo.enabled = Boolean(dataUrl) || st.fx.logo.enabled;

    try {
      localStorage.setItem('aether_vj_logo_data', st.logoDataUrl);
    } catch (_) {}

    const logoMsg = {
      type: 'LOGO_DATA_SYNC',
      dataUrl: st.logoDataUrl,
      version: st.fx.logo.version
    };
    if (this.channel) {
      this.channel.postMessage(logoMsg);
    }
    if (this.projectorWindow && !this.projectorWindow.closed) {
      try {
        this.projectorWindow.postMessage(logoMsg, '*');
      } catch (_) {}
    }
  }

  _initChannel() {
    // Restore cached logo if present in localStorage
    try {
      const savedLogo = localStorage.getItem('aether_vj_logo_data');
      if (savedLogo) {
        this.state.logoDataUrl = savedLogo;
      }
    } catch (_) {}

    if (typeof BroadcastChannel !== 'undefined') {
      this.channel = new BroadcastChannel('aether_vj_sync_v1');
      this.channel.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;

        if (this.role === 'projector' && msg.type === 'STATE_SYNC') {
          this.applyPacketToState(msg);
        } else if (this.role === 'projector' && msg.type === 'LOGO_DATA_SYNC') {
          this.state.logoDataUrl = msg.dataUrl || '';
          this._lastSyncedLogoVersion = msg.version || 0;
        } else if (this.role === 'master' && msg.type === 'PROJECTOR_HEARTBEAT') {
          this.isProjectorConnected = true;
          this.lastHeartbeat = performance.now();
        } else if (this.role === 'master' && msg.type === 'REMOTE_COMMAND') {
          this._applyRemoteCommand(msg);
        }
      };
    }

    // Also allow direct same-origin callback and postMessage for file:// and http:// compatibility
    if (this.role === 'projector') {
      window.__aetherApplySyncPacket = (pkt) => this.applyPacketToState(pkt);
      window.addEventListener('message', (event) => {
        if (!event.data) return;
        if (event.data.type === 'STATE_SYNC') {
          this.applyPacketToState(event.data);
        } else if (event.data.type === 'LOGO_DATA_SYNC') {
          this.state.logoDataUrl = event.data.dataUrl || '';
          this._lastSyncedLogoVersion = event.data.version || 0;
        }
      });
      if (this.channel) {
        this.channel.postMessage({ type: 'PROJECTOR_HEARTBEAT' });
        setInterval(() => {
          this.channel.postMessage({ type: 'PROJECTOR_HEARTBEAT' });
        }, 1000);
      }
    }
  }

  _initRemoteBridge() {
    if (this.role !== 'master') return;
    if (typeof window === 'undefined' || !window.location.protocol.startsWith('http')) return;
    if (typeof EventSource === 'undefined') return;

    try {
      // Canal maestro: solo la propia máquina puede abrirlo (el servidor rechaza al resto)
      const es = new EventSource('/api/events?role=master');
      es.onopen = () => {
        this.remoteConnected = true;
        this._pushStatusToRemoteServer();
      };
      es.onmessage = (ev) => {
        try {
          const msg = JSON.parse(ev.data);
          if (msg && msg.type === 'REMOTE_COMMAND') {
            this._applyRemoteCommand(msg);
            this._pushStatusToRemoteServer();
          }
        } catch (_) {}
      };
      es.onerror = () => {
        this.remoteConnected = false;
      };

      setInterval(() => {
        if (this.remoteConnected) {
          this._pushStatusToRemoteServer();
        }
      }, 800);

      // Canal rápido 5Hz exclusivo para sincronización de Luces GrandDas (:3031)
      setInterval(() => {
        if (this.remoteConnected) {
          this._pushLightSyncToServer();
        }
      }, 200);
    } catch (_) {}
  }

  _buildLightSyncPayload() {
    const st = this.state;
    const palIdx = Number(st.paletteTarget) || 0;
    const pulse = Math.max(Number(st.bpm && st.bpm.syncPulse) || 0, Number(st.audio && st.audio.subKickPulse) || 0);
    return {
      bpm: Math.round(((st.bpm && st.bpm.value) || 126) * 10) / 10,
      currentBeat: (st.bpm && st.bpm.currentBeatInBar) || 1,
      beatPulse: Math.round(clampNum(pulse, 0, 1, 0) * 1000) / 1000,
      audioBass: Math.round(clampNum(st.audio && st.audio.bass, 0, 1, 0) * 1000) / 1000,
      audioMid: Math.round(clampNum(st.audio && st.audio.mid, 0, 1, 0) * 1000) / 1000,
      audioHigh: Math.round(clampNum(st.audio && st.audio.high, 0, 1, 0) * 1000) / 1000,
      paletteTarget: palIdx,
      paletteRgbA: evalPaletteRgb(palIdx, 0.22),
      paletteRgbB: evalPaletteRgb(palIdx, 0.72),
      blackout: Boolean(st.fx && st.fx.blackout),
      flash: Boolean(st.fx && st.fx.flashMomentary),
      strobeBurst: Boolean(st.fx && st.fx.strobeBurst),
      safeStrobe: !st.fx || st.fx.safeStrobe !== false
    };
  }

  _pushLightSyncToServer() {
    if (!this.remoteConnected) return;
    fetch('/api/light-sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this._buildLightSyncPayload())
    }).catch(() => {});
  }

  _pushStatusToRemoteServer() {
    if (!this.remoteConnected) return;
    const st = this.state;
    const dominantGenIdx = st.crossfade >= 0.5 ? st.deckB : st.deckA;
    const macrosPayload = {};
    const macroBarSteps = {};
    const macroAudioBands = {};
    for (let i = 0; i < MACRO_DEFS.length; i++) {
      const k = MACRO_DEFS[i].key;
      if (st.macros[k]) {
        macrosPayload[k] = Math.round(st.macros[k].base * 100) / 100;
        macroBarSteps[k] = Number(st.macros[k].barStepBars) || 0;
        macroAudioBands[k] = st.macros[k].audioBand || 'none';
      }
    }
    const payload = {
      activeGen: dominantGenIdx,
      activeBankTab: st.activeBankTab,
      autopilotPool: st.autopilotBankPool,
      autopilotEnabled: st.autopilot.enabled,
      autopilotMode: st.autopilot.mode,
      lfoMasterEnabled: Boolean(st.autopilot.lfoMasterEnabled),
      autoRotatePalette: Boolean(st.autoRotatePalette),
      autopilotTriggerUnit: st.autopilot.triggerUnit || 'BARS',
      autopilotTriggerBars: st.autopilot.triggerBars || 32,
      autopilotTriggerSeconds: st.autopilot.triggerSeconds || 45,
      autopilotProgress: Math.round((st.autopilot.sceneProgress || 0) * 100),
      scenesPlayed: st.autopilot.scenesPlayed || 1,
      autoMods: Object.assign({}, st.autoMods || {}, {
        palette: Boolean(st.autoRotatePalette),
        allActive: Boolean(this.autopilot && this.autopilot.areAllAutoModsActive && this.autopilot.areAllAutoModsActive())
      }),
      macros: macrosPayload,
      macroBarSteps,
      macroAudioBands,
      currentBar: st.bpm.currentBar || 1,
      currentBeat: st.bpm.currentBeatInBar || 1,
      postFx: {
        bypass: Boolean(st.pureFlatBypassFx),
        kaleidoEnabled: Boolean(st.fx.kaleidoscope.enabled),
        kaleidoAxes: st.fx.kaleidoscope.axes || 2,
        kaleidoWet: st.fx.kaleidoscope.wet,
        rgbShiftEnabled: Boolean(st.fx.rgbShift.enabled),
        rgbShiftWet: st.fx.rgbShift.wet,
        feedbackEnabled: Boolean(st.fx.feedback.enabled),
        feedbackWet: st.fx.feedback.wet,
        glitchEnabled: Boolean(st.fx.glitch.enabled),
        pixelateEnabled: Boolean(st.fx.pixelate.enabled),
        kaleidoscope: st.fx.kaleidoscope,
        rgbShift: st.fx.rgbShift,
        feedback: st.fx.feedback,
        glitch: st.fx.glitch,
        pixelate: st.fx.pixelate
      },
      shapeMode: st.shapeMode,
      styleMode: st.styleMode,
      weightMode: st.weightMode,
      sweepMode: st.sweepMode,
      effect3dMode: st.fx.effect3d ? st.fx.effect3d.mode : 0,
      effect3dAmount: st.fx.effect3d ? st.fx.effect3d.amount : 0.55,
      paletteTarget: st.paletteTarget,
      bpm: Math.round(st.bpm.value * 10) / 10,
      bgMode: st.bgMode,
      bgFillMode: Number(st.bgFillMode) || 0,
      bgFillAutoResolved: Number(st.bgFillAutoResolved) || 1,
      lineBeatMode: Number(st.lineBeatMode) || 0,
      fps: Math.round(st.fps),
      activeWizardPreset: st.activeWizardPreset || '',
      wizardSpeed: st.wizardSpeed || 'normal',
      logo: {
        enabled: st.fx.logo.enabled,
        fxMode: st.fx.logo.fxMode,
        reveal: st.fx.logo.reveal || 0,
        scale: st.fx.logo.scale,
        opacity: st.fx.logo.opacity,
        backdrop: st.fx.logo.backdrop,
        pos: st.fx.logo.pos,
        tint: st.fx.logo.tint,
        activeSlot: st.fx.logo.activeSlot,
        hasSlots: st.logoSlots.map((s) => Boolean(s))
      },
      mapping: st.fx.mapping,
      output: st.fx.output,
      safeStrobe: st.fx.safeStrobe !== false,
      calmColor: st.calmColor !== false,
      midi: {
        enabled: Boolean(st.midi && st.midi.enabled),
        receiving: Boolean(st.midi && st.midi.receiving)
      },
      presets: (st.presets || []).map((p) => (p ? { name: p.name } : null)),
      text: st.text,
      media: st.media && st.media.url && st.media.url.startsWith('blob:')
        ? Object.assign({}, st.media, { url: '' })
        : st.media,
      mediaPlaying: Boolean(this.media && this.media.isPlaying),
      mediaError: this.media ? this.media.lastError : '',
      media2Url: (st.media2 && st.media2.url && !st.media2.url.startsWith('blob:')) ? st.media2.url : '',
      signage: st.signage,
      signage2: st.signage2,
      blackout: Boolean(st.fx && st.fx.blackout),
      transition: st.transition,
      edgeBlend: st.fx.edgeBlend,
      cameras: st.cameras || [],
      logoProcessing: this.logoProcessing,
      ...this._buildLightSyncPayload()
    };
    fetch('/api/master-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  }

  _applyRemoteCommand(cmd) {
    const st = this.state;
    if (!cmd || !cmd.action) return;

    switch (cmd.action) {
      case 'CALM_PRESET':
        if (this.autopilot) this.autopilot.applyCalmStagePreset();
        break;
      case 'APPLY_WIZARD_PRESET':
        if (this.autopilot && cmd.presetId) this.autopilot.applyWizardPreset(String(cmd.presetId));
        break;
      case 'SET_WIZARD_SPEED':
        if (this.autopilot && cmd.speed) this.autopilot.applyWizardSpeed(String(cmd.speed));
        break;
      case 'SET_WIZARD_BARS':
        if (this.autopilot && cmd.bars !== undefined) this.autopilot.applyWizardBars(Number(cmd.bars));
        break;
      case 'SET_BG_FILL': {
        st.bgFillMode = clampNum(cmd.value, 0, 5, 0) | 0;
        const domGen = st.crossfade >= 0.5 ? st.deckB : st.deckA;
        if (st.bgFillMode >= 1 && st.bgFillMode <= 4 && domGen >= 48 && this.autopilot) {
          this.autopilot.triggerNextScene(16);
        }
        break;
      }
      case 'NEXT_SCENE':
        if (this.autopilot) this.autopilot.triggerNextScene(cmd.genId);
        break;
      case 'SELECT_BANK':
        if (cmd.bank) {
          st.activeBankTab = cmd.bank;
          if (this.onBankChanged) this.onBankChanged();
        }
        break;
      case 'SELECT_POOL':
        if (cmd.pool) {
          st.autopilotBankPool = cmd.pool;
          if (['PRO', 'HOLO', 'ART', 'TUN', 'OPT', 'FLX', 'PIX', 'RIG', 'SPK', 'NEO', 'LAS', 'CYB', 'PRZ', 'DOT', 'STR', 'WAV', 'KLD', 'ARC', 'OPT2', 'FLT', 'MIN', 'MOT', 'GEO', 'KIN', 'SPC'].includes(cmd.pool)) {
            st.activeBankTab = cmd.pool;
            if (this.onBankChanged) this.onBankChanged();
          }
          if (st.autoMods && this.autopilot && typeof this.autopilot._getAllowedGenerators === 'function') {
            const allowed = this.autopilot._getAllowedGenerators();
            st.autoMods.lapTotalLoops = Math.max(1, allowed.length);
            st.autoMods.visitedInLap = (st.autoMods.visitedInLap || []).filter((id) => allowed.includes(id));
            st.autoMods.loopsInCurrentLap = Math.max(1, st.autoMods.visitedInLap.length);
          }
        }
        break;
      case 'SET_SHAPE':
        st.shapeMode = Number(cmd.value) || 0;
        break;
      case 'SET_STYLE':
        st.styleMode = Number(cmd.value) || 0;
        if (st.styleMode === 1 && !(st.autoMods && st.autoMods.postFx)) {
          st.fx.kaleidoscope.enabled = false;
          st.fx.rgbShift.enabled = false;
          st.fx.feedback.enabled = false;
          st.fx.glitch.enabled = false;
          st.fx.pixelate.enabled = false;
        }
        break;
      case 'SET_WEIGHT':
        st.weightMode = Number(cmd.value) || 0;
        break;
      case 'SET_SWEEP':
        st.sweepMode = Number(cmd.value) || 0;
        break;
      case 'SET_3D_MODE':
        st.fx.effect3d.mode = Number(cmd.value) || 0;
        break;
      case 'SET_3D_AMOUNT':
        st.fx.effect3d.amount = Math.max(0.1, Math.min(1.0, Number(cmd.value) || 0.55));
        break;
      case 'SET_PALETTE':
        st.paletteActive = st.paletteTarget;
        st.paletteTarget = Number(cmd.value) || 0;
        st.paletteMix = 0.0;
        st.paletteFastFade = true;
        break;
      case 'SET_BPM':
        st.bpm.value = Math.max(60, Math.min(200, Number(cmd.value) || 126));
        break;
      case 'TAP_TEMPO':
        if (this.autopilot) this.autopilot.registerTapTempo();
        break;
      case 'SET_AUTOPILOT':
        st.autopilot.enabled = Boolean(cmd.value);
        break;
      case 'SET_AUTOPILOT_MODE':
        if (cmd.mode || cmd.value) st.autopilot.mode = cmd.mode || cmd.value;
        break;
      case 'SET_LFO_MASTER':
        st.autopilot.lfoMasterEnabled = Boolean(cmd.value);
        break;
      case 'SET_AUTOPILOT_TRIGGER':
        if (cmd.unit === 'BARS' || cmd.unit === 'SECONDS') {
          st.autopilot.triggerUnit = cmd.unit;
        }
        if (typeof cmd.value === 'number' && Number.isFinite(cmd.value)) {
          if (st.autopilot.triggerUnit === 'BARS') {
            st.autopilot.triggerBars = Math.max(1, Math.min(256, Math.round(cmd.value)));
          } else {
            st.autopilot.triggerSeconds = Math.max(4, Math.min(600, Math.round(cmd.value)));
          }
          st.autopilot.barsElapsedInScene = 0;
          st.autopilot.secondsElapsedInScene = 0;
          st.autopilot.sceneProgress = 0.0;
        }
        break;
      case 'SET_AUTO_MOD':
        if (!st.autoMods) st.autoMods = {};
        if (cmd.key === 'palette') {
          st.autoRotatePalette = Boolean(cmd.value);
        } else if (['shape', 'style', 'weight', 'sweep', 'effect3d', 'postFx', 'logoFx', 'textFx', 'mediaFx'].includes(cmd.key)) {
          st.autoMods[cmd.key] = Boolean(cmd.value);
        }
        break;
      case 'SET_ALL_AUTO':
        if (this.autopilot && typeof this.autopilot.setAllAutoMods === 'function') {
          this.autopilot.setAllAutoMods(Boolean(cmd.value));
        }
        break;
      case 'SET_AUTO_CHANGE_EVERY':
        if (!st.autoMods) st.autoMods = {};
        st.autoMods.changeEvery = cmd.value === 'SCENE' ? 'SCENE' : 'LAP';
        break;
      case 'STEP_AUTO_MODS_NOW':
        if (this.autopilot && typeof this.autopilot.stepAutoModifiers === 'function') {
          this.autopilot.stepAutoModifiers(true);
        }
        break;
      case 'MUTATE_MACROS':
        if (this.autopilot && typeof this.autopilot.randomizeMacrosNow === 'function') {
          this.autopilot.randomizeMacrosNow();
        }
        break;
      case 'SET_POST_FX':
        if (cmd.key === 'bypass' || cmd.prop === 'bypass') {
          st.pureFlatBypassFx = Boolean(cmd.enabled !== undefined ? cmd.enabled : cmd.value);
          if (st.pureFlatBypassFx) {
            st.fx.kaleidoscope.enabled = false;
            st.fx.rgbShift.enabled = false;
            st.fx.feedback.enabled = false;
            st.fx.glitch.enabled = false;
            st.fx.pixelate.enabled = false;
          }
        } else if (cmd.prop) {
          const propMap = {
            kaleidoEnabled: ['kaleidoscope', 'enabled'],
            kaleidoAxes: ['kaleidoscope', 'axes'],
            kaleidoWet: ['kaleidoscope', 'wet'],
            rgbShiftEnabled: ['rgbShift', 'enabled'],
            rgbShiftWet: ['rgbShift', 'wet'],
            feedbackEnabled: ['feedback', 'enabled'],
            feedbackWet: ['feedback', 'wet'],
            glitchEnabled: ['glitch', 'enabled'],
            pixelateEnabled: ['pixelate', 'enabled']
          };
          const target = propMap[cmd.prop];
          if (target && st.fx[target[0]]) {
            const slot = st.fx[target[0]];
            const field = target[1];
            if (field === 'enabled') {
              slot.enabled = Boolean(cmd.value);
              if (slot.enabled) st.pureFlatBypassFx = false;
            } else if (field === 'axes') {
              slot.axes = [2, 4, 8].includes(Number(cmd.value)) ? Number(cmd.value) : 2;
              slot.enabled = true;
              st.pureFlatBypassFx = false;
            } else if (field === 'wet') {
              slot.wet = clampNum(cmd.value, 0, 1, slot.wet);
              if (slot.wet > 0.02) {
                slot.enabled = true;
                st.pureFlatBypassFx = false;
              }
            }
          }
        } else if (['kaleidoscope', 'rgbShift', 'feedback', 'glitch', 'pixelate'].includes(cmd.key)) {
          const fxSlot = st.fx[cmd.key];
          if (fxSlot) {
            if (typeof cmd.enabled === 'boolean') {
              fxSlot.enabled = cmd.enabled;
              if (cmd.enabled) st.pureFlatBypassFx = false;
            }
            if (typeof cmd.wet === 'number' && Number.isFinite(cmd.wet)) {
              fxSlot.wet = clampNum(cmd.wet, 0, 1, fxSlot.wet);
              if (fxSlot.wet > 0.02) {
                fxSlot.enabled = true;
                st.pureFlatBypassFx = false;
              }
            }
            if (cmd.key === 'kaleidoscope' && typeof cmd.axes === 'number') {
              fxSlot.axes = [2, 4, 8].includes(cmd.axes) ? cmd.axes : 2;
              fxSlot.enabled = true;
              st.pureFlatBypassFx = false;
            }
          }
        }
        break;
      case 'SET_MACRO':
        if (cmd.key && st.macros[cmd.key]) {
          const v = Math.max(0.0, Math.min(1.0, Number(cmd.value) || 0));
          st.macros[cmd.key].base = v;
          if (this.autopilot && this.autopilot.macroBaseTargets) {
            this.autopilot.macroBaseTargets[cmd.key] = v;
          }
        }
        break;
      case 'SET_MACRO_BAR_STEP':
        if (cmd.key && st.macros[cmd.key]) {
          const bars = Number(cmd.bars) || 0;
          st.macros[cmd.key].barStepBars = BAR_STEP_OPTIONS.includes(bars) ? bars : 0;
          if (st.macros[cmd.key].barStepBars > 0) {
            const seq = BAR_STEP_SEQUENCES[cmd.key];
            if (Array.isArray(seq) && seq.length > 0) {
              const nextIdx = ((st.macros[cmd.key].barStepIndex || 0) + 1) % seq.length;
              st.macros[cmd.key].barStepIndex = nextIdx;
              const nextVal = seq[nextIdx];
              st.macros[cmd.key].base = nextVal;
              if (this.autopilot && this.autopilot.macroBaseTargets) {
                this.autopilot.macroBaseTargets[cmd.key] = nextVal;
              }
            }
          }
        }
        break;
      case 'SET_MACRO_AUDIO_BAND':
        if (cmd.key && st.macros[cmd.key]) {
          const band = ['none', 'bass', 'mid', 'high'].includes(cmd.band) ? cmd.band : 'none';
          st.macros[cmd.key].audioBand = band;
          if (band !== 'none' && st.macros[cmd.key].audioAmount < 0.1) {
            st.macros[cmd.key].audioAmount = 0.35;
          }
        }
        break;
      case 'SET_AUTO_BAR_STEPS_PRESET': {
        const anyActive = Object.values(st.macros).some((m) => (Number(m.barStepBars) || 0) > 0);
        const turnOn = cmd.enabled !== undefined ? Boolean(cmd.enabled) : !anyActive;
        if (turnOn) {
          const preset = {
            speed: 0,
            scale: 4,
            complexity: 8,
            thickness: 0,
            rotation: 8,
            chaos: 16,
            strobe: 0,
            colorShift: 16
          };
          for (const k of Object.keys(st.macros)) {
            st.macros[k].barStepBars = preset[k] || 0;
          }
        } else {
          for (const k of Object.keys(st.macros)) {
            st.macros[k].barStepBars = 0;
          }
        }
        break;
      }
      case 'UPLOAD_LOGO':
        if (typeof cmd.dataUrl === 'string') {
          const slot = (typeof cmd.slot === 'number') ? cmd.slot : st.fx.logo.activeSlot;
          const mode = ['auto', 'white', 'black', 'none'].includes(cmd.bgRemove) ? cmd.bgRemove : 'auto';
          this.processAndSetLogo(cmd.dataUrl, slot, mode);
        }
        break;
      case 'PROCESS_LOGO':
        if (st.logoDataUrl) {
          const mode = ['auto', 'white', 'black'].includes(cmd.mode) ? cmd.mode : 'auto';
          this.processAndSetLogo(st.logoDataUrl, st.fx.logo.activeSlot, mode);
        }
        break;
      case 'SET_TEXT_PROP':
        if (cmd.prop && TEXT_PROPS.has(cmd.prop) && st.text) {
          const t = st.text;
          switch (cmd.prop) {
            case 'content':
              t.content = String(cmd.value ?? '').replace(/\r/g, '').slice(0, 140);
              t.version = (t.version || 0) + 1;
              if (t.content.trim()) t.enabled = true;
              break;
            case 'enabled':
              t.enabled = Boolean(cmd.value);
              break;
            case 'font':
              t.font = clampNum(cmd.value, 0, 3, 0) | 0;
              t.version = (t.version || 0) + 1;
              break;
            case 'fxMode':
              t.fxMode = clampNum(cmd.value, 0, 13, 1) | 0;
              break;
            case 'reveal':
              t.reveal = clampNum(cmd.value, 0, 5, 0) | 0;
              break;
            case 'pos':
              t.pos = clampNum(cmd.value, 0, 2, 0) | 0;
              break;
            case 'colorMode':
              t.colorMode = clampNum(cmd.value, 0, 2, 0) | 0;
              break;
            case 'scale':
              t.scale = clampNum(cmd.value, 0.15, 1.0, 0.5);
              break;
            case 'opacity':
              t.opacity = clampNum(cmd.value, 0.1, 1.0, 1.0);
              break;
            case 'backdrop':
              t.backdrop = clampNum(cmd.value, 0, 1, 0.4);
              break;
            case 'scrollSpeed':
              t.scrollSpeed = clampNum(cmd.value, 0.05, 1.0, 0.5);
              break;
          }
        }
        break;
      case 'SET_MEDIA_PROP':
        if (cmd.prop && MEDIA_PROPS.has(cmd.prop) && st.media) {
          const m = st.media;
          switch (cmd.prop) {
            case 'enabled': m.enabled = Boolean(cmd.value); break;
            case 'mirror': m.mirror = Boolean(cmd.value); break;
            case 'opacity': m.opacity = clampNum(cmd.value, 0, 1, 1); break;
            case 'blend': m.blend = clampNum(cmd.value, 0, 4, 0) | 0; break;
            case 'fx': m.fx = clampNum(cmd.value, 0, 6, 0) | 0; break;
            case 'fit': m.fit = clampNum(cmd.value, 0, 2, 0) | 0; break;
            case 'beatZoom': m.beatZoom = clampNum(cmd.value, 0, 1, 0); break;
            case 'speed': m.speed = clampNum(cmd.value, 0.25, 2, 1); break;
          }
        }
        break;
      case 'LOAD_MEDIA':
        if (typeof cmd.url === 'string' && /^\/media\/[^/\\]+$/.test(cmd.url)) {
          const m = st.media;
          m.source = 'file';
          m.url = cmd.url;
          m.kind = ['video', 'gif', 'image'].includes(cmd.kind) ? cmd.kind : detectMediaKind(cmd.url);
          m.name = String(cmd.name || cmd.url.split('/').pop()).slice(0, 80);
          m.enabled = true;
          m.version = (m.version || 0) + 1;
        }
        break;
      case 'LOAD_MEDIA_BLOB':
        if (this.media && cmd.file) {
          this.media.loadBlob(cmd.file);
        }
        break;
      case 'CAMERA_ON': {
        const m = st.media;
        m.source = 'camera';
        m.cameraId = typeof cmd.deviceId === 'string' ? cmd.deviceId : (m.cameraId || '');
        m.kind = 'video';
        m.url = '';
        const cam = (st.cameras || []).find((c) => c.deviceId === m.cameraId);
        m.name = cam ? cam.label : 'Cámara en directo';
        m.enabled = true;
        m.version = (m.version || 0) + 1;
        break;
      }
      case 'MEDIA_STOP': {
        const m = st.media;
        m.enabled = false;
        m.source = 'none';
        m.url = '';
        m.name = '';
        m.version = (m.version || 0) + 1;
        break;
      }
      case 'REFRESH_CAMERAS':
        if (this.media) {
          this.media.refreshCameras().then(() => this._pushStatusToRemoteServer());
        }
        break;
      case 'SET_TRANSITION': {
        const bars = Number(cmd.bars);
        if (TRANSITION_BARS.includes(bars)) st.transition.bars = bars;
        break;
      }
      case 'SET_CORNER': {
        const map = st.fx.mapping;
        const key = Number(cmd.proj) === 1 ? 'corners2' : 'corners';
        const idx = Number(cmd.index);
        if (!Array.isArray(map[key])) map[key] = defaultCorners();
        if (idx >= 0 && idx < 4) {
          // Nuevo array para que la persistencia y la ventana de proyector detecten el cambio
          const next = map[key].map((p) => [p[0], p[1]]);
          next[idx] = [clampNum(cmd.x, -0.5, 1.5, next[idx][0]), clampNum(cmd.y, -0.5, 1.5, next[idx][1])];
          map[key] = next;
        }
        break;
      }
      case 'RESET_CORNERS': {
        const map = st.fx.mapping;
        if (cmd.proj === undefined || cmd.proj === null || Number(cmd.proj) === 0) map.corners = defaultCorners();
        if (cmd.proj === undefined || cmd.proj === null || Number(cmd.proj) === 1) map.corners2 = defaultCorners();
        break;
      }
      case 'SET_MASK': {
        const map = st.fx.mapping;
        const idx = Number(cmd.index);
        if (!Array.isArray(map.masks)) map.masks = defaultMasks();
        if (idx >= 0 && idx < 4 && MASK_PROPS.has(cmd.prop)) {
          const next = map.masks.map((mk) => ({ ...mk }));
          if (cmd.prop === 'enabled') next[idx].enabled = Boolean(cmd.value);
          else if (cmd.prop === 'feather') next[idx].feather = clampNum(cmd.value, 0.0005, 0.2, 0.01);
          else next[idx][cmd.prop] = clampNum(cmd.value, 0, 1, next[idx][cmd.prop]);
          map.masks = next;
        }
        break;
      }
      case 'SET_EDGE_PROP': {
        const eb = st.fx.edgeBlend;
        if (eb && EDGE_PROPS.has(cmd.prop)) {
          if (cmd.prop === 'mode') eb.mode = clampNum(cmd.value, 0, 3, 0) | 0;
          else if (cmd.prop === 'overlap') eb.overlap = clampNum(cmd.value, 0.02, 0.45, 0.15);
          else if (cmd.prop === 'gamma') eb.gamma = clampNum(cmd.value, 1.0, 3.0, 2.2);
          else if (cmd.prop === 'curve') eb.curve = clampNum(cmd.value, 1.0, 4.0, 2.0);
        }
        break;
      }
      case 'SELECT_LOGO_SLOT': {
        const slot = Number(cmd.slot) || 0;
        st.fx.logo.activeSlot = slot;
        if (st.logoSlots[slot]) {
          this.setLogoDataUrl(st.logoSlots[slot], slot);
          st.fx.logo.enabled = true;
        }
        break;
      }
      case 'SET_LOGO_PROP':
        if (cmd.prop && cmd.prop in st.fx.logo) {
          if (cmd.prop === 'fxMode') st.fx.logo.fxMode = clampNum(cmd.value, 0, 11, 1) | 0;
          else if (cmd.prop === 'reveal') st.fx.logo.reveal = clampNum(cmd.value, 0, 5, 0) | 0;
          else st.fx.logo[cmd.prop] = cmd.value;
        }
        break;
      case 'SET_MAP_PROP':
        if (cmd.prop && st.fx.mapping && cmd.prop in st.fx.mapping) {
          st.fx.mapping[cmd.prop] = cmd.value;
          if (cmd.prop === 'sliceOutlineAuto' && Boolean(cmd.value) && !(st.fx.mapping.sliceOutlineMode > 0)) {
            st.fx.mapping.sliceOutlineMode = 2;
          }
        }
        break;
      case 'SET_CUSTOM_SLICE': {
        const map = st.fx.mapping;
        const idx = Number(cmd.index);
        if (!Array.isArray(map.customSlices)) map.customSlices = defaultCustomSlices();
        const ALLOWED_SLICE_PROPS = new Set(['enabled', 'x', 'y', 'w', 'h']);
        if (idx >= 0 && idx < 8 && ALLOWED_SLICE_PROPS.has(cmd.prop)) {
          const next = map.customSlices.map((s) => ({ ...s }));
          if (cmd.prop === 'enabled') next[idx].enabled = Boolean(cmd.value);
          else if (cmd.prop === 'x' || cmd.prop === 'y') next[idx][cmd.prop] = clampNum(cmd.value, 0, 0.96, next[idx][cmd.prop]);
          else next[idx][cmd.prop] = clampNum(cmd.value, 0.04, 1.0, next[idx][cmd.prop]);
          map.customSlices = next;
        }
        break;
      }
      case 'APPLY_CUSTOM_SLICE_PRESET': {
        const map = st.fx.mapping;
        const preset = CUSTOM_SLICE_PRESETS[String(cmd.presetId || '')];
        if (map && preset && Array.isArray(preset.slices)) {
          map.customSlices = preset.slices.map((s) => ({ ...s }));
          map.sliceMode = 5;
        }
        break;
      }
      case 'SET_OUTPUT_PROP':
        if (cmd.prop && st.fx.output && cmd.prop in st.fx.output) {
          const val = Number(cmd.value);
          if (cmd.prop === 'brightness') {
            st.fx.output.brightness = clampNum(val, 0.05, 1.0, 1.0);
          } else {
            st.fx.output[cmd.prop] = clampNum(val, -1.0, 1.0, 0.0);
          }
        }
        break;
      case 'SET_SIGNAGE_ENABLED': {
        const isZ2 = Number(cmd.zone) === 2;
        const player = isZ2 ? this.signage2 : this.signage;
        const sgTarget = isZ2 ? st.signage2 : st.signage;
        if (player) {
          player.activate(Boolean(cmd.value));
        } else if (sgTarget) {
          sgTarget.enabled = Boolean(cmd.value);
        }
        break;
      }
      case 'SET_SIGNAGE_PROP': {
        const isZ2 = Number(cmd.zone) === 2;
        const player = isZ2 ? this.signage2 : this.signage;
        const sg = isZ2 ? st.signage2 : st.signage;
        const medTarget = isZ2 ? st.media2 : st.media;
        if (sg && cmd.prop) {
          if (cmd.prop === 'slideSeconds') {
            sg.slideSeconds = Math.round(clampNum(cmd.value, 2, 300, 8));
          } else if (cmd.prop === 'fit') {
            sg.fit = clampNum(cmd.value, 0, 2, 0) | 0;
            if (sg.enabled && medTarget) medTarget.fit = sg.fit;
          } else if (cmd.prop === 'fadeSeconds') {
            sg.fadeSeconds = clampNum(cmd.value, 0, 3, 0.7);
            if (sg.fadeSeconds <= 0.02) sg.transition = 0;
            else if (sg.transition === 0) sg.transition = 1;
          } else if (cmd.prop === 'transition') {
            sg.transition = Math.max(0, Math.min(6, Math.round(Number(cmd.value) || 0)));
            if (sg.transition > 0 && (Number(sg.fadeSeconds) || 0) < 0.05) {
              sg.fadeSeconds = 0.7;
            }
          } else if (cmd.prop === 'paused') {
            sg.paused = Boolean(cmd.value);
          } else if (isZ2 && cmd.prop === 'x') {
            sg.x = Math.round(clampNum(cmd.value, 0, 7680, 512));
          } else if (isZ2 && cmd.prop === 'y') {
            sg.y = Math.round(clampNum(cmd.value, 0, 4320, 0));
          } else if (isZ2 && cmd.prop === 'width') {
            sg.width = Math.round(clampNum(cmd.value, 64, 7680, 1024));
          } else if (isZ2 && cmd.prop === 'height') {
            sg.height = Math.round(clampNum(cmd.value, 64, 4320, 512));
          } else if (isZ2 && cmd.prop === 'rect' && cmd.value && typeof cmd.value === 'object') {
            if (cmd.value.x !== undefined) sg.x = Math.round(clampNum(cmd.value.x, 0, 7680, sg.x || 0));
            if (cmd.value.y !== undefined) sg.y = Math.round(clampNum(cmd.value.y, 0, 4320, sg.y || 0));
            if (cmd.value.width !== undefined) sg.width = Math.round(clampNum(cmd.value.width, 64, 7680, sg.width || 1024));
            if (cmd.value.height !== undefined) sg.height = Math.round(clampNum(cmd.value.height, 64, 4320, sg.height || 512));
          } else if (cmd.prop === 'useAllMedia') {
            sg.useAllMedia = Boolean(cmd.value);
            if (player && sg.enabled) player.refreshLibrary(true);
          } else if (cmd.prop === 'playlist' && Array.isArray(cmd.value)) {
            sg.playlist = cmd.value
              .filter((it) => it && typeof it.url === 'string' && /^\/media\/[^/\\]+$/.test(it.url))
              .slice(0, 200)
              .map((it) => ({
                url: it.url,
                kind: ['video', 'gif', 'image'].includes(it.kind) ? it.kind : detectMediaKind(it.url),
                name: String(it.name || it.url.split('/').pop() || '').slice(0, 80)
              }));
            if (cmd.useAllMedia !== undefined) sg.useAllMedia = Boolean(cmd.useAllMedia);
            if (player && sg.enabled) player.refreshLibrary(true);
          }
        }
        break;
      }
      case 'SIGNAGE_NEXT': {
        const player = Number(cmd.zone) === 2 ? this.signage2 : this.signage;
        if (player) player.next(Boolean(cmd.immediate));
        break;
      }
      case 'SIGNAGE_PREV': {
        const player = Number(cmd.zone) === 2 ? this.signage2 : this.signage;
        if (player) player.prev(Boolean(cmd.immediate));
        break;
      }
      case 'SIGNAGE_GOTO': {
        const player = Number(cmd.zone) === 2 ? this.signage2 : this.signage;
        if (player) {
          if (typeof cmd.url === 'string') player.goToUrl(cmd.url);
          else player.goTo(Number(cmd.index) || 0, true);
        }
        break;
      }
      case 'SIGNAGE_REFRESH_LIBRARY': {
        const z = Number(cmd.zone);
        if (z === 2) {
          if (this.signage2) this.signage2.refreshLibrary();
        } else if (z === 1) {
          if (this.signage) this.signage.refreshLibrary();
        } else {
          if (this.signage) this.signage.refreshLibrary();
          if (this.signage2) this.signage2.refreshLibrary();
        }
        break;
      }
      case 'SET_SIGNAGE_BANNER_PRESET':
        if (st.fx && st.fx.mapping) {
          const mp = st.fx.mapping;
          if (cmd.ledScalerEnabled !== undefined) mp.ledScalerEnabled = Boolean(cmd.ledScalerEnabled);
          if (cmd.ledWidthPx !== undefined) mp.ledWidthPx = Math.round(clampNum(cmd.ledWidthPx, 64, 7680, 1024));
          if (cmd.ledHeightPx !== undefined) mp.ledHeightPx = Math.round(clampNum(cmd.ledHeightPx, 64, 4320, 512));
          if (cmd.ledOffsetXPx !== undefined) mp.ledOffsetXPx = Math.round(clampNum(cmd.ledOffsetXPx, 0, 7680, 0));
          if (cmd.ledOffsetYPx !== undefined) mp.ledOffsetYPx = Math.round(clampNum(cmd.ledOffsetYPx, 0, 4320, 0));
          if (cmd.ledAnchor === 'center' || cmd.ledAnchor === 'top-left') mp.ledAnchor = cmd.ledAnchor;
          if (cmd.ledKeepAspect !== undefined) mp.ledKeepAspect = Boolean(cmd.ledKeepAspect);
        }
        break;
      case 'SET_SAFE_STROBE':
        st.fx.safeStrobe = Boolean(cmd.value);
        break;
      case 'SET_CALM_COLOR':
        st.calmColor = Boolean(cmd.value);
        break;
      case 'PANIC':
        if (this.autopilot) this.autopilot.applyPanic();
        break;
      case 'SAVE_PRESET': {
        const slot = Number(cmd.slot);
        if (slot >= 0 && slot < st.presets.length) {
          st.presets[slot] = capturePreset(st);
        }
        break;
      }
      case 'RECALL_PRESET': {
        const slot = Number(cmd.slot);
        if (slot >= 0 && slot < st.presets.length && st.presets[slot]) {
          applyPreset(st, this.autopilot, st.presets[slot]);
        }
        break;
      }
      case 'CLEAR_PRESET': {
        const slot = Number(cmd.slot);
        if (slot >= 0 && slot < st.presets.length) {
          st.presets[slot] = null;
        }
        break;
      }
      case 'RESET_MAPPING':
        st.fx.mapping = {
          offsetX: 0.0,
          offsetY: 0.0,
          scaleX: 1.0,
          scaleY: 1.0,
          keystoneX: 0.0,
          keystoneY: 0.0,
          sliceMode: 0,
          sliceCount: 3,
          sliceGap: 0.04,
          sliceClone: true,
          sliceOutlineMode: 0,
          sliceOutlineWidth: 0.35,
          sliceOutlineIntensity: 0.90,
          sliceOutlineSpeed: 0.50,
          sliceOutlineColor: 0,
          sliceOutlineOnly: false,
          sliceOutlineAuto: false,
          customSlices: defaultCustomSlices(),
          showTestGrid: false,
          cornerPin: false,
          corners: defaultCorners(),
          corners2: defaultCorners(),
          masks: defaultMasks(),
          ledScalerEnabled: false,
          ledWidthPx: 1024,
          ledHeightPx: 512,
          ledOffsetXPx: 0,
          ledOffsetYPx: 0,
          ledAnchor: 'top-left',
          ledKeepAspect: true
        };
        break;
      case 'RELOAD_ENGINE':
        if (typeof window !== 'undefined') {
          setTimeout(() => window.location.reload(), 5500);
        }
        break;
      case 'KILL_ACTION':
        if (cmd.key === 'flash') {
          st.fx.flashMomentary = Boolean(cmd.active);
        } else if (cmd.key === 'strobe') {
          st.fx.strobeBurst = Boolean(cmd.active);
        } else if (cmd.key === 'mono') {
          st.fx.bwMonochrome = !st.fx.bwMonochrome;
        } else if (cmd.key === 'invert') {
          st.fx.invertKill = !st.fx.invertKill;
        } else if (cmd.key === 'blackout') {
          st.fx.blackout = !st.fx.blackout;
        }
        break;
    }
  }

  openProjectorWindow() {
    if (this.projectorWindow && !this.projectorWindow.closed) {
      this.projectorWindow.focus();
      return this.projectorWindow;
    }

    const width = 1280;
    const height = 720;
    const features = [
      `width=${width}`,
      `height=${height}`,
      'menubar=no',
      'toolbar=no',
      'location=no',
      'status=no',
      'resizable=yes'
    ].join(',');

    this.projectorWindow = window.open('projector.html', 'AetherVJ_Projector_Output', features);
    if (this.projectorWindow) {
      this.isProjectorConnected = true;
      this.lastHeartbeat = performance.now();
    }
    return this.projectorWindow;
  }

  broadcastState() {
    if (this.role !== 'master') return;

    // Check if projector window closed
    if (this.projectorWindow && this.projectorWindow.closed) {
      this.projectorWindow = null;
      if (performance.now() - this.lastHeartbeat > 2500) {
        this.isProjectorConnected = false;
      }
    }

    const st = this.state;
    const p = this.packet;

    p.renderTime = st.renderTime;
    p.accumulatedPhase = st.accumulatedPhase;
    p.entropySeed = st.entropySeed;
    p.shapeMode = st.shapeMode;
    p.styleMode = st.styleMode;
    p.sweepMode = st.sweepMode;
    p.weightMode = st.weightMode;
    p.resolutionScale = st.resolutionScale;
    p.bgMode = st.bgMode;
    p.bgFillMode = Number(st.bgFillMode) || 0;
    p.bgFillAutoResolved = Number(st.bgFillAutoResolved) || 1;
    p.lineBeatMode = Number(st.lineBeatMode) || 0;
    p.deckA = st.deckA;
    p.deckB = st.deckB;
    p.crossfade = st.crossfade;
    p.paletteActive = st.paletteActive;
    p.paletteTarget = st.paletteTarget;
    p.paletteMix = st.paletteMix;

    for (let i = 0; i < MACRO_DEFS.length; i++) {
      const k = MACRO_DEFS[i].key;
      p.macros[k] = st.macros[k].modulated;
    }

    p.bpm.beatPhase = st.bpm.beatPhase;
    p.bpm.barPhase = st.bpm.barPhase;
    p.bpm.syncPulse = st.bpm.syncPulse;
    p.bpm.value = st.bpm.value;
    p.bpm.multiplier = st.bpm.multiplier;

    p.audio.bass = st.audio.bass;
    p.audio.mid = st.audio.mid;
    p.audio.high = st.audio.high;

    p.fx.effect3dMode = st.fx.effect3d ? st.fx.effect3d.mode : 0;
    p.fx.effect3dAmount = st.fx.effect3d ? st.fx.effect3d.amount : 0.55;
    p.fx.logoEnabled = st.fx.logo.enabled;
    p.fx.logoFxMode = st.fx.logo.fxMode;
    p.fx.logoReveal = st.fx.logo.reveal || 0;
    p.fx.logoScale = st.fx.logo.scale;
    p.fx.logoOpacity = st.fx.logo.opacity;
    p.fx.logoBackdrop = st.fx.logo.backdrop;
    p.fx.logoPos = st.fx.logo.pos;
    p.fx.logoTint = st.fx.logo.tint;
    p.fx.logoAspect = st.fx.logo.aspect;
    p.fx.logoVersion = st.fx.logo.version;
    p.fx.mapping = st.fx.mapping;
    p.fx.output = st.fx.output;
    p.fx.safeStrobe = st.fx.safeStrobe !== false;
    p.fx.edgeBlend = st.fx.edgeBlend;
    p.calmColor = st.calmColor !== false;
    p.colorPhase = st.colorPhase || 0;
    p.colorOffset = st.colorOffset || 0;
    p.text = st.text;
    p.media = st.media;
    p.media2 = st.media2;
    p.signageEnabled = Boolean(st.signage && st.signage.enabled);
    p.signageTransMode = st.signage ? (st.signage.transModeActive || 0) : 0;
    p.signageTransProg = st.signage ? (st.signage.transProgress || 0.0) : 0.0;
    p.signageTransDir = st.signage ? (st.signage.transDir || 0.0) : 0.0;
    p.signage2 = st.signage2 ? {
      enabled: Boolean(st.signage2.enabled),
      x: st.signage2.x,
      y: st.signage2.y,
      width: st.signage2.width,
      height: st.signage2.height,
      fit: st.signage2.fit,
      transModeActive: st.signage2.transModeActive || 0,
      transProgress: st.signage2.transProgress || 0.0,
      transDir: st.signage2.transDir || 0.0
    } : null;

    p.fx.kaleidoEnabled = st.fx.kaleidoscope.enabled;
    p.fx.kaleidoWet = st.fx.kaleidoscope.wet;
    p.fx.kaleidoAxes = st.fx.kaleidoscope.axes;
    p.fx.rgbShiftEnabled = st.fx.rgbShift.enabled;
    p.fx.rgbShiftWet = st.fx.rgbShift.wet;
    p.fx.feedbackEnabled = st.fx.feedback.enabled;
    p.fx.feedbackWet = st.fx.feedback.wet;
    p.fx.glitchEnabled = st.fx.glitch.enabled;
    p.fx.glitchWet = st.fx.glitch.wet;
    p.fx.pixelateEnabled = st.fx.pixelate.enabled;
    p.fx.pixelateWet = st.fx.pixelate.wet;
    p.fx.flashMomentary = st.fx.flashMomentary;
    p.fx.invertKill = st.fx.invertKill;
    p.fx.bwMonochrome = st.fx.bwMonochrome;
    p.fx.blackout = st.fx.blackout;
    p.fx.strobeBurst = st.fx.strobeBurst;

    // Fast path: direct window function call or postMessage if popup is open
    if (this.projectorWindow && !this.projectorWindow.closed) {
      try {
        if (typeof this.projectorWindow.__aetherApplySyncPacket === 'function') {
          this.projectorWindow.__aetherApplySyncPacket(p);
        } else {
          this.projectorWindow.postMessage(p, '*');
        }
      } catch (_) {
        this.projectorWindow.postMessage(p, '*');
      }
    }
    if (this.channel) {
      this.channel.postMessage(p);
    }
  }

  applyPacketToState(p) {
    this.lastMasterSyncTime = performance.now();
    const st = this.state;
    st.renderTime = p.renderTime;
    st.accumulatedPhase = p.accumulatedPhase;
    st.entropySeed = p.entropySeed;
    st.shapeMode = p.shapeMode || 0;
    st.styleMode = p.styleMode || 0;
    st.sweepMode = p.sweepMode || 0;
    st.weightMode = p.weightMode !== undefined ? p.weightMode : 1;
    st.resolutionScale = p.resolutionScale;
    st.bgMode = p.bgMode;
    if (typeof p.bgFillMode === 'number') st.bgFillMode = p.bgFillMode;
    if (typeof p.bgFillAutoResolved === 'number') st.bgFillAutoResolved = p.bgFillAutoResolved;
    if (typeof p.lineBeatMode === 'number') st.lineBeatMode = p.lineBeatMode;
    st.deckA = p.deckA;
    st.deckB = p.deckB;
    st.crossfade = p.crossfade;
    st.paletteActive = p.paletteActive;
    st.paletteTarget = p.paletteTarget;
    st.paletteMix = p.paletteMix;

    for (let i = 0; i < MACRO_DEFS.length; i++) {
      const k = MACRO_DEFS[i].key;
      if (p.macros[k] !== undefined) {
        st.macros[k].modulated = p.macros[k];
      }
    }

    st.bpm.beatPhase = p.bpm.beatPhase;
    st.bpm.barPhase = p.bpm.barPhase;
    st.bpm.syncPulse = p.bpm.syncPulse;
    if (typeof p.bpm.value === 'number') st.bpm.value = p.bpm.value;
    if (typeof p.bpm.multiplier === 'number') st.bpm.multiplier = p.bpm.multiplier;

    st.audio.bass = p.audio.bass;
    st.audio.mid = p.audio.mid;
    st.audio.high = p.audio.high;

    if (!st.fx.effect3d) st.fx.effect3d = { mode: 0, amount: 0.55 };
    st.fx.effect3d.mode = p.fx.effect3dMode || 0;
    st.fx.effect3d.amount = p.fx.effect3dAmount !== undefined ? p.fx.effect3dAmount : 0.55;

    if (!st.fx.logo) st.fx.logo = {};
    st.fx.logo.enabled = Boolean(p.fx.logoEnabled);
    st.fx.logo.fxMode = p.fx.logoFxMode || 0;
    st.fx.logo.reveal = p.fx.logoReveal || 0;
    st.fx.logo.scale = p.fx.logoScale !== undefined ? p.fx.logoScale : 0.44;
    st.fx.logo.opacity = p.fx.logoOpacity !== undefined ? p.fx.logoOpacity : 0.96;
    st.fx.logo.backdrop = p.fx.logoBackdrop !== undefined ? p.fx.logoBackdrop : 0.65;
    st.fx.logo.pos = p.fx.logoPos || 0;
    st.fx.logo.tint = Boolean(p.fx.logoTint);
    st.fx.logo.aspect = p.fx.logoAspect || 2.4;
    if (p.fx.logoVersion !== undefined && p.fx.logoVersion !== this._lastSyncedLogoVersion) {
      this._lastSyncedLogoVersion = p.fx.logoVersion;
      try {
        const cached = localStorage.getItem('aether_vj_logo_data');
        if (cached !== null) st.logoDataUrl = cached;
      } catch (_) {}
    }

    if (p.fx.mapping) {
      st.fx.mapping = Object.assign(st.fx.mapping || {}, p.fx.mapping);
    }
    if (p.fx.output) {
      st.fx.output = Object.assign(st.fx.output || {}, p.fx.output);
    }
    st.fx.safeStrobe = p.fx.safeStrobe !== false;
    st.calmColor = p.calmColor !== false;
    if (typeof p.colorPhase === 'number') st.colorPhase = p.colorPhase;
    if (typeof p.colorOffset === 'number') st.colorOffset = p.colorOffset;
    if (p.fx.edgeBlend) {
      st.fx.edgeBlend = Object.assign(st.fx.edgeBlend || {}, p.fx.edgeBlend);
      // Esta ventana puede ser el proyector izquierdo/derecho aunque la consola diga otra cosa
      if (this.edgeModeOverride !== null) st.fx.edgeBlend.mode = this.edgeModeOverride;
    }
    if (p.text) {
      st.text = Object.assign(st.text || {}, p.text);
    }
    if (p.media) {
      st.media = Object.assign(st.media || {}, p.media);
    }
    if (p.media2) {
      st.media2 = Object.assign(st.media2 || {}, p.media2);
    }
    if (st.signage && typeof p.signageEnabled === 'boolean') {
      st.signage.enabled = p.signageEnabled;
      st.signage.transModeActive = p.signageTransMode || 0;
      st.signage.transProgress = p.signageTransProg || 0.0;
      st.signage.transDir = p.signageTransDir || 0.0;
    }
    if (p.signage2 && st.signage2) {
      Object.assign(st.signage2, p.signage2);
    }

    st.fx.kaleidoscope.enabled = p.fx.kaleidoEnabled;
    st.fx.kaleidoscope.wet = p.fx.kaleidoWet;
    st.fx.kaleidoscope.axes = p.fx.kaleidoAxes;
    st.fx.rgbShift.enabled = p.fx.rgbShiftEnabled;
    st.fx.rgbShift.wet = p.fx.rgbShiftWet;
    st.fx.feedback.enabled = p.fx.feedbackEnabled;
    st.fx.feedback.wet = p.fx.feedbackWet;
    st.fx.glitch.enabled = p.fx.glitchEnabled;
    st.fx.glitch.wet = p.fx.glitchWet;
    st.fx.pixelate.enabled = p.fx.pixelateEnabled;
    st.fx.pixelate.wet = p.fx.pixelateWet;
    st.fx.flashMomentary = p.fx.flashMomentary;
    st.fx.invertKill = p.fx.invertKill;
    st.fx.bwMonochrome = p.fx.bwMonochrome;
    st.fx.blackout = p.fx.blackout;
    st.fx.strobeBurst = p.fx.strobeBurst;
  }
}


// ==================== MODULE: js/ui/consoleController.js ====================
/**
 * AETHER-VJ: Industrial Console UI Controller (grandMA / Resolume Arena Aesthetic)
 * Supports 32 Generators across 4 Banks (GEO, KIN, FLT, SPC),
 * Pure Flat Render Style (Zero Glow / Zero FX), SDF Primitive Override,
 * Dynamic Line-Weight Engine (Thin <-> Giant), and L->R Stage Sweeps.
 */
class ConsoleController {
  constructor(state, autopilot, audioAnalyzer, syncBridge) {
    this.state = state;
    this.autopilot = autopilot;
    this.audioAnalyzer = audioAnalyzer;
    this.syncBridge = syncBridge;

    this.dom = {};
    this.macroDom = {};
    this.shapeButtons = [];
    this.styleButtons = [];
    this.bgFillButtons = [];
    this.weightButtons = [];
    this.sweepButtons = [];
    this.effect3dButtons = [];
    this.logoFxButtons = [];
    this.logoRevealButtons = [];
    this.logoPosButtons = [];
    this.sliceModeButtons = [];
    this.sliceOutlineButtons = [];
    this.sliceOutlineColorButtons = [];
    this.presetButtons = [];
    this.presetArmMode = null;     // null | 'save' | 'clear'
    this._presetSignature = '';
    this.midiClock = null;         // Assigned by main.js after construction
    this.genButtonsA = {};
    this.genButtonsB = {};
    this.directSceneBtns = {};
    this.paletteButtons = [];
    this.wizardCards = [];

    // v2: Texto, Vídeo/Cámara, Transiciones, Corner-pin, Máscaras y Edge Blending
    this.v2 = {
      textFontBtns: [], textFxBtns: [], textRevealBtns: [], textPosBtns: [], textColorBtns: [],
      mediaBlendBtns: [], mediaFxBtns: [], transitionBtns: [], edgeModeBtns: []
    };
    this._uiCache = Object.create(null);
    this.logoBgRemove = 'auto';
    try {
      const savedBg = localStorage.getItem('aether_vj_logo_bgremove');
      if (['auto', 'white', 'black', 'none'].includes(savedBg)) this.logoBgRemove = savedBg;
    } catch (_) {}
    this.cornerProj = 0;            // 0 = proyector 1 (corners) | 1 = proyector 2 (corners2)
    this.cornerSel = 0;             // esquina seleccionada 0..3 (TL, TR, BR, BL)
    this.maskSel = 0;               // máscara seleccionada 0..3
    this.csliceSel = 0;             // módulo rectangular a medida seleccionado 0..7
    this._csliceDrag = null;
    this._csliceSelSig = '';
    this._cslicePreviewSig = '';
    this._cornerDrag = null;
    this._editorSig = '';
    this._mediaBusy = '';
    this._mediaLibItems = [];
    this._isHttp = typeof location !== 'undefined' && String(location.protocol).startsWith('http');

    this._buildShapeSelector();
    this._buildStyleSelector();
    this._buildBgFillSelector();
    this._buildWeightSelector();
    this._buildSweepSelector();
    this._buildEffect3DSelector();
    this._buildLogoSelectors();
    this._buildSliceSelectors();
    this._buildPresetPads();
    this._buildMacroStrips();
    this._buildGeneratorBanks();
    this._buildPaletteGrid();
    this._buildWizardModal();
    this._buildV2Selectors();
    this._cacheStaticDom();
    this._cacheV2Dom();
    this._bindEvents();
    this._bindV2Events();
    this._bindKeyboardShortcuts();
    if (this._isHttp) this._refreshMediaLibrary();
  }

  _buildShapeSelector() {
    const grid = document.getElementById('shape-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.shapeButtons = [];

    SHAPE_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-shape-mode ${this.state.shapeMode === mode.id ? 'active' : ''}`;
      btn.innerHTML = `<span class="shape-icon">${mode.icon}</span><span class="shape-name">${mode.name}</span>`;
      btn.title = `Force SDF Geometry to ${mode.name}`;
      btn.addEventListener('click', () => {
        this.state.shapeMode = mode.id;
      });
      grid.appendChild(btn);
      this.shapeButtons.push({ id: mode.id, el: btn });
    });
  }

  _buildStyleSelector() {
    const grid = document.getElementById('style-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.styleButtons = [];

    STYLE_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-style-mode ${this.state.styleMode === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.title = `Render Style: ${mode.name} (Hotkey: P)`;
      btn.addEventListener('click', () => {
        this.state.styleMode = mode.id;
        if (mode.id === 1) {
          // 100% Flat mode also turns off Post-FX for pure graphic crispness
          this._disableAllPostFx();
        }
      });
      grid.appendChild(btn);
      this.styleButtons.push({ id: mode.id, el: btn });
    });
  }

  _buildBgFillSelector() {
    const grid = document.getElementById('bg-fill-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.bgFillButtons = [];

    BG_FILL_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-style-mode ${(this.state.bgFillMode || 0) === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.title = `Estilo de fondo / relleno: ${mode.name}`;
      btn.addEventListener('click', () => {
        this.state.bgFillMode = mode.id;
        this._wizSig = '';
        this.bgFillButtons.forEach((b) => b.el.classList.toggle('active', b.id === mode.id));
        const domGen = this.state.crossfade >= 0.5 ? this.state.deckB : this.state.deckA;
        if (mode.id >= 1 && mode.id <= 4 && domGen >= 48) {
          this.autopilot.triggerNextScene(16);
        }
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
      grid.appendChild(btn);
      this.bgFillButtons.push({ id: mode.id, el: btn });
    });
  }

  _disableAllPostFx() {
    const fx = this.state.fx;
    fx.kaleidoscope.enabled = false;
    fx.rgbShift.enabled = false;
    fx.feedback.enabled = false;
    fx.glitch.enabled = false;
    fx.pixelate.enabled = false;
  }

  _buildWeightSelector() {
    const grid = document.getElementById('weight-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.weightButtons = [];

    WEIGHT_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-weight-mode ${this.state.weightMode === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.title = `Line Weight Mode: ${mode.name} (Hotkey: W)`;
      btn.addEventListener('click', () => {
        this.state.weightMode = mode.id;
      });
      grid.appendChild(btn);
      this.weightButtons.push({ id: mode.id, el: btn });
    });
  }

  _buildSweepSelector() {
    const grid = document.getElementById('sweep-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.sweepButtons = [];

    SWEEP_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-sweep-mode ${this.state.sweepMode === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.title = `Directional Sweep Overlay: ${mode.name} (Hotkey: Q)`;
      btn.addEventListener('click', () => {
        this.state.sweepMode = mode.id;
      });
      grid.appendChild(btn);
      this.sweepButtons.push({ id: mode.id, el: btn });
    });
  }

  _buildEffect3DSelector() {
    const grid = document.getElementById('effect3d-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.effect3dButtons = [];
    if (!this.state.fx.effect3d) {
      this.state.fx.effect3d = { mode: 0, amount: 0.55 };
    }

    EFFECT_3D_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-style-mode ${this.state.fx.effect3d.mode === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.title = `Efecto 3D en Vivo: ${mode.name} (Tecla: E)`;
      btn.addEventListener('click', () => {
        this.state.fx.effect3d.mode = mode.id;
      });
      grid.appendChild(btn);
      this.effect3dButtons.push({ id: mode.id, el: btn });
    });
  }

  _buildLogoSelectors() {
    const fxGrid = document.getElementById('logo-fx-grid');
    if (fxGrid) {
      fxGrid.innerHTML = '';
      this.logoFxButtons = [];
      LOGO_FX_MODES.forEach((mode) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn-weight-mode ${this.state.fx.logo.fxMode === mode.id ? 'active' : ''}`;
        btn.textContent = mode.name;
        btn.addEventListener('click', () => {
          this.state.fx.logo.fxMode = mode.id;
          this.state.fx.logo.enabled = true;
        });
        fxGrid.appendChild(btn);
        this.logoFxButtons.push({ id: mode.id, el: btn });
      });
    }

    const posGrid = document.getElementById('logo-pos-grid');
    if (posGrid) {
      posGrid.innerHTML = '';
      this.logoPosButtons = [];
      LOGO_POS_MODES.forEach((mode) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn-sweep-mode ${this.state.fx.logo.pos === mode.id ? 'active' : ''}`;
        btn.textContent = mode.name;
        btn.addEventListener('click', () => {
          this.state.fx.logo.pos = mode.id;
        });
        posGrid.appendChild(btn);
        this.logoPosButtons.push({ id: mode.id, el: btn });
      });
    }

    const revGrid = document.getElementById('logo-reveal-grid');
    if (revGrid) {
      revGrid.innerHTML = '';
      this.logoRevealButtons = [];
      OVERLAY_REVEAL_MODES.forEach((mode) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn-sweep-mode ${(this.state.fx.logo.reveal || 0) === mode.id ? 'active' : ''}`;
        btn.textContent = mode.name;
        btn.addEventListener('click', () => {
          this.state.fx.logo.reveal = mode.id;
          this.syncBridge?._pushStatusToRemoteServer?.();
        });
        revGrid.appendChild(btn);
        this.logoRevealButtons.push({ id: mode.id, el: btn });
      });
    }
  }

  _buildSliceSelectors() {
    const grid = document.getElementById('slice-mode-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.sliceModeButtons = [];
    if (!this.state.fx.mapping) {
      this.state.fx.mapping = {
        offsetX: 0.0, offsetY: 0.0, scaleX: 1.0, scaleY: 1.0,
        keystoneX: 0.0, keystoneY: 0.0, sliceMode: 0, sliceCount: 3,
        sliceGap: 0.04, sliceClone: true, showTestGrid: false
      };
    }

    SLICE_MODES.forEach((mode) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `btn-weight-mode ${this.state.fx.mapping.sliceMode === mode.id ? 'active' : ''}`;
      btn.textContent = mode.name;
      btn.addEventListener('click', () => {
        this.state.fx.mapping.sliceMode = mode.id;
      });
      grid.appendChild(btn);
      this.sliceModeButtons.push({ id: mode.id, el: btn });
    });

    const outGrid = document.getElementById('slice-outline-mode-grid');
    if (outGrid) {
      outGrid.innerHTML = '';
      this.sliceOutlineButtons = [];
      SLICE_OUTLINE_MODES.forEach((om) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn-weight-mode ${(this.state.fx.mapping.sliceOutlineMode || 0) === om.id ? 'active' : ''}`;
        btn.textContent = om.name;
        btn.addEventListener('click', () => {
          this.state.fx.mapping.sliceOutlineMode = om.id;
        });
        outGrid.appendChild(btn);
        this.sliceOutlineButtons.push({ id: om.id, el: btn });
      });
    }

    const colGrid = document.getElementById('slice-outline-color-grid');
    if (colGrid) {
      colGrid.innerHTML = '';
      this.sliceOutlineColorButtons = [];
      SLICE_OUTLINE_COLORS.forEach((cm) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `btn-sweep-mode ${(this.state.fx.mapping.sliceOutlineColor || 0) === cm.id ? 'active' : ''}`;
        btn.textContent = cm.name;
        btn.style.fontSize = '10px';
        btn.style.padding = '4px 2px';
        btn.addEventListener('click', () => {
          this.state.fx.mapping.sliceOutlineColor = cm.id;
        });
        colGrid.appendChild(btn);
        this.sliceOutlineColorButtons.push({ id: cm.id, el: btn });
      });
    }
  }

  _buildPresetPads() {
    const grid = document.getElementById('preset-pad-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.presetButtons = [];

    for (let i = 0; i < this.state.presets.length; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-preset-pad';
      btn.addEventListener('click', () => this._onPresetPadClick(i));
      grid.appendChild(btn);
      this.presetButtons.push(btn);
    }
    this._presetSignature = '';
    this._refreshPresetPads();
  }

  _onPresetPadClick(slot) {
    const st = this.state;
    const btn = this.presetButtons[slot];
    if (this.presetArmMode === 'save') {
      st.presets[slot] = capturePreset(st);
      this.presetArmMode = null;
    } else if (this.presetArmMode === 'clear') {
      st.presets[slot] = null;
      this.presetArmMode = null;
    } else if (st.presets[slot]) {
      // Mismo camino que el móvil: RECALL_PRESET aplica la transición sincronizada (state.transition.bars)
      if (this.syncBridge && typeof this.syncBridge._applyRemoteCommand === 'function') {
        this._cmd({ action: 'RECALL_PRESET', slot });
      } else {
        applyPreset(st, this.autopilot, st.presets[slot]);
      }
      this._buildGeneratorBanks();
      this._populateTriggerOptions();
      this._syncMacroLfoButtons();
    } else {
      // Empty slot tapped without arming: save directly there (fastest workflow during a show)
      st.presets[slot] = capturePreset(st);
    }
    if (btn) {
      btn.classList.add('just-used');
      setTimeout(() => btn.classList.remove('just-used'), 450);
    }
    this._presetSignature = '';
  }

  _refreshPresetPads() {
    const st = this.state;
    const sig = st.presets.map((p) => (p ? p.name + p.savedAt : '-')).join('|') + '#' + this.presetArmMode;
    if (sig === this._presetSignature) return;
    this._presetSignature = sig;

    const grid = document.getElementById('preset-pad-grid');
    if (grid) {
      grid.classList.toggle('save-armed', this.presetArmMode === 'save');
      grid.classList.toggle('clear-armed', this.presetArmMode === 'clear');
    }
    for (let i = 0; i < this.presetButtons.length; i++) {
      const p = st.presets[i];
      const btn = this.presetButtons[i];
      btn.classList.toggle('filled', Boolean(p));
      btn.innerHTML = `<span class="preset-num">${i + 1}</span>${p ? this._escapeHtml(p.name) : 'VACÍO'}`;
      btn.title = p
        ? `Cargar look: ${p.name}`
        : 'Casilla vacía: tócala para guardar aquí el look actual';
    }
    const d = this.dom || {};
    if (d.presetModeTag) {
      d.presetModeTag.textContent = this.presetArmMode === 'save'
        ? 'ELIGE CASILLA PARA GUARDAR'
        : (this.presetArmMode === 'clear' ? 'ELIGE CASILLA PARA BORRAR' : 'TOCA PARA CARGAR');
    }
    d.btnPresetSaveArm?.classList.toggle('armed-save', this.presetArmMode === 'save');
    d.btnPresetClearArm?.classList.toggle('armed-clear', this.presetArmMode === 'clear');
  }

  _escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  _syncMacroLfoButtons() {
    for (const def of MACRO_DEFS) {
      const m = this.state.macros[def.key];
      const mDom = this.macroDom[def.key];
      if (!mDom) continue;
      mDom.waveBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-wave') === m.lfoWave));
      if (mDom.depthEl) mDom.depthEl.value = m.lfoDepth;
      if (mDom.rateEl) mDom.rateEl.value = m.lfoRate;
      if (mDom.audioBandEl) mDom.audioBandEl.value = m.audioBand;
    }
  }

  _triggerPanic() {
    this.autopilot.applyPanic();
    this.presetArmMode = null;
    this._presetSignature = '';
    this.state.activeBankTab = 'FLT';
    this._buildGeneratorBanks();
    this._populateTriggerOptions();
    this._syncMacroLfoButtons();
  }

  _processUploadedLogoFile(file) {
    if (!file) return;
    const bgRemove = this.logoBgRemove || 'auto';
    const isSvg = file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');
    const reader = new FileReader();

    const finish = (src, fixedW, fixedH) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1024;
        let w = fixedW || img.naturalWidth || img.width || 512;
        let h = fixedH || img.naturalHeight || img.height || 512;
        if (w > maxDim || h > maxDim) {
          if (w > h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const c = document.createElement('canvas');
        c.width = Math.max(16, w);
        c.height = Math.max(16, h);
        const ctx = c.getContext('2d');
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);

        // El recorte de fondo (auto / blanco / negro) lo hace el motor al recibir UPLOAD_LOGO,
        // así el móvil y la consola comparten exactamente el mismo algoritmo.
        let pngDataUrl = '';
        try {
          pngDataUrl = c.toDataURL('image/png');
        } catch (_) {
          return;
        }
        this.state.fx.logo.aspect = Math.max(0.25, Math.min(4.5, c.width / c.height));
        this.state.fx.logo.enabled = true;
        this._cmd({
          action: 'UPLOAD_LOGO',
          dataUrl: pngDataUrl,
          slot: this.state.fx.logo.activeSlot,
          bgRemove
        });
      };
      img.src = src;
    };

    if (isSvg) {
      reader.onload = (ev) => {
        const raster = this._prepareSvgForRaster(String(ev.target.result || ''), 1024);
        if (raster) finish(raster.src, raster.w, raster.h);
      };
      reader.readAsText(file);
    } else {
      reader.onload = (ev) => finish(ev.target.result, 0, 0);
      reader.readAsDataURL(file);
    }
  }

  /**
   * Convierte el texto de un SVG en un data-URL con tamaño explícito (lado mayor = maxDim px)
   * para poder rasterizarlo nítido a PNG aunque el SVG no declare width/height.
   */
  _prepareSvgForRaster(svgText, maxDim) {
    try {
      const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
      const svg = doc.documentElement;
      if (!svg || svg.nodeName.toLowerCase() !== 'svg' || doc.getElementsByTagName('parsererror').length) {
        return null;
      }
      const vb = (svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(Number);
      const hasVb = vb.length === 4 && vb[2] > 0 && vb[3] > 0;
      const rawW = svg.getAttribute('width') || '';
      const rawH = svg.getAttribute('height') || '';
      const w = rawW.endsWith('%') ? 0 : parseFloat(rawW);
      const h = rawH.endsWith('%') ? 0 : parseFloat(rawH);
      let aspect = 1;
      if (hasVb) {
        aspect = vb[2] / vb[3];
      } else if (w > 0 && h > 0) {
        aspect = w / h;
        svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      }
      aspect = Math.max(0.05, Math.min(20, aspect));
      const outW = aspect >= 1 ? maxDim : Math.max(16, Math.round(maxDim * aspect));
      const outH = aspect >= 1 ? Math.max(16, Math.round(maxDim / aspect)) : maxDim;
      svg.setAttribute('width', String(outW));
      svg.setAttribute('height', String(outH));
      if (!svg.getAttribute('xmlns')) svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      const str = new XMLSerializer().serializeToString(svg);
      return { src: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str), w: outW, h: outH };
    } catch (_) {
      return null;
    }
  }

  _buildMacroStrips() {
    const container = document.getElementById('macro-fader-bank');
    if (!container) return;
    container.innerHTML = '';

    for (const def of MACRO_DEFS) {
      const m = this.state.macros[def.key];
      const strip = document.createElement('div');
      strip.className = 'fader-strip';
      strip.innerHTML = `
        <div class="fader-header">
          <span class="fader-code">${def.code}</span>
          <span class="fader-val-readout" id="val-${def.key}">0.50</span>
        </div>
        <div class="fader-title" title="${def.sub}">${def.name}</div>
        <div class="fader-sub">${def.sub}</div>

        <div class="fader-track-wrap" id="track-wrap-${def.key}">
          <div class="fader-led-meter">
            <div class="fader-led-fill" id="led-fill-${def.key}"></div>
            <div class="fader-base-marker" id="base-marker-${def.key}"></div>
          </div>
          <input
            type="range"
            class="macro-range-input"
            id="input-${def.key}"
            min="0"
            max="1"
            step="0.001"
            value="${m.base}"
            aria-label="${def.name}"
          />
          <div class="fader-mod-cap" id="mod-cap-${def.key}"></div>
        </div>

        <div class="bar-step-mini-box">
          <div class="bar-step-label-row">
            <span>SALTO COMPÁS</span>
            <span id="bar-step-tag-${def.key}" style="color:var(--accent-amber)">${m.barStepBars > 0 ? m.barStepBars + 'C' : 'MANUAL'}</span>
          </div>
          <div class="bar-step-row" id="bar-steps-${def.key}" title="Cambia este control de golpe cada X compases (OFF = fijo/manual, 1C, 4C, 8C o 16C)">
            <button type="button" class="btn-bar-step ${(m.barStepBars || 0) === 0 ? 'active' : ''}" data-bars="0">OFF</button>
            <button type="button" class="btn-bar-step ${m.barStepBars === 1 ? 'active' : ''}" data-bars="1">1C</button>
            <button type="button" class="btn-bar-step ${m.barStepBars === 4 ? 'active' : ''}" data-bars="4">4C</button>
            <button type="button" class="btn-bar-step ${m.barStepBars === 8 ? 'active' : ''}" data-bars="8">8C</button>
            <button type="button" class="btn-bar-step ${m.barStepBars === 16 ? 'active' : ''}" data-bars="16">16C</button>
          </div>
          <div class="audio-route-row">
            <span class="route-label">AUDIO</span>
            <select class="audio-band-select" id="audio-band-${def.key}">
              <option value="none" ${m.audioBand === 'none' ? 'selected' : ''}>OFF</option>
              <option value="bass" ${m.audioBand === 'bass' ? 'selected' : ''}>BASS</option>
              <option value="mid" ${m.audioBand === 'mid' ? 'selected' : ''}>MID</option>
              <option value="high" ${m.audioBand === 'high' ? 'selected' : ''}>HIGH</option>
            </select>
          </div>
        </div>

        <div class="lfo-mini-box">
          <div class="lfo-wave-row" id="lfo-waves-${def.key}">
            ${LFO_WAVES.map((w) => `
              <button type="button" class="btn-lfo-wave ${m.lfoWave === w ? 'active' : ''}" data-wave="${w}">
                ${w === 'PERLIN' ? 'NOI' : w.slice(0, 3)}
              </button>
            `).join('')}
          </div>
          <div class="lfo-knobs-row">
            <label class="mini-param">
              <span>DEP</span>
              <input type="range" class="mini-slider" id="lfo-depth-${def.key}" min="0" max="1" step="0.01" value="${m.lfoDepth}" />
            </label>
            <label class="mini-param">
              <span>SPD</span>
              <input type="range" class="mini-slider" id="lfo-rate-${def.key}" min="0" max="1" step="0.01" value="${m.lfoRate}" />
            </label>
          </div>
        </div>
      `;

      container.appendChild(strip);

      const inputEl = strip.querySelector(`#input-${def.key}`);
      const valEl = strip.querySelector(`#val-${def.key}`);
      const ledFillEl = strip.querySelector(`#led-fill-${def.key}`);
      const baseMarkerEl = strip.querySelector(`#base-marker-${def.key}`);
      const modCapEl = strip.querySelector(`#mod-cap-${def.key}`);
      const barStepBtns = Array.from(strip.querySelectorAll('.btn-bar-step'));
      const barStepTagEl = strip.querySelector(`#bar-step-tag-${def.key}`);
      const waveBtns = Array.from(strip.querySelectorAll('.btn-lfo-wave'));
      const depthEl = strip.querySelector(`#lfo-depth-${def.key}`);
      const rateEl = strip.querySelector(`#lfo-rate-${def.key}`);
      const audioBandEl = strip.querySelector(`#audio-band-${def.key}`);

      this.macroDom[def.key] = {
        inputEl,
        valEl,
        ledFillEl,
        baseMarkerEl,
        modCapEl,
        barStepBtns,
        barStepTagEl,
        waveBtns,
        depthEl,
        rateEl,
        audioBandEl
      };

      inputEl.addEventListener('input', (e) => {
        const val = parseFloat(e.target.value);
        this.state.macros[def.key].base = val;
        this.autopilot.macroBaseTargets[def.key] = val;
      });

      inputEl.addEventListener('dblclick', () => {
        this.state.macros[def.key].base = def.defaultVal;
        this.state.macros[def.key].barStepBars = 0;
        this.autopilot.macroBaseTargets[def.key] = def.defaultVal;
        inputEl.value = def.defaultVal;
      });

      barStepBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const bars = parseInt(btn.getAttribute('data-bars'), 10) || 0;
          this._cmd({ action: 'SET_MACRO_BAR_STEP', key: def.key, bars });
        });
      });

      waveBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const wave = btn.getAttribute('data-wave');
          this.state.macros[def.key].lfoWave = wave;
          waveBtns.forEach((b) => b.classList.toggle('active', b === btn));
        });
      });

      depthEl.addEventListener('input', (e) => {
        this.state.macros[def.key].lfoDepth = parseFloat(e.target.value);
      });

      rateEl.addEventListener('input', (e) => {
        this.state.macros[def.key].lfoRate = parseFloat(e.target.value);
      });

      audioBandEl.addEventListener('change', (e) => {
        const band = e.target.value;
        this.state.macros[def.key].audioBand = band;
        if (band !== 'none' && this.state.macros[def.key].audioAmount < 0.1) {
          this.state.macros[def.key].audioAmount = 0.35;
        }
      });
    }
  }

  _buildGeneratorBanks() {
    const bankA = document.getElementById('deck-a-generators');
    const bankB = document.getElementById('deck-b-generators');
    const directMorphBank = document.getElementById('direct-scene-matrix');

    if (bankA) bankA.innerHTML = '';
    if (bankB) bankB.innerHTML = '';
    if (directMorphBank) directMorphBank.innerHTML = '';

    this.genButtonsA = {};
    this.genButtonsB = {};
    this.directSceneBtns = {};

    const activeBank = this.state.activeBankTab || 'FLT';
    const visibleGens = GENERATORS.filter((g) => g.bank === activeBank);

    visibleGens.forEach((gen, localIdx) => {
      if (bankA) {
        const btnA = document.createElement('button');
        btnA.type = 'button';
        btnA.className = 'btn-gen-slot';
        btnA.innerHTML = `<span class="gen-slot-id">A${gen.id + 1}</span><span class="gen-slot-name">${gen.shortName}</span>`;
        btnA.title = `${gen.name} — ${gen.description}`;
        btnA.addEventListener('click', () => {
          this.state.deckA = gen.id;
        });
        bankA.appendChild(btnA);
        this.genButtonsA[gen.id] = btnA;
      }

      if (bankB) {
        const btnB = document.createElement('button');
        btnB.type = 'button';
        btnB.className = 'btn-gen-slot';
        btnB.innerHTML = `<span class="gen-slot-id">B${gen.id + 1}</span><span class="gen-slot-name">${gen.shortName}</span>`;
        btnB.title = `${gen.name} — ${gen.description}`;
        btnB.addEventListener('click', () => {
          this.state.deckB = gen.id;
        });
        bankB.appendChild(btnB);
        this.genButtonsB[gen.id] = btnB;
      }

      if (directMorphBank) {
        const pad = document.createElement('button');
        pad.type = 'button';
        pad.className = 'btn-scene-pad';
        pad.innerHTML = `
          <div class="pad-top">
            <span class="pad-code">${gen.code} [${localIdx + 1}]</span>
            <span class="pad-led"></span>
          </div>
          <div class="pad-name">${gen.shortName}</div>
          <div class="pad-cat">${gen.category}</div>
        `;
        pad.title = `${gen.name} — ${gen.description} (Hotkey: ${localIdx + 1})`;
        pad.addEventListener('click', () => {
          this.autopilot.triggerNextScene(gen.id);
        });
        directMorphBank.appendChild(pad);
        this.directSceneBtns[gen.id] = pad;
      }
    });

    const titleEl = document.getElementById('matrix-bank-title');
    if (titleEl) {
      if (activeBank === 'PRO') {
        titleEl.textContent = '★ FAMILIA PRO: VISUAL LAB — COLOR LLENO, 3D Y DISEÑO GRÁFICO';
      } else if (activeBank === 'HOLO') {
        titleEl.textContent = '🌌 FAMILIA HOLO: AFTERLIFE & ERIC PRYDZ — COLUMNAS, PORTALES Y HOLOGRAMAS 3D';
      } else if (activeBank === 'ART') {
        titleEl.textContent = '🧬 FAMILIA ART: PEXELS — CÁUSTICAS, NEBULOSAS, MANDALAS, ÓPTICO Y HIGH-KEY';
      } else if (activeBank === 'TUN') {
        titleEl.textContent = '🌀 FAMILIA TUN: TÚNELES 3D INFINITOS — PSICODÉLICO, NEÓN, HEXAGONAL Y PORTALES';
      } else if (activeBank === 'OPT') {
        titleEl.textContent = '👁️ FAMILIA OPT: TÚNELES ÓPTICOS & HIPNÓTICOS — ESTRELLA, MOIRÉ, ESPIRAL Y CIRCUITOS';
      } else if (activeBank === 'FLX') {
        titleEl.textContent = '🪩 FAMILIA FLX: REFLEJOS 4K, BOKEH, CUBO LIMINAL Y CORREDORES INDUSTRIALES';
      } else if (activeBank === 'PIX') {
        titleEl.textContent = '🎬 FAMILIA PIX: TOP PIXABAY — SYNTHWAVE, VORONOI BIO-CROMO, MANDELBULB 3D Y CRISTAL';
      } else if (activeBank === 'RIG') {
        titleEl.textContent = '💡 FAMILIA RIG: STAGE LED RIG — TUBOS LED, PERSIANAS METÁLICAS Y ARQUITECTURA 4K';
      } else if (activeBank === 'SPK') {
        titleEl.textContent = '🎆 FAMILIA SPK: FIGURAS 3D COLOR, ARCOS 3D, PUNTOS DISCO, PARTÍCULAS Y SPARKS';
      } else if (activeBank === 'NEO') {
        titleEl.textContent = '✨ FAMILIA NEO: NEÓN DE CRISTAL, ESPEJOS INFINITOS Y SUELO HÚMEDO';
      } else if (activeBank === 'LAS') {
        titleEl.textContent = '⚡ FAMILIA LAS: LÁSERES 3D VOLUMÉTRICOS Y ABANICOS DE ESCENARIO';
      } else if (activeBank === 'CYB') {
        titleEl.textContent = '🌀 FAMILIA CYB: TÚNELES CYBER, PORTALES STARGATE Y ANILLOS CROMO';
      } else if (activeBank === 'PRZ') {
        titleEl.textContent = '💎 FAMILIA PRZ: PRISMAS 3D MULTICOLOR, CUBOS Y FORMAS EN PROGRESIÓN';
      } else if (activeBank === 'DOT') {
        titleEl.textContent = '🔵 FAMILIA DOT: ESFERAS 3D DE PUNTOS, CONSTELACIONES Y MATRIZ LED';
      } else if (activeBank === 'STR') {
        titleEl.textContent = '☄️ FAMILIA STR: COMETAS, METEORITOS, GALAXIAS Y EXPLOSIONES SPARKS';
      } else if (activeBank === 'WAV') {
        titleEl.textContent = '🌊 FAMILIA WAV: ONDAS 3D, DOBLE HÉLICE TRENZADA Y SEDA LÍQUIDA';
      } else if (activeBank === 'KLD') {
        titleEl.textContent = '❄️ FAMILIA KLD: MANDALAS NEÓN, VITRALES Y CALEIDOSCOPIOS 3D';
      } else if (activeBank === 'ARC') {
        titleEl.textContent = '🏛 FAMILIA ARC: BÓVEDAS, COLUMNAS DE ESTADIO, TRUSS Y PANELES 3D';
      } else if (activeBank === 'OPT2') {
        titleEl.textContent = '👁 FAMILIA OPT2: MOIRÉ, PROGRESIONES MORPH, ESCHER Y FINALE 200';
      } else if (activeBank === 'FLT') {
        titleEl.textContent = 'FAMILIA 1: GEOMETRÍA 100% PLANA (SIN BRILLO NI EFECTOS)';
      } else if (activeBank === 'MIN') {
        titleEl.textContent = 'FAMILIA 2: ARCOS, ECLIPSES, METRÓNOMO Y MINIMALISMO';
      } else if (activeBank === 'MOT') {
        titleEl.textContent = 'FAMILIA 3: CORTINAS DE ESCENARIO, MARCO 4 ESQUINAS Y SIMETRÍA';
      } else if (activeBank === 'GEO') {
        titleEl.textContent = 'FAMILIA 4: FORMAS GEOMÉTRICAS 2D (CUADRADOS, TRIÁNGULOS Y POLÍGONOS)';
      } else if (activeBank === 'KIN') {
        titleEl.textContent = 'FAMILIA 5: LÍNEAS DE GROSOR VARIABLE Y BARRIDOS IZQ ➔ DER';
      } else {
        titleEl.textContent = 'FAMILIA 6: OBJETOS 3D VOLUMÉTRICOS (CUBO, PIRÁMIDE, ESFERA, GIROSCOPIO Y PÓRTICOS)';
      }
    }
  }

  _buildPaletteGrid() {
    const grid = document.getElementById('palette-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.paletteButtons = [];
    this.wizardCards = [];

    PALETTES.forEach((pal) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-palette-swatch';
      const grad = `linear-gradient(90deg, ${pal.preview[0]} 0%, ${pal.preview[1]} 50%, ${pal.preview[2]} 100%)`;
      btn.innerHTML = `
        <span class="swatch-bar" style="background: ${grad}"></span>
        <span class="swatch-label">${pal.name}</span>
      `;
      btn.addEventListener('click', () => {
        this.state.paletteActive = this.state.paletteTarget;
        this.state.paletteTarget = pal.id;
        this.state.paletteMix = 0.0;
        this.state.paletteFastFade = true;
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
      grid.appendChild(btn);
      this.paletteButtons.push(btn);
    });
  }

  _buildWizardModal() {
    const grid = document.getElementById('wizard-preset-grid');
    if (!grid) return;
    grid.innerHTML = '';
    this.wizardCards = [];

    WIZARD_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `wizard-card ${this.state.activeWizardPreset === p.id ? 'active' : ''}`;
      btn.innerHTML = `
        <div class="wizard-card-top">
          <span class="wizard-card-title">${p.icon} ${p.title}</span>
          <span class="wizard-card-badge">${this.state.activeWizardPreset === p.id ? 'ACTIVO' : p.badge}</span>
        </div>
        <div class="wizard-card-desc">${p.desc}</div>
      `;
      btn.addEventListener('click', () => {
        this.autopilot.applyWizardPreset(p.id);
        this._populateTriggerOptions();
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
      grid.appendChild(btn);
      this.wizardCards.push({
        id: p.id,
        el: btn,
        defaultBadge: p.badge,
        badgeEl: btn.querySelector('.wizard-card-badge')
      });
    });
  }

  _cacheStaticDom() {
    const $ = (id) => document.getElementById(id);
    this.dom = {
      consoleRoot: $('console-ui-overlay'),
      hudMinimal: $('minimal-hud-pill'),
      fpsReadout: $('hud-fps'),
      frameMsReadout: $('hud-framems'),
      sessionClock: $('hud-session-clock'),
      activeSceneReadout: $('hud-active-scene'),
      projectorStatusLed: $('projector-status-led'),
      projectorStatusText: $('projector-status-text'),

      bankTabBtns: Array.from(document.querySelectorAll('.btn-bank-tab')),
      apPoolBtns: Array.from(document.querySelectorAll('.btn-ap-pool')),

      crossfaderInput: $('master-crossfader'),
      crossfaderVal: $('crossfader-val'),
      btnNextScene: $('btn-next-scene'),
      btnMutateMacros: $('btn-mutate-macros'),
      btnAutoBarSteps: $('btn-auto-bar-steps'),

      btnAutopilotToggle: $('btn-autopilot-toggle'),
      btnLfoMasterToggle: $('btn-lfo-master-toggle'),
      btnAutoPaletteToggle: $('btn-auto-palette-toggle'),
      autopilotModeBtns: Array.from(document.querySelectorAll('.btn-ap-mode')),
      triggerUnitBtns: Array.from(document.querySelectorAll('.btn-trigger-unit')),
      triggerValueSelect: $('ap-trigger-value'),
      sceneProgressFill: $('ap-scene-progress-fill'),
      sceneProgressLabel: $('ap-scene-progress-label'),
      scenesPlayedCounter: $('ap-scenes-played'),

      btnFxCleanBypass: $('btn-fx-clean-bypass'),
      effect3dAmountSlider: $('effect3d-amount-slider'),
      effect3dAmountVal: $('effect3d-amount-val'),

      logoFileInput: $('logo-file-input'),
      btnLogoToggle: $('btn-logo-toggle'),
      btnLogoUpload: $('btn-logo-upload'),
      btnLogoTint: $('btn-logo-tint'),
      logoSlotBtns: Array.from(document.querySelectorAll('.btn-logo-slot')),
      logoScaleSlider: $('logo-scale-slider'),
      logoScaleVal: $('logo-scale-val'),
      logoBackdropSlider: $('logo-backdrop-slider'),
      logoBackdropVal: $('logo-backdrop-val'),

      btnMapReset: $('btn-map-reset'),
      btnMapTestGrid: $('btn-map-testgrid'),
      btnSliceClone: $('btn-slice-clone'),
      sliceCountBtns: Array.from(document.querySelectorAll('.btn-slice-count')),
      sliceGapSlider: $('slice-gap-slider'),
      btnSliceOutlineOnly: $('btn-slice-outline-only'),
      btnSliceOutlineAuto: $('btn-slice-outline-auto'),
      sliceOutlineWidth: $('slice-outline-width'),
      sliceOutlineWidthVal: $('slice-outline-width-val'),
      sliceOutlineIntensity: $('slice-outline-intensity'),
      sliceOutlineIntensityVal: $('slice-outline-intensity-val'),
      sliceOutlineSpeed: $('slice-outline-speed'),
      sliceOutlineSpeedVal: $('slice-outline-speed-val'),
      mapOffsetX: $('map-offset-x'),
      mapOffsetXVal: $('map-offset-x-val'),
      mapOffsetY: $('map-offset-y'),
      mapOffsetYVal: $('map-offset-y-val'),
      mapScaleX: $('map-scale-x'),
      mapScaleXVal: $('map-scale-x-val'),
      mapScaleY: $('map-scale-y'),
      mapScaleYVal: $('map-scale-y-val'),
      mapKeystoneX: $('map-keystone-x'),
      mapKeystoneXVal: $('map-keystone-x-val'),
      mapKeystoneY: $('map-keystone-y'),
      mapKeystoneYVal: $('map-keystone-y-val'),
      outBrightness: $('out-brightness'),
      outBrightnessVal: $('out-brightness-val'),
      outColorTemp: $('out-colortemp'),
      outColorTempVal: $('out-colortemp-val'),
      persistStatus: $('persist-status'),

      btnPanic: $('btn-panic'),
      presetModeTag: $('preset-mode-tag'),
      btnPresetSaveArm: $('btn-preset-save-arm'),
      btnPresetClearArm: $('btn-preset-clear-arm'),
      btnMidiClock: $('btn-midi-clock'),
      btnSafeStrobe: $('btn-safe-strobe'),
      btnCalmColor: $('btn-calm-color'),
      btnResAuto: $('btn-res-auto'),

      fxKaleidoToggle: $('fx-kaleido-toggle'),
      fxKaleidoWet: $('fx-kaleido-wet'),
      fxKaleidoAxesBtns: Array.from(document.querySelectorAll('.btn-kaleido-axis')),
      fxRgbToggle: $('fx-rgb-toggle'),
      fxRgbWet: $('fx-rgb-wet'),
      fxFeedbackToggle: $('fx-feedback-toggle'),
      fxFeedbackWet: $('fx-feedback-wet'),
      fxGlitchToggle: $('fx-glitch-toggle'),
      fxGlitchWet: $('fx-glitch-wet'),
      fxPixelateToggle: $('fx-pixelate-toggle'),
      fxPixelateWet: $('fx-pixelate-wet'),

      btnKillFlash: $('btn-kill-flash'),
      btnKillStrobe: $('btn-kill-strobe'),
      btnKillMono: $('btn-kill-mono'),
      btnKillInvert: $('btn-kill-invert'),
      btnKillBlackout: $('btn-kill-blackout'),

      bpmReadout: $('bpm-value-readout'),
      bpmSlider: $('bpm-slider'),
      btnTapTempo: $('btn-tap-tempo'),
      btnBpmMinus: $('btn-bpm-minus'),
      btnBpmPlus: $('btn-bpm-plus'),
      bpmMultBtns: Array.from(document.querySelectorAll('.btn-bpm-mult')),
      beatLeds: Array.from(document.querySelectorAll('.beat-led-dot')),
      barCounterReadout: $('bpm-bar-counter'),

      btnAudioMic: $('btn-audio-mic'),
      btnAudioSim: $('btn-audio-sim'),
      audioGainSlider: $('audio-gain-slider'),
      meterBass: $('fft-meter-bass'),
      meterMid: $('fft-meter-mid'),
      meterHigh: $('fft-meter-high'),

      btnOpenProjector: $('btn-open-projector'),
      btnHideUi: $('btn-hide-ui'),
      btnRestoreUi: $('btn-restore-ui'),
      btnCalmPreset: $('btn-calm-preset'),
      btnToggleSimpleUi: $('btn-toggle-simple-ui'),
      btnOpenHelp: $('btn-open-help'),
      btnCloseHelp: $('btn-close-help'),
      helpModalBackdrop: $('help-modal-backdrop'),
      btnOpenWizard: $('btn-open-wizard'),
      btnCloseWizard: $('btn-close-wizard'),
      btnWizardDone: $('btn-wizard-done'),
      btnWizardToggleUi: $('btn-wizard-toggle-ui'),
      wizardModalBackdrop: $('wizard-modal-backdrop'),
      wizardSpeedBtns: Array.from(document.querySelectorAll('.wizard-speed-btn')),
      wizardBarsBtns: Array.from(document.querySelectorAll('.wizard-bars-btn')),
      wizardBgFillBtns: Array.from(document.querySelectorAll('.wizard-bgfill-btn')),
      bgModeBtns: Array.from(document.querySelectorAll('.btn-bg-mode')),
      resScaleBtns: Array.from(document.querySelectorAll('.btn-res-scale'))
    };
  }

  _bindEvents() {
    const d = this.dom;
    const st = this.state;

    // Botón "🌿 CALMAR VISUAL" (Modo Evento Elegante)
    d.btnCalmPreset?.addEventListener('click', () => {
      this.autopilot.applyCalmStagePreset();
      // Actualizar visualmente los botones LFO/Audio de cada fader
      for (const def of MACRO_DEFS) {
        const m = st.macros[def.key];
        const mDom = this.macroDom[def.key];
        if (!mDom) continue;
        mDom.waveBtns.forEach((b) => b.classList.toggle('active', b.getAttribute('data-wave') === m.lfoWave));
        if (mDom.audioBandEl) mDom.audioBandEl.value = m.audioBand;
      }
      this._populateTriggerOptions();
    });

    // Conmutador "✨ MODO: FÁCIL" <-> "🎛️ MODO: PRO"
    d.btnToggleSimpleUi?.addEventListener('click', () => {
      st.simpleUiMode = !st.simpleUiMode;
      document.body.classList.toggle('simple-ui-mode', st.simpleUiMode);
      if (d.btnToggleSimpleUi) {
        d.btnToggleSimpleUi.textContent = st.simpleUiMode ? '✨ MODO: FÁCIL' : '🎛️ MODO: PRO';
        d.btnToggleSimpleUi.classList.toggle('pro-active', !st.simpleUiMode);
      }
    });

    // Modal de Ayuda Rápida
    d.btnOpenHelp?.addEventListener('click', () => {
      d.helpModalBackdrop?.classList.remove('hidden');
    });
    d.btnCloseHelp?.addEventListener('click', () => {
      d.helpModalBackdrop?.classList.add('hidden');
    });
    d.helpModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === d.helpModalBackdrop) {
        d.helpModalBackdrop.classList.add('hidden');
      }
    });

    // Modal Asistente Fácil (Wizard 1 Clic)
    d.btnOpenWizard?.addEventListener('click', () => {
      d.wizardModalBackdrop?.classList.remove('hidden');
    });
    d.btnCloseWizard?.addEventListener('click', () => {
      d.wizardModalBackdrop?.classList.add('hidden');
    });
    d.btnWizardDone?.addEventListener('click', () => {
      d.wizardModalBackdrop?.classList.add('hidden');
    });
    d.wizardModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === d.wizardModalBackdrop) {
        d.wizardModalBackdrop.classList.add('hidden');
      }
    });
    d.btnWizardToggleUi?.addEventListener('click', () => {
      d.btnToggleSimpleUi?.click();
    });
    d.wizardSpeedBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.getAttribute('data-wiz-speed') || 'normal';
        this.autopilot.applyWizardSpeed(lvl);
        this._wizSig = '';
        d.wizardSpeedBtns.forEach((b) => b.classList.toggle('active', b === btn));
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
    });
    d.wizardBarsBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const bars = parseInt(btn.getAttribute('data-wiz-bars'), 10) || 16;
        this.autopilot.applyWizardBars(bars);
        this._wizSig = '';
        d.wizardBarsBtns.forEach((b) => b.classList.toggle('active', b === btn));
        this._populateTriggerOptions();
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
    });
    d.wizardBgFillBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.getAttribute('data-wiz-bgfill'), 10);
        st.bgFillMode = Number.isFinite(val) ? val : 0;
        this._wizSig = '';
        d.wizardBgFillBtns.forEach((b) => b.classList.toggle('active', b === btn));
        const domGen = st.crossfade >= 0.5 ? st.deckB : st.deckA;
        if (st.bgFillMode >= 1 && st.bgFillMode <= 4 && domGen >= 48) {
          this.autopilot.triggerNextScene(16);
        }
        this.syncBridge?._pushStatusToRemoteServer?.();
      });
    });

    d.bankTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.activeBankTab = btn.getAttribute('data-bank');
        this._buildGeneratorBanks();
      });
    });

    d.apPoolBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.autopilotBankPool = btn.getAttribute('data-pool');
        if (['PRO', 'HOLO', 'ART', 'TUN', 'OPT', 'FLX', 'PIX', 'RIG', 'SPK', 'NEO', 'LAS', 'CYB', 'PRZ', 'DOT', 'STR', 'WAV', 'KLD', 'ARC', 'OPT2', 'GEO', 'KIN', 'FLT', 'SPC', 'MIN', 'MOT'].includes(st.autopilotBankPool)) {
          st.activeBankTab = st.autopilotBankPool;
          this._buildGeneratorBanks();
        }
      });
    });

    d.btnFxCleanBypass?.addEventListener('click', () => {
      st.pureFlatBypassFx = !st.pureFlatBypassFx;
      if (st.pureFlatBypassFx) {
        this._disableAllPostFx();
      }
    });

    d.effect3dAmountSlider?.addEventListener('input', (e) => {
      if (!st.fx.effect3d) st.fx.effect3d = { mode: 0, amount: 0.55 };
      st.fx.effect3d.amount = parseFloat(e.target.value);
    });

    // Controles del Estudio de Logo PNG Dinámico
    d.btnLogoToggle?.addEventListener('click', () => {
      st.fx.logo.enabled = !st.fx.logo.enabled;
    });

    d.btnLogoUpload?.addEventListener('click', () => {
      d.logoFileInput?.click();
    });

    d.logoFileInput?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) {
        this._processUploadedLogoFile(file);
        e.target.value = '';
      }
    });

    d.btnLogoTint?.addEventListener('click', () => {
      st.fx.logo.tint = !st.fx.logo.tint;
    });

    d.logoSlotBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const slot = parseInt(btn.getAttribute('data-slot'), 10) || 0;
        st.fx.logo.activeSlot = slot;
        if (st.logoSlots[slot]) {
          this.syncBridge.setLogoDataUrl(st.logoSlots[slot], slot);
          st.fx.logo.enabled = true;
        } else if (slot === 0) {
          this.syncBridge.setLogoDataUrl('', 0);
          st.fx.logo.enabled = true;
        } else {
          // Si la ranura está vacía, abre directamente el selector de archivos PNG para guardarlo ahí
          d.logoFileInput?.click();
        }
      });
    });

    d.logoScaleSlider?.addEventListener('input', (e) => {
      st.fx.logo.scale = parseFloat(e.target.value);
    });

    d.logoBackdropSlider?.addEventListener('input', (e) => {
      st.fx.logo.backdrop = parseFloat(e.target.value);
    });

    // Controles de Mapping de Pantalla (X/Y, Tamaño, Keystone) y Slices LED
    d.btnMapReset?.addEventListener('click', () => {
      // Se resetea en el sitio para conservar corner-pin, esquinas y máscaras (tienen su propio reset)
      if (!st.fx.mapping) st.fx.mapping = {};
      Object.assign(st.fx.mapping, {
        offsetX: 0.0,
        offsetY: 0.0,
        scaleX: 1.0,
        scaleY: 1.0,
        keystoneX: 0.0,
        keystoneY: 0.0,
        sliceMode: 0,
        sliceCount: 3,
        sliceGap: 0.04,
        sliceClone: true,
        sliceOutlineMode: 0,
        sliceOutlineWidth: 0.35,
        sliceOutlineIntensity: 0.90,
        sliceOutlineSpeed: 0.50,
        sliceOutlineColor: 0,
        sliceOutlineOnly: false,
        sliceOutlineAuto: false,
        showTestGrid: false,
        ledScalerEnabled: false
      });
    });

    d.btnMapTestGrid?.addEventListener('click', () => {
      st.fx.mapping.showTestGrid = !st.fx.mapping.showTestGrid;
    });

    d.btnSliceClone?.addEventListener('click', () => {
      st.fx.mapping.sliceClone = !st.fx.mapping.sliceClone;
    });

    d.sliceCountBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.fx.mapping.sliceCount = parseInt(btn.getAttribute('data-count'), 10) || 3;
      });
    });

    d.sliceGapSlider?.addEventListener('input', (e) => {
      st.fx.mapping.sliceGap = parseFloat(e.target.value);
    });

    d.btnSliceOutlineOnly?.addEventListener('click', () => {
      st.fx.mapping.sliceOutlineOnly = !st.fx.mapping.sliceOutlineOnly;
      if (st.fx.mapping.sliceOutlineOnly && !(st.fx.mapping.sliceOutlineMode > 0)) {
        st.fx.mapping.sliceOutlineMode = 2;
      }
    });
    d.btnSliceOutlineAuto?.addEventListener('click', () => {
      st.fx.mapping.sliceOutlineAuto = !st.fx.mapping.sliceOutlineAuto;
      if (st.fx.mapping.sliceOutlineAuto && !(st.fx.mapping.sliceOutlineMode > 0)) {
        st.fx.mapping.sliceOutlineMode = 2;
      }
    });
    const bindOutlineSlider = (el, prop, defVal) => {
      if (!el) return;
      el.addEventListener('input', (e) => {
        st.fx.mapping[prop] = parseFloat(e.target.value);
      });
      el.addEventListener('dblclick', () => {
        st.fx.mapping[prop] = defVal;
        el.value = defVal;
      });
    };
    bindOutlineSlider(d.sliceOutlineWidth, 'sliceOutlineWidth', 0.35);
    bindOutlineSlider(d.sliceOutlineIntensity, 'sliceOutlineIntensity', 0.90);
    bindOutlineSlider(d.sliceOutlineSpeed, 'sliceOutlineSpeed', 0.50);

    const bindMapSlider = (el, prop, defaultVal) => {
      if (!el) return;
      el.addEventListener('input', (e) => {
        st.fx.mapping[prop] = parseFloat(e.target.value);
      });
      el.addEventListener('dblclick', () => {
        st.fx.mapping[prop] = defaultVal;
        el.value = defaultVal;
      });
    };

    bindMapSlider(d.mapOffsetX, 'offsetX', 0.0);
    bindMapSlider(d.mapOffsetY, 'offsetY', 0.0);
    bindMapSlider(d.mapScaleX, 'scaleX', 1.0);
    bindMapSlider(d.mapScaleY, 'scaleY', 1.0);
    bindMapSlider(d.mapKeystoneX, 'keystoneX', 0.0);
    bindMapSlider(d.mapKeystoneY, 'keystoneY', 0.0);

    // Salida de pantalla: brillo y temperatura de color
    const bindOutputSlider = (el, prop, defaultVal) => {
      if (!el) return;
      el.addEventListener('input', (e) => {
        st.fx.output[prop] = parseFloat(e.target.value);
      });
      el.addEventListener('dblclick', () => {
        st.fx.output[prop] = defaultVal;
        el.value = defaultVal;
      });
    };
    bindOutputSlider(d.outBrightness, 'brightness', 1.0);
    bindOutputSlider(d.outColorTemp, 'colorTemp', 0.0);

    // 🆘 Botón de pánico
    d.btnPanic?.addEventListener('click', () => {
      this._triggerPanic();
    });

    // ⭐ Presets: armar guardar / borrar
    d.btnPresetSaveArm?.addEventListener('click', () => {
      this.presetArmMode = this.presetArmMode === 'save' ? null : 'save';
      this._presetSignature = '';
    });
    d.btnPresetClearArm?.addEventListener('click', () => {
      this.presetArmMode = this.presetArmMode === 'clear' ? null : 'clear';
      this._presetSignature = '';
    });

    // 🎹 MIDI Clock
    d.btnMidiClock?.addEventListener('click', async () => {
      if (!this.midiClock) return;
      if (st.midi.enabled) {
        this.midiClock.disable();
      } else {
        const result = await this.midiClock.enable();
        if (!result.ok && d.btnMidiClock) {
          d.btnMidiClock.title = result.error;
          d.btnMidiClock.textContent = '🎹 MIDI: NO DISPONIBLE';
        }
      }
    });

    // 🛡 Límite de estrobo
    d.btnSafeStrobe?.addEventListener('click', () => {
      if (st.fx.safeStrobe !== false) {
        const confirmed = window.confirm(
          '¿Quitar el límite de 3 destellos por segundo?\n\n' +
          'Los estrobos rápidos pueden provocar crisis en personas con epilepsia fotosensible. ' +
          'Úsalo solo si el evento lo permite y está avisado.'
        );
        if (!confirmed) return;
        st.fx.safeStrobe = false;
      } else {
        st.fx.safeStrobe = true;
      }
    });

    // Color suave (anti-feria)
    d.btnCalmColor?.addEventListener('click', () => {
      this.syncBridge._applyRemoteCommand({ action: 'SET_CALM_COLOR', value: st.calmColor === false });
    });

    // Calidad automática
    d.btnResAuto?.addEventListener('click', () => {
      st.autoQuality = !st.autoQuality;
      if (st.autoQuality) st.resolutionScale = 1.0;
    });

    d.crossfaderInput?.addEventListener('input', (e) => {
      st.autoCrossfading = false;
      st.crossfade = parseFloat(e.target.value);
    });

    d.btnNextScene?.addEventListener('click', () => {
      this.autopilot.triggerNextScene();
    });

    d.btnMutateMacros?.addEventListener('click', () => {
      this.autopilot.randomizeMacrosNow();
    });

    d.btnAutoBarSteps?.addEventListener('click', () => {
      this._cmd({ action: 'SET_AUTO_BAR_STEPS_PRESET' });
    });

    d.btnAutopilotToggle?.addEventListener('click', () => {
      st.autopilot.enabled = !st.autopilot.enabled;
    });

    d.btnLfoMasterToggle?.addEventListener('click', () => {
      st.autopilot.lfoMasterEnabled = !st.autopilot.lfoMasterEnabled;
    });

    d.btnAutoPaletteToggle?.addEventListener('click', () => {
      st.autoRotatePalette = !st.autoRotatePalette;
    });

    d.autopilotModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-mode');
        if (AUTOPILOT_MODES[mode]) {
          st.autopilot.mode = mode;
        }
      });
    });

    d.triggerUnitBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const unit = btn.getAttribute('data-unit');
        st.autopilot.triggerUnit = unit;
        this._populateTriggerOptions();
      });
    });

    d.triggerValueSelect?.addEventListener('change', (e) => {
      const val = parseInt(e.target.value, 10);
      if (st.autopilot.triggerUnit === 'BARS') {
        st.autopilot.triggerBars = val;
      } else {
        st.autopilot.triggerSeconds = val;
      }
    });

    this._populateTriggerOptions();

    d.fxKaleidoToggle?.addEventListener('click', () => {
      st.fx.kaleidoscope.enabled = !st.fx.kaleidoscope.enabled;
    });
    d.fxKaleidoWet?.addEventListener('input', (e) => {
      st.fx.kaleidoscope.wet = parseFloat(e.target.value);
      if (st.fx.kaleidoscope.wet > 0.02) st.fx.kaleidoscope.enabled = true;
    });
    d.fxKaleidoAxesBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.fx.kaleidoscope.axes = parseInt(btn.getAttribute('data-axes'), 10);
        st.fx.kaleidoscope.enabled = true;
      });
    });

    d.fxRgbToggle?.addEventListener('click', () => {
      st.fx.rgbShift.enabled = !st.fx.rgbShift.enabled;
    });
    d.fxRgbWet?.addEventListener('input', (e) => {
      st.fx.rgbShift.wet = parseFloat(e.target.value);
      if (st.fx.rgbShift.wet > 0.02) st.fx.rgbShift.enabled = true;
    });

    d.fxFeedbackToggle?.addEventListener('click', () => {
      st.fx.feedback.enabled = !st.fx.feedback.enabled;
    });
    d.fxFeedbackWet?.addEventListener('input', (e) => {
      st.fx.feedback.wet = parseFloat(e.target.value);
      if (st.fx.feedback.wet > 0.02) st.fx.feedback.enabled = true;
    });

    d.fxGlitchToggle?.addEventListener('click', () => {
      st.fx.glitch.enabled = !st.fx.glitch.enabled;
    });
    d.fxGlitchWet?.addEventListener('input', (e) => {
      st.fx.glitch.wet = parseFloat(e.target.value);
      if (st.fx.glitch.wet > 0.02) st.fx.glitch.enabled = true;
    });

    d.fxPixelateToggle?.addEventListener('click', () => {
      st.fx.pixelate.enabled = !st.fx.pixelate.enabled;
    });
    d.fxPixelateWet?.addEventListener('input', (e) => {
      st.fx.pixelate.wet = parseFloat(e.target.value);
      if (st.fx.pixelate.wet > 0.02) st.fx.pixelate.enabled = true;
    });

    const bindMomentary = (btn, prop) => {
      if (!btn) return;
      const start = (e) => { e.preventDefault(); st.fx[prop] = true; };
      const end = () => { st.fx[prop] = false; };
      btn.addEventListener('mousedown', start);
      btn.addEventListener('mouseup', end);
      btn.addEventListener('mouseleave', end);
      btn.addEventListener('touchstart', start, { passive: false });
      btn.addEventListener('touchend', end);
    };

    bindMomentary(d.btnKillFlash, 'flashMomentary');
    bindMomentary(d.btnKillStrobe, 'strobeBurst');

    d.btnKillMono?.addEventListener('click', () => {
      st.fx.bwMonochrome = !st.fx.bwMonochrome;
    });
    d.btnKillInvert?.addEventListener('click', () => {
      st.fx.invertKill = !st.fx.invertKill;
    });
    d.btnKillBlackout?.addEventListener('click', () => {
      st.fx.blackout = !st.fx.blackout;
    });

    d.bpmSlider?.addEventListener('input', (e) => {
      st.bpm.value = parseFloat(e.target.value);
    });
    d.btnTapTempo?.addEventListener('click', () => {
      this.autopilot.registerTapTempo();
      if (d.bpmSlider) d.bpmSlider.value = st.bpm.value;
    });
    d.btnBpmMinus?.addEventListener('click', () => {
      st.bpm.value = Math.max(60, Math.round((st.bpm.value - 0.5) * 10) / 10);
      if (d.bpmSlider) d.bpmSlider.value = st.bpm.value;
    });
    d.btnBpmPlus?.addEventListener('click', () => {
      st.bpm.value = Math.min(220, Math.round((st.bpm.value + 0.5) * 10) / 10);
      if (d.bpmSlider) d.bpmSlider.value = st.bpm.value;
    });
    d.bpmMultBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.bpm.multiplier = parseFloat(btn.getAttribute('data-mult'));
      });
    });

    d.btnAudioMic?.addEventListener('click', async () => {
      if (st.audio.enabled && !st.audio.simMode) {
        this.audioAnalyzer.stopMicrophone();
      } else {
        await this.audioAnalyzer.enableMicrophone();
      }
    });

    d.btnAudioSim?.addEventListener('click', () => {
      if (st.audio.enabled && st.audio.simMode) {
        this.audioAnalyzer.stopMicrophone();
      } else {
        this.audioAnalyzer.enableSimMode();
      }
    });

    d.audioGainSlider?.addEventListener('input', (e) => {
      st.audio.gain = parseFloat(e.target.value);
    });

    d.btnOpenProjector?.addEventListener('click', () => {
      this.syncBridge.openProjectorWindow();
    });

    d.btnHideUi?.addEventListener('click', () => {
      this.toggleCleanOutputMode();
    });

    d.btnRestoreUi?.addEventListener('click', () => {
      this.toggleCleanOutputMode(false);
    });

    d.bgModeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        st.bgMode = btn.getAttribute('data-bg');
      });
    });

    d.resScaleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        // Manual quality choice disables the automatic governor
        st.autoQuality = false;
        st.resolutionScale = parseFloat(btn.getAttribute('data-scale'));
      });
    });

    const canvas = document.getElementById('aether-gl-canvas');
    canvas?.addEventListener('dblclick', () => {
      this.toggleCleanOutputMode();
    });
  }

  _populateTriggerOptions() {
    const sel = this.dom.triggerValueSelect;
    if (!sel) return;
    sel.innerHTML = '';

    if (this.state.autopilot.triggerUnit === 'BARS') {
      const barOptions = [4, 8, 16, 32, 64];
      barOptions.forEach((b) => {
        const opt = document.createElement('option');
        opt.value = b;
        opt.textContent = `CADA ${b} COMPASES`;
        if (b === this.state.autopilot.triggerBars) opt.selected = true;
        sel.appendChild(opt);
      });
    } else {
      const secOptions = [15, 30, 45, 60, 120];
      secOptions.forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s;
        opt.textContent = `CADA ${s} SEGUNDOS`;
        if (s === this.state.autopilot.triggerSeconds) opt.selected = true;
        sel.appendChild(opt);
      });
    }
  }

  toggleCleanOutputMode(forceState) {
    const st = this.state;
    st.uiHidden = forceState !== undefined ? forceState : !st.uiHidden;
    document.body.classList.toggle('clean-output-active', st.uiHidden);
  }

  _bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      // PANIC works always, even with a slider or text box focused
      if (e.key === 'Escape') {
        e.preventDefault();
        this._triggerPanic();
        return;
      }
      const tgt = e.target;
      if (tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'SELECT' || tgt.tagName === 'TEXTAREA' || tgt.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key === 'h') {
        this.toggleCleanOutputMode();
      } else if (key === 'tab') {
        e.preventDefault();
        const order = ['FLT', 'MIN', 'MOT', 'GEO', 'KIN', 'SPC'];
        const nextIdx = (order.indexOf(this.state.activeBankTab) + 1) % order.length;
        this.state.activeBankTab = order[nextIdx];
        this._buildGeneratorBanks();
      } else if (key === 'p') {
        this.state.styleMode = (this.state.styleMode + 1) % STYLE_MODES.length;
        if (this.state.styleMode === 1) this._disableAllPostFx();
      } else if (key === 'w') {
        this.state.weightMode = (this.state.weightMode + 1) % WEIGHT_MODES.length;
      } else if (key === 'q') {
        this.state.sweepMode = (this.state.sweepMode + 1) % SWEEP_MODES.length;
      } else if (key === 'e') {
        if (!this.state.fx.effect3d) this.state.fx.effect3d = { mode: 0, amount: 0.55 };
        this.state.fx.effect3d.mode = (this.state.fx.effect3d.mode + 1) % EFFECT_3D_MODES.length;
      } else if (key === 'l') {
        this.state.fx.logo.enabled = !this.state.fx.logo.enabled;
      } else if (key === 'g') {
        this.state.fx.mapping.showTestGrid = !this.state.fx.mapping.showTestGrid;
      } else if (key === ' ') {
        e.preventDefault();
        this.autopilot.registerTapTempo();
        if (this.dom.bpmSlider) this.dom.bpmSlider.value = this.state.bpm.value;
      } else if (key === 'f') {
        this.state.fx.flashMomentary = true;
      } else if (key === 's') {
        this.state.fx.strobeBurst = true;
      } else if (key === 'i') {
        this.state.fx.invertKill = !this.state.fx.invertKill;
      } else if (key === 'm') {
        this.state.fx.bwMonochrome = !this.state.fx.bwMonochrome;
      } else if (key === 'b') {
        this.state.fx.blackout = !this.state.fx.blackout;
      } else if (key === 'n' || key === 'arrowright') {
        this.autopilot.triggerNextScene();
      } else if (key === 'r') {
        this.autopilot.randomizeMacrosNow();
      } else if (key >= '1' && key <= '8') {
        const bankOffsets = { GEO: 0, KIN: 8, FLT: 16, SPC: 24, MIN: 32, MOT: 40, PRO: 48 };
        const bankOffset = bankOffsets[this.state.activeBankTab] || 0;
        const genIdx = bankOffset + (parseInt(key, 10) - 1);
        this.autopilot.triggerNextScene(genIdx);
      }
    });

    window.addEventListener('keyup', (e) => {
      const key = e.key.toLowerCase();
      if (key === 'f') {
        this.state.fx.flashMomentary = false;
      } else if (key === 's') {
        this.state.fx.strobeBurst = false;
      }
    });
  }

  _formatSessionDuration(ms) {
    const totalSec = Math.floor(ms / 1000);
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  }

  updateUI() {
    const st = this.state;
    const d = this.dom;

    // En modo ALPHA: si los paneles están visibles muestra cuadrícula oscura de transparencia;
    // si está en Pantalla Limpia [H], deja el fondo HTML 100% transparente real (rgba(0,0,0,0)) para OBS/Resolume
    document.body.classList.toggle('alpha-preview-grid', st.bgMode === 'ALPHA' && !st.uiHidden);
    document.body.classList.toggle('alpha-clean-transparent', st.bgMode === 'ALPHA' && st.uiHidden);
    document.documentElement.classList.toggle('alpha-clean-transparent', st.bgMode === 'ALPHA' && st.uiHidden);

    if (d.fpsReadout) {
      d.fpsReadout.textContent = `${Math.round(st.fps)} FPS`;
      d.fpsReadout.className = st.fps >= 55 ? 'telemetry-val ok' : 'telemetry-val warn';
    }
    if (d.frameMsReadout) {
      d.frameMsReadout.textContent = `${st.frameTimeMs.toFixed(1)} ms`;
    }
    if (d.sessionClock) {
      d.sessionClock.textContent = this._formatSessionDuration(performance.now() - st.sessionStartTime);
    }

    const dominantGenIdx = st.crossfade >= 0.5 ? st.deckB : st.deckA;
    const dominantGen = GENERATORS[dominantGenIdx] || GENERATORS[0];
    if (d.activeSceneReadout) {
      d.activeSceneReadout.textContent = `${dominantGen.code}: ${dominantGen.shortName}`;
    }

    if (d.projectorStatusLed && d.projectorStatusText) {
      const connected = this.syncBridge.isProjectorConnected;
      d.projectorStatusLed.classList.toggle('online', connected);
      d.projectorStatusText.textContent = connected ? 'PROYECTOR: CONECTADO' : 'PROYECTOR: EN ESPERA';
    }

    if (st.uiHidden) return;

    // Shape, Render Style, Line-Weight & Sweep Buttons
    for (let i = 0; i < this.shapeButtons.length; i++) {
      const sb = this.shapeButtons[i];
      sb.el.classList.toggle('active', st.shapeMode === sb.id);
    }
    for (let i = 0; i < this.styleButtons.length; i++) {
      const stb = this.styleButtons[i];
      stb.el.classList.toggle('active', st.styleMode === stb.id);
    }
    const bgFillVal = Number(st.bgFillMode) || 0;
    for (let i = 0; i < this.bgFillButtons.length; i++) {
      const bfb = this.bgFillButtons[i];
      bfb.el.classList.toggle('active', bgFillVal === bfb.id);
    }
    for (let i = 0; i < this.weightButtons.length; i++) {
      const wb = this.weightButtons[i];
      wb.el.classList.toggle('active', st.weightMode === wb.id);
    }
    for (let i = 0; i < this.sweepButtons.length; i++) {
      const swb = this.sweepButtons[i];
      swb.el.classList.toggle('active', st.sweepMode === swb.id);
    }
    const eff3dMode = (st.fx.effect3d && typeof st.fx.effect3d.mode === 'number') ? st.fx.effect3d.mode : 0;
    const eff3dAmt = (st.fx.effect3d && typeof st.fx.effect3d.amount === 'number') ? st.fx.effect3d.amount : 0.55;
    for (let i = 0; i < this.effect3dButtons.length; i++) {
      const eb = this.effect3dButtons[i];
      eb.el.classList.toggle('active', eff3dMode === eb.id);
    }
    if (d.effect3dAmountSlider && document.activeElement !== d.effect3dAmountSlider) {
      d.effect3dAmountSlider.value = eff3dAmt;
    }
    if (d.effect3dAmountVal) {
      d.effect3dAmountVal.textContent = `${Math.round(eff3dAmt * 100)}%`;
    }

    // DJ Logo Studio UI Sync
    const logo = st.fx.logo;
    if (d.btnLogoToggle) {
      d.btnLogoToggle.classList.toggle('logo-live', Boolean(logo.enabled));
      d.btnLogoToggle.textContent = logo.enabled ? '🟢 LOGO EN PANTALLA [L]' : '👁 MOSTRAR LOGO [L]';
    }
    if (d.btnLogoTint) {
      d.btnLogoTint.classList.toggle('active', Boolean(logo.tint));
      d.btnLogoTint.textContent = logo.tint ? 'COLOR: PALETA ACTIVA' : 'COLOR: PNG ORIGINAL';
    }
    for (let i = 0; i < this.logoFxButtons.length; i++) {
      const lfb = this.logoFxButtons[i];
      lfb.el.classList.toggle('active', logo.fxMode === lfb.id);
    }
    for (let i = 0; i < this.logoRevealButtons.length; i++) {
      const lrb = this.logoRevealButtons[i];
      lrb.el.classList.toggle('active', (logo.reveal || 0) === lrb.id);
    }
    for (let i = 0; i < this.logoPosButtons.length; i++) {
      const lpb = this.logoPosButtons[i];
      lpb.el.classList.toggle('active', logo.pos === lpb.id);
    }
    d.logoSlotBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', logo.activeSlot === idx);
      const hasCustom = Boolean(st.logoSlots[idx]);
      if (idx === 0) {
        btn.textContent = hasCustom ? 'DJ 1 (LISTO)' : 'DJ 1 (DEMO)';
      } else {
        btn.textContent = hasCustom ? `DJ ${idx + 1} (LISTO)` : `DJ ${idx + 1} (+PNG)`;
      }
    });
    if (d.logoScaleSlider && document.activeElement !== d.logoScaleSlider) {
      d.logoScaleSlider.value = logo.scale;
    }
    if (d.logoScaleVal) {
      d.logoScaleVal.textContent = `${Math.round(logo.scale * 100)}%`;
    }
    if (d.logoBackdropSlider && document.activeElement !== d.logoBackdropSlider) {
      d.logoBackdropSlider.value = logo.backdrop;
    }
    if (d.logoBackdropVal) {
      d.logoBackdropVal.textContent = `${Math.round(logo.backdrop * 100)}%`;
    }

    // Mapping & Slices UI Sync
    const map = st.fx.mapping || {
      offsetX: 0.0, offsetY: 0.0, scaleX: 1.0, scaleY: 1.0,
      keystoneX: 0.0, keystoneY: 0.0, sliceMode: 0, sliceCount: 3,
      sliceGap: 0.04, sliceClone: true, showTestGrid: false
    };
    if (d.btnMapTestGrid) {
      d.btnMapTestGrid.classList.toggle('logo-live', Boolean(map.showTestGrid));
      d.btnMapTestGrid.textContent = map.showTestGrid ? '🟢 REJILLA ACTIVA [G]' : '🎯 CARTA DE AJUSTE [G]';
    }
    if (d.btnSliceClone) {
      d.btnSliceClone.classList.toggle('active', Boolean(map.sliceClone));
      d.btnSliceClone.textContent = map.sliceClone ? 'MODO: CLONAR EN SLICE' : 'MODO: CORTAR MÁSCARA';
    }
    for (let i = 0; i < this.sliceModeButtons.length; i++) {
      const sb = this.sliceModeButtons[i];
      sb.el.classList.toggle('active', map.sliceMode === sb.id);
    }
    d.sliceCountBtns.forEach((btn) => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-count'), 10) === map.sliceCount);
    });
    if (d.sliceGapSlider && document.activeElement !== d.sliceGapSlider) {
      d.sliceGapSlider.value = map.sliceGap;
    }
    for (let i = 0; i < this.sliceOutlineButtons.length; i++) {
      const ob = this.sliceOutlineButtons[i];
      ob.el.classList.toggle('active', (map.sliceOutlineMode || 0) === ob.id);
    }
    for (let i = 0; i < this.sliceOutlineColorButtons.length; i++) {
      const cb = this.sliceOutlineColorButtons[i];
      cb.el.classList.toggle('active', (map.sliceOutlineColor || 0) === cb.id);
    }
    if (d.btnSliceOutlineOnly) {
      d.btnSliceOutlineOnly.classList.toggle('active', Boolean(map.sliceOutlineOnly));
    }
    if (d.btnSliceOutlineAuto) {
      d.btnSliceOutlineAuto.classList.toggle('active', Boolean(map.sliceOutlineAuto));
    }
    if (d.sliceOutlineWidth && document.activeElement !== d.sliceOutlineWidth) {
      d.sliceOutlineWidth.value = map.sliceOutlineWidth ?? 0.35;
    }
    if (d.sliceOutlineWidthVal) d.sliceOutlineWidthVal.textContent = `${Math.round((map.sliceOutlineWidth ?? 0.35) * 100)}%`;
    if (d.sliceOutlineIntensity && document.activeElement !== d.sliceOutlineIntensity) {
      d.sliceOutlineIntensity.value = map.sliceOutlineIntensity ?? 0.90;
    }
    if (d.sliceOutlineIntensityVal) d.sliceOutlineIntensityVal.textContent = `${Math.round((map.sliceOutlineIntensity ?? 0.90) * 100)}%`;
    if (d.sliceOutlineSpeed && document.activeElement !== d.sliceOutlineSpeed) {
      d.sliceOutlineSpeed.value = map.sliceOutlineSpeed ?? 0.50;
    }
    if (d.sliceOutlineSpeedVal) d.sliceOutlineSpeedVal.textContent = `${Math.round((map.sliceOutlineSpeed ?? 0.50) * 100)}%`;
    if (d.mapOffsetX && document.activeElement !== d.mapOffsetX) d.mapOffsetX.value = map.offsetX;
    if (d.mapOffsetXVal) d.mapOffsetXVal.textContent = `${Math.round(map.offsetX * 100)}%`;
    if (d.mapOffsetY && document.activeElement !== d.mapOffsetY) d.mapOffsetY.value = map.offsetY;
    if (d.mapOffsetYVal) d.mapOffsetYVal.textContent = `${Math.round(map.offsetY * 100)}%`;
    if (d.mapScaleX && document.activeElement !== d.mapScaleX) d.mapScaleX.value = map.scaleX;
    if (d.mapScaleXVal) d.mapScaleXVal.textContent = `${Math.round(map.scaleX * 100)}%`;
    if (d.mapScaleY && document.activeElement !== d.mapScaleY) d.mapScaleY.value = map.scaleY;
    if (d.mapScaleYVal) d.mapScaleYVal.textContent = `${Math.round(map.scaleY * 100)}%`;
    if (d.mapKeystoneX && document.activeElement !== d.mapKeystoneX) d.mapKeystoneX.value = map.keystoneX;
    if (d.mapKeystoneXVal) d.mapKeystoneXVal.textContent = `${Math.round(map.keystoneX * 100)}%`;
    if (d.mapKeystoneY && document.activeElement !== d.mapKeystoneY) d.mapKeystoneY.value = map.keystoneY;
    if (d.mapKeystoneYVal) d.mapKeystoneYVal.textContent = `${Math.round((map.keystoneY || 0) * 100)}%`;

    // Output master (brightness / color temperature)
    const out = st.fx.output || { brightness: 1.0, colorTemp: 0.0 };
    if (d.outBrightness && document.activeElement !== d.outBrightness) d.outBrightness.value = out.brightness;
    if (d.outBrightnessVal) d.outBrightnessVal.textContent = `${Math.round(out.brightness * 100)}%`;
    if (d.outColorTemp && document.activeElement !== d.outColorTemp) d.outColorTemp.value = out.colorTemp;
    if (d.outColorTempVal) {
      const t = out.colorTemp || 0;
      d.outColorTempVal.textContent = Math.abs(t) < 0.03 ? 'NEUTRO' : (t > 0 ? `CÁLIDO ${Math.round(t * 100)}%` : `FRÍO ${Math.round(-t * 100)}%`);
    }

    // Presets, safety, MIDI and auto quality
    this._refreshPresetPads();

    const safe = st.fx.safeStrobe !== false;
    if (d.btnSafeStrobe) {
      d.btnSafeStrobe.classList.toggle('active', safe);
      d.btnSafeStrobe.classList.toggle('safety-off', !safe);
      d.btnSafeStrobe.textContent = safe ? '🛡 LÍMITE ESTROBO 3/s: ACTIVO' : '⚠️ LÍMITE ESTROBO: DESACTIVADO';
    }

    const calmCol = st.calmColor !== false;
    if (d.btnCalmColor) {
      d.btnCalmColor.classList.toggle('active', calmCol);
      d.btnCalmColor.classList.toggle('safety-off', !calmCol);
      d.btnCalmColor.textContent = calmCol ? '🐢 COLOR SUAVE (ANTI-FERIA): ACTIVO' : '🌈 COLOR RÁPIDO (SIN LÍMITE)';
    }

    if (d.btnMidiClock) {
      const midi = st.midi;
      d.btnMidiClock.classList.toggle('active', midi.enabled && !midi.receiving);
      d.btnMidiClock.classList.toggle('logo-live', midi.enabled && midi.receiving);
      if (!midi.supported) {
        d.btnMidiClock.textContent = '🎹 MIDI: NO SOPORTADO';
      } else if (!midi.enabled) {
        if (!d.btnMidiClock.textContent.includes('NO DISPONIBLE')) {
          d.btnMidiClock.textContent = '🎹 MIDI CLOCK: APAGADO';
        }
      } else if (midi.receiving) {
        d.btnMidiClock.textContent = `🟢 MIDI SYNC ${midi.clockBpm.toFixed(1)} BPM`;
        d.btnMidiClock.title = `Siguiendo el reloj de: ${midi.deviceName || 'dispositivo MIDI'}`;
      } else {
        d.btnMidiClock.textContent = '🎹 MIDI: ESPERANDO RELOJ...';
      }
    }

    d.btnResAuto?.classList.toggle('active', Boolean(st.autoQuality));

    d.btnFxCleanBypass?.classList.toggle('active', st.pureFlatBypassFx);
    if (d.btnFxCleanBypass) {
      d.btnFxCleanBypass.textContent = st.pureFlatBypassFx ? 'SIN EFECTOS: SÍ' : 'SIN EFECTOS: NO';
    }

    // Bank Tabs & Autopilot Pool Buttons
    d.bankTabBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-bank') === st.activeBankTab);
    });
    d.apPoolBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-pool') === st.autopilotBankPool);
    });

    // Visually move & animate all 8 Macro Faders + LED Bars
    let anyBarStepActive = false;
    for (let i = 0; i < MACRO_DEFS.length; i++) {
      const key = MACRO_DEFS[i].key;
      const m = st.macros[key];
      const mDom = this.macroDom[key];
      if (!mDom) continue;

      const modPct = (m.modulated * 100).toFixed(1);
      const basePct = (m.base * 100).toFixed(1);
      const barStepBars = Number(m.barStepBars) || 0;
      if (barStepBars > 0) anyBarStepActive = true;

      mDom.valEl.textContent = `${Math.round(m.modulated * 100)}%`;
      mDom.ledFillEl.style.height = `${modPct}%`;
      mDom.baseMarkerEl.style.bottom = `${basePct}%`;
      mDom.modCapEl.style.bottom = `calc(${modPct}% - 6px)`;

      if (document.activeElement !== mDom.inputEl) {
        mDom.inputEl.value = m.base;
      }
      if (mDom.barStepBtns) {
        for (let b = 0; b < mDom.barStepBtns.length; b++) {
          const btn = mDom.barStepBtns[b];
          const bVal = parseInt(btn.getAttribute('data-bars'), 10) || 0;
          btn.classList.toggle('active', bVal === barStepBars);
        }
      }
      if (mDom.barStepTagEl) {
        mDom.barStepTagEl.textContent = barStepBars > 0 ? `${barStepBars} COMP` : 'MANUAL';
        mDom.barStepTagEl.style.color = barStepBars > 0 ? 'var(--accent-amber)' : 'var(--text-muted)';
      }
      if (mDom.audioBandEl && document.activeElement !== mDom.audioBandEl && mDom.audioBandEl.value !== m.audioBand) {
        mDom.audioBandEl.value = m.audioBand || 'none';
      }
    }
    if (d.btnAutoBarSteps) {
      d.btnAutoBarSteps.classList.toggle('active', anyBarStepActive);
      d.btnAutoBarSteps.style.background = anyBarStepActive ? 'rgba(255, 157, 0, 0.22)' : '';
      d.btnAutoBarSteps.textContent = anyBarStepActive
        ? '🟢 SALTOS POR COMPASES: ACTIVOS (PULSA PARA APAGAR)'
        : '🥁 SALTOS POR COMPASES AUTO (ZOOM 4C · GIRO 8C · MOV 16C)';
    }

    // Crossfader & Deck Generator Highlight
    if (d.crossfaderInput && document.activeElement !== d.crossfaderInput) {
      d.crossfaderInput.value = st.crossfade;
    }
    if (d.crossfaderVal) {
      const pctA = Math.round((1.0 - st.crossfade) * 100);
      const pctB = Math.round(st.crossfade * 100);
      d.crossfaderVal.textContent = `A:${pctA}% / B:${pctB}%`;
    }

    for (let i = 0; i < GENERATORS.length; i++) {
      this.genButtonsA[i]?.classList.toggle('active', st.deckA === i);
      this.genButtonsB[i]?.classList.toggle('active', st.deckB === i);
      const isLive = (st.deckA === i && st.crossfade < 0.99) || (st.deckB === i && st.crossfade > 0.01);
      this.directSceneBtns[i]?.classList.toggle('active', dominantGenIdx === i);
      this.directSceneBtns[i]?.classList.toggle('live-mix', isLive);
    }

    // Palette Swatches
    for (let i = 0; i < this.paletteButtons.length; i++) {
      this.paletteButtons[i].classList.toggle('active', st.paletteTarget === i);
    }

    // Autopilot Brain Status & Progress
    d.btnAutopilotToggle?.classList.toggle('active', st.autopilot.enabled);
    if (d.btnAutopilotToggle) {
      d.btnAutopilotToggle.textContent = st.autopilot.enabled ? 'PILOTO AUTO: ACTIVO' : 'PILOTO AUTO: PAUSADO';
    }
    d.btnLfoMasterToggle?.classList.toggle('active', st.autopilot.lfoMasterEnabled);
    d.btnAutoPaletteToggle?.classList.toggle('active', st.autoRotatePalette);

    d.autopilotModeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-mode') === st.autopilot.mode);
    });
    d.triggerUnitBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-unit') === st.autopilot.triggerUnit);
    });
    const trigSig = `${st.autopilot.triggerUnit}|${st.autopilot.triggerBars}|${st.autopilot.triggerSeconds}`;
    if (trigSig !== this._trigSig) {
      this._trigSig = trigSig;
      this._populateTriggerOptions();
    }

    if (d.sceneProgressFill) {
      d.sceneProgressFill.style.width = `${(st.autopilot.sceneProgress * 100).toFixed(1)}%`;
    }
    if (d.sceneProgressLabel) {
      if (st.autoCrossfading) {
        d.sceneProgressLabel.textContent = 'CAMBIANDO SUAVEMENTE DE ESCENA...';
      } else if (st.autopilot.triggerUnit === 'BARS') {
        d.sceneProgressLabel.textContent = `PRÓXIMO CAMBIO: ${st.autopilot.barsElapsedInScene} / ${st.autopilot.triggerBars} COMPASES`;
      } else {
        d.sceneProgressLabel.textContent = `PRÓXIMO CAMBIO: ${Math.floor(st.autopilot.secondsElapsedInScene)}s / ${st.autopilot.triggerSeconds}s`;
      }
    }
    if (d.scenesPlayedCounter) {
      d.scenesPlayedCounter.textContent = `ESCENAS: ${st.autopilot.scenesPlayed}`;
    }

    // Post-FX Rack State Sync
    d.fxKaleidoToggle?.classList.toggle('active', st.fx.kaleidoscope.enabled);
    if (d.fxKaleidoWet && document.activeElement !== d.fxKaleidoWet) {
      d.fxKaleidoWet.value = st.fx.kaleidoscope.wet;
    }
    d.fxKaleidoAxesBtns.forEach((btn) => {
      btn.classList.toggle('active', parseInt(btn.getAttribute('data-axes'), 10) === st.fx.kaleidoscope.axes);
    });

    d.fxRgbToggle?.classList.toggle('active', st.fx.rgbShift.enabled);
    if (d.fxRgbWet && document.activeElement !== d.fxRgbWet) d.fxRgbWet.value = st.fx.rgbShift.wet;

    d.fxFeedbackToggle?.classList.toggle('active', st.fx.feedback.enabled);
    if (d.fxFeedbackWet && document.activeElement !== d.fxFeedbackWet) d.fxFeedbackWet.value = st.fx.feedback.wet;

    d.fxGlitchToggle?.classList.toggle('active', st.fx.glitch.enabled);
    if (d.fxGlitchWet && document.activeElement !== d.fxGlitchWet) d.fxGlitchWet.value = st.fx.glitch.wet;

    d.fxPixelateToggle?.classList.toggle('active', st.fx.pixelate.enabled);
    if (d.fxPixelateWet && document.activeElement !== d.fxPixelateWet) d.fxPixelateWet.value = st.fx.pixelate.wet;

    d.btnKillFlash?.classList.toggle('active', st.fx.flashMomentary);
    d.btnKillStrobe?.classList.toggle('active', st.fx.strobeBurst);
    d.btnKillMono?.classList.toggle('active', st.fx.bwMonochrome);
    d.btnKillInvert?.classList.toggle('active', st.fx.invertKill);
    d.btnKillBlackout?.classList.toggle('active', st.fx.blackout);

    // BPM & Audio FFT Meters
    if (d.bpmReadout) {
      d.bpmReadout.textContent = (st.bpm.value * st.bpm.multiplier).toFixed(1);
    }
    d.bpmMultBtns.forEach((btn) => {
      btn.classList.toggle('active', parseFloat(btn.getAttribute('data-mult')) === st.bpm.multiplier);
    });
    d.beatLeds.forEach((led, idx) => {
      led.classList.toggle('active', st.bpm.currentBeatInBar === idx + 1);
    });
    if (d.barCounterReadout) {
      d.barCounterReadout.textContent = `COMPÁS ${st.bpm.currentBar}.${st.bpm.currentBeatInBar}`;
    }

    d.btnAudioMic?.classList.toggle('active', st.audio.enabled && !st.audio.simMode);
    d.btnAudioSim?.classList.toggle('active', st.audio.enabled && st.audio.simMode);
    if (d.meterBass) d.meterBass.style.width = `${(st.audio.bass * 100).toFixed(1)}%`;
    if (d.meterMid) d.meterMid.style.width = `${(st.audio.mid * 100).toFixed(1)}%`;
    if (d.meterHigh) d.meterHigh.style.width = `${(st.audio.high * 100).toFixed(1)}%`;

    d.bgModeBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-bg') === st.bgMode);
    });
    d.resScaleBtns.forEach((btn) => {
      btn.classList.toggle('active', parseFloat(btn.getAttribute('data-scale')) === st.resolutionScale);
    });

    this._updateV2UI();
  }

  // ===========================================================================
  // v2 · Utilidades comunes
  // ===========================================================================

  /** Todas las acciones nuevas pasan por el mismo camino que el móvil. */
  _cmd(cmd) {
    if (!this.syncBridge || typeof this.syncBridge._applyRemoteCommand !== 'function') return;
    try {
      this.syncBridge._applyRemoteCommand(cmd);
    } catch (err) {
      console.warn('[AETHER-VJ] Error al aplicar el comando', cmd && cmd.action, err);
    }
  }

  /** Listas del motor con valores de reserva si state.js aún no las exporta. */
  _v2Lists() {
    const pick = (getter, fallback) => {
      try {
        const v = getter();
        return Array.isArray(v) && v.length ? v : fallback;
      } catch (_) {
        return fallback;
      }
    };
    const norm = (arr) => arr.map((m, i) => (
      m !== null && typeof m === 'object'
        ? { id: typeof m.id === 'number' ? m.id : i, name: String(m.name ?? m.id ?? i), css: m.css || '' }
        : { id: i, name: String(m), css: '' }
    ));
    return {
      fonts: norm(pick(() => TEXT_FONTS, ['Impacto', 'Mono Tech', 'Elegante', 'Redonda'])),
      textFx: norm(pick(() => TEXT_FX_MODES, ['⏹ Limpio', '💓 Latido + Halo', '⚡ Neón Glitch RGB', '📜 Ticker (desplazamiento)', '🌊 Onda', '🎭 Silueta (visual dentro)', '🧊 Relieve 3D', '✨ Cromo 3D + Destello', '☀️ Rayos Volumétricos', '🔥 Fuego / Plasma', '🖊️ Neón Tubo / Contorno', '💎 Cristal / Vidrio', '🌌 Holograma 3D', '💥 Chispas / Energía'])),
      overlayReveal: norm(pick(() => OVERLAY_REVEAL_MODES, ['⏹ Siempre Fijo', '✨ Barrido Luz', '🔍 Zoom 3D', '⭕ Iris Láser', '⚡ Glitch Entrada', '💫 Polvo / Chispas'])),
      textPos: norm(pick(() => TEXT_POS_MODES, ['🎯 Centro', '⬆️ Arriba', '⬇️ Abajo'])),
      textColor: norm(pick(() => TEXT_COLOR_MODES, ['⚪ Blanco', '🎨 Color de la paleta', '🌈 Arcoíris animado'])),
      mediaBlend: norm(pick(() => MEDIA_BLEND_MODES, ['⬛ Encima (tapa)', '✨ Pantalla (suma luz)', '🎭 Máscara (visual dentro del vídeo)', '🔀 Diferencia', '🌗 Mitad y mitad'])),
      mediaFx: norm(pick(() => MEDIA_FX_MODES, ['⏹ Normal', '💠 Bordes Neón', '🎨 Duotono Paleta', '🔥 Térmica', '🟨 Pop-Art', '👻 Fantasma', '▦ Pixel LED'])),
      bars: pick(() => TRANSITION_BARS, [0, 1, 2, 4, 8, 16]).map((b) => Number(b) || 0),
      edgeModes: norm(pick(() => EDGE_BLEND_MODES, ['⏹ Apagado', '🖥🖥 2 proyectores en 1 ventana', '◧ Este es el IZQUIERDO', '◨ Este es el DERECHO']))
    };
  }

  _num(v, def) {
    return (typeof v === 'number' && Number.isFinite(v)) ? v : def;
  }

  _defaultCornerList() {
    if (!this._defCorners) this._defCorners = [[0, 0], [1, 0], [1, 1], [0, 1]];
    return this._defCorners;
  }

  _getCorners(proj) {
    const map = this.state.fx.mapping || {};
    const arr = proj === 1 ? map.corners2 : map.corners;
    if (Array.isArray(arr) && arr.length === 4) {
      for (let i = 0; i < 4; i++) {
        const c = arr[i];
        if (!c || typeof c[0] !== 'number' || typeof c[1] !== 'number') return this._defaultCornerList();
      }
      return arr;
    }
    return this._defaultCornerList();
  }

  _getMasks() {
    const map = this.state.fx.mapping || {};
    if (Array.isArray(map.masks) && map.masks.length >= 4) return map.masks;
    if (!this._defMasks) {
      this._defMasks = [0, 1, 2, 3].map(() => ({ enabled: false, x: 0.4, y: 0.6, w: 0.2, h: 0.3, feather: 0.01 }));
    }
    return this._defMasks;
  }

  _getEdge() {
    const e = this.state.fx.edgeBlend;
    if (e && typeof e === 'object') return e;
    if (!this._defEdge) this._defEdge = { mode: 0, overlap: 0.15, gamma: 2.2, curve: 2.0 };
    return this._defEdge;
  }

  _syncGroup(key, btns, activeId) {
    if (this._uiCache[key] === activeId) return;
    this._uiCache[key] = activeId;
    for (let i = 0; i < btns.length; i++) {
      btns[i].el.classList.toggle('active', btns[i].id === activeId);
    }
  }

  _syncToggle(el, key, on, onText, offText, cls = 'logo-live') {
    if (!el) return;
    const v = on ? 1 : 0;
    if (this._uiCache[key] === v) return;
    this._uiCache[key] = v;
    el.classList.toggle(cls, Boolean(on));
    el.textContent = on ? onText : offText;
  }

  _syncSlider(el, valEl, v, text) {
    if (el && el._v2v !== v && document.activeElement !== el) {
      el.value = v;
      el._v2v = v;
    }
    if (valEl && valEl._v2t !== text) {
      valEl.textContent = text;
      valEl._v2t = text;
    }
  }

  _setText(el, text) {
    if (el && el._v2t !== text) {
      el.textContent = text;
      el._v2t = text;
    }
  }

  _bindCmdSlider(el, makeCmd, defaultVal) {
    if (!el) return;
    el.addEventListener('input', (e) => {
      const v = parseFloat(e.target.value);
      if (Number.isFinite(v)) this._cmd(makeCmd(v));
    });
    if (defaultVal !== undefined) {
      el.addEventListener('dblclick', () => {
        el.value = defaultVal;
        this._cmd(makeCmd(defaultVal));
      });
    }
  }

  // ===========================================================================
  // v2 · Construcción de selectores y caché del DOM
  // ===========================================================================

  _buildV2Selectors() {
    const L = this._lists = this._v2Lists();
    const mk = (gridId, list, cls, onClick, labelFn, titleFn) => {
      const grid = document.getElementById(gridId);
      const out = [];
      if (!grid) return out;
      grid.innerHTML = '';
      list.forEach((m) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = cls;
        btn.textContent = labelFn ? labelFn(m) : m.name;
        btn.title = titleFn ? titleFn(m) : m.name;
        btn.addEventListener('click', () => onClick(m.id));
        grid.appendChild(btn);
        out.push({ id: m.id, el: btn });
      });
      return out;
    };

    const v = this.v2;
    v.textFontBtns = mk('text-font-grid', L.fonts, 'btn-sweep-mode',
      (id) => this._cmd({ action: 'SET_TEXT_PROP', prop: 'font', value: id }));
    v.textFontBtns.forEach((b, i) => {
      const css = L.fonts[i] && L.fonts[i].css;
      if (css) b.el.style.fontFamily = css;
    });
    v.textFxBtns = mk('text-fx-grid', L.textFx, 'btn-weight-mode',
      (id) => this._cmd({ action: 'SET_TEXT_PROP', prop: 'fxMode', value: id }));
    v.textRevealBtns = mk('text-reveal-grid', L.overlayReveal, 'btn-sweep-mode',
      (id) => this._cmd({ action: 'SET_TEXT_PROP', prop: 'reveal', value: id }));
    v.textPosBtns = mk('text-pos-grid', L.textPos, 'btn-sweep-mode',
      (id) => this._cmd({ action: 'SET_TEXT_PROP', prop: 'pos', value: id }));
    v.textColorBtns = mk('text-color-grid', L.textColor, 'btn-sweep-mode',
      (id) => this._cmd({ action: 'SET_TEXT_PROP', prop: 'colorMode', value: id }));

    v.mediaBlendBtns = mk('media-blend-grid', L.mediaBlend, 'btn-weight-mode',
      (id) => this._cmd({ action: 'SET_MEDIA_PROP', prop: 'blend', value: id }));
    v.mediaFxBtns = mk('media-fx-grid', L.mediaFx, 'btn-style-mode',
      (id) => this._cmd({ action: 'SET_MEDIA_PROP', prop: 'fx', value: id }));

    v.transitionBtns = mk('transition-bars-grid', L.bars.map((b) => ({ id: b, name: String(b) })), 'btn-sweep-mode',
      (id) => this._cmd({ action: 'SET_TRANSITION', bars: id }),
      (m) => (m.id === 0 ? '✂️ CORTE' : `${m.id} COMP.`),
      (m) => (m.id === 0
        ? 'Cambio de look instantáneo (corte seco)'
        : `Fundido de ${m.id} ${m.id === 1 ? 'compás' : 'compases'} sincronizado al BPM al cargar un look`));

    v.edgeModeBtns = mk('edge-mode-grid', L.edgeModes, 'btn-weight-mode',
      (id) => this._cmd({ action: 'SET_EDGE_PROP', prop: 'mode', value: id }));
  }

  _cacheV2Dom() {
    const $ = (id) => document.getElementById(id);
    const toBtns = (selector, attr, parse) => Array.from(document.querySelectorAll(selector)).map((el) => ({
      id: parse(el.getAttribute(attr)),
      el
    }));
    this.v2d = {
      // Logo
      logoBgBtns: toBtns('.btn-logo-bg', 'data-bg', (s) => s),
      btnLogoReclean: $('btn-logo-reclean'),
      // Texto
      textInput: $('text-content-input'),
      textCharCount: $('text-char-count'),
      btnTextSend: $('btn-text-send'),
      btnTextToggle: $('btn-text-toggle'),
      btnTextClear: $('btn-text-clear'),
      textScale: $('text-scale-slider'),
      textScaleVal: $('text-scale-val'),
      textOpacity: $('text-opacity-slider'),
      textOpacityVal: $('text-opacity-val'),
      textBackdrop: $('text-backdrop-slider'),
      textBackdropVal: $('text-backdrop-val'),
      textScroll: $('text-scroll-slider'),
      textScrollVal: $('text-scroll-val'),
      // Vídeo / cámara
      mediaFileInput: $('media-file-input'),
      mediaStatus: $('media-status'),
      btnMediaOpen: $('btn-media-open'),
      btnMediaCamera: $('btn-media-camera'),
      btnMediaStop: $('btn-media-stop'),
      btnMediaToggle: $('btn-media-toggle'),
      btnMediaMirror: $('btn-media-mirror'),
      mediaCameraSelect: $('media-camera-select'),
      btnMediaCamRefresh: $('btn-media-cam-refresh'),
      mediaLibBox: $('media-library-box'),
      mediaLibList: $('media-library-list'),
      btnMediaLibRefresh: $('btn-media-lib-refresh'),
      mediaFitBtns: toBtns('.btn-media-fit', 'data-fit', (s) => parseInt(s, 10) || 0),
      mediaOpacity: $('media-opacity-slider'),
      mediaOpacityVal: $('media-opacity-val'),
      mediaBeatZoom: $('media-beatzoom-slider'),
      mediaBeatZoomVal: $('media-beatzoom-val'),
      mediaSpeed: $('media-speed-slider'),
      mediaSpeedVal: $('media-speed-val'),
      // Corner-pin, máscaras y edge blending
      btnCornerPin: $('btn-cornerpin-toggle'),
      btnTestGrid2: $('btn-map-testgrid-2'),
      btnCornersReset: $('btn-corners-reset'),
      cornerProjRow: $('corner-proj-row'),
      cornerProjBtns: toBtns('.btn-corner-proj', 'data-proj', (s) => parseInt(s, 10) || 0),
      cornerEditor: $('corner-editor'),
      cornerCanvas: $('corner-editor-canvas'),
      cornerReadout: $('corner-readout'),
      maskSelectBtns: toBtns('.btn-mask-select', 'data-mask', (s) => parseInt(s, 10) || 0),
      btnMaskEnable: $('btn-mask-enable'),
      maskX: $('mask-x-slider'),
      maskXVal: $('mask-x-val'),
      maskY: $('mask-y-slider'),
      maskYVal: $('mask-y-val'),
      maskW: $('mask-w-slider'),
      maskWVal: $('mask-w-val'),
      maskH: $('mask-h-slider'),
      maskHVal: $('mask-h-val'),
      maskFeather: $('mask-feather-slider'),
      maskFeatherVal: $('mask-feather-val'),
      csliceCanvas: $('custom-slices-canvas'),
      cslicePresetBtns: Array.from(document.querySelectorAll('.btn-custom-slice-preset')),
      csliceSelectBtns: toBtns('.btn-cslice-select', 'data-cslice', (s) => parseInt(s, 10) || 0),
      btnCsliceEnable: $('btn-cslice-enable'),
      csliceX: $('cslice-x-slider'),
      csliceXVal: $('cslice-x-val'),
      csliceY: $('cslice-y-slider'),
      csliceYVal: $('cslice-y-val'),
      csliceW: $('cslice-w-slider'),
      csliceWVal: $('cslice-w-val'),
      csliceH: $('cslice-h-slider'),
      csliceHVal: $('cslice-h-val'),
      edgeOverlap: $('edge-overlap-slider'),
      edgeOverlapVal: $('edge-overlap-val'),
      edgeGamma: $('edge-gamma-slider'),
      edgeGammaVal: $('edge-gamma-val'),
      edgeCurve: $('edge-curve-slider'),
      edgeCurveVal: $('edge-curve-val'),
      // Escalador LED por Píxeles (X × Y)
      btnLedScalerToggle: $('btn-led-scaler-toggle'),
      ledWidthPx: $('led-width-px'),
      ledHeightPx: $('led-height-px'),
      ledOffsetXPx: $('led-offset-x-px'),
      ledOffsetYPx: $('led-offset-y-px'),
      ledPresetBtns: Array.from(document.querySelectorAll('.btn-led-preset')),
      btnLedAnchor: $('btn-led-anchor'),
      btnLedAspect: $('btn-led-aspect'),
      // Modal Móvil Remoto / Recursos Mini-PC / Actualización por Internet
      btnOpenRemoteModal: $('btn-open-remote-modal'),
      btnCloseRemoteModal: $('btn-close-remote-modal'),
      remoteModalBackdrop: $('remote-modal-backdrop'),
      remoteUrlsList: $('remote-urls-list'),
      remotePinsReadout: $('remote-pins-readout'),
      sysStatsBox: $('sys-stats-box'),
      hudSysLoad: $('hud-sys-load'),
      updateRepoUrlInput: $('update-repo-url-input'),
      btnRunInternetUpdate: $('btn-run-internet-update'),
      updateStatusMsg: $('update-status-msg'),
      // Modal Kiosco Publicidad
      btnOpenSignageModal: $('btn-open-signage-modal'),
      btnCloseSignageModal: $('btn-close-signage-modal'),
      signageModalBackdrop: $('signage-modal-backdrop'),
      deskBtnSignageToggle: $('desk-btn-signage-toggle'),
      deskSignageNow: $('desk-signage-now'),
      deskBtnSignagePrev: $('desk-btn-signage-prev'),
      deskBtnSignagePause: $('desk-btn-signage-pause'),
      deskBtnSignageNext: $('desk-btn-signage-next'),
      deskSignageFiles: $('desk-signage-files'),
      deskBtnSignageUpload: $('desk-btn-signage-upload'),
      deskSignageCleanLogo: $('desk-signage-clean-logo'),
      deskSignageMsg: $('desk-signage-msg'),
      deskSignageSecInput: $('desk-signage-sec-input'),
      deskSignageSecBtns: toBtns('#desk-signage-sec-grid [data-dssec]', 'data-dssec', (s) => parseInt(s, 10) || 8),
      deskSignageTransBtns: toBtns('#desk-signage-trans-grid [data-dstrans]', 'data-dstrans', (s) => parseInt(s, 10) || 0),
      deskSignageFadeBtns: toBtns('#desk-signage-fade-grid [data-dsfade]', 'data-dsfade', (s) => parseFloat(s) || 0),
      deskSignageBannerPresets: Array.from(document.querySelectorAll('#desk-signage-banner-presets [data-bw]')),
      deskSignageLedW: $('desk-signage-led-w'),
      deskSignageLedH: $('desk-signage-led-h'),
      deskSignageLedOx: $('desk-signage-led-ox'),
      deskSignageLedOy: $('desk-signage-led-oy'),
      deskSignageFitBtns: toBtns('#desk-signage-fit-grid [data-dsfit]', 'data-dsfit', (s) => parseInt(s, 10) || 0),
      deskSignageBright: $('desk-signage-bright'),
      deskSignageBrightVal: $('desk-signage-bright-val'),
      deskSignageScopeBtns: toBtns('#desk-signage-scope-grid [data-dsall]', 'data-dsall', (s) => parseInt(s, 10) === 1 ? 1 : 0),
      deskBtnSignageRefresh: $('desk-btn-signage-refresh'),
      deskSignagePlaylist: $('desk-signage-playlist'),
      // Modal Kiosco Zona 2 Independiente
      deskBtnSignage2Toggle: $('desk-btn-signage2-toggle'),
      deskSignage2Now: $('desk-signage2-now'),
      deskBtnSignage2Prev: $('desk-btn-signage2-prev'),
      deskBtnSignage2Pause: $('desk-btn-signage2-pause'),
      deskBtnSignage2Next: $('desk-btn-signage2-next'),
      deskBtnSignage2Right: $('desk-btn-signage2-right'),
      deskBtnSignage2Below: $('desk-btn-signage2-below'),
      deskSignage2Presets: Array.from(document.querySelectorAll('#desk-signage2-presets [data-z2w]')),
      deskSignage2W: $('desk-signage2-w'),
      deskSignage2H: $('desk-signage2-h'),
      deskSignage2X: $('desk-signage2-x'),
      deskSignage2Y: $('desk-signage2-y'),
      deskSignage2FitBtns: toBtns('#desk-signage2-fit-grid [data-ds2fit]', 'data-ds2fit', (s) => parseInt(s, 10) || 0),
      deskSignage2SecInput: $('desk-signage2-sec-input'),
      deskSignage2SecBtns: toBtns('#desk-signage2-sec-grid [data-ds2sec]', 'data-ds2sec', (s) => parseInt(s, 10) || 8),
      deskSignage2TransBtns: toBtns('#desk-signage2-trans-grid [data-ds2trans]', 'data-ds2trans', (s) => parseInt(s, 10) || 0),
      deskSignage2FadeBtns: toBtns('#desk-signage2-fade-grid [data-ds2fade]', 'data-ds2fade', (s) => parseFloat(s) || 0),
      deskSignage2ScopeBtns: toBtns('#desk-signage2-scope-grid [data-ds2all]', 'data-ds2all', (s) => parseInt(s, 10) === 1 ? 1 : 0),
      deskBtnSignage2Refresh: $('desk-btn-signage2-refresh'),
      deskSignage2Playlist: $('desk-signage2-playlist'),
      // Mutación Automática por Vuelta de Loops (🤖 AUTO por sección)
      autoModBtns: Array.from(document.querySelectorAll('.btn-auto-mod')),
      btnAllAutoToggle: $('btn-all-auto-toggle'),
      autoEveryBtns: Array.from(document.querySelectorAll('.btn-auto-every')),
      btnStepAutoNow: $('btn-step-auto-now'),
      apLapReadout: $('ap-lap-readout')
    };
  }

  // ===========================================================================
  // v2 · Eventos
  // ===========================================================================

  _bindV2Events() {
    const d = this.v2d;
    const st = this.state;

    // ---- Logo: quitar fondo / re-limpiar ----
    const syncBgBtns = () => d.logoBgBtns.forEach((b) => b.el.classList.toggle('active', b.id === this.logoBgRemove));
    syncBgBtns();
    d.logoBgBtns.forEach((b) => {
      b.el.addEventListener('click', () => {
        this.logoBgRemove = b.id;
        try { localStorage.setItem('aether_vj_logo_bgremove', b.id); } catch (_) {}
        syncBgBtns();
      });
    });
    d.btnLogoReclean?.addEventListener('click', () => {
      const mode = this.logoBgRemove === 'none' ? 'auto' : this.logoBgRemove;
      this._cmd({ action: 'PROCESS_LOGO', mode });
    });

    // ---- Texto en pantalla ----
    const updateCount = () => {
      if (d.textCharCount && d.textInput) this._setText(d.textCharCount, `${d.textInput.value.length}/140`);
    };
    this._updateTextCharCount = updateCount;
    d.textInput?.addEventListener('input', updateCount);
    d.textInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        this._sendText();
      }
    });
    d.btnTextSend?.addEventListener('click', () => this._sendText());
    d.btnTextToggle?.addEventListener('click', () => {
      const t = st.text || {};
      if (!t.enabled && !t.content && d.textInput && d.textInput.value.trim()) {
        this._sendText();
        return;
      }
      this._cmd({ action: 'SET_TEXT_PROP', prop: 'enabled', value: !t.enabled });
    });
    d.btnTextClear?.addEventListener('click', () => {
      if (d.textInput) d.textInput.value = '';
      updateCount();
      this._cmd({ action: 'SET_TEXT_PROP', prop: 'content', value: '' });
      this._cmd({ action: 'SET_TEXT_PROP', prop: 'enabled', value: false });
    });
    const textCmd = (prop) => (value) => ({ action: 'SET_TEXT_PROP', prop, value });
    this._bindCmdSlider(d.textScale, textCmd('scale'), 0.5);
    this._bindCmdSlider(d.textOpacity, textCmd('opacity'), 1.0);
    this._bindCmdSlider(d.textBackdrop, textCmd('backdrop'), 0.4);
    this._bindCmdSlider(d.textScroll, textCmd('scrollSpeed'), 0.5);

    // ---- Vídeo · GIF · Cámara ----
    if (this._isHttp) d.mediaLibBox?.classList.remove('hidden-block');
    d.btnMediaOpen?.addEventListener('click', () => d.mediaFileInput?.click());
    d.mediaFileInput?.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) this._loadMediaFile(file);
      e.target.value = '';
    });
    d.btnMediaCamera?.addEventListener('click', () => {
      const deviceId = d.mediaCameraSelect ? d.mediaCameraSelect.value : '';
      this._cmd({ action: 'CAMERA_ON', deviceId });
    });
    d.mediaCameraSelect?.addEventListener('change', () => {
      const m = st.media || {};
      if (m.source === 'camera') {
        this._cmd({ action: 'CAMERA_ON', deviceId: d.mediaCameraSelect.value });
      }
    });
    d.btnMediaCamRefresh?.addEventListener('click', () => this._cmd({ action: 'REFRESH_CAMERAS' }));
    d.btnMediaStop?.addEventListener('click', () => this._cmd({ action: 'MEDIA_STOP' }));
    d.btnMediaToggle?.addEventListener('click', () => {
      const m = st.media || {};
      this._cmd({ action: 'SET_MEDIA_PROP', prop: 'enabled', value: !m.enabled });
    });
    d.btnMediaMirror?.addEventListener('click', () => {
      const m = st.media || {};
      this._cmd({ action: 'SET_MEDIA_PROP', prop: 'mirror', value: !m.mirror });
    });
    d.mediaFitBtns.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_MEDIA_PROP', prop: 'fit', value: b.id }));
    });
    const mediaCmd = (prop) => (value) => ({ action: 'SET_MEDIA_PROP', prop, value });
    this._bindCmdSlider(d.mediaOpacity, mediaCmd('opacity'), 1.0);
    this._bindCmdSlider(d.mediaBeatZoom, mediaCmd('beatZoom'), 0.0);
    this._bindCmdSlider(d.mediaSpeed, mediaCmd('speed'), 1.0);
    d.btnMediaLibRefresh?.addEventListener('click', () => this._refreshMediaLibrary());
    d.mediaLibList?.addEventListener('click', (e) => {
      const btn = e.target.closest ? e.target.closest('button[data-act]') : null;
      if (!btn) return;
      const item = this._mediaLibItems[parseInt(btn.getAttribute('data-idx'), 10)];
      if (!item) return;
      if (btn.getAttribute('data-act') === 'play') {
        this._cmd({ action: 'LOAD_MEDIA', url: item.url, kind: item.kind || 'video', name: item.name || item.file });
      } else if (btn.getAttribute('data-act') === 'del') {
        this._deleteMediaItem(item);
      }
    });

    // ---- Corner-pin ----
    d.btnCornerPin?.addEventListener('click', () => {
      const map = st.fx.mapping || {};
      this._cmd({ action: 'SET_MAP_PROP', prop: 'cornerPin', value: !map.cornerPin });
    });
    d.btnTestGrid2?.addEventListener('click', () => {
      const map = st.fx.mapping || {};
      this._cmd({ action: 'SET_MAP_PROP', prop: 'showTestGrid', value: !map.showTestGrid });
    });
    d.btnCornersReset?.addEventListener('click', () => {
      this._cmd({ action: 'RESET_CORNERS', proj: this.cornerProj });
      this._editorSig = '';
    });
    d.cornerProjBtns.forEach((b) => {
      b.el.addEventListener('click', () => {
        this.cornerProj = b.id === 1 ? 1 : 0;
        this._editorSig = '';
      });
    });
    this._bindCornerEditor();

    // ---- Escalador de Pantalla LED por Píxeles (X × Y) ----
    d.btnLedScalerToggle?.addEventListener('click', () => {
      const map = st.fx.mapping || {};
      this._cmd({ action: 'SET_MAP_PROP', prop: 'ledScalerEnabled', value: !map.ledScalerEnabled });
    });
    const bindLedPxInput = (el, prop, minV, maxV) => {
      if (!el) return;
      const applyVal = () => {
        const raw = parseInt(el.value, 10);
        if (Number.isFinite(raw)) {
          const clamped = Math.max(minV, Math.min(maxV, raw));
          this._cmd({ action: 'SET_MAP_PROP', prop, value: clamped });
        }
      };
      el.addEventListener('input', applyVal);
      el.addEventListener('change', applyVal);
    };
    bindLedPxInput(d.ledWidthPx, 'ledWidthPx', 64, 7680);
    bindLedPxInput(d.ledHeightPx, 'ledHeightPx', 64, 4320);
    bindLedPxInput(d.ledOffsetXPx, 'ledOffsetXPx', 0, 7680);
    bindLedPxInput(d.ledOffsetYPx, 'ledOffsetYPx', 0, 4320);

    d.ledPresetBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = parseInt(btn.getAttribute('data-w'), 10) || 1024;
        const h = parseInt(btn.getAttribute('data-h'), 10) || 512;
        this._cmd({ action: 'SET_MAP_PROP', prop: 'ledWidthPx', value: w });
        this._cmd({ action: 'SET_MAP_PROP', prop: 'ledHeightPx', value: h });
        this._cmd({ action: 'SET_MAP_PROP', prop: 'ledScalerEnabled', value: true });
      });
    });

    d.btnLedAnchor?.addEventListener('click', () => {
      const map = st.fx.mapping || {};
      const next = map.ledAnchor === 'center' ? 'top-left' : 'center';
      this._cmd({ action: 'SET_MAP_PROP', prop: 'ledAnchor', value: next });
    });

    d.btnLedAspect?.addEventListener('click', () => {
      const map = st.fx.mapping || {};
      const next = map.ledKeepAspect === false;
      this._cmd({ action: 'SET_MAP_PROP', prop: 'ledKeepAspect', value: next });
    });

    // ---- Modal Móvil Remoto, Recursos del Mini-PC y Actualización por Internet ----
    const refreshNetworkAndStats = async () => {
      if (!this._isHttp) {
        if (d.remoteUrlsList) {
          d.remoteUrlsList.textContent = 'Ejecuta INICIAR-SERVIDOR-WIFI.bat o el servicio aether-vj en Linux para activar el mando móvil.';
        }
        return;
      }
      try {
        const res = await fetch('/api/network-info');
        if (!res.ok) return;
        const info = await res.json();
        if (!info || !info.ok) return;

        // 1. URLs para el móvil
        if (d.remoteUrlsList) {
          const lines = [];
          const urls = info.remoteUrls && info.remoteUrls.length ? info.remoteUrls : [];
          const friendly = info.friendlyUrls && info.friendlyUrls.length ? info.friendlyUrls : [];
          for (const u of urls) {
            if (!u.includes('localhost')) lines.push(`👉 ${u}`);
          }
          for (const f of friendly) {
            if (!lines.some((l) => l.includes(f))) lines.push(`⭐ ${f}/remote.html`);
          }
          d.remoteUrlsList.innerHTML = lines.length
            ? lines.map((l) => `<div>${l}</div>`).join('')
            : `<div>👉 http://${window.location.hostname}:${info.port || 8080}/remote.html</div>`;
        }
        if (d.remotePinsReadout) {
          d.remotePinsReadout.innerHTML = `🔑 PIN Técnico (Control Total): <strong>${info.adminPin || '1234'}</strong> &nbsp;|&nbsp; 🎧 PIN DJ Invitado (Logo/Texto/Vídeo): <strong>${info.djPin || 'dj'}</strong>`;
        }

        // 2. Telemetría del Mini-PC
        const sys = info.system;
        if (sys) {
          const tempStr = sys.cpuTempC !== null && sys.cpuTempC !== undefined ? ` · ${sys.cpuTempC}°C` : '';
          if (d.hudSysLoad) {
            d.hudSysLoad.textContent = `CPU ${sys.cpuPercent}% · RAM ${sys.ramPercent}%${tempStr}`;
            d.hudSysLoad.className = `telemetry-val ${sys.cpuPercent > 85 || (sys.cpuTempC && sys.cpuTempC > 82) ? 'warn' : 'ok'}`;
          }
          if (d.sysStatsBox) {
            const overloadState = sys.cpuPercent < 65
              ? '🟢 MINI-PC HOLGADO Y FLUIDO (Sin sobrecarga)'
              : sys.cpuPercent < 85
                ? '🟡 CARGA MEDIA NORMAL'
                : '🔴 CARGA ALTA — Baja Calidad GPU al 75% o 50%';
            d.sysStatsBox.innerHTML =
              `<div><strong>Estado General:</strong> ${overloadState}</div>` +
              `<div><strong>Procesador (${sys.cpuCores || 4} núcleos):</strong> ${sys.cpuPercent}% en uso (Carga 1m: ${sys.loadAvg1m})</div>` +
              `<div><strong>Memoria RAM:</strong> ${sys.ramUsedMb} MB / ${sys.ramTotalMb} MB (${sys.ramPercent}%)</div>` +
              `<div><strong>Temperatura CPU:</strong> ${sys.cpuTempC !== null ? sys.cpuTempC + ' °C' : 'Normal (sensor Linux en Mini-PC)'}</div>` +
              `<div><strong>Motor WebGL2:</strong> ${Math.round(this.state.fps)} FPS (${this.state.frameTimeMs.toFixed(1)} ms/frame · Escala GPU ${Math.round(this.state.resolutionScale * 100)}%)</div>`;
          }
          if (d.updateRepoUrlInput && sys.updateRepoUrl && !d.updateRepoUrlInput.value && document.activeElement !== d.updateRepoUrlInput) {
            d.updateRepoUrlInput.value = sys.updateRepoUrl;
          }
        }
      } catch (_) {}
    };

    const deskSudoPass = document.getElementById('desk-sudo-pass');
    const deskSharedNotes = document.getElementById('desk-shared-notes');
    const deskNotesStatus = document.getElementById('desk-notes-status');

    try {
      const savedSudo = localStorage.getItem('aether_sudo_pass');
      if (savedSudo && deskSudoPass) deskSudoPass.value = savedSudo;
    } catch (_) {}
    deskSudoPass?.addEventListener('input', () => {
      try { localStorage.setItem('aether_sudo_pass', deskSudoPass.value); } catch (_) {}
    });

    const loadDeskSharedNotes = async () => {
      if (!this._isHttp || !deskSharedNotes) return;
      try {
        const res = await fetch('/api/shared-notes');
        if (!res.ok) return;
        const data = await res.json();
        if (data && typeof data.notes === 'string' && data.notes.trim() && document.activeElement !== deskSharedNotes) {
          deskSharedNotes.value = data.notes;
        }
      } catch (_) {}
    };

    const pushDeskSharedNotes = async (showMsg) => {
      if (!this._isHttp || !deskSharedNotes) return;
      try {
        const res = await fetch('/api/shared-notes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ notes: deskSharedNotes.value })
        });
        if (res.ok && showMsg && deskNotesStatus) {
          deskNotesStatus.style.color = '#00e676';
          deskNotesStatus.textContent = '✅ Texto enviado: ya aparece en el recuadro de tu móvil (remote.html).';
          setTimeout(() => { deskNotesStatus.textContent = ''; }, 4000);
        }
      } catch (_) {}
    };

    document.getElementById('btn-desk-sync-notes')?.addEventListener('click', () => pushDeskSharedNotes(true));
    let deskNotesTimer = null;
    deskSharedNotes?.addEventListener('input', () => {
      if (deskNotesTimer) clearTimeout(deskNotesTimer);
      deskNotesTimer = setTimeout(() => pushDeskSharedNotes(false), 600);
    });

    document.getElementById('btn-desk-copy-notes')?.addEventListener('click', async () => {
      if (!deskSharedNotes) return;
      let copied = false;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(deskSharedNotes.value);
          copied = true;
        } catch (_) {}
      }
      if (!copied) {
        try {
          deskSharedNotes.focus();
          deskSharedNotes.select();
          copied = document.execCommand('copy');
        } catch (_) {}
      }
      if (deskNotesStatus) {
        deskNotesStatus.style.color = copied ? '#00e676' : '#ffab00';
        deskNotesStatus.textContent = copied ? '✅ Copiado al portapapeles.' : '⚠️ Selecciona el texto y pulsa Ctrl+C.';
        setTimeout(() => { deskNotesStatus.textContent = ''; }, 4000);
      }
    });

    document.getElementById('btn-desk-open-luces')?.addEventListener('click', () => {
      const host = window.location.hostname || 'localhost';
      window.open(`http://${host}:5175`, '_blank');
    });

    document.querySelectorAll('[data-desk-preset]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!this._isHttp) return;
        const preset = btn.getAttribute('data-desk-preset');
        if (preset === 'reboot' && !window.confirm('¿Seguro que quieres reiniciar el Mini-PC ahora?')) return;
        if (preset === 'usb-backup' && !window.confirm('💾 ¿Guardar un CLON COMPLETO EXACTO de este Mini-PC dentro de tu Pendrive USB (16 GB+)?\n\nNo formatea tu Pendrive (guarda todo en la carpeta AETHER_CLON_COMPLETO con RESTAURAR_AQUI.sh). Tarda unos 3-5 minutos.')) return;
        if (preset === 'clone-m2' && !window.confirm('⚠️ ¿Clonar este Mini-PC Maestro sobre el disco M.2 / USB secundario conectado?\n\nSe borrará el disco nuevo y quedará clonado en ~1-2 min listo para otro Mini-PC.')) return;
        if (deskSharedNotes) {
          deskSharedNotes.value = `⏳ Ejecutando: ${btn.textContent.trim()}...\nEspera unos segundos...`;
        }
        try {
          const reqBody = {
            pin: '1234',
            preset,
            sudoPass: deskSudoPass ? deskSudoPass.value : ''
          };
          if (preset === 'hotspot-on' || preset === 'install-wifi-aic8800') {
            const ssidVal = document.getElementById('desk-hotspot-ssid')?.value?.trim() || '';
            if (ssidVal) reqBody.ssid = ssidVal;
          }
          const res = await fetch('/api/system-terminal', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(reqBody)
          });
          const data = await res.json();
          if (deskSharedNotes) {
            deskSharedNotes.value = (data.ok ? '✅ COMPLETADO:\n' : `⚠️ AVISO/ERROR (código ${data.exitCode}):\n`) + (data.output || '');
          }
          if (deskNotesStatus) {
            deskNotesStatus.style.color = '#00e676';
            deskNotesStatus.textContent = '✅ Salida enviada automáticamente a tu móvil.';
          }
        } catch (err) {
          if (deskSharedNotes) {
            deskSharedNotes.value = '❌ Error al ejecutar: ' + err.message;
          }
        }
      });
    });

    d.btnOpenRemoteModal?.addEventListener('click', () => {
      d.remoteModalBackdrop?.classList.remove('hidden');
      refreshNetworkAndStats();
      loadDeskSharedNotes();
    });
    d.btnCloseRemoteModal?.addEventListener('click', () => {
      d.remoteModalBackdrop?.classList.add('hidden');
    });
    d.remoteModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === d.remoteModalBackdrop) d.remoteModalBackdrop.classList.add('hidden');
    });

    d.btnRunInternetUpdate?.addEventListener('click', async () => {
      if (!this._isHttp) return;
      const repoUrl = d.updateRepoUrlInput ? d.updateRepoUrlInput.value.trim() : '';
      if (d.updateStatusMsg) {
        d.updateStatusMsg.style.color = '#00e5ff';
        d.updateStatusMsg.textContent = '⏳ Descargando actualización por Internet y recompilando motor...';
      }
      try {
        const res = await fetch('/api/system-update', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ repoUrl })
        });
        const data = await res.json();
        if (data.ok) {
          if (d.updateStatusMsg) {
            d.updateStatusMsg.style.color = '#00e676';
            d.updateStatusMsg.textContent = '✅ ' + (data.message || 'Actualizado con éxito. Recargando en 5s...');
          }
          setTimeout(() => window.location.reload(), 5500);
        } else if (d.updateStatusMsg) {
          d.updateStatusMsg.style.color = '#ff5252';
          d.updateStatusMsg.textContent = '❌ ' + (data.error || 'No se pudo actualizar');
        }
      } catch (err) {
        if (d.updateStatusMsg) {
          d.updateStatusMsg.style.color = '#00e5ff';
          d.updateStatusMsg.textContent = '⏳ El servidor se está reiniciando tras actualizar... reconectando en 5s...';
        }
        setTimeout(async () => {
          try {
            const probe = await fetch('/api/network-info');
            if (probe.ok) {
              if (d.updateStatusMsg) {
                d.updateStatusMsg.style.color = '#00e676';
                d.updateStatusMsg.textContent = '✅ Servidor reconectado. Recargando...';
              }
              window.location.reload();
              return;
            }
          } catch (_) {}
          if (d.updateStatusMsg) {
            d.updateStatusMsg.style.color = '#ff5252';
            d.updateStatusMsg.textContent = '❌ Error de red al actualizar: ' + err.message;
          }
        }, 5000);
      }
    });

    if (this._isHttp) {
      refreshNetworkAndStats();
      setInterval(() => {
        refreshNetworkAndStats();
        if (d.remoteModalBackdrop && !d.remoteModalBackdrop.classList.contains('hidden')) {
          loadDeskSharedNotes();
        }
      }, 3500);
    }

    // ---- Máscaras ----
    d.maskSelectBtns.forEach((b) => {
      b.el.addEventListener('click', () => {
        this.maskSel = Math.max(0, Math.min(3, b.id));
        this._editorSig = '';
      });
    });
    d.btnMaskEnable?.addEventListener('click', () => {
      const mk = this._getMasks()[this.maskSel] || {};
      this._cmd({ action: 'SET_MASK', index: this.maskSel, prop: 'enabled', value: !mk.enabled });
    });
    const maskCmd = (prop) => (value) => ({ action: 'SET_MASK', index: this.maskSel, prop, value });
    this._bindCmdSlider(d.maskX, maskCmd('x'));
    this._bindCmdSlider(d.maskY, maskCmd('y'));
    this._bindCmdSlider(d.maskW, maskCmd('w'));
    this._bindCmdSlider(d.maskH, maskCmd('h'));
    this._bindCmdSlider(d.maskFeather, maskCmd('feather'), 0.01);

    // ---- Módulos Rectangulares a Medida (1-8) ----
    const getCustomSlices = () => {
      const m = st.fx && st.fx.mapping;
      if (m && Array.isArray(m.customSlices) && m.customSlices.length === 8) return m.customSlices;
      return defaultCustomSlices();
    };
    d.cslicePresetBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const presetId = btn.getAttribute('data-preset');
        if (presetId) this._cmd({ action: 'APPLY_CUSTOM_SLICE_PRESET', presetId });
      });
    });
    d.csliceSelectBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        this.csliceSel = Math.max(0, Math.min(7, b.id));
        this._csliceSelSig = '';
        this._cslicePreviewSig = '';
      });
    });
    d.btnCsliceEnable?.addEventListener('click', () => {
      const sl = getCustomSlices()[this.csliceSel] || {};
      const nextOn = !sl.enabled;
      this._cmd({ action: 'SET_CUSTOM_SLICE', index: this.csliceSel, prop: 'enabled', value: nextOn });
      if (nextOn) this._cmd({ action: 'SET_MAP_PROP', prop: 'sliceMode', value: 5 });
    });
    const csliceCmd = (prop) => (value) => ({ action: 'SET_CUSTOM_SLICE', index: this.csliceSel, prop, value });
    this._bindCmdSlider(d.csliceX, csliceCmd('x'));
    this._bindCmdSlider(d.csliceY, csliceCmd('y'));
    this._bindCmdSlider(d.csliceW, csliceCmd('w'));
    this._bindCmdSlider(d.csliceH, csliceCmd('h'));
    if (d.csliceCanvas) {
      const toNorm = (ev) => {
        const rect = d.csliceCanvas.getBoundingClientRect();
        return [
          Math.max(0, Math.min(1, (ev.clientX - rect.left) / Math.max(1, rect.width))),
          Math.max(0, Math.min(1, (ev.clientY - rect.top) / Math.max(1, rect.height)))
        ];
      };
      d.csliceCanvas.addEventListener('pointerdown', (ev) => {
        const [nx, ny] = toNorm(ev);
        const slices = getCustomSlices();
        let hit = -1;
        for (let i = 7; i >= 0; i--) {
          const s = slices[i];
          if (s && s.enabled && nx >= s.x && nx <= s.x + s.w && ny >= s.y && ny <= s.y + s.h) {
            hit = i;
            break;
          }
        }
        if (hit < 0) hit = this.csliceSel;
        this.csliceSel = hit;
        this._csliceSelSig = '';
        this._cslicePreviewSig = '';
        const cur = slices[hit] || { x: 0.1, y: 0.1, w: 0.2, h: 0.2 };
        this._csliceDrag = { idx: hit, ox: nx - cur.x, oy: ny - cur.y };
        d.csliceCanvas.setPointerCapture?.(ev.pointerId);
      });
      d.csliceCanvas.addEventListener('pointermove', (ev) => {
        if (!this._csliceDrag) return;
        const [nx, ny] = toNorm(ev);
        const cur = getCustomSlices()[this._csliceDrag.idx] || { w: 0.2, h: 0.2 };
        const x = Math.max(0, Math.min(1 - (cur.w || 0.04), nx - this._csliceDrag.ox));
        const y = Math.max(0, Math.min(1 - (cur.h || 0.04), ny - this._csliceDrag.oy));
        this._cmd({ action: 'SET_CUSTOM_SLICE', index: this._csliceDrag.idx, prop: 'x', value: x });
        this._cmd({ action: 'SET_CUSTOM_SLICE', index: this._csliceDrag.idx, prop: 'y', value: y });
        this._cmd({ action: 'SET_MAP_PROP', prop: 'sliceMode', value: 5 });
      });
      const stopDrag = () => { this._csliceDrag = null; };
      d.csliceCanvas.addEventListener('pointerup', stopDrag);
      d.csliceCanvas.addEventListener('pointercancel', stopDrag);
    }

    // ---- Edge blending ----
    const edgeCmd = (prop) => (value) => ({ action: 'SET_EDGE_PROP', prop, value });
    this._bindCmdSlider(d.edgeOverlap, edgeCmd('overlap'), 0.15);
    this._bindCmdSlider(d.edgeGamma, edgeCmd('gamma'), 2.2);
    this._bindCmdSlider(d.edgeCurve, edgeCmd('curve'), 2.0);

    // ---- Mutación Automática por Vuelta de Loops (🤖 AUTO individual y maestro) ----
    d.autoModBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-auto-mod');
        if (!key) return;
        const cur = key === 'palette'
          ? Boolean(st.autoRotatePalette)
          : Boolean(st.autoMods && st.autoMods[key]);
        this._cmd({ action: 'SET_AUTO_MOD', key, value: !cur });
      });
    });

    d.btnAllAutoToggle?.addEventListener('click', () => {
      const allOn = Boolean(this.autopilot && this.autopilot.areAllAutoModsActive && this.autopilot.areAllAutoModsActive());
      this._cmd({ action: 'SET_ALL_AUTO', value: !allOn });
    });

    d.autoEveryBtns?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const every = btn.getAttribute('data-every') || 'LAP';
        this._cmd({ action: 'SET_AUTO_CHANGE_EVERY', value: every });
      });
    });

    d.btnStepAutoNow?.addEventListener('click', () => {
      this._cmd({ action: 'STEP_AUTO_MODS_NOW' });
    });

    // ---- Modal Kiosco de Publicidad / Cartelería LED ----
    const renderZonePlaylist = (box, sg, zoneNum) => {
      if (!box) return;
      const lib = (this._mediaLibItems || []).slice().reverse();
      const sgState = sg || {};
      const byUrl = new Map(lib.map((it) => [it.url, it]));
      const ordered = [];
      const seen = new Set();
      (sgState.playlist || []).forEach((p) => {
        if (p && p.url && byUrl.has(p.url) && !seen.has(p.url)) {
          seen.add(p.url);
          ordered.push({ item: byUrl.get(p.url), selected: true });
        }
      });
      const defaultSelected = zoneNum === 2 ? Boolean(sgState.useAllMedia) : (sgState.useAllMedia !== false);
      lib.forEach((it) => {
        if (it && it.url && !seen.has(it.url)) {
          seen.add(it.url);
          ordered.push({ item: it, selected: defaultSelected });
        }
      });
      if (!ordered.length) {
        box.innerHTML = '<div class="v2-media-empty">Aún no hay fotos ni vídeos subidos. Pulsa 📤 arriba.</div>';
        return;
      }
      const commitOrder = (nextOrdered, makeCustom) => {
        const list = nextOrdered.filter((r) => r.selected).map((r) => ({
          url: r.item.url,
          kind: r.item.kind || this._mediaKindOf(r.item),
          name: r.item.name || r.item.file || ''
        }));
        this._cmd({
          action: 'SET_SIGNAGE_PROP',
          zone: zoneNum,
          prop: 'playlist',
          value: list,
          useAllMedia: makeCustom ? false : defaultSelected
        });
        renderDeskSignagePlaylists();
      };
      box.innerHTML = '';
      const icons = { video: '🎬', gif: '🌀', image: '🖼' };
      ordered.forEach((row, idx) => {
        const it = row.item;
        const el = document.createElement('div');
        el.className = 'v2-media-item';
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = Boolean(row.selected);
        chk.style.cssText = `width:16px;height:16px;accent-color:${zoneNum === 2 ? '#e879f9' : '#00e676'};cursor:pointer`;
        chk.addEventListener('change', () => {
          ordered[idx].selected = chk.checked;
          commitOrder(ordered, true);
        });
        const nameEl = document.createElement('span');
        nameEl.className = 'v2-media-name';
        nameEl.textContent = `${icons[it.kind] || '🎬'} ${it.name || it.file}`;
        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.textContent = '▶';
        playBtn.title = zoneNum === 2 ? 'Reproducir en Zona 2' : 'Reproducir ahora';
        playBtn.addEventListener('click', () => {
          if (zoneNum === 2) {
            if (!st.signage?.enabled) this._cmd({ action: 'SET_SIGNAGE_ENABLED', zone: 1, value: true });
            if (!ordered[idx].selected && st.signage2?.useAllMedia !== true) {
              ordered[idx].selected = true;
              commitOrder(ordered, true);
            }
            if (!st.signage2?.enabled) this._cmd({ action: 'SET_SIGNAGE_ENABLED', zone: 2, value: true });
            this._cmd({ action: 'SIGNAGE_GOTO', zone: 2, url: it.url });
          } else {
            if (!st.signage?.enabled) this._cmd({ action: 'SET_SIGNAGE_ENABLED', zone: 1, value: true });
            this._cmd({ action: 'SIGNAGE_GOTO', zone: 1, url: it.url });
          }
        });
        const upBtn = document.createElement('button');
        upBtn.type = 'button';
        upBtn.textContent = '▲';
        upBtn.disabled = idx === 0;
        upBtn.addEventListener('click', () => {
          if (idx <= 0) return;
          const cp = ordered.slice();
          [cp[idx - 1], cp[idx]] = [cp[idx], cp[idx - 1]];
          commitOrder(cp, true);
        });
        const dnBtn = document.createElement('button');
        dnBtn.type = 'button';
        dnBtn.textContent = '▼';
        dnBtn.disabled = idx === ordered.length - 1;
        dnBtn.addEventListener('click', () => {
          if (idx >= ordered.length - 1) return;
          const cp = ordered.slice();
          [cp[idx + 1], cp[idx]] = [cp[idx], cp[idx + 1]];
          commitOrder(cp, true);
        });
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'v2-del';
        delBtn.textContent = '🗑';
        delBtn.addEventListener('click', async () => {
          await this._deleteMediaItem(it);
          renderDeskSignagePlaylists();
        });
        el.append(chk, nameEl, playBtn, upBtn, dnBtn, delBtn);
        box.appendChild(el);
      });
    };
    const renderDeskSignagePlaylists = () => {
      renderZonePlaylist(d.deskSignagePlaylist, st.signage, 1);
      renderZonePlaylist(d.deskSignage2Playlist, st.signage2, 2);
    };
    this._renderDeskSignagePlaylist = renderDeskSignagePlaylists;

    d.btnOpenSignageModal?.addEventListener('click', async () => {
      d.signageModalBackdrop?.classList.remove('hidden');
      await this._refreshMediaLibrary();
      renderDeskSignagePlaylists();
    });
    d.btnCloseSignageModal?.addEventListener('click', () => {
      d.signageModalBackdrop?.classList.add('hidden');
    });
    d.signageModalBackdrop?.addEventListener('click', (e) => {
      if (e.target === d.signageModalBackdrop) d.signageModalBackdrop.classList.add('hidden');
    });
    d.deskBtnSignageToggle?.addEventListener('click', () => {
      this._cmd({ action: 'SET_SIGNAGE_ENABLED', value: !st.signage?.enabled });
    });
    d.deskBtnSignagePrev?.addEventListener('click', () => this._cmd({ action: 'SIGNAGE_PREV', immediate: true }));
    d.deskBtnSignageNext?.addEventListener('click', () => this._cmd({ action: 'SIGNAGE_NEXT', immediate: true }));
    d.deskBtnSignagePause?.addEventListener('click', () => {
      this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'paused', value: !st.signage?.paused });
    });
    d.deskBtnSignageUpload?.addEventListener('click', () => d.deskSignageFiles?.click());
    d.deskSignageFiles?.addEventListener('change', async (e) => {
      const files = Array.from(e.target.files || []).filter(Boolean);
      e.target.value = '';
      if (!files.length) return;
      if (!this._isHttp) {
        if (files[0]) this._cmd({ action: 'LOAD_MEDIA_BLOB', file: files[0] });
        return;
      }
      const wantCleanLogo = Boolean(d.deskSignageCleanLogo && d.deskSignageCleanLogo.checked);
      if (d.deskSignageMsg) d.deskSignageMsg.textContent = `⏳ Subiendo ${files.length} archivo(s)...`;
      let okCount = 0;
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        try {
          const cleanQ = wantCleanLogo ? '&cleanLogo=1' : '';
          const res = await fetch('/api/media-upload?name=' + encodeURIComponent(f.name) + cleanQ, {
            method: 'POST',
            headers: { 'Content-Type': f.type || 'application/octet-stream' },
            body: f
          });
          if (res.ok) okCount++;
        } catch (_) {}
      }
      await this._refreshMediaLibrary();
      renderDeskSignagePlaylists();
      if (!st.signage?.enabled && okCount > 0) {
        this._cmd({ action: 'SET_SIGNAGE_ENABLED', value: true });
      }
      this._cmd({ action: 'SIGNAGE_REFRESH_LIBRARY' });
      if (d.deskSignageMsg) {
        d.deskSignageMsg.textContent = okCount ? `✅ ${okCount} archivo(s) subidos al carrusel.` : '❌ No se pudieron subir los archivos.';
      }
    });
    d.deskSignageSecBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'slideSeconds', value: b.id });
      });
    });
    const applyDeskSlideSec = () => {
      const v = parseInt(d.deskSignageSecInput?.value, 10);
      if (Number.isFinite(v)) this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'slideSeconds', value: v });
    };
    d.deskSignageSecInput?.addEventListener('input', applyDeskSlideSec);
    d.deskSignageSecInput?.addEventListener('change', applyDeskSlideSec);
    d.deskSignageTransBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'transition', value: b.id });
      });
    });
    d.deskSignageFadeBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'fadeSeconds', value: b.id });
      });
    });
    d.deskSignageBannerPresets?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const on = btn.getAttribute('data-bon') === '1';
        const w = parseInt(btn.getAttribute('data-bw'), 10) || 1024;
        const h = parseInt(btn.getAttribute('data-bh'), 10) || 512;
        this._cmd({
          action: 'SET_SIGNAGE_BANNER_PRESET',
          ledScalerEnabled: on,
          ledWidthPx: w,
          ledHeightPx: h,
          ledAnchor: st.fx?.mapping?.ledAnchor || 'top-left',
          ledKeepAspect: st.signage?.fit !== 2
        });
      });
    });
    bindLedPxInput(d.deskSignageLedW, 'ledWidthPx', 64, 7680);
    bindLedPxInput(d.deskSignageLedH, 'ledHeightPx', 64, 4320);
    bindLedPxInput(d.deskSignageLedOx, 'ledOffsetXPx', 0, 7680);
    bindLedPxInput(d.deskSignageLedOy, 'ledOffsetYPx', 0, 4320);
    [d.deskSignageLedW, d.deskSignageLedH, d.deskSignageLedOx, d.deskSignageLedOy].forEach((inp) => {
      inp?.addEventListener('change', () => this._cmd({ action: 'SET_MAP_PROP', prop: 'ledScalerEnabled', value: true }));
    });
    d.deskSignageFitBtns?.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'fit', value: b.id }));
    });
    this._bindCmdSlider(d.deskSignageBright, (val) => ({ action: 'SET_OUTPUT_PROP', prop: 'brightness', value: val }), 1.0);
    d.deskSignageScopeBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        const all = b.id === 1;
        if (!all && (!st.signage?.playlist || !st.signage.playlist.length)) {
          const list = (this._mediaLibItems || []).slice().reverse().map((it) => ({
            url: it.url,
            kind: it.kind || this._mediaKindOf(it),
            name: it.name || it.file || ''
          }));
          this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'playlist', value: list, useAllMedia: false });
        } else {
          this._cmd({ action: 'SET_SIGNAGE_PROP', prop: 'useAllMedia', value: all });
        }
        renderDeskSignagePlaylists();
      });
    });
    d.deskBtnSignageRefresh?.addEventListener('click', async () => {
      await this._refreshMediaLibrary();
      renderDeskSignagePlaylists();
    });

    // ---- Zona 2 Independiente (Modal Desktop) ----
    d.deskBtnSignage2Toggle?.addEventListener('click', () => {
      const next = !st.signage2?.enabled;
      if (next && !st.signage?.enabled) {
        this._cmd({ action: 'SET_SIGNAGE_ENABLED', zone: 1, value: true });
      }
      this._cmd({ action: 'SET_SIGNAGE_ENABLED', zone: 2, value: next });
    });
    d.deskBtnSignage2Prev?.addEventListener('click', () => this._cmd({ action: 'SIGNAGE_PREV', zone: 2, immediate: true }));
    d.deskBtnSignage2Next?.addEventListener('click', () => this._cmd({ action: 'SIGNAGE_NEXT', zone: 2, immediate: true }));
    d.deskBtnSignage2Pause?.addEventListener('click', () => {
      this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'paused', value: !st.signage2?.paused });
    });
    const placeZone2Relative = (side) => {
      const mp = st.fx?.mapping || {};
      const z1W = Math.max(64, Number(mp.ledWidthPx) || 1024);
      const z1H = Math.max(64, Number(mp.ledHeightPx) || 512);
      const z1X = Math.max(0, Number(mp.ledOffsetXPx) || 0);
      const z1Y = Math.max(0, Number(mp.ledOffsetYPx) || 0);
      if (!mp.ledScalerEnabled) {
        this._cmd({ action: 'SET_MAP_PROP', prop: 'ledScalerEnabled', value: true });
      }
      const rect = side === 'below' ? { x: z1X, y: z1Y + z1H } : { x: z1X + z1W, y: z1Y };
      this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'rect', value: rect });
    };
    d.deskBtnSignage2Right?.addEventListener('click', () => placeZone2Relative('right'));
    d.deskBtnSignage2Below?.addEventListener('click', () => placeZone2Relative('below'));
    d.deskSignage2Presets?.forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = parseInt(btn.getAttribute('data-z2w'), 10) || 1024;
        const h = parseInt(btn.getAttribute('data-z2h'), 10) || 512;
        this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'rect', value: { width: w, height: h } });
      });
    });
    const bindZ2Num = (el, prop, minV, maxV) => {
      if (!el) return;
      const apply = () => {
        const v = parseInt(el.value, 10);
        if (Number.isFinite(v)) {
          this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop, value: Math.max(minV, Math.min(maxV, v)) });
        }
      };
      el.addEventListener('input', apply);
      el.addEventListener('change', apply);
    };
    bindZ2Num(d.deskSignage2W, 'width', 64, 7680);
    bindZ2Num(d.deskSignage2H, 'height', 64, 4320);
    bindZ2Num(d.deskSignage2X, 'x', 0, 7680);
    bindZ2Num(d.deskSignage2Y, 'y', 0, 4320);
    d.deskSignage2FitBtns?.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'fit', value: b.id }));
    });
    d.deskSignage2SecBtns?.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'slideSeconds', value: b.id }));
    });
    const applyDeskZ2SlideSec = () => {
      const v = parseInt(d.deskSignage2SecInput?.value, 10);
      if (Number.isFinite(v)) this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'slideSeconds', value: v });
    };
    d.deskSignage2SecInput?.addEventListener('input', applyDeskZ2SlideSec);
    d.deskSignage2SecInput?.addEventListener('change', applyDeskZ2SlideSec);
    d.deskSignage2TransBtns?.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'transition', value: b.id }));
    });
    d.deskSignage2FadeBtns?.forEach((b) => {
      b.el.addEventListener('click', () => this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'fadeSeconds', value: b.id }));
    });
    d.deskSignage2ScopeBtns?.forEach((b) => {
      b.el.addEventListener('click', () => {
        this._cmd({ action: 'SET_SIGNAGE_PROP', zone: 2, prop: 'useAllMedia', value: b.id === 1 });
        renderDeskSignagePlaylists();
      });
    });
    d.deskBtnSignage2Refresh?.addEventListener('click', async () => {
      await this._refreshMediaLibrary();
      renderDeskSignagePlaylists();
    });
  }

  _sendText() {
    const d = this.v2d;
    if (!d || !d.textInput) return;
    // Máximo 140 caracteres y 2 líneas
    const value = d.textInput.value.replace(/\r/g, '').split('\n').slice(0, 2).join('\n').slice(0, 140);
    if (value !== d.textInput.value) d.textInput.value = value;
    if (this._updateTextCharCount) this._updateTextCharCount();
    this._lastTextContent = value;
    this._cmd({ action: 'SET_TEXT_PROP', prop: 'content', value });
    this._cmd({ action: 'SET_TEXT_PROP', prop: 'enabled', value: value.trim().length > 0 });
  }

  // ===========================================================================
  // v2 · Vídeo / GIF: subida al servidor, biblioteca y reserva local (blob)
  // ===========================================================================

  _mediaKindOf(file) {
    const t = String(file.type || '').toLowerCase();
    const n = String(file.name || '').toLowerCase();
    if (t === 'image/gif' || n.endsWith('.gif')) return 'gif';
    if (t.startsWith('image/') || /\.(png|jpe?g|webp)$/.test(n)) return 'image';
    return 'video';
  }

  async _loadMediaFile(file) {
    if (!file) return;
    const kind = this._mediaKindOf(file);
    const maxUpload = 300 * 1024 * 1024;
    if (this._isHttp && file.size <= maxUpload) {
      this._mediaBusy = `⏳ SUBIENDO ${file.name} (${(file.size / 1048576).toFixed(1)} MB)...`;
      try {
        const res = await fetch('/api/media-upload?name=' + encodeURIComponent(file.name), {
          method: 'POST',
          headers: { 'Content-Type': file.type || 'application/octet-stream' },
          body: file
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data && data.ok && data.url) {
          this._mediaBusy = '';
          this._cmd({ action: 'LOAD_MEDIA', url: data.url, kind: data.kind || kind, name: data.name || file.name });
          this._refreshMediaLibrary();
          return;
        }
      } catch (_) {
        // Sin servidor o error de red: se usa el archivo local directamente
      }
      this._mediaBusy = '';
    }
    this._cmd({ action: 'LOAD_MEDIA_BLOB', file });
  }

  async _refreshMediaLibrary() {
    if (!this._isHttp) return;
    try {
      const res = await fetch('/api/media-list', { cache: 'no-store' });
      const data = await res.json();
      this._mediaLibItems = (data && data.ok && Array.isArray(data.items)) ? data.items : [];
      this._mediaLibError = false;
    } catch (_) {
      this._mediaLibItems = [];
      this._mediaLibError = true;
    }
    this._renderMediaLibrary();
  }

  _renderMediaLibrary() {
    const list = this.v2d && this.v2d.mediaLibList;
    if (!list) return;
    const items = this._mediaLibItems;
    if (!items.length) {
      list.innerHTML = this._mediaLibError
        ? '<div class="v2-media-empty">No se pudo leer la biblioteca del servidor.</div>'
        : '<div class="v2-media-empty">Aún no hay vídeos subidos. Pulsa 📂 ABRIR para añadir uno.</div>';
    } else {
      const icons = { video: '🎬', gif: '🌀', image: '🖼' };
      list.innerHTML = items.map((it, i) => {
        const name = this._escapeHtml(it.name || it.file || 'archivo');
        const size = typeof it.size === 'number' ? `${(it.size / 1048576).toFixed(1)} MB` : '';
        return `<div class="v2-media-item" data-url="${this._escapeHtml(it.url || '')}">`
          + `<span>${icons[it.kind] || '🎬'}</span>`
          + `<span class="v2-media-name" title="${name}">${name}</span>`
          + `<span class="v2-media-size">${size}</span>`
          + `<button type="button" data-act="play" data-idx="${i}" title="Poner en pantalla">▶</button>`
          + `<button type="button" class="v2-del" data-act="del" data-idx="${i}" title="Borrar del servidor">🗑</button>`
          + '</div>';
      }).join('');
    }
    this._libActiveUrl = null;
  }

  async _deleteMediaItem(item) {
    if (!item || !item.file) return;
    if (!window.confirm(`¿Borrar "${item.name || item.file}" del servidor?`)) return;
    try {
      await fetch('/api/media-delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ file: item.file })
      });
    } catch (_) {}
    this._refreshMediaLibrary();
  }

  // ===========================================================================
  // v2 · Editor de corner-pin (4 esquinas arrastrables + máscaras dibujadas)
  // Coordenadas: x → derecha, y → abajo; el editor muestra el rango -0.25 .. 1.25
  // ===========================================================================

  _editorPoint(e) {
    const cv = this.v2d.cornerCanvas;
    const r = cv.getBoundingClientRect();
    const px = e.clientX - r.left;
    const py = e.clientY - r.top;
    return {
      px, py, w: r.width || 1, h: r.height || 1,
      nx: -0.25 + (px / (r.width || 1)) * 1.5,
      ny: -0.25 + (py / (r.height || 1)) * 1.5
    };
  }

  _clampCorner(v) {
    return Math.round(Math.max(-0.25, Math.min(1.25, v)) * 10000) / 10000;
  }

  _setCorner(index, x, y) {
    const map = this.state.fx.mapping || {};
    if (!map.cornerPin) this._cmd({ action: 'SET_MAP_PROP', prop: 'cornerPin', value: true });
    this._cmd({
      action: 'SET_CORNER',
      proj: this.cornerProj,
      index,
      x: this._clampCorner(x),
      y: this._clampCorner(y)
    });
    this._editorSig = '';
  }

  _bindCornerEditor() {
    const d = this.v2d;
    const cv = d.cornerCanvas;
    const editor = d.cornerEditor;
    if (!cv || !editor) return;

    cv.addEventListener('pointerdown', (e) => {
      const p = this._editorPoint(e);
      const corners = this._getCorners(this.cornerProj);
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i < 4; i++) {
        const cx = ((corners[i][0] + 0.25) / 1.5) * p.w;
        const cy = ((corners[i][1] + 0.25) / 1.5) * p.h;
        const dist = Math.hypot(cx - p.px, cy - p.py);
        if (dist < bestD) {
          bestD = dist;
          best = i;
        }
      }
      this.cornerSel = best;
      if (bestD <= 18) {
        this._cornerDrag = {
          pointerId: e.pointerId,
          dx: corners[best][0] - p.nx,
          dy: corners[best][1] - p.ny
        };
        try { cv.setPointerCapture(e.pointerId); } catch (_) {}
        cv.classList.add('dragging');
      }
      try { editor.focus({ preventScroll: true }); } catch (_) { editor.focus(); }
      this._editorSig = '';
      e.preventDefault();
    });

    cv.addEventListener('pointermove', (e) => {
      const drag = this._cornerDrag;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const p = this._editorPoint(e);
      this._setCorner(this.cornerSel, p.nx + drag.dx, p.ny + drag.dy);
    });

    const endDrag = () => {
      this._cornerDrag = null;
      cv.classList.remove('dragging');
    };
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);
    cv.addEventListener('lostpointercapture', endDrag);

    editor.addEventListener('keydown', (e) => {
      const k = e.key;
      let handled = false;
      if (k >= '1' && k <= '4') {
        this.cornerSel = parseInt(k, 10) - 1;
        handled = true;
      } else if (k === 'ArrowLeft' || k === 'ArrowRight' || k === 'ArrowUp' || k === 'ArrowDown') {
        const step = e.shiftKey ? 0.02 : 0.002;
        const c = this._getCorners(this.cornerProj)[this.cornerSel];
        let x = c[0];
        let y = c[1];
        if (k === 'ArrowLeft') x -= step;
        else if (k === 'ArrowRight') x += step;
        else if (k === 'ArrowUp') y -= step;
        else y += step;
        this._setCorner(this.cornerSel, x, y);
        handled = true;
      }
      if (handled) {
        e.preventDefault();
        e.stopPropagation();
        this._editorSig = '';
      }
    });
    editor.addEventListener('focus', () => { this._editorSig = ''; });
    editor.addEventListener('blur', () => { this._editorSig = ''; });
  }

  _drawCornerEditor(map, edge, masks) {
    const d = this.v2d;
    const cv = d.cornerCanvas;
    const cw = cv.clientWidth;
    const ch = cv.clientHeight;
    if (!cw || !ch) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(cw * dpr);
    const H = Math.round(ch * dpr);
    if (cv.width !== W) cv.width = W;
    if (cv.height !== H) cv.height = H;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const tx = (x) => ((x + 0.25) / 1.5) * W;
    const ty = (y) => ((y + 0.25) / 1.5) * H;
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const on = Boolean(map.cornerPin);
    const proj = this.cornerProj;
    const edgeMode = this._num(edge.mode, 0);

    ctx.setLineDash([]);
    ctx.fillStyle = '#07080b';
    ctx.fillRect(0, 0, W, H);

    // Rejilla de fondo cada 0.25
    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let g = -0.25; g <= 1.2501; g += 0.25) {
      ctx.moveTo(tx(g), 0); ctx.lineTo(tx(g), H);
      ctx.moveTo(0, ty(g)); ctx.lineTo(W, ty(g));
    }
    ctx.stroke();

    // Pantalla nominal (0..1)
    const sx0 = tx(0), sy0 = ty(0), sw = tx(1) - tx(0), sh = ty(1) - ty(0);
    ctx.setLineDash([4 * dpr, 3 * dpr]);
    ctx.strokeStyle = '#343b4f';
    ctx.strokeRect(sx0, sy0, sw, sh);
    ctx.setLineDash([]);

    // Zonas de solape del edge blending
    if (edgeMode !== 0) {
      const ov = Math.max(0.02, Math.min(0.45, this._num(edge.overlap, 0.15)));
      let a = 0;
      let b = 0;
      if (edgeMode === 1) { a = 0.5 - ov / 2; b = 0.5 + ov / 2; }
      else if (edgeMode === 2) { a = 1 - ov; b = 1; }
      else { a = 0; b = ov; }
      const grad = ctx.createLinearGradient(tx(a), 0, tx(b), 0);
      grad.addColorStop(0, 'rgba(255,157,0,0.04)');
      grad.addColorStop(0.5, 'rgba(255,157,0,0.22)');
      grad.addColorStop(1, 'rgba(255,157,0,0.04)');
      ctx.fillStyle = grad;
      ctx.fillRect(tx(a), sy0, tx(b) - tx(a), sh);
    }

    const drawQuad = (c, fill, stroke, dashed, gridLines) => {
      ctx.beginPath();
      ctx.moveTo(tx(c[0][0]), ty(c[0][1]));
      for (let i = 1; i < 4; i++) ctx.lineTo(tx(c[i][0]), ty(c[i][1]));
      ctx.closePath();
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.setLineDash(dashed ? [5 * dpr, 4 * dpr] : []);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.4 * dpr;
      ctx.stroke();
      ctx.setLineDash([]);
      if (gridLines) {
        ctx.strokeStyle = gridLines;
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 1; i < 4; i++) {
          const t = i / 4;
          const p0 = lerp(c[0], c[1], t), p1 = lerp(c[3], c[2], t);
          const q0 = lerp(c[0], c[3], t), q1 = lerp(c[1], c[2], t);
          ctx.moveTo(tx(p0[0]), ty(p0[1])); ctx.lineTo(tx(p1[0]), ty(p1[1]));
          ctx.moveTo(tx(q0[0]), ty(q0[1])); ctx.lineTo(tx(q1[0]), ty(q1[1]));
        }
        ctx.stroke();
      }
    };

    // Cuadrilátero del otro proyector (referencia)
    if (edgeMode !== 0) {
      drawQuad(this._getCorners(proj === 1 ? 0 : 1), null, 'rgba(255,0,127,0.45)', true, null);
    }

    // Cuadrilátero activo
    const corners = this._getCorners(proj);
    drawQuad(
      corners,
      on ? 'rgba(0,240,255,0.08)' : 'rgba(148,156,176,0.05)',
      on ? '#00f0ff' : '#596174',
      false,
      on ? 'rgba(0,240,255,0.22)' : 'rgba(148,156,176,0.14)'
    );

    // Máscaras (coordenadas de pantalla)
    ctx.font = `700 ${8 * dpr}px monospace`;
    for (let i = 0; i < 4; i++) {
      const mk = masks[i];
      if (!mk) continue;
      const x = tx(this._num(mk.x, 0)), y = ty(this._num(mk.y, 0));
      const w = (this._num(mk.w, 0) / 1.5) * W, h = (this._num(mk.h, 0) / 1.5) * H;
      const sel = i === this.maskSel;
      if (!mk.enabled && !sel) continue;
      if (mk.enabled) {
        ctx.fillStyle = 'rgba(0,0,0,0.88)';
        ctx.fillRect(x, y, w, h);
      }
      ctx.setLineDash(mk.enabled ? [] : [3 * dpr, 3 * dpr]);
      ctx.strokeStyle = sel ? '#ff007f' : 'rgba(255,0,127,0.5)';
      ctx.lineWidth = (sel ? 1.6 : 1) * dpr;
      ctx.strokeRect(x, y, w, h);
      ctx.setLineDash([]);
      ctx.fillStyle = sel ? '#ff4d88' : 'rgba(255,77,136,0.7)';
      ctx.fillText(`M${i + 1}`, x + 3 * dpr, y + 10 * dpr);
    }

    // Tiradores de las esquinas
    ctx.font = `800 ${9 * dpr}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 4; i++) {
      const x = tx(corners[i][0]);
      const y = ty(corners[i][1]);
      const sel = i === this.cornerSel;
      const r = (sel ? 7.5 : 6) * dpr;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = sel ? '#ff9d00' : (on ? '#00f0ff' : '#949cb0');
      ctx.fill();
      ctx.lineWidth = 1.5 * dpr;
      ctx.strokeStyle = '#000';
      ctx.stroke();
      ctx.fillStyle = '#000';
      ctx.fillText(String(i + 1), x, y + 0.5 * dpr);
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // Avisos
    ctx.font = `700 ${8 * dpr}px monospace`;
    ctx.fillStyle = 'rgba(148,156,176,0.85)';
    if (!on) {
      ctx.fillText('CORNER-PIN APAGADO · ARRASTRA UNA ESQUINA PARA ACTIVARLO', 5 * dpr, H - 5 * dpr);
    } else if (document.activeElement === d.cornerEditor) {
      ctx.fillText('FLECHAS: MOVER · MAYÚS: RÁPIDO · 1-4: ESQUINA', 5 * dpr, H - 5 * dpr);
    }
    if (edgeMode !== 0) {
      ctx.fillStyle = proj === 1 ? '#ff4d88' : '#00f0ff';
      ctx.fillText(proj === 1 ? 'PROYECTOR 2 (DER.)' : 'PROYECTOR 1 (IZQ.)', 5 * dpr, 11 * dpr);
    }
  }

  // ===========================================================================
  // v2 · Reflejo del estado en la UI (se llama cada frame: solo toca el DOM si cambia algo)
  // ===========================================================================

  _updateV2UI() {
    const st = this.state;
    const d = this.v2d;
    if (!d) return;
    const v = this.v2;
    const n = (x, def) => this._num(x, def);
    const pct = (x) => `${Math.round(x * 100)}%`;
    if (!this._emptyObj) this._emptyObj = {};
    const EMPTY = this._emptyObj;

    // ---- Texto ----
    const t = st.text || EMPTY;
    const content = typeof t.content === 'string' ? t.content : '';
    if (d.textInput && content !== this._lastTextContent && document.activeElement !== d.textInput) {
      this._lastTextContent = content;
      d.textInput.value = content;
      if (this._updateTextCharCount) this._updateTextCharCount();
    }
    this._syncToggle(d.btnTextToggle, 'textEnabled', Boolean(t.enabled), '🟢 EN PANTALLA', '👁 MOSTRAR');
    this._syncGroup('textFont', v.textFontBtns, n(t.font, 0));
    this._syncGroup('textFx', v.textFxBtns, n(t.fxMode, 1));
    this._syncGroup('textReveal', v.textRevealBtns, n(t.reveal, 0));
    this._syncGroup('textPos', v.textPosBtns, n(t.pos, 0));
    this._syncGroup('textColor', v.textColorBtns, n(t.colorMode, 0));
    const tScale = n(t.scale, 0.5), tOpacity = n(t.opacity, 1.0), tBackdrop = n(t.backdrop, 0.4), tScroll = n(t.scrollSpeed, 0.5);
    this._syncSlider(d.textScale, d.textScaleVal, tScale, pct(tScale));
    this._syncSlider(d.textOpacity, d.textOpacityVal, tOpacity, pct(tOpacity));
    this._syncSlider(d.textBackdrop, d.textBackdropVal, tBackdrop, pct(tBackdrop));
    this._syncSlider(d.textScroll, d.textScrollVal, tScroll, pct(tScroll));

    // ---- Vídeo · GIF · Cámara ----
    const m = st.media || EMPTY;
    const source = m.source || 'none';
    const mEnabled = Boolean(m.enabled);
    this._syncToggle(d.btnMediaToggle, 'mediaEnabled', mEnabled, '🟢 EN PANTALLA', 'OCULTO', 'active');
    this._syncToggle(d.btnMediaCamera, 'mediaCam', source === 'camera', '🟢 CÁMARA', '📷 CÁMARA');
    this._syncToggle(d.btnMediaMirror, 'mediaMirror', Boolean(m.mirror), '↔ ESPEJO: SÍ', '↔ ESPEJO', 'active');
    this._syncGroup('mediaBlend', v.mediaBlendBtns, n(m.blend, 0));
    this._syncGroup('mediaFx', v.mediaFxBtns, n(m.fx, 0));
    this._syncGroup('mediaFit', d.mediaFitBtns, n(m.fit, 0));
    const mOpacity = n(m.opacity, 1.0), mBeat = n(m.beatZoom, 0.0), mSpeed = n(m.speed, 1.0);
    this._syncSlider(d.mediaOpacity, d.mediaOpacityVal, mOpacity, pct(mOpacity));
    this._syncSlider(d.mediaBeatZoom, d.mediaBeatZoomVal, mBeat, pct(mBeat));
    this._syncSlider(d.mediaSpeed, d.mediaSpeedVal, mSpeed, `${mSpeed.toFixed(2)}x`);

    // Lista de cámaras
    const cams = Array.isArray(st.cameras) ? st.cameras : [];
    let camSig = String(cams.length);
    for (let i = 0; i < cams.length; i++) camSig += '|' + (cams[i] && cams[i].deviceId) + ':' + (cams[i] && cams[i].label);
    const sel = d.mediaCameraSelect;
    if (sel && camSig !== this._camSig) {
      this._camSig = camSig;
      const keep = sel.value;
      sel.innerHTML = '';
      const def = document.createElement('option');
      def.value = '';
      def.textContent = cams.length ? 'CÁMARA POR DEFECTO' : 'CÁMARA POR DEFECTO (PULSA 🔄 PARA BUSCAR)';
      sel.appendChild(def);
      cams.forEach((c, i) => {
        if (!c) return;
        const opt = document.createElement('option');
        opt.value = c.deviceId || '';
        opt.textContent = c.label || `Cámara ${i + 1}`;
        sel.appendChild(opt);
      });
      sel.value = m.cameraId || keep || '';
      if (sel.value !== (m.cameraId || keep || '')) sel.value = '';
      this._camIdShown = m.cameraId || '';
    }
    if (sel && (m.cameraId || '') !== this._camIdShown && document.activeElement !== sel) {
      this._camIdShown = m.cameraId || '';
      sel.value = this._camIdShown;
      if (sel.value !== this._camIdShown) sel.value = '';
    }

    // Línea de estado del medio
    const statusSig = `${this._mediaBusy}|${source}|${m.name || ''}|${m.kind || ''}|${m.cameraId || ''}|${mEnabled}|${camSig}`;
    if (d.mediaStatus && statusSig !== this._mediaStatusSig) {
      this._mediaStatusSig = statusSig;
      let text = 'SIN VÍDEO NI CÁMARA';
      let cls = '';
      if (this._mediaBusy) {
        text = this._mediaBusy;
        cls = 'busy';
      } else if (source === 'camera') {
        const cam = cams.find((c) => c && c.deviceId === m.cameraId);
        text = `📷 CÁMARA EN DIRECTO: ${cam && cam.label ? cam.label : 'POR DEFECTO'}`;
        cls = mEnabled ? 'live' : '';
      } else if (source === 'file') {
        const icon = m.kind === 'gif' ? '🌀' : (m.kind === 'image' ? '🖼' : '🎬');
        text = `${icon} ${m.name || 'ARCHIVO'}`;
        cls = mEnabled ? 'live' : '';
      }
      if (source !== 'none' && !mEnabled && !this._mediaBusy) text += ' · OCULTO';
      d.mediaStatus.textContent = text;
      d.mediaStatus.title = text;
      d.mediaStatus.classList.toggle('live', cls === 'live');
      d.mediaStatus.classList.toggle('busy', cls === 'busy');
    }

    // Resaltar en la biblioteca el vídeo que está sonando
    const activeUrl = source === 'file' ? (m.url || '') : '';
    if (d.mediaLibList && activeUrl !== this._libActiveUrl) {
      this._libActiveUrl = activeUrl;
      const rows = d.mediaLibList.children;
      for (let i = 0; i < rows.length; i++) {
        rows[i].classList.toggle('active', Boolean(activeUrl) && rows[i].getAttribute('data-url') === activeUrl);
      }
    }

    // ---- Transición entre looks ----
    const tr = st.transition || EMPTY;
    this._syncGroup('transition', v.transitionBtns, n(tr.bars, 4));

    // ---- Corner-pin / máscaras / edge blending ----
    const map = st.fx.mapping || EMPTY;
    const edge = this._getEdge();
    const edgeMode = n(edge.mode, 0);
    this._syncToggle(d.btnCornerPin, 'cornerPin', Boolean(map.cornerPin), '◆ CORNER-PIN: SÍ', '◇ CORNER-PIN: NO');
    this._syncToggle(d.btnTestGrid2, 'testGrid2', Boolean(map.showTestGrid), '🟢 CARTA [G]', '🎯 CARTA [G]');

    // Escalador LED por Píxeles (X × Y)
    const ledOn = Boolean(map.ledScalerEnabled);
    const ledW = n(map.ledWidthPx, 1024);
    const ledH = n(map.ledHeightPx, 512);
    const ledOX = n(map.ledOffsetXPx, 0);
    const ledOY = n(map.ledOffsetYPx, 0);
    const ledAnchor = map.ledAnchor === 'center' ? 'center' : 'top-left';
    const ledAspect = map.ledKeepAspect !== false;

    this._syncToggle(
      d.btnLedScalerToggle,
      'ledScalerOn',
      ledOn,
      `🟢 ESCALADOR LED ACTIVO: ${ledW} × ${ledH} PX`,
      '🔲 ESCALADOR LED (PÍXELES X × Y): APAGADO'
    );
    if (d.ledWidthPx && document.activeElement !== d.ledWidthPx && Number(d.ledWidthPx.value) !== ledW) {
      d.ledWidthPx.value = ledW;
    }
    if (d.ledHeightPx && document.activeElement !== d.ledHeightPx && Number(d.ledHeightPx.value) !== ledH) {
      d.ledHeightPx.value = ledH;
    }
    if (d.ledOffsetXPx && document.activeElement !== d.ledOffsetXPx && Number(d.ledOffsetXPx.value) !== ledOX) {
      d.ledOffsetXPx.value = ledOX;
    }
    if (d.ledOffsetYPx && document.activeElement !== d.ledOffsetYPx && Number(d.ledOffsetYPx.value) !== ledOY) {
      d.ledOffsetYPx.value = ledOY;
    }
    d.ledPresetBtns?.forEach((btn) => {
      const bw = parseInt(btn.getAttribute('data-w'), 10);
      const bh = parseInt(btn.getAttribute('data-h'), 10);
      btn.classList.toggle('active', ledOn && bw === ledW && bh === ledH);
    });
    this._syncToggle(
      d.btnLedAnchor,
      'ledAnchor',
      ledAnchor === 'top-left',
      '↖ ANCLAJE: ESQUINA (0,0)',
      '🎯 ANCLAJE: CENTRADO',
      'active'
    );
    this._syncToggle(
      d.btnLedAspect,
      'ledAspect',
      ledAspect,
      '📐 GEOMETRÍA: SIN DEFORMAR',
      '↔ GEOMETRÍA: ESTIRAR A LED',
      'active'
    );

    const showProj = edgeMode !== 0;
    if (this._uiCache.showProj !== showProj) {
      this._uiCache.showProj = showProj;
      d.cornerProjRow?.classList.toggle('hidden-block', !showProj);
      if (!showProj && this.cornerProj !== 0) {
        this.cornerProj = 0;
        this._editorSig = '';
      }
    }
    this._syncGroup('cornerProj', d.cornerProjBtns, this.cornerProj);

    const masks = this._getMasks();
    let maskSig = String(this.maskSel);
    for (let i = 0; i < 4; i++) maskSig += masks[i] && masks[i].enabled ? '1' : '0';
    if (maskSig !== this._maskSelSig) {
      this._maskSelSig = maskSig;
      d.maskSelectBtns.forEach((b) => {
        const mk = masks[b.id];
        b.el.classList.toggle('active', b.id === this.maskSel);
        b.el.textContent = `MÁSC. ${b.id + 1}${mk && mk.enabled ? ' ●' : ''}`;
      });
      if (d.btnMaskEnable) {
        const cur = masks[this.maskSel] || EMPTY;
        d.btnMaskEnable.classList.toggle('logo-live', Boolean(cur.enabled));
        d.btnMaskEnable.textContent = cur.enabled
          ? `⬛ MÁSCARA ${this.maskSel + 1}: ACTIVA`
          : `▢ MÁSCARA ${this.maskSel + 1}: APAGADA`;
      }
    }
    const mk = masks[this.maskSel] || EMPTY;
    const mx = n(mk.x, 0.4), my = n(mk.y, 0.6), mw = n(mk.w, 0.2), mh = n(mk.h, 0.3), mf = n(mk.feather, 0.01);
    this._syncSlider(d.maskX, d.maskXVal, mx, pct(mx));
    this._syncSlider(d.maskY, d.maskYVal, my, pct(my));
    this._syncSlider(d.maskW, d.maskWVal, mw, pct(mw));
    this._syncSlider(d.maskH, d.maskHVal, mh, pct(mh));
    this._syncSlider(d.maskFeather, d.maskFeatherVal, mf, `${(mf * 100).toFixed(1)}%`);

    // ---- Módulos Rectangulares a Medida (1-8) ----
    const mapCfg = st.fx && st.fx.mapping;
    const cslices = (mapCfg && Array.isArray(mapCfg.customSlices) && mapCfg.customSlices.length === 8)
      ? mapCfg.customSlices : defaultCustomSlices();
    let csSig = String(this.csliceSel);
    for (let i = 0; i < 8; i++) csSig += cslices[i] && cslices[i].enabled ? '1' : '0';
    if (csSig !== this._csliceSelSig) {
      this._csliceSelSig = csSig;
      d.csliceSelectBtns?.forEach((b) => {
        const s = cslices[b.id];
        b.el.classList.toggle('active', b.id === this.csliceSel);
        b.el.textContent = `M${b.id + 1}${s && s.enabled ? ' ●' : ''}`;
      });
      if (d.btnCsliceEnable) {
        const cur = cslices[this.csliceSel] || EMPTY;
        d.btnCsliceEnable.classList.toggle('logo-live', Boolean(cur.enabled));
        d.btnCsliceEnable.textContent = cur.enabled
          ? `🟩 MÓDULO ${this.csliceSel + 1}: ACTIVO`
          : `▢ MÓDULO ${this.csliceSel + 1}: APAGADO`;
      }
    }
    const cs = cslices[this.csliceSel] || EMPTY;
    const refW = (mapCfg && mapCfg.ledScalerEnabled && mapCfg.ledWidthPx) ? mapCfg.ledWidthPx : 1920;
    const refH = (mapCfg && mapCfg.ledScalerEnabled && mapCfg.ledHeightPx) ? mapCfg.ledHeightPx : 1080;
    const cx = n(cs.x, 0.03), cy = n(cs.y, 0.08), cw = n(cs.w, 0.20), ch = n(cs.h, 0.84);
    this._syncSlider(d.csliceX, d.csliceXVal, cx, `${Math.round(cx * 100)}% · ${Math.round(cx * refW)}px`);
    this._syncSlider(d.csliceY, d.csliceYVal, cy, `${Math.round(cy * 100)}% · ${Math.round(cy * refH)}px`);
    this._syncSlider(d.csliceW, d.csliceWVal, cw, `${Math.round(cw * 100)}% · ${Math.round(cw * refW)}px`);
    this._syncSlider(d.csliceH, d.csliceHVal, ch, `${Math.round(ch * 100)}% · ${Math.round(ch * refH)}px`);
    if (d.csliceCanvas) {
      const prevSig = csSig + '|' + cslices.map((s) => `${(s.x||0).toFixed(3)},${(s.y||0).toFixed(3)},${(s.w||0).toFixed(3)},${(s.h||0).toFixed(3)}`).join(';');
      if (prevSig !== this._cslicePreviewSig) {
        this._cslicePreviewSig = prevSig;
        const cv = d.csliceCanvas;
        const wPx = cv.clientWidth || 260;
        const hPx = cv.clientHeight || 84;
        if (cv.width !== wPx || cv.height !== hPx) { cv.width = wPx; cv.height = hPx; }
        const ctx = cv.getContext('2d');
        if (ctx) {
          ctx.fillStyle = '#07090e';
          ctx.fillRect(0, 0, wPx, hPx);
          ctx.strokeStyle = 'rgba(255,255,255,0.08)';
          ctx.lineWidth = 1;
          for (let g = 1; g < 4; g++) {
            ctx.beginPath(); ctx.moveTo((wPx * g) / 4, 0); ctx.lineTo((wPx * g) / 4, hPx); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, (hPx * g) / 4); ctx.lineTo(wPx, (hPx * g) / 4); ctx.stroke();
          }
          cslices.forEach((s, i) => {
            if (!s) return;
            const rx = (s.x || 0) * wPx, ry = (s.y || 0) * hPx, rw = (s.w || 0) * wPx, rh = (s.h || 0) * hPx;
            const isSel = i === this.csliceSel;
            if (!s.enabled && !isSel) return;
            ctx.fillStyle = s.enabled ? (isSel ? 'rgba(255,179,0,0.30)' : 'rgba(0,229,255,0.18)') : 'rgba(255,255,255,0.05)';
            ctx.fillRect(rx, ry, rw, rh);
            ctx.strokeStyle = isSel ? '#ffb300' : '#00e5ff';
            ctx.lineWidth = isSel ? 2 : 1;
            ctx.setLineDash(s.enabled ? [] : [3, 3]);
            ctx.strokeRect(rx + 0.5, ry + 0.5, Math.max(1, rw - 1), Math.max(1, rh - 1));
            ctx.setLineDash([]);
            ctx.fillStyle = isSel ? '#ffe082' : '#80f3ff';
            ctx.font = 'bold 10px monospace';
            ctx.fillText(`M${i + 1}`, rx + 4, Math.min(hPx - 4, ry + 12));
          });
        }
      }
    }

    this._syncGroup('edgeMode', v.edgeModeBtns, edgeMode);
    const eo = n(edge.overlap, 0.15), eg = n(edge.gamma, 2.2), ec = n(edge.curve, 2.0);
    this._syncSlider(d.edgeOverlap, d.edgeOverlapVal, eo, pct(eo));
    this._syncSlider(d.edgeGamma, d.edgeGammaVal, eg, eg.toFixed(2));
    this._syncSlider(d.edgeCurve, d.edgeCurveVal, ec, ec.toFixed(2));

    // ---- Mutación Automática por Vuelta de Loops (🤖 AUTO individual y maestro) ----
    const am = st.autoMods || EMPTY;
    d.autoModBtns?.forEach((btn) => {
      const key = btn.getAttribute('data-auto-mod');
      const isOn = key === 'palette' ? Boolean(st.autoRotatePalette) : Boolean(am[key]);
      btn.classList.toggle('active', isOn);
      btn.textContent = isOn ? '🤖 AUTO: SÍ' : '🤖 AUTO';
    });

    const allAutoOn = Boolean(this.autopilot && this.autopilot.areAllAutoModsActive && this.autopilot.areAllAutoModsActive());
    this._syncToggle(
      d.btnAllAutoToggle,
      'allAutoMods',
      allAutoOn,
      '🟢 TODO EN AUTO: ACTIVO (CADA VUELTA ES ÚNICA)',
      '🤖 PONER TODO EN AUTO (LOOPS ÚNICOS POR HORAS)'
    );

    const changeEvery = am.changeEvery === 'SCENE' ? 'SCENE' : 'LAP';
    d.autoEveryBtns?.forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-every') === changeEvery);
    });

    if (d.apLapReadout) {
      const lapNum = n(am.lapsCompleted, 0) + 1;
      const loopIdx = n(am.loopsInCurrentLap, 1);
      const totalLoops = n(am.lapTotalLoops, 8);
      this._setText(d.apLapReadout, `VUELTA #${lapNum} · LOOP ${loopIdx} / ${totalLoops}`);
    }

    const wizSig = `${st.activeWizardPreset || ''}|${st.wizardSpeed || 'normal'}|${st.autopilot.triggerBars}|${st.bgFillMode || 0}`;
    if (wizSig !== this._wizSig) {
      this._wizSig = wizSig;
      this.wizardCards?.forEach((c) => {
        const isAct = c.id === st.activeWizardPreset;
        c.el.classList.toggle('active', isAct);
        if (c.badgeEl) c.badgeEl.textContent = isAct ? 'ACTIVO' : c.defaultBadge;
      });
      d.wizardSpeedBtns?.forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-wiz-speed') === (st.wizardSpeed || 'normal'));
      });
      d.wizardBarsBtns?.forEach((btn) => {
        btn.classList.toggle('active', parseInt(btn.getAttribute('data-wiz-bars'), 10) === Number(st.autopilot.triggerBars));
      });
      d.wizardBgFillBtns?.forEach((btn) => {
        btn.classList.toggle('active', parseInt(btn.getAttribute('data-wiz-bgfill'), 10) === (Number(st.bgFillMode) || 0));
      });
    }

    // ---- Modal Kiosco de Publicidad ----
    const sg = st.signage || EMPTY;
    const sgOn = Boolean(sg.enabled);
    this._syncToggle(
      d.deskBtnSignageToggle,
      'deskSignageOn',
      sgOn,
      '🟢 MODO PUBLICIDAD (ARRANQUE AUTO): ACTIVO',
      '📺 MODO PUBLICIDAD (ARRANQUE AUTO): APAGADO',
      'primary'
    );
    this._syncToggle(d.btnOpenSignageModal, 'topSignageOn', sgOn, '🟢 PUBLICIDAD ON', '📺 PUBLICIDAD', 'active');
    if (d.deskSignageNow) {
      let nowTxt = '⏹ Modo Publicidad apagado (arranca con visuales VJ)';
      if (sgOn) {
        if (!sg.totalItems) nowTxt = '⚠️ Modo Publicidad activo sin archivos — sube fotos o vídeos abajo';
        else {
          const rem = sg.remainingSec > 0 ? ` · ${sg.remainingSec}s` : (sg.totalItems === 1 ? ' · LOOP 24/7' : '');
          nowTxt = `${sg.paused ? '⏸' : '▶'} ${(sg.currentIndex || 0) + 1}/${sg.totalItems} · ${sg.currentName || 'Archivo'}${rem}`;
        }
      }
      this._setText(d.deskSignageNow, nowTxt);
    }
    this._syncToggle(d.deskBtnSignagePause, 'deskSignagePaused', Boolean(sg.paused), '▶ SEGUIR', '⏸ PAUSAR', 'primary');
    if (d.deskSignageSecInput && document.activeElement !== d.deskSignageSecInput && Number(d.deskSignageSecInput.value) !== (sg.slideSeconds || 8)) {
      d.deskSignageSecInput.value = sg.slideSeconds || 8;
    }
    d.deskSignageSecBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === (sg.slideSeconds || 8)));
    const curTrans = sg.transition !== undefined ? Number(sg.transition) : ((Number(sg.fadeSeconds) || 0) > 0.05 ? 1 : 0);
    const curFade = Number(sg.fadeSeconds) || 0.7;
    const nearestFade = [0.4, 0.8, 1.5].reduce((a, b) => (Math.abs(b - curFade) < Math.abs(a - curFade) ? b : a), 0.8);
    d.deskSignageTransBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === curTrans));
    d.deskSignageFadeBtns?.forEach((b) => b.el.classList.toggle('primary', curTrans > 0 && Math.abs(b.id - nearestFade) < 0.05));
    d.deskSignageFitBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === (sg.fit || 0)));
    d.deskSignageScopeBtns?.forEach((b) => b.el.classList.toggle('primary', (b.id === 1) === (sg.useAllMedia !== false)));
    d.deskSignageBannerPresets?.forEach((btn) => {
      const bon = btn.getAttribute('data-bon') === '1';
      const bw = parseInt(btn.getAttribute('data-bw'), 10);
      const bh = parseInt(btn.getAttribute('data-bh'), 10);
      btn.classList.toggle('primary', (!bon && !ledOn) || (bon && ledOn && bw === ledW && bh === ledH));
    });
    if (d.deskSignageLedW && document.activeElement !== d.deskSignageLedW && Number(d.deskSignageLedW.value) !== ledW) d.deskSignageLedW.value = ledW;
    if (d.deskSignageLedH && document.activeElement !== d.deskSignageLedH && Number(d.deskSignageLedH.value) !== ledH) d.deskSignageLedH.value = ledH;
    if (d.deskSignageLedOx && document.activeElement !== d.deskSignageLedOx && Number(d.deskSignageLedOx.value) !== ledOX) d.deskSignageLedOx.value = ledOX;
    if (d.deskSignageLedOy && document.activeElement !== d.deskSignageLedOy && Number(d.deskSignageLedOy.value) !== ledOY) d.deskSignageLedOy.value = ledOY;
    const outBright = n(st.fx?.output?.brightness, 1.0);
    this._syncSlider(d.deskSignageBright, d.deskSignageBrightVal, outBright, pct(outBright));

    // ---- Modal Kiosco Zona 2 Independiente ----
    const sg2 = st.signage2 || EMPTY;
    const sg2On = Boolean(sg2.enabled);
    this._syncToggle(
      d.deskBtnSignage2Toggle,
      'deskSignage2On',
      sg2On,
      '🟢 ZONA 2 INDEPENDIENTE: ACTIVA',
      '⬜ ZONA 2 INDEPENDIENTE: APAGADA',
      'primary'
    );
    if (d.deskSignage2Now) {
      let now2Txt = '⏹ Zona 2 apagada';
      if (sg2On) {
        if (!sg2.totalItems) now2Txt = '⚠️ Zona 2 activa sin archivos — marca al menos 1 archivo abajo';
        else {
          const rem2 = sg2.remainingSec > 0 ? ` · ${sg2.remainingSec}s` : (sg2.totalItems === 1 ? ' · LOOP 24/7' : '');
          now2Txt = `${sg2.paused ? '⏸' : '▶'} ${(sg2.currentIndex || 0) + 1}/${sg2.totalItems} · ${sg2.currentName || 'Archivo'}${rem2}`;
        }
      }
      this._setText(d.deskSignage2Now, now2Txt);
    }
    this._syncToggle(d.deskBtnSignage2Pause, 'deskSignage2Paused', Boolean(sg2.paused), '▶ SEGUIR', '⏸ PAUSAR', 'primary');
    const z2W = n(sg2.width, 1024), z2H = n(sg2.height, 512), z2X = n(sg2.x, 512), z2Y = n(sg2.y, 0);
    if (d.deskSignage2W && document.activeElement !== d.deskSignage2W && Number(d.deskSignage2W.value) !== z2W) d.deskSignage2W.value = z2W;
    if (d.deskSignage2H && document.activeElement !== d.deskSignage2H && Number(d.deskSignage2H.value) !== z2H) d.deskSignage2H.value = z2H;
    if (d.deskSignage2X && document.activeElement !== d.deskSignage2X && Number(d.deskSignage2X.value) !== z2X) d.deskSignage2X.value = z2X;
    if (d.deskSignage2Y && document.activeElement !== d.deskSignage2Y && Number(d.deskSignage2Y.value) !== z2Y) d.deskSignage2Y.value = z2Y;
    d.deskSignage2Presets?.forEach((btn) => {
      const bw = parseInt(btn.getAttribute('data-z2w'), 10);
      const bh = parseInt(btn.getAttribute('data-z2h'), 10);
      btn.classList.toggle('primary', bw === z2W && bh === z2H);
    });
    if (d.deskSignage2SecInput && document.activeElement !== d.deskSignage2SecInput && Number(d.deskSignage2SecInput.value) !== (sg2.slideSeconds || 8)) {
      d.deskSignage2SecInput.value = sg2.slideSeconds || 8;
    }
    d.deskSignage2SecBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === (sg2.slideSeconds || 8)));
    const cur2Trans = sg2.transition !== undefined ? Number(sg2.transition) : 1;
    const cur2Fade = Number(sg2.fadeSeconds) || 0.7;
    const nearest2Fade = [0.4, 0.8, 1.5].reduce((a, b) => (Math.abs(b - cur2Fade) < Math.abs(a - cur2Fade) ? b : a), 0.8);
    d.deskSignage2TransBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === cur2Trans));
    d.deskSignage2FadeBtns?.forEach((b) => b.el.classList.toggle('primary', cur2Trans > 0 && Math.abs(b.id - nearest2Fade) < 0.05));
    d.deskSignage2FitBtns?.forEach((b) => b.el.classList.toggle('primary', b.id === (sg2.fit || 0)));
    d.deskSignage2ScopeBtns?.forEach((b) => b.el.classList.toggle('primary', (b.id === 1) === Boolean(sg2.useAllMedia)));

    // Editor: solo se redibuja si cambia algo y está visible
    const cv = d.cornerCanvas;
    if (cv && cv.offsetParent !== null) {
      const c1 = this._getCorners(0);
      const c2 = this._getCorners(1);
      let sig = `${cv.clientWidth}x${cv.clientHeight}|${map.cornerPin ? 1 : 0}|${this.cornerProj}|${this.cornerSel}|${this.maskSel}|${edgeMode}|${eo}|`;
      for (let i = 0; i < 4; i++) sig += `${c1[i][0]},${c1[i][1]},${c2[i][0]},${c2[i][1]};`;
      for (let i = 0; i < 4; i++) {
        const q = masks[i];
        if (q) sig += `${q.enabled ? 1 : 0},${q.x},${q.y},${q.w},${q.h};`;
      }
      if (sig !== this._editorSig) {
        this._editorSig = sig;
        this._drawCornerEditor(map, edge, masks);
        const names = ['SUP. IZQ.', 'SUP. DER.', 'INF. DER.', 'INF. IZQ.'];
        const c = (this.cornerProj === 1 ? c2 : c1)[this.cornerSel];
        this._setText(d.cornerReadout,
          `${showProj ? `PROY. ${this.cornerProj + 1} · ` : ''}ESQUINA ${this.cornerSel + 1} (${names[this.cornerSel]}): X ${c[0].toFixed(3)} · Y ${c[1].toFixed(3)}`);
      }
    }
  }
}


// ==================== MODULE: js/main.js ====================
/**
 * AETHER-VJ: Autonomous Generative Visual Engine — Main Bootstrapper
 * Coordinates the 60 FPS WebGL2 Render Pipeline, 8-Hour Autopilot Brain,
 * Audio FFT Analyzer, Projector Sync Bridge, and grandMA/Resolume Console UI.
 */










const AUTO_QUALITY_STEPS = [1.0, 0.75, 0.5];

class AetherVJApplication {
  constructor() {
    this.state = createInitialState();
    this.canvas = document.getElementById('aether-gl-canvas');
    const params = new URLSearchParams(window.location.search);
    this.isKiosk = params.get('kiosk') === '1';

    this.renderer = new WebGLRenderer(this.canvas);
    // In an unattended kiosk box, reload automatically if the GPU driver crashes and doesn't recover
    this.renderer.autoReloadOnContextLoss = this.isKiosk;
    if (typeof window !== 'undefined') {
      window.__aetherVerifyAllShaders = () => this.renderer.compileAllGenerators();
    }
    this.audioAnalyzer = new AudioAnalyzer(this.state);
    this.autopilot = new AutopilotBrain(this.state);
    this.syncBridge = new SyncBridge(this.state, 'master');
    this.midiClock = new MidiClock(this.state);
    // Capa de vídeo / GIF / cámara en directo
    this.media = new MediaLayer(this.state);
    this.renderer.media = this.media;
    this.syncBridge.attachMedia(this.media);
    this.signagePlayer = new SignagePlayer(this.state, this.media, this.syncBridge);
    this.syncBridge.attachSignage(this.signagePlayer);
    // Zona 2 de cartelería LED independiente
    this.media2 = new MediaLayer(this.state, 'media2');
    this.renderer.media2 = this.media2;
    this.signagePlayer2 = new SignagePlayer(this.state, this.media2, this.syncBridge, 'signage2', 'media2');
    this.syncBridge.attachSignage2(this.signagePlayer2);
    this.media.refreshCameras();
    this.persistence = new Persistence(this.state, this.syncBridge);
    this.ui = new ConsoleController(
      this.state,
      this.autopilot,
      this.audioAnalyzer,
      this.syncBridge
    );
    this.ui.midiClock = this.midiClock;
    this.ui.signagePlayer = this.signagePlayer;
    this.ui.signagePlayer2 = this.signagePlayer2;
    this.syncBridge.attachControllers(this.autopilot, () => this.ui._buildGeneratorBanks());

    if (this.state.uiHidden) {
      document.body.classList.add('clean-output-active');
    }

    this.lastFrameTime = performance.now();
    this.fpsAccumTime = 0;
    this.fpsFrameCount = 0;

    // Auto-quality governor state
    this.refreshFpsEstimate = 0;
    this.lowFpsSeconds = 0;
    this.highFpsSeconds = 0;
    this.autoQualityStepIdx = 0;
    this.autoQualityWarmup = 4.0;

    // Start with internal BPM Synth FFT Sim enabled so audio reactivity is live out of the box
    this.audioAnalyzer.enableSimMode();

    // Restore saved Mapping / Presets / Logos (from aether-config.json or browser storage)
    this.persistence.load().then(() => {
      if (this.state.autoQuality) {
        this.state.resolutionScale = AUTO_QUALITY_STEPS[0];
      }
      this.signagePlayer.onConfigLoaded();
      this.signagePlayer2.onConfigLoaded();
    });

    // Kiosk with ?mic=1: listen to the real room / mixer audio automatically (falls back to the simulator)
    if (this.isKiosk && params.get('mic') === '1') {
      setTimeout(() => {
        this.audioAnalyzer.enableMicrophone();
      }, 1500);
    }

    this._loop = this._loop.bind(this);
    this._initBackgroundWorkerKeepAlive();
    requestAnimationFrame(this._loop);
  }

  /**
   * Auto-quality governor: lowers internal resolution if the GPU can't keep up with the display,
   * and raises it again when there is headroom. Compares against the best FPS seen so far,
   * so 30 Hz TVs/projectors are not mistaken for a slow GPU.
   */
  _updateAutoQuality(dt) {
    const st = this.state;
    if (!st.autoQuality) return;
    // En modo Publicidad/Kiosco el gasto GPU es mínimo: mantener siempre 100% de resolución nativa para logos nítidos
    if ((st.signage && st.signage.enabled) || (st.signage2 && st.signage2.enabled)) {
      if (st.resolutionScale !== 1.0) st.resolutionScale = 1.0;
      this.autoQualityStepIdx = 0;
      this.lowFpsSeconds = 0;
      return;
    }
    // Keep the governor in step with the current scale (e.g. after the user re-enables AUTO)
    const currentIdx = AUTO_QUALITY_STEPS.indexOf(st.resolutionScale);
    this.autoQualityStepIdx = currentIdx >= 0 ? currentIdx : 0;
    if (currentIdx < 0) st.resolutionScale = AUTO_QUALITY_STEPS[0];
    if (this.autoQualityWarmup > 0) {
      this.autoQualityWarmup -= dt;
      return;
    }
    if (st.fps > this.refreshFpsEstimate) {
      this.refreshFpsEstimate = Math.min(st.fps, 240);
    }
    const target = this.refreshFpsEstimate;
    if (target < 20) return;

    if (st.fps < target * 0.82) {
      this.lowFpsSeconds += dt;
      this.highFpsSeconds = 0;
    } else if (st.fps > target * 0.95) {
      this.highFpsSeconds += dt;
      this.lowFpsSeconds = 0;
    } else {
      this.lowFpsSeconds = 0;
      this.highFpsSeconds = 0;
    }

    if (this.lowFpsSeconds > 4.0 && this.autoQualityStepIdx < AUTO_QUALITY_STEPS.length - 1) {
      this.autoQualityStepIdx += 1;
      st.resolutionScale = AUTO_QUALITY_STEPS[this.autoQualityStepIdx];
      this.lowFpsSeconds = 0;
      this.autoQualityWarmup = 3.0;
    } else if (this.highFpsSeconds > 45.0 && this.autoQualityStepIdx > 0) {
      this.autoQualityStepIdx -= 1;
      st.resolutionScale = AUTO_QUALITY_STEPS[this.autoQualityStepIdx];
      this.highFpsSeconds = 0;
      this.autoQualityWarmup = 3.0;
    }
  }

  /**
   * Keeps the engine, Autopilot, BPM clock, Projector Sync & Mobile Wi-Fi Remote
   * running at 60Hz even when Chrome is minimized or in a background tab.
   */
  _initBackgroundWorkerKeepAlive() {
    try {
      const workerCode = `
        let timer = null;
        self.onmessage = (e) => {
          if (e.data === 'START') {
            if (!timer) timer = setInterval(() => self.postMessage('TICK'), 16);
          } else if (e.data === 'STOP') {
            if (timer) { clearInterval(timer); timer = null; }
          }
        };
      `;
      const blob = new Blob([workerCode], { type: 'application/javascript' });
      this.bgWorker = new Worker(URL.createObjectURL(blob));
      this.bgWorker.onmessage = () => {
        if (document.hidden) {
          this._stepEngine(performance.now(), true);
        }
      };
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.lastFrameTime = performance.now();
          this.bgWorker.postMessage('START');
        } else {
          this.bgWorker.postMessage('STOP');
          this.lastFrameTime = performance.now();
        }
      });
      if (document.hidden) {
        this.bgWorker.postMessage('START');
      }
    } catch (_) {
      // Fallback setInterval if Worker Blob is blocked
      setInterval(() => {
        if (document.hidden) {
          this._stepEngine(performance.now(), true);
        }
      }, 33);
    }
  }

  _stepEngine(now, isBackground = false) {
    const rawDt = (now - this.lastFrameTime) / 1000.0;
    const dt = Math.min(0.1, Math.max(0.0001, rawDt));
    this.lastFrameTime = now;

    this.state.renderTime += dt;

    // FPS & Frame Time Telemetry
    this.fpsAccumTime += rawDt;
    this.fpsFrameCount += 1;
    if (this.fpsAccumTime >= 0.35) {
      this.state.fps = this.fpsFrameCount / this.fpsAccumTime;
      this.state.frameTimeMs = (this.fpsAccumTime * 1000.0) / this.fpsFrameCount;
      this.fpsAccumTime = 0;
      this.fpsFrameCount = 0;
    }

    // 1. Update Audio FFT Envelope
    this.audioAnalyzer.update(dt);

    // 1.5 MIDI Clock watchdog (detects when the mixer stops sending clock)
    this.midiClock.update();

    // 2. Update 8-Hour Autopilot Brain, BPM Clock, and 8 Multi-Wave LFOs
    this.autopilot.update(dt);

    // 2.5 Update Advertising Kiosk / Signage Player (loops or timed carousel)
    if (this.signagePlayer) {
      this.signagePlayer.update(dt);
    }
    if (this.signagePlayer2) {
      this.signagePlayer2.update(dt);
    }

    // 3. Execute Multi-Pass GPU Shader Pipeline (skip GPU draw if window is minimized to save power while keeping Projector & Remote live)
    if (!isBackground) {
      this.renderer.renderFrame(this.state);
      this._updateAutoQuality(dt);
    }

    // 4. Broadcast 60Hz Sync Packet to Clean Output Projector Window (if open)
    this.syncBridge.broadcastState();

    // 4.5 Auto-save Mapping / Presets / Logos when they change
    this.persistence.tick(dt);

    // 5. Update Console UI Faders, Meters & Readouts
    if (!isBackground) {
      this.ui.updateUI();
    }
  }

  _loop(now) {
    if (!document.hidden) {
      this._stepEngine(now, false);
    }
    requestAnimationFrame(this._loop);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__AETHER_VJ = new AetherVJApplication();
});

})();
