/**
 * Geodingen — Hoofdapplicatie
 * Beheert navigatie, filters, zoeken, canvas-animatieloop, digibord-modus, flashcards en checkvragen.
 */
(function () {
  'use strict';

  const models = window.GEO_DATA ? window.GEO_DATA.models : [];

  // DOM-elementen
  const homeView = document.getElementById('homeView');
  const studioView = document.getElementById('studioView');
  const modelsGrid = document.getElementById('modelsGrid');
  const heroIndexList = document.getElementById('heroIndexList');
  const heroPlateSummary = document.getElementById('heroPlateSummary');
  const resultsCounter = document.getElementById('resultsCounter');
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
  const studioPlateCode = document.getElementById('studioPlateCode');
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

  // Cartografische inkt-tekeningen per plaat (drukinkt + één steunkleur, zonder gradients)
  const CARD_SVGS = {
    'plate-tectonics': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 72 H102 C118 72 132 86 154 116" stroke="#122634" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M12 85 H96 C110 85 122 96 140 120" stroke="#122634" stroke-width="1.3" stroke-dasharray="4 3"/>
        <path d="M112 68 L142 52 L168 24 L194 52 L248 60" stroke="#122634" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M12 60 H108" stroke="#1B4F72" stroke-width="1.4" stroke-dasharray="3 3"/>
        <path d="M168 24 L168 88" stroke="#A44226" stroke-width="2" stroke-dasharray="3 3"/>
        <circle cx="128" cy="86" r="10" stroke="#A44226" stroke-width="1.5"/>
        <circle cx="128" cy="86" r="4" fill="#A44226"/>
        <path d="M36 52 H78 M72 47 L78 52 L72 57" stroke="#122634" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M160 18 Q168 8 180 14" stroke="#A44226" stroke-width="1.4" stroke-linecap="round"/>
      </svg>`,
    'demographic-transition': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M22 16 V106 H244" stroke="#122634" stroke-width="1.6"/>
        <line x1="68" y1="18" x2="68" y2="106" stroke="#122634" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <line x1="122" y1="18" x2="122" y2="106" stroke="#122634" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <line x1="180" y1="18" x2="180" y2="106" stroke="#122634" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <path d="M24 34 L86 36 C122 38 144 82 238 92" stroke="#1B4F72" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M24 42 C60 44 76 86 128 90 L238 84" stroke="#A44226" stroke-width="2" stroke-dasharray="5 3" stroke-linecap="round"/>
        <path d="M24 98 C86 96 130 48 238 24" stroke="#214037" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,
    'orographic-rain': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M10 104 H72 L138 24 L208 104 H250" stroke="#122634" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M10 96 H68" stroke="#1B4F72" stroke-width="1.5"/>
        <path d="M62 46 C55 46 50 41 50 35 C50 29 55 24 62 24 C65 18 74 16 80 20 C85 16 95 19 97 26 C103 27 107 32 107 38 C107 43 102 46 96 46 Z" stroke="#122634" stroke-width="1.7" fill="#FAF9F5"/>
        <line x1="66" y1="54" x2="60" y2="76" stroke="#1B4F72" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="80" y1="54" x2="74" y2="78" stroke="#1B4F72" stroke-width="1.6" stroke-linecap="round"/>
        <line x1="94" y1="54" x2="88" y2="72" stroke="#1B4F72" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M168 38 C190 48 206 66 226 84" stroke="#A44226" stroke-width="1.6" stroke-dasharray="4 3" stroke-linecap="round"/>
        <path d="M220 84 L227 85 L226 78" stroke="#A44226" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    'global-circulation': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="130" cy="62" r="46" stroke="#122634" stroke-width="2"/>
        <line x1="84" y1="62" x2="176" y2="62" stroke="#A44226" stroke-width="1.6"/>
        <line x1="90" y1="40" x2="170" y2="40" stroke="#122634" stroke-opacity="0.45" stroke-dasharray="3 3"/>
        <line x1="90" y1="84" x2="170" y2="84" stroke="#122634" stroke-opacity="0.45" stroke-dasharray="3 3"/>
        <path d="M130 16 A26 46 0 0 1 130 108" stroke="#122634" stroke-opacity="0.3" stroke-width="1.2"/>
        <path d="M130 16 A26 46 0 0 0 130 108" stroke="#122634" stroke-opacity="0.3" stroke-width="1.2"/>
        <path d="M184 40 C206 44 206 60 184 62" stroke="#1B4F72" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M184 62 C206 64 206 80 184 84" stroke="#1B4F72" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M76 40 C54 44 54 60 76 62" stroke="#1B4F72" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M76 62 C54 64 54 80 76 84" stroke="#1B4F72" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`,
    'river-profile': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 22 C44 68 92 88 246 98" stroke="#1B4F72" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M14 34 C46 78 96 96 246 104" stroke="#122634" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="14" y1="108" x2="246" y2="108" stroke="#122634" stroke-opacity="0.35"/>
        <line x1="88" y1="30" x2="88" y2="108" stroke="#122634" stroke-opacity="0.2" stroke-dasharray="3 3"/>
        <line x1="176" y1="30" x2="176" y2="108" stroke="#122634" stroke-opacity="0.2" stroke-dasharray="3 3"/>
        <circle cx="54" cy="76" r="3" fill="#214037"/>
        <circle cx="64" cy="82" r="2.5" fill="#214037"/>
        <circle cx="136" cy="94" r="2" fill="#856C44"/>
        <circle cx="150" cy="96" r="1.8" fill="#856C44"/>
        <circle cx="212" cy="100" r="1.4" fill="#856C44"/>
      </svg>`,
    'gletsjer-simulatie-3d': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 106 L74 24 L118 68 L162 30 L246 106" stroke="#122634" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M52 54 L74 64 L96 46" stroke="#1B4F72" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M74 64 C96 78 134 80 166 94" stroke="#1B4F72" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M62 106 C86 80 144 80 174 106" stroke="#214037" stroke-width="1.7" stroke-dasharray="4 3"/>
        <path d="M174 106 H246" stroke="#1B4F72" stroke-width="1.5"/>
        <line x1="162" y1="30" x2="148" y2="56" stroke="#122634" stroke-opacity="0.35" stroke-width="1.3"/>
      </svg>`,
    'waterval-schaffhausen-3d': `
      <svg class="plate-svg" viewBox="0 0 260 124" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M16 40 H126 V58 H96" stroke="#A44226" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M16 58 H96 C78 68 78 96 106 106 C132 114 160 100 184 96 H244" stroke="#8A7149" stroke-width="1.9" stroke-linecap="round"/>
        <path d="M16 34 H128 C134 34 138 42 138 56 V94" stroke="#1B4F72" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M98 92 C116 98 134 90 152 94 C172 98 198 92 244 94" stroke="#1B4F72" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M108 40 V58" stroke="#122634" stroke-width="1.5" stroke-dasharray="3 3"/>
        <rect x="148" y="64" width="12" height="9" rx="1.5" transform="rotate(24 148 64)" stroke="#A44226" stroke-width="1.5"/>
        <circle cx="122" cy="100" r="3" stroke="#1B4F72" stroke-width="1.3"/>
      </svg>`
  };

  function formatPlateNum(index) {
    return String(index + 1).padStart(2, '0');
  }

  function getModelPlateNumber(modelId) {
    const idx = models.findIndex((m) => m.id === modelId);
    return idx === -1 ? '01' : formatPlateNum(idx);
  }

  // Samenvattingsregel & klikbare inhoudsopgave in de atlas-opening
  function renderHeroIndex() {
    const totalTerms = models.reduce((sum, m) => sum + m.glossary.length, 0);
    if (heroPlateSummary) {
      heroPlateSummary.textContent = `${models.length} INTERACTIEVE PLATEN · ${totalTerms} BEGRIPPEN`;
    }

    if (!heroIndexList) return;
    heroIndexList.innerHTML = models
      .map((m, idx) => {
        const shortGrade = m.gradeLabel.replace(' havo/vwo', '');
        const tag = m.is3D ? `${escapeHtml(shortGrade)} · <span class="index-tag-3d">3D</span>` : escapeHtml(shortGrade);
        return `
          <li class="atlas-index-item">
            <button type="button" class="atlas-index-btn" data-model-id="${m.id}">
              <span class="index-num">${formatPlateNum(idx)}</span>
              <span class="index-name">${escapeHtml(m.title)}</span>
              <span class="index-grade">${tag}</span>
            </button>
          </li>
        `;
      })
      .join('');

    heroIndexList.querySelectorAll('.atlas-index-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModel(btn.dataset.modelId, true);
      });
    });
  }

  // Filterlogica en platen renderen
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

    if (resultsCounter) {
      resultsCounter.textContent = `${filtered.length} van ${models.length} platen`;
    }

    if (filtered.length === 0) {
      modelsGrid.innerHTML = `
        <div class="empty-state">
          <p style="font-family:var(--font-serif); font-size:1.15rem; margin:0 0 6px; color:var(--ink-primary);">Geen platen gevonden</p>
          <p style="margin:0; font-size:0.9rem;">Probeer een ander zoekwoord of zet de filters terug op <em>Alle</em>.</p>
        </div>
      `;
      return;
    }

    modelsGrid.innerHTML = filtered
      .map((m) => {
        const plateNum = getModelPlateNumber(m.id);
        const previewTerms = m.glossary
          .slice(0, 4)
          .map((g) => escapeHtml(g.term))
          .join(' · ');
        const shortGrade = m.gradeLabel.replace(' havo/vwo', '');
        const actionText = m.externalUrl ? 'Open 3D-simulatie' : 'Open plaat';
        const arrowChar = m.externalUrl ? '↗' : '→';

        return `
          <article class="model-card" data-model-id="${m.id}" tabindex="0" role="button" aria-label="Open plaat ${plateNum}: ${escapeHtml(m.title)}">
            <div class="plate-meta-row">
              <span class="plate-code">PLAAT ${plateNum}</span>
              <span>
                ${escapeHtml(shortGrade)}${m.is3D ? ' · <span class="plate-badge-3d">3D</span>' : ''}
              </span>
            </div>
            <div class="plate-figure ${m.bannerClass}">
              ${CARD_SVGS[m.id] || ''}
              <span class="plate-theme-caption">${escapeHtml(m.themeLabel)}</span>
            </div>
            <div class="card-body">
              <h3 class="card-title">${escapeHtml(m.title)}</h3>
              <p class="card-desc">${escapeHtml(m.summary)}</p>
              <p class="card-terms">
                <span class="card-terms-label">Begrippen</span>${previewTerms}
              </p>
              <div class="card-footer">
                <span>${actionText}</span>
                <span class="card-arrow" aria-hidden="true">${arrowChar}</span>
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

    // Header & metadata
    if (studioPlateCode) {
      studioPlateCode.textContent = `PLAAT ${getModelPlateNumber(modelId)}`;
    }
    studioTitle.textContent = modelData.title;
    studioMeta.innerHTML = `
      <span class="meta-tag meta-tag-ocean">${escapeHtml(modelData.gradeLabel)}</span>
      <span class="meta-tag meta-tag-forest">${escapeHtml(modelData.themeLabel)}</span>
      <span class="meta-tag meta-tag-sand">${modelData.glossary.length} begrippen</span>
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
            <span class="step-num">${formatPlateNum(idx)}</span>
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

  // Initialisatie
  renderHeroIndex();
  renderModelCards();
  checkInitialHash();
})();
