/* Main Application Controller for Rheinfall 3D (Waterval bij Schaffhausen) */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  function init() {
    const canvas = document.getElementById('gl-canvas');
    if (!canvas || typeof THREE === 'undefined') {
      const loader = document.getElementById('loading-screen');
      if (loader) {
        loader.innerHTML =
          '<div class="loader-card"><h2>3D-weergave niet beschikbaar</h2><p>Three.js kon niet worden geladen. Controleer je internetverbinding en ververs de pagina.</p></div>';
      }
      return;
    }

    const sceneApi = RS.Scene3D.createWaterfallScene(canvas);
    const camApi = RS.Camera.createCameraController(sceneApi.camera, canvas);
    const hotspotApi = RS.Hotspots.createHotspotManager(sceneApi.camera, (item) => {
      if (item.focusCam) {
        camApi.flyTo(item.focusCam.pos, item.focusCam.target, 0.9);
      }
    });

    // Applicatiestatus
    const appState = {
      phaseT: 0.0,
      targetPhaseT: 0.0,
      activePhaseIdx: 0,
      isPlaying: true,
      autoCycle: false,
      autoCycleHold: 0,
      cutaway: true,
      showLabels: true,
      flowRate: 373, // m3/s (gemiddeld debiet Rheinfall; 150..700)
      panelCollapsed: false
    };

    // DOM-elementen
    const phaseNav = document.getElementById('phase-nav');
    const phaseBadge = document.getElementById('phase-badge');
    const phaseTitle = document.getElementById('phase-title');
    const phaseDesc = document.getElementById('phase-desc');
    const phaseMetrics = document.getElementById('phase-metrics');
    const phaseQuizBox = document.getElementById('phase-quiz');
    const timelineSlider = document.getElementById('timeline-slider');
    const timelineReadout = document.getElementById('timeline-readout');
    const btnAutoCycle = document.getElementById('btn-auto-cycle');
    const flowSlider = document.getElementById('flow-slider');
    const flowReadout = document.getElementById('flow-readout');

    const btnPrevPhase = document.getElementById('btn-prev-phase');
    const btnNextPhase = document.getElementById('btn-next-phase');
    const btnPlayPause = document.getElementById('btn-play-pause');
    const iconPause = document.getElementById('icon-pause');
    const iconPlay = document.getElementById('icon-play');
    const lblPlayPause = document.getElementById('lbl-play-pause');
    const btnCutaway = document.getElementById('btn-cutaway');
    const lblCutaway = document.getElementById('lbl-cutaway');
    const btnLabels = document.getElementById('btn-labels');
    const btnPhoto = document.getElementById('btn-photo');
    const btnGlossary = document.getElementById('btn-glossary');

    const infoPanel = document.getElementById('info-panel');
    const btnCollapsePanel = document.getElementById('btn-collapse-panel');
    const btnReopenPanel = document.getElementById('btn-reopen-panel');

    // Lightbox
    const lightboxEl = document.getElementById('photo-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    // Glossary Modal
    const glossaryModal = document.getElementById('glossary-modal');
    const glossaryClose = document.getElementById('glossary-close');
    const glossarySearch = document.getElementById('glossary-search');
    const glossaryList = document.getElementById('glossary-list');
    const glossaryLevelBtns = document.querySelectorAll('.glossary-level-btn');
    let glossaryLevel = 'all';

    function openPhotoLightbox(photo) {
      const p = photo || RS.Content.RHEINFALL_PHOTO;
      if (!p || !p.src) return;
      lightboxTitle.textContent = p.title || 'De Rheinfall bij Schaffhausen';
      lightboxImg.src = p.src;
      lightboxImg.alt = p.alt || '';
      lightboxCaption.textContent = p.caption || '';
      lightboxEl.classList.remove('hidden');
    }
    RS.openPhotoLightbox = openPhotoLightbox;

    function closeLightbox() {
      lightboxEl.classList.add('hidden');
    }
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });

    // Bouw 3-fase knoppen in de topbalk
    RS.Content.PHASES.forEach((ph) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'phase-tab-btn';
      btn.dataset.phaseIdx = String(ph.index);
      btn.innerHTML = `<span class="phase-num">${ph.index + 1}</span><span>${ph.shortTitle.replace(/^Fase \d+:\s*/, '')}</span>`;
      btn.addEventListener('click', () => {
        appState.autoCycle = false;
        updateAutoCycleBtn();
        selectPhase(ph.index, true);
      });
      phaseNav.appendChild(btn);
    });

    function renderPhasePanel(idx) {
      const ph = RS.Content.PHASES[idx];
      phaseBadge.textContent = ph.badge;
      phaseTitle.textContent = ph.title;
      phaseDesc.textContent = ph.desc;

      phaseMetrics.innerHTML = ph.metrics
        .map(
          (m) => `
          <div class="metric-card">
            <span class="metric-label">${m.label}</span>
            <span class="metric-value">${m.value}</span>
          </div>`
        )
        .join('');

      if (ph.question) {
        phaseQuizBox.innerHTML = `
          <details class="quiz-card">
            <summary>
              <span class="quiz-tag">Denkvraag</span>
              <span>${ph.question.q}</span>
            </summary>
            <p class="quiz-answer"><strong>Antwoord:</strong> ${ph.question.a}</p>
          </details>
        `;
      } else {
        phaseQuizBox.innerHTML = '';
      }

      // Update actieve tab
      phaseNav.querySelectorAll('.phase-tab-btn').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.phaseIdx) === idx);
      });

      btnPrevPhase.disabled = idx === 0;
      btnNextPhase.disabled = idx === RS.Content.PHASES.length - 1;

      hotspotApi.setHotspots(ph.hotspots);
    }

    function updateTimelineUI(t) {
      timelineSlider.value = String(Math.round(t * 100));
      if (t < 0.35) {
        timelineReadout.textContent = 'Fase 1 · Waterval';
      } else if (t < 0.85) {
        timelineReadout.textContent = 'Overgang 1 → 2';
      } else if (t < 1.25) {
        timelineReadout.textContent = 'Fase 2 · Ondermijning';
      } else if (t < 1.75) {
        timelineReadout.textContent = 'Overgang 2 → 3';
      } else {
        timelineReadout.textContent = 'Fase 3 · Stroomversnelling';
      }
    }

    function selectPhase(idx, moveCamera) {
      const clampedIdx = Math.max(0, Math.min(RS.Content.PHASES.length - 1, idx));
      const changed = clampedIdx !== appState.activePhaseIdx;
      appState.activePhaseIdx = clampedIdx;
      const ph = RS.Content.PHASES[clampedIdx];
      appState.targetPhaseT = ph.phaseT;

      if (changed || phaseMetrics.innerHTML === '') {
        renderPhasePanel(clampedIdx);
      }
      if (moveCamera && ph.cameraPreset) {
        camApi.goToPreset(ph.cameraPreset, 0.95);
      }
    }

    // Tijdlijn-slider (vloeiend morphing door alle 3 fases!)
    timelineSlider.addEventListener('input', () => {
      appState.autoCycle = false;
      updateAutoCycleBtn();
      const t = Number(timelineSlider.value) / 100;
      appState.phaseT = t;
      appState.targetPhaseT = t;
      updateTimelineUI(t);

      const nearestIdx = t < 0.5 ? 0 : t < 1.5 ? 1 : 2;
      if (nearestIdx !== appState.activePhaseIdx) {
        appState.activePhaseIdx = nearestIdx;
        renderPhasePanel(nearestIdx);
      }
    });

    // Automatisch afspelen door Fase 1 -> 2 -> 3
    function updateAutoCycleBtn() {
      btnAutoCycle.classList.toggle('is-active', appState.autoCycle);
      btnAutoCycle.textContent = appState.autoCycle ? '⏹ Stop fase-animatie' : '▶ Speel 3 fases af';
    }

    btnAutoCycle.addEventListener('click', () => {
      appState.autoCycle = !appState.autoCycle;
      if (appState.autoCycle) {
        if (!appState.isPlaying) togglePlayPause();
        if (appState.phaseT >= 1.98) {
          appState.phaseT = 0;
          appState.targetPhaseT = 0;
        }
        appState.autoCycleHold = 0.6;
      }
      updateAutoCycleBtn();
    });

    // Debiet / Stroomsnelheid slider (Rheinfall: 150 m3/s winter .. 700 m3/s zomer)
    function updateFlow() {
      const m3s = Number(flowSlider.value);
      appState.flowRate = m3s;
      const factor = 0.55 + ((m3s - 150) / (700 - 150)) * 1.25;
      sceneApi.setFlowFactor(factor);
      const seasonTag = m3s < 260 ? 'winter' : m3s > 520 ? 'zomerhoogwater' : 'gemiddeld';
      flowReadout.textContent = `${m3s} m³/s (${seasonTag})`;
    }
    flowSlider.addEventListener('input', updateFlow);
    updateFlow();

    // Vorige / Volgende fase
    btnPrevPhase.addEventListener('click', () => {
      appState.autoCycle = false;
      updateAutoCycleBtn();
      selectPhase(appState.activePhaseIdx - 1, true);
    });
    btnNextPhase.addEventListener('click', () => {
      appState.autoCycle = false;
      updateAutoCycleBtn();
      selectPhase(appState.activePhaseIdx + 1, true);
    });

    // Pauze / Speel
    function togglePlayPause() {
      appState.isPlaying = !appState.isPlaying;
      iconPause.classList.toggle('hidden', !appState.isPlaying);
      iconPlay.classList.toggle('hidden', appState.isPlaying);
      lblPlayPause.textContent = appState.isPlaying ? 'Pauze' : 'Speel';
      btnPlayPause.classList.toggle('active', !appState.isPlaying);
    }
    btnPlayPause.addEventListener('click', togglePlayPause);

    // Doorsnede (Blokdiagram) vs Volledig 3D (Rheinfall)
    function toggleCutaway() {
      appState.cutaway = !appState.cutaway;
      sceneApi.setCutaway(appState.cutaway);
      btnCutaway.classList.toggle('active', appState.cutaway);
      lblCutaway.textContent = appState.cutaway ? 'Doorsnede' : 'Volledig 3D';
      if (!appState.cutaway) {
        camApi.goToPreset('rheinfall', 0.95);
      } else {
        camApi.goToPreset('diagram', 0.95);
      }
    }
    btnCutaway.addEventListener('click', toggleCutaway);

    // Labels aan/uit (ook handig als Quiz-stand op het digibord!)
    function toggleLabels() {
      appState.showLabels = !appState.showLabels;
      hotspotApi.setVisible(appState.showLabels);
      sceneApi.setLabelsVisible(appState.showLabels);
      btnLabels.classList.toggle('active', appState.showLabels);
    }
    btnLabels.addEventListener('click', toggleLabels);

    // Praktijkfoto Rheinfall (verbergen als er geen eigen/CC0-foto is ingesteld)
    if (btnPhoto) {
      if (!RS.Content.RHEINFALL_PHOTO) {
        btnPhoto.hidden = true;
        btnPhoto.style.display = 'none';
      } else {
        btnPhoto.addEventListener('click', () => openPhotoLightbox(RS.Content.RHEINFALL_PHOTO));
      }
    }

    // Paneel inklappen / heropenen
    btnCollapsePanel.addEventListener('click', () => {
      appState.panelCollapsed = true;
      infoPanel.classList.add('collapsed');
      btnReopenPanel.classList.remove('hidden');
    });
    btnReopenPanel.addEventListener('click', () => {
      appState.panelCollapsed = false;
      infoPanel.classList.remove('collapsed');
      btnReopenPanel.classList.add('hidden');
    });

    // Camera-presets & zoom
    document.querySelectorAll('.cam-preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.preset;
        if (preset === 'reset') {
          const ph = RS.Content.PHASES[appState.activePhaseIdx];
          camApi.goToPreset(ph.cameraPreset || 'diagram', 0.9);
        } else {
          camApi.goToPreset(preset, 0.9);
        }
      });
    });
    document.getElementById('btn-zoom-in').addEventListener('click', () => camApi.zoomBy(0.82));
    document.getElementById('btn-zoom-out').addEventListener('click', () => camApi.zoomBy(1.22));

    // Begrippenlijst-modal
    function renderGlossary() {
      const q = (glossarySearch.value || '').trim().toLowerCase();
      const filtered = RS.Content.GLOSSARY.filter((item) => {
        if (glossaryLevel !== 'all' && item.level !== glossaryLevel) return false;
        if (!q) return true;
        return (
          item.term.toLowerCase().includes(q) ||
          item.def.toLowerCase().includes(q) ||
          item.phase.toLowerCase().includes(q)
        );
      });

      if (filtered.length === 0) {
        glossaryList.innerHTML = '<p class="glossary-empty">Geen begrippen gevonden voor deze zoekopdracht.</p>';
        return;
      }

      glossaryList.innerHTML = filtered
        .map(
          (g) => `
          <article class="glossary-item">
            <div class="glossary-item-top">
              <h3>${g.term}</h3>
              <div class="glossary-badges">
                <span class="g-pill g-pill-${g.level}">${g.level === 'onderbouw' ? 'Onderbouw' : 'Bovenbouw'}</span>
                <span class="g-pill">${g.phase}</span>
              </div>
            </div>
            <p>${g.def}</p>
          </article>`
        )
        .join('');
    }

    btnGlossary.addEventListener('click', () => {
      renderGlossary();
      glossaryModal.classList.remove('hidden');
      glossarySearch.focus();
    });
    glossaryClose.addEventListener('click', () => glossaryModal.classList.add('hidden'));
    glossaryModal.addEventListener('click', (e) => {
      if (e.target === glossaryModal) glossaryModal.classList.add('hidden');
    });
    glossarySearch.addEventListener('input', renderGlossary);
    glossaryLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        glossaryLevel = btn.dataset.level;
        glossaryLevelBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGlossary();
      });
    });

    // Sneltoetsen voor op het digibord
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === '1') { appState.autoCycle = false; updateAutoCycleBtn(); selectPhase(0, true); }
      else if (e.key === '2') { appState.autoCycle = false; updateAutoCycleBtn(); selectPhase(1, true); }
      else if (e.key === '3') { appState.autoCycle = false; updateAutoCycleBtn(); selectPhase(2, true); }
      else if (e.key === ' ') { e.preventDefault(); togglePlayPause(); }
      else if (e.key.toLowerCase() === 'l') toggleLabels();
      else if (e.key.toLowerCase() === 'd') toggleCutaway();
      else if (e.key === 'Escape') {
        closeLightbox();
        glossaryModal.classList.add('hidden');
        hotspotApi.closePopup();
      }
    });

    window.addEventListener('resize', () => sceneApi.resize());

    // Start in Fase 1
    selectPhase(0, false);
    updateTimelineUI(0);
    sceneApi.setCutaway(true);
    sceneApi.setLabelsVisible(true);

    // Verberg laadscherm zodra eerste frame klaar is
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(() => loadingScreen.classList.add('fade-out'), 180);
      setTimeout(() => loadingScreen.remove(), 580);
    }

    // Hoofd-animatieloop
    let lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;

      // Vloeiende overgang naar doel-fase of automatische 3-fase cyclus
      if (appState.autoCycle && appState.isPlaying) {
        if (appState.autoCycleHold > 0) {
          appState.autoCycleHold -= dt;
        } else {
          const prev = appState.phaseT;
          appState.phaseT += dt * 0.24;
          // Korte pauze op exact Fase 2 (t = 1.0) en Fase 3 (t = 2.0)
          if (prev < 1.0 && appState.phaseT >= 1.0) {
            appState.phaseT = 1.0;
            appState.autoCycleHold = 2.2;
          } else if (appState.phaseT >= 2.0) {
            appState.phaseT = 2.0;
            appState.autoCycleHold = 2.4;
            appState.autoCycle = false;
            updateAutoCycleBtn();
          }
          appState.targetPhaseT = appState.phaseT;
          updateTimelineUI(appState.phaseT);

          const nearestIdx = appState.phaseT < 0.5 ? 0 : appState.phaseT < 1.5 ? 1 : 2;
          if (nearestIdx !== appState.activePhaseIdx) {
            appState.activePhaseIdx = nearestIdx;
            renderPhasePanel(nearestIdx);
          }
        }
      } else {
        const diff = appState.targetPhaseT - appState.phaseT;
        if (Math.abs(diff) > 0.0015) {
          appState.phaseT += diff * (1 - Math.exp(-dt * 4.8));
          updateTimelineUI(appState.phaseT);
        } else if (diff !== 0) {
          appState.phaseT = appState.targetPhaseT;
          updateTimelineUI(appState.phaseT);
        }
      }

      sceneApi.update(dt, appState.phaseT, appState.isPlaying);
      camApi.update(dt);
      hotspotApi.update(sceneApi.getCurrentState());
      sceneApi.render();

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('DOMContentLoaded', init);
})(window.RheinfallSim);
