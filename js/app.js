/**
 * GeoAtlas — Hoofdapplicatie
 * Beheert navigatie, filters, zoeken, canvas-animatieloop, digibord-modus, flashcards en checkvragen.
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
  const statModelCount = document.getElementById('statModelCount');
  const statTermCount = document.getElementById('statTermCount');

  // Studio-elementen
  const backToOverviewBtn = document.getElementById('backToOverviewBtn');
  const prevModelBtn = document.getElementById('prevModelBtn');
  const nextModelBtn = document.getElementById('nextModelBtn');
  const studioTitle = document.getElementById('studioTitle');
  const studioMeta = document.getElementById('studioMeta');
  const playPauseBtn = document.getElementById('playPauseBtn');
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

  // Decoratieve SVG-illustraties per kaartbanner
  const CARD_SVGS = {
    'plate-tectonics':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="3"><path d="M10 90 L85 90 Q105 90 120 115 L145 128"/><path d="M95 82 L120 55 L142 28 L165 55 L195 65"/><path d="M20 75 L70 75" stroke-dasharray="6 6"/><circle cx="115" cy="98" r="14" stroke-dasharray="4 4"/></svg>',
    'demographic-transition':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="3"><path d="M15 35 L75 38 C110 42 125 90 185 102"/><path d="M15 45 C50 48 65 95 110 98 L185 92" stroke-dasharray="6 4"/><path d="M15 112 C75 110 110 45 185 30"/></svg>',
    'orographic-rain':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="3"><path d="M10 115 L60 115 L118 32 L185 115"/><circle cx="72" cy="48" r="18"/><circle cx="92" cy="44" r="20"/><line x1="68" y1="74" x2="62" y2="96"/><line x1="84" y1="74" x2="78" y2="96"/></svg>',
    'global-circulation':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="2.6"><circle cx="115" cy="70" r="48"/><path d="M67 70 H163"/><path d="M74 44 H156" stroke-dasharray="5 5"/><path d="M74 96 H156" stroke-dasharray="5 5"/><path d="M168 42 C188 50 188 68 168 70"/></svg>',
    'river-profile':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="3.2"><path d="M15 24 C45 78 90 95 190 105"/><path d="M15 115 H190" stroke-opacity="0.4"/><path d="M15 42 C45 90 92 104 190 112" stroke-dasharray="6 6"/></svg>',
    'gletsjer-simulatie-3d':
      '<svg class="card-banner-svg" viewBox="0 0 200 130" fill="none" stroke="white" stroke-width="3"><path d="M10 115 L62 28 L102 74 L138 36 L192 115"/><path d="M44 58 L62 70 L80 50"/><path d="M55 115 C78 88 122 88 145 115" stroke-dasharray="6 4"/></svg>'
  };

  // Statistieken in hero invullen
  function updateHeroStats() {
    if (statModelCount) statModelCount.textContent = String(models.length);
    if (statTermCount) {
      const totalTerms = models.reduce((sum, m) => sum + m.glossary.length, 0);
      statTermCount.textContent = String(totalTerms);
    }
  }

  // Filterlogica en kaarten renderen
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
          <p style="font-size:1.05rem; font-weight:700; margin:0 0 6px;">Geen modellen gevonden</p>
          <p style="margin:0;">Probeer een ander zoekwoord of zet de filters terug op <em>Alle</em>.</p>
        </div>
      `;
      return;
    }

    modelsGrid.innerHTML = filtered
      .map((m) => {
        const previewTerms = m.glossary
          .slice(0, 4)
          .map((g) => `<span class="term-pill">${escapeHtml(g.term)}</span>`)
          .join('');
        return `
          <article class="model-card" data-model-id="${m.id}" tabindex="0" role="button" aria-label="Open model ${escapeHtml(m.title)}">
            <div class="card-banner ${m.bannerClass}">
              ${CARD_SVGS[m.id] || ''}
              <div class="card-badges">
                <span class="badge badge-glass">${escapeHtml(m.gradeLabel)}</span>
                <span class="badge badge-glass">${escapeHtml(m.themeLabel)}</span>
                ${m.is3D ? '<span class="badge badge-glass">3D Simulatie</span>' : ''}
              </div>
              <h3 class="card-banner-title">${escapeHtml(m.title)}</h3>
            </div>
            <div class="card-body">
              <p class="card-desc">${escapeHtml(m.summary)}</p>
              <div class="card-terms">${previewTerms}</div>
              <div class="card-footer">
                <span>${m.externalUrl ? 'Open 3D-simulatie' : 'Open interactief model'}</span>
                <span aria-hidden="true">→</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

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

    // Header & badges
    studioTitle.textContent = modelData.title;
    studioMeta.innerHTML = `
      <span class="badge badge-ocean">${escapeHtml(modelData.gradeLabel)}</span>
      <span class="badge badge-forest">${escapeHtml(modelData.themeLabel)}</span>
      <span class="badge badge-ochre">${modelData.glossary.length} begrippen</span>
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
    lessonQuiz.innerHTML =
      '<h3 class="panel-title" style="margin:6px 0 2px; font-size:1.15rem;">❓ Checkvragen voor in de klas</h3>' +
      modelData.questions
        .map(
          (q, idx) => `
            <div class="quiz-box">
              <p class="quiz-q">${idx + 1}. ${escapeHtml(q.q)}</p>
              <button type="button" class="btn btn-secondary btn-sm quiz-toggle-btn">Toon antwoord</button>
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
    playPauseBtn.textContent = appState.isPlaying ? '⏸ Pauzeren' : '▶ Afspelen';
  }

  function toggleBoardMode() {
    appState.boardMode = !appState.boardMode;
    document.body.classList.toggle('board-mode', appState.boardMode);
    globalBoardModeBtn.classList.toggle('active', appState.boardMode);
    boardModeLabel.textContent = appState.boardMode ? 'Digibord: AAN' : 'Digibord-modus';

    // Als gebruiker op de homepage op Digibord klikt, open direct het eerste model voor de klas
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

  // Directe links ondersteunen (#model=stuwingsregen etc.)
  function checkInitialHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#model=')) {
      const id = decodeURIComponent(hash.slice('#model='.length));
      if (models.some((m) => m.id === id)) {
        openModel(id, false);
      }
    }
  }

  // Initialisatie
  updateHeroStats();
  renderModelCards();
  checkInitialHash();
})();
