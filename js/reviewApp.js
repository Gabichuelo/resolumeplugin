/**
 * AETHER-VJ: Modo Cata & Puntuación Rápida (PC 60 FPS + Mando Remoto Mini-PC)
 */
import { GENERATORS, getResolvedBankGroups, createInitialState } from './state.js';
import { PALETTES } from './palettes.js';
import { WebGLRenderer } from './engine/webglRenderer.js';

const ISSUE_TAGS = [
  { id: 'sombras_cortes', label: '🔲 Sombras / cortes' },
  { id: 'muy_rapido', label: '⚡ Muy rápido' },
  { id: 'huecos_negros', label: '⬛ Huecos negros' },
  { id: 'mejorar_graficos', label: '🎨 Mejorar gráficos' },
  { id: 'mucho_blanco', label: '⚪ Mucho blanco' },
  { id: 'repetitivo', label: '🔄 Repetitivo' },
  { id: 'tunel_sin_fin', label: '🌀 Túnel sin fin' },
  { id: 'pulir_colores', label: '✨ Pulir colores' }
];

const SCORE_META = {
  0: { label: '❌ Quitar', cls: 's0' },
  1: { label: '⭐ 1', cls: 's1' },
  2: { label: '⭐ 2', cls: 's2' },
  3: { label: '⭐ 3', cls: 's3' },
  4: { label: '⭐ 4', cls: 's4' },
  5: { label: '🔥 5 TOP', cls: 's5' }
};

function initReviewStudio() {
  const rootEl = document.getElementById('review-app');
  if (!rootEl) return;

  const isLocalHost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '::1';

  const urlParams = new URLSearchParams(window.location.search);
  const urlMode = urlParams.get('mode');
  const initialMode =
    urlMode === 'remote' ? 'remote' : urlMode === 'local' ? 'local' : window.innerWidth >= 900 ? 'local' : 'remote';

  const appState = {
    mode: initialMode, // 'local' | 'remote'
    mirrorToMiniPc: false,
    view: 'hero', // 'hero' | 'grid'
    pin: '',
    ratings: {},
    minRatingFilter: 0,
    stats: { totalRated: 0, s0: 0, s1: 0, s2: 0, s3: 0, s4: 0, s5: 0, withIssues: 0 },
    filterMode: 'unrated', // unrated | all | top5 | top45 | issues | rejected
    bankFilter: 'ALL',
    searchQuery: '',
    filteredIds: [],
    currentGenId: 0,
    paletteIndex: 10,
    bgFillMode: 5,
    autoAdvance: true,
    movieAutoPlay: false,
    movieIntervalSec: 4,
    gridPage: 0,
    gridThumbs: new Map(),
    movieTimer: null,
    rafId: null,
    renderer: null,
    previewState: null
  };

  try {
    appState.pin =
      sessionStorage.getItem('aether_remote_pin') ||
      localStorage.getItem('aether_review_pin') ||
      '';
  } catch (_) {}

  const bankGroups = getResolvedBankGroups();

  // DOM refs
  const els = {
    pinOverlay: document.getElementById('pin-overlay'),
    pinInput: document.getElementById('pin-input'),
    pinBtn: document.getElementById('pin-submit'),
    pinErr: document.getElementById('pin-err'),
    btnModeLocal: document.getElementById('btn-mode-local'),
    btnModeRemote: document.getElementById('btn-mode-remote'),
    mirrorWrap: document.getElementById('mirror-wrap'),
    chkMirror: document.getElementById('chk-mirror-minipc'),
    btnViewHero: document.getElementById('btn-view-hero'),
    btnViewGrid: document.getElementById('btn-view-grid'),
    btnResumeAuto: document.getElementById('btn-resume-auto'),
    btnExport: document.getElementById('btn-open-export'),
    statProgress: document.getElementById('stat-progress'),
    statCounts: document.getElementById('stat-counts'),
    progressFill: document.getElementById('progress-fill'),
    minRatingSelect: document.getElementById('min-rating-select'),
    filterRow: document.getElementById('filter-row'),
    bankSelect: document.getElementById('bank-select'),
    searchInput: document.getElementById('search-input'),
    heroSection: document.getElementById('hero-section'),
    gridSection: document.getElementById('grid-section'),
    stageBox: document.getElementById('stage-box'),
    canvas: document.getElementById('review-canvas'),
    remoteCard: document.getElementById('remote-stage-card'),
    remoteCode: document.getElementById('remote-card-code'),
    remoteName: document.getElementById('remote-card-name'),
    remoteDesc: document.getElementById('remote-card-desc'),
    remoteStatus: document.getElementById('remote-card-status'),
    btnFullscreen: document.getElementById('btn-fullscreen'),
    loopCode: document.getElementById('loop-code'),
    loopBank: document.getElementById('loop-bank'),
    loopName: document.getElementById('loop-name'),
    loopDesc: document.getElementById('loop-desc'),
    loopIndexBadge: document.getElementById('loop-index-badge'),
    btnPrev: document.getElementById('btn-prev'),
    btnNext: document.getElementById('btn-next'),
    btnMoviePlay: document.getElementById('btn-movie-play'),
    movieSpeedSel: document.getElementById('movie-speed-sel'),
    paletteSelect: document.getElementById('palette-select'),
    bgFillSelect: document.getElementById('bgfill-select'),
    btnNextPalette: document.getElementById('btn-next-palette'),
    chkAutoAdvance: document.getElementById('chk-auto-advance'),
    ratingBtns: document.querySelectorAll('.rate-btn[data-score]'),
    btnClearRating: document.getElementById('btn-clear-rating'),
    tagsContainer: document.getElementById('tags-container'),
    noteInput: document.getElementById('note-input'),
    btnSaveNote: document.getElementById('btn-save-note'),
    saveToast: document.getElementById('save-toast'),
    gridContainer: document.getElementById('grid-container'),
    gridPageInfo: document.getElementById('grid-page-info'),
    btnGridPrev: document.getElementById('btn-grid-prev'),
    btnGridNext: document.getElementById('btn-grid-next'),
    btnGridSnap: document.getElementById('btn-grid-snap'),
    exportModal: document.getElementById('export-modal'),
    exportText: document.getElementById('export-textarea'),
    btnCloseExport: document.getElementById('btn-close-export'),
    btnCopyReport: document.getElementById('btn-copy-report'),
    btnDownloadJson: document.getElementById('btn-download-json')
  };

  function showToast(msg, isError = false) {
    if (!els.saveToast) return;
    els.saveToast.textContent = msg;
    els.saveToast.style.color = isError ? '#ff6b6b' : '#6ee7b7';
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.saveToast.textContent = '';
    }, 2200);
  }

  function authHeaders(extra = {}) {
    const h = { ...extra };
    if (appState.pin) h['X-Aether-Pin'] = appState.pin;
    return h;
  }

  async function apiGetRatings() {
    const qs = appState.pin ? `?pin=${encodeURIComponent(appState.pin)}` : '';
    const res = await fetch(`/api/loop-ratings${qs}`, {
      headers: authHeaders()
    });
    if (res.status === 401 || res.status === 403) {
      throw new Error('AUTH_REQUIRED');
    }
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'Error cargando valoraciones');
    }
    return data;
  }

  async function apiPostRating(payload) {
    const body = { ...payload };
    if (appState.pin) body.pin = appState.pin;
    const res = await fetch('/api/loop-ratings', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify(body)
    });
    if (res.status === 401 || res.status === 403) {
      showPinPrompt('Sesión expirada. Introduce el PIN de técnico.');
      throw new Error('AUTH_REQUIRED');
    }
    const data = await res.json();
    if (!data || !data.ok) {
      throw new Error((data && data.error) || 'Error guardando valoración');
    }
    appState.stats = data.stats || appState.stats;
    appState.minRatingFilter = Number(data.minRatingFilter) || (data.onlyTopFilter ? 4 : 0);
    return data;
  }

  async function sendRemoteCmd(action, extra = {}) {
    const body = { action, ...extra };
    if (appState.pin) body.pin = appState.pin;
    try {
      const res = await fetch('/api/command', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (res.status === 401 || res.status === 403) {
        showPinPrompt('PIN necesario para controlar el Mini-PC.');
      }
      const data = await res.json();
      if (els.remoteStatus && appState.mode === 'remote') {
        els.remoteStatus.textContent = data.delivered
          ? '🟢 Mini-PC sincronizado en directo'
          : '🟡 Enviado (asegúrate de que AETHER-VJ está abierto en el Mini-PC)';
      }
    } catch (_) {
      if (els.remoteStatus) {
        els.remoteStatus.textContent = '🔴 Sin conexión con el servidor';
      }
    }
  }

  function showPinPrompt(errMsg = '') {
    if (!els.pinOverlay) return;
    els.pinOverlay.style.display = 'flex';
    if (els.pinErr) els.pinErr.textContent = errMsg;
    setTimeout(() => els.pinInput && els.pinInput.focus(), 50);
  }

  function hidePinPrompt() {
    if (els.pinOverlay) els.pinOverlay.style.display = 'none';
  }

  function populateSelectors() {
    if (els.bankSelect) {
      els.bankSelect.innerHTML = '<option value="ALL">Todos los bancos (64 super-bancos · 1.016 loops)</option>';
      for (const grp of bankGroups) {
        const opt = document.createElement('option');
        opt.value = grp.id;
        opt.textContent = `${grp.label} (${grp.generators.length})`;
        els.bankSelect.appendChild(opt);
      }
    }
    if (els.paletteSelect) {
      els.paletteSelect.innerHTML = '';
      PALETTES.forEach((p, idx) => {
        const opt = document.createElement('option');
        opt.value = String(idx);
        opt.textContent = `${idx + 1}. ${p.name}`;
        els.paletteSelect.appendChild(opt);
      });
      els.paletteSelect.value = String(appState.paletteIndex);
    }
    if (els.tagsContainer) {
      els.tagsContainer.innerHTML = '';
      for (const t of ISSUE_TAGS) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tag-chip';
        btn.dataset.tag = t.id;
        btn.textContent = t.label;
        btn.addEventListener('click', () => toggleTag(t.id));
        els.tagsContainer.appendChild(btn);
      }
    }
  }

  function computeLocalStatsFallback() {
    const stats = { totalRated: 0, s0: 0, s1: 0, s2: 0, s3: 0, s4: 0, s5: 0, withIssues: 0 };
    for (const entry of Object.values(appState.ratings)) {
      if (!entry || typeof entry !== 'object') continue;
      if ((Array.isArray(entry.tags) && entry.tags.length > 0) || entry.note) stats.withIssues++;
      if (typeof entry.score === 'number' && entry.score >= 0 && entry.score <= 5) {
        stats.totalRated++;
        stats['s' + entry.score]++;
      }
    }
    appState.stats = stats;
  }

  function renderStats() {
    computeLocalStatsFallback();
    const st = appState.stats;
    const total = GENERATORS.length;
    const pct = total > 0 ? Math.min(100, Math.round((st.totalRated / total) * 100)) : 0;
    if (els.statProgress) {
      els.statProgress.textContent = `Revisados ${st.totalRated} / ${total} (${pct}%)`;
    }
    if (els.statCounts) {
      els.statCounts.textContent = `🔥 5★: ${st.s5}  ·  ⭐ 4★: ${st.s4}  ·  🛠️ Notas/fallos: ${st.withIssues}  ·  ❌ Quitar: ${st.s0}`;
    }
    if (els.progressFill) {
      els.progressFill.style.width = `${pct}%`;
    }
    if (els.minRatingSelect) {
      els.minRatingSelect.value = String(appState.minRatingFilter || 0);
    }
  }

  function rebuildFilteredList(preserveCurrent = true) {
    let bankIds = null;
    if (appState.bankFilter !== 'ALL') {
      const grp = bankGroups.find((g) => g.id === appState.bankFilter);
      if (grp) bankIds = new Set(grp.generators.map((g) => g.id));
    }
    const q = appState.searchQuery.trim().toLowerCase();
    const out = [];

    for (const g of GENERATORS) {
      if (bankIds && !bankIds.has(g.id)) continue;
      if (q) {
        const hay = `${g.code} ${g.shortName} ${g.name} ${g.category} ${g.bank}`.toLowerCase();
        if (!hay.includes(q)) continue;
      }
      const r = appState.ratings[String(g.id)];
      const hasScore = r && typeof r.score === 'number';
      const hasIssues = Boolean(r && ((r.tags && r.tags.length > 0) || r.note));

      if (appState.filterMode === 'unrated' && hasScore) continue;
      if (appState.filterMode === 'top5' && !(hasScore && r.score === 5)) continue;
      if (appState.filterMode === 'top45' && !(hasScore && r.score >= 4)) continue;
      if (appState.filterMode === 'issues' && !hasIssues) continue;
      if (appState.filterMode === 'rejected' && !(hasScore && r.score === 0)) continue;
      out.push(g.id);
    }

    appState.filteredIds = out;
    if (out.length > 0) {
      if (!preserveCurrent || !out.includes(appState.currentGenId)) {
        appState.currentGenId = out[0];
      }
    }
    appState.gridPage = 0;
  }

  function ensureLocalRenderer() {
    if (appState.mode !== 'local') return;
    if (!appState.previewState) {
      appState.previewState = createInitialState();
      appState.previewState.bgMode = 'SOLID';
      appState.previewState.bgFillMode = appState.bgFillMode;
      appState.previewState.bgFillAutoResolved = appState.bgFillMode;
      appState.previewState.autopilot.enabled = false;
      appState.previewState.autoRotatePalette = false;
      appState.previewState.paletteActive = appState.paletteIndex;
      appState.previewState.paletteTarget = appState.paletteIndex;
      appState.previewState.paletteMix = 1.0;
    }
    if (!appState.renderer && els.canvas) {
      try {
        appState.renderer = new WebGLRenderer(els.canvas);
        appState.renderer.resize();
      } catch (err) {
        showToast('Tu navegador no soporta WebGL2 en vista local; usa Mando Mini-PC.', true);
      }
    }
    if (!appState.rafId && appState.renderer) {
      let lastTs = performance.now();
      const loop = (now) => {
        appState.rafId = requestAnimationFrame(loop);
        if (appState.mode !== 'local' || !appState.renderer || !appState.previewState) return;
        const dt = Math.min(0.1, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;
        const st = appState.previewState;
        st.renderTime += dt;
        const spd = st.macros.speed ? st.macros.speed.modulated : 0.24;
        st.accumulatedPhase += dt * (0.14 + spd * spd * 2.6);
        const bpmHz = 126 / 60;
        st.bpm.beatPhase = (st.renderTime * bpmHz) % 1.0;
        st.bpm.barPhase = ((st.renderTime * bpmHz) / 4.0) % 1.0;
        st.bpm.totalBeats = Math.floor(st.renderTime * bpmHz);
        st.bpm.syncPulse = Math.pow(Math.max(0, 1.0 - st.bpm.beatPhase * 1.4), 2.0);
        st.audio.bass = 0.25 + 0.55 * st.bpm.syncPulse;
        st.audio.mid = 0.28 + 0.30 * Math.sin(st.renderTime * 2.5);
        st.audio.high = 0.22 + 0.25 * Math.cos(st.renderTime * 4.1);
        appState.renderer.renderFrame(st);
      };
      appState.rafId = requestAnimationFrame(loop);
    }
  }

  function syncPreviewDeck() {
    const genId = appState.currentGenId;
    if (appState.previewState) {
      appState.previewState.deckA = genId;
      appState.previewState.deckB = genId;
      appState.previewState.crossfade = 0.0;
      appState.previewState.bgFillMode = appState.bgFillMode;
      appState.previewState.bgFillAutoResolved = appState.bgFillMode;
      appState.previewState.paletteActive = appState.paletteIndex;
      appState.previewState.paletteTarget = appState.paletteIndex;
      appState.previewState.paletteMix = 1.0;
    }
    if (appState.mode === 'remote' || (appState.mode === 'local' && appState.mirrorToMiniPc)) {
      sendRemoteCmd('REVIEW_SELECT_GEN', { genId, palette: appState.paletteIndex, bgFillMode: appState.bgFillMode });
    }
  }

  function renderCurrentLoopUI() {
    const g = GENERATORS[appState.currentGenId] || GENERATORS[0];
    const r = appState.ratings[String(g.id)] || {};
    const pos = appState.filteredIds.indexOf(g.id);
    const count = appState.filteredIds.length;

    if (els.loopCode) els.loopCode.textContent = `${g.code} (#${g.id + 1})`;
    if (els.loopBank) els.loopBank.textContent = `${g.bank} · ${g.category || 'VISUAL'}`;
    if (els.loopName) els.loopName.textContent = `${g.shortName} — ${g.name}`;
    if (els.loopDesc) els.loopDesc.textContent = g.description || '';
    if (els.loopIndexBadge) {
      els.loopIndexBadge.textContent = count > 0 ? `${Math.max(1, pos + 1)} / ${count} en filtro` : '0 resultados en este filtro';
    }

    if (els.remoteCode) els.remoteCode.textContent = `${g.code} (#${g.id + 1})`;
    if (els.remoteName) els.remoteName.textContent = g.shortName || g.name;
    if (els.remoteDesc) els.remoteDesc.textContent = `${g.name} · ${g.description || ''}`;

    els.ratingBtns.forEach((btn) => {
      const s = Number(btn.dataset.score);
      btn.classList.toggle('active', r.score === s);
    });

    const activeTags = new Set(Array.isArray(r.tags) ? r.tags : []);
    document.querySelectorAll('.tag-chip[data-tag]').forEach((chip) => {
      chip.classList.toggle('active', activeTags.has(chip.dataset.tag));
    });

    if (els.noteInput && document.activeElement !== els.noteInput) {
      els.noteInput.value = r.note || '';
    }
  }

  function selectGenerator(id, syncRemote = true) {
    const safeId = Math.max(0, Math.min(GENERATORS.length - 1, Number(id) || 0));
    appState.currentGenId = safeId;
    renderCurrentLoopUI();
    if (syncRemote) syncPreviewDeck();
  }

  function stepGenerator(delta) {
    const list = appState.filteredIds;
    if (!list.length) return;
    let idx = list.indexOf(appState.currentGenId);
    if (idx === -1) idx = 0;
    else idx = (idx + delta + list.length) % list.length;
    selectGenerator(list[idx]);
  }

  function applyModeUI() {
    if (els.btnModeLocal) els.btnModeLocal.classList.toggle('active', appState.mode === 'local');
    if (els.btnModeRemote) els.btnModeRemote.classList.toggle('active', appState.mode === 'remote');
    if (els.mirrorWrap) els.mirrorWrap.style.display = appState.mode === 'local' ? 'inline-flex' : 'none';
    if (els.canvas) els.canvas.style.display = appState.mode === 'local' ? 'block' : 'none';
    if (els.btnFullscreen) els.btnFullscreen.style.display = appState.mode === 'local' ? 'inline-flex' : 'none';
    if (els.remoteCard) els.remoteCard.style.display = appState.mode === 'remote' ? 'flex' : 'none';
    if (els.btnGridSnap) els.btnGridSnap.style.display = appState.mode === 'local' ? 'inline-flex' : 'none';

    if (appState.mode === 'local') {
      ensureLocalRenderer();
      setTimeout(() => appState.renderer && appState.renderer.resize(), 40);
    } else {
      syncPreviewDeck();
    }
  }

  function applyViewUI() {
    if (els.btnViewHero) els.btnViewHero.classList.toggle('active', appState.view === 'hero');
    if (els.btnViewGrid) els.btnViewGrid.classList.toggle('active', appState.view === 'grid');
    if (els.heroSection) els.heroSection.style.display = appState.view === 'hero' ? 'block' : 'none';
    if (els.gridSection) els.gridSection.style.display = appState.view === 'grid' ? 'block' : 'none';
    if (appState.view === 'hero' && appState.mode === 'local' && appState.renderer) {
      setTimeout(() => appState.renderer.resize(), 40);
    }
    if (appState.view === 'grid') renderGrid();
  }

  async function saveScore(score) {
    const g = GENERATORS[appState.currentGenId];
    if (!g) return;
    const key = String(g.id);
    const prev = appState.ratings[key] || { tags: [], note: '' };
    const next = {
      ...prev,
      score,
      code: g.code,
      name: g.shortName || g.name,
      updatedAt: new Date().toISOString()
    };
    appState.ratings[key] = next;
    renderStats();
    renderCurrentLoopUI();
    showToast(`Guardado ${SCORE_META[score]?.label || score} en ${g.code}`);

    try {
      await apiPostRating({
        id: g.id,
        score,
        tags: next.tags || [],
        note: next.note || '',
        code: g.code,
        name: g.shortName || g.name
      });
    } catch (err) {
      showToast('Error al guardar en servidor', true);
    }

    if (appState.autoAdvance && appState.view === 'hero') {
      setTimeout(() => {
        const wasUnratedFilter = appState.filterMode === 'unrated';
        const curIdx = appState.filteredIds.indexOf(g.id);
        rebuildFilteredList(false);
        if (wasUnratedFilter) {
          if (appState.filteredIds.length > 0) {
            const pick = Math.min(Math.max(0, curIdx), appState.filteredIds.length - 1);
            selectGenerator(appState.filteredIds[pick]);
          } else {
            renderCurrentLoopUI();
            showToast('¡Has terminado todos los loops de este filtro!');
          }
        } else {
          if (appState.filteredIds.length > 0) {
            const nextPos = (Math.max(0, curIdx) + 1) % appState.filteredIds.length;
            selectGenerator(appState.filteredIds[nextPos]);
          }
        }
      }, 170);
    }
  }

  async function clearCurrentRating() {
    const g = GENERATORS[appState.currentGenId];
    if (!g) return;
    delete appState.ratings[String(g.id)];
    renderStats();
    renderCurrentLoopUI();
    showToast(`Limpiada valoración de ${g.code}`);
    try {
      await apiPostRating({ clearId: g.id });
    } catch (_) {
      showToast('Error limpiando en servidor', true);
    }
  }

  async function toggleTag(tagId) {
    const g = GENERATORS[appState.currentGenId];
    if (!g) return;
    const key = String(g.id);
    const prev = appState.ratings[key] || { score: null, tags: [], note: '' };
    const set = new Set(Array.isArray(prev.tags) ? prev.tags : []);
    if (set.has(tagId)) set.delete(tagId);
    else set.add(tagId);
    const nextTags = [...set];
    appState.ratings[key] = { ...prev, tags: nextTags, code: g.code, name: g.shortName || g.name };
    renderStats();
    renderCurrentLoopUI();
    showToast('Etiqueta guardada');
    try {
      await apiPostRating({
        id: g.id,
        tags: nextTags,
        code: g.code,
        name: g.shortName || g.name
      });
    } catch (_) {
      showToast('Error guardando etiqueta', true);
    }
  }

  async function saveCurrentNote() {
    const g = GENERATORS[appState.currentGenId];
    if (!g || !els.noteInput) return;
    const note = els.noteInput.value.trim();
    const key = String(g.id);
    const prev = appState.ratings[key] || { score: null, tags: [], note: '' };
    appState.ratings[key] = { ...prev, note, code: g.code, name: g.shortName || g.name };
    renderStats();
    showToast(note ? `Nota guardada en ${g.code}` : 'Nota borrada');
    try {
      await apiPostRating({
        id: g.id,
        note,
        code: g.code,
        name: g.shortName || g.name
      });
    } catch (_) {
      showToast('Error guardando nota', true);
    }
  }

  async function quickRateFromGrid(id, score) {
    const g = GENERATORS[id];
    if (!g) return;
    const key = String(id);
    const prev = appState.ratings[key] || { tags: [], note: '' };
    appState.ratings[key] = { ...prev, score, code: g.code, name: g.shortName || g.name };
    renderStats();
    renderGrid();
    showToast(`${g.code} → ${SCORE_META[score]?.label || score}`);
    try {
      await apiPostRating({ id, score, tags: prev.tags || [], note: prev.note || '', code: g.code, name: g.shortName || g.name });
    } catch (_) {
      showToast('Error guardando en servidor', true);
    }
  }

  function renderGrid() {
    if (!els.gridContainer) return;
    const PAGE_SIZE = 16;
    const list = appState.filteredIds;
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    appState.gridPage = Math.max(0, Math.min(totalPages - 1, appState.gridPage));
    const slice = list.slice(appState.gridPage * PAGE_SIZE, (appState.gridPage + 1) * PAGE_SIZE);

    if (els.gridPageInfo) {
      els.gridPageInfo.textContent = list.length
        ? `Página ${appState.gridPage + 1} / ${totalPages} (${list.length} loops)`
        : 'Sin resultados';
    }

    els.gridContainer.innerHTML = '';
    for (const id of slice) {
      const g = GENERATORS[id];
      const r = appState.ratings[String(id)];
      const card = document.createElement('div');
      card.className = 'grid-card';
      if (id === appState.currentGenId) card.classList.add('current');

      const thumbUrl = appState.gridThumbs.get(id);
      const scoreBadge =
        r && typeof r.score === 'number'
          ? `<span class="badge ${SCORE_META[r.score].cls}">${SCORE_META[r.score].label}</span>`
          : `<span class="badge unrated">Sin puntuar</span>`;

      card.innerHTML = `
        <div class="grid-thumb" data-open="${id}">
          ${thumbUrl ? `<img src="${thumbUrl}" alt="${g.code}" />` : `<div class="grid-thumb-placeholder"><span>${g.code}</span><small>${g.bank}</small></div>`}
          ${scoreBadge}
        </div>
        <div class="grid-meta" data-open="${id}">
          <div class="grid-title">${g.shortName}</div>
          <div class="grid-sub">${g.name}${(r && ((r.tags && r.tags.length) || r.note)) ? ' · 🛠️' : ''}</div>
        </div>
        <div class="grid-actions">
          <button type="button" class="mini-btn s0" data-qrate="${id}" data-score="0" title="Quitar">❌</button>
          <button type="button" class="mini-btn s3" data-qrate="${id}" data-score="3" title="3 estrellas">⭐3</button>
          <button type="button" class="mini-btn s4" data-qrate="${id}" data-score="4" title="4 estrellas">⭐4</button>
          <button type="button" class="mini-btn s5" data-qrate="${id}" data-score="5" title="5 estrellas TOP">🔥5</button>
        </div>
      `;

      card.querySelectorAll('[data-open]').forEach((el) => {
        el.addEventListener('click', () => {
          appState.view = 'hero';
          applyViewUI();
          selectGenerator(id);
        });
      });
      card.querySelectorAll('[data-qrate]').forEach((btn) => {
        btn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          quickRateFromGrid(Number(btn.dataset.qrate), Number(btn.dataset.score));
        });
      });

      els.gridContainer.appendChild(card);
    }
  }

  function captureVisibleGridThumbnails() {
    if (appState.mode !== 'local') return;
    ensureLocalRenderer();
    if (!appState.renderer || !appState.previewState || !els.canvas) return;

    const PAGE_SIZE = 16;
    const slice = appState.filteredIds.slice(appState.gridPage * PAGE_SIZE, (appState.gridPage + 1) * PAGE_SIZE);
    if (!slice.length) return;

    let idx = 0;
    const prevWasHero = appState.view === 'hero';
    const prevDeck = appState.currentGenId;
    // Temporarily render hero canvas offscreen-sized if needed
    const oldWidth = appState.renderer.width;
    const oldHeight = appState.renderer.height;
    appState.renderer.canvas.width = 480;
    appState.renderer.canvas.height = 270;
    appState.renderer.width = 480;
    appState.renderer.height = 270;
    appState.renderer._resizeAllFBOs(480, 270);

    const stepSnap = () => {
      const batchEnd = Math.min(slice.length, idx + 2);
      for (; idx < batchEnd; idx++) {
        const id = slice[idx];
        const st = appState.previewState;
        st.deckA = id;
        st.deckB = id;
        st.crossfade = 0.0;
        st.renderTime = 2.2;
        st.accumulatedPhase = 2.6;
        st.bpm.beatPhase = 0.15;
        st.bpm.syncPulse = 0.72;
        st.bgFillMode = appState.bgFillMode;
        st.bgFillAutoResolved = appState.bgFillMode;
        st.paletteActive = appState.paletteIndex;
        st.paletteTarget = appState.paletteIndex;
        st.paletteMix = 1.0;
        appState.renderer.renderFrame(st);
        try {
          const dataUrl = els.canvas.toDataURL('image/jpeg', 0.72);
          appState.gridThumbs.set(id, dataUrl);
        } catch (_) {}
      }
      if (idx < slice.length) {
        requestAnimationFrame(stepSnap);
      } else {
        appState.renderer.canvas.width = oldWidth;
        appState.renderer.canvas.height = oldHeight;
        appState.renderer.width = oldWidth;
        appState.renderer.height = oldHeight;
        appState.renderer._resizeAllFBOs(oldWidth, oldHeight);
        if (!prevWasHero) selectGenerator(prevDeck, false);
        renderGrid();
        showToast(`Capturadas ${slice.length} vistas previas`);
      }
    };
    requestAnimationFrame(stepSnap);
  }

  function toggleMovieAutoPlay(forceVal) {
    const next = typeof forceVal === 'boolean' ? forceVal : !appState.movieAutoPlay;
    appState.movieAutoPlay = next;
    if (els.btnMoviePlay) {
      els.btnMoviePlay.classList.toggle('active', next);
      els.btnMoviePlay.textContent = next ? '⏸ Pausar' : '🎬 Auto-pasar';
    }
    if (appState.movieTimer) {
      clearInterval(appState.movieTimer);
      appState.movieTimer = null;
    }
    if (next) {
      appState.movieTimer = setInterval(() => {
        if (appState.view === 'hero') stepGenerator(1);
      }, appState.movieIntervalSec * 1000);
    }
  }

  function buildExportReport() {
    const tagMap = Object.fromEntries(ISSUE_TAGS.map((t) => [t.id, t.label]));
    const rejected = [];
    const withIssues = [];
    const top5 = [];

    for (const g of GENERATORS) {
      const r = appState.ratings[String(g.id)];
      if (!r) continue;
      const tagsTxt = (r.tags || []).map((t) => tagMap[t] || t).join(', ');
      const extra = [tagsTxt, r.note].filter(Boolean).join(' | ');
      if (r.score === 0) rejected.push(`- ${g.code} (#${g.id + 1}) ${g.shortName}${extra ? ' — ' + extra : ''}`);
      if ((r.tags && r.tags.length > 0) || r.note) {
        const sc = typeof r.score === 'number' ? `[${r.score}★] ` : '';
        withIssues.push(`- ${g.code} (#${g.id + 1}) ${g.shortName} ${sc}→ ${extra}`);
      }
      if (r.score === 5) top5.push(`- ${g.code} (#${g.id + 1}) ${g.shortName}`);
    }

    const lines = [
      `# Informe Cata AETHER-VJ (${new Date().toLocaleDateString()})`,
      `Revisados: ${appState.stats.totalRated} / ${GENERATORS.length} | 5★ TOP: ${top5.length} | Quitar: ${rejected.length} | Con notas/fallos: ${withIssues.length}`,
      '',
      `## ❌ PARA BORRAR (${rejected.length})`,
      ...(rejected.length ? rejected : ['(Ninguno)']),
      '',
      `## 🛠️ CON FALLOS / CAMBIOS (${withIssues.length})`,
      ...(withIssues.length ? withIssues : ['(Ninguno)']),
      '',
      `## 🔥 FAVORITOS 5★ TOP (${top5.length})`,
      ...(top5.length ? top5 : ['(Ninguno)'])
    ];
    return lines.join('\n');
  }

  // Event wiring
  els.btnModeLocal?.addEventListener('click', () => {
    appState.mode = 'local';
    applyModeUI();
  });
  els.btnModeRemote?.addEventListener('click', () => {
    appState.mode = 'remote';
    applyModeUI();
  });
  els.chkMirror?.addEventListener('change', () => {
    appState.mirrorToMiniPc = Boolean(els.chkMirror.checked);
    if (appState.mirrorToMiniPc) syncPreviewDeck();
  });
  els.btnViewHero?.addEventListener('click', () => {
    appState.view = 'hero';
    applyViewUI();
  });
  els.btnViewGrid?.addEventListener('click', () => {
    appState.view = 'grid';
    applyViewUI();
  });
  els.btnResumeAuto?.addEventListener('click', async () => {
    await sendRemoteCmd('REVIEW_RESUME_AUTO');
    showToast('Autopilot reanudado en el Mini-PC');
  });
  els.minRatingSelect?.addEventListener('change', async () => {
    const val = Number(els.minRatingSelect.value) || 0;
    appState.minRatingFilter = val;
    try {
      await apiPostRating({ minRatingFilter: val });
      showToast(val >= 3 ? `Autopilot filtrado a solo ${val}–5★` : 'Filtro de estrellas desactivado (todos sin ❌)');
    } catch (_) {
      showToast('Error actualizando filtro', true);
    }
  });

  els.filterRow?.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.filterMode = btn.dataset.filter;
      els.filterRow.querySelectorAll('[data-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      rebuildFilteredList(false);
      renderCurrentLoopUI();
      syncPreviewDeck();
      if (appState.view === 'grid') renderGrid();
    });
  });

  els.bankSelect?.addEventListener('change', () => {
    appState.bankFilter = els.bankSelect.value || 'ALL';
    rebuildFilteredList(false);
    renderCurrentLoopUI();
    syncPreviewDeck();
    if (appState.view === 'grid') renderGrid();
  });

  els.searchInput?.addEventListener('input', () => {
    appState.searchQuery = els.searchInput.value || '';
    rebuildFilteredList(false);
    renderCurrentLoopUI();
    if (appState.view === 'grid') renderGrid();
  });

  els.btnPrev?.addEventListener('click', () => stepGenerator(-1));
  els.btnNext?.addEventListener('click', () => stepGenerator(1));
  els.btnMoviePlay?.addEventListener('click', () => toggleMovieAutoPlay());
  els.movieSpeedSel?.addEventListener('change', () => {
    appState.movieIntervalSec = Number(els.movieSpeedSel.value) || 4;
    if (appState.movieAutoPlay) toggleMovieAutoPlay(true);
  });
  els.paletteSelect?.addEventListener('change', () => {
    appState.paletteIndex = Number(els.paletteSelect.value) || 0;
    syncPreviewDeck();
  });
  els.bgFillSelect?.addEventListener('change', () => {
    appState.bgFillMode = Number(els.bgFillSelect.value) || 5;
    syncPreviewDeck();
  });
  els.btnNextPalette?.addEventListener('click', () => {
    appState.paletteIndex = (appState.paletteIndex + 1) % PALETTES.length;
    if (els.paletteSelect) els.paletteSelect.value = String(appState.paletteIndex);
    syncPreviewDeck();
  });
  els.chkAutoAdvance?.addEventListener('change', () => {
    appState.autoAdvance = Boolean(els.chkAutoAdvance.checked);
  });

  els.ratingBtns.forEach((btn) => {
    btn.addEventListener('click', () => saveScore(Number(btn.dataset.score)));
  });
  els.btnClearRating?.addEventListener('click', clearCurrentRating);
  els.btnSaveNote?.addEventListener('click', saveCurrentNote);
  els.noteInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      saveCurrentNote();
      els.noteInput.blur();
    }
  });
  els.noteInput?.addEventListener('blur', () => {
    const g = GENERATORS[appState.currentGenId];
    const prevNote = (g && appState.ratings[String(g.id)]?.note) || '';
    if (els.noteInput.value.trim() !== prevNote) saveCurrentNote();
  });

  els.btnFullscreen?.addEventListener('click', () => {
    if (!els.stageBox) return;
    if (!document.fullscreenElement) els.stageBox.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  });
  window.addEventListener('resize', () => {
    if (appState.mode === 'local' && appState.renderer) appState.renderer.resize();
  });

  els.btnGridPrev?.addEventListener('click', () => {
    if (appState.gridPage > 0) {
      appState.gridPage--;
      renderGrid();
    }
  });
  els.btnGridNext?.addEventListener('click', () => {
    appState.gridPage++;
    renderGrid();
  });
  els.btnGridSnap?.addEventListener('click', captureVisibleGridThumbnails);

  els.btnExport?.addEventListener('click', () => {
    if (els.exportText) els.exportText.value = buildExportReport();
    if (els.exportModal) els.exportModal.style.display = 'flex';
  });
  els.btnCloseExport?.addEventListener('click', () => {
    if (els.exportModal) els.exportModal.style.display = 'none';
  });
  els.btnCopyReport?.addEventListener('click', async () => {
    if (!els.exportText) return;
    try {
      await navigator.clipboard.writeText(els.exportText.value);
      showToast('Informe copiado al portapapeles');
    } catch (_) {
      els.exportText.select();
      document.execCommand('copy');
      showToast('Informe copiado');
    }
  });
  els.btnDownloadJson?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ updatedAt: new Date().toISOString(), minRatingFilter: appState.minRatingFilter, ratings: appState.ratings }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'aether-loop-ratings.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });

  window.addEventListener('keydown', (e) => {
    const activeTag = (document.activeElement && document.activeElement.tagName || '').toUpperCase();
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
    if (els.exportModal && els.exportModal.style.display === 'flex') {
      if (e.key === 'Escape') els.exportModal.style.display = 'none';
      return;
    }
    const k = e.key.toLowerCase();
    if (k === '0' || k === 'x') saveScore(0);
    else if (k >= '1' && k <= '5') saveScore(Number(k));
    else if (e.key === 'ArrowRight') stepGenerator(1);
    else if (e.key === 'ArrowLeft') stepGenerator(-1);
    else if (e.key === ' ') {
      e.preventDefault();
      toggleMovieAutoPlay();
    } else if (k === 'p') els.btnNextPalette?.click();
    else if (k === 'n') {
      e.preventDefault();
      els.noteInput?.focus();
    } else if (k === 'f' && appState.mode === 'local') els.btnFullscreen?.click();
  });

  async function tryBootWithPin(pinCandidate) {
    if (typeof pinCandidate === 'string' && pinCandidate.trim()) {
      appState.pin = pinCandidate.trim();
    }
    try {
      const data = await apiGetRatings();
      if (appState.pin) {
        try {
          sessionStorage.setItem('aether_remote_pin', appState.pin);
          localStorage.setItem('aether_review_pin', appState.pin);
        } catch (_) {}
      }
      hidePinPrompt();
      appState.ratings = data.ratings || {};
      appState.minRatingFilter = Number(data.minRatingFilter) || (data.onlyTopFilter ? 4 : 0);
      appState.stats = data.stats || appState.stats;
      populateSelectors();
      rebuildFilteredList(false);
      renderStats();
      renderCurrentLoopUI();
      applyModeUI();
      applyViewUI();
      selectGenerator(appState.currentGenId);
    } catch (err) {
      if (err && err.message === 'AUTH_REQUIRED' && !isLocalHost) {
        showPinPrompt(appState.pin ? 'PIN incorrecto.' : '');
      } else {
        populateSelectors();
        rebuildFilteredList(false);
        renderStats();
        renderCurrentLoopUI();
        applyModeUI();
        applyViewUI();
        showToast('Modo offline / sin conexión al servidor', true);
      }
    }
  }

  els.pinBtn?.addEventListener('click', () => tryBootWithPin(els.pinInput ? els.pinInput.value : ''));
  els.pinInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tryBootWithPin(els.pinInput.value);
  });

  tryBootWithPin(appState.pin);
}

window.addEventListener('DOMContentLoaded', initReviewStudio);
