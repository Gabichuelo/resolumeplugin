/**
 * AETHER-VJ: Central Reactive State & Metadata Store (Edición Evento Elegante & Intuitiva)
 * Incluye 32 Generadores Algorítmicos GLSL divididos en 4 Familias claras:
 *   - BANCO C (16..23) [FLT]: Geometría Plana Pura (Sin Brillo / Sin Efectos, trazos y bloques limpios)
 *   - BANCO A (0..7)   [GEO]: Formas Geométricas 2D (Cuadrados, Triángulos, Polígonos)
 *   - BANCO B (8..15)  [KIN]: Líneas Dinámicas (Fino ⟷ Grueso) y Barridos Izq ➔ Der
 *   - BANCO D (24..31) [SPC]: Profundidad 3D, Portales y Horizontes
 */

import { EXTRA_GENERATORS_200, EXTRA_CURATED_LOOKS_200 } from './state_extra.js';
import { REPLACED_01_NAMES } from './replaced_01_meta.js';

export const SHAPE_MODES = [
  { id: 0, code: 'AUTO', name: 'Automática', icon: '◈' },
  { id: 1, code: 'SQUARE', name: 'Cuadrados □', icon: '□' },
  { id: 2, code: 'TRIANGLE', name: 'Triángulos △', icon: '△' },
  { id: 3, code: 'HEXAGON', name: 'Hexágonos ⬡', icon: '⬡' },
  { id: 4, code: 'DIAMOND', name: 'Rombos ◇', icon: '◇' },
  { id: 5, code: 'LINES', name: 'Solo Líneas ≡', icon: '≡' }
];

export const STYLE_MODES = [
  { id: 0, code: 'AUTO', name: '✨ Normal' },
  { id: 1, code: 'FLAT', name: '⏹ 100% Plano (Sin Brillo)' },
  { id: 2, code: 'OUTLINE', name: '📐 Solo Línea Fina' },
  { id: 3, code: 'SOLID', name: '🎨 Bloques Sólidos' }
];

export const BG_FILL_MODES = [
  { id: 0, code: 'AUTO', name: '🤖 Auto Variado' },
  { id: 1, code: 'REAL', name: '🎨 Colores Reales' },
  { id: 2, code: 'LINES', name: '≡ Líneas + Degradado' },
  { id: 3, code: 'BLOCKS', name: '▦ Cuadros Sólidos' },
  { id: 4, code: 'SILK', name: '🌊 Acuarela / Seda' },
  { id: 5, code: 'BLACK', name: '⬛ Negro Puro LED' }
];

export const SWEEP_MODES = [
  { id: 0, code: 'OFF', name: 'Sin Barrido' },
  { id: 1, code: 'L2R', name: '➔ Izq a Der' },
  { id: 2, code: 'R2L', name: '⬅ Der a Izq' },
  { id: 3, code: 'PINGPONG', name: '↔ Vaivén Suave' },
  { id: 4, code: 'SPLIT', name: '◄► Desde el Centro' },
  { id: 5, code: 'CURTAIN', name: '▮ Cortina Limpia' }
];

export const WEIGHT_MODES = [
  { id: 0, code: 'UNIFORM', name: 'Fijo (Manual)' },
  { id: 1, code: 'BREATHE', name: '〰 Respira (Fino ⟷ Grueso)' },
  { id: 2, code: 'WAVE_LR', name: '🌊 Ola Izq ➔ Der' },
  { id: 3, code: 'ALTERNATE', name: '◫ Alternar Fino/Grueso' }
];

export const EFFECT_3D_MODES = [
  { id: 0, code: 'OFF', name: '⏹ 2D Plano (Normal)' },
  { id: 1, code: 'TILT', name: '📐 Plano Flotante 3D' },
  { id: 2, code: 'EXTRUDE', name: '🧊 Relieve / Extrusión 3D' },
  { id: 3, code: 'CYLINDER', name: '🏟 Curva / Cilindro 3D' }
];

export const LOGO_FX_MODES = [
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

export const OVERLAY_REVEAL_MODES = [
  { id: 0, code: 'OFF', name: '⏹ Siempre Fijo' },
  { id: 1, code: 'SWEEP_LIGHT', name: '✨ Barrido Luz' },
  { id: 2, code: 'ZOOM_3D', name: '🔍 Zoom 3D' },
  { id: 3, code: 'LASER_IRIS', name: '⭕ Iris Láser' },
  { id: 4, code: 'GLITCH_IN', name: '⚡ Glitch Entrada' },
  { id: 5, code: 'SPARK_FADE', name: '💫 Polvo / Chispas' }
];

export const LOGO_POS_MODES = [
  { id: 0, code: 'CENTER', name: '🎯 Centro' },
  { id: 1, code: 'TOP', name: '⬆️ Arriba Cabina' },
  { id: 2, code: 'CORNER', name: '↘️ Esquina (TV)' }
];

// ---- Textos en pantalla (nombre del DJ, mensajes, cuentas atrás) ----
export const TEXT_FONTS = [
  { id: 0, name: 'Impacto', css: '900 {px}px "Arial Black", Impact, "Segoe UI Black", sans-serif' },
  { id: 1, name: 'Mono Tech', css: '800 {px}px "JetBrains Mono", Consolas, "Courier New", monospace' },
  { id: 2, name: 'Elegante', css: 'italic 700 {px}px Georgia, "Times New Roman", serif' },
  { id: 3, name: 'Redonda', css: '800 {px}px "Trebuchet MS", "Segoe UI", Verdana, sans-serif' }
];

export const TEXT_FX_MODES = [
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

export const TEXT_POS_MODES = [
  { id: 0, name: '🎯 Centro' },
  { id: 1, name: '⬆️ Arriba' },
  { id: 2, name: '⬇️ Abajo' }
];

export const TEXT_COLOR_MODES = [
  { id: 0, name: '⚪ Blanco' },
  { id: 1, name: '🎨 Color de la paleta' },
  { id: 2, name: '🌈 Arcoíris animado' }
];

// ---- Capa de vídeo / GIF / cámara en directo ----
export const MEDIA_BLEND_MODES = [
  { id: 0, name: '⬛ Encima (tapa)' },
  { id: 1, name: '✨ Pantalla (suma luz)' },
  { id: 2, name: '🎭 Máscara (visual dentro del vídeo)' },
  { id: 3, name: '🔀 Diferencia' },
  { id: 4, name: '🌗 Mitad y mitad' }
];

export const MEDIA_FX_MODES = [
  { id: 0, name: '⏹ Normal' },
  { id: 1, name: '💠 Bordes Neón' },
  { id: 2, name: '🎨 Duotono Paleta' },
  { id: 3, name: '🔥 Térmica' },
  { id: 4, name: '🟨 Pop-Art' },
  { id: 5, name: '👻 Fantasma' },
  { id: 6, name: '▦ Pixel LED' }
];

// ---- Transiciones del Modo Kiosco / Publicidad ----
export const SIGNAGE_TRANSITIONS = [
  { id: 0, name: '✂️ Corte directo' },
  { id: 1, name: '✨ Fundido' },
  { id: 2, name: '🔍 Zoom suave' },
  { id: 3, name: '➡️ Deslizar' },
  { id: 4, name: '🪟 Cortina' },
  { id: 5, name: '💥 Iris' },
  { id: 6, name: '🎲 Aleatorio' }
];

// ---- Transiciones entre Looks guardados (en compases, sincronizadas al BPM) ----
export const TRANSITION_BARS = [0, 1, 2, 4, 8, 16];

// ---- Edge blending de 2 proyectores ----
export const EDGE_BLEND_MODES = [
  { id: 0, name: '⏹ Apagado' },
  { id: 1, name: '🖥🖥 2 proyectores en 1 ventana' },
  { id: 2, name: '◧ Este es el IZQUIERDO' },
  { id: 3, name: '◨ Este es el DERECHO' }
];

export function defaultCorners() {
  return [[0, 0], [1, 0], [1, 1], [0, 1]];
}

export function defaultMasks() {
  return [
    { enabled: false, x: 0.40, y: 0.60, w: 0.20, h: 0.30, feather: 0.01 },
    { enabled: false, x: 0.05, y: 0.05, w: 0.15, h: 0.15, feather: 0.01 },
    { enabled: false, x: 0.80, y: 0.05, w: 0.15, h: 0.15, feather: 0.01 },
    { enabled: false, x: 0.40, y: 0.05, w: 0.20, h: 0.15, feather: 0.01 }
  ];
}

export function defaultCustomSlices() {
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

export const CUSTOM_SLICE_PRESETS = {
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

export const SLICE_MODES = [
  { id: 0, code: 'FULL', name: '🖥 1 Pantalla Completa' },
  { id: 1, code: 'TOTEMS', name: '▮▮▮ Tótems Verticales' },
  { id: 2, code: 'STAGE_DJ', name: '🎧 Cabina DJ + 2 Tótems' },
  { id: 3, code: 'BANDS', name: '☰ Bandas Horizontales' },
  { id: 4, code: 'GRID', name: '⊞ Matriz de Paneles LED' },
  { id: 5, code: 'CUSTOM', name: '📐 Módulos a Medida (8)' }
];

export const SLICE_OUTLINE_MODES = [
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

export const SLICE_OUTLINE_COLORS = [
  { id: 0, name: '🎨 Paleta' },
  { id: 1, name: '⚪ Blanco LED' },
  { id: 2, name: '🥁 2 Colores Beat' },
  { id: 3, name: '🌈 Arcoíris' },
  { id: 4, name: '🧩 Color/Slice' }
];

export const GENERATORS = [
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
    name: 'CINTAS KINETIC 3D',
    shortName: 'CINTAS KINETIC',
    category: 'CINTAS 3D',
    description: 'Cintas luminosas 3D ondulantes a pantalla completa con paralaje de profundidad y pulso al beat.'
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

// Update display names for the 161 replaced 0–1★ loops in-place (preserving id/bank/code)
for (const gen of GENERATORS) {
  if (REPLACED_01_NAMES[gen.id]) {
    gen.name = REPLACED_01_NAMES[gen.id];
  }
}

/**
 * Curated Art-Director looks pairing each flagship loop with flattering designer palettes
 * and clean macro boundaries (no muddy feedback, no random RGB clash, no chaotic strobes).
 */
export const CURATED_ART_LOOKS = {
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
export const WIZARD_PRESETS = [
  {
    id: 'AUTO_PRO_56',
    icon: '✨',
    title: 'TODO EN AUTO (2040 LOOPS PRO)',
    badge: 'RECOMENDADO',
    desc: 'Recorre los 2040 loops en 128 súper-familias (incluyendo +896 visuales 5★ calibrados: Túneles LED, Stage Chevron, Vórtices, Vidrieras, Cristales, PCB, Galaxias, Hiper-Warp y Finale 2000+) ~32 horas sin repetir.',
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
    id: 'MEGA_PACK_64_312',
    icon: '🚀',
    title: 'MEGA-OLEADA 64 ESTILOS (249-312)',
    badge: 'NUEVO 64',
    desc: 'Los 64 nuevos visuales agrupados de 16 en 16 (HEX16 Relieve/Cristales, WLP16 Túneles/Wormholes, TLK16 Láseres/Radares y HYP16 Op-Art/Cromo).',
    pool: 'WIZ_MEGA64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 248,
    palettes: [16, 18, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W3_64',
    icon: '🛰️',
    title: 'OLEADA 3: HUD, EQ, TUBOS & ☆ (64)',
    badge: 'OLEADA 3',
    desc: '64 estilos únicos x16: HUD16 Sci-Fi, EQ16 Audio & Cubos, SCU16 Hélices & Cables 3D y STR16 Estrellas & Túneles.',
    pool: 'WIZ_W3_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 312,
    palettes: [16, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W4_64',
    icon: '🧱',
    title: 'OLEADA 4: MAPPING, FERRO, SAGRADA & GOBO (64)',
    badge: 'OLEADA 4',
    desc: '64 estilos únicos x16: MAP16 Relieve 3D, FER16 Ferrofluidos & Mercurio, SAC16 Mandalas & Fractales 3D y GOB16 Gobos Op-Art.',
    pool: 'WIZ_W4_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 376,
    palettes: [14, 16, 20, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W5_64',
    icon: '🔥',
    title: 'OLEADA 5: LÁSER, COSMOS, ARQ & HYT (64)',
    badge: 'OLEADA 5',
    desc: '64 estilos únicos x16: LAS16 Láser/Piro/LED, COS16 Cosmos & Vórtices, ARC16 Arquitectura Bronce y HYT16 Hiper-Túneles.',
    pool: 'WIZ_W5_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 440,
    palettes: [14, 18, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W6_64',
    icon: '🔊',
    title: 'OLEADA 6: AUDIO, ESFERAS, CRISTAL & BIO (64)',
    badge: 'OLEADA 6',
    desc: '64 estilos únicos x16: AUD16 Subwoofers/VU/Tesla, SPH16 Esferas Disco, POL16 Poliedros Cristal y ORG16 Micro/Bio.',
    pool: 'WIZ_W6_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 504,
    palettes: [16, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W7_64',
    icon: '🪩',
    title: 'OLEADA 7: DISCO, MATE 3D, EDGE & PLEXUS (64)',
    badge: 'OLEADA 7',
    desc: '64 estilos únicos x16: DSC16 Discoball Tech, DSP16 Muros Negro Mate 3D, EDG16 Esculturas Möbius/Wire y PLX16 Plexus 3D.',
    pool: 'WIZ_W7_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 568,
    palettes: [16, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W8_64',
    icon: '🕳️',
    title: 'OLEADA 8: BLANCO 3D, SYNTH, OP-ART & TRINCHERA (64)',
    badge: 'OLEADA 8',
    desc: '64 estilos únicos x16: WHT16 Mapping Blanco 3D, SYN16 Ciudades/PCB Cyber, DRK16 Op-Art B&W Moiré y WRM16 Wormholes/Trinchera.',
    pool: 'WIZ_W8_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 632,
    palettes: [14, 16, 20, 22, 25, 28]
  },
  {
    id: 'MEGA_PACK_W9_64',
    icon: '🛰️',
    title: 'OLEADA 9: GIMBAL, FRACTAL, MECHA & SQR (64)',
    badge: 'OLEADA 9',
    desc: '64 estilos únicos x16: GMB16 Giroscopios Cyber-Neon, FRX16 Nautilus/Fractales 3D, MCH16 Star War Gates y SQR16 Túneles Zafiro/Oro.',
    pool: 'WIZ_W9_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 696,
    palettes: [16, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W10_64',
    icon: '🪩',
    title: 'OLEADA 10: ORB LED, RUBÍ, EQ & TUNNEL (64)',
    badge: 'OLEADA 10',
    desc: '64 estilos únicos x16: ORB16 Matrices Esferas LED, RBG16 Trusses Rubí/ECG, EQX16 Esferas EQ y TUN16 Túneles Voxel/Telaraña.',
    pool: 'WIZ_W10_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 760,
    palettes: [14, 16, 20, 22, 25, 28]
  },
  {
    id: 'MEGA_PACK_W11_64',
    icon: '🕸️',
    title: 'OLEADA 11: OBSIDIANA, TRAZAS, TEMPLO & SEDA (64)',
    badge: 'OLEADA 11',
    desc: '64 estilos únicos x16: DKM16 Obsidiana Mate, TRC16 Fibra Óptica/Nudos, INT16 Templos Sagrados y RAD16 Seda Líquida/Rayos.',
    pool: 'WIZ_W11_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 824,
    palettes: [14, 16, 20, 22, 25, 28]
  },
  {
    id: 'MEGA_PACK_W12_64',
    icon: '⚡',
    title: 'OLEADA 12: BLINDERS, SPEED, CUERDAS & VJT2 (64)',
    badge: 'OLEADA 12',
    desc: '64 estilos únicos x16: FLX16 Blinders/City EQ, SPD16 Speed Tunnels, LNG16 String Theory y VJT16 Láseres Hielo Cian.',
    pool: 'WIZ_W12_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 888,
    palettes: [16, 20, 22, 24, 27, 28]
  },
  {
    id: 'MEGA_PACK_W13_64',
    icon: '🚀',
    title: 'OLEADA 13 FINAL: LIQUID, COSMOS, RADIANT & CYBER (64)',
    badge: 'OLEADA 13',
    desc: '64 estilos únicos x16: LIQ16 Esculturas Líquidas, CSM16 Galaxias/Nebulosas, RDN16 Radiación/Corazones y CYB16 Cyber Cubes Dark.',
    pool: 'WIZ_W13_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 952,
    palettes: [16, 18, 22, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W14_64',
    icon: '⚡',
    title: 'OLEADA 14: LASER STAGE, FERROFLUID, SURFACE MAP & SACRED (64)',
    badge: 'OLEADA 14',
    desc: '64 estilos únicos x16: LSR16 Abanicos Láser, FRF16 Ferrofluido/Cromo 3D, SRF16 Mapping Hex/Cubos y SCR16 Geometría Sagrada.',
    pool: 'WIZ_W14_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1016,
    palettes: [16, 20, 22, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W15_64',
    icon: '🌀',
    title: 'OLEADA 15: HYPER TUNNELS, NEON, CONSTELLATION & GOBO (64)',
    badge: 'OLEADA 15',
    desc: '64 estilos únicos x16: HTN16 Hiper-Túneles Sci-Fi, ELN16 Neón Eléctrico, CST16 Constelaciones HUD y GBO16 Gobos/Minimal.',
    pool: 'WIZ_W15_64',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1080,
    palettes: [16, 18, 20, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W16_19',
    icon: '🚀',
    title: 'OLEADAS 16–19: TÚNELES, STAGE, KALEIDO & RETRO (256)',
    badge: '256 PRO',
    desc: '256 loops 5★ x16: TNT16, STF16, VTX16, CHV16, MTR16, MOD16, PHN16, KLD16, ENF16, TMW16, PLY16, FTC16, BTM16, RTR16, RCS16 y VCT16.',
    pool: 'WIZ_W16_19',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1144,
    palettes: [16, 18, 20, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W20_23',
    icon: '💎',
    title: 'OLEADAS 20–23: TURBINAS, VITRALES, FRACTALES & NEURAL (256)',
    badge: '256 PRO',
    desc: '256 loops 5★ x16: LQD16, TRB16, PYR16, PCB16, GLS16, CRY16, SLK16, CMT16, FRC16, DUP16, PTN16, CBZ16, STL16, D7016, GLT16 y NRN16.',
    pool: 'WIZ_W20_23',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1400,
    palettes: [16, 18, 22, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W24_27',
    icon: '✨',
    title: 'OLEADAS 24–27: ORO, BOKEH, OCÉANO, SUBS & ILIUM (256)',
    badge: '256 PRO',
    desc: '256 loops 5★ x16: GLD16, BKH16, TRS16, AFT16, MCN16, OCN16, STRT16, IMP16, MLQ16, ORG216, RPL16, AMP16, BSK16, LBR16, ILR16 y CHK16.',
    pool: 'WIZ_W24_27',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1656,
    palettes: [14, 16, 20, 24, 27, 29]
  },
  {
    id: 'MEGA_PACK_W28_29',
    icon: '👑',
    title: 'OLEADAS 28–29: ESPEJOS, GALAXIAS, HEX & FINALE 2040 (128)',
    badge: 'FINALE 2040',
    desc: '128 loops 5★ showstopper: VJK16, MRR16, ENT16, SFT16, COS216, HEX216, WRP216 y FIN16 Corona 2000+.',
    pool: 'WIZ_W28_29',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.25,
    styleMode: 0,
    startGen: 1912,
    palettes: [14, 16, 20, 22, 27, 29]
  },
  {
    id: 'PACK_48_LOOPS_248',
    icon: '🔥',
    title: 'NUEVOS 48 ESTILOS VJ PACK (201-248)',
    badge: 'NUEVO 48',
    desc: 'Los 48 nuevos visuales extraídos de tu colección VJ: Relieve 3D real, Túneles Mecha/Tuberías, Plexus/Ferrofluido, Láseres Club, Bola Disco LED y Gobos/Pyro.',
    pool: 'WIZ_PACK48',
    mode: 'CLUB_DYNAMIC',
    triggerBars: 16,
    bpm: 126,
    speed: 0.26,
    styleMode: 0,
    startGen: 200,
    palettes: [16, 20, 22, 24, 25, 27, 28]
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

export const MACRO_DEFS = [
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

export const LFO_WAVES = ['OFF', 'SINE', 'TRI', 'PERLIN', 'STEP'];

export const AUTOPILOT_MODES = {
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

export const SUPER_BANKS = [
  { id: 'G_PRO', label: '★ PRO & ART', title: '★ PRO & ART (16): VISUAL LAB, SEDA 3D, CÁUSTICAS Y NEBULOSAS', color: '#ff9d00', banks: ['PRO', 'ART'] },
  { id: 'G_HOLO', label: '🌌 HOLO & 4K', title: '🌌 HOLO & REFLEJOS 4K (16): AFTERLIFE, PRYDZ, BOKEH Y CUBO LIMINAL', color: '#c084fc', banks: ['HOLO', 'FLX'] },
  { id: 'G_TUN', label: '🌀 TÚNELES 3D', title: '🌀 TÚNELES 3D (16): TÚNELES INFINITOS, TUBERÍAS NEÓN, TURBINA Y MECHA', color: '#f472b6', banks: ['TUN', 'TNL'] },
  { id: 'G_CYB', label: '✨ NEÓN & CYBER', title: '✨ NEÓN & CYBER (16): ESPEJOS INFINITOS, PORTALES STARGATE Y CROMO', color: '#67e8f9', banks: ['NEO', 'CYB'] },
  { id: 'G_LAS', label: '⚡ LÁSER & STAGE', title: '⚡ LÁSER & STAGE (16): ABANICOS LÁSER, MOVING HEADS, PCB Y SKYLINE 3D', color: '#34d399', banks: ['LAS', 'STG'] },
  { id: 'G_PRZ', label: '💎 PRISMAS & RELIEVE', title: '💎 PRISMAS & RELIEVE 3D (16): CUBOS BISELADOS, VOXEL, CRISTALES Y PISTONES', color: '#38bdf8', banks: ['PRZ', 'REL'] },
  { id: 'G_DOT', label: '🪩 PUNTOS & DISCO', title: '🪩 PUNTOS & DISCO LED (16): BOLA DISCO 3D, ESFERAS LED, PERLAS Y BOKEH', color: '#c084fc', banks: ['DOT', 'DSC'] },
  { id: 'G_SPK', label: '🎆 SPARKS & COMETAS', title: '🎆 SPARKS & COMETAS (16): CHISPAS 3D, FUEGO FRÍO, METEORITOS Y GALAXIA', color: '#fbbf24', banks: ['SPK', 'STR'] },
  { id: 'G_WAV', label: '🌊 ONDAS & PLEXUS', title: '🌊 ONDAS & PLEXUS (16): SEDA 3D, ESPECTRO, CUERDAS, PLEXUS Y FERROFLUIDO', color: '#2dd4bf', banks: ['WAV', 'FLW'] },
  { id: 'G_KLD', label: '🔥 MANDALA & PLASMA', title: '🔥 MANDALA & PLASMA (16): CALEIDOSCOPIOS, FLOR DE LA VIDA, PYRO Y GOBOS', color: '#fb923c', banks: ['KLD', 'VTX'] },
  { id: 'G_OPT', label: '👁️ ÓPTICO & HIPNO', title: '👁️ ÓPTICO & HIPNO (16): MOIRÉ, ESPIRALES, ESCHER, LABERINTOS Y FINALE 200', color: '#fda4af', banks: ['OPT', 'OPT2'] },
  { id: 'G_ARC', label: '🏛 ARQ & RIG LED', title: '🏛 ARQUITECTURA & RIG LED (16): BÓVEDAS, COLUMNAS, BLINDERS Y STAGE RIG', color: '#cbd5e1', banks: ['ARC', 'RIG'] },
  { id: 'G_PIX', label: '🎬 PIXABAY & 3D', title: '🎬 PIXABAY & OBJETOS 3D (16): SYNTHWAVE, MANDELBULB, CUBO Y GIROSCOPIO', color: '#facc15', banks: ['PIX', 'SPC'] },
  { id: 'G_FLT', label: '⏹ PLANOS & MINIMAL', title: '⏹ PLANOS & MINIMAL (16): GEOMETRÍA PLANA, CÁPSULAS, ARCOS Y ECLIPSES', color: '#94a3b8', banks: ['FLT', 'MIN'] },
  { id: 'G_GEO', label: '□ FORMAS & BARRIDOS', title: '□ FORMAS 2D & BARRIDOS (16): POLÍGONOS, BAUHAUS, PERSIANAS Y FLECHAS 3D', color: '#94a3b8', banks: ['GEO', 'KIN'] },
  { id: 'G_MOT', label: '◫ ESCENARIO', title: '◫ ESCENARIO (8+): CORTINAS, MARCO 4 ESQUINAS, CASCADA Y TÓTEM LED', color: '#94a3b8', banks: ['MOT'] },
  { id: 'G_HEX16', label: '⬢ HEX16 RELIEVE', title: '⬢ HEX16 RELIEVE 3D (16): PISTONES HEX, TEMPLO DORADO, ORIGAMI & CRISTALES', color: '#38bdf8', banks: ['HEX16'] },
  { id: 'G_WLP16', label: '🌀 WLP16 TÚNELES', title: '🌀 WLP16 TÚNELES (16): COMPUERTAS SCI-FI, VORONOI, WORMHOLES & BÓVEDAS', color: '#f472b6', banks: ['WLP16'] },
  { id: 'G_TLK16', label: '⚡ TLK16 CLUB HUD', title: '⚡ TLK16 CLUB HUD (16): LÁSERES TOOLKIT, RADAR, ESCUDO & GRIETAS LÁSER', color: '#34d399', banks: ['TLK16'] },
  { id: 'G_HYP16', label: '👁 HYP16 OP-ART', title: '👁 HYP16 OP-ART (16): PÉTALES CROMO, OJO ÓPTICO, DAMERO & FRACTALES', color: '#e879f9', banks: ['HYP16'] },
  { id: 'G_HUD16', label: '🛰 HUD16 SCI-FI', title: '🛰 HUD16 SCI-FI (16): RADAR ORBITAL, REACTORES, ICOSFERA & MOTORES MECHA', color: '#38bdf8', banks: ['HUD16'] },
  { id: 'G_EQ16', label: '📊 EQ16 AUDIO', title: '📊 EQ16 AUDIO (16): OSCILOSCOPIOS, CUBOS OBSIDIANA, TORRES EQ & LED MATRIX', color: '#f43f5e', banks: ['EQ16'] },
  { id: 'G_SCU16', label: '🧬 SCU16 TUBOS 3D', title: '🧬 SCU16 TUBOS 3D (16): GIROSCOPIO, CABLES TRENZADOS, CINTAS & VÉRTEBRAS', color: '#a855f7', banks: ['SCU16'] },
  { id: 'G_STR16', label: '⭐ STR16 ESTRELLAS', title: '⭐ STR16 ESTRELLAS (16): ESTRELLAS LED, GLOBO CONSTELACIÓN, CUEVAS & ORIGAMI', color: '#facc15', banks: ['STR16'] },
  { id: 'G_MAP16', label: '🧱 MAP16 RELIEVE 3D', title: '🧱 MAP16 RELIEVE 3D (16): PISTONES HEX, PRISMAS, ORIGAMI AZUL & OBSIDIANA', color: '#60a5fa', banks: ['MAP16'] },
  { id: 'G_FER16', label: '💧 FER16 FERROFLUID', title: '💧 FER16 FERROFLUIDO (16): MERCURIO 3D, METAL LÍQUIDO, CÁUSTICAS & BIOLUM', color: '#2dd4bf', banks: ['FER16'] },
  { id: 'G_SAC16', label: '🔯 SAC16 SAGRADA', title: '🔯 SAC16 SAGRADA (16): METATRÓN, SIERPINSKI, MENGER, MANDELBULB & ARPAS', color: '#f59e0b', banks: ['SAC16'] },
  { id: 'G_GOB16', label: '◐ GOB16 GOBO B&W', title: '◐ GOB16 GOBO B&W (16): OP-ART AJEDREZ 3D, GOBOS STENCIL, MINIMAL & PCB', color: '#e2e8f0', banks: ['GOB16'] },
  { id: 'G_LAS16', label: '🔥 LAS16 LÁSER/PYRO', title: '🔥 LAS16 LÁSER/PYRO (16): ABANICOS LÁSER FESTIVAL, PIROTECNIA & MUROS LED', color: '#22c55e', banks: ['LAS16'] },
  { id: 'G_COS16', label: '🌌 COS16 COSMOS', title: '🌌 COS16 COSMOS (16): ECLIPSE SOLAR, AGUJERO NEGRO, VÓRTICES & BOKEH', color: '#818cf8', banks: ['COS16'] },
  { id: 'G_ARC16', label: '🏛 ARC16 BRONCE 3D', title: '🏛 ARC16 BRONCE 3D (16): BÓVEDAS BRONCE, ARCOS TITANIO, SALAS & MONOLITOS', color: '#f59e0b', banks: ['ARC16'] },
  { id: 'G_HYT16', label: '🌀 HYT16 HIPER-TÚNEL', title: '🌀 HYT16 HIPER-TÚNEL (16): HIPER-ESPIRAL, VIDRIERA, PUERTAS TRANSFORMER & EQ', color: '#ec4899', banks: ['HYT16'] },
  { id: 'G_AUD16', label: '🔊 AUD16 SUB/TESLA', title: '🔊 AUD16 SUB/TESLA (16): SUBWOOFERS 3D, VU METERS ANALÓGICOS, ENGRANAJES & TESLA', color: '#ef4444', banks: ['AUD16'] },
  { id: 'G_SPH16', label: '🪩 SPH16 ESFERAS', title: '🪩 SPH16 ESFERAS (16): ESFERAS VIDRIERA, BOLA ESPEJO, RUBIK LED & GEODÉSICAS', color: '#38bdf8', banks: ['SPH16'] },
  { id: 'G_POL16', label: '💎 POL16 CRISTAL 3D', title: '💎 POL16 CRISTAL 3D (16): CUBO PLASMA, GIROSCOPIO, GLITCH X & PENTÁGONOS', color: '#a855f7', banks: ['POL16'] },
  { id: 'G_ORG16', label: '🧬 ORG16 MICRO/BIO', title: '🧬 ORG16 MICRO/BIO (16): ANÉMONAS BIOLUM, SINAPSIS 3D, CORAL & FILIGRANA', color: '#10b981', banks: ['ORG16'] },
  { id: 'G_DSC16', label: '🪩 DSC16 DISCOBALL', title: '🪩 DSC16 DISCOBALL (16): BOLAS DISCO LED, PRISMAS RGB, ANILLOS EQ & RAYOS', color: '#f472b6', banks: ['DSC16'] },
  { id: 'G_DSP16', label: '⬛ DSP16 RELIEVE MATE', title: '⬛ DSP16 RELIEVE MATE (16): MUROS OBSIDIANA, LADRILLOS, CRUCES & PANAL 3D', color: '#94a3b8', banks: ['DSP16'] },
  { id: 'G_EDG16', label: '🔺 EDG16 EDGE WIRE', title: '🔺 EDG16 EDGE WIRE (16): MÖBIUS 3D, OJO HORUS, CUBOS LÁSER & WIREFRAME', color: '#f43f5e', banks: ['EDG16'] },
  { id: 'G_PLX16', label: '🕸️ PLX16 PLEXUS 3D', title: '🕸️ PLX16 PLEXUS 3D (16): REDES NODALES, ICOSAEDROS, CONSTELACIONES & TOROS', color: '#38bdf8', banks: ['PLX16'] },
  { id: 'G_WHT16', label: '🏛️ WHT16 BLANCO 3D', title: '🏛️ WHT16 BLANCO 3D (16): MAPPING ALABASTRO, ZIGURAT BAUHAUS, ARCOS & ORO', color: '#f8fafc', banks: ['WHT16'] },
  { id: 'G_SYN16', label: '🏙️ SYN16 CYBER/PCB', title: '🏙️ SYN16 CYBER/PCB (16): VUELO PCB, METRÓPOLIS HOLO, ADN & CONDUCTOS', color: '#22d3ee', banks: ['SYN16'] },
  { id: 'G_DRK16', label: '🌀 DRK16 DARK ARTS', title: '🌀 DRK16 DARK ARTS (16): MOIRÉ B&W, ESPIRALES ÓPTICAS, DAMERO & ESCHER', color: '#e2e8f0', banks: ['DRK16'] },
  { id: 'G_WRM16', label: '🕳️ WRM16 WORMHOLE', title: '🕳️ WRM16 WORMHOLE (16): TRINCHERA ESTRELLA MUERTE, EVENT HORIZON & VECTOR HUD', color: '#fb923c', banks: ['WRM16'] },
  { id: 'G_GMB16', label: '🟣 GMB16 GIMBAL', title: '🟣 GMB16 GIMBAL (16): GIROSCOPIOS MAGENTA/CIAN, CUBOS ANIDADOS & ESFERAS CORTADAS', color: '#e879f9', banks: ['GMB16'] },
  { id: 'G_FRX16', label: '🐚 FRX16 FRACTALES', title: '🐚 FRX16 FRACTALES (16): NAUTILUS ORO/NEÓN, HELECHO C4D, CIUDADELA & TURBINA', color: '#f59e0b', banks: ['FRX16'] },
  { id: 'G_MCH16', label: '⚙️ MCH16 MECHA GATE', title: '⚙️ MCH16 MECHA GATE (16): PISTONES, STAR WAR GATE, PÚLSAR CARMESÍ & METABALLS', color: '#38bdf8', banks: ['MCH16'] },
  { id: 'G_SQR16', label: '🟦 SQR16 SQUARED', title: '🟦 SQR16 SQUARED (16): TÚNELES CUADRADOS ORO, RETRO SPIRAL & LÁSER ZAFIRO', color: '#facc15', banks: ['SQR16'] },
  { id: 'G_ORB16', label: '✨ ORB16 MATRIZ LED', title: '✨ ORB16 MATRIZ LED (16): ESFERAS LED ESPECULARES, AUTOPISTA VERDE & STAGE CURVO', color: '#34d399', banks: ['ORB16'] },
  { id: 'G_RBG16', label: '❤️ RBG16 TRUSS RUBÍ', title: '❤️ RBG16 TRUSS RUBÍ (16): TRUSSES CRISTAL ROJO, CORAZÓN ECG, SUBWOOFERS & TECHO', color: '#f43f5e', banks: ['RBG16'] },
  { id: 'G_EQX16', label: '📊 EQX16 EQ & ☆', title: '📊 EQX16 EQ & ESTRELLAS (16): ESFERA DISCO EQ, OLA PERLAS ROSA & CONSTELACIONES', color: '#a855f7', banks: ['EQX16'] },
  { id: 'G_TUN16', label: '🕳 TUN16 TUNNEL 3D', title: '🕳 TUN16 TUNNEL 3D (16): TÚNELES VOXEL CIAN, CIRCUITOS NEÓN & TELARAÑA GEODÉSICA', color: '#22d3ee', banks: ['TUN16'] },
  { id: 'G_DKM16', label: '🖤 DKM16 DARK MATTERS', title: '🖤 DKM16 DARK MATTERS (16): FIBRA CARBONO, BRUTALISMO VERDE NEÓN & NEO-GLITCH', color: '#94a3b8', banks: ['DKM16'] },
  { id: 'G_TRC16', label: '〰️ TRC16 TRACERS 3D', title: '〰️ TRC16 TRACERS 3D (16): FIBRA ÓPTICA, CROMO TRENZADO, CHAKRA & NUDOS LISSAJOUS', color: '#f472b6', banks: ['TRC16'] },
  { id: 'G_INT16', label: '⛩️ INT16 TEMPLOS 3D', title: '⛩️ INT16 TEMPLOS 3D (16): MANDALAS ESMERALDA/RUBÍ, LOTO ORO & CINTAS BOKEH', color: '#fbbf24', banks: ['INT16'] },
  { id: 'G_RAD16', label: '🌅 RAD16 SEDA/RAYOS', title: '🌅 RAD16 SEDA/RAYOS (16): SEDA LÍQUIDA 3D, HACES ABISALES, CRISSX & LUZ DORADA', color: '#fb923c', banks: ['RAD16'] },
  { id: 'G_FLX16', label: '🎛️ FLX16 STAGE/CITY EQ', title: '🎛️ FLX16 STAGE/CITY EQ (16): BLINDERS TUNGSTENO, VÚMETROS HARDWARE & CITY EQ', color: '#f59e0b', banks: ['FLX16'] },
  { id: 'G_SPD16', label: '🚀 SPD16 SPEED TUNNEL', title: '🚀 SPD16 SPEED TUNNEL (16): CRISTALES CHRYSALIDS, HEXONYX ORO, DOMO & COPO', color: '#a855f7', banks: ['SPD16'] },
  { id: 'G_LNG16', label: '🎻 LNG16 STRING THEORY', title: '🎻 LNG16 STRING THEORY (16): CURVAS ARMÓNICAS, ARPAS NEÓN, MANIC & TUBOS PLASMA', color: '#4ade80', banks: ['LNG16'] },
  { id: 'G_VJT16', label: '❄️ VJT16 TOOLKIT 2', title: '❄️ VJT16 TOOLKIT 2 (16): HACES HIELO CIAN, CRIO HEX, MOTOR FUTURO & SAWBLADES', color: '#38bdf8', banks: ['VJT16'] },
  { id: 'G_LIQ16', label: '💧 LIQ16 LIQUID 3D', title: '💧 LIQ16 LIQUID 3D (16): GEL SUBMARINO, ONDAS NEÓN, MIEL ORO & ESCULTURAS GLOSSY', color: '#22d3ee', banks: ['LIQ16'] },
  { id: 'G_CSM16', label: '🌌 CSM16 COSMOS NEBULA', title: '🌌 CSM16 COSMOS NEBULA (16): COMETAS, NEBULOSA ÁGUILA/HÉLICE, AGUJEROS NEGROS & HYPERWARP', color: '#a855f7', banks: ['CSM16'] },
  { id: 'G_RDN16', label: '☢️ RDN16 RADIANT & HEARTS', title: '☢️ RDN16 RADIANT & HEARTS (16): MUROS VERDES RADIACIÓN, BOKEH, CRISTAL BIO & CORAZONES 3D', color: '#84cc16', banks: ['RDN16'] },
  { id: 'G_CYB16', label: '🖤 CYB16 BLACK CYBER', title: '🖤 CYB16 BLACK CYBER (16): CUBOS NEÓN OBSIDIANA, ANTIMATERIA, MATRIZ & PUZZLE MONOLITOS', color: '#f43f5e', banks: ['CYB16'] },
  { id: 'G_LSR16', label: '⚡ LSR16 LASER STAGE', title: '⚡ LSR16 LASER STAGE (16): ABANICOS LÁSER, CRUCES PRISMA, HORIZONTE RGB & TRIBEAMS', color: '#10b981', banks: ['LSR16'] },
  { id: 'G_FRF16', label: '🧲 FRF16 FERROFLUID 3D', title: '🧲 FRF16 FERROFLUID 3D (16): CROMO LÍQUIDO, PICOS KURMIR, MERCURIO & ESPIRAL GREEBLE', color: '#94a3b8', banks: ['FRF16'] },
  { id: 'G_SRF16', label: '🧱 SRF16 SURFACE MAP', title: '🧱 SRF16 SURFACE MAP (16): OLAS HEX 3D, ORIGAMI FLIP, MAGMA & PORTALES SUPERVIBE', color: '#3b82f6', banks: ['SRF16'] },
  { id: 'G_SCR16', label: '🔯 SCR16 SACRED MANDALA', title: '🔯 SCR16 SACRED MANDALA (16): METATRÓN, FLOR DE LA VIDA, MERKABA 3D & VIDRIERAS HEX', color: '#eab308', banks: ['SCR16'] },
  { id: 'G_HTN16', label: '🌀 HTN16 HYPER TUNNEL', title: '🌀 HTN16 HYPER TUNNEL (16): IRIS TRANSFORMER, EQ DORADO, VÓRTICE LAVA & HUD TÁCTICO', color: '#06b6d4', banks: ['HTN16'] },
  { id: 'G_ELN16', label: '⚡ ELN16 ELECTRIC NEON', title: '⚡ ELN16 ELECTRIC NEON (16): CINTAS PLASMA, CUBOS DISCO, DIPOLO & ÓRBITAS CROMO', color: '#ec4899', banks: ['ELN16'] },
  { id: 'G_CST16', label: '🛰️ CST16 CONSTELLATION', title: '🛰️ CST16 CONSTELLATION (16): MARCOS HUD CIAN-MAGENTA, PLEXUS 3D & ORBES EQ', color: '#2dd4bf', banks: ['CST16'] },
  { id: 'G_GBO16', label: '🎞️ GBO16 GOBO & MINIMAL', title: '🎞️ GBO16 GOBO & MINIMAL (16): OBTURADORES ÓPTICOS, MANDALAS, MINIMAL & STACK', color: '#f8fafc', banks: ['GBO16'] },
  { id: 'G_TNT16', label: '💎 TNT16 TUNNEL TECH', title: '💎 TNT16 TUNNEL TECH (16): VITRALES DIAMANTE, GIRO TURBO & HEX LED', color: '#38bdf8', banks: ['TNT16'] },
  { id: 'G_STF16', label: '🎛️ STF16 STAGE FLASH', title: '🎛️ STF16 STAGE FLASH (16): MUROS CHEVRON LED & ROMBOS ESCÉNICOS', color: '#a855f7', banks: ['STF16'] },
  { id: 'G_VTX16', label: '🌪️ VTX16 PLASMA VORTEX', title: '🌪️ VTX16 PLASMA VORTEX (16): VÓRTICES CROMO, MAGMA & OJO CÓSMICO', color: '#f43f5e', banks: ['VTX16'] },
  { id: 'G_CHV16', label: '⚡ CHV16 CHEVRON RIG', title: '⚡ CHV16 CHEVRON RIG (16): BÓVEDAS CHEVRON, PUENTES LÁSER & COMPÁS LED', color: '#22c55e', banks: ['CHV16'] },
  { id: 'G_MTR16', label: '🏙️ MTR16 METROPOLIS', title: '🏙️ MTR16 METROPOLIS (16): TÚNELES URBANOS, CAÑONES NEÓN & RASCACIELOS', color: '#ef4444', banks: ['MTR16'] },
  { id: 'G_MOD16', label: '🌊 MOD16 SURFACE EQ', title: '🌊 MOD16 SURFACE EQ (16): ONDAS ESPECTRO, CRESTAS SONORAS & MODULACIÓN', color: '#06b6d4', banks: ['MOD16'] },
  { id: 'G_PHN16', label: '❄️ PHN16 PHOTON TRAIL', title: '❄️ PHN16 PHOTON TRAIL (16): COPO FOTÓN, FLOR NEÓN & ROTOR HEX', color: '#818cf8', banks: ['PHN16'] },
  { id: 'G_KLD16', label: '🔮 KLD16 CRYSTAL KLD', title: '🔮 KLD16 CRYSTAL KLD (16): CALEIDOSCOPIOS BISELADOS, RUBÍ & PRISMA REAL', color: '#f59e0b', banks: ['KLD16'] },
  { id: 'G_ENF16', label: '✨ ENF16 ENERGY FLOW', title: '✨ ENF16 ENERGY FLOW (16): ESPIRALES PLATA, CINTAS CROMO & MERCURIO', color: '#2dd4bf', banks: ['ENF16'] },
  { id: 'G_TMW16', label: '⏱️ TMW16 TIME WARP', title: '⏱️ TMW16 TIME WARP (16): SALTO TEMPORAL, CRONO TÚNEL & PULSO LUZ', color: '#ec4899', banks: ['TMW16'] },
  { id: 'G_PLY16', label: '🔷 PLY16 POLYFLOW 3D', title: '🔷 PLY16 POLYFLOW 3D (16): ALFOMBRA CRISTAL, FACETAS NEÓN & PRISMA', color: '#10b981', banks: ['PLY16'] },
  { id: 'G_FTC16', label: '🌆 FTC16 FUTURE CITY', title: '🌆 FTC16 FUTURE CITY (16): BULEVAR HEX, TORRES CIAN & ARCO CYBER', color: '#0ea5e9', banks: ['FTC16'] },
  { id: 'G_BTM16', label: '🥁 BTM16 BEAT MECH', title: '🥁 BTM16 BEAT MECH (16): SALA EQ, PULSO BAJO & MOTOR RÍTMICO', color: '#fb923c', banks: ['BTM16'] },
  { id: 'G_RTR16', label: '🌅 RTR16 RETRO 80S', title: '🌅 RTR16 RETRO 80S (16): HORIZONTE SYNTHWAVE, SOL & CARRIL NEÓN', color: '#e879f9', banks: ['RTR16'] },
  { id: 'G_RCS16', label: '♾️ RCS16 RECURSIVE', title: '♾️ RCS16 RECURSIVE (16): ABISMO ANIDADO, BUCLE INFINITO & GIRO AXIAL', color: '#eab308', banks: ['RCS16'] },
  { id: 'G_VCT16', label: '🛰️ VCT16 VECTOR TECH', title: '🛰️ VCT16 VECTOR TECH (16): TRINCHERA HUD, TELEMETRÍA & LÁSER', color: '#3b82f6', banks: ['VCT16'] },
  { id: 'G_LQD16', label: '💧 LQD16 LIQUID 8', title: '💧 LQD16 LIQUID 8 (16): BIOLUM ABISAL, SEDA ACUÁTICA & CÁUSTICA 3D', color: '#06b6d4', banks: ['LQD16'] },
  { id: 'G_TRB16', label: '🌀 TRB16 TURBINE HUD', title: '🌀 TRB16 TURBINE HUD (16): TURBINAS IRIS, ROTOR SCI-FI & ANILLO JET', color: '#38bdf8', banks: ['TRB16'] },
  { id: 'G_PYR16', label: '🔥 PYR16 PYRO CHAMBER', title: '🔥 PYR16 PYRO CHAMBER (16): CÁMARA FUEGO, TORMENTA BRASA & SOL ÍGNEO', color: '#f97316', banks: ['PYR16'] },
  { id: 'G_PCB16', label: '🟩 PCB16 CIRCUIT 3D', title: '🟩 PCB16 CIRCUIT 3D (16): PLACA COBALTO, BUS DE DATOS & PUNTOS VÍA', color: '#4ade80', banks: ['PCB16'] },
  { id: 'G_GLS16', label: '🪟 GLS16 STAINED GLASS', title: '🪟 GLS16 STAINED GLASS (16): VITRAL GÓTICO, ROMBO CRISTAL & CATEDRAL', color: '#c084fc', banks: ['GLS16'] },
  { id: 'G_CRY16', label: '💎 CRY16 CRYSTAL CAVE', title: '💎 CRY16 CRYSTAL CAVE (16): GRUTA CRISTAL, ESQUIRLAS 3D & DIAMANTE', color: '#60a5fa', banks: ['CRY16'] },
  { id: 'G_SLK16', label: '🎀 SLK16 SILK FILIGREE', title: '🎀 SLK16 SILK FILIGREE (16): FILIGRANA 3D, LAZOS & VELO ARMÓNICO', color: '#f472b6', banks: ['SLK16'] },
  { id: 'G_CMT16', label: '✳️ CMT16 CYMATICS', title: '✳️ CMT16 CYMATICS (16): ONDA ESTACIONARIA, COPO SAGRADO & MANDALA', color: '#22d3ee', banks: ['CMT16'] },
  { id: 'G_FRC16', label: '🧬 FRC16 FRACTAL TRAP', title: '🧬 FRC16 FRACTAL TRAP (16): ÓRBITA JULIA, TÚNEL FRACTAL & TRAMPA LUZ', color: '#a855f7', banks: ['FRC16'] },
  { id: 'G_DUP16', label: '🔄 DUP16 DUPLICAXION', title: '🔄 DUP16 DUPLICAXION (16): GIROSCOPIO 3D, ANILLOS DOBLES & HEX MÚLTIPLE', color: '#facc15', banks: ['DUP16'] },
  { id: 'G_PTN16', label: '🧩 PTN16 PATTERN TECH', title: '🧩 PTN16 PATTERN TECH (16): MOSAICO ESCHER, BALDOSA NEÓN & TRAMA TECH', color: '#fb7185', banks: ['PTN16'] },
  { id: 'G_CBZ16', label: '🧊 CBZ16 CUBIZM VOXEL', title: '🧊 CBZ16 CUBIZM VOXEL (16): CAÑÓN VOXEL, BLOQUES BISEL & PILA LUZ', color: '#84cc16', banks: ['CBZ16'] },
  { id: 'G_STL16', label: '🌌 STL16 STELLARIS', title: '🌌 STL16 STELLARIS (16): DISCO ACRECIÓN, NEBULOSA VELO & SUPERNOVA', color: '#6366f1', banks: ['STL16'] },
  { id: 'G_D7016', label: '🪩 D7016 DISCO 70S', title: '🪩 D7016 DISCO 70S (16): SALA ESPEJO, PISTA NEÓN & REFLEJO DISCO', color: '#f43f5e', banks: ['D7016'] },
  { id: 'G_GLT16', label: '📡 GLT16 GLITCH DATA', title: '📡 GLT16 GLITCH DATA (16): PASILLO DATA, SEÑAL RGB & PULSO CYBER', color: '#fb923c', banks: ['GLT16'] },
  { id: 'G_NRN16', label: '🧠 NRN16 NEURAL NET', title: '🧠 NRN16 NEURAL NET (16): RED SINÁPTICA, AUTOPISTA AXÓN & NODO BIO', color: '#14b8a6', banks: ['NRN16'] },
  { id: 'G_GLD16', label: '🏆 GLD16 GOLD LUXURY', title: '🏆 GLD16 GOLD LUXURY (16): TÚNEL DORADO, FIBONACCI ORO & CORONA LUZ', color: '#f59e0b', banks: ['GLD16'] },
  { id: 'G_BKH16', label: '✨ BKH16 BOKEH SPIRAL', title: '✨ BKH16 BOKEH SPIRAL (16): ESPIRAL BOKEH, HALO PERLAS & HÉLICE', color: '#c084fc', banks: ['BKH16'] },
  { id: 'G_TRS16', label: '🏗️ TRS16 STAGE TRUSS', title: '🏗️ TRS16 STAGE TRUSS (16): JAULA TRUSS, ARCO CABEZA & TORRE LÁSER', color: '#38bdf8', banks: ['TRS16'] },
  { id: 'G_AFT16', label: '🌤️ AFT16 AFTERGLOW', title: '🌤️ AFT16 AFTERGLOW (16): RESPLANDOR, CÁMARA CALOR & CENTRO LUZ', color: '#fb923c', banks: ['AFT16'] },
  { id: 'G_MCN16', label: '⚙️ MCN16 MECHANOID', title: '⚙️ MCN16 MECHANOID (16): IRIS HIDRÁULICO, COMPUERTA 3D & ENGRANAJE', color: '#60a5fa', banks: ['MCN16'] },
  { id: 'G_OCN16', label: '🌊 OCN16 OCEAN VAULT', title: '🌊 OCN16 OCEAN VAULT (16): CÚPULA MARINA, TURQUESA 3D & CORRIENTE', color: '#2dd4bf', banks: ['OCN16'] },
  { id: 'G_STRT16', label: '🌠 STRT16 STRATOSPHERE', title: '🌠 STRT16 STRATOSPHERE (16): CORREDOR LUZ, PISTA SUPERSON & HAZ', color: '#3b82f6', banks: ['STRT16'] },
  { id: 'G_IMP16', label: '💥 IMP16 IMPAKT SHOCK', title: '💥 IMP16 IMPAKT SHOCK (16): ONDA CHOQUE, ANILLO BLAST & ESTALLIDO', color: '#f43f5e', banks: ['IMP16'] },
  { id: 'G_MLQ16', label: '⚛️ MLQ16 MOLEQULAR', title: '⚛️ MLQ16 MOLEQULAR (16): ÓRBITA ATÓMICA, RED CRISTAL & PROTÓN 3D', color: '#34d399', banks: ['MLQ16'] },
  { id: 'G_ORG216', label: '📄 ORG216 ORIGAMI 3D', title: '📄 ORG216 ORIGAMI 3D (16): ORIGAMI CHEVRON, PLIEGUE & BÓVEDA FACETA', color: '#e879f9', banks: ['ORG216'] },
  { id: 'G_RPL16', label: '🫧 RPL16 RIPPLE OCEAN', title: '🫧 RPL16 RIPPLE OCEAN (16): OCÉANO ONDAS, ESPEJO LÍQUIDO & PULSO', color: '#818cf8', banks: ['RPL16'] },
  { id: 'G_AMP16', label: '🫧 AMP16 AMORPHIX', title: '🫧 AMP16 AMORPHIX (16): BÓVEDA ORGÁNICA, PULSO BIO 3D & CORAL', color: '#4ade80', banks: ['AMP16'] },
  { id: 'G_BSK16', label: '🔊 BSK16 BASS KICK', title: '🔊 BSK16 BASS KICK (16): MURO SUBWOOFER, MATRIZ VU 3D & BOMBOS LED', color: '#ef4444', banks: ['BSK16'] },
  { id: 'G_LBR16', label: '🖌️ LBR16 LIGHT BRUSH', title: '🖌️ LBR16 LIGHT BRUSH (16): CALIGRAFÍA LUZ, TRAZO NEÓN & ANILLO', color: '#f472b6', banks: ['LBR16'] },
  { id: 'G_ILR16', label: '🚄 ILR16 ILIUM RAIL', title: '🚄 ILR16 ILIUM RAIL (16): RAÍL ILIUM, PUERTA TURBO & PASAJE VELOZ', color: '#22d3ee', banks: ['ILR16'] },
  { id: 'G_CHK16', label: '🪷 CHK16 CHAKRA LOTUS', title: '🪷 CHK16 CHAKRA LOTUS (16): LOTO CHAKRA, TEMPLO PRISMA & AURA COLOR', color: '#eab308', banks: ['CHK16'] },
  { id: 'G_VJK16', label: '🎛️ VJK16 TOOLKIT 1', title: '🎛️ VJK16 TOOLKIT 1 (16): MALLA DEFORM, ROMBOS REBOTE & SALA LÍNEA', color: '#38bdf8', banks: ['VJK16'] },
  { id: 'G_MRR16', label: '🪞 MRR16 MIRROR ROOM', title: '🪞 MRR16 MIRROR ROOM (16): SALA ESPEJOS, PLACAS CROMO & INFINITO', color: '#cbd5e1', banks: ['MRR16'] },
  { id: 'G_ENT16', label: '🕸️ ENT16 ENTANGLED', title: '🕸️ ENT16 ENTANGLED (16): HILOS CUÁNTICOS, RED TRENZADA & MALLA', color: '#2dd4bf', banks: ['ENT16'] },
  { id: 'G_SFT16', label: '💠 SFT16 DIAMOND RIG', title: '💠 SFT16 DIAMOND RIG (16): TORRE ROMBOS, ESTACA CRISTAL & MARCO LED', color: '#e879f9', banks: ['SFT16'] },
  { id: 'G_COS216', label: '🌠 COS216 GALAXY WARP', title: '🌠 COS216 GALAXY WARP (16): GALAXIA GIRO, POZO GRAVEDAD & COSMOS', color: '#818cf8', banks: ['COS216'] },
  { id: 'G_HEX216', label: '⬡ HEX216 HEX RADIOS', title: '⬡ HEX216 HEX RADIOS (16): PANAL RADIOS, HEX EXTRUIDO & ORO-HEX 3D', color: '#22d3ee', banks: ['HEX216'] },
  { id: 'G_WRP216', label: '🕳️ WRP216 HYPER WARP', title: '🕳️ WRP216 HYPER WARP (16): COSENO WARP, AGUJERO LUZ & PASO HIPER', color: '#fb7185', banks: ['WRP216'] },
  { id: 'G_FIN16', label: '👑 FIN16 2000 FINALE', title: '👑 FIN16 2000 FINALE (16): CORONA 2000, TITÁN HEX, SUPERNOVA & APOTEOSIS', color: '#fbbf24', banks: ['FIN16'] }
];

export const DIRECT_PALETTE_IDS = [0, 3, 4, 6, 7, 17, 16, 1];

export function getResolvedBankGroups() {
  const mappedBanks = new Set();
  const groups = [];
  for (const sb of SUPER_BANKS) {
    sb.banks.forEach((b) => mappedBanks.add(b));
    const gens = [];
    for (const b of sb.banks) {
      for (const g of GENERATORS) {
        if (g.bank === b) gens.push(g);
      }
    }
    if (gens.length > 0) {
      groups.push({ ...sb, generators: gens });
    }
  }
  const unmapped = GENERATORS.filter((g) => !mappedBanks.has(g.bank));
  for (let i = 0; i < unmapped.length; i += 16) {
    const chunk = unmapped.slice(i, i + 16);
    const num = Math.floor(i / 16) + 1;
    const extraBanks = Array.from(new Set(chunk.map((g) => g.bank)));
    groups.push({
      id: `G_NEW_${num}`,
      label: `🆕 NUEVOS #${num}`,
      title: `🆕 NUEVOS #${num} (${chunk.length}): ${extraBanks.join(' + ')}`,
      color: '#38bdf8',
      banks: extraBanks,
      generators: chunk
    });
  }
  return groups;
}

export function resolveSuperBankId(bankOrGroupId) {
  const key = String(bankOrGroupId || '');
  const groups = getResolvedBankGroups();
  if (groups.some((g) => g.id === key)) return key;
  const parent = groups.find((g) => g.banks.includes(key));
  return parent ? parent.id : 'G_PRO';
}

export function getGeneratorsForBankOrGroup(key) {
  const k = String(key || '');
  const groups = getResolvedBankGroups();
  const grp = groups.find((g) => g.id === k);
  if (grp) return grp.generators;
  return GENERATORS.filter((g) => g.bank === k);
}

export const BAR_STEP_OPTIONS = [0, 1, 4, 8, 16];

export const BAR_STEP_SEQUENCES = {
  speed:      [0.18, 0.46, 0.24, 0.62, 0.16, 0.36],
  scale:      [0.14, 0.58, 0.26, 0.80, 0.18, 0.44],
  complexity: [0.16, 0.54, 0.26, 0.72, 0.20, 0.42],
  thickness:  [0.18, 0.68, 0.32, 0.84, 0.24, 0.52],
  rotation:   [0.00, 0.25, 0.50, 0.75, 0.125, 0.875],
  chaos:      [0.04, 0.42, 0.15, 0.64, 0.08, 0.32],
  strobe:     [0.00, 0.00, 0.00, 0.30],
  colorShift: [0.08, 0.45, 0.20, 0.68]
};

export function createInitialState() {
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
    bgFillMode: 5,            // 0: Auto Variado, 1: Colores Reales, 2: Líneas+Degradado, 3: Cuadros, 4: Acuarela/Seda, 5: Negro Puro LED
    bgFillAutoResolved: 5,    // Fondo seguro por defecto: Negro Puro LED (sin figuras pegadas detrás)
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
      paused: false,          // Pausa real del vídeo en el fotograma actual
      audioEnabled: false,    // Sacar audio del vídeo por el PC / proyector
      audioVolume: 1.0,       // Volumen del vídeo (0.0 .. 1.0)
      replaySeq: 0,           // Sube para reiniciar el vídeo actual desde 0:00
      cameraId: '',
      version: 0
    },
    signage: {
      enabled: false,         // true = Modo Kiosco Publicidad (arranca solo al encender el Mini-PC)
      vjBackground: false,    // false = Fondo Negro puro | true = Loops VJ detrás de PNGs transparentes
      manualMode: false,      // true = Presentación Manual (fotos fijas, vídeos se pausan al terminar)
      audioEnabled: false,    // true = Sacar audio de los vídeos de Publicidad/Presentación
      audioVolume: 1.0,       // Volumen del audio de vídeo (0.0 .. 1.0)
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
      videoEnded: false,      // true cuando un vídeo en modo manual llegó al final y está en pausa
      videoTime: 0,           // Segundo actual del vídeo
      videoDuration: 0,       // Duración total del vídeo en segundos
      currentKind: '',        // 'video' | 'image' | 'gif'
      audioBlocked: false,    // true si el navegador bloqueó autoplay con sonido hasta hacer 1 clic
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
      paused: false,          // Pausa real del vídeo en el fotograma actual
      audioEnabled: false,    // Sacar audio del vídeo por el PC / proyector
      audioVolume: 1.0,       // Volumen del vídeo (0.0 .. 1.0)
      replaySeq: 0,           // Sube para reiniciar el vídeo actual desde 0:00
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
    activeBankTab: 'G_PRO',   // Arranca en el súper-banco 'G_PRO' (16 loops PRO & ART)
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

    // Valoraciones del Modo Cata (cargadas desde /api/loop-ratings al iniciar)
    loopRatings: {},
    onlyTopRatedFilter: false,
    minRatingFilter: 0,       // 0 = Todos (sin ❌), 3 = Solo 3-5★, 4 = Solo 4-5★, 5 = Solo 5★ TOP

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
      loopsInCurrentLap: 1,    // Posición del loop actual dentro de la vuelta (ej. 1 / 8 o 1 / 568)
      lapTotalLoops: 2040,      // Total de loops en la vuelta actual (2040 en modo ALL)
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
