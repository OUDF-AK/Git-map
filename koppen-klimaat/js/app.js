/* ==========================================================================
   KLIMAATSYSTEEM VAN KÖPPEN — Applicatielogica voor ak-oudf.nl
   4 tabbladen: Uitleg & De Bilt | Stappenplan-Trainer | Klimaat-Quiz | Wereldkaart & Spiekkaart
   ========================================================================== */

(function () {
  'use strict';

  const D = window.KOPPEN_DATA;
  const Chart = window.KoppenChart;
  const STORAGE_KEY = 'ak_oudf_koppen_v1';

  // ---------------- State & persistence ----------------
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          trainedIds: Array.isArray(parsed.trainedIds) ? parsed.trainedIds : [],
          bestQuiz: typeof parsed.bestQuiz === 'object' && parsed.bestQuiz ? parsed.bestQuiz : {}
        };
      }
    } catch (_) { /* ignore */ }
    return { trainedIds: [], bestQuiz: {} };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) { /* ignore */ }
  }

  const progress = loadState();

  function updateHeaderStats() {
    const trainedEl = document.getElementById('headerTrained');
    const badgeTr = document.getElementById('badgeTrainer');
    const quizEl = document.getElementById('headerQuizScore');
    const badgeQ = document.getElementById('badgeQuiz');

    const count = progress.trainedIds.length;
    const total = D.STATIONS.length;
    if (trainedEl) trainedEl.textContent = `${count} / ${total}`;
    if (badgeTr) badgeTr.textContent = `${count}/${total}`;

    const bestEntries = Object.values(progress.bestQuiz);
    if (bestEntries.length > 0) {
      const best = bestEntries.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a));
      const label = `${best.score} / ${best.total}`;
      if (quizEl) quizEl.textContent = label;
      if (badgeQ) badgeQ.textContent = `${best.score}/${best.total}`;
    } else {
      if (quizEl) quizEl.textContent = '—';
      if (badgeQ) badgeQ.textContent = '—';
    }
  }

  // ---------------- Back link (?from=1 -> Klas 1) ----------------
  const urlParams = new URLSearchParams(window.location.search);
  const backHomeLink = document.getElementById('backHomeLink');
  if (backHomeLink && urlParams.get('from') === '1') {
    backHomeLink.href = '../index.html?klas=1';
  }

  // ---------------- Tabs ----------------
  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const panels = {
    uitleg: document.getElementById('panel-uitleg'),
    trainer: document.getElementById('panel-trainer'),
    quiz: document.getElementById('panel-quiz'),
    kaart: document.getElementById('panel-kaart')
  };

  function switchTab(tabId) {
    if (!panels[tabId]) return;
    tabBtns.forEach((btn) => {
      const active = btn.dataset.tab === tabId;
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    Object.keys(panels).forEach((k) => {
      panels[k].hidden = k !== tabId;
    });
    if (tabId === 'trainer') renderTrainerChart();
    if (tabId === 'kaart') renderWorldTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-goto-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.gotoTab));
  });

  // ---------------- Shared helpers ----------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderStatsStrip(el, station, show) {
    if (!el) return;
    if (!show) {
      el.innerHTML = '';
      el.hidden = true;
      return;
    }
    el.hidden = false;
    const st = D.computeStats(station);
    el.innerHTML = `
      <div class="stat-box">
        <span class="stat-box-label">Koudste maand</span>
        <span class="stat-box-val">${D.formatTempNl(st.tMin)}</span>
        <span class="stat-box-sub">${st.tMinMonth}</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Warmste maand</span>
        <span class="stat-box-val">${D.formatTempNl(st.tMax)}</span>
        <span class="stat-box-sub">${st.tMaxMonth}</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Jaarneerslag</span>
        <span class="stat-box-val">${st.pYear.toLocaleString('nl-NL')} mm</span>
        <span class="stat-box-sub">som van 12 mnd</span>
      </div>
      <div class="stat-box">
        <span class="stat-box-label">Droogste maand</span>
        <span class="stat-box-val">${st.pMin} mm</span>
        <span class="stat-box-sub">${st.pMinMonth}</span>
      </div>
    `;
  }

  function explainStepTrace(station) {
    const st = D.computeStats(station);
    const lines = [];
    if (st.tMax <= 10) {
      lines.push(`<strong>Vraag 1:</strong> Warmste maand is ${D.formatTempNl(st.tMax)} (≤ 10 °C) → eerste letter <strong>E</strong>.`);
      if (station.isHighMountain) {
        lines.push(`<strong>2e letter:</strong> Het blijft het hele jaar onder 0 °C (warmste maand ${D.formatTempNl(st.tMax)}) op ${station.elevation.toLocaleString('nl-NL')} m hoogte in het hooggebergte → <strong>H</strong> (Hooggebergte).`);
      } else if (st.tMax < 0) {
        lines.push(`<strong>2e letter:</strong> Het blijft het hele jaar onder 0 °C (warmste maand ${D.formatTempNl(st.tMax)}) → <strong>F</strong> (Frost: noordpool/zuidpool).`);
      } else {
        lines.push(`<strong>2e letter:</strong> Warmste maand ligt tussen 0 °C en 10 °C (${D.formatTempNl(st.tMax)}) → <strong>T</strong> (Toendra).`);
      }
    } else if (st.pYear <= 500) {
      lines.push(`<strong>Vraag 1:</strong> Warmste maand is ${D.formatTempNl(st.tMax)} (&gt; 10 °C) → door naar vraag 2.`);
      lines.push(`<strong>Vraag 2:</strong> Jaarneerslag is ${st.pYear} mm (≤ 500 mm) → eerste letter <strong>B</strong>.`);
      if (st.pYear <= 250) {
        lines.push(`<strong>2e letter:</strong> Minder dan 250 mm per jaar (${st.pYear} mm) → <strong>W</strong> (Woestijn).`);
      } else {
        lines.push(`<strong>2e letter:</strong> Tussen 250 en 500 mm per jaar (${st.pYear} mm) → <strong>S</strong> (Steppe).`);
      }
    } else {
      lines.push(`<strong>Vraag 1:</strong> Warmste maand is ${D.formatTempNl(st.tMax)} (&gt; 10 °C) → door naar vraag 2.`);
      lines.push(`<strong>Vraag 2:</strong> Jaarneerslag is ${st.pYear.toLocaleString('nl-NL')} mm (&gt; 500 mm) → door naar vraag 3.`);
      if (st.tMin < -3) {
        lines.push(`<strong>Vraag 3:</strong> Koudste maand is ${D.formatTempNl(st.tMin)} (&lt; −3 °C) → eerste letter <strong>D</strong>.`);
      } else if (st.tMin <= 18) {
        lines.push(`<strong>Vraag 3:</strong> Koudste maand is ${D.formatTempNl(st.tMin)} (tussen −3 °C en 18 °C) → eerste letter <strong>C</strong>.`);
      } else {
        lines.push(`<strong>Vraag 3:</strong> Koudste maand is ${D.formatTempNl(st.tMin)} (&gt; 18 °C) → eerste letter <strong>A</strong>.`);
      }

      if (station.secondLetter === 'f') {
        lines.push(`<strong>2e letter:</strong> In alle maanden valt er voldoende neerslag (droogste maand ${st.pMin} mm) → <strong>f</strong> (Fehlt: droge periode ontbreekt).`);
      } else if (station.secondLetter === 's') {
        lines.push(`<strong>2e letter:</strong> Droogste zomermaand heeft maar ${st.summerMinP} mm terwijl de natste wintermaand ${st.winterMaxP} mm krijgt → <strong>s</strong> (Sommertrocken).`);
      } else {
        lines.push(`<strong>2e letter:</strong> Droogste wintermaand heeft maar ${st.winterMinP} mm terwijl de natste zomermaand ${st.summerMaxP} mm krijgt → <strong>w</strong> (Wintertrocken).`);
      }
    }
    return lines;
  }

  // ---------------- Equirectangular world map renderer ----------------
  const LAND_REGIONS = ['noord-amerika', 'zuid-amerika', 'europa', 'afrika', 'azie', 'oceanie', 'antarctica'];
  let cachedLandPathsMarkup = '';
  function getLandPathsMarkup() {
    if (cachedLandPathsMarkup) return cachedLandPathsMarkup;
    const geo = window.GEO_WORLD_PATHS;
    if (!geo) return '';
    const parts = [];
    for (const key of LAND_REGIONS) {
      const list = geo[key];
      if (!Array.isArray(list)) continue;
      for (const d of list) {
        parts.push(`<path d="${d}" />`);
      }
    }
    cachedLandPathsMarkup = parts.join('');
    return cachedLandPathsMarkup;
  }
  let wmClipUid = 0;

  function proj(lon, lat) {
    return {
      x: ((lon + 180) / 360) * 1000,
      y: ((90 - lat) / 180) * 500
    };
  }

  function renderWorldMap(container, options) {
    if (!container) return;
    const opts = Object.assign({
      layer: 'climate',    // 'climate' | 'relief'
      stations: D.STATIONS,
      activeId: null,
      highlightId: null,
      showLabelsForActive: true,
      onSelect: null
    }, options || {});

    const bgImg = opts.layer === 'climate'
      ? '../wereldkaart/assets/maps/world-climate-beck2023.png'
      : '../wereldkaart/assets/maps/world-relief-osm.png';

    const landMarkup = getLandPathsMarkup();
    const clipId = 'wm-land-clip-' + (++wmClipUid);
    const hasClip = landMarkup.length > 0;
    const defsSvg = hasClip
      ? `<defs><clipPath id="${clipId}">${landMarkup}</clipPath></defs>`
      : '';
    const climateBaseFill = opts.layer === 'climate'
      ? `<rect x="0" y="0" width="1000" height="500" fill="#E7E4D7" />`
      : '';
    const landLayerSvg = hasClip
      ? `<g clip-path="url(#${clipId})">${climateBaseFill}<image href="${bgImg}" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" /></g>
         <g fill="none" stroke="#2D6282" stroke-width="0.6" opacity="0.72" pointer-events="none">${landMarkup}</g>`
      : `${climateBaseFill}<image href="${bgImg}" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />`;

    const eqY = proj(0, 0).y;
    const trNY = proj(0, 23.5).y;
    const trSY = proj(0, -23.5).y;
    const pcNY = proj(0, 66.5).y;
    const pcSY = proj(0, -66.5).y;

    let pinsSvg = '';
    for (const s of opts.stations) {
      const p = proj(s.lon, s.lat);
      const col = (D.CLIMATES[s.code] && D.CLIMATES[s.code].color) || '#1f4539';
      const isAct = s.id === opts.activeId || s.id === opts.highlightId;
      const r = isAct ? 10 : 7;
      pinsSvg += `
        <g class="wm-pin${isAct ? ' is-active' : ''}" data-station-id="${s.id}" role="button" tabindex="0" aria-label="${escapeHtml(s.name)} (${s.code})">
          ${isAct ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="16" fill="${col}" fill-opacity="0.28" />` : ''}
          <circle class="wm-pin-ring" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r + 1.5}" fill="#ffffff" stroke="${isAct ? '#162521' : 'rgba(22,39,34,0.65)'}" stroke-width="${isAct ? 2.5 : 1.5}" />
          <circle class="wm-pin-dot" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${r - 1}" fill="${col}" />
        </g>`;
    }

    let labelSvg = '';
    const actStation = opts.stations.find((s) => s.id === opts.activeId || s.id === opts.highlightId);
    if (actStation && opts.showLabelsForActive) {
      const p = proj(actStation.lon, actStation.lat);
      const text = `${actStation.name} (${actStation.code})`;
      const w = Math.max(96, text.length * 7.2 + 16);
      const lx = p.x > 780 ? p.x - w - 12 : p.x + 12;
      const ly = p.y < 40 ? p.y + 8 : p.y - 24;
      labelSvg = `
        <g pointer-events="none">
          <rect x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" width="${w.toFixed(1)}" height="22" rx="11" fill="#162521" fill-opacity="0.92" />
          <text x="${(lx + w / 2).toFixed(1)}" y="${(ly + 15).toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fcfaf5">${escapeHtml(text)}</text>
        </g>`;
    }

    container.innerHTML = `
      <div class="wm-svg-wrap">
        <svg class="wm-svg" viewBox="0 0 1000 500" width="100%" role="img" aria-label="Wereldkaart met klimaatstations">
          ${defsSvg}
          <rect x="0" y="0" width="1000" height="500" fill="#B0D7EC" />
          <image href="../wereldkaart/assets/maps/world-ocean-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
          ${landLayerSvg}

          <!-- Belangrijke breedtecirkels -->
          <line x1="0" y1="${eqY}" x2="1000" y2="${eqY}" stroke="#162521" stroke-opacity="0.55" stroke-width="1.2" stroke-dasharray="6 4" />
          <text x="10" y="${eqY - 4}" font-size="10" font-weight="700" fill="#162521" fill-opacity="0.72">Evenaar (0°)</text>

          <line x1="0" y1="${trNY.toFixed(1)}" x2="1000" y2="${trNY.toFixed(1)}" stroke="#b45309" stroke-opacity="0.5" stroke-width="0.9" stroke-dasharray="4 4" />
          <line x1="0" y1="${trSY.toFixed(1)}" x2="1000" y2="${trSY.toFixed(1)}" stroke="#b45309" stroke-opacity="0.5" stroke-width="0.9" stroke-dasharray="4 4" />

          <line x1="0" y1="${pcNY.toFixed(1)}" x2="1000" y2="${pcNY.toFixed(1)}" stroke="#2c7084" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="3 4" />
          <line x1="0" y1="${pcSY.toFixed(1)}" x2="1000" y2="${pcSY.toFixed(1)}" stroke="#2c7084" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="3 4" />

          ${pinsSvg}
          ${labelSvg}
        </svg>
        <div class="wm-tooltip" hidden></div>
      </div>
    `;

    const tt = container.querySelector('.wm-tooltip');
    container.querySelectorAll('.wm-pin').forEach((pin) => {
      const sid = pin.dataset.stationId;
      const stObj = opts.stations.find((x) => x.id === sid);
      if (!stObj) return;
      pin.addEventListener('pointerenter', () => {
        tt.textContent = `${stObj.name}, ${stObj.country} · ${stObj.code} (${D.formatCoordNl(stObj.lat, stObj.lon)})`;
        tt.hidden = false;
      });
      pin.addEventListener('pointerleave', () => {
        tt.hidden = true;
      });
      if (typeof opts.onSelect === 'function') {
        pin.addEventListener('click', () => opts.onSelect(sid));
        pin.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            opts.onSelect(sid);
          }
        });
      }
    });
  }

  // =========================================================================
  // TAB 1: UITLEG & GRAFIEK LEZEN
  // =========================================================================
  const ANNOTATIONS = [
    {
      id: 'mm',
      label: 'Neerslag (mm)',
      title: 'Linker-as: neerslag in millimeters (mm)',
      text: 'Hier lees je af hoeveel millimeter regen of sneeuw er per maand gemiddeld valt. 1 mm neerslag betekent 1 liter water op een vierkante meter.'
    },
    {
      id: 'c',
      label: 'Temperatuur (°C)',
      title: 'Rechter-as: temperatuur in graden Celsius (°C)',
      text: 'Hier lees je de gemiddelde maandtemperatuur af. Let op: bij hele hete of koude plaatsen kan de schaal iets verschuiven (er verschijnt dan een waarschuwing).'
    },
    {
      id: 'line',
      label: 'Rode lijn',
      title: 'Rode lijn: temperatuur per maand',
      text: 'De rode lijn verbindt het gemiddelde van elke maand. Een "berg" in juli betekent Noordelijk Halfrond; een "dal" in juli betekent Zuidelijk Halfrond!'
    },
    {
      id: 'bars',
      label: 'Blauwe staafjes',
      title: 'Blauwe staafjes: neerslag per maand',
      text: 'Hoe hoger het blauwe staafje, hoe natter die maand is. Tel alle 12 staafjes bij elkaar op voor de totale jaarneerslag.'
    },
    {
      id: 'months',
      label: 'Maanden (j–d)',
      title: 'Onder-as: de twaalf maanden van het jaar',
      text: 'Van links naar rechts: januari (j), februari (f), maart (m), april (a), mei (m), juni (j), juli (j), augustus (a), september (s), oktober (o), november (n), december (d).'
    }
  ];

  let activeAnn = null;
  const deBilt = D.getStationById('de-bilt');

  function renderDeBilt() {
    Chart.render(document.getElementById('debiltChart'), deBilt, {
      annotated: true,
      activeAnnotation: activeAnn,
      showHemisphereBadge: false,
      showScaleWarning: false,
      onAnnotationSelect: (key) => {
        activeAnn = activeAnn === key ? null : key;
        renderDeBilt();
      }
    });

    const btnList = document.getElementById('annBtnList');
    btnList.innerHTML = ANNOTATIONS.map((a) =>
      `<button type="button" class="ann-btn${activeAnn === a.id ? ' is-active' : ''}" data-ann-btn="${a.id}">${a.label}</button>`
    ).join('');

    btnList.querySelectorAll('[data-ann-btn]').forEach((b) => {
      b.addEventListener('click', () => {
        activeAnn = b.dataset.annBtn || null;
        renderDeBilt();
      });
    });

    const resetBtn = document.getElementById('annResetBtn');
    if (resetBtn) {
      resetBtn.classList.toggle('is-active', activeAnn === null);
      resetBtn.onclick = () => {
        activeAnn = null;
        renderDeBilt();
      };
    }

    const detail = document.getElementById('annDetail');
    const obj = ANNOTATIONS.find((a) => a.id === activeAnn);
    if (obj) {
      detail.innerHTML = `<strong>${obj.title}</strong><span>${obj.text}</span>`;
    } else {
      detail.innerHTML = `<strong>Zo werk je het snelst:</strong><span>Lees eerst de <em>rode lijn</em> af (warmste en koudste maand), daarna de <em>blauwe staafjes</em> (totale neerslag en droge periode). Klik op een onderdeel om het los uit te lichten!</span>`;
    }
  }

  // De Bilt quick check question (3 options per Van Westrhenen)
  function initDeBiltCheck() {
    const opts = [
      { id: 'a', text: 'In mei, ongeveer 13 °C', ok: false, fb: 'Bijna op het juiste spoor, maar kijk iets verder naar rechts: de rode lijn stijgt na mei nog verder door tot boven de 18 °C.' },
      { id: 'b', text: 'In juli, ongeveer 18 °C (18,3 °C)', ok: true, fb: 'Precies goed! De hoogste top van de rode lijn ligt boven de j van juli en wijst rechts naar ruim 18 °C.' },
      { id: 'c', text: 'In december, ongeveer 85 °C', ok: false, fb: 'Let op de twee assen! Het getal 85 lees je af op de linker-as (mm neerslag), niet op de rechter-as (°C temperatuur). In december is het in De Bilt gemiddeld 4,2 °C.' }
    ];
    const optsEl = document.getElementById('debiltCheckOpts');
    const fbEl = document.getElementById('debiltCheckFb');
    optsEl.innerHTML = opts.map((o) =>
      `<button type="button" class="mc-opt-btn" data-mc="${o.id}">${o.text}</button>`
    ).join('');
    optsEl.querySelectorAll('.mc-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = opts.find((o) => o.id === btn.dataset.mc);
        optsEl.querySelectorAll('.mc-opt-btn').forEach((b) => b.classList.remove('is-correct', 'is-wrong'));
        btn.classList.add(chosen.ok ? 'is-correct' : 'is-wrong');
        fbEl.hidden = false;
        fbEl.innerHTML = `<strong>${chosen.ok ? 'Goed gezien!' : 'Nog even kijken:'}</strong> ${chosen.fb}`;
      });
    });
  }

  // Explorer (A-E + 2-letter combinations)
  let expFirst = 'C';
  let expCode = 'Cf';
  let expStationId = 'de-bilt';
  let expGuides = new Set(['18C', '-3C']);

  function defaultGuidesForCode(code) {
    if (code.startsWith('A')) return new Set(['18C']);
    if (code.startsWith('B')) return new Set(['10C']);
    if (code.startsWith('C')) return new Set(['18C', '-3C', 'seasons']);
    if (code.startsWith('D')) return new Set(['-3C', '10C']);
    if (code === 'EF') return new Set(['0C']);
    return new Set(['10C', '0C']);
  }

  function renderExplorer() {
    const firstWrap = document.getElementById('explorerFirstBtns');
    firstWrap.innerHTML = Object.values(D.FIRST_LETTERS).map((f) => `
      <button type="button" class="exp-first-btn${expFirst === f.code ? ' is-active' : ''}" data-ef="${f.code}">
        <span class="exp-letter-dot" style="background:${f.color}">${f.code}</span>
        <span>${f.shortName}</span>
      </button>
    `).join('');

    firstWrap.querySelectorAll('[data-ef]').forEach((b) => {
      b.addEventListener('click', () => {
        expFirst = b.dataset.ef;
        const firstSub = Object.values(D.CLIMATES).find((c) => c.first === expFirst);
        expCode = firstSub.code;
        expStationId = firstSub.exampleStationId;
        expGuides = defaultGuidesForCode(expCode);
        renderExplorer();
      });
    });

    const subWrap = document.getElementById('explorerSubBar');
    const subs = Object.values(D.CLIMATES).filter((c) => c.first === expFirst);
    subWrap.innerHTML = subs.map((c) => `
      <button type="button" class="exp-sub-btn${expCode === c.code ? ' is-active' : ''}" data-ec="${c.code}">
        ${c.code} · ${c.name.replace(' (mediterraans)', '').replace(' (gematigd met droge winter)', '')}
      </button>
    `).join('');

    subWrap.querySelectorAll('[data-ec]').forEach((b) => {
      b.addEventListener('click', () => {
        expCode = b.dataset.ec;
        const cObj = D.CLIMATES[expCode];
        expStationId = cObj.exampleStationId;
        expGuides = defaultGuidesForCode(expCode);
        renderExplorer();
      });
    });

    // Update guide toggle buttons
    document.querySelectorAll('[data-exp-guide]').forEach((b) => {
      b.setAttribute('aria-pressed', expGuides.has(b.dataset.expGuide) ? 'true' : 'false');
    });

    const station = D.getStationById(expStationId);
    const cObj = D.CLIMATES[expCode];
    const fObj = D.FIRST_LETTERS[expFirst];
    const st = D.computeStats(station);

    Chart.render(document.getElementById('explorerChart'), station, {
      guides: Array.from(expGuides),
      showHemisphereBadge: true,
      showElevationBadge: station.isHighMountain
    });

    const sameCodeStations = D.STATIONS.filter((s) => s.code === expCode);
    const switchHtml = sameCodeStations.length > 1
      ? `<div class="exp-station-switch">
          <span class="mini-label">Voorbeeldstad:</span>
          ${sameCodeStations.map((s) =>
            `<button type="button" class="pill-sm${s.id === station.id ? ' is-active' : ''}" data-es="${s.id}">${s.name}</button>`
          ).join('')}
        </div>`
      : '';

    document.getElementById('explorerDetail').innerHTML = `
      <div class="exp-detail-head">
        <span class="exp-code-badge" style="background:${cObj.color}">${cObj.code}</span>
        <div>
          <h3>${cObj.name}</h3>
          <p>${station.name}, ${station.country} · ${station.source}</p>
        </div>
      </div>

      <div class="exp-info-block">
        <h4>1e letter: ${fObj.code} (${fObj.shortName})</h4>
        <p>${fObj.rule}</p>
      </div>

      <div class="exp-info-block">
        <h4>2e letter: ${cObj.second}</h4>
        <p><strong>${cObj.secondMeaning}</strong></p>
      </div>

      <div class="exp-info-block">
        <h4>Waarom in ${station.name}?</h4>
        <p>${station.why}</p>
        <p style="margin-top:6px; font-size:0.82rem; color:var(--muted);">
          Koudste maand: <strong>${D.formatTempNl(st.tMin)}</strong> (${st.tMinMonth}) ·
          Warmste maand: <strong>${D.formatTempNl(st.tMax)}</strong> (${st.tMaxMonth}) ·
          Jaarneerslag: <strong>${st.pYear.toLocaleString('nl-NL')} mm</strong>
        </p>
      </div>

      <div class="exp-info-block">
        <h4>Landschap &amp; plantengroei</h4>
        <p>${cObj.landscape}</p>
      </div>
      ${switchHtml}
    `;

    document.querySelectorAll('[data-es]').forEach((b) => {
      b.addEventListener('click', () => {
        expStationId = b.dataset.es;
        renderExplorer();
      });
    });
  }

  document.querySelectorAll('[data-exp-guide]').forEach((b) => {
    b.addEventListener('click', () => {
      const g = b.dataset.expGuide;
      if (expGuides.has(g)) expGuides.delete(g);
      else expGuides.add(g);
      renderExplorer();
    });
  });

  function renderCompareInsight() {
    Chart.render(document.getElementById('compareRome'), D.getStationById('rome'), {
      compact: true,
      guides: ['seasons'],
      showHemisphereBadge: true
    });
    Chart.render(document.getElementById('comparePerth'), D.getStationById('perth'), {
      compact: true,
      guides: ['seasons'],
      showHemisphereBadge: true
    });
  }

  // =========================================================================
  // TAB 2: STAPPENPLAN-TRAINER
  // =========================================================================
  let trStation = D.getStationById('rome');
  let trHideCity = true;
  let trStage = 'q1'; // 'q1' | 'q2' | 'q3' | 'second' | 'done'
  let trFoundFirst = null;
  let trFoundSecond = null;
  let trPath = [];
  let trGuides = new Set(['10C']);
  let trFeedback = null; // { type: 'err'|'ok', text }

  const trSelect = document.getElementById('trainerCitySelect');
  trSelect.innerHTML = D.STATIONS.map((s) =>
    `<option value="${s.id}">${s.name} (${s.country})</option>`
  ).join('');
  trSelect.value = trStation.id;

  function resetTrainerForStation(station) {
    trStation = station;
    trSelect.value = station.id;
    trStage = 'q1';
    trFoundFirst = null;
    trFoundSecond = null;
    trPath = [];
    trFeedback = null;
    trGuides = new Set(['10C']);
    renderTrainerChart();
    renderTrainerTree();
  }

  function renderTrainerChart() {
    const showElev = trStation.isHighMountain || trStage === 'done';
    Chart.render(document.getElementById('trainerChart'), trStation, {
      hideTitle: trHideCity && trStage !== 'done',
      showHemisphereBadge: true,
      showElevationBadge: showElev,
      guides: Array.from(trGuides)
    });
    renderStatsStrip(document.getElementById('trainerStatsStrip'), trStation, true);
    document.querySelectorAll('[data-tr-guide]').forEach((b) => {
      b.setAttribute('aria-pressed', trGuides.has(b.dataset.trGuide) ? 'true' : 'false');
    });
  }

  function setTrainerFeedback(type, html) {
    trFeedback = { type, html };
    const el = document.getElementById('trainerFeedback');
    el.hidden = false;
    el.className = 'tree-feedback ' + (type === 'ok' ? 'is-ok' : 'is-err');
    el.innerHTML = html;
  }

  function handleTrainerAnswer(choice) {
    const st = D.computeStats(trStation);

    if (trStage === 'q1') {
      if (choice === 'nee') {
        if (st.tMax <= 10) {
          trFoundFirst = 'E';
          trPath.push(`Vraag 1: Nee (${D.formatTempNl(st.tMax)}) → E`);
          trStage = 'second';
          trGuides = new Set(['10C', '0C']);
          setTrainerFeedback('ok', `Goed! De warmste maand (${st.tMaxMonth}) is <strong>${D.formatTempNl(st.tMax)}</strong> — dat is niet hoger dan 10 °C. De 1e letter is <strong>E</strong>.`);
        } else {
          setTrainerFeedback('err', `Kijk nog eens naar de hoogste top van de rode lijn: in <strong>${st.tMaxMonth}</strong> is het <strong>${D.formatTempNl(st.tMax)}</strong>. Dat is <em>hoger</em> dan 10 °C!`);
        }
      } else {
        if (st.tMax > 10) {
          trPath.push(`Vraag 1: Ja (${D.formatTempNl(st.tMax)})`);
          trStage = 'q2';
          trGuides = new Set(['10C']);
          trFeedback = null;
        } else {
          setTrainerFeedback('err', `Check de 10 °C-stippellijn! De hoogste maand (${st.tMaxMonth}) komt maar tot <strong>${D.formatTempNl(st.tMax)}</strong> — dat is <em>niet</em> hoger dan 10 °C.`);
        }
      }
    } else if (trStage === 'q2') {
      if (choice === 'nee') {
        if (st.pYear <= 500) {
          trFoundFirst = 'B';
          trPath.push(`Vraag 2: Nee (${st.pYear} mm) → B`);
          trStage = 'second';
          trGuides = new Set();
          setTrainerFeedback('ok', `Klopt! Alle 12 staafjes samen geven <strong>${st.pYear} mm</strong> — dat is minder dan 500 mm per jaar. De 1e letter is <strong>B</strong>.`);
        } else {
          setTrainerFeedback('err', `Tel de neerslag opnieuw of kijk in de balk onder de grafiek: de totale jaarneerslag is <strong>${st.pYear.toLocaleString('nl-NL')} mm</strong>. Dat is <em>meer</em> dan 500 mm!`);
        }
      } else {
        if (st.pYear > 500) {
          trPath.push(`Vraag 2: Ja (${st.pYear.toLocaleString('nl-NL')} mm)`);
          trStage = 'q3';
          trGuides = new Set(['-3C', '18C']);
          trFeedback = null;
        } else {
          setTrainerFeedback('err', `Kijk in de meetwaardenbalk: in totaal valt er <strong>${st.pYear} mm</strong> per jaar. Dat is <em>niet</em> meer dan 500 mm!`);
        }
      }
    } else if (trStage === 'q3') {
      const correct = trStation.firstLetter; // A, C, or D
      if (choice === correct) {
        trFoundFirst = correct;
        trPath.push(`Vraag 3: ${D.formatTempNl(st.tMin)} → ${correct}`);
        trStage = 'second';
        trGuides = new Set(['seasons']);
        setTrainerFeedback('ok', `Helemaal goed! De koudste maand (${st.tMinMonth}) is <strong>${D.formatTempNl(st.tMin)}</strong>. De 1e letter is dus <strong>${correct}</strong>.`);
      } else {
        setTrainerFeedback('err', `Kijk goed naar het <em>laagste</em> punt van de rode lijn: in <strong>${st.tMinMonth}</strong> is het <strong>${D.formatTempNl(st.tMin)}</strong>. Vergelijk dat getal met −3 °C en 18 °C!`);
      }
    } else if (trStage === 'second') {
      if (choice === trStation.secondLetter) {
        trFoundSecond = choice;
        trPath.push(`2e letter: ${choice}`);
        trStage = 'done';
        if (!progress.trainedIds.includes(trStation.id)) {
          progress.trainedIds.push(trStation.id);
          saveState();
          updateHeaderStats();
        }
        setTrainerFeedback('ok', `Gelukt! Deze klimaatgrafiek heeft de code <strong>${trStation.code}</strong> (${D.CLIMATES[trStation.code].name}).`);
      } else {
        // Helpful targeted feedback
        let hint = '';
        if (trFoundFirst === 'B') {
          hint = `De totale jaarneerslag is <strong>${st.pYear} mm</strong>. Tussen 0–250 mm is het <strong>W</strong> (woestijn), tussen 250–500 mm is het <strong>S</strong> (steppe).`;
        } else if (trFoundFirst === 'E') {
          if (trStation.isHighMountain) {
            hint = `Let op de hoogte-badge boven de grafiek: dit meetstation ligt op <strong>${trStation.elevation.toLocaleString('nl-NL')} m</strong> in het hooggebergte! Welke letter hoort bij <em>Hooggebergte</em>?`;
          } else if (st.tMax < 0) {
            hint = `De warmste maand is <strong>${D.formatTempNl(st.tMax)}</strong> — zelfs in de zomer komt de rode lijn niet boven 0 °C uit (<em>Frost</em>).`;
          } else {
            hint = `De warmste maand is <strong>${D.formatTempNl(st.tMax)}</strong> — dat ligt tussen 0 °C en 10 °C (<em>Toendra</em>).`;
          }
        } else {
          hint = `Let op de gekleurde seizoensbanden (${trStation.hemisphere === 'NH' ? 'Noordelijk' : 'Zuidelijk'} Halfrond)! In de <strong>zomer</strong> is de droogste maand ${st.summerMinP} mm (natste ${st.summerMaxP} mm); in de <strong>winter</strong> is de droogste maand ${st.winterMinP} mm (natste ${st.winterMaxP} mm).`;
        }
        setTrainerFeedback('err', `Nog niet helemaal. ${hint}`);
      }
    }

    renderTrainerChart();
    renderTrainerTree();
  }

  function renderTrainerTree() {
    const preview = document.getElementById('trainerCodePreview');
    preview.textContent = `${trFoundFirst || '?'} ${trFoundSecond || '?'}`;

    const pathEl = document.getElementById('trainerPath');
    pathEl.innerHTML = trPath.map((p) => `<span class="path-chip">${escapeHtml(p)}</span>`).join('');

    const fbEl = document.getElementById('trainerFeedback');
    if (!trFeedback) {
      fbEl.hidden = true;
    } else {
      fbEl.hidden = false;
      fbEl.className = 'tree-feedback ' + (trFeedback.type === 'ok' ? 'is-ok' : 'is-err');
      fbEl.innerHTML = trFeedback.html;
    }

    const stepBox = document.getElementById('trainerStepBox');
    const revealEl = document.getElementById('trainerReveal');

    if (trStage === 'q1') {
      stepBox.innerHTML = `
        <p class="tree-step-kicker">Eerste letter · Vraag 1 van 3</p>
        <p class="tree-step-q">Is de temperatuur in de warmste maand hoger dan 10 °C?</p>
        <p class="tree-step-hint">Volg het hoogste punt van de rode lijn naar de rechter-as (°C). De oranje stippellijn staat op 10 °C.</p>
        <div class="tree-btn-grid">
          <button type="button" class="tree-choice-btn" data-tr-ans="ja">
            <span><strong>Ja</strong><span class="choice-sub">De warmste maand is warmer dan 10 °C</span></span>
            <span class="choice-arrow">Vraag 2 &rarr;</span>
          </button>
          <button type="button" class="tree-choice-btn" data-tr-ans="nee">
            <span><strong>Nee</strong><span class="choice-sub">De warmste maand is 10 °C of kouder</span></span>
            <span class="choice-arrow">&rarr; E</span>
          </button>
        </div>`;
      revealEl.hidden = true;
    } else if (trStage === 'q2') {
      stepBox.innerHTML = `
        <p class="tree-step-kicker">Eerste letter · Vraag 2 van 3</p>
        <p class="tree-step-q">Is de totale neerslag per jaar meer dan 500 mm?</p>
        <p class="tree-step-hint">Tel alle 12 blauwe staafjes op (of kijk bij <em>Jaarneerslag</em> onder de grafiek).</p>
        <div class="tree-btn-grid">
          <button type="button" class="tree-choice-btn" data-tr-ans="ja">
            <span><strong>Ja</strong><span class="choice-sub">Er valt meer dan 500 mm neerslag per jaar</span></span>
            <span class="choice-arrow">Vraag 3 &rarr;</span>
          </button>
          <button type="button" class="tree-choice-btn" data-tr-ans="nee">
            <span><strong>Nee</strong><span class="choice-sub">Er valt 500 mm of minder per jaar</span></span>
            <span class="choice-arrow">&rarr; B</span>
          </button>
        </div>`;
      revealEl.hidden = true;
    } else if (trStage === 'q3') {
      stepBox.innerHTML = `
        <p class="tree-step-kicker">Eerste letter · Vraag 3 van 3</p>
        <p class="tree-step-q">Wat is de temperatuur in de koudste maand?</p>
        <p class="tree-step-hint">Zoek het laagste punt van de rode lijn en vergelijk met de hulplijnen −3 °C en 18 °C.</p>
        <div class="tree-btn-grid">
          <button type="button" class="tree-choice-btn" data-tr-ans="D">
            <span><strong>Lager dan −3 °C</strong><span class="choice-sub">Koude winter onder de blauwe stippellijn</span></span>
            <span class="choice-arrow">&rarr; D</span>
          </button>
          <button type="button" class="tree-choice-btn" data-tr-ans="C">
            <span><strong>Tussen −3 °C en 18 °C</strong><span class="choice-sub">Milde winter tussen beide lijnen</span></span>
            <span class="choice-arrow">&rarr; C</span>
          </button>
          <button type="button" class="tree-choice-btn" data-tr-ans="A">
            <span><strong>Hoger dan 18 °C</strong><span class="choice-sub">Geen winter: altijd boven de groene lijn</span></span>
            <span class="choice-arrow">&rarr; A</span>
          </button>
        </div>`;
      revealEl.hidden = true;
    } else if (trStage === 'second') {
      let opts = [];
      let title = '';
      let hint = '';
      if (trFoundFirst === 'B') {
        title = 'Tweede letter (hoofdletter) voor B-klimaat';
        hint = 'Hoeveel neerslag valt er per jaar in totaal?';
        opts = [
          { k: 'S', label: 'S — Steppe', sub: 'Er valt 250 tot 500 mm neerslag per jaar' },
          { k: 'W', label: 'W — Woestijn', sub: 'Er valt 0 tot 250 mm neerslag per jaar' }
        ];
      } else if (trFoundFirst === 'E') {
        title = 'Tweede letter (hoofdletter) voor E-klimaat';
        hint = 'Let op zowel de hoogste temperatuur als de hoogteligging van het meetstation!';
        opts = [
          { k: 'T', label: 'T — Toendra', sub: 'In de zomer komt de temperatuur tussen 0 °C en 10 °C' },
          { k: 'F', label: 'F — Frost (noordpool/zuidpool)', sub: 'Het hele jaar kouder dan 0 °C' },
          { k: 'H', label: 'H — Hooggebergte', sub: 'Hele jaar kouder dan 0 °C door hoogteligging' }
        ];
      } else {
        title = `Tweede letter (kleine letter) voor ${trFoundFirst}-klimaat`;
        hint = `Let op het halfrond (${trStation.hemisphere === 'NH' ? 'Noordelijk: zomer jun–aug' : 'Zuidelijk: zomer dec–feb'}).`;
        opts = [
          { k: 'f', label: 'f — Fehlt', sub: 'Droge periode ontbreekt (het hele jaar neerslag)' },
          { k: 's', label: 's — Sommertrocken', sub: 'Droge zomer, natte winter' },
          { k: 'w', label: 'w — Wintertrocken', sub: 'Natte zomer, droge winter' }
        ];
      }
      stepBox.innerHTML = `
        <p class="tree-step-kicker">Tweede letter bepalen</p>
        <p class="tree-step-q">${title}</p>
        <p class="tree-step-hint">${hint}</p>
        <div class="tree-btn-grid">
          ${opts.map((o) => `
            <button type="button" class="tree-choice-btn" data-tr-ans="${o.k}">
              <span><strong>${o.label}</strong><span class="choice-sub">${o.sub}</span></span>
              <span class="choice-arrow">${trFoundFirst}${o.k}</span>
            </button>`).join('')}
        </div>`;
      revealEl.hidden = true;
    } else {
      stepBox.innerHTML = `
        <p class="tree-step-kicker">Klaar!</p>
        <p class="tree-step-q">Je hebt deze stad helemaal bepaald: <strong>${trStation.code}</strong></p>
        <div class="trainer-tb-left">
          <button type="button" class="btn btn-primary" id="trNextRandomBtn">Volgende willekeurige stad &rarr;</button>
          <button type="button" class="btn btn-sm" id="trRedoBtn">Nog een keer</button>
        </div>`;
      document.getElementById('trNextRandomBtn').addEventListener('click', pickRandomTrainerStation);
      document.getElementById('trRedoBtn').addEventListener('click', () => resetTrainerForStation(trStation));

      const cObj = D.CLIMATES[trStation.code];
      revealEl.hidden = false;
      revealEl.innerHTML = `
        <div class="reveal-head">
          <span class="reveal-code-box" style="background:${cObj.color}">${trStation.code}</span>
          <div>
            <h4>${trStation.name}, ${trStation.country}</h4>
            <p>${cObj.name} · ${D.formatCoordNl(trStation.lat, trStation.lon)}</p>
          </div>
        </div>
        <p class="reveal-why">${trStation.why}</p>
        <div id="trainerRevealMap"></div>`;
      renderWorldMap(document.getElementById('trainerRevealMap'), {
        layer: 'climate',
        stations: [trStation],
        activeId: trStation.id
      });
    }

    stepBox.querySelectorAll('[data-tr-ans]').forEach((b) => {
      b.addEventListener('click', () => handleTrainerAnswer(b.dataset.trAns));
    });
  }

  function pickRandomTrainerStation() {
    const pool = D.STATIONS.filter((s) => s.id !== trStation.id);
    const untrained = pool.filter((s) => !progress.trainedIds.includes(s.id));
    const list = untrained.length > 0 ? untrained : pool;
    const next = list[Math.floor(Math.random() * list.length)];
    resetTrainerForStation(next);
  }

  trSelect.addEventListener('change', () => resetTrainerForStation(D.getStationById(trSelect.value)));
  document.getElementById('trainerRandomBtn').addEventListener('click', pickRandomTrainerStation);
  document.getElementById('trainerResetCityBtn').addEventListener('click', () => resetTrainerForStation(trStation));
  document.getElementById('trainerHideCity').addEventListener('change', (e) => {
    trHideCity = e.target.checked;
    renderTrainerChart();
  });
  document.querySelectorAll('[data-tr-guide]').forEach((b) => {
    b.addEventListener('click', () => {
      const g = b.dataset.trGuide;
      if (trGuides.has(g)) trGuides.delete(g);
      else trGuides.add(g);
      renderTrainerChart();
    });
  });

  // =========================================================================
  // TAB 3: KLIMAAT-QUIZ
  // =========================================================================
  const QUIZ_MODES = [
    {
      id: 'all10',
      tag: 'Aanrader',
      tagAmber: false,
      title: 'Alle klimaten (2 letters)',
      desc: 'Een eerlijke mix van 10 steden uit alle hoofdgroepen (A, B, C, D en E) — verspreid over de hele wereld.',
      count: 10,
      firstOnly: false,
      defaultStats: true,
      buildPool: () => {
        // Guarantee balanced mix across A..E
        const byF = { A: [], B: [], C: [], D: [], E: [] };
        D.STATIONS.forEach((s) => byF[s.firstLetter].push(s));
        const picked = [];
        ['A', 'B', 'C', 'D', 'E'].forEach((k) => {
          const shuf = shuffle(byF[k]);
          picked.push(shuf[0], shuf[1]);
        });
        return shuffle(picked);
      }
    },
    {
      id: 'intro8',
      tag: 'Instap',
      tagAmber: false,
      title: 'Alleen 1e letter (A–E)',
      desc: 'Eerst de basis onder de knie krijgen? Oefen 8 grafieken en kies alleen de hoofdletter (A, B, C, D of E).',
      count: 8,
      firstOnly: true,
      defaultStats: true,
      buildPool: () => shuffle(D.STATIONS.filter((s) => s.quizTags.includes('intro'))).slice(0, 8)
    },
    {
      id: 'vs5',
      tag: 'Klas 3 · H1',
      tagAmber: true,
      title: 'VS & Noord-Amerika',
      desc: 'Oefen klimaatgrafieken van New York, Denver, Phoenix, Utqiaġvik (Alaska) en buurstad Montréal.',
      count: 5,
      firstOnly: false,
      defaultStats: true,
      buildPool: () => shuffle(D.STATIONS.filter((s) => s.region === 'VS'))
    },
    {
      id: 'tricky8',
      tag: 'Uitdaging',
      tagAmber: true,
      title: 'Zuidelijk Halfrond & Instinkers',
      desc: 'O.a. Perth, Darwin, Sydney, Johannesburg, Aiguille du Midi, Aconcagua, Mirny en Utqiaġvik! Kengetallen staan standaard uit.',
      count: 8,
      firstOnly: false,
      defaultStats: false,
      buildPool: () => shuffle(D.STATIONS.filter((s) => s.quizTags.includes('tricky'))).slice(0, 8)
    }
  ];

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  let quizState = null;

  function renderQuizModes() {
    const startEl = document.getElementById('quizStartView');
    startEl.innerHTML = QUIZ_MODES.map((m) => {
      const prev = progress.bestQuiz[m.id];
      const prevTxt = prev ? `Beste: ${prev.score}/${prev.total}` : 'Nog niet gedaan';
      return `
        <div class="quiz-mode-card">
          <div>
            <span class="quiz-mode-tag${m.tagAmber ? ' is-amber' : ''}">${m.tag}</span>
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
          </div>
          <div class="quiz-mode-foot">
            <span class="mini-label">${prevTxt}</span>
            <button type="button" class="btn btn-primary btn-sm" data-start-quiz="${m.id}">Start (${m.count}) &rarr;</button>
          </div>
        </div>`;
    }).join('');
    startEl.querySelectorAll('[data-start-quiz]').forEach((b) => {
      b.addEventListener('click', () => startQuiz(b.dataset.startQuiz));
    });
  }

  function startQuiz(modeId, customPool) {
    const mode = QUIZ_MODES.find((m) => m.id === modeId) || QUIZ_MODES[0];
    const pool = customPool && customPool.length ? customPool : mode.buildPool();
    quizState = {
      mode,
      pool,
      index: 0,
      selFirst: null,
      selSecond: null,
      answered: false,
      score: 0,
      missed: [],
      groupStats: { A: [0, 0], B: [0, 0], C: [0, 0], D: [0, 0], E: [0, 0] },
      showStats: mode.defaultStats,
      mapLayer: 'climate'
    };
    document.getElementById('quizStartView').hidden = true;
    document.getElementById('quizSummaryView').hidden = true;
    document.getElementById('quizPlayView').hidden = false;
    document.getElementById('quizShowStatsToggle').checked = quizState.showStats;
    document.getElementById('quizCheatBox').hidden = true;
    document.getElementById('quizToggleCheatBtn').setAttribute('aria-expanded', 'false');
    renderQuizQuestion();
  }

  function renderQuizCheat() {
    document.getElementById('quizCheatBox').innerHTML = `
      <strong>Snel spiek-stappenplan:</strong>
      <ul>
        <li>Warmste maand ≤ 10 °C → <strong>E</strong> (<strong>T</strong> zomer 0–10 °C, <strong>F</strong> altijd &lt; 0 °C, <strong>H</strong> hooggebergte).</li>
        <li>Jaarneerslag ≤ 500 mm → <strong>B</strong> (<strong>W</strong> 0–250 mm, <strong>S</strong> 250–500 mm).</li>
        <li>Koudste maand: &lt; −3 °C → <strong>D</strong> | −3 tot 18 °C → <strong>C</strong> | &gt; 18 °C → <strong>A</strong>.</li>
        <li>Voor A/C/D: <strong>f</strong> hele jaar nat | <strong>s</strong> droge zomer | <strong>w</strong> droge winter.</li>
      </ul>`;
  }

  function getSecondOpts(first) {
    if (first === 'B') return [
      { k: 'S', sub: 'Steppe\n250–500 mm' },
      { k: 'W', sub: 'Woestijn\n0–250 mm' }
    ];
    if (first === 'E') return [
      { k: 'T', sub: 'Toendra\n0–10 °C' },
      { k: 'F', sub: 'Vorst\n< 0 °C' },
      { k: 'H', sub: 'Hoog-\ngebergte' }
    ];
    return [
      { k: 'f', sub: 'Altijd nat\n(Fehlt)' },
      { k: 's', sub: 'Droge\nzomer' },
      { k: 'w', sub: 'Droge\nwinter' }
    ];
  }

  function renderQuizQuestion() {
    const q = quizState;
    const station = q.pool[q.index];

    document.getElementById('quizModeTitle').textContent = q.mode.title;
    document.getElementById('quizCounter').textContent = `Vraag ${q.index + 1} van ${q.pool.length}`;
    document.getElementById('quizProgressFill').style.width = `${((q.index + (q.answered ? 1 : 0)) / q.pool.length) * 100}%`;
    document.getElementById('quizLiveScore').textContent = `Score: ${q.score}`;

    Chart.render(document.getElementById('quizChart'), station, {
      hideTitle: !q.answered,
      showHemisphereBadge: true,
      showElevationBadge: station.isHighMountain || q.answered,
      guides: q.answered ? ['10C', 'seasons'] : []
    });
    renderStatsStrip(document.getElementById('quizStatsStrip'), station, q.showStats || q.answered);

    // First letter buttons
    const firstLabel = document.getElementById('quizFirstLabel');
    firstLabel.textContent = q.mode.firstOnly
      ? 'Kies de juiste eerste letter (hoofdklimaat A–E)'
      : 'Stap 1 · Kies de eerste letter (hoofdletter)';

    const firstWrap = document.getElementById('quizFirstBtns');
    firstWrap.innerHTML = ['A', 'B', 'C', 'D', 'E'].map((k) => {
      const f = D.FIRST_LETTERS[k];
      let cls = 'letter-btn';
      if (q.answered) {
        if (k === station.firstLetter) cls += ' is-correct';
        else if (k === q.selFirst && k !== station.firstLetter) cls += ' is-wrong';
      } else if (k === q.selFirst) {
        cls += ' is-selected';
      }
      return `<button type="button" class="${cls}" data-qf="${k}" ${q.answered ? 'disabled' : ''}>
        <strong>${k}</strong><span>${f.shortName.replace(' / Hooggebergte', '')}</span>
      </button>`;
    }).join('');

    firstWrap.querySelectorAll('[data-qf]').forEach((b) => {
      b.addEventListener('click', () => {
        q.selFirst = b.dataset.qf;
        q.selSecond = null;
        renderQuizQuestion();
      });
    });

    // Second letter buttons
    const secondBlock = document.getElementById('quizSecondBlock');
    const secondWrap = document.getElementById('quizSecondBtns');
    if (q.mode.firstOnly || !q.selFirst) {
      secondBlock.hidden = true;
    } else {
      secondBlock.hidden = false;
      const opts = getSecondOpts(q.selFirst);
      secondWrap.innerHTML = opts.map((o) => {
        let cls = 'letter-btn';
        if (q.answered) {
          if (q.selFirst === station.firstLetter && o.k === station.secondLetter) cls += ' is-correct';
          else if (o.k === q.selSecond && (q.selFirst !== station.firstLetter || o.k !== station.secondLetter)) cls += ' is-wrong';
        } else if (o.k === q.selSecond) {
          cls += ' is-selected';
        }
        return `<button type="button" class="${cls}" data-qs="${o.k}" ${q.answered ? 'disabled' : ''}>
          <strong>${o.k}</strong><span>${o.sub.replace('\n', '<br />')}</span>
        </button>`;
      }).join('');
      secondWrap.querySelectorAll('[data-qs]').forEach((b) => {
        b.addEventListener('click', () => {
          q.selSecond = b.dataset.qs;
          renderQuizQuestion();
        });
      });
    }

    const submitBtn = document.getElementById('quizSubmitBtn');
    const ready = q.mode.firstOnly ? !!q.selFirst : (!!q.selFirst && !!q.selSecond);
    submitBtn.hidden = q.answered;
    submitBtn.disabled = !ready;

    const preview = document.getElementById('quizSelectedPreview');
    if (q.answered) {
      preview.textContent = `Juiste antwoord: ${q.mode.firstOnly ? station.firstLetter : station.code}`;
    } else if (q.selFirst) {
      preview.textContent = `Jouw keuze: ${q.selFirst}${q.mode.firstOnly ? '' : (q.selSecond || '?')}`;
    } else {
      preview.textContent = 'Nog niet gekozen';
    }

    const fbEl = document.getElementById('quizFeedback');
    const revWrap = document.getElementById('quizRevealMapWrap');

    if (!q.answered) {
      fbEl.hidden = true;
      revWrap.hidden = true;
    } else {
      const okFirst = q.selFirst === station.firstLetter;
      const okSecond = q.mode.firstOnly ? true : (q.selSecond === station.secondLetter);
      const trace = explainStepTrace(station);

      fbEl.hidden = false;
      if (okFirst && okSecond) {
        fbEl.className = 'quiz-feedback is-ok';
        fbEl.innerHTML = `<strong>Helemaal goed! (${q.mode.firstOnly ? station.firstLetter : station.code})</strong><br />${trace.join('<br />')}`;
      } else if (okFirst && !okSecond) {
        fbEl.className = 'quiz-feedback is-partial';
        fbEl.innerHTML = `<strong>Bijna goed!</strong> Je 1e letter (<strong>${q.selFirst}</strong>) klopt, maar de 2e letter is <strong>${station.secondLetter}</strong> (niet ${q.selSecond}).<br />${trace[trace.length - 1]}`;
      } else {
        fbEl.className = 'quiz-feedback is-err';
        fbEl.innerHTML = `<strong>Helaas!</strong> Het juiste klimaat is <strong>${q.mode.firstOnly ? station.firstLetter : station.code}</strong> (${D.CLIMATES[station.code].name}).<br />${trace.join('<br />')}`;
      }

      revWrap.hidden = false;
      document.getElementById('quizRevealLocation').textContent = `${station.name}, ${station.country} · ${station.code} (${D.CLIMATES[station.code].name})`;
      document.getElementById('quizRevealWhy').textContent = station.why;
      document.querySelectorAll('[data-qmap-layer]').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.qmapLayer === q.mapLayer);
      });
      renderWorldMap(document.getElementById('quizRevealMap'), {
        layer: q.mapLayer,
        stations: [station],
        activeId: station.id
      });
      document.getElementById('quizNextBtn').textContent = q.index + 1 >= q.pool.length ? 'Bekijk eindscore →' : 'Volgende vraag →';
    }
  }

  document.getElementById('quizShowStatsToggle').addEventListener('change', (e) => {
    if (!quizState) return;
    quizState.showStats = e.target.checked;
    renderStatsStrip(document.getElementById('quizStatsStrip'), quizState.pool[quizState.index], quizState.showStats || quizState.answered);
  });

  document.getElementById('quizToggleCheatBtn').addEventListener('click', (e) => {
    const box = document.getElementById('quizCheatBox');
    const open = box.hidden;
    box.hidden = !open;
    e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.getElementById('quizSubmitBtn').addEventListener('click', () => {
    const q = quizState;
    if (!q || q.answered) return;
    const station = q.pool[q.index];
    q.answered = true;

    const isRight = q.mode.firstOnly
      ? q.selFirst === station.firstLetter
      : (q.selFirst === station.firstLetter && q.selSecond === station.secondLetter);

    q.groupStats[station.firstLetter][1]++;
    if (isRight) {
      q.score++;
      q.groupStats[station.firstLetter][0]++;
    } else {
      q.missed.push(station);
    }
    renderQuizQuestion();
  });

  document.querySelectorAll('[data-qmap-layer]').forEach((b) => {
    b.addEventListener('click', () => {
      if (!quizState) return;
      quizState.mapLayer = b.dataset.qmapLayer;
      document.querySelectorAll('[data-qmap-layer]').forEach((x) => x.classList.toggle('is-active', x.dataset.qmapLayer === quizState.mapLayer));
      const station = quizState.pool[quizState.index];
      renderWorldMap(document.getElementById('quizRevealMap'), {
        layer: quizState.mapLayer,
        stations: [station],
        activeId: station.id
      });
    });
  });

  document.getElementById('quizNextBtn').addEventListener('click', () => {
    const q = quizState;
    if (!q) return;
    if (q.index + 1 >= q.pool.length) {
      showQuizSummary();
    } else {
      q.index++;
      q.selFirst = null;
      q.selSecond = null;
      q.answered = false;
      renderQuizQuestion();
    }
  });

  document.getElementById('quizExitBtn').addEventListener('click', () => {
    document.getElementById('quizPlayView').hidden = true;
    document.getElementById('quizSummaryView').hidden = true;
    document.getElementById('quizStartView').hidden = false;
    renderQuizModes();
  });

  function showQuizSummary() {
    const q = quizState;
    const prev = progress.bestQuiz[q.mode.id];
    if (!prev || q.score >= prev.score) {
      progress.bestQuiz[q.mode.id] = { score: q.score, total: q.pool.length };
      saveState();
      updateHeaderStats();
    }

    const pct = Math.round((q.score / q.pool.length) * 100);
    let msg = 'Lekker bezig! Oefen de gemiste grafieken nog een keertje met het stappenplan erbij.';
    if (pct >= 90) msg = 'Uitstekend! Jij beheerst het klimaatsysteem van Köppen als een echte geograaf.';
    else if (pct >= 70) msg = 'Goed gedaan! Nog een paar keer oefenen op de lastigste gevallen en je zit helemaal goed.';

    document.getElementById('quizPlayView').hidden = true;
    const sumEl = document.getElementById('quizSummaryView');
    sumEl.hidden = false;
    sumEl.innerHTML = `
      <p class="section-kicker">${q.mode.title}</p>
      <h3 class="section-title">Eindscore</h3>
      <div class="summary-score-big">${q.score} / ${q.pool.length}</div>
      <p style="color:var(--muted); margin:0 0 8px;">${pct}% goed · ${msg}</p>

      <div class="summary-groups">
        ${['A', 'B', 'C', 'D', 'E'].map((k) => {
          const [ok, tot] = q.groupStats[k];
          return `<div class="summary-group-box">
            <strong style="color:${D.FIRST_LETTERS[k].color}">${k}</strong>
            <span>${tot ? `${ok} / ${tot}` : '—'}</span>
          </div>`;
        }).join('')}
      </div>

      <div class="summary-actions">
        ${q.missed.length ? `<button type="button" class="btn btn-primary" id="quizRetryMissedBtn">Oefen gemiste (${q.missed.length}) opnieuw</button>` : ''}
        <button type="button" class="btn" id="quizRestartBtn">Speel deze quiz opnieuw</button>
        <button type="button" class="btn" id="quizBackModesBtn">Kies andere quiz</button>
      </div>
    `;

    const retryBtn = document.getElementById('quizRetryMissedBtn');
    if (retryBtn) retryBtn.addEventListener('click', () => startQuiz(q.mode.id, shuffle(q.missed)));
    document.getElementById('quizRestartBtn').addEventListener('click', () => startQuiz(q.mode.id));
    document.getElementById('quizBackModesBtn').addEventListener('click', () => {
      sumEl.hidden = true;
      document.getElementById('quizStartView').hidden = false;
      renderQuizModes();
    });
  }

  // =========================================================================
  // TAB 4: WERELDKAART & SPIEKKAART
  // =========================================================================
  let worldFilter = 'ALL';
  let worldLayer = 'climate';
  let worldActiveId = 'de-bilt';

  function renderWorldTab() {
    const filterEl = document.getElementById('worldFilterBtns');
    const filters = [
      { id: 'ALL', label: `Alle (${D.STATIONS.length})` },
      { id: 'A', label: 'A · Tropisch' },
      { id: 'B', label: 'B · Droog' },
      { id: 'C', label: 'C · Gematigd' },
      { id: 'D', label: 'D · Land' },
      { id: 'E', label: 'E · Pool/Berg' }
    ];
    filterEl.innerHTML = filters.map((f) =>
      `<button type="button" class="pill-sm${worldFilter === f.id ? ' is-active' : ''}" data-wf="${f.id}">${f.label}</button>`
    ).join('');
    filterEl.querySelectorAll('[data-wf]').forEach((b) => {
      b.addEventListener('click', () => {
        worldFilter = b.dataset.wf;
        const vis = getFilteredWorldStations();
        if (!vis.some((s) => s.id === worldActiveId) && vis.length) {
          worldActiveId = vis[0].id;
        }
        renderWorldTab();
      });
    });

    document.querySelectorAll('[data-wmap-layer]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.wmapLayer === worldLayer);
    });

    const visibleStations = getFilteredWorldStations();
    renderWorldMap(document.getElementById('worldMapStage'), {
      layer: worldLayer,
      stations: visibleStations,
      activeId: worldActiveId,
      onSelect: (sid) => {
        worldActiveId = sid;
        renderWorldTab();
      }
    });

    const station = D.getStationById(worldActiveId);
    const cObj = D.CLIMATES[station.code];
    Chart.render(document.getElementById('worldStationChart'), station, {
      compact: true,
      showHemisphereBadge: true,
      showElevationBadge: station.isHighMountain,
      guides: defaultGuidesForCode(station.code) ? Array.from(defaultGuidesForCode(station.code)) : []
    });

    const trace = explainStepTrace(station);
    document.getElementById('worldStationDetail').innerHTML = `
      <h4>
        <span>${station.name}, ${station.country}</span>
        <span class="wsd-code" style="background:${cObj.color}">${station.code}</span>
      </h4>
      <p class="wsd-meta">${cObj.name} · ${D.formatCoordNl(station.lat, station.lon)} · ${station.elevation.toLocaleString('nl-NL')} m</p>
      <p style="margin:0 0 6px;">${station.why}</p>
      <ul class="wsd-steps">${trace.map((t) => `<li>${t}</li>`).join('')}</ul>
    `;
  }

  function getFilteredWorldStations() {
    return worldFilter === 'ALL'
      ? D.STATIONS
      : D.STATIONS.filter((s) => s.firstLetter === worldFilter);
  }

  document.querySelectorAll('[data-wmap-layer]').forEach((b) => {
    b.addEventListener('click', () => {
      worldLayer = b.dataset.wmapLayer;
      renderWorldTab();
    });
  });

  document.getElementById('printCheatBtn').addEventListener('click', () => window.print());

  // ---------------- Boot ----------------
  updateHeaderStats();
  renderDeBilt();
  initDeBiltCheck();
  renderExplorer();
  renderCompareInsight();
  resetTrainerForStation(D.getStationById('rome'));
  renderQuizModes();
  renderQuizCheat();
  renderWorldTab();
})();
