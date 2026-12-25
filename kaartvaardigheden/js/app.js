/* ==========================================================================
   INTERACTIVITEIT — Kaartvaardigheden (ak-oudf.nl)
   Pure vanilla JS, geen externe libraries, offline & GitHub Pages klaar.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.KAARTVAARDIGHEDEN_DATA;
  if (!DATA) return;

  const STORAGE_KEY = 'ak_oudf_kaartvaardigheden_v1';
  const TABS = ['inspector', 'compare', 'scale', 'atlas', 'concepts', 'quiz'];
  const LETTERS = ['A', 'B', 'C'];

  const state = {
    activeTab: 'inspector',
    seenElements: {},
    inspectorMapId: DATA.INSPECTOR_MAPS[0].id,
    inspectorElement: null,
    comparePairId: DATA.COMPARE_PAIRS[0].id,
    compareMode: 'split',
    compareValue: 50,
    compareAnswers: {},
    activeScaleId: DATA.SCALE_COMPARISON[0].id,
    rulerTaskIndex: 0,
    rulerPtA: null,
    rulerPtB: null,
    rulerSolved: {},
    activeAtlasEntry: DATA.ATLAS_ENTRIES[0].id,
    atlasScenarioIndex: 0,
    atlasScenarioAnswers: {},
    gridTaskIndex: 0,
    gridSolved: {},
    conceptFilter: 'Alle',
    knownConcepts: {},
    oddAnswers: {},
    quizIndex: 0,
    quizAnswers: {},
    bestQuizScore: 0
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved && typeof saved === 'object') {
        if (saved.seenElements) state.seenElements = saved.seenElements;
        if (saved.knownConcepts) state.knownConcepts = saved.knownConcepts;
        if (typeof saved.bestQuizScore === 'number') state.bestQuizScore = saved.bestQuizScore;
      }
    } catch (e) {
      // Privémodus of geblokkeerde opslag: stil negeren
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          seenElements: state.seenElements,
          knownConcepts: state.knownConcepts,
          bestQuizScore: state.bestQuizScore
        })
      );
    } catch (e) {
      // Negeer opslagfouten
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function parseDutchNumber(raw) {
    if (typeof raw !== 'string') return NaN;
    const cleaned = raw.trim().replace(/\./g, '').replace(',', '.');
    return cleaned === '' ? NaN : Number(cleaned);
  }

  function parseScaleOrDecimal(raw) {
    if (typeof raw !== 'string') return NaN;
    const s = raw.trim().replace(/\s+/g, '');
    if (s.includes(',') && !s.includes('.')) {
      return Number(s.replace(',', '.'));
    }
    if (s.includes(',') && s.includes('.')) {
      return Number(s.replace(/\./g, '').replace(',', '.'));
    }
    return Number(s);
  }

  function fmtNl(num, decimals) {
    if (!isFinite(num)) return '—';
    const d = typeof decimals === 'number' ? decimals : 0;
    return num.toLocaleString('nl-NL', {
      minimumFractionDigits: 0,
      maximumFractionDigits: d
    });
  }

  // --------------------------------------------------------------------------
  // BOVENBALK & HEADER-BADGES
  // --------------------------------------------------------------------------
  function updateBackLink() {
    const link = document.getElementById('backHomeLink');
    if (!link) return;
    const params = new URLSearchParams(window.location.search);
    const from = params.get('from');
    if (from === 'kaarten' || (document.referrer && document.referrer.indexOf('klas=kaarten') !== -1)) {
      link.href = '../index.html?klas=kaarten';
      link.setAttribute('aria-label', 'Terug naar startpagina Kaarten');
    } else {
      link.href = '../index.html?klas=1';
      link.setAttribute('aria-label', 'Terug naar startpagina Klas 1');
    }
  }

  function updateBadges() {
    const seenCount = Object.keys(state.seenElements).length;
    const knownCount = Object.keys(state.knownConcepts).filter(function (k) { return state.knownConcepts[k]; }).length;
    const currentQuizCorrect = DATA.QUIZ_QUESTIONS.reduce(function (acc, q, i) {
      return acc + (state.quizAnswers[i] === q.correct ? 1 : 0);
    }, 0);
    if (currentQuizCorrect > state.bestQuizScore) {
      state.bestQuizScore = currentQuizCorrect;
      saveProgress();
    }

    const headerExplored = document.getElementById('headerExplored');
    const headerQuizScore = document.getElementById('headerQuizScore');
    const badgeInspector = document.getElementById('badgeInspector');
    const badgeConcepts = document.getElementById('badgeConcepts');
    const badgeQuiz = document.getElementById('badgeQuiz');

    if (headerExplored) headerExplored.textContent = seenCount + ' / 4';
    if (headerQuizScore) headerQuizScore.textContent = state.bestQuizScore + ' / ' + DATA.QUIZ_QUESTIONS.length;
    if (badgeInspector) badgeInspector.textContent = seenCount + '/4';
    if (badgeConcepts) badgeConcepts.textContent = knownCount + '/' + DATA.CONCEPTS.length;
    if (badgeQuiz) badgeQuiz.textContent = Math.max(currentQuizCorrect, state.bestQuizScore) + '/' + DATA.QUIZ_QUESTIONS.length;
  }

  // --------------------------------------------------------------------------
  // TAB-NAVIGATIE (incl. hash & pijltoetsen)
  // --------------------------------------------------------------------------
  function activateTab(tabId, updateHash) {
    if (TABS.indexOf(tabId) === -1) tabId = 'inspector';
    state.activeTab = tabId;

    TABS.forEach(function (id) {
      const btn = document.getElementById('tab-' + id);
      const panel = document.getElementById('panel-' + id);
      const isActive = id === tabId;
      if (btn) {
        btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        btn.tabIndex = isActive ? 0 : -1;
      }
      if (panel) {
        panel.hidden = !isActive;
      }
    });

    if (updateHash) {
      try {
        history.replaceState(null, '', '#' + tabId);
      } catch (e) {
        window.location.hash = tabId;
      }
    }
  }

  function initTabs() {
    const tablist = document.getElementById('mainTabList');
    if (!tablist) return;

    tablist.addEventListener('click', function (ev) {
      const btn = ev.target.closest('[data-tab]');
      if (!btn) return;
      activateTab(btn.getAttribute('data-tab'), true);
    });

    tablist.addEventListener('keydown', function (ev) {
      const idx = TABS.indexOf(state.activeTab);
      if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        const next = TABS[(idx + 1) % TABS.length];
        activateTab(next, true);
        const btn = document.getElementById('tab-' + next);
        if (btn) btn.focus();
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        const prev = TABS[(idx - 1 + TABS.length) % TABS.length];
        activateTab(prev, true);
        const btn = document.getElementById('tab-' + prev);
        if (btn) btn.focus();
      }
    });

    const initialHash = (window.location.hash || '').replace('#', '');
    activateTab(TABS.indexOf(initialHash) !== -1 ? initialHash : 'inspector', false);
  }

  // --------------------------------------------------------------------------
  // TEGEL-FALLBACK VOOR AMERSFOORT (PDOK BRT -> OpenStreetMap -> Vector)
  // --------------------------------------------------------------------------
  function attachTileFallbacks(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll('image.tile-img').forEach(function (img) {
      img.addEventListener('error', function () {
        const triedOsm = img.getAttribute('data-osm-tried') === '1';
        const osmUrl = img.getAttribute('data-osm-src');
        if (!triedOsm && osmUrl) {
          img.setAttribute('data-osm-tried', '1');
          img.setAttribute('href', osmUrl);
        } else {
          img.style.display = 'none';
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // TAB 1: KAART-INSPECTOR
  // --------------------------------------------------------------------------
  function getCurrentInspectorMap() {
    return DATA.INSPECTOR_MAPS.find(function (m) { return m.id === state.inspectorMapId; }) || DATA.INSPECTOR_MAPS[0];
  }

  function renderInspector() {
    const mapBtns = document.getElementById('inspectorMapBtns');
    const svgWrap = document.getElementById('inspectorSvgWrap');
    const elBtns = document.getElementById('inspectorElementBtns');
    const detail = document.getElementById('inspectorDetail');
    const mapInfo = document.getElementById('inspectorMapInfo');
    const hoverBar = document.getElementById('inspectorHoverBar');
    if (!mapBtns || !svgWrap || !elBtns || !detail || !mapInfo) return;

    const currentMap = getCurrentInspectorMap();

    mapBtns.innerHTML = DATA.INSPECTOR_MAPS.map(function (m) {
      const active = m.id === currentMap.id;
      return (
        '<button type="button" class="chip-btn' + (active ? ' is-active' : '') + '" ' +
        'data-inspector-map="' + m.id + '" aria-pressed="' + active + '">' +
        escapeHtml(m.tabLabel) + '</button>'
      );
    }).join('');

    svgWrap.innerHTML = currentMap.svg();
    attachTileFallbacks(svgWrap);
    applyInspectorSpotlight();

    const elKeys = ['titel', 'legenda', 'schaal', 'noordpijl'];
    elBtns.innerHTML = elKeys.map(function (k) {
      const info = DATA.INSPECTOR_ELEMENTS[k];
      const active = state.inspectorElement === k;
      const seen = !!state.seenElements[k];
      return (
        '<button type="button" class="el-toggle-btn' +
        (active ? ' is-active' : '') + (seen ? ' is-seen' : '') +
        '" data-select-el="' + k + '">' +
        '<span>' + escapeHtml(info.label) + '</span>' +
        '<span class="el-status">' + (active ? 'Actief' : seen ? '✓' : 'Kies') + '</span>' +
        '</button>'
      );
    }).join('');

    if (state.inspectorElement) {
      const el = DATA.INSPECTOR_ELEMENTS[state.inspectorElement];
      const note = currentMap.elementNotes[state.inspectorElement];
      detail.innerHTML =
        '<span class="detail-badge detail-badge-amber">Uitgelicht: ' + escapeHtml(el.label) + '</span>' +
        '<h3 class="card-title">' + escapeHtml(el.label) + ' — ' + escapeHtml(el.short) + '</h3>' +
        '<p style="margin:0 0 8px;font-size:0.9rem;">' + escapeHtml(el.role) + '</p>' +
        '<p style="margin:0;font-size:0.88rem;color:var(--accent);"><strong>Op deze kaart:</strong> ' + escapeHtml(note.reads) + '</p>' +
        '<details class="think-check">' +
        '<summary>Wat gaat er mis als dit element ontbreekt?</summary>' +
        '<p>' + escapeHtml(note.missing) + '</p>' +
        '</details>';
    } else {
      detail.innerHTML =
        '<span class="detail-badge">Alle 4 elementen</span>' +
        '<h3 class="card-title">Klik op een kaartelement</h3>' +
        '<p style="margin:0;font-size:0.9rem;color:var(--muted);">' +
        'Selecteer hierboven of direct op de kaart de <strong>titel</strong>, <strong>legenda</strong>, ' +
        '<strong>schaalbalk</strong> of <strong>noordpijl</strong>. De rest van de kaart dimt dan rustig weg.' +
        '</p>';
    }

    mapInfo.innerHTML =
      '<strong>' + escapeHtml(currentMap.category) + ':</strong> ' + escapeHtml(currentMap.description);

    if (hoverBar) {
      hoverBar.innerHTML = currentMap.interactiveProvinces
        ? '<span>Beweeg over een <strong>provincie</strong> voor het inwonersaantal per km² (open CBS-richtwaarde).</span>'
        : '<span>Tip: klik op <strong>titel</strong>, <strong>legenda</strong>, <strong>schaalbalk</strong> of <strong>noordpijl</strong> op de kaart.</span>';
    }

    // Klikbare elementen op SVG
    svgWrap.querySelectorAll('.map-el[data-element]').forEach(function (g) {
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', 'Licht kaartelement ' + g.getAttribute('data-element') + ' uit');
      g.addEventListener('click', function () {
        selectInspectorElement(g.getAttribute('data-element'));
      });
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectInspectorElement(g.getAttribute('data-element'));
        }
      });
    });

    // Provincie-hover op choropleet Nederland
    if (currentMap.interactiveProvinces && hoverBar) {
      svgWrap.querySelectorAll('.nl-prov[data-prov-id]').forEach(function (path) {
        const showProv = function () {
          const p = DATA.NL_PROVINCES.find(function (item) { return item.id === path.getAttribute('data-prov-id'); });
          if (!p) return;
          hoverBar.innerHTML =
            '<span><strong>' + escapeHtml(p.name) + '</strong> (hoofdstad: ' + escapeHtml(p.capital) + ') — ' +
            '<strong>' + fmtNl(p.density, 0) + ' inw./km²</strong> · ' + escapeHtml(p.napLabel) + '</span>';
        };
        path.addEventListener('mouseenter', showProv);
        path.addEventListener('focus', showProv);
        path.addEventListener('click', showProv);
      });
    }
  }

  function applyInspectorSpotlight() {
    const svgWrap = document.getElementById('inspectorSvgWrap');
    if (!svgWrap) return;
    const svg = svgWrap.querySelector('svg');
    if (!svg) return;

    const oldRing = svg.querySelector('.spotlight-ring');
    if (oldRing) oldRing.remove();

    const active = state.inspectorElement;
    svgWrap.classList.toggle('has-spotlight', !!active);
    svg.querySelectorAll('.map-el').forEach(function (g) {
      g.classList.toggle('is-spotlight', g.getAttribute('data-element') === active);
    });

    if (active) {
      const target = svg.querySelector('.map-el[data-element="' + active + '"]');
      if (target) {
        let bx = null;
        let by = null;
        let bw = null;
        let bh = null;
        const rawBox = target.getAttribute('data-bbox');
        if (rawBox) {
          const parts = rawBox.split(',').map(Number);
          if (parts.length === 4 && parts.every(isFinite)) {
            bx = parts[0];
            by = parts[1];
            bw = parts[2];
            bh = parts[3];
          }
        }
        if (bx === null && typeof target.getBBox === 'function') {
          try {
            const bb = target.getBBox();
            bx = bb.x;
            by = bb.y;
            bw = bb.width;
            bh = bb.height;
          } catch (e) {}
        }
        if (bx !== null) {
          const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          rect.setAttribute('class', 'spotlight-ring');
          rect.setAttribute('x', (bx - 4).toFixed(1));
          rect.setAttribute('y', (by - 4).toFixed(1));
          rect.setAttribute('width', (bw + 8).toFixed(1));
          rect.setAttribute('height', (bh + 8).toFixed(1));
          rect.setAttribute('rx', '10');
          target.appendChild(rect);
        }
      }
    }
  }

  function selectInspectorElement(elKey) {
    if (!elKey || !DATA.INSPECTOR_ELEMENTS[elKey]) return;
    state.inspectorElement = state.inspectorElement === elKey ? null : elKey;
    if (state.inspectorElement) {
      state.seenElements[elKey] = true;
      saveProgress();
      updateBadges();
    }
    renderInspector();
  }

  function initInspector() {
    const mapBtns = document.getElementById('inspectorMapBtns');
    const elBtns = document.getElementById('inspectorElementBtns');
    const resetBtn = document.getElementById('inspectorResetBtn');

    if (mapBtns) {
      mapBtns.addEventListener('click', function (ev) {
        const btn = ev.target.closest('[data-inspector-map]');
        if (!btn) return;
        state.inspectorMapId = btn.getAttribute('data-inspector-map');
        renderInspector();
      });
    }

    if (elBtns) {
      elBtns.addEventListener('click', function (ev) {
        const btn = ev.target.closest('[data-select-el]');
        if (!btn) return;
        selectInspectorElement(btn.getAttribute('data-select-el'));
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        state.inspectorElement = null;
        renderInspector();
      });
    }

    renderInspector();
  }

  // --------------------------------------------------------------------------
  // TAB 2: VERBANDEN-LEGGER
  // --------------------------------------------------------------------------
  function getCurrentComparePair() {
    return DATA.COMPARE_PAIRS.find(function (p) { return p.id === state.comparePairId; }) || DATA.COMPARE_PAIRS[0];
  }

  function updateCompareVisual() {
    const vp = document.getElementById('compareViewport');
    const range = document.getElementById('compareRange');
    const valEl = document.getElementById('compareRangeValue');
    const label = document.getElementById('compareRangeLabel');
    if (!vp || !range || !valEl || !label) return;

    const v = Math.max(0, Math.min(100, Number(state.compareValue)));
    vp.classList.toggle('is-opacity', state.compareMode === 'opacity');
    vp.style.setProperty('--split', v + '%');
    vp.style.setProperty('--alpha', String(v / 100));
    range.value = String(v);
    valEl.textContent = v + '%';
    label.textContent = state.compareMode === 'opacity' ? 'Dekking laag A:' : 'Schuifbalk:';
  }

  function renderSwatchList(items) {
    return (
      '<div class="swatch-list">' +
      items.map(function (it) {
        return (
          '<span class="swatch-item">' +
          '<span class="swatch-box" style="background:' + it.color + '"></span>' +
          escapeHtml(it.label) +
          '</span>'
        );
      }).join('') +
      '</div>'
    );
  }

  function renderCompare() {
    const pairBtns = document.getElementById('comparePairBtns');
    const bottom = document.getElementById('compareLayerBottom');
    const top = document.getElementById('compareLayerTop');
    const tagL = document.getElementById('compareTagLeft');
    const tagR = document.getElementById('compareTagRight');
    const legends = document.getElementById('compareLegends');
    const meta = document.getElementById('compareMeta');
    const steps = document.getElementById('compareSteps');
    const qBox = document.getElementById('compareQuestionBox');
    if (!pairBtns || !bottom || !top || !legends || !steps || !qBox) return;

    const pair = getCurrentComparePair();

    pairBtns.innerHTML = DATA.COMPARE_PAIRS.map(function (p) {
      const active = p.id === pair.id;
      return (
        '<button type="button" class="chip-btn' + (active ? ' is-active' : '') + '" ' +
        'data-compare-pair="' + p.id + '" aria-pressed="' + active + '">' +
        escapeHtml(p.tabLabel) + '</button>'
      );
    }).join('');

    bottom.innerHTML = pair.rightSvg();
    top.innerHTML = pair.leftSvg();
    if (tagL) tagL.textContent = pair.leftTitle;
    if (tagR) tagR.textContent = pair.rightTitle;
    if (meta) meta.textContent = pair.meta;

    legends.innerHTML =
      '<div class="mini-legend"><h4>Links / Laag A · ' + escapeHtml(pair.leftTitle) + '</h4>' + renderSwatchList(pair.leftLegend) + '</div>' +
      '<div class="mini-legend"><h4>Rechts / Laag B · ' + escapeHtml(pair.rightTitle) + '</h4>' + renderSwatchList(pair.rightLegend) + '</div>';

    steps.innerHTML = pair.steps.map(function (s, idx) {
      return (
        '<div class="step-card">' +
        '<span class="step-num">' + (idx + 1) + '</span>' +
        '<div><h4>' + escapeHtml(s.title) + '</h4><p>' + escapeHtml(s.text) + '</p></div>' +
        '</div>'
      );
    }).join('');

    const chosen = state.compareAnswers[pair.id];
    const hasAnswered = typeof chosen === 'number';
    qBox.innerHTML =
      '<span class="detail-badge">Denkvraag</span>' +
      '<p style="margin:4px 0 8px;font-weight:700;font-size:0.92rem;">' + escapeHtml(pair.question) + '</p>' +
      '<div class="option-list">' +
      pair.options.map(function (opt, idx) {
        let cls = 'option-btn';
        if (hasAnswered) {
          if (idx === pair.correct) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-compare-opt="' + idx + '"' + (hasAnswered ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + LETTERS[idx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      (hasAnswered
        ? '<div class="callout ' + (chosen === pair.correct ? 'callout-ok' : 'callout-err') + '">' +
          '<strong>' + (chosen === pair.correct ? 'Goed bedacht! ' : 'Nog even kijken: ') + '</strong>' +
          escapeHtml(pair.feedback) + '</div>'
        : '');

    updateCompareVisual();
  }

  function initCompare() {
    const pairBtns = document.getElementById('comparePairBtns');
    const modeBtns = document.getElementById('compareModeBtns');
    const range = document.getElementById('compareRange');
    const vp = document.getElementById('compareViewport');
    const qBox = document.getElementById('compareQuestionBox');

    if (pairBtns) {
      pairBtns.addEventListener('click', function (ev) {
        const btn = ev.target.closest('[data-compare-pair]');
        if (!btn) return;
        state.comparePairId = btn.getAttribute('data-compare-pair');
        renderCompare();
      });
    }

    if (modeBtns) {
      modeBtns.addEventListener('click', function (ev) {
        const btn = ev.target.closest('[data-compare-mode]');
        if (!btn) return;
        state.compareMode = btn.getAttribute('data-compare-mode');
        modeBtns.querySelectorAll('[data-compare-mode]').forEach(function (b) {
          const active = b.getAttribute('data-compare-mode') === state.compareMode;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        updateCompareVisual();
      });
    }

    if (range) {
      range.addEventListener('input', function () {
        state.compareValue = Number(range.value);
        updateCompareVisual();
      });
    }

    if (vp) {
      let dragging = false;
      const updateFromPointer = function (ev) {
        if (state.compareMode !== 'split') return;
        const rect = vp.getBoundingClientRect();
        if (!rect.width) return;
        const pct = Math.max(0, Math.min(100, ((ev.clientX - rect.left) / rect.width) * 100));
        state.compareValue = Math.round(pct);
        updateCompareVisual();
      };
      vp.addEventListener('pointerdown', function (ev) {
        if (state.compareMode !== 'split') return;
        dragging = true;
        if (vp.setPointerCapture) {
          try { vp.setPointerCapture(ev.pointerId); } catch (e) {}
        }
        updateFromPointer(ev);
      });
      vp.addEventListener('pointermove', function (ev) {
        if (!dragging) return;
        updateFromPointer(ev);
      });
      vp.addEventListener('pointerup', function () { dragging = false; });
      vp.addEventListener('pointercancel', function () { dragging = false; });
    }

    if (qBox) {
      qBox.addEventListener('click', function (ev) {
        const btn = ev.target.closest('[data-compare-opt]');
        if (!btn) return;
        const pair = getCurrentComparePair();
        state.compareAnswers[pair.id] = Number(btn.getAttribute('data-compare-opt'));
        renderCompare();
      });
    }

    renderCompare();
  }

  // --------------------------------------------------------------------------
  // TAB 3: SCHAAL & LINIAAL
  // --------------------------------------------------------------------------
  function renderScaleCompare() {
    const grid = document.getElementById('scaleCompareGrid');
    if (!grid) return;
    grid.innerHTML = DATA.SCALE_COMPARISON.map(function (s) {
      const active = s.id === state.activeScaleId;
      return (
        '<button type="button" class="scale-card' + (active ? ' is-active' : '') + '" data-scale-card="' + s.id + '">' +
        '<div class="scale-card-head">' +
        '<span class="scale-ratio">' + escapeHtml(s.ratio) + '</span>' +
        '<span class="scale-pill">' + escapeHtml(s.badge) + '</span>' +
        '</div>' +
        '<div class="scale-mini-svg">' + s.svg + '</div>' +
        '<p><strong>' + escapeHtml(s.cmMeans) + '</strong> · ' + escapeHtml(s.fraction) + '</p>' +
        '<p>' + escapeHtml(s.detail) + '</p>' +
        '</button>'
      );
    }).join('');
  }

  function updateCalculator() {
    const scaleInput = document.getElementById('calcScaleInput');
    const dirSelect = document.getElementById('calcDirection');
    const valInput = document.getElementById('calcValueInput');
    const valLabel = document.getElementById('calcValueLabel');
    const outBig = document.getElementById('calcResultBig');
    const outSteps = document.getElementById('calcResultSteps');
    const trap = document.getElementById('traptabelGrid');
    if (!scaleInput || !dirSelect || !valInput || !outBig || !outSteps || !trap) return;

    const scale = parseDutchNumber(scaleInput.value);
    const val = parseScaleOrDecimal(valInput.value);
    const dir = dirSelect.value;

    valLabel.textContent = dir === 'mapToReal'
      ? 'Afstand op de kaart (in cm)'
      : 'Afstand in het echt (in km)';

    document.querySelectorAll('#calcPresetBtns [data-scale-preset]').forEach(function (b) {
      b.classList.toggle('is-active', Number(b.getAttribute('data-scale-preset')) === scale);
    });

    if (!isFinite(scale) || scale <= 0 || !isFinite(val) || val < 0) {
      outBig.textContent = 'Vul geldige getallen in';
      outSteps.textContent = 'Bijvoorbeeld schaal 100000 en afstand 4.';
      return;
    }

    const cmSteps = ['cm', 'dm', 'm', 'dam', 'hm', 'km'];
    let targetUnit = 'km';

    if (dir === 'mapToReal') {
      const realCm = val * scale;
      const realM = realCm / 100;
      const realKm = realCm / 100000;
      if (realKm >= 1) {
        targetUnit = 'km';
        outBig.textContent = fmtNl(realKm, 2) + ' km in het echt';
        outSteps.innerHTML =
          '1) ' + fmtNl(val, 2) + ' cm × ' + fmtNl(scale, 0) + ' = ' + fmtNl(realCm, 0) + ' cm<br/>' +
          '2) cm → km (5 stappen ÷ 100.000) = <strong>' + fmtNl(realKm, 2) + ' km</strong>';
      } else {
        targetUnit = 'm';
        outBig.textContent = fmtNl(realM, 1) + ' m in het echt';
        outSteps.innerHTML =
          '1) ' + fmtNl(val, 2) + ' cm × ' + fmtNl(scale, 0) + ' = ' + fmtNl(realCm, 0) + ' cm<br/>' +
          '2) cm → m (2 stappen ÷ 100) = <strong>' + fmtNl(realM, 1) + ' m</strong>';
      }
    } else {
      targetUnit = 'km';
      const realCm = val * 100000;
      const mapCm = realCm / scale;
      outBig.textContent = fmtNl(mapCm, 2) + ' cm op de kaart';
      outSteps.innerHTML =
        '1) ' + fmtNl(val, 2) + ' km → cm (5 stappen × 100.000) = ' + fmtNl(realCm, 0) + ' cm<br/>' +
        '2) ' + fmtNl(realCm, 0) + ' ÷ ' + fmtNl(scale, 0) + ' = <strong>' + fmtNl(mapCm, 2) + ' cm</strong>';
    }

    const endIdx = cmSteps.indexOf(targetUnit);
    trap.querySelectorAll('.trap-step').forEach(function (el, idx) {
      el.classList.toggle('is-active', idx === 0 || idx === endIdx);
      el.classList.toggle('is-path', idx > 0 && idx < endIdx);
    });
  }

  function getRulerTasksList() {
    return typeof DATA.getRulerTasks === 'function' ? DATA.getRulerTasks() : [];
  }

  function getCurrentRulerTask() {
    const list = getRulerTasksList();
    return list[state.rulerTaskIndex] || list[0];
  }

  function renderRulerTask() {
    const tasks = getRulerTasksList();
    const task = getCurrentRulerTask();
    const btns = document.getElementById('rulerTaskBtns');
    const title = document.getElementById('rulerTaskTitle');
    const prompt = document.getElementById('rulerTaskPrompt');
    const wrap = document.getElementById('rulerSvgWrap');
    const unit = document.getElementById('rulerAnswerUnit');
    const input = document.getElementById('rulerAnswerInput');
    const fb = document.getElementById('rulerFeedback');
    if (!task || !btns || !title || !prompt || !wrap || !unit || !input || !fb) return;

    btns.innerHTML = tasks.map(function (t, i) {
      const done = !!state.rulerSolved[t.id];
      const active = i === state.rulerTaskIndex;
      return (
        '<button type="button" class="chip-btn' + (active ? ' is-active' : '') + '" data-ruler-idx="' + i + '">' +
        (i + 1) + (done ? ' ✓' : '') + '</button>'
      );
    }).join('');

    title.textContent = task.title;
    prompt.textContent = task.prompt;
    unit.textContent = task.unit;
    input.value = '';
    fb.innerHTML = '';

    wrap.innerHTML = DATA.buildRulerMapSVG(task);
    attachTileFallbacks(wrap);
    const svg = wrap.querySelector('#rulerSvg');
    if (svg) {
      svg.addEventListener('click', function (ev) {
        const pt = svg.createSVGPoint();
        pt.x = ev.clientX;
        pt.y = ev.clientY;
        const local = pt.matrixTransform(svg.getScreenCTM().inverse());
        // Magnetisch vastklikken als je dicht bij doel A of B klikt
        let x = local.x;
        let y = local.y;
        [task.ptA, task.ptB].forEach(function (target) {
          if (Math.hypot(x - target.x, y - target.y) < 18) {
            x = target.x;
            y = target.y;
          }
        });
        if (!state.rulerPtA || (state.rulerPtA && state.rulerPtB)) {
          state.rulerPtA = { x: x, y: y };
          state.rulerPtB = null;
        } else {
          state.rulerPtB = { x: x, y: y };
        }
        drawRulerOverlay();
      });
    }
    drawRulerOverlay();
  }

  function drawRulerOverlay() {
    const task = getCurrentRulerTask();
    const overlay = document.getElementById('rulerOverlay');
    const status = document.getElementById('rulerStatusBar');
    if (!overlay || !status) return;

    let html = '';
    if (state.rulerPtA) {
      html += '<circle cx="' + state.rulerPtA.x.toFixed(1) + '" cy="' + state.rulerPtA.y.toFixed(1) + '" r="6" fill="#1f4539" stroke="#ffffff" stroke-width="2"/>';
    }
    if (state.rulerPtA && state.rulerPtB) {
      const dx = state.rulerPtB.x - state.rulerPtA.x;
      const dy = state.rulerPtB.y - state.rulerPtA.y;
      const distPx = Math.hypot(dx, dy);
      const distCm = distPx / task.pxPerCm;
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      const midX = (state.rulerPtA.x + state.rulerPtB.x) / 2;
      const midY = (state.rulerPtA.y + state.rulerPtB.y) / 2;

      // Teken echte maatstreepjes per cm en halve cm
      let ticks = '';
      const maxCm = Math.ceil(distCm);
      for (let i = 0; i <= maxCm * 2; i++) {
        const tx = i * (task.pxPerCm / 2);
        if (tx > distPx + 1) break;
        const isFull = i % 2 === 0;
        ticks += '<line x1="' + tx.toFixed(1) + '" y1="0" x2="' + tx.toFixed(1) + '" y2="' + (isFull ? 10 : 6) + '" stroke="#162521" stroke-width="1.1"/>';
      }

      html +=
        '<g transform="translate(' + state.rulerPtA.x.toFixed(1) + ',' + state.rulerPtA.y.toFixed(1) + ') rotate(' + angle.toFixed(2) + ')">' +
        '<rect x="0" y="0" width="' + Math.max(distPx, 8).toFixed(1) + '" height="18" rx="3" fill="#fef3e2" fill-opacity="0.9" stroke="#b45309" stroke-width="1.3"/>' +
        ticks +
        '</g>' +
        '<line x1="' + state.rulerPtA.x.toFixed(1) + '" y1="' + state.rulerPtA.y.toFixed(1) + '" x2="' + state.rulerPtB.x.toFixed(1) + '" y2="' + state.rulerPtB.y.toFixed(1) + '" stroke="#d97706" stroke-width="2.5"/>' +
        '<circle cx="' + state.rulerPtB.x.toFixed(1) + '" cy="' + state.rulerPtB.y.toFixed(1) + '" r="6" fill="#d97706" stroke="#ffffff" stroke-width="2"/>' +
        '<g transform="translate(' + midX.toFixed(1) + ',' + (midY - 22).toFixed(1) + ')">' +
        '<rect x="-36" y="-11" width="72" height="21" rx="10" fill="#1f4539"/>' +
        '<text x="0" y="3" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff" font-family="IBM Plex Mono, monospace">' + fmtNl(distCm, 1) + ' cm</text>' +
        '</g>';

      status.innerHTML =
        '<span>Gemeten afstand op de kaart: <strong>' + fmtNl(distCm, 2) + ' cm</strong>. Reken dit nu om naar <strong>' + task.unit + '</strong>!</span>' +
        '<button type="button" class="btn btn-sm" id="rulerClearBtn">Wis meting</button>';
    } else if (state.rulerPtA) {
      status.innerHTML =
        '<span>Punt A geplaatst! Klik nu op <strong>punt B</strong> (' + escapeHtml(task.ptB.name) + ').</span>' +
        '<button type="button" class="btn btn-sm" id="rulerClearBtn">Wis meting</button>';
    } else {
      status.innerHTML =
        '<span>Klik op de kaart eerst op <strong>' + escapeHtml(task.ptA.name) + '</strong> en daarna op <strong>' + escapeHtml(task.ptB.name) + '</strong>.</span>' +
        '<button type="button" class="btn btn-sm" id="rulerClearBtn">Wis meting</button>';
    }

    overlay.innerHTML = html;
    const clearBtn = document.getElementById('rulerClearBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        state.rulerPtA = null;
        state.rulerPtB = null;
        drawRulerOverlay();
      });
    }
  }

  function checkRulerAnswer() {
    const task = getCurrentRulerTask();
    const input = document.getElementById('rulerAnswerInput');
    const fb = document.getElementById('rulerFeedback');
    if (!input || !fb) return;

    const userVal = parseScaleOrDecimal(input.value);
    const exactPx = Math.hypot(task.ptB.x - task.ptA.x, task.ptB.y - task.ptA.y);
    const exactCm = exactPx / task.pxPerCm;
    const exactReal = exactCm * task.cmToUnit;
    const tolerance = Math.max(exactReal * 0.12, task.unit === 'm' ? 80 : 14);

    if (!isFinite(userVal)) {
      fb.innerHTML = '<div class="callout callout-amber">Vul eerst een getal in (in <strong>' + task.unit + '</strong>).</div>';
      return;
    }

    if (Math.abs(userVal - exactReal) <= tolerance) {
      state.rulerSolved[task.id] = true;
      fb.innerHTML =
        '<div class="callout callout-ok"><strong>Heel goed gemeten!</strong> ' +
        'De precieze afstand is <strong>' + fmtNl(exactCm, 1) + ' cm × ' + fmtNl(task.cmToUnit, 0) + ' ' + task.unit + ' ≈ ' + fmtNl(exactReal, 0) + ' ' + task.unit + '</strong>.</div>';
      renderRulerTaskButtonsOnly();
    } else {
      fb.innerHTML =
        '<div class="callout callout-err"><strong>Bijna!</strong> Meet precies van ' + escapeHtml(task.ptA.name) +
        ' naar ' + escapeHtml(task.ptB.name) + ' (' + fmtNl(exactCm, 1) + ' cm) en doe × ' + fmtNl(task.cmToUnit, 0) +
        '. Dat geeft ongeveer <strong>' + fmtNl(exactReal, 0) + ' ' + task.unit + '</strong>.</div>';
    }
  }

  function renderRulerTaskButtonsOnly() {
    const btns = document.getElementById('rulerTaskBtns');
    if (!btns) return;
    btns.innerHTML = getRulerTasksList().map(function (t, i) {
      const done = !!state.rulerSolved[t.id];
      const active = i === state.rulerTaskIndex;
      return (
        '<button type="button" class="chip-btn' + (active ? ' is-active' : '') + '" data-ruler-idx="' + i + '">' +
        (i + 1) + (done ? ' ✓' : '') + '</button>'
      );
    }).join('');
  }

  function initScale() {
    renderScaleCompare();
    const scaleGrid = document.getElementById('scaleCompareGrid');
    if (scaleGrid) {
      scaleGrid.addEventListener('click', function (ev) {
        const card = ev.target.closest('[data-scale-card]');
        if (!card) return;
        state.activeScaleId = card.getAttribute('data-scale-card');
        renderScaleCompare();
      });
    }

    const presetBtns = document.getElementById('calcPresetBtns');
    const scaleInput = document.getElementById('calcScaleInput');
    const dirSelect = document.getElementById('calcDirection');
    const valInput = document.getElementById('calcValueInput');

    if (presetBtns && scaleInput) {
      presetBtns.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-scale-preset]');
        if (!b) return;
        scaleInput.value = b.getAttribute('data-scale-preset');
        updateCalculator();
      });
    }
    if (scaleInput) scaleInput.addEventListener('input', updateCalculator);
    if (dirSelect) dirSelect.addEventListener('change', updateCalculator);
    if (valInput) valInput.addEventListener('input', updateCalculator);
    updateCalculator();

    const rulerBtns = document.getElementById('rulerTaskBtns');
    if (rulerBtns) {
      rulerBtns.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-ruler-idx]');
        if (!b) return;
        state.rulerTaskIndex = Number(b.getAttribute('data-ruler-idx'));
        state.rulerPtA = null;
        state.rulerPtB = null;
        renderRulerTask();
      });
    }

    const checkBtn = document.getElementById('rulerCheckBtn');
    const hintBtn = document.getElementById('rulerHintBtn');
    if (checkBtn) checkBtn.addEventListener('click', checkRulerAnswer);
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        const fb = document.getElementById('rulerFeedback');
        if (fb) fb.innerHTML = '<div class="callout callout-amber"><strong>Tip:</strong> ' + escapeHtml(getCurrentRulerTask().hint) + '</div>';
      });
    }

    renderRulerTask();
  }

  // --------------------------------------------------------------------------
  // TAB 4: ATLAS & ZOEKVAK
  // --------------------------------------------------------------------------
  function renderAtlasEntries() {
    const grid = document.getElementById('atlasEntriesGrid');
    const detail = document.getElementById('atlasEntryDetail');
    if (!grid || !detail) return;

    grid.innerHTML = DATA.ATLAS_ENTRIES.map(function (e) {
      const active = e.id === state.activeAtlasEntry;
      return (
        '<button type="button" class="atlas-entry-card' + (active ? ' is-active' : '') + '" data-atlas-entry="' + e.id + '">' +
        '<span class="detail-badge">' + escapeHtml(e.tag) + '</span>' +
        '<h3>' + escapeHtml(e.title) + '</h3>' +
        '<p>' + escapeHtml(e.short) + '</p>' +
        '</button>'
      );
    }).join('');

    const cur = DATA.ATLAS_ENTRIES.find(function (e) { return e.id === state.activeAtlasEntry; }) || DATA.ATLAS_ENTRIES[0];
    detail.innerHTML = '<strong>' + escapeHtml(cur.title) + ':</strong> ' + escapeHtml(cur.detail);
  }

  function renderGridTrainer() {
    const task = DATA.GRID_TASKS[state.gridTaskIndex] || DATA.GRID_TASKS[0];
    const pill = document.getElementById('gridProgressPill');
    const regBox = document.getElementById('miniRegisterBox');
    const wrap = document.getElementById('searchGridWrap');
    const fb = document.getElementById('gridFeedback');
    if (!pill || !regBox || !wrap || !fb) return;

    pill.innerHTML = 'Opdracht <strong>' + (state.gridTaskIndex + 1) + ' / ' + DATA.GRID_TASKS.length + '</strong>';

    regBox.innerHTML =
      '<div style="font-family:var(--font-body);font-size:0.75rem;font-weight:700;color:var(--muted);text-transform:uppercase;margin-bottom:4px;">Voorbeeld uit naamregister</div>' +
      DATA.GRID_TASKS.map(function (t, i) {
        const isTarget = i === state.gridTaskIndex;
        const solved = !!state.gridSolved[t.cityId];
        return (
          '<div class="register-row' + (isTarget ? ' is-target' : '') + '">' +
          '<span>' + escapeHtml(t.city) + '</span>' +
          '<span>' + (solved ? escapeHtml(t.correctCell) + ' ✓' : isTarget ? 'Klik het juiste vak!' : '…') + '</span>' +
          '</div>'
        );
      }).join('');

    wrap.innerHTML = DATA.buildSearchGridSVG();
    const solvedHere = !!state.gridSolved[task.cityId];
    if (solvedHere) {
      const targetCell = wrap.querySelector('[data-cell="' + task.correctCell + '"]');
      if (targetCell) targetCell.classList.add('is-ok');
      fb.innerHTML =
        '<div class="callout callout-ok" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<span><strong>Goed gevonden!</strong> ' + escapeHtml(task.city) + ' ligt in vak <strong>' + task.correctCell + '</strong>.</span>' +
        (state.gridTaskIndex < DATA.GRID_TASKS.length - 1
          ? '<button type="button" class="btn btn-primary btn-sm" id="gridNextBtn">Volgende stad &rarr;</button>'
          : '<button type="button" class="btn btn-sm" id="gridRestartBtn">Opnieuw oefenen</button>') +
        '</div>';
      const nextBtn = document.getElementById('gridNextBtn');
      if (nextBtn) nextBtn.addEventListener('click', function () { state.gridTaskIndex += 1; renderGridTrainer(); });
      const restartBtn = document.getElementById('gridRestartBtn');
      if (restartBtn) restartBtn.addEventListener('click', function () { state.gridTaskIndex = 0; state.gridSolved = {}; renderGridTrainer(); });
    } else {
      fb.innerHTML = '<div class="callout">Klik op het vak in het raster waarin <strong>' + escapeHtml(task.city) + '</strong> ligt.</div>';
    }

    wrap.querySelectorAll('.grid-cell').forEach(function (cell) {
      const handle = function () {
        if (state.gridSolved[task.cityId]) return;
        const code = cell.getAttribute('data-cell');
        if (code === task.correctCell) {
          state.gridSolved[task.cityId] = true;
          renderGridTrainer();
        } else {
          cell.classList.add('is-err');
          fb.innerHTML =
            '<div class="callout callout-err"><strong>Niet vak ' + escapeHtml(code) + '.</strong> ' +
            'Tip: ' + escapeHtml(task.hint) + '</div>';
          setTimeout(function () { cell.classList.remove('is-err'); }, 900);
        }
      };
      cell.addEventListener('click', handle);
      cell.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); handle(); }
      });
    });
  }

  function renderAtlasScenario() {
    const box = document.getElementById('atlasScenarioBox');
    if (!box) return;
    const sc = DATA.ATLAS_SCENARIOS[state.atlasScenarioIndex];
    const chosen = state.atlasScenarioAnswers[state.atlasScenarioIndex];
    const answered = typeof chosen === 'number';

    box.innerHTML =
      '<div class="scenario-box" style="margin-top:0;">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
      '<span class="detail-badge">Scenario ' + (state.atlasScenarioIndex + 1) + ' / ' + DATA.ATLAS_SCENARIOS.length + '</span>' +
      '</div>' +
      '<p style="margin:0 0 8px;font-weight:700;font-size:0.93rem;">' + escapeHtml(sc.q) + '</p>' +
      '<div class="option-list">' +
      sc.options.map(function (opt, idx) {
        let cls = 'option-btn';
        if (answered) {
          if (idx === sc.correct) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-sc-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + LETTERS[idx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      (answered
        ? '<div class="callout ' + (chosen === sc.correct ? 'callout-ok' : 'callout-err') + '" style="margin-bottom:10px;">' +
          escapeHtml(sc.feedback) + '</div>'
        : '') +
      '<div class="btn-row" style="justify-content:space-between;">' +
      '<button type="button" class="btn btn-sm" data-sc-nav="-1"' + (state.atlasScenarioIndex === 0 ? ' disabled' : '') + '>&larr; Vorige</button>' +
      '<button type="button" class="btn btn-sm" data-sc-nav="1"' + (state.atlasScenarioIndex === DATA.ATLAS_SCENARIOS.length - 1 ? ' disabled' : '') + '>Volgende &rarr;</button>' +
      '</div>' +
      '</div>';
  }

  function initAtlas() {
    renderAtlasEntries();
    renderGridTrainer();
    renderAtlasScenario();

    const entriesGrid = document.getElementById('atlasEntriesGrid');
    if (entriesGrid) {
      entriesGrid.addEventListener('click', function (ev) {
        const card = ev.target.closest('[data-atlas-entry]');
        if (!card) return;
        state.activeAtlasEntry = card.getAttribute('data-atlas-entry');
        renderAtlasEntries();
      });
    }

    const scBox = document.getElementById('atlasScenarioBox');
    if (scBox) {
      scBox.addEventListener('click', function (ev) {
        const opt = ev.target.closest('[data-sc-opt]');
        if (opt) {
          state.atlasScenarioAnswers[state.atlasScenarioIndex] = Number(opt.getAttribute('data-sc-opt'));
          renderAtlasScenario();
          return;
        }
        const nav = ev.target.closest('[data-sc-nav]');
        if (nav) {
          const next = state.atlasScenarioIndex + Number(nav.getAttribute('data-sc-nav'));
          state.atlasScenarioIndex = Math.max(0, Math.min(DATA.ATLAS_SCENARIOS.length - 1, next));
          renderAtlasScenario();
        }
      });
    }

    const ownList = document.getElementById('ownAtlasList');
    if (ownList) {
      ownList.innerHTML = DATA.OWN_ATLAS_PROMPTS.map(function (p) {
        return '<li style="margin-bottom:5px;">' + escapeHtml(p) + '</li>';
      }).join('');
    }
  }

  // --------------------------------------------------------------------------
  // TAB 5: BEGRIPPEN & WELK WOORD WEG?
  // --------------------------------------------------------------------------
  function renderConcepts() {
    const filterRow = document.getElementById('conceptFilterBtns');
    const grid = document.getElementById('conceptsGrid');
    if (!filterRow || !grid) return;

    const cats = ['Alle', 'Kaartelementen', 'Kaartsoorten', 'Schaal', 'Kaartanalyse'];
    filterRow.innerHTML = cats.map(function (c) {
      const active = state.conceptFilter === c;
      return '<button type="button" class="chip-btn' + (active ? ' is-active' : '') + '" data-concept-cat="' + c + '">' + c + '</button>';
    }).join('');

    const visible = state.conceptFilter === 'Alle'
      ? DATA.CONCEPTS
      : DATA.CONCEPTS.filter(function (c) { return c.cat === state.conceptFilter; });

    grid.innerHTML = visible.map(function (c) {
      const known = !!state.knownConcepts[c.id];
      return (
        '<div class="flip-card' + (known ? ' is-known' : '') + '" data-flip-id="' + c.id + '" tabindex="0" role="button" aria-label="Begrip ' + escapeHtml(c.term) + ', klik om om te draaien">' +
        '<div class="flip-inner">' +
        '<div class="flip-face flip-front">' +
        '<span class="flip-cat">' + escapeHtml(c.cat) + '</span>' +
        '<h3 class="flip-term">' + escapeHtml(c.term) + '</h3>' +
        '<div class="flip-footer"><span>Klik voor uitleg</span><span>' + (known ? '✓ Geleerd' : '↻ Omdraaien') + '</span></div>' +
        '</div>' +
        '<div class="flip-face flip-back">' +
        '<div><p class="flip-def">' + escapeHtml(c.def) + '</p>' +
        '<p class="flip-example">' + escapeHtml(c.ex) + '</p></div>' +
        '<div class="flip-footer" style="color:#d7e8e0;">' +
        '<span>Klik om terug te draaien</span>' +
        '<button type="button" class="know-btn' + (known ? ' is-known' : '') + '" data-know-id="' + c.id + '">' +
        (known ? 'Ken ik ✓' : 'Markeer als bekend') + '</button>' +
        '</div>' +
        '</div>' +
        '</div>' +
        '</div>'
      );
    }).join('');
  }

  function renderOddOneOut() {
    const grid = document.getElementById('oddOneOutGrid');
    if (!grid) return;

    grid.innerHTML = DATA.ODD_ONE_OUT.map(function (round, rIdx) {
      const chosen = state.oddAnswers[rIdx];
      const answered = typeof chosen === 'number';
      return (
        '<article class="odd-card">' +
        '<h3>' + escapeHtml(round.title) + '</h3>' +
        '<p style="margin:0 0 9px;font-size:0.83rem;color:var(--muted);">Welk woord hoort er niet bij?</p>' +
        '<div class="odd-words">' +
        round.words.map(function (w, wIdx) {
          let cls = 'odd-word-btn';
          if (answered) {
            if (wIdx === round.correct) cls += ' is-correct';
            else if (wIdx === chosen) cls += ' is-wrong';
          }
          return '<button type="button" class="' + cls + '" data-odd-round="' + rIdx + '" data-odd-word="' + wIdx + '"' + (answered ? ' disabled' : '') + '>' + escapeHtml(w) + '</button>';
        }).join('') +
        '</div>' +
        (answered
          ? '<div class="callout ' + (chosen === round.correct ? 'callout-ok' : 'callout-err') + '" style="font-size:0.83rem;">' +
            '<strong>' + (chosen === round.correct ? 'Scherp! ' : 'Bijna: ') + '</strong>' + escapeHtml(round.explanation) + '</div>'
          : '') +
        '</article>'
      );
    }).join('');
  }

  function initConcepts() {
    renderConcepts();
    renderOddOneOut();

    const filterRow = document.getElementById('conceptFilterBtns');
    if (filterRow) {
      filterRow.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-concept-cat]');
        if (!b) return;
        state.conceptFilter = b.getAttribute('data-concept-cat');
        renderConcepts();
      });
    }

    const grid = document.getElementById('conceptsGrid');
    if (grid) {
      grid.addEventListener('click', function (ev) {
        const knowBtn = ev.target.closest('[data-know-id]');
        if (knowBtn) {
          ev.stopPropagation();
          const id = knowBtn.getAttribute('data-know-id');
          state.knownConcepts[id] = !state.knownConcepts[id];
          saveProgress();
          updateBadges();
          renderConcepts();
          return;
        }
        const card = ev.target.closest('.flip-card');
        if (card) card.classList.toggle('is-flipped');
      });
      grid.addEventListener('keydown', function (ev) {
        const card = ev.target.closest('.flip-card');
        if (!card) return;
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          card.classList.toggle('is-flipped');
        }
      });
    }

    const oddGrid = document.getElementById('oddOneOutGrid');
    if (oddGrid) {
      oddGrid.addEventListener('click', function (ev) {
        const b = ev.target.closest('[data-odd-round]');
        if (!b) return;
        const r = Number(b.getAttribute('data-odd-round'));
        const w = Number(b.getAttribute('data-odd-word'));
        state.oddAnswers[r] = w;
        renderOddOneOut();
      });
    }
  }

  // --------------------------------------------------------------------------
  // TAB 6: KAART-CHALLENGE
  // --------------------------------------------------------------------------
  function renderQuiz() {
    const stage = document.getElementById('quizStage');
    const badge = document.getElementById('quizLevelBadge');
    const fill = document.getElementById('quizProgressFill');
    const counter = document.getElementById('quizCounter');
    if (!stage || !badge || !fill || !counter) return;

    const total = DATA.QUIZ_QUESTIONS.length;
    if (state.quizIndex >= total) {
      const counts = { 1: [0, 0], 2: [0, 0], 3: [0, 0] };
      let totalCorrect = 0;
      DATA.QUIZ_QUESTIONS.forEach(function (q, i) {
        counts[q.level][1] += 1;
        if (state.quizAnswers[i] === q.correct) {
          counts[q.level][0] += 1;
          totalCorrect += 1;
        }
      });
      updateBadges();

      let tipTab = 'De Kaart-Challenge ging uitstekend! Oefen eventueel nog met je eigen atlas.';
      if (counts[1][0] < 2) tipTab = 'Tip: kijk nog eens rustig bij <strong>1. Kaart-Inspector</strong> en <strong>4. Atlas &amp; Zoekvak</strong>.';
      else if (counts[2][0] < 2) tipTab = 'Tip: oefen de traptabel en liniaal nog eens extra bij <strong>3. Schaal &amp; Liniaal</strong>.';
      else if (counts[3][0] < 2) tipTab = 'Tip: vergelijk de kaartparen opnieuw bij <strong>2. Verbanden-Legger</strong> en lees de gouden regel na.';

      badge.className = 'level-badge';
      badge.textContent = 'Uitslag';
      fill.style.width = '100%';
      counter.textContent = total + ' / ' + total;

      stage.innerHTML =
        '<div style="text-align:center;">' +
        '<span class="detail-badge detail-badge-amber">Kaart-Challenge voltooid</span>' +
        '<h3 class="quiz-question" style="font-size:1.6rem;">Jouw score: ' + totalCorrect + ' van de ' + total + '</h3>' +
        '<p style="color:var(--muted);margin:0;">Hieronder zie je hoe je per denkniveau hebt gescoord.</p>' +
        '</div>' +
        '<div class="summary-levels">' +
        '<div class="summary-level-box"><span>Niveau 1 · Kennis</span><strong>' + counts[1][0] + ' / ' + counts[1][1] + '</strong></div>' +
        '<div class="summary-level-box"><span>Niveau 2 · Inzicht</span><strong>' + counts[2][0] + ' / ' + counts[2][1] + '</strong></div>' +
        '<div class="summary-level-box"><span>Niveau 3 · Toepassing</span><strong>' + counts[3][0] + ' / ' + counts[3][1] + '</strong></div>' +
        '</div>' +
        '<div class="callout callout-green" style="margin-bottom:14px;">' + tipTab + '</div>' +
        '<div class="btn-row" style="justify-content:center;">' +
        '<button type="button" class="btn btn-primary" id="quizRestartBtn">Opnieuw spelen</button>' +
        '<button type="button" class="btn" id="quizReviewBtn">Bekijk eerste vraag</button>' +
        '</div>';

      const restart = document.getElementById('quizRestartBtn');
      const review = document.getElementById('quizReviewBtn');
      if (restart) {
        restart.addEventListener('click', function () {
          state.quizIndex = 0;
          state.quizAnswers = {};
          renderQuiz();
        });
      }
      if (review) {
        review.addEventListener('click', function () {
          state.quizIndex = 0;
          renderQuiz();
        });
      }
      return;
    }

    const q = DATA.QUIZ_QUESTIONS[state.quizIndex];
    const chosen = state.quizAnswers[state.quizIndex];
    const answered = typeof chosen === 'number';

    badge.className = 'level-badge level-' + q.level;
    badge.textContent = q.levelName;
    fill.style.width = (((state.quizIndex + 1) / total) * 100).toFixed(0) + '%';
    counter.textContent = 'Vraag ' + (state.quizIndex + 1) + ' / ' + total;

    stage.innerHTML =
      '<p class="quiz-question">' + escapeHtml(q.q) + '</p>' +
      (q.media ? '<div class="quiz-media">' + q.media() + '</div>' : '') +
      '<div class="option-list">' +
      q.options.map(function (opt, idx) {
        let cls = 'option-btn';
        if (answered) {
          if (idx === q.correct) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-quiz-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + LETTERS[idx] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('') +
      '</div>' +
      (answered
        ? '<div class="callout ' + (chosen === q.correct ? 'callout-ok' : 'callout-err') + '">' +
          '<strong>' + (chosen === q.correct ? 'Goed! ' : 'Niet helemaal: ') + '</strong>' +
          escapeHtml(q.feedback) + '</div>' +
          (q.biggsTip ? '<div class="biggs-tip"><strong>Verdieping:</strong> ' + escapeHtml(q.biggsTip) + '</div>' : '')
        : '') +
      '<div class="btn-row" style="justify-content:space-between;margin-top:14px;">' +
      '<button type="button" class="btn btn-sm" id="quizPrevBtn"' + (state.quizIndex === 0 ? ' disabled' : '') + '>&larr; Vorige</button>' +
      '<button type="button" class="btn btn-primary btn-sm" id="quizNextBtn"' + (!answered ? ' disabled' : '') + '>' +
      (state.quizIndex === total - 1 ? 'Bekijk uitslag &rarr;' : 'Volgende vraag &rarr;') + '</button>' +
      '</div>';

    stage.querySelectorAll('[data-quiz-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.quizAnswers[state.quizIndex] = Number(btn.getAttribute('data-quiz-opt'));
        updateBadges();
        renderQuiz();
      });
    });

    const prevBtn = document.getElementById('quizPrevBtn');
    const nextBtn = document.getElementById('quizNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', function () { state.quizIndex -= 1; renderQuiz(); });
    if (nextBtn) nextBtn.addEventListener('click', function () { state.quizIndex += 1; renderQuiz(); });
  }

  // --------------------------------------------------------------------------
  // OPSTARTEN
  // --------------------------------------------------------------------------
  function boot() {
    loadProgress();
    updateBackLink();
    initTabs();
    initInspector();
    initCompare();
    initScale();
    initAtlas();
    initConcepts();
    renderQuiz();
    updateBadges();

    if (typeof DATA.ensureGeoDataLoaded === 'function') {
      DATA.ensureGeoDataLoaded(function () {
        renderInspector();
        renderCompare();
        renderGridTrainer();
        const rulerInput = document.getElementById('rulerAnswerInput');
        if (!state.rulerPtA && (!rulerInput || !rulerInput.value.trim())) {
          renderRulerTask();
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
