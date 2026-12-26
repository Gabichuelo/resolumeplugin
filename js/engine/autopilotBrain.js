/**
 * AETHER-VJ: 8-Hour Autonomous State Machine ("THE AUTOPILOT BRAIN"),
 * Master BPM Rhythm Clock & 8-Channel Multi-Wave LFO Modulator.
 */

import {
  GENERATORS,
  MACRO_DEFS,
  AUTOPILOT_MODES,
  SHAPE_MODES,
  STYLE_MODES,
  SWEEP_MODES,
  WEIGHT_MODES,
  EFFECT_3D_MODES,
  LOGO_FX_MODES,
  TEXT_FX_MODES,
  MEDIA_FX_MODES,
  BAR_STEP_SEQUENCES,
  CURATED_ART_LOOKS,
  WIZARD_PRESETS,
  getGeneratorsForBankOrGroup
} from '../state.js';
import { PALETTES } from '../palettes.js';

const MORPH_FX_KEYS = ['kaleidoscope', 'rgbShift', 'feedback', 'glitch', 'pixelate'];

function smooth01(t) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

export class AutopilotBrain {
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
   * Devuelve la lista de IDs base de loops según la familia seleccionada en el Piloto Automático
   */
  _getBaseAllowedGenerators() {
    const bankPool = this.state.autopilotBankPool || 'ALL';
    const WIZ_POOLS = {
      WIZ_TECHNO: [50, 55, 57, 58, 60, 68, 69, 70, 72, 73, 74, 76, 77, 79, 80, 81, 82, 84, 85, 87, 88, 89, 90, 94, 95, 96, 97, 98, 99, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 113, 117, 118, 119, 120, 122, 128, 129, 130, 136, 137, 138, 140, 141, 184, 185, 188, 191, 53, 52, 24, 25, 27, 29, 0, 2, 6, 9, 12, 46, 47],
      WIZ_COLOR:  [48, 49, 51, 54, 64, 65, 66, 67, 70, 71, 72, 75, 78, 79, 80, 82, 86, 90, 92, 93, 96, 100, 101, 102, 103, 112, 113, 114, 115, 116, 118, 119, 144, 145, 146, 147, 148, 149, 150, 151, 168, 170, 176, 177, 178, 199, 4, 5, 7, 16, 17, 18, 22, 26, 30, 31, 40, 45],
      WIZ_CHILL:  [48, 51, 52, 56, 61, 62, 64, 65, 66, 91, 92, 94, 97, 99, 100, 101, 105, 106, 108, 114, 115, 116, 117, 152, 153, 154, 162, 164, 166, 168, 171, 178, 32, 33, 34, 35, 36, 37, 38, 39, 17, 20, 23, 41, 42],
      WIZ_LOGO:   [41, 40, 45, 47, 48, 50, 52, 57, 58, 104, 105, 107, 109, 121, 126, 143, 159, 185, 32, 33, 37, 0, 1, 18, 21, 24, 29],
      WIZ_LINES_BEAT: [2, 8, 9, 10, 13, 14, 15, 19, 104, 105, 106, 107, 108, 109, 110, 111, 122, 126, 130, 141, 172],
      WIZ_NEON_LASER: [120, 121, 122, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 138, 139, 140, 141, 142, 143],
      WIZ_DOTS_SPARKS: [112, 113, 114, 115, 116, 117, 118, 119, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163, 164, 165, 166, 167],
      WIZ_PRISMS_KLD: [144, 145, 146, 147, 148, 149, 150, 151, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199],
      WIZ_PACK48: Array.from({ length: 48 }, (_, i) => 200 + i),
      WIZ_MEGA64: Array.from({ length: 64 }, (_, i) => 248 + i),
      WIZ_W3_64: Array.from({ length: 64 }, (_, i) => 312 + i),
      WIZ_W4_64: Array.from({ length: 64 }, (_, i) => 376 + i),
      WIZ_W5_64: Array.from({ length: 64 }, (_, i) => 440 + i),
      WIZ_W6_64: Array.from({ length: 64 }, (_, i) => 504 + i),
      WIZ_W7_64: Array.from({ length: 64 }, (_, i) => 568 + i),
      WIZ_W8_64: Array.from({ length: 64 }, (_, i) => 632 + i),
      WIZ_W9_64: Array.from({ length: 64 }, (_, i) => 696 + i),
      WIZ_W10_64: Array.from({ length: 64 }, (_, i) => 760 + i),
      WIZ_W11_64: Array.from({ length: 64 }, (_, i) => 824 + i),
      WIZ_W12_64: Array.from({ length: 64 }, (_, i) => 888 + i),
      WIZ_W13_64: Array.from({ length: 64 }, (_, i) => 952 + i),
      WIZ_W14_64: Array.from({ length: 64 }, (_, i) => 1016 + i),
      WIZ_W15_64: Array.from({ length: 64 }, (_, i) => 1080 + i),
      WIZ_W16_19: Array.from({ length: 256 }, (_, i) => 1144 + i),
      WIZ_W20_23: Array.from({ length: 256 }, (_, i) => 1400 + i),
      WIZ_W24_27: Array.from({ length: 256 }, (_, i) => 1656 + i),
      WIZ_W28_29: Array.from({ length: 128 }, (_, i) => 1912 + i)
    };
    const EXTRA_STUDIO_BANKS = new Set([
      'NEO', 'LAS', 'CYB', 'PRZ', 'DOT', 'STR', 'WAV', 'KLD', 'ARC', 'OPT2',
      'REL', 'TNL', 'FLW', 'STG', 'DSC', 'VTX',
      'HEX16', 'WLP16', 'TLK16', 'HYP16',
      'HUD16', 'EQ16', 'SCU16', 'STR16',
      'MAP16', 'FER16', 'SAC16', 'GOB16',
      'LAS16', 'COS16', 'ARC16', 'HYT16',
      'AUD16', 'SPH16', 'POL16', 'ORG16',
      'DSC16', 'DSP16', 'EDG16', 'PLX16',
      'WHT16', 'SYN16', 'DRK16', 'WRM16',
      'GMB16', 'FRX16', 'MCH16', 'SQR16',
      'ORB16', 'RBG16', 'EQX16', 'TUN16',
      'DKM16', 'TRC16', 'INT16', 'RAD16',
      'FLX16', 'SPD16', 'LNG16', 'VJT16',
      'LIQ16', 'CSM16', 'RDN16', 'CYB16',
      'LSR16', 'FRF16', 'SRF16', 'SCR16',
      'HTN16', 'ELN16', 'CST16', 'GBO16',
      'TNT16', 'STF16', 'VTX16', 'CHV16', 'MTR16', 'MOD16', 'PHN16', 'KLD16',
      'ENF16', 'TMW16', 'PLY16', 'FTC16', 'BTM16', 'RTR16', 'RCS16', 'VCT16',
      'LQD16', 'TRB16', 'PYR16', 'PCB16', 'GLS16', 'CRY16', 'SLK16', 'CMT16',
      'FRC16', 'DUP16', 'PTN16', 'CBZ16', 'STL16', 'D7016', 'GLT16', 'NRN16',
      'GLD16', 'BKH16', 'TRS16', 'AFT16', 'MCN16', 'OCN16', 'STRT16', 'IMP16',
      'MLQ16', 'ORG216', 'RPL16', 'AMP16', 'BSK16', 'LBR16', 'ILR16', 'CHK16',
      'VJK16', 'MRR16', 'ENT16', 'SFT16', 'COS216', 'HEX216', 'WRP216', 'FIN16'
    ]);
    if (WIZ_POOLS[bankPool]) return GENERATORS.filter((g) => WIZ_POOLS[bankPool].includes(g.id)).map((g) => g.id);
    if (bankPool === 'PRO_MIX') {
      return GENERATORS.filter((g) => EXTRA_STUDIO_BANKS.has(g.bank) || g.bank === 'PRO' || g.bank === 'HOLO' || g.bank === 'ART' || g.bank === 'TUN' || g.bank === 'OPT' || g.bank === 'FLX' || g.bank === 'PIX' || g.bank === 'RIG' || g.bank === 'SPK' || g.bank === 'SPC' || [4, 17, 33, 37].includes(g.id)).map((g) => g.id);
    }
    if (bankPool === 'FLAT_GEO_KIN') {
      return GENERATORS.filter((g) => !EXTRA_STUDIO_BANKS.has(g.bank) && g.bank !== 'SPC' && g.bank !== 'PRO' && g.bank !== 'HOLO' && g.bank !== 'ART' && g.bank !== 'TUN' && g.bank !== 'OPT' && g.bank !== 'FLX' && g.bank !== 'PIX' && g.bank !== 'RIG' && g.bank !== 'SPK').map((g) => g.id);
    }
    const groupGens = getGeneratorsForBankOrGroup(bankPool);
    if (groupGens.length > 0) return groupGens.map((g) => g.id);
    return GENERATORS.map((g) => g.id);
  }

  /**
   * Filtra los loops activos aplicando la cata (excluye por defecto 0–1★ y, si está activo, filtra por estrellas mínimas 3/4/5)
   */
  _getAllowedGenerators() {
    const base = this._getBaseAllowedGenerators();
    const ratings = this.state.loopRatings || {};
    const nonRejected = base.filter((id) => {
      const s = ratings[id]?.score;
      return s !== 0 && s !== 1;
    });
    const activePool = nonRejected.length > 0 ? nonRejected : base;
    const minStar = Number(this.state.minRatingFilter) || (this.state.onlyTopRatedFilter ? 4 : 0);
    if (minStar >= 3) {
      const filtered = activePool.filter((id) => {
        const s = ratings[id]?.score;
        return typeof s === 'number' && s >= minStar;
      });
      if (filtered.length > 0) return filtered;
    }
    return activePool;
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

    // Si el Fondo/Relleno está en "Auto Variado" (0), rotar limpiamente entre Negro Puro LED (5) y Seda Oscura (4)
    if ((st.bgFillMode || 0) === 0) {
      if ((st.lineBeatMode || 0) === 3) {
        st.bgFillAutoResolved = (st.bgFillAutoResolved === 5) ? 2 : 5;
      } else {
        st.bgFillAutoResolved = (st.bgFillAutoResolved === 5) ? 4 : 5;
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
