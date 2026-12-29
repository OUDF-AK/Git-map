/* ==========================================================================
   AK-OUDF.NL — Centrale UI-controller voor "Ontstaan van een agglomeratie"
   ========================================================================== */

(function () {
  'use strict';

  var state = {
    mode: 'discover',        // 'discover' | 'practice'
    view: 'anim',            // 'anim' | 'real'
    subtab: 'find',          // 'find' | 'order' | 'quiz'
    t: 0,                    // 0..3 continu
    playing: false,
    userLabelsPref: true,
    activeConceptId: 'centrale-stad',
    currentPresetId: 'chicago',
    lastFrameTs: 0,
    rafId: null
  };

  function getCurrentPhaseIndex(tVal) {
    if (tVal < 0.75) return 0;
    if (tVal < 1.65) return 1;
    if (tVal < 2.45) return 2;
    return 3;
  }

  function interpolateKpis(tVal) {
    var kfs = window.AggloData.KPI_KEYFRAMES;
    for (var i = 0; i < kfs.length - 1; i++) {
      var a = kfs[i];
      var b = kfs[i + 1];
      if (tVal >= a.t && tVal <= b.t) {
        var f = (tVal - a.t) / (b.t - a.t);
        return {
          year: Math.round(a.year + (b.year - a.year) * f),
          suburbShare: Math.round(a.suburbShare + (b.suburbShare - a.suburbShare) * f),
          builtIndex: Math.round(a.builtIndex + (b.builtIndex - a.builtIndex) * f),
          commuteKm: (a.commuteKm + (b.commuteKm - a.commuteKm) * f)
        };
      }
    }
    return kfs[kfs.length - 1];
  }

  function isSearchActive() {
    return state.mode === 'practice' && state.subtab === 'find' && state.view === 'anim';
  }

  function syncLabelsState() {
    var searchOn = isSearchActive();
    var btn = document.getElementById('labelsToggleBtn');
    var banner = document.getElementById('searchBanner');
    var effectiveShow = searchOn ? false : state.userLabelsPref;

    if (btn) {
      btn.disabled = searchOn;
      btn.setAttribute('aria-pressed', effectiveShow ? 'true' : 'false');
    }
    if (banner) {
      banner.hidden = !searchOn;
    }
    if (window.AggloCanvas) {
      window.AggloCanvas.setSearchActive(searchOn);
      window.AggloCanvas.setShowLabels(effectiveShow);
    }
  }

  function renderPhaseCard(phaseIdx) {
    var phase = window.AggloData.PHASES[phaseIdx];
    if (!phase) return;

    document.getElementById('phaseBadge').textContent = phase.shortTitle + ' van 4';
    document.getElementById('phaseYears').textContent = phase.years;
    document.getElementById('phaseTitle').textContent = phase.title;
    document.getElementById('phaseSummary').textContent = phase.summary;

    var ul = document.getElementById('phaseBullets');
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    phase.bullets.forEach(function (html) {
      var li = document.createElement('li');
      li.innerHTML = html;
      ul.appendChild(li);
    });

    document.getElementById('phaseMisconception').innerHTML = phase.misconception;

    var phaseBtns = document.querySelectorAll('.phase-btn');
    phaseBtns.forEach(function (b) {
      var p = Number(b.getAttribute('data-phase'));
      b.setAttribute('aria-pressed', p === phaseIdx ? 'true' : 'false');
    });
  }

  function renderConcepts() {
    var wrap = document.getElementById('conceptChips');
    if (!wrap) return;
    while (wrap.firstChild) wrap.removeChild(wrap.firstChild);

    window.AggloData.CONCEPTS.forEach(function (c) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'concept-chip';
      btn.setAttribute('data-concept', c.id);
      btn.setAttribute('aria-pressed', c.id === state.activeConceptId ? 'true' : 'false');
      btn.textContent = c.term;
      btn.addEventListener('click', function () {
        selectConcept(c.id, false);
      });
      wrap.appendChild(btn);
    });
    renderConceptDetail(false);
  }

  function renderConceptDetail(pulse) {
    var host = document.getElementById('conceptDetail');
    if (!host) return;
    var found = window.AggloData.CONCEPTS.find(function (c) { return c.id === state.activeConceptId; })
      || window.AggloData.CONCEPTS[0];

    while (host.firstChild) host.removeChild(host.firstChild);

    var head = document.createElement('div');
    head.className = 'concept-detail-head';
    var h = document.createElement('h4');
    h.className = 'concept-detail-title';
    h.textContent = found.term;
    var tag = document.createElement('span');
    tag.className = 'concept-scale-tag';
    tag.textContent = found.scale;
    head.appendChild(h);
    head.appendChild(tag);

    var p1 = document.createElement('p');
    p1.textContent = found.definition;

    var p2 = document.createElement('p');
    var st = document.createElement('strong');
    st.textContent = 'Voorbeeld: ';
    p2.appendChild(st);
    p2.appendChild(document.createTextNode(found.example));

    var p3 = document.createElement('p');
    p3.className = 'concept-contrast';
    var st2 = document.createElement('strong');
    st2.textContent = 'Let op het verschil: ';
    p3.appendChild(st2);
    p3.appendChild(document.createTextNode(found.contrast));

    host.appendChild(head);
    host.appendChild(p1);
    host.appendChild(p2);
    host.appendChild(p3);

    if (pulse) {
      host.classList.remove('pulse-highlight');
      // Forceer reflow voor vloeiende herhaling
      void host.offsetWidth;
      host.classList.add('pulse-highlight');
      host.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function selectConcept(conceptId, fromMap) {
    state.activeConceptId = conceptId;
    document.querySelectorAll('.concept-chip').forEach(function (chip) {
      chip.setAttribute('aria-pressed', chip.getAttribute('data-concept') === conceptId ? 'true' : 'false');
    });
    if (window.AggloCanvas) {
      window.AggloCanvas.setActiveConcept(conceptId);
    }
    if (fromMap && state.mode !== 'discover') {
      setMode('discover');
    }
    renderConceptDetail(!!fromMap);
  }

  function updateTime(newT, fromSlider) {
    var clamped = Math.max(0, Math.min(3, newT));
    var prevPhase = getCurrentPhaseIndex(state.t);
    state.t = clamped;
    var curPhase = getCurrentPhaseIndex(clamped);

    if (!fromSlider) {
      var sl = document.getElementById('timelineSlider');
      if (sl) sl.value = String(clamped.toFixed(2));
    }

    var kpi = interpolateKpis(clamped);
    var yearStr = clamped >= 2.94 ? 'Heden' : 'ca. ' + kpi.year;

    document.getElementById('animTitleYear').textContent = yearStr;
    document.getElementById('timelineYearLabel').textContent = yearStr + ' · Fase ' + (curPhase + 1);
    document.getElementById('kpiSuburb').textContent = kpi.suburbShare + '%';
    document.getElementById('kpiSurface').textContent = String(kpi.builtIndex);
    document.getElementById('kpiCommute').textContent = kpi.commuteKm.toFixed(1).replace('.', ',') + ' km';

    if (window.AggloCanvas) {
      window.AggloCanvas.setTime(clamped);
    }

    if (curPhase !== prevPhase) {
      renderPhaseCard(curPhase);
      if (window.AggloPractice) window.AggloPractice.onPhaseChange();
    }
  }

  function setPlaying(play) {
    state.playing = !!play;
    if (state.playing && state.t >= 2.99) {
      updateTime(0, false);
    }
    var btn = document.getElementById('playPauseBtn');
    var playIc = document.getElementById('playIcon');
    var pauseIc = document.getElementById('pauseIcon');
    var lbl = document.getElementById('playPauseLabel');
    if (btn) btn.setAttribute('aria-pressed', state.playing ? 'true' : 'false');
    if (playIc) playIc.hidden = state.playing;
    if (pauseIc) pauseIc.hidden = !state.playing;
    if (lbl) lbl.textContent = state.playing ? 'Pauze' : 'Speel af';
  }

  function setView(view) {
    state.view = view === 'real' ? 'real' : 'anim';
    document.getElementById('viewAnimBtn').setAttribute('aria-pressed', state.view === 'anim' ? 'true' : 'false');
    document.getElementById('viewRealBtn').setAttribute('aria-pressed', state.view === 'real' ? 'true' : 'false');

    document.getElementById('animStageWrap').hidden = state.view !== 'anim';
    document.getElementById('realStageWrap').hidden = state.view !== 'real';
    document.getElementById('animDock').hidden = state.view !== 'anim';
    document.getElementById('realDock').hidden = state.view !== 'real';

    document.getElementById('discoverAnimContent').hidden = state.view !== 'anim';
    document.getElementById('discoverRealContent').hidden = state.view !== 'real';

    if (state.view === 'real') {
      setPlaying(false);
      if (window.AggloRealMap) window.AggloRealMap.activate();
      renderPresetInfo(state.currentPresetId);
    } else {
      setTimeout(function () {
        if (window.AggloCanvas) window.AggloCanvas.resize();
      }, 30);
    }
    syncLabelsState();
  }

  function setMode(mode) {
    state.mode = mode === 'practice' ? 'practice' : 'discover';
    document.getElementById('modeDiscoverBtn').setAttribute('aria-pressed', state.mode === 'discover' ? 'true' : 'false');
    document.getElementById('modePracticeBtn').setAttribute('aria-pressed', state.mode === 'practice' ? 'true' : 'false');

    document.getElementById('discoverPanel').hidden = state.mode !== 'discover';
    document.getElementById('practicePanel').hidden = state.mode !== 'practice';

    // In Zoek & Klik schakelen we automatisch naar de animatiekaart en verbergen labels
    if (state.mode === 'practice' && state.subtab === 'find') {
      setPlaying(false);
      if (state.view !== 'anim') setView('anim');
    }
    syncLabelsState();
  }

  function setSubtab(name) {
    state.subtab = name;
    document.querySelectorAll('.subtab-btn').forEach(function (btn) {
      btn.setAttribute('aria-selected', btn.getAttribute('data-subtab') === name ? 'true' : 'false');
    });
    document.getElementById('practiceFindPane').hidden = name !== 'find';
    document.getElementById('practiceOrderPane').hidden = name !== 'order';
    document.getElementById('practiceQuizPane').hidden = name !== 'quiz';

    if (name === 'find' && state.view !== 'anim') {
      setView('anim');
    }
    if (window.AggloPractice) window.AggloPractice.setSubtab(name);
    if (window.AggloCanvas) window.AggloCanvas.clearFeedback();
    syncLabelsState();
  }

  function renderPresetInfo(presetId) {
    var preset = window.AggloData.MAP_PRESETS.find(function (p) { return p.id === presetId; })
      || window.AggloData.MAP_PRESETS[0];
    if (!preset) return;

    document.getElementById('realPresetScalePill').textContent = preset.scaleLabel;
    document.getElementById('realPresetMeta').textContent = preset.region;
    document.getElementById('realPresetTitle').textContent = preset.label;
    document.getElementById('realPresetIntro').textContent = preset.intro;

    var ul = document.getElementById('realPresetBullets');
    while (ul.firstChild) ul.removeChild(ul.firstChild);
    preset.bullets.forEach(function (html) {
      var li = document.createElement('li');
      li.innerHTML = html;
      ul.appendChild(li);
    });
    document.getElementById('realPresetTip').innerHTML = preset.tip;

    document.querySelectorAll('.preset-btn').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === preset.id ? 'true' : 'false');
    });
  }

  function animLoop(ts) {
    if (!state.lastFrameTs) state.lastFrameTs = ts;
    var dt = Math.min(0.05, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;

    if (state.view === 'anim') {
      if (state.playing) {
        var nextT = state.t + dt * 0.28;
        if (nextT >= 3) {
          updateTime(3, false);
          setPlaying(false);
        } else {
          updateTime(nextT, false);
        }
      }
      if (window.AggloCanvas) window.AggloCanvas.tick(dt);
    }

    state.rafId = window.requestAnimationFrame(animLoop);
  }

  function bindEvents() {
    // Modus-schakelaar
    document.getElementById('modeDiscoverBtn').addEventListener('click', function () { setMode('discover'); });
    document.getElementById('modePracticeBtn').addEventListener('click', function () { setMode('practice'); });

    // Weergave-schakelaar
    document.getElementById('viewAnimBtn').addEventListener('click', function () { setView('anim'); });
    document.getElementById('viewRealBtn').addEventListener('click', function () { setView('real'); });

    // Labels-toggle
    document.getElementById('labelsToggleBtn').addEventListener('click', function () {
      if (isSearchActive()) return;
      state.userLabelsPref = !state.userLabelsPref;
      syncLabelsState();
    });

    // Instapvraag antwoord
    var entryBtn = document.getElementById('toggleEntryAnswerBtn');
    var entryAns = document.getElementById('entryAnswer');
    entryBtn.addEventListener('click', function () {
      var show = entryAns.hidden;
      entryAns.hidden = !show;
      entryBtn.setAttribute('aria-expanded', show ? 'true' : 'false');
      entryBtn.textContent = show ? 'Verberg het antwoord' : 'Bekijk het antwoord';
    });

    // Kaartlagen
    document.querySelectorAll('.layer-chip[data-layer]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var name = chip.getAttribute('data-layer');
        var next = chip.getAttribute('aria-pressed') !== 'true';
        chip.setAttribute('aria-pressed', next ? 'true' : 'false');
        if (window.AggloCanvas) window.AggloCanvas.setLayer(name, next);
      });
    });

    // Tijdlijn
    document.getElementById('timelineSlider').addEventListener('input', function (ev) {
      setPlaying(false);
      updateTime(parseFloat(ev.target.value), true);
    });
    document.getElementById('playPauseBtn').addEventListener('click', function () {
      setPlaying(!state.playing);
    });
    document.getElementById('resetTimelineBtn').addEventListener('click', function () {
      setPlaying(false);
      updateTime(0, false);
    });
    document.querySelectorAll('.phase-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPlaying(false);
        var p = Number(btn.getAttribute('data-phase'));
        updateTime(p, false);
      });
    });

    // Echte kaart presets, achtergrond en overlay
    document.querySelectorAll('.preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-preset');
        state.currentPresetId = id;
        renderPresetInfo(id);
        if (window.AggloRealMap) window.AggloRealMap.setPreset(id);
      });
    });
    document.getElementById('bmMapBtn').addEventListener('click', function () {
      document.getElementById('bmMapBtn').setAttribute('aria-pressed', 'true');
      document.getElementById('bmSatBtn').setAttribute('aria-pressed', 'false');
      if (window.AggloRealMap) window.AggloRealMap.setBasemap('map');
    });
    document.getElementById('bmSatBtn').addEventListener('click', function () {
      document.getElementById('bmMapBtn').setAttribute('aria-pressed', 'false');
      document.getElementById('bmSatBtn').setAttribute('aria-pressed', 'true');
      if (window.AggloRealMap) window.AggloRealMap.setBasemap('satellite');
    });
    document.getElementById('realOverlayToggle').addEventListener('click', function (ev) {
      var btn = ev.currentTarget;
      var next = btn.getAttribute('aria-pressed') !== 'true';
      btn.setAttribute('aria-pressed', next ? 'true' : 'false');
      if (window.AggloRealMap) window.AggloRealMap.setOverlayVisible(next);
    });
    document.getElementById('retryMapBtn').addEventListener('click', function () {
      if (window.AggloRealMap) window.AggloRealMap.retry();
    });
    document.getElementById('fallbackToAnimBtn').addEventListener('click', function () {
      setView('anim');
    });

    // Oefenen sub-tabs
    document.querySelectorAll('.subtab-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setSubtab(btn.getAttribute('data-subtab'));
      });
    });

    // Toetsenbord shortcut: Spatie voor afspelen/pauzeren als focus niet op invoerveld/knop ligt
    document.addEventListener('keydown', function (ev) {
      if (ev.key === ' ' && state.view === 'anim') {
        var tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag === 'BODY' || tag === 'MAIN' || tag === 'SECTION') {
          ev.preventDefault();
          setPlaying(!state.playing);
        }
      }
    });
  }

  function init() {
    window.AggloCanvas.init({
      canvasId: 'aggloCanvas',
      overlayId: 'aggloOverlay',
      onLabelSelect: function (conceptId) {
        selectConcept(conceptId, true);
      },
      onHotspotClick: function (zone, nx, ny) {
        window.AggloPractice.handleHotspotClick(zone, nx, ny);
      }
    });

    window.AggloPractice.init({
      getPhase: function () { return getCurrentPhaseIndex(state.t); },
      onJumpPhase: function (phaseIdx) {
        setPlaying(false);
        updateTime(phaseIdx, false);
      }
    });

    renderPhaseCard(0);
    renderConcepts();
    renderPresetInfo(state.currentPresetId);
    updateTime(0, false);
    bindEvents();
    syncLabelsState();

    state.rafId = window.requestAnimationFrame(animLoop);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
