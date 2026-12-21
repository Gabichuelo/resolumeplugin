/**
 * AETHER-VJ: Persistencia de configuración
 * Guarda automáticamente Mapping, Slices, Brillo, Límite de Estrobo, Presets y Memorias de Logos
 * para que la caja (Mini-PC / Raspberry Pi) arranque exactamente igual tras un corte de luz.
 *
 *  - Con servidor (http://localhost:8080): se guarda en el disco en aether-config.json (sin límite práctico de tamaño).
 *  - Sin servidor (doble clic en index.html): se guarda en localStorage del navegador (los logos pueden no caber).
 */

import { defaultCustomSlices } from '../state.js';

const LS_CONFIG_KEY = 'aether_vj_config_v1';
const LS_LOGOS_KEY = 'aether_vj_logos_v1';
const SAVE_INTERVAL_SEC = 1.5;

export class Persistence {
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
        vjBackground: Boolean(st.signage.vjBackground),
        manualMode: Boolean(st.signage.manualMode),
        audioEnabled: Boolean(st.signage.audioEnabled),
        audioVolume: Math.max(0, Math.min(1, Number(st.signage.audioVolume ?? 1.0))),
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
      st.signage.vjBackground = Boolean(sg.vjBackground);
      st.signage.manualMode = Boolean(sg.manualMode);
      st.signage.audioEnabled = Boolean(sg.audioEnabled);
      st.signage.audioVolume = Math.max(0, Math.min(1, Number(sg.audioVolume ?? 1.0)));
      st.signage.videoEnded = false;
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
