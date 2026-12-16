/**
 * Geodingen — Hoofdapplicatie (De Amersfoortse Berg)
 * Beheert het 3-koloms kaartoverzicht met live model-previews, filters, studio, digibord-modus, flashcards en checkvragen.
 */
(function () {
  'use strict';

  const models = window.GEO_DATA ? window.GEO_DATA.models : [];

  // DOM-elementen
  const homeView = document.getElementById('homeView');
  const studioView = document.getElementById('studioView');
  const modelsGrid = document.getElementById('modelsGrid');
  const searchInput = document.getElementById('searchInput');
  const gradeFilters = document.getElementById('gradeFilters');
  const themeFilters = document.getElementById('themeFilters');
  const globalBoardModeBtn = document.getElementById('globalBoardModeBtn');
  const boardModeLabel = document.getElementById('boardModeLabel');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const openQuickDemoBtn = document.getElementById('openQuickDemoBtn');

  // Studio-elementen
  const backToOverviewBtn = document.getElementById('backToOverviewBtn');
  const prevModelBtn = document.getElementById('prevModelBtn');
  const nextModelBtn = document.getElementById('nextModelBtn');
  const studioTitle = document.getElementById('studioTitle');
  const studioMeta = document.getElementById('studioMeta');
  const playPauseBtn = document.getElementById('playPauseBtn');
  const playPauseIcon = document.getElementById('playPauseIcon');
  const playPauseLabel = document.getElementById('playPauseLabel');
  const resetModelBtn = document.getElementById('resetModelBtn');
  const toggleLabelsCheckbox = document.getElementById('toggleLabelsCheckbox');
  const modelModeControls = document.getElementById('modelModeControls');
  const modelSubControls = document.getElementById('modelSubControls');
  const stageCaptionText = document.getElementById('stageCaptionText');
  const lessonSteps = document.getElementById('lessonSteps');
  const lessonGlossary = document.getElementById('lessonGlossary');
  const lessonQuiz = document.getElementById('lessonQuiz');
  const toggleAllTermsBtn = document.getElementById('toggleAllTermsBtn');
  const canvas = document.getElementById('modelCanvas');
  const ctx = canvas.getContext('2d');

  // Applicatiestatus
  const appState = {
    selectedGrade: 'alle',
    selectedTheme: 'alle',
    searchQuery: '',
    activeModelId: null,
    activeInstance: null,
    isPlaying: true,
    showLabels: true,
    boardMode: false,
    allTermsCollapsed: false,
    rafId: null,
    lastTs: 0
  };

  // Teken een echt stilstaand voorbeeldbeeld van een 2D-animatie op de kaart-canvas
  function drawCardPreview(previewCanvas, modelId) {
    const factory = window.GEO_MODELS && window.GEO_MODELS[modelId];
    if (!factory || !previewCanvas) return;

    const W = 720;
    const H = 450;
    previewCanvas.width = W;
    previewCanvas.height = H;
    const pCtx = previewCanvas.getContext('2d');
    if (!pCtx) return;

    try {
      const instance = factory.create(null);
      // Spoel de simulatie een klein stukje vooruit zodat deeltjes/golven mooi in beeld staan
      for (let i = 0; i < 36; i++) {
        instance.update(0.05);
      }
      instance.draw(pCtx, W, H, {
        showLabels: true,
        boardMode: false
      });
    } catch (_) {
      // Negeer eventuele tekenfouten in preview
    }
  }

  // Filterlogica en 3-koloms kaarten renderen (exact zoals voorbeeldscreenshot)
  function renderModelCards() {
    const q = appState.searchQuery.trim().toLowerCase();

    const filtered = models.filter((m) => {
      const matchGrade =
        appState.selectedGrade === 'alle' || m.grades.includes(appState.selectedGrade);
      const matchTheme =
        appState.selectedTheme === 'alle' || m.theme === appState.selectedTheme;

      if (!matchGrade || !matchTheme) return false;
      if (!q) return true;

      const haystack = [
        m.title,
        m.summary,
        m.themeLabel,
        m.gradeLabel,
        ...m.glossary.map((g) => g.term + ' ' + g.def),
        ...m.steps.map((s) => s.title + ' ' + s.text)
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    if (filtered.length === 0) {
      modelsGrid.innerHTML = `
        <div class="empty-state">
          <p style="font-weight:700; font-size:1.05rem; margin:0 0 6px; color:var(--dab-primary);">Geen animaties gevonden</p>
          <p style="margin:0; font-size:0.92rem;">Probeer een ander zoekwoord of zet de filters terug op <em>Alle</em>.</p>
        </div>
      `;
      return;
    }

    modelsGrid.innerHTML = filtered
      .map((m) => {
        const btnLabel = m.is3D ? '3D-model' : 'Animatie';
        const btnClass = m.is3D ? 'card-action-btn is-3d' : 'card-action-btn';
        const previewHtml = m.previewImage
          ? `<img class="card-preview-img" src="${escapeHtml(m.previewImage)}" alt="Voorbeeld van ${escapeHtml(m.title)}" loading="lazy" />`
          : `<canvas class="card-preview-canvas" data-preview-model="${m.id}" aria-hidden="true"></canvas>`;

        return `
          <article class="model-card" data-model-id="${m.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(m.title)}">
            <div class="card-preview">
              ${previewHtml}
            </div>
            <div class="card-body">
              <h2 class="card-title">${escapeHtml(m.title)}</h2>
              <button type="button" class="${btnClass}" tabindex="-1">${btnLabel}</button>
            </div>
          </article>
        `;
      })
      .join('');

    // Render live previews op elke 2D-modelkaart
    modelsGrid.querySelectorAll('canvas[data-preview-model]').forEach((previewCanvas) => {
      drawCardPreview(previewCanvas, previewCanvas.dataset.previewModel);
    });

    modelsGrid.querySelectorAll('.model-card').forEach((card) => {
      const openHandler = () => openModel(card.dataset.modelId, true);
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Canvas scherp schalen op elke schermresolutie / digibord
  function resizeCanvas() {
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Animatieloop
  function startLoop() {
    stopLoop();
    appState.lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0, (now - appState.lastTs) / 1000));
      appState.lastTs = now;

      if (appState.activeInstance) {
        if (appState.isPlaying) {
          appState.activeInstance.update(dt);
        }
        const rect = canvas.parentElement.getBoundingClientRect();
        appState.activeInstance.draw(ctx, rect.width, rect.height, {
          showLabels: appState.showLabels,
          boardMode: appState.boardMode
        });
      }

      appState.rafId = requestAnimationFrame(tick);
    }
    appState.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (appState.rafId !== null) {
      cancelAnimationFrame(appState.rafId);
      appState.rafId = null;
    }
  }

  // Open een specifiek aardrijkskunde-model
  function openModel(modelId, pushHash) {
    const modelData = models.find((m) => m.id === modelId);
    if (!modelData) return;
    if (modelData.externalUrl) {
      window.location.href = modelData.externalUrl;
      return;
    }
    const factory = window.GEO_MODELS && window.GEO_MODELS[modelId];
    if (!factory) return;

    appState.activeModelId = modelId;
    appState.isPlaying = true;
    appState.allTermsCollapsed = false;
    toggleAllTermsBtn.textContent = 'Alles inklappen';
    updatePlayPauseButton();

    // UI overschakelen naar studio
    homeView.classList.add('hidden');
    studioView.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pushHash) {
      try {
        history.replaceState(null, '', '#model=' + encodeURIComponent(modelId));
      } catch (_) {
        window.location.hash = 'model=' + encodeURIComponent(modelId);
      }
    }

    // Header & metadata
    studioTitle.textContent = modelData.title;
    studioMeta.innerHTML = `
      <span class="meta-tag meta-tag-green">${escapeHtml(modelData.gradeLabel)}</span>
      <span class="meta-tag meta-tag-blue">${escapeHtml(modelData.themeLabel)}</span>
      <span class="meta-tag meta-tag-lila">${modelData.glossary.length} begrippen</span>
    `;

    // Model-instantie aanmaken
    appState.activeInstance = factory.create((captionHtml) => {
      stageCaptionText.innerHTML = captionHtml;
    });

    modelModeControls.innerHTML = '';
    modelSubControls.innerHTML = '';
    appState.activeInstance.renderModeControls(modelModeControls);
    appState.activeInstance.renderSubControls(modelSubControls);
    stageCaptionText.innerHTML = appState.activeInstance.getCaption();

    // Uitlegstappen renderen
    lessonSteps.innerHTML = modelData.steps
      .map(
        (s, idx) => `
          <li class="step-item">
            <span class="step-num">${idx + 1}</span>
            <div>
              <h4>${escapeHtml(s.title)}</h4>
              <p>${escapeHtml(s.text)}</p>
            </div>
          </li>
        `
      )
      .join('');

    // Begrippenkaarten (flashcards) renderen
    lessonGlossary.innerHTML = modelData.glossary
      .map(
        (g) => `
          <div class="glossary-card" tabindex="0" role="button" aria-expanded="true">
            <div class="glossary-head">
              <span>${escapeHtml(g.term)}</span>
              <span class="glossary-hint">Verberg</span>
            </div>
            <div class="glossary-def">${escapeHtml(g.def)}</div>
          </div>
        `
      )
      .join('');

    lessonGlossary.querySelectorAll('.glossary-card').forEach((card) => {
      const toggleCard = () => {
        const collapsed = card.classList.toggle('collapsed');
        card.setAttribute('aria-expanded', String(!collapsed));
        card.querySelector('.glossary-hint').textContent = collapsed ? 'Toon' : 'Verberg';
      };
      card.addEventListener('click', toggleCard);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleCard();
        }
      });
    });

    // Checkvragen / Klasvragen renderen
    if (modelData.questions && modelData.questions.length > 0) {
      lessonQuiz.style.display = '';
      lessonQuiz.innerHTML =
        '<h3 class="quiz-heading">Checkvragen voor in de klas</h3>' +
        modelData.questions
          .map(
            (q, idx) => `
              <div class="quiz-box">
                <p class="quiz-q">${idx + 1}. ${escapeHtml(q.q)}</p>
                <button type="button" class="btn btn-outline btn-sm quiz-toggle-btn">Toon antwoord</button>
                <div class="quiz-answer"><strong>Antwoord:</strong> ${escapeHtml(q.a)}</div>
              </div>
            `
          )
          .join('');

      lessonQuiz.querySelectorAll('.quiz-toggle-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ans = btn.nextElementSibling;
          const shown = ans.classList.toggle('visible');
          btn.textContent = shown ? 'Verberg antwoord' : 'Toon antwoord';
        });
      });
    } else {
      lessonQuiz.innerHTML = '';
      lessonQuiz.style.display = 'none';
    }

    // Canvas initialiseren en starten
    resizeCanvas();
    startLoop();
  }

  function closeModel() {
    stopLoop();
    appState.activeModelId = null;
    appState.activeInstance = null;
    studioView.classList.remove('active');
    homeView.classList.remove('hidden');
    try {
      history.replaceState(null, '', '#modellen');
    } catch (_) {
      window.location.hash = 'modellen';
    }
  }

  function stepModel(delta) {
    if (!appState.activeModelId) return;
    const studioModels = models.filter((m) => !m.externalUrl);
    const idx = studioModels.findIndex((m) => m.id === appState.activeModelId);
    if (idx === -1) return;
    const nextIdx = (idx + delta + studioModels.length) % studioModels.length;
    openModel(studioModels[nextIdx].id, true);
  }

  function updatePlayPauseButton() {
    if (playPauseLabel) {
      playPauseLabel.textContent = appState.isPlaying ? 'Pauzeren' : 'Afspelen';
    }
    if (playPauseIcon) {
      playPauseIcon.innerHTML = appState.isPlaying
        ? '<rect x="6" y="4" width="4" height="16" rx="0.5"></rect><rect x="14" y="4" width="4" height="16" rx="0.5"></rect>'
        : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
    }
  }

  function toggleBoardMode() {
    appState.boardMode = !appState.boardMode;
    document.body.classList.toggle('board-mode', appState.boardMode);
    globalBoardModeBtn.classList.toggle('active', appState.boardMode);
    boardModeLabel.textContent = appState.boardMode ? 'Digibord: aan' : 'Digibord';

    if (appState.boardMode && !appState.activeModelId) {
      const firstStudioModel = models.find((m) => !m.externalUrl);
      if (firstStudioModel) openModel(firstStudioModel.id, true);
    } else if (appState.activeModelId) {
      setTimeout(resizeCanvas, 40);
    }
  }

  // Event listeners
  gradeFilters.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      gradeFilters.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      appState.selectedGrade = chip.dataset.grade;
      renderModelCards();
    });
  });

  themeFilters.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      themeFilters.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      appState.selectedTheme = chip.dataset.theme;
      renderModelCards();
    });
  });

  searchInput.addEventListener('input', () => {
    appState.searchQuery = searchInput.value;
    renderModelCards();
  });

  globalBoardModeBtn.addEventListener('click', toggleBoardMode);

  brandHomeBtn.addEventListener('click', (e) => {
    if (appState.activeModelId) {
      e.preventDefault();
      closeModel();
    }
  });

  openQuickDemoBtn.addEventListener('click', () => {
    openModel('plate-tectonics', true);
  });

  backToOverviewBtn.addEventListener('click', closeModel);
  prevModelBtn.addEventListener('click', () => stepModel(-1));
  nextModelBtn.addEventListener('click', () => stepModel(1));

  playPauseBtn.addEventListener('click', () => {
    appState.isPlaying = !appState.isPlaying;
    updatePlayPauseButton();
  });

  resetModelBtn.addEventListener('click', () => {
    if (appState.activeInstance) {
      appState.activeInstance.reset();
      modelSubControls.innerHTML = '';
      appState.activeInstance.renderSubControls(modelSubControls);
      modelModeControls.innerHTML = '';
      appState.activeInstance.renderModeControls(modelModeControls);
      stageCaptionText.innerHTML = appState.activeInstance.getCaption();
    }
  });

  toggleLabelsCheckbox.addEventListener('change', () => {
    appState.showLabels = toggleLabelsCheckbox.checked;
  });

  toggleAllTermsBtn.addEventListener('click', () => {
    appState.allTermsCollapsed = !appState.allTermsCollapsed;
    toggleAllTermsBtn.textContent = appState.allTermsCollapsed ? 'Alles tonen' : 'Alles inklappen';
    lessonGlossary.querySelectorAll('.glossary-card').forEach((card) => {
      card.classList.toggle('collapsed', appState.allTermsCollapsed);
      card.setAttribute('aria-expanded', String(!appState.allTermsCollapsed));
      card.querySelector('.glossary-hint').textContent = appState.allTermsCollapsed ? 'Toon' : 'Verberg';
    });
  });

  // Handige sneltoetsen voor docent op het digibord
  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (appState.activeModelId && e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      appState.isPlaying = !appState.isPlaying;
      updatePlayPauseButton();
    } else if (e.key === 'Escape' && appState.activeModelId) {
      closeModel();
    }
  });

  window.addEventListener('resize', () => {
    if (appState.activeModelId) resizeCanvas();
  });

  // Directe links ondersteunen (#model=orographic-rain etc.)
  function checkInitialHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#model=')) {
      const id = decodeURIComponent(hash.slice('#model='.length));
      if (models.some((m) => m.id === id)) {
        openModel(id, false);
      }
    }
  }

  // Initialisatie (herteken previews zodra webfonts geladen zijn voor vlijmscherpe labels)
  renderModelCards();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!appState.activeModelId) {
        modelsGrid.querySelectorAll('canvas[data-preview-model]').forEach((previewCanvas) => {
          drawCardPreview(previewCanvas, previewCanvas.dataset.previewModel);
        });
      }
    });
  }
  checkInitialHash();
})();
