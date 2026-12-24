/**
 * Meneer vd Oudenaller — Aardrijkskunde (Methode De Geo)
 * Beheert klasfilter (standaard "Alle klassen", URL-parameter ?klas=),
 * topbalk-navigatie, inklapbare hoofdstukken en de optionele 2D-modelstudio.
 */
(function () {
  'use strict';

  const curriculum = Array.isArray(window.CURRICULUM_DATA) ? window.CURRICULUM_DATA : [];
  const studioModels = window.GEO_DATA && Array.isArray(window.GEO_DATA.models) ? window.GEO_DATA.models : [];

  const VALID_GRADES = Array.from(
    new Set([
      'alles',
      '1',
      '2',
      '3',
      'kaarten',
      'landen-vergelijken',
      'handige-links',
      ...curriculum.map((g) => String(g && g.klas ? g.klas : '').trim().toLowerCase()).filter(Boolean)
    ])
  );

  // DOM-elementen (navigatie & overzicht)
  const homeView = document.getElementById('homeView');
  const studioView = document.getElementById('studioView');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const headerNav = document.getElementById('headerNav');
  const heroClassActions = document.getElementById('heroClassActions');
  const chaptersSection = document.getElementById('hoofdstukken');
  const gradeFilterBar = document.getElementById('gradeFilterBar');
  const chaptersContainer = document.getElementById('chaptersContainer');
  const footerShareHint = document.getElementById('footerShareHint');

  // DOM-elementen (studio voor #model=... links)
  const backToOverviewBtn = document.getElementById('backToOverviewBtn');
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
  const ctx = canvas ? canvas.getContext('2d') : null;

  const state = {
    selectedKlas: 'alles',
    activeModelId: null,
    activeInstance: null,
    isPlaying: true,
    showLabels: true,
    allTermsCollapsed: false,
    rafId: null,
    lastTs: 0
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeGrade(raw) {
    if (!raw) return null;
    const cleaned = String(raw).trim().toLowerCase().replace(/^klas\s*/, '');
    if (cleaned === 'all' || cleaned === 'alle') return 'alles';
    if (cleaned === 'algemeen') return 'handige-links';
    if (cleaned === 'landen' || cleaned === 'landen-cijfers-vergelijken') return 'landen-vergelijken';
    return VALID_GRADES.includes(cleaned) ? cleaned : null;
  }

  // Standaard altijd "Alle klassen"; alleen een expliciete URL-parameter (?klas=2) selecteert één klas
  function getInitialGrade() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeGrade(params.get('klas'));
      if (fromUrl) return fromUrl;
    } catch (_) {
      // Negeer als URLSearchParams niet beschikbaar is
    }
    return 'alles';
  }

  function updateUrlParam(klas) {
    try {
      const url = new URL(window.location.href);
      if (klas === 'alles') {
        url.searchParams.delete('klas');
      } else {
        url.searchParams.set('klas', klas);
      }
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) {
      // Op lokale file:// URLs kan replaceState beperkt zijn; gewoon negeren
    }
  }

  function getBadgeClass(type) {
    const t = String(type || '').toLowerCase();
    if (
      t.startsWith('open ') ||
      t.startsWith('speel ') ||
      t.startsWith('bekijk ') ||
      t.includes('storymap') ||
      t.includes('website') ||
      t.includes('link')
    ) {
      return 'type-badge type-link';
    }
    if (t.includes('3d')) return 'type-badge type-3d';
    if (t.includes('animatie')) return 'type-badge type-animatie';
    if (t.includes('opdracht')) return 'type-badge type-opdracht';
    if (t.includes('kaart') || t.includes('gis') || t.includes('data')) return 'type-badge type-link';
    return 'type-badge type-uitleg';
  }

  function formatCount(count) {
    return count === 1 ? '1 onderdeel' : `${count} onderdelen`;
  }

  function renderChapters() {
    const groups =
      state.selectedKlas === 'alles'
        ? curriculum
        : curriculum.filter((g) => normalizeGrade(g.klas) === state.selectedKlas);

    const showGroupHeadings = state.selectedKlas === 'alles';

    chaptersContainer.innerHTML = groups
      .map((group) => {
        const headingHtml = showGroupHeadings
          ? `<h2 class="grade-heading">${escapeHtml(group.label)}</h2>`
          : '';

        const chaptersHtml = group.chapters
          .map((chapter) => {
            const links = Array.isArray(chapter.links) ? chapter.links : [];
            const countClass = links.length > 0 ? 'chapter-count has-items' : 'chapter-count';
            const descHtml = chapter.description
              ? `<span class="chapter-desc">${escapeHtml(chapter.description)}</span>`
              : '';

            let bodyContent = '';
            if (links.length === 0) {
              const emptyText =
                chapter.emptyText || group.emptyText || 'Binnenkort nieuwe modellen en opdrachten';
              bodyContent = `<p class="chapter-empty">${escapeHtml(emptyText)}</p>`;
            } else {
              const itemsHtml = links
                .map((item) => {
                  const isExternal = Boolean(item.external) || /^https?:\/\//i.test(item.url || '');
                  const targetAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                  const arrow = isExternal ? '&#8599;' : '&rarr;';
                  const noteHtml = item.note
                    ? `<span class="resource-note">${escapeHtml(item.note)}</span>`
                    : '';
                  const badgeHtml = item.type
                    ? `<span class="${getBadgeClass(item.type)}">${escapeHtml(item.type)}</span>`
                    : '';

                  return `
                    <li>
                      <a class="resource-link" href="${escapeHtml(item.url || '#')}"${targetAttrs}>
                        <span class="resource-main">
                          <span class="resource-title">${escapeHtml(item.title)}</span>
                          ${noteHtml}
                        </span>
                        <span class="resource-meta">
                          ${badgeHtml}
                          <span class="resource-arrow" aria-hidden="true">${arrow}</span>
                        </span>
                      </a>
                    </li>
                  `;
                })
                .join('');

              bodyContent = `<ul class="resource-list">${itemsHtml}</ul>`;
            }

            const openAttr =
              state.selectedKlas !== 'alles' && group.chapters.length === 1 ? ' open' : '';

            return `
              <details class="chapter-card" data-klas="${escapeHtml(group.klas)}" data-chapter-id="${escapeHtml(chapter.id)}"${openAttr}>
                <summary class="chapter-summary">
                  <span class="chapter-summary-left">
                    <span class="chapter-title">${escapeHtml(chapter.title)}</span>
                    ${descHtml}
                  </span>
                  <span class="chapter-summary-right">
                    <span class="${countClass}">${formatCount(links.length)}</span>
                    <svg class="chapter-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </span>
                </summary>
                <div class="chapter-body">
                  ${bodyContent}
                </div>
              </details>
            `;
          })
          .join('');

        return `
          <div class="grade-section" data-grade-section="${escapeHtml(group.klas)}">
            ${headingHtml}
            <div class="chapters-list">
              ${chaptersHtml}
            </div>
          </div>
        `;
      })
      .join('');

    // Vang interne #model=... links op zodat 2D-animaties direct in de studio openen
    chaptersContainer.querySelectorAll('a.resource-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#model=')) {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const modelId = decodeURIComponent(href.slice('#model='.length));
          openModel(modelId, true);
        });
      }
    });
  }

  function selectGrade(klas, syncUrl) {
    const valid = normalizeGrade(klas) || 'alles';
    state.selectedKlas = valid;

    // Synchroniseer filterknoppen
    gradeFilterBar.querySelectorAll('.grade-btn').forEach((btn) => {
      const active = normalizeGrade(btn.dataset.klas) === valid;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Synchroniseer topbalk-navigatielinks
    if (headerNav) {
      headerNav.querySelectorAll('.nav-link').forEach((link) => {
        link.classList.toggle('active', normalizeGrade(link.dataset.navKlas) === valid);
      });
    }

    if (footerShareHint) {
      footerShareHint.textContent =
        valid === 'alles' ? 'Onderbouw HAVO/VWO' : `Directe link: ?klas=${valid}`;
    }

    if (syncUrl) {
      updateUrlParam(valid);
    }

    renderChapters();
  }

  function scrollToChapters() {
    if (chaptersSection) {
      chaptersSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // =========================================================================
  // Optionele 2D-Model Studio (behoudt bestaande #model=... animaties)
  // =========================================================================

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function startLoop() {
    stopLoop();
    state.lastTs = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, Math.max(0, (now - state.lastTs) / 1000));
      state.lastTs = now;

      if (state.activeInstance && ctx) {
        if (state.isPlaying) {
          state.activeInstance.update(dt);
        }
        const rect = canvas.parentElement.getBoundingClientRect();
        state.activeInstance.draw(ctx, rect.width, rect.height, {
          showLabels: state.showLabels,
          boardMode: false
        });
      }

      state.rafId = requestAnimationFrame(tick);
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (state.rafId !== null) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
  }

  function updatePlayPauseButton() {
    if (playPauseLabel) {
      playPauseLabel.textContent = state.isPlaying ? 'Pauzeren' : 'Afspelen';
    }
    if (playPauseIcon) {
      playPauseIcon.innerHTML = state.isPlaying
        ? '<rect x="6" y="4" width="4" height="16" rx="0.5"></rect><rect x="14" y="4" width="4" height="16" rx="0.5"></rect>'
        : '<polygon points="6 4 20 12 6 20 6 4"></polygon>';
    }
  }

  function openModel(modelId, pushHash) {
    const modelData = studioModels.find((m) => m.id === modelId);
    if (!modelData) return;
    if (modelData.externalUrl) {
      window.location.href = modelData.externalUrl;
      return;
    }
    const factory = window.GEO_MODELS && window.GEO_MODELS[modelId];
    if (!factory) return;

    state.activeModelId = modelId;
    state.isPlaying = true;
    state.allTermsCollapsed = false;
    toggleAllTermsBtn.textContent = 'Alles inklappen';
    updatePlayPauseButton();

    homeView.hidden = true;
    studioView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'instant' });

    if (pushHash) {
      try {
        history.replaceState(null, '', '#model=' + encodeURIComponent(modelId));
      } catch (_) {
        window.location.hash = 'model=' + encodeURIComponent(modelId);
      }
    }

    studioTitle.textContent = modelData.title;
    studioMeta.innerHTML = `
      <span class="type-badge type-3d">${escapeHtml(modelData.gradeLabel)}</span>
      <span class="type-badge type-animatie">${escapeHtml(modelData.themeLabel)}</span>
    `;

    state.activeInstance = factory.create((captionHtml) => {
      stageCaptionText.innerHTML = captionHtml;
    });

    modelModeControls.innerHTML = '';
    modelSubControls.innerHTML = '';
    state.activeInstance.renderModeControls(modelModeControls);
    state.activeInstance.renderSubControls(modelSubControls);
    stageCaptionText.innerHTML = state.activeInstance.getCaption();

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

    if (modelData.questions && modelData.questions.length > 0) {
      lessonQuiz.style.display = '';
      lessonQuiz.innerHTML =
        '<h3 class="quiz-heading">Checkvragen</h3>' +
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

    resizeCanvas();
    startLoop();
  }

  function closeModel() {
    stopLoop();
    state.activeModelId = null;
    state.activeInstance = null;
    studioView.hidden = true;
    homeView.hidden = false;
    try {
      const url = new URL(window.location.href);
      history.replaceState(null, '', url.pathname + url.search);
    } catch (_) {
      window.location.hash = '';
    }
  }

  // Event listeners: filterbalk
  gradeFilterBar.querySelectorAll('.grade-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectGrade(btn.dataset.klas, true);
    });
  });

  // Event listeners: topbalk-ankerlinks (selecteren de klas + scrollen naar het filter)
  if (headerNav) {
    headerNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.activeModelId) closeModel();
        selectGrade(link.dataset.navKlas, true);
        scrollToChapters();
      });
    });
  }

  // Hero-knoppen (Handige links, Kaarten, Klas 1, Klas 2, Klas 3): activeren het klasfilter + scrollen soepel naar het overzicht
  if (heroClassActions) {
    heroClassActions.querySelectorAll('[data-hero-klas]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        if (state.activeModelId) closeModel();
        selectGrade(btn.dataset.heroKlas, true);
        requestAnimationFrame(scrollToChapters);
      });
    });
  }

  brandHomeBtn.addEventListener('click', (e) => {
    if (state.activeModelId) {
      e.preventDefault();
      closeModel();
    }
  });

  backToOverviewBtn.addEventListener('click', closeModel);

  playPauseBtn.addEventListener('click', () => {
    state.isPlaying = !state.isPlaying;
    updatePlayPauseButton();
  });

  resetModelBtn.addEventListener('click', () => {
    if (state.activeInstance) {
      state.activeInstance.reset();
      modelSubControls.innerHTML = '';
      state.activeInstance.renderSubControls(modelSubControls);
      modelModeControls.innerHTML = '';
      state.activeInstance.renderModeControls(modelModeControls);
      stageCaptionText.innerHTML = state.activeInstance.getCaption();
    }
  });

  toggleLabelsCheckbox.addEventListener('change', () => {
    state.showLabels = toggleLabelsCheckbox.checked;
  });

  toggleAllTermsBtn.addEventListener('click', () => {
    state.allTermsCollapsed = !state.allTermsCollapsed;
    toggleAllTermsBtn.textContent = state.allTermsCollapsed ? 'Alles tonen' : 'Alles inklappen';
    lessonGlossary.querySelectorAll('.glossary-card').forEach((card) => {
      card.classList.toggle('collapsed', state.allTermsCollapsed);
      card.setAttribute('aria-expanded', String(!state.allTermsCollapsed));
      card.querySelector('.glossary-hint').textContent = state.allTermsCollapsed ? 'Toon' : 'Verberg';
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (state.activeModelId && e.code === 'Space' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      state.isPlaying = !state.isPlaying;
      updatePlayPauseButton();
    } else if (e.key === 'Escape' && state.activeModelId) {
      closeModel();
    }
  });

  window.addEventListener('resize', () => {
    if (state.activeModelId) resizeCanvas();
  });

  function checkInitialHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#model=')) {
      const id = decodeURIComponent(hash.slice('#model='.length));
      if (studioModels.some((m) => m.id === id)) {
        openModel(id, false);
      }
    }
  }

  // Initialisatie: altijd standaard "Alle klassen", tenzij ?klas=... in de URL staat
  selectGrade(getInitialGrade(), false);
  checkInitialHash();
})();
