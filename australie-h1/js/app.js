/**
 * ============================================================================
 * INTERACTIEVE OEFEN- & QUIZMODULE — 1 havo/vwo · H1 Australië
 * ============================================================================
 * Ronde 1: Coördinaten-jacht (wereldsteden & Coördinaten oefenen)
 * Ronde 2: Schaal & interactieve liniaal, kaartonderdelen & schaalniveaus
 * Ronde 3: Landschap sorteren (natuur vs. ingericht) & bevolking in Australië
 */
(function () {
  'use strict';

  const DATA = window.AUSTRALIE_H1_DATA;
  if (!DATA) return;

  // --------------------------------------------------------------------------
  // Hulpfuncties: wiskunde, coördinaten, projecties & deterministisch shufflen
  // --------------------------------------------------------------------------
  const WORLD = {
    W: 1800,
    H: 800,
    latMax: 90,
    latMin: -70,
    pxPerDeg: 5,
    padL: 64,
    padR: 64,
    padT: 36,
    padB: 36
  };

  // Regio-zoomvensters op de wereldkaart (strakke landschapsverhoudingen voor Chromebook & tablet)
  const WORLD_ZOOMS = {
    world:    { label: 'Wereld',    lonMin: -180, lonMax: 180, latMax: 90,  latMin: -70, gridStep: 20, lonStep: 30 },
    europe:   { label: 'Europa',    lonMin: -20,  lonMax: 60,  latMax: 72,  latMin: 32,  gridStep: 5,  lonStep: 10 },
    namerica: { label: 'N-Amerika', lonMin: -145, lonMax: -25, latMax: 84,  latMin: 14,  gridStep: 10, lonStep: 15 },
    samerica: { label: 'Z-Amerika', lonMin: -125, lonMax: -15, latMax: 12,  latMin: -54, gridStep: 10, lonStep: 15 },
    africa:   { label: 'Afrika',    lonMin: -38,  lonMax: 82,  latMax: 40,  latMin: -40, gridStep: 10, lonStep: 15 },
    asia:     { label: 'Azië',      lonMin: 50,   lonMax: 165, latMax: 62,  latMin: 0,   gridStep: 10, lonStep: 15 },
    oceania:  { label: 'Australië', lonMin: 95,   lonMax: 180, latMax: 0,   latMin: -50, gridStep: 10, lonStep: 10 }
  };

  function worldLonToX(lon) {
    return (lon + 180) * WORLD.pxPerDeg;
  }

  function worldLatToY(lat) {
    return (WORLD.latMax - lat) * WORLD.pxPerDeg;
  }

  function worldXToLon(x) {
    return x / WORLD.pxPerDeg - 180;
  }

  function worldYToLat(y) {
    return WORLD.latMax - y / WORLD.pxPerDeg;
  }

  function ausLonToX(lon) {
    const m = DATA.AUS_MAP;
    return ((lon - m.lonMin) / (m.lonMax - m.lonMin)) * m.width;
  }

  function ausLatToY(lat) {
    const m = DATA.AUS_MAP;
    return ((m.latMax - lat) / (m.latMax - m.latMin)) * m.height;
  }

  function ausXToLon(x) {
    const m = DATA.AUS_MAP;
    return m.lonMin + (x / m.width) * (m.lonMax - m.lonMin);
  }

  function ausYToLat(y) {
    const m = DATA.AUS_MAP;
    return m.latMax - (y / m.height) * (m.latMax - m.latMin);
  }

  function haversineKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatCoord(lat, lon) {
    const latDeg = Math.round(Math.abs(lat));
    const lonDeg = Math.round(Math.abs(lon));
    const latH = lat >= 0 ? 'N.B.' : 'Z.B.';
    const lonH = lon >= 0 ? 'O.L.' : 'W.L.';
    return `${latDeg}° ${latH} ${lonDeg}° ${lonH}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ');
  }

  function seededShuffle(seedStr, list) {
    const arr = list.slice();
    let h = 2166136261;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    for (let i = arr.length - 1; i > 0; i--) {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      const j = Math.abs(h) % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function formatDutchNumber(n, decimals) {
    if (decimals === 1) {
      return n.toFixed(1).replace('.', ',');
    }
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  // --------------------------------------------------------------------------
  // Applicatiestatus
  // --------------------------------------------------------------------------
  const ALL_TASK_IDS = {
    round1: DATA.ROUND1_TASKS.map((t) => t.id),
    round2: [
      ...DATA.ROUND2_RULER.map((t) => t.id),
      ...DATA.ROUND2_PARTS.map((t) => t.id),
      ...DATA.ROUND2_SCALE_LEVELS.map((t) => t.id),
      DATA.ROUND2_ZOOM_Q.id
    ],
    round3: [
      ...DATA.ROUND3_LANDSCAPE_ITEMS.map((t) => t.id),
      ...DATA.ROUND3_POPULATION_QS.map((t) => t.id)
    ]
  };

  const state = {
    view: 'home', // 'home' | 'round1' | 'round2' | 'round3' | 'summary'
    results: {},  // taskId -> { points, maxPoints, correct, partial, concept, label, feedbackHtml, userChoice... }

    // Ronde 1 status
    r1Preset: 'all', // 'all' | 'toets' | 'steden'
    r1Index: 0,
    r1Zoom: 'world',
    r1Hints: {},     // taskId -> hint level (0, 1, 2)
    r1Drafts: {},    // taskId -> tijdelijke invoer (latDeg, latH, lonDeg, lonH, text)

    // Ronde 2 status
    r2Sub: 'ruler',  // 'ruler' | 'parts' | 'levels'
    r2RulerIndex: 0,
    r2PartIndex: 0,
    r2Hints: {},
    r2RulerPts: {},  // taskId -> { ax, ay, bx, by }
    r2RulerDraft: {},
    r2PartWrongClick: null,

    // Ronde 3 status
    r3Sub: 'sort',   // 'sort' | 'population'
    r3SortHint: false,
    r3LastSortFeedback: null,
    r3PopHints: {},
    r3ActiveRegion: 'oostkust',

    // Optioneel: echte landsgrenzen SVG paths als leerling online is
    worldBordersPaths: null
  };

  // Initialiseer standaard liniaalposities (niet al op het antwoord, maar zichtbaar midden op Australië)
  function getRulerPoints(task) {
    if (!state.r2RulerPts[task.id]) {
      state.r2RulerPts[task.id] = {
        ax: 430,
        ay: 430,
        bx: 730,
        by: 560
      };
    }
    return state.r2RulerPts[task.id];
  }

  function getRound1List() {
    return DATA.ROUND1_TASKS.filter((t) => t.sets.includes(state.r1Preset));
  }

  // --------------------------------------------------------------------------
  // DOM-referenties
  // --------------------------------------------------------------------------
  const appRoot = document.getElementById('appRoot');
  const headerScoreEl = document.getElementById('headerScore');
  const headerCorrectEl = document.getElementById('headerCorrect');
  const badgeR1 = document.getElementById('badgeR1');
  const badgeR2 = document.getElementById('badgeR2');
  const badgeR3 = document.getElementById('badgeR3');
  const globalProgressFill = document.getElementById('globalProgressFill');
  const globalProgressLabel = document.getElementById('globalProgressLabel');
  const roundTabsEl = document.getElementById('roundTabs');

  // --------------------------------------------------------------------------
  // Optioneel: laad subtiele landsgrenzen als leerling online is (graceful offline fallback)
  // --------------------------------------------------------------------------
  function tryLoadCountryBorders() {
    if (window.location.protocol === 'file:') return;
    fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((topo) => {
        if (!topo || !topo.objects || !topo.objects.countries || !topo.arcs) return;
        const scale = topo.transform ? topo.transform.scale : [1, 1];
        const trans = topo.transform ? topo.transform.translate : [0, 0];
        const paths = [];
        // Decodeer elke arc in equirectangular SVG-coördinaten
        for (let i = 0; i < topo.arcs.length; i++) {
          const arc = topo.arcs[i];
          let x = 0;
          let y = 0;
          let prevLon = null;
          let seg = [];
          for (let j = 0; j < arc.length; j++) {
            x += arc[j][0];
            y += arc[j][1];
            const lon = x * scale[0] + trans[0];
            const lat = y * scale[1] + trans[1];
            if (lat < WORLD.latMin - 2) {
              prevLon = null;
              continue;
            }
            const sx = worldLonToX(lon).toFixed(1);
            const sy = worldLatToY(lat).toFixed(1);
            if (prevLon !== null && Math.abs(lon - prevLon) > 170) {
              if (seg.length > 1) paths.push(seg.join(''));
              seg = [`M${sx},${sy}`];
            } else {
              seg.push((seg.length === 0 ? 'M' : 'L') + `${sx},${sy}`);
            }
            prevLon = lon;
          }
          if (seg.length > 1) paths.push(seg.join(''));
        }
        state.worldBordersPaths = paths.join(' ');
        if (state.view === 'round1') render();
      })
      .catch(() => {
        // Offline of geblokkeerd: de lokale atlas-PNG werkt al volledig zelfstandig
      });
  }

  // --------------------------------------------------------------------------
  // Statistieken & Header bijwerken
  // --------------------------------------------------------------------------
  function computeStats() {
    const entries = Object.values(state.results);
    const totalScore = entries.reduce((sum, r) => sum + (r.points || 0), 0);
    const totalAnswered = entries.length;
    const totalCorrect = entries.filter((r) => r.correct).length;

    const r1Done = ALL_TASK_IDS.round1.filter((id) => state.results[id]).length;
    const r2Done = ALL_TASK_IDS.round2.filter((id) => state.results[id]).length;
    const r3Done = ALL_TASK_IDS.round3.filter((id) => state.results[id]).length;
    const totalTasks = ALL_TASK_IDS.round1.length + ALL_TASK_IDS.round2.length + ALL_TASK_IDS.round3.length;
    const pct = Math.round((totalAnswered / totalTasks) * 100);

    return {
      totalScore,
      totalAnswered,
      totalCorrect,
      totalTasks,
      pct,
      r1Done,
      r1Total: ALL_TASK_IDS.round1.length,
      r2Done,
      r2Total: ALL_TASK_IDS.round2.length,
      r3Done,
      r3Total: ALL_TASK_IDS.round3.length
    };
  }

  function updateChrome() {
    const s = computeStats();
    headerScoreEl.textContent = `${s.totalScore} pt`;
    headerCorrectEl.textContent = `${s.totalCorrect} / ${s.totalAnswered}`;

    badgeR1.textContent = s.r1Done === s.r1Total ? '✓' : `${s.r1Done}/${s.r1Total}`;
    badgeR2.textContent = s.r2Done === s.r2Total ? '✓' : `${s.r2Done}/${s.r2Total}`;
    badgeR3.textContent = s.r3Done === s.r3Total ? '✓' : `${s.r3Done}/${s.r3Total}`;

    globalProgressFill.style.width = `${s.pct}%`;
    globalProgressLabel.textContent = `${s.pct}% klaar`;

    const tabs = roundTabsEl.querySelectorAll('.round-tab');
    tabs.forEach((btn) => {
      const v = btn.getAttribute('data-view');
      const active = v === state.view;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (v === 'round1') btn.classList.toggle('done-tab', s.r1Done === s.r1Total);
      if (v === 'round2') btn.classList.toggle('done-tab', s.r2Done === s.r2Total);
      if (v === 'round3') btn.classList.toggle('done-tab', s.r3Done === s.r3Total);
    });
  }

  function navigateTo(view) {
    state.view = view;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  roundTabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.round-tab');
    if (!btn) return;
    navigateTo(btn.getAttribute('data-view'));
  });

  // --------------------------------------------------------------------------
  // Hoofdrender
  // --------------------------------------------------------------------------
  function render() {
    updateChrome();
    if (state.view === 'home') renderHome();
    else if (state.view === 'round1') renderRound1();
    else if (state.view === 'round2') renderRound2();
    else if (state.view === 'round3') renderRound3();
    else if (state.view === 'summary') renderSummary();
  }

  // ==========================================================================
  // VIEW 0: STARTSCHERM (Overzicht & los te kiezen rondes)
  // ==========================================================================
  function renderHome() {
    const s = computeStats();
    appRoot.innerHTML = `
      <section class="hero-card">
        <div class="hero-copy">
          <span class="kicker">1 havo/vwo · Hoofdstuk 1</span>
          <h2 class="hero-title">Ontdek Australië &amp; word meester in kaartvaardigheden</h2>
          <p class="hero-desc">
            Oefen in drie afwisselende spelrondes met echte coördinaten op de wereldkaart, een interactieve liniaal op Australië, kaartonderdelen, schaalniveaus, landschappen en bevolking. Je kunt alle rondes achter elkaar spelen of direct kiezen waar je mee wilt oefenen.
          </p>
          <div class="hero-cta-row">
            <button type="button" class="btn btn-primary" data-go="round1">
              Start Ronde 1: Coördinaten-jacht &rarr;
            </button>
            <button type="button" class="btn btn-soft" data-go="summary">
              Bekijk voortgang &amp; samenvatting
            </button>
          </div>
        </div>
        <div class="hero-visual">
          <img src="assets/australie-atlas.png" alt="Kaart van Australië" />
          <span>36° Z.B. 149° O.L. · Canberra</span>
        </div>
      </section>

      <section class="rounds-grid" aria-label="Kies een oefenronde">
        <article class="round-overview-card">
          <div>
            <div class="round-card-top">
              <span class="round-num">Ronde 1</span>
              <span class="round-status-chip ${s.r1Done === s.r1Total ? 'done' : ''}">
                ${s.r1Done}/${s.r1Total} gemaakt
              </span>
            </div>
            <h3 class="round-card-title">Coördinaten-jacht</h3>
            <p class="round-card-text">
              Oefen met wereldsteden en coördinatenvragen: klik op de juiste plek op de wereldkaart, lees coördinaten af van vlaggen en herken de nulmeridiaan &amp; parallellen.
            </p>
            <div class="round-tags">
              <span class="mini-tag">Klik op de kaart</span>
              <span class="mini-tag">Lees coördinaten af</span>
              <span class="mini-tag">19 wereldsteden</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary" data-go="round1">
            ${s.r1Done > 0 ? 'Verder met Ronde 1' : 'Start Ronde 1'}
          </button>
        </article>

        <article class="round-overview-card">
          <div>
            <div class="round-card-top">
              <span class="round-num">Ronde 2</span>
              <span class="round-status-chip ${s.r2Done === s.r2Total ? 'done' : ''}">
                ${s.r2Done}/${s.r2Total} gemaakt
              </span>
            </div>
            <h3 class="round-card-title">Schaal, Kaartlezen &amp; Schaalniveaus</h3>
            <p class="round-card-text">
              Meet echte afstanden in Australië met een sleepbare liniaal en schaalstok, klik de vier kaartonderdelen aan en koppel voorbeelden aan lokaal t/m mondiaal.
            </p>
            <div class="round-tags">
              <span class="mini-tag">Interactieve liniaal</span>
              <span class="mini-tag">Kaartonderdelen</span>
              <span class="mini-tag">Schaalniveaus</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary" data-go="round2">
            ${s.r2Done > 0 ? 'Verder met Ronde 2' : 'Start Ronde 2'}
          </button>
        </article>

        <article class="round-overview-card">
          <div>
            <div class="round-card-top">
              <span class="round-num">Ronde 3</span>
              <span class="round-status-chip ${s.r3Done === s.r3Total ? 'done' : ''}">
                ${s.r3Done}/${s.r3Total} gemaakt
              </span>
            </div>
            <h3 class="round-card-title">Landschap &amp; Bevolking in Australië</h3>
            <p class="round-card-text">
              Sleep 6 Australische plekken naar natuurlandschap of ingericht landschap, en pas het verschil tussen bevolkingsdichtheid en bevolkingsspreiding toe.
            </p>
            <div class="round-tags">
              <span class="mini-tag">Sleep- &amp; sorteerbord</span>
              <span class="mini-tag">Bevolkingskaart</span>
              <span class="mini-tag">Toepassingsvragen</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary" data-go="round3">
            ${s.r3Done > 0 ? 'Verder met Ronde 3' : 'Start Ronde 3'}
          </button>
        </article>
      </section>

      <section class="card concept-strip">
        <div>
          <strong>Begrippen die je oefent:</strong>
        </div>
        <div class="concept-strip-list">
          <span class="concept-chip">Nulmeridiaan &amp; parallel</span>
          <span class="concept-chip">N.B. / Z.B. &amp; O.L. / W.L.</span>
          <span class="concept-chip">Schaal &amp; schaalstok</span>
          <span class="concept-chip">Titel, legenda &amp; noordpijl</span>
          <span class="concept-chip">Lokaal · Regionaal · Nationaal · Mondiaal</span>
          <span class="concept-chip">Natuur- vs. ingericht landschap</span>
          <span class="concept-chip">Bevolkingsdichtheid &amp; -spreiding</span>
        </div>
      </section>
    `;

    appRoot.querySelectorAll('[data-go]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-go')));
    });
  }

  // ==========================================================================
  // VIEW 1: RONDE 1 — COÖRDINATEN-JACHT (Wereldkaart + Gradennet)
  // ==========================================================================
  function getKindBadge(kind) {
    if (kind === 'map-click') return 'Klik op de kaart';
    if (kind === 'read-input') return 'Lees coördinaten af (invullen)';
    if (kind === 'read-mc') return 'Lees coördinaten af (kies)';
    if (kind === 'map-find-city') return 'Zoek de plaats op de kaart';
    return 'Gradennet-begrip';
  }

  function buildWorldMapSvg(task, res, hintLevel) {
    const z = WORLD_ZOOMS[state.r1Zoom] || WORLD_ZOOMS.world;
    const x0 = worldLonToX(z.lonMin);
    const x1 = worldLonToX(z.lonMax);
    const y0 = worldLatToY(z.latMax);
    const y1 = worldLatToY(z.latMin);
    const mapW = x1 - x0;
    const mapH = y1 - y0;

    // Frame-marges relatief schalen zodat labels op elk zoomniveau even groot en leesbaar blijven!
    const scaleFactor = mapW / WORLD.W;
    const padL = 62 * scaleFactor;
    const padR = 62 * scaleFactor;
    const padT = 36 * scaleFactor;
    const padB = 36 * scaleFactor;
    const vbX = x0 - padL;
    const vbY = y0 - padT;
    const vbW = mapW + padL + padR;
    const vbH = mapH + padT + padB;

    const fsLabel = (17.5 * scaleFactor).toFixed(2);
    const fsSpecial = (14.5 * scaleFactor).toFixed(2);
    const swThin = (1.1 * scaleFactor).toFixed(2);
    const swZero = (2.4 * scaleFactor).toFixed(2);
    const swHint = (3.4 * scaleFactor).toFixed(2);
    const pinR = 9 * scaleFactor;

    let gridLines = '';
    let borderLabels = '';

    // Breedtecirkels (horizontaal)
    const startLat = Math.ceil(z.latMin / z.gridStep) * z.gridStep;
    for (let lat = startLat; lat <= z.latMax; lat += z.gridStep) {
      if (lat > 85 || lat < -65) continue;
      const sy = worldLatToY(lat);
      const isEq = lat === 0;
      const stroke = isEq ? '#b8532a' : 'rgba(15, 65, 55, 0.24)';
      const sw = isEq ? swZero : swThin;
      const dash = isEq ? '' : `stroke-dasharray="${(4 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}"`;
      gridLines += `<line x1="${x0}" y1="${sy}" x2="${x1}" y2="${sy}" stroke="${stroke}" stroke-width="${sw}" ${dash} />`;

      const lbl = isEq ? '0°' : `${Math.abs(lat)}°${lat > 0 ? 'NB' : 'ZB'}`;
      const fill = isEq ? '#9c3d18' : '#314b46';
      const weight = isEq ? '700' : '600';
      borderLabels += `<text x="${x0 - 8 * scaleFactor}" y="${sy + 4.5 * scaleFactor}" text-anchor="end" font-size="${fsLabel}" font-weight="${weight}" font-family="IBM Plex Mono, monospace" fill="${fill}">${lbl}</text>`;
      borderLabels += `<text x="${x1 + 8 * scaleFactor}" y="${sy + 4.5 * scaleFactor}" text-anchor="start" font-size="${fsLabel}" font-weight="${weight}" font-family="IBM Plex Mono, monospace" fill="${fill}">${lbl}</text>`;
    }

    // Lengtecirkels (verticaal)
    const startLon = Math.ceil(z.lonMin / z.lonStep) * z.lonStep;
    for (let lon = startLon; lon <= z.lonMax; lon += z.lonStep) {
      if (lon < -180 || lon > 180) continue;
      const sx = worldLonToX(lon);
      const isPrime = lon === 0;
      const stroke = isPrime ? '#0f6a54' : 'rgba(15, 65, 55, 0.24)';
      const sw = isPrime ? swZero : swThin;
      const dash = isPrime ? '' : `stroke-dasharray="${(4 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}"`;
      gridLines += `<line x1="${sx}" y1="${y0}" x2="${sx}" y2="${y1}" stroke="${stroke}" stroke-width="${sw}" ${dash} />`;

      const lbl = isPrime ? '0°' : lon === 180 || lon === -180 ? '180°' : `${Math.abs(lon)}°${lon > 0 ? 'OL' : 'WL'}`;
      const fill = isPrime ? '#094e3d' : '#314b46';
      const weight = isPrime ? '700' : '600';
      borderLabels += `<text x="${sx}" y="${y0 - 11 * scaleFactor}" text-anchor="middle" font-size="${fsLabel}" font-weight="${weight}" font-family="IBM Plex Mono, monospace" fill="${fill}">${lbl}</text>`;
      borderLabels += `<text x="${sx}" y="${y1 + 22 * scaleFactor}" text-anchor="middle" font-size="${fsLabel}" font-weight="${weight}" font-family="IBM Plex Mono, monospace" fill="${fill}">${lbl}</text>`;
    }

    // Subtiele labels voor Evenaar en Nulmeridiaan (behalve tijdens de nulmeridiaan-vraag zelf!)
    let specialBadges = '';
    if (z.latMin <= 0 && z.latMax >= 0) {
      const eqY = worldLatToY(0);
      const eqX = x0 + 14 * scaleFactor;
      specialBadges += `
        <rect x="${eqX}" y="${eqY - 19 * scaleFactor}" width="${82 * scaleFactor}" height="${17 * scaleFactor}" rx="${4 * scaleFactor}" fill="rgba(255,248,244,0.9)" stroke="#d99a7e" stroke-width="${swThin}"/>
        <text x="${eqX + 41 * scaleFactor}" y="${eqY - 6.5 * scaleFactor}" text-anchor="middle" font-size="${(11.5 * scaleFactor).toFixed(1)}" font-weight="700" fill="#9c3d18">Evenaar (0°)</text>
      `;
    }
    if (z.lonMin <= 0 && z.lonMax >= 0 && task.id !== 'r1-nulmeridiaan') {
      const pmX = worldLonToX(0);
      const pmY = y0 + 18 * scaleFactor;
      specialBadges += `
        <rect x="${pmX + 6 * scaleFactor}" y="${pmY - 13 * scaleFactor}" width="${106 * scaleFactor}" height="${17 * scaleFactor}" rx="${4 * scaleFactor}" fill="rgba(235,248,243,0.92)" stroke="#88bda9" stroke-width="${swThin}"/>
        <text x="${pmX + 59 * scaleFactor}" y="${pmY - 0.5 * scaleFactor}" text-anchor="middle" font-size="${(11 * scaleFactor).toFixed(1)}" font-weight="700" fill="#0b4e3e">Nulmeridiaan (0°)</text>
      `;
    }

    // Concept-highlight (Vraag 1: nulmeridiaan / Vraag 2: parallellen)
    let overlaySvg = '';
    if (task.highlightLine) {
      if (task.highlightLine.type === 'lon') {
        const sx = worldLonToX(task.highlightLine.value);
        const gx = worldLonToX(0);
        const gy = worldLatToY(51.48);
        overlaySvg += `
          <line x1="${sx}" y1="${y0}" x2="${sx}" y2="${y1}" stroke="#157347" stroke-width="${(6 * scaleFactor).toFixed(2)}" stroke-opacity="0.32" />
          <line x1="${sx}" y1="${y0}" x2="${sx}" y2="${y1}" stroke="#0f6a54" stroke-width="${(3 * scaleFactor).toFixed(2)}" />
          <circle cx="${gx}" cy="${gy}" r="${7 * scaleFactor}" fill="#d9482b" stroke="#ffffff" stroke-width="${2.2 * scaleFactor}" />
          <rect x="${gx + 10 * scaleFactor}" y="${gy - 13 * scaleFactor}" width="${90 * scaleFactor}" height="${22 * scaleFactor}" rx="${5 * scaleFactor}" fill="#ffffff" stroke="#0f6a54" stroke-width="${1.5 * scaleFactor}" />
          <text x="${gx + 55 * scaleFactor}" y="${gy + 2 * scaleFactor}" text-anchor="middle" font-size="${fsSpecial}" font-weight="700" fill="#142421">Greenwich</text>
        `;
      } else if (task.highlightLine.type === 'parallels') {
        [-40, -20, 0, 20, 40, 60].forEach((lat) => {
          const sy = worldLatToY(lat);
          overlaySvg += `<line x1="${x0}" y1="${sy}" x2="${x1}" y2="${sy}" stroke="#0f7a5c" stroke-width="${(3.2 * scaleFactor).toFixed(2)}" stroke-opacity="0.72" />`;
        });
      }
    }

    // Hint-overlays op de kaart (voor beantwoorden)
    if (hintLevel > 0 && !res) {
      if (task.kind === 'map-click' || task.kind === 'map-find-city') {
        const hy = worldLatToY(task.lat);
        overlaySvg += `
          <line x1="${x0}" y1="${hy}" x2="${x1}" y2="${hy}" stroke="#0e7490" stroke-width="${(9 * scaleFactor).toFixed(1)}" stroke-opacity="0.22" />
          <line x1="${x0}" y1="${hy}" x2="${x1}" y2="${hy}" stroke="#0e7490" stroke-width="${swHint}" stroke-dasharray="${(9 * scaleFactor).toFixed(1)} ${(5 * scaleFactor).toFixed(1)}" />
        `;
        if (hintLevel >= 2) {
          // Licht ook het juiste halfrond (kwadrant) zacht op
          const qx = task.lon >= 0 ? worldLonToX(0) : x0;
          const qw = task.lon >= 0 ? x1 - worldLonToX(0) : worldLonToX(0) - x0;
          const qy = task.lat >= 0 ? y0 : worldLatToY(0);
          const qh = task.lat >= 0 ? worldLatToY(0) - y0 : y1 - worldLatToY(0);
          overlaySvg += `<rect x="${qx}" y="${qy}" width="${Math.max(0, qw)}" height="${Math.max(0, qh)}" fill="#1a7a62" fill-opacity="0.11" stroke="#1a7a62" stroke-width="${(2 * scaleFactor).toFixed(1)}" stroke-dasharray="${(6 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />`;
        }
      } else if (task.kind === 'read-input' || task.kind === 'read-mc') {
        const px = worldLonToX(task.lon);
        const py = worldLatToY(task.lat);
        overlaySvg += `
          <line x1="${x0}" y1="${py}" x2="${x1}" y2="${py}" stroke="#0e7490" stroke-width="${swHint}" stroke-dasharray="${(8 * scaleFactor).toFixed(1)} ${(5 * scaleFactor).toFixed(1)}" />
          <line x1="${px}" y1="${y0}" x2="${px}" y2="${y1}" stroke="#0e7490" stroke-width="${swHint}" stroke-dasharray="${(8 * scaleFactor).toFixed(1)} ${(5 * scaleFactor).toFixed(1)}" />
        `;
      }
    }

    // Pins voor Spelvorm B ("Lees de coördinaten af")
    if (task.kind === 'read-input' || task.kind === 'read-mc') {
      const px = worldLonToX(task.lon);
      const py = worldLatToY(task.lat);
      // Na beantwoorden ook precieze kruislijnen tonen
      if (res) {
        overlaySvg += `
          <line x1="${x0}" y1="${py}" x2="${x1}" y2="${py}" stroke="#157347" stroke-width="${(2.2 * scaleFactor).toFixed(1)}" stroke-opacity="0.65" stroke-dasharray="${(6 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
          <line x1="${px}" y1="${y0}" x2="${px}" y2="${y1}" stroke="#157347" stroke-width="${(2.2 * scaleFactor).toFixed(1)}" stroke-opacity="0.65" stroke-dasharray="${(6 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
        `;
      }
      overlaySvg += renderFlagPin(px, py, task.place, scaleFactor, '#c83426');
    }

    // Pins voor Spelvorm C ("Zoek de plaats op de kaart" — 4 kandidaatsteden uit het screenshot!)
    if (task.kind === 'map-find-city') {
      if (res) {
        const ty = worldLatToY(task.lat);
        const tx = worldLonToX(task.lon);
        overlaySvg += `
          <line x1="${x0}" y1="${ty}" x2="${x1}" y2="${ty}" stroke="#157347" stroke-width="${(2.2 * scaleFactor).toFixed(1)}" stroke-dasharray="${(6 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
          <line x1="${tx}" y1="${y0}" x2="${tx}" y2="${y1}" stroke="#157347" stroke-width="${(2.2 * scaleFactor).toFixed(1)}" stroke-dasharray="${(6 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
        `;
      }
      task.candidates.forEach((cand) => {
        const cx = worldLonToX(cand.lon);
        const cy = worldLatToY(cand.lat);
        let fill = '#0f5143';
        let r = 7.5 * scaleFactor;
        if (res) {
          if (cand.correct) {
            fill = '#157347';
            r = 10 * scaleFactor;
          } else if (res.chosenName === cand.name) {
            fill = '#c83426';
            r = 9 * scaleFactor;
          } else {
            fill = '#7d928d';
            r = 6 * scaleFactor;
          }
        }
        const dx = (cand.labelDx || 10) * scaleFactor;
        const dy = (cand.labelDy || 4) * scaleFactor;
        const anchor = dx < 0 ? 'end' : 'start';
        const clickableCls = res ? '' : 'data-cand-pin="' + escapeHtml(cand.name) + '" style="cursor:pointer"';
        overlaySvg += `
          <g ${clickableCls}>
            <circle cx="${cx}" cy="${cy}" r="${r * 1.9}" fill="${fill}" fill-opacity="0.16" />
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="${2.2 * scaleFactor}" />
            <text x="${cx + dx}" y="${cy + dy}" text-anchor="${anchor}" font-size="${(14.5 * scaleFactor).toFixed(1)}" font-weight="700" fill="#102521" stroke="#ffffff" stroke-width="${(4.2 * scaleFactor).toFixed(1)}" paint-order="stroke">${escapeHtml(cand.name)}</text>
          </g>
        `;
      });
    }

    // Resultaat-overlay voor Spelvorm A ("Klik op de kaart")
    if (task.kind === 'map-click' && res) {
      const tx = worldLonToX(task.realLon != null ? task.realLon : task.lon);
      const ty = worldLatToY(task.realLat != null ? task.realLat : task.lat);
      const ux = worldLonToX(res.clickedLon);
      const uy = worldLatToY(res.clickedLat);

      const clickLabelBelow = uy >= ty - 18 * scaleFactor;
      const clickLabelY = clickLabelBelow ? uy + 24 * scaleFactor : uy - 14 * scaleFactor;
      overlaySvg += `
        <line x1="${x0}" y1="${ty}" x2="${x1}" y2="${ty}" stroke="#157347" stroke-width="${(1.8 * scaleFactor).toFixed(1)}" stroke-opacity="0.55" stroke-dasharray="${(5 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
        <line x1="${tx}" y1="${y0}" x2="${tx}" y2="${y1}" stroke="#157347" stroke-width="${(1.8 * scaleFactor).toFixed(1)}" stroke-opacity="0.55" stroke-dasharray="${(5 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
        <line x1="${ux}" y1="${uy}" x2="${tx}" y2="${ty}" stroke="#d97706" stroke-width="${(3 * scaleFactor).toFixed(1)}" stroke-dasharray="${(7 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}" />
        <circle cx="${ux}" cy="${uy}" r="${pinR}" fill="#d97706" stroke="#ffffff" stroke-width="${(2.5 * scaleFactor).toFixed(1)}" />
        <text x="${ux}" y="${clickLabelY}" text-anchor="middle" font-size="${(13.5 * scaleFactor).toFixed(1)}" font-weight="700" fill="#92400e" stroke="#ffffff" stroke-width="${(4 * scaleFactor).toFixed(1)}" paint-order="stroke">Jouw klik</text>
      `;
      overlaySvg += renderFlagPin(tx, ty, `${task.place} (${task.country})`, scaleFactor, '#157347');
    }

    const bordersHtml = state.worldBordersPaths
      ? `<path d="${state.worldBordersPaths}" fill="none" stroke="rgba(45, 76, 70, 0.34)" stroke-width="${(0.95 * scaleFactor).toFixed(2)}" />`
      : '';

    const canClickMap = task.kind === 'map-click' && !res;

    return `
      <svg id="worldMapSvg" class="map-svg ${canClickMap ? 'clickable' : ''}" viewBox="${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}" role="img" aria-label="Interactieve wereldkaart met gradennet">
        <defs>
          <clipPath id="worldMapClip">
            <rect x="${x0}" y="${y0}" width="${mapW}" height="${mapH}" />
          </clipPath>
        </defs>
        <!-- Achtergrond rand met gradencijfers -->
        <rect x="${vbX}" y="${vbY}" width="${vbW}" height="${vbH}" fill="#f5f8f6" />
        <!-- Kaartbeeld + lagen binnen het kader -->
        <g clip-path="url(#worldMapClip)">
          <image href="assets/wereldkaart-atlas.png" x="0" y="0" width="${WORLD.W}" height="${WORLD.H}" preserveAspectRatio="none" />
          ${bordersHtml}
          ${gridLines}
          ${specialBadges}
          <g id="crosshairLayer" pointer-events="none"></g>
          ${overlaySvg}
        </g>
        <!-- Kader & gradencijfers langs alle vier de randen -->
        <rect x="${x0}" y="${y0}" width="${mapW}" height="${mapH}" fill="none" stroke="#85a29b" stroke-width="${(1.8 * scaleFactor).toFixed(2)}" />
        ${borderLabels}
      </svg>
    `;
  }

  function renderFlagPin(x, y, label, s, color) {
    const poleH = 26 * s;
    const flagW = 20 * s;
    const flagH = 13 * s;
    const textY = y < 80 ? y + 22 * s : y - poleH - 7 * s;
    return `
      <g pointer-events="none">
        <circle cx="${x}" cy="${y}" r="${12 * s}" fill="${color}" fill-opacity="0.20" />
        <circle cx="${x}" cy="${y}" r="${5.5 * s}" fill="${color}" stroke="#ffffff" stroke-width="${2 * s}" />
        <line x1="${x}" y1="${y}" x2="${x}" y2="${y - poleH}" stroke="#1d2f2b" stroke-width="${2.4 * s}" stroke-linecap="round" />
        <polygon points="${x},${y - poleH} ${x + flagW},${y - poleH + flagH * 0.45} ${x},${y - poleH + flagH}" fill="${color}" stroke="#ffffff" stroke-width="${1.2 * s}" />
        <text x="${x}" y="${textY}" text-anchor="middle" font-size="${(15 * s).toFixed(1)}" font-weight="700" fill="#102521" stroke="#ffffff" stroke-width="${(4.5 * s).toFixed(1)}" paint-order="stroke">${escapeHtml(label)}</text>
      </g>
    `;
  }

  function renderRound1() {
    const list = getRound1List();
    if (state.r1Index >= list.length) state.r1Index = 0;
    const task = list[state.r1Index];
    const res = state.results[task.id] || null;
    const hintLevel = state.r1Hints[task.id] || 0;
    const doneInList = list.filter((t) => state.results[t.id]).length;

    const zoomBtns = Object.keys(WORLD_ZOOMS)
      .map((key) => {
        const active = state.r1Zoom === key ? 'active' : '';
        return `<button type="button" class="zoom-btn ${active}" data-zoom="${key}">${WORLD_ZOOMS[key].label}</button>`;
      })
      .join('');

    const draft = state.r1Drafts[task.id] || { latDeg: '', latH: '', lonDeg: '', lonH: '', text: '', warn: '' };
    let interactionHtml = '';

    if (task.kind === 'map-click') {
      interactionHtml = `
        <div class="coord-target-box">
          <div>
            <div class="coord-target-label">Zoek op de kaart</div>
            <div class="coord-target-value">${escapeHtml(task.coordDisplay)}</div>
          </div>
          <span class="mode-pill">${res ? 'Beantwoord' : 'Klik op kaart'}</span>
        </div>
        ${!res ? '<p class="q-subprompt">Tip: beweeg je muis of tik op de kaart. De gestippelde richtlijnen helpen je om de graden langs de rand af te lezen!</p>' : ''}
      `;
    } else if (task.kind === 'concept-input') {
      interactionHtml = `
        <form id="r1ConceptForm" class="text-answer-row">
          <input type="text" id="r1ConceptInput" class="text-input" placeholder="Typ je antwoord..." value="${escapeHtml(draft.text)}" ${res ? 'disabled' : ''} autocomplete="off" />
          <button type="submit" class="btn btn-primary" ${res ? 'disabled' : ''}>Controleer</button>
        </form>
      `;
    } else if (task.kind === 'concept-mc' || task.kind === 'read-mc') {
      const opts = seededShuffle(task.id, task.options);
      const letters = ['A', 'B', 'C', 'D'];
      interactionHtml = `
        <div class="options-list">
          ${opts
            .map((opt, idx) => {
              let cls = 'option-btn';
              if (res) {
                if (opt.correct) cls += ' correct';
                else if (res.chosenText === opt.text) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-r1-opt="${escapeHtml(opt.text)}" ${res ? 'disabled' : ''}>
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${escapeHtml(opt.text)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else if (task.kind === 'map-find-city') {
      const opts = seededShuffle(task.id, task.candidates);
      const letters = ['A', 'B', 'C', 'D'];
      interactionHtml = `
        <div class="coord-target-box">
          <div>
            <div class="coord-target-label">Coördinaten uit de toets</div>
            <div class="coord-target-value">${escapeHtml(task.coordDisplay)}</div>
          </div>
          <span class="mode-pill">Klik op kaart of kies</span>
        </div>
        <div class="options-list">
          ${opts
            .map((cand, idx) => {
              let cls = 'option-btn';
              if (res) {
                if (cand.correct) cls += ' correct';
                else if (res.chosenName === cand.name) cls += ' wrong';
              }
              return `
                <button type="button" class="${cls}" data-r1-city="${escapeHtml(cand.name)}" ${res ? 'disabled' : ''}>
                  <span class="option-letter">${letters[idx]}</span>
                  <span>${escapeHtml(cand.name)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      `;
    } else if (task.kind === 'read-input') {
      interactionHtml = `
        <form id="r1ReadForm" class="coord-input-group">
          <div class="coord-axis-row">
            <span class="coord-axis-label">1. Breedtegraad</span>
            <div class="deg-input-wrap">
              <input type="number" id="inLatDeg" class="deg-input" min="0" max="90" inputmode="numeric" placeholder="0–90" value="${escapeHtml(draft.latDeg)}" ${res ? 'disabled' : ''} required />
              <span class="deg-symbol">°</span>
            </div>
            <div class="hemi-toggle" role="group" aria-label="Noorder- of Zuiderbreedte">
              <button type="button" class="hemi-btn ${draft.latH === 'NB' ? 'selected' : ''}" data-hemi="lat:NB" ${res ? 'disabled' : ''}>N.B.</button>
              <button type="button" class="hemi-btn ${draft.latH === 'ZB' ? 'selected' : ''}" data-hemi="lat:ZB" ${res ? 'disabled' : ''}>Z.B.</button>
            </div>
          </div>
          <div class="coord-axis-row">
            <span class="coord-axis-label">2. Lengtegraad</span>
            <div class="deg-input-wrap">
              <input type="number" id="inLonDeg" class="deg-input" min="0" max="180" inputmode="numeric" placeholder="0–180" value="${escapeHtml(draft.lonDeg)}" ${res ? 'disabled' : ''} required />
              <span class="deg-symbol">°</span>
            </div>
            <div class="hemi-toggle" role="group" aria-label="Ooster- of Westerlengte">
              <button type="button" class="hemi-btn ${draft.lonH === 'OL' ? 'selected' : ''}" data-hemi="lon:OL" ${res ? 'disabled' : ''}>O.L.</button>
              <button type="button" class="hemi-btn ${draft.lonH === 'WL' ? 'selected' : ''}" data-hemi="lon:WL" ${res ? 'disabled' : ''}>W.L.</button>
            </div>
          </div>
          ${draft.warn && !res ? `<div class="feedback-box partial" style="padding:9px 12px;font-size:0.84rem;">${escapeHtml(draft.warn)}</div>` : ''}
          <div>
            <button type="submit" class="btn btn-primary" style="width:100%" ${res ? 'disabled' : ''}>Controleer coördinaten</button>
          </div>
        </form>
      `;
    }

    const hintHtml =
      hintLevel > 0 && !res
        ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(task.hint)}${
            hintLevel >= 2 && (task.kind === 'map-click' || task.kind === 'map-find-city')
              ? '<br /><em>Extra steuntje: het juiste halfrond is nu ook lichtgroen opgelicht op de kaart!</em>'
              : ''
          }</div>`
        : '';

    const feedbackHtml = res ? res.feedbackHtml : '';

    const isLast = state.r1Index === list.length - 1;
    const nextBtnHtml = res
      ? isLast
        ? `<button type="button" class="btn btn-primary" id="r1ToRound2Btn">Naar Ronde 2: Schaal &amp; Kaart &rarr;</button>`
        : `<button type="button" class="btn btn-primary" id="r1NextBtn">Volgende opgave &rarr;</button>`
      : '';

    appRoot.innerHTML = `
      <div class="round-topbar">
        <div>
          <h2 class="round-heading">Ronde 1: Coördinaten-jacht</h2>
          <p class="round-subtitle">Oefen met alle wereldsteden en coördinatenvragen (${doneInList}/${list.length} gemaakt).</p>
        </div>
        <div class="preset-bar" role="group" aria-label="Kies vragenset">
          <button type="button" class="preset-btn ${state.r1Preset === 'all' ? 'active' : ''}" data-preset="all">Volledige set (21)</button>
          <button type="button" class="preset-btn ${state.r1Preset === 'toets' ? 'active' : ''}" data-preset="toets">Oefentoets (9)</button>
          <button type="button" class="preset-btn ${state.r1Preset === 'steden' ? 'active' : ''}" data-preset="steden">Wereldsteden (16)</button>
        </div>
      </div>

      <div class="workspace-grid">
        <!-- Linkerkaart: interactieve wereldkaart -->
        <section class="card map-card">
          <div class="map-toolbar">
            <div class="map-toolbar-title">
              <span>Wereldkaart met gradennet</span>
              <span class="mode-pill">${getKindBadge(task.kind)}</span>
            </div>
            <div class="map-tools-right" aria-label="Zoom op regio">
              ${zoomBtns}
            </div>
          </div>
          <div class="map-stage">
            ${buildWorldMapSvg(task, res, hintLevel)}
          </div>
          <div class="map-footer-bar">
            <div class="legend-inline">
              <span class="legend-dot-item"><span class="dot-swatch" style="background:#b8532a"></span> Evenaar (0° N.B./Z.B.)</span>
              <span class="legend-dot-item"><span class="dot-swatch" style="background:#0f6a54"></span> Nulmeridiaan (0° O.L./W.L.)</span>
            </div>
            <span>Tip: zoom in op een regio om nog nauwkeuriger te klikken of af te lezen</span>
          </div>
        </section>

        <!-- Rechterpaneel: opgave, invoer, hint en directe feedback -->
        <aside class="card question-card">
          <div class="q-meta-row">
            <span class="q-counter">Opgave ${state.r1Index + 1} van ${list.length}</span>
            <span class="q-source-badge">${escapeHtml(task.source)}</span>
          </div>

          <h3 class="q-prompt">${escapeHtml(task.prompt)}</h3>
          ${task.subprompt ? `<p class="q-subprompt">${escapeHtml(task.subprompt)}</p>` : ''}

          ${interactionHtml}
          ${hintHtml}
          ${feedbackHtml}

          <div class="q-actions-row">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-outline btn-sm" id="r1PrevBtn" ${state.r1Index === 0 ? 'disabled' : ''}>&larr; Vorige</button>
              ${
                !res
                  ? `<button type="button" class="btn btn-hint btn-sm" id="r1HintBtn">${
                      hintLevel === 0
                        ? 'Hint tonen'
                        : hintLevel === 1 && (task.kind === 'map-click' || task.kind === 'map-find-city')
                        ? 'Extra hint (halfrond)'
                        : 'Hint actief'
                    }</button>`
                  : `<button type="button" class="btn btn-outline btn-sm" id="r1RetryBtn">Opnieuw proberen</button>`
              }
            </div>
            <div style="display:flex;gap:8px;">
              ${
                !res && !isLast
                  ? `<button type="button" class="btn btn-outline btn-sm" id="r1SkipBtn">Sla even over &rarr;</button>`
                  : ''
              }
              ${nextBtnHtml}
            </div>
          </div>
        </aside>
      </div>
    `;

    bindRound1Events(task, list, res);
  }

  function bindRound1Events(task, list, res) {
    // Preset-wisselaar
    appRoot.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.r1Preset = btn.getAttribute('data-preset');
        state.r1Index = 0;
        state.r1Zoom = 'world';
        render();
      });
    });

    // Zoom-knoppen
    appRoot.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.r1Zoom = btn.getAttribute('data-zoom');
        render();
      });
    });

    // Vorige / Volgende / Skip / Retry / Hint
    const prevBtn = document.getElementById('r1PrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.r1Index > 0) {
          state.r1Index--;
          state.r1Zoom = 'world';
          render();
        }
      });
    }
    const nextBtn = document.getElementById('r1NextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        state.r1Index++;
        state.r1Zoom = 'world';
        render();
      });
    }
    const skipBtn = document.getElementById('r1SkipBtn');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        state.r1Index++;
        state.r1Zoom = 'world';
        render();
      });
    }
    const toR2 = document.getElementById('r1ToRound2Btn');
    if (toR2) {
      toR2.addEventListener('click', () => navigateTo('round2'));
    }
    const retryBtn = document.getElementById('r1RetryBtn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        delete state.results[task.id];
        delete state.r1Drafts[task.id];
        state.r1Hints[task.id] = 0;
        render();
      });
    }
    const hintBtn = document.getElementById('r1HintBtn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        const cur = state.r1Hints[task.id] || 0;
        const maxH = task.kind === 'map-click' || task.kind === 'map-find-city' ? 2 : 1;
        state.r1Hints[task.id] = Math.min(maxH, cur + 1);
        render();
      });
    }

    // Wereldkaart crosshair + klik (Spelvorm A) + klik op kandidaat-pin (Spelvorm C)
    const svg = document.getElementById('worldMapSvg');
    if (svg) {
      const z = WORLD_ZOOMS[state.r1Zoom] || WORLD_ZOOMS.world;
      const x0 = worldLonToX(z.lonMin);
      const x1 = worldLonToX(z.lonMax);
      const y0 = worldLatToY(z.latMax);
      const y1 = worldLatToY(z.latMin);
      const scaleFactor = (x1 - x0) / WORLD.W;
      const crossLayer = svg.querySelector('#crosshairLayer');

      function clientToSvgPt(ev) {
        const pt = svg.createSVGPoint();
        pt.x = ev.clientX;
        pt.y = ev.clientY;
        const ctm = svg.getScreenCTM();
        if (!ctm) return null;
        return pt.matrixTransform(ctm.inverse());
      }

      if (crossLayer && !res && (task.kind === 'map-click' || task.kind === 'read-input' || task.kind === 'read-mc')) {
        svg.addEventListener('pointermove', (ev) => {
          const p = clientToSvgPt(ev);
          if (!p || p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) {
            crossLayer.innerHTML = '';
            return;
          }
          const sw = (1.4 * scaleFactor).toFixed(2);
          const dash = `${(5 * scaleFactor).toFixed(1)} ${(4 * scaleFactor).toFixed(1)}`;
          crossLayer.innerHTML = `
            <line x1="${x0}" y1="${p.y}" x2="${x1}" y2="${p.y}" stroke="#0f5143" stroke-opacity="0.55" stroke-width="${sw}" stroke-dasharray="${dash}" />
            <line x1="${p.x}" y1="${y0}" x2="${p.x}" y2="${y1}" stroke="#0f5143" stroke-opacity="0.55" stroke-width="${sw}" stroke-dasharray="${dash}" />
            <circle cx="${p.x}" cy="${p.y}" r="${(4.2 * scaleFactor).toFixed(1)}" fill="#0f5143" fill-opacity="0.7" />
          `;
        });
        svg.addEventListener('pointerleave', () => {
          crossLayer.innerHTML = '';
        });
      }

      if (task.kind === 'map-click' && !res) {
        svg.addEventListener('click', (ev) => {
          const p = clientToSvgPt(ev);
          if (!p || p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) return;
          const clickedLon = clamp(worldXToLon(p.x), -180, 180);
          const clickedLat = clamp(worldYToLat(p.y), -70, 90);
          evaluateMapClick(task, clickedLat, clickedLon);
        });
      }

      if (task.kind === 'map-find-city' && !res) {
        svg.querySelectorAll('[data-cand-pin]').forEach((g) => {
          g.addEventListener('click', () => {
            evaluateFindCity(task, g.getAttribute('data-cand-pin'));
          });
        });
      }
    }

    // Spelvorm: Concept-invoer (Vraag 1: nulmeridiaan)
    const conceptForm = document.getElementById('r1ConceptForm');
    if (conceptForm && !res) {
      const inp = document.getElementById('r1ConceptInput');
      inp.addEventListener('input', () => {
        state.r1Drafts[task.id] = Object.assign({}, state.r1Drafts[task.id], { text: inp.value });
      });
      conceptForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = normalizeText(inp.value);
        if (!val) return;
        const ok = task.accepted.map(normalizeText).includes(val);
        const pts = ok ? 100 : 0;
        const feedbackHtml = ok
          ? `<div class="feedback-box good"><div class="feedback-title"><span>Helemaal goed!</span><span class="feedback-points">+100 pt</span></div>${task.explain}</div>`
          : `<div class="feedback-box bad"><div class="feedback-title"><span>Nog niet helemaal</span><span class="feedback-points">0 pt</span></div>Je vulde <em>"${escapeHtml(inp.value)}"</em> in. ${task.explain}</div>`;
        state.results[task.id] = {
          points: pts,
          maxPoints: 100,
          correct: ok,
          partial: false,
          concept: task.concept,
          label: task.source,
          feedbackHtml
        };
        render();
      });
    }

    // Spelvorm: Concept-MC & Lees-MC
    appRoot.querySelectorAll('[data-r1-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (res) return;
        const chosen = btn.getAttribute('data-r1-opt');
        const opt = task.options.find((o) => o.text === chosen);
        const ok = !!(opt && opt.correct);
        const correctOpt = task.options.find((o) => o.correct);
        const pts = ok ? 100 : 0;
        const detail = ok
          ? task.explain || `Klopt helemaal! <strong>${escapeHtml(task.place)}</strong> (${escapeHtml(task.country)}) ligt op <strong>${escapeHtml(correctOpt.text)}</strong>.`
          : `${opt && opt.why ? opt.why : 'Dat klopt niet helemaal.'} Het juiste antwoord is <strong>${escapeHtml(correctOpt.text)}</strong>.`;
        const feedbackHtml = `
          <div class="feedback-box ${ok ? 'good' : 'bad'}">
            <div class="feedback-title"><span>${ok ? 'Knap gedaan!' : 'Let goed op!'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
            ${detail}
          </div>
        `;
        state.results[task.id] = {
          points: pts,
          maxPoints: 100,
          correct: ok,
          partial: false,
          concept: task.concept,
          label: task.place || task.source,
          chosenText: chosen,
          feedbackHtml
        };
        render();
      });
    });

    // Spelvorm C: Zoek de plaats (knoppen)
    appRoot.querySelectorAll('[data-r1-city]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (res) return;
        evaluateFindCity(task, btn.getAttribute('data-r1-city'));
      });
    });

    // Spelvorm B: Lees coördinaten af (zelf invullen)
    const readForm = document.getElementById('r1ReadForm');
    if (readForm && !res) {
      const inLat = document.getElementById('inLatDeg');
      const inLon = document.getElementById('inLonDeg');
      const saveDraft = () => {
        const cur = state.r1Drafts[task.id] || { latDeg: '', latH: '', lonDeg: '', lonH: '', warn: '' };
        cur.latDeg = inLat.value;
        cur.lonDeg = inLon.value;
        cur.warn = '';
        state.r1Drafts[task.id] = cur;
      };
      inLat.addEventListener('input', saveDraft);
      inLon.addEventListener('input', saveDraft);

      readForm.querySelectorAll('[data-hemi]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [axis, val] = btn.getAttribute('data-hemi').split(':');
          const cur = state.r1Drafts[task.id] || { latDeg: inLat.value, latH: '', lonDeg: inLon.value, lonH: '', warn: '' };
          if (axis === 'lat') cur.latH = val;
          else cur.lonH = val;
          cur.latDeg = inLat.value;
          cur.lonDeg = inLon.value;
          cur.warn = '';
          state.r1Drafts[task.id] = cur;
          render();
        });
      });

      readForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cur = state.r1Drafts[task.id] || { latDeg: inLat.value, latH: '', lonDeg: inLon.value, lonH: '', warn: '' };
        const latNum = parseFloat(inLat.value);
        const lonNum = parseFloat(inLon.value);
        if (Number.isNaN(latNum) || Number.isNaN(lonNum)) return;
        if (!cur.latH || !cur.lonH) {
          cur.latDeg = inLat.value;
          cur.lonDeg = inLon.value;
          cur.warn = 'Kies eerst ook N.B. of Z.B. én O.L. of W.L. voordat je controleert!';
          state.r1Drafts[task.id] = cur;
          render();
          return;
        }
        evaluateReadInput(task, latNum, cur.latH, lonNum, cur.lonH);
      });
    }
  }

  function evaluateMapClick(task, clickedLat, clickedLon) {
    const tLat = task.realLat != null ? task.realLat : task.lat;
    const tLon = task.realLon != null ? task.realLon : task.lon;
    const distKm = Math.round(haversineKm(clickedLat, clickedLon, tLat, tLon));
    const dLat = Math.abs(clickedLat - tLat);
    const dLon = Math.min(Math.abs(clickedLon - tLon), 360 - Math.abs(clickedLon - tLon));
    const degErr = Math.round(Math.hypot(dLat, dLon));

    const wrongLatHemi = (task.lat > 3 && clickedLat < -2) || (task.lat < -3 && clickedLat > 2);
    const wrongLonHemi = (task.lon > 4 && clickedLon < -3) || (task.lon < -4 && clickedLon > 3);

    let pts = 0;
    let tier = 'bad';
    let title = 'Nog iets te ver weg';
    let msg = '';

    if (distKm <= 580 || degErr <= 5) {
      pts = 100;
      tier = 'good';
      title = 'Voltreffer!';
      msg = `Super nauwkeurig! Je zat maar ongeveer <strong>${degErr}° (${formatDutchNumber(distKm)} km)</strong> van <strong>${escapeHtml(task.place)} (${escapeHtml(task.country)})</strong> vandaan.`;
    } else if (!wrongLatHemi && !wrongLonHemi && (distKm <= 1250 || degErr <= 11)) {
      pts = 70;
      tier = 'good';
      title = 'Heel dichtbij!';
      msg = `Goed op het juiste halfrond! Je zat ongeveer <strong>${degErr}° (${formatDutchNumber(distKm)} km)</strong> van <strong>${escapeHtml(task.place)} (${escapeHtml(task.country)})</strong> af.`;
    } else if (!wrongLatHemi && !wrongLonHemi && (distKm <= 2200 || degErr <= 19)) {
      pts = 35;
      tier = 'partial';
      title = 'In de buurt';
      msg = `Je zit op het goede halfrond, maar nog <strong>${degErr}° (${formatDutchNumber(distKm)} km)</strong> van <strong>${escapeHtml(task.place)} (${escapeHtml(task.country)})</strong> vandaan. Volg de lijnen naar de rand nog iets nauwkeuriger!`;
    } else {
      pts = 0;
      tier = 'bad';
      title = 'Verkeerde plek — kijk goed naar de windrichting!';
      const tips = [];
      if (wrongLatHemi) {
        tips.push(
          task.lat < 0
            ? 'Let op: deze plek ligt ten <strong>zuiden</strong> van de evenaar, dus je zoekt <strong>Zuiderbreedte (Z.B.)</strong> in plaats van Noorderbreedte (N.B.)!'
            : 'Let op: deze plek ligt ten <strong>noorden</strong> van de evenaar, dus je zoekt <strong>Noorderbreedte (N.B.)</strong> in plaats van Zuiderbreedte (Z.B.)!'
        );
      }
      if (wrongLonHemi) {
        tips.push(
          task.lon < 0
            ? 'Let op: deze plek ligt ten <strong>westen (links)</strong> van de nulmeridiaan, dus je zoekt <strong>Westerlengte (W.L.)</strong> in plaats van Oosterlengte (O.L.)!'
            : 'Let op: deze plek ligt ten <strong>oosten (rechts)</strong> van de nulmeridiaan, dus je zoekt <strong>Oosterlengte (O.L.)</strong> in plaats van Westerlengte (W.L.)!'
        );
      }
      if (tips.length === 0) {
        tips.push(`Je zat ongeveer <strong>${degErr}° (${formatDutchNumber(distKm)} km)</strong> naast de echte locatie.`);
      }
      msg = tips.join(' ');
    }

    const feedbackHtml = `
      <div class="feedback-box ${tier}">
        <div class="feedback-title"><span>${title}</span><span class="feedback-points">+${pts} pt</span></div>
        <div>${msg}</div>
        <div class="feedback-meta">
          <span><strong>Echte plek:</strong> ${escapeHtml(task.place)}, ${escapeHtml(task.country)} (${escapeHtml(task.coordDisplay)})</span>
          <span><strong>Jouw klik:</strong> ${formatCoord(clickedLat, clickedLon)}</span>
        </div>
      </div>
    `;

    state.results[task.id] = {
      points: pts,
      maxPoints: 100,
      correct: pts >= 70,
      partial: pts > 0 && pts < 70,
      concept: task.concept,
      label: `${task.place} (${task.coordDisplay})`,
      clickedLat,
      clickedLon,
      feedbackHtml
    };
    render();
  }

  function evaluateFindCity(task, chosenName) {
    const cand = task.candidates.find((c) => c.name === chosenName);
    const right = task.candidates.find((c) => c.correct);
    const ok = !!(cand && cand.correct);
    const pts = ok ? 100 : 0;
    const msg = ok
      ? `Helemaal juist! Op <strong>${escapeHtml(task.coordDisplay)}</strong> ligt <strong>${escapeHtml(right.name)}</strong> (${escapeHtml(right.country)}). Kijk op de kaart hoe de groene kruislijnen precies op de pin uitkomen.`
      : `${cand && cand.why ? cand.why : ''} Op <strong>${escapeHtml(task.coordDisplay)}</strong> ligt <strong>${escapeHtml(right.name)}</strong> (${escapeHtml(right.country)}).`;

    const feedbackHtml = `
      <div class="feedback-box ${ok ? 'good' : 'bad'}">
        <div class="feedback-title"><span>${ok ? 'Raak! Goede plaats gevonden' : 'Net een andere plaats'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
        <div>${msg}</div>
      </div>
    `;

    state.results[task.id] = {
      points: pts,
      maxPoints: 100,
      correct: ok,
      partial: false,
      concept: task.concept,
      label: `${right.name} (${task.coordDisplay})`,
      chosenName,
      feedbackHtml
    };
    render();
  }

  function evaluateReadInput(task, latNum, latH, lonNum, lonH) {
    const expLatAbs = Math.abs(task.targetLat);
    const expLonAbs = Math.abs(task.targetLon);
    const expLatH = task.targetLat >= 0 ? 'NB' : 'ZB';
    const expLonH = task.targetLon >= 0 ? 'OL' : 'WL';

    const latHemiOk = latH === expLatH;
    const lonHemiOk = expLonAbs === 0 ? true : lonH === expLonH;
    const latDegOk = Math.abs(latNum - expLatAbs) <= (task.tolDeg || 3);
    const lonDegOk = Math.abs(lonNum - expLonAbs) <= (task.tolDeg || 3);

    // Check of leerling breedte- en lengtegraad heeft omgewisseld
    const swapped =
      Math.abs(latNum - expLonAbs) <= 4 &&
      Math.abs(lonNum - expLatAbs) <= 4 &&
      Math.abs(expLatAbs - expLonAbs) > 6;

    const ok = latHemiOk && lonHemiOk && latDegOk && lonDegOk;
    const partial = !ok && latHemiOk && lonHemiOk && (Math.abs(latNum - expLatAbs) <= 7 && Math.abs(lonNum - expLonAbs) <= 7);

    let pts = ok ? 100 : partial ? 50 : 0;
    let tier = ok ? 'good' : partial ? 'partial' : 'bad';
    let title = ok ? 'Uitstekend afgelezen!' : partial ? 'Bijna goed!' : 'Let op het halfrond of de graden';
    let msg = '';

    if (ok) {
      msg = `Prima afgelezen! <strong>${escapeHtml(task.place)}</strong> (${escapeHtml(task.country)}) ligt op <strong>${escapeHtml(task.displayCoords)}</strong>.`;
    } else if (swapped) {
      msg = `Oeps, je hebt de breedtegraad en lengtegraad omgewisseld! Je noteert altijd <strong>eerst de breedte (N.B./Z.B.)</strong> en daarna de <strong>lengte (O.L./W.L.)</strong>. Het juiste antwoord is <strong>${escapeHtml(task.displayCoords)}</strong>.`;
    } else {
      const tips = [];
      if (!latHemiOk) {
        tips.push(
          expLatH === 'ZB'
            ? 'Let op: deze plek ligt ten <strong>zuiden</strong> van de evenaar, dus je noteert <strong>Z.B.</strong> in plaats van N.B.!'
            : 'Let op: deze plek ligt ten <strong>noorden</strong> van de evenaar, dus je noteert <strong>N.B.</strong> in plaats van Z.B.!'
        );
      }
      if (!lonHemiOk) {
        tips.push(
          expLonH === 'WL'
            ? 'Let op: deze plek ligt ten <strong>westen (links)</strong> van de nulmeridiaan, dus je noteert <strong>W.L.</strong> in plaats van O.L.!'
            : 'Let op: deze plek ligt ten <strong>oosten (rechts)</strong> van de nulmeridiaan, dus je noteert <strong>O.L.</strong> in plaats van W.L.!'
        );
      }
      if (latHemiOk && lonHemiOk) {
        tips.push(`Je halfronden (N.B./Z.B. en O.L./W.L.) kloppen al helemaal! Alleen het aantal graden lag net iets naast de echte waarde.`);
      }
      tips.push(`Juiste coördinaten van ${escapeHtml(task.place)}: <strong>${escapeHtml(task.displayCoords)}</strong>.`);
      msg = tips.join(' ');
    }

    const userDisp = `${latNum}° ${latH === 'NB' ? 'N.B.' : 'Z.B.'} ${lonNum}° ${lonH === 'OL' ? 'O.L.' : 'W.L.'}`;
    const feedbackHtml = `
      <div class="feedback-box ${tier}">
        <div class="feedback-title"><span>${title}</span><span class="feedback-points">+${pts} pt</span></div>
        <div>${msg}</div>
        <div class="feedback-meta"><span><strong>Jouw antwoord:</strong> ${escapeHtml(userDisp)}</span></div>
      </div>
    `;

    state.results[task.id] = {
      points: pts,
      maxPoints: 100,
      correct: ok,
      partial,
      concept: task.concept,
      label: `Aflezen: ${task.place}`,
      feedbackHtml
    };
    render();
  }

  // ==========================================================================
  // VIEW 2: RONDE 2 — SCHAAL, KAARTLEZEN & SCHAALNIVEAUS (AUSTRALIË)
  // ==========================================================================
  function renderAusBaseLayers() {
    const m = DATA.AUS_MAP;
    let graticule = '';
    for (let lon = 115; lon <= 155; lon += 10) {
      const x = ausLonToX(lon);
      graticule += `<line x1="${x}" y1="0" x2="${x}" y2="${m.height}" stroke="rgba(15,65,55,0.16)" stroke-width="1.2" stroke-dasharray="5 5" />`;
      graticule += `<text x="${x}" y="22" text-anchor="middle" font-size="14" font-family="IBM Plex Mono, monospace" font-weight="600" fill="#415f59">${lon}°OL</text>`;
    }
    for (let lat = -10; lat >= -40; lat -= 10) {
      const y = ausLatToY(lat);
      graticule += `<line x1="0" y1="${y}" x2="${m.width}" y2="${y}" stroke="rgba(15,65,55,0.16)" stroke-width="1.2" stroke-dasharray="5 5" />`;
      graticule += `<text x="10" y="${y - 6}" text-anchor="start" font-size="14" font-family="IBM Plex Mono, monospace" font-weight="600" fill="#415f59">${Math.abs(lat)}°ZB</text>`;
    }

    // Subtiele Australische deelstaatgrenzen (exacte geografische meridianen/parallellen!)
    const b129 = ausLonToX(129);
    const b138 = ausLonToX(138);
    const b141 = ausLonToX(141);
    const b26  = ausLatToY(-26);
    const b29  = ausLatToY(-29);
    const stateLines = `
      <g stroke="rgba(76, 98, 92, 0.42)" stroke-width="1.6" stroke-dasharray="7 5" fill="none">
        <line x1="${b129}" y1="${ausLatToY(-14.9)}" x2="${b129}" y2="${ausLatToY(-31.7)}" />
        <line x1="${b129}" y1="${b26}" x2="${b141}" y2="${b26}" />
        <line x1="${b138}" y1="${ausLatToY(-16.8)}" x2="${b138}" y2="${b26}" />
        <line x1="${b141}" y1="${b26}" x2="${b141}" y2="${ausLatToY(-38.0)}" />
        <line x1="${b141}" y1="${b29}" x2="${ausLonToX(149.0)}" y2="${b29}" />
      </g>
    `;

    return `
      <image href="assets/australie-atlas.png" x="0" y="0" width="${m.width}" height="${m.height}" preserveAspectRatio="none" />
      ${graticule}
      ${stateLines}
    `;
  }

  function buildAusRulerSvg(task) {
    const m = DATA.AUS_MAP;
    const pts = getRulerPoints(task);
    const pxPerCm = task.kmPerCm / m.kmPerPx; // 50 px bij 1:20M, 62.5 px bij 1:25M

    // Bereken echte hemelsbrede afstand tussen A en B op de kaart
    const aLat = ausYToLat(pts.ay);
    const aLon = ausXToLon(pts.ax);
    const bLat = ausYToLat(pts.by);
    const bLon = ausXToLon(pts.bx);
    const distKm = haversineKm(aLat, aLon, bLat, bLon);
    const distCm = distKm / task.kmPerCm;

    // Steden tekenen (doelsteden licht extra op)
    let citiesSvg = '';
    Object.keys(DATA.AUS_CITIES).forEach((key) => {
      const c = DATA.AUS_CITIES[key];
      const cx = ausLonToX(c.lon);
      const cy = ausLatToY(c.lat);
      const isTarget = key === task.fromCity || key === task.toCity;
      const fill = isTarget ? '#c83426' : '#1f3b35';
      const r = isTarget ? 9 : 5.5;
      const anchor = c.labelDx < 0 ? 'end' : 'start';
      citiesSvg += `
        <g data-aus-city="${key}" style="cursor:pointer">
          ${isTarget ? `<circle cx="${cx}" cy="${cy}" r="19" fill="#c83426" fill-opacity="0.16" stroke="#c83426" stroke-width="2" stroke-dasharray="4 3" />` : ''}
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="2.4" />
          <text x="${cx + c.labelDx}" y="${cy + c.labelDy}" text-anchor="${anchor}" font-size="${isTarget ? '20' : '15.5'}" font-weight="${isTarget ? '700' : '600'}" fill="${isTarget ? '#8c1d13' : '#1a2f2b'}" stroke="#ffffff" stroke-width="4.5" paint-order="stroke">${escapeHtml(c.name)}</text>
        </g>
      `;
    });

    // Liniaal-balk langs de vector A -> B met echte cm-streepjes!
    const dx = pts.bx - pts.ax;
    const dy = pts.by - pts.ay;
    const lenPx = Math.hypot(dx, dy);
    const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
    const maxTicks = Math.floor(lenPx / pxPerCm);
    let ticksSvg = '';
    for (let cm = 0; cm <= maxTicks; cm++) {
      const tx = cm * pxPerCm;
      const isMajor = cm % 2 === 0;
      ticksSvg += `<line x1="${tx}" y1="-15" x2="${tx}" y2="${isMajor ? -2 : -7}" stroke="#0b3d35" stroke-width="${isMajor ? 2 : 1.3}" />`;
      if (isMajor && tx < lenPx - 14) {
        ticksSvg += `<text x="${tx}" y="11" text-anchor="middle" font-size="12" font-family="IBM Plex Mono, monospace" font-weight="700" fill="#0b3d35">${cm}</text>`;
      }
    }

    const midX = (pts.ax + pts.bx) / 2;
    const midY = (pts.ay + pts.by) / 2;

    // Schaalstok rechtsonder (4 blokjes van 1 cm = kmPerCm, ruim kader zodat tekst nooit afkapt)
    const sbW = pxPerCm * 4;
    const sbBoxW = Math.max(sbW + 70, 356);
    const sbBoxX = m.width - sbBoxW - 22;
    const sbX = sbBoxX + 22;
    const sbY = m.height - 64;
    let scaleBarSvg = `
      <g>
        <rect x="${sbBoxX}" y="${sbY - 32}" width="${sbBoxW}" height="84" rx="10" fill="rgba(255,255,255,0.95)" stroke="#bdd4ce" stroke-width="2" />
        <text x="${sbX}" y="${sbY - 11}" font-size="14" font-family="IBM Plex Mono, monospace" font-weight="700" fill="#0b3d35">Schaal ${task.scaleLabel} (1 cm = ${task.kmPerCm} km)</text>
    `;
    for (let i = 0; i < 4; i++) {
      const fill = i % 2 === 0 ? '#0f5143' : '#ffffff';
      scaleBarSvg += `<rect x="${sbX + i * pxPerCm}" y="${sbY}" width="${pxPerCm}" height="13" fill="${fill}" stroke="#0f5143" stroke-width="1.8" />`;
      scaleBarSvg += `<text x="${sbX + i * pxPerCm}" y="${sbY + 31}" text-anchor="middle" font-size="13" font-family="IBM Plex Mono, monospace" font-weight="600" fill="#142421">${i * task.kmPerCm}</text>`;
    }
    scaleBarSvg += `<text x="${sbX + 4 * pxPerCm + 4}" y="${sbY + 31}" text-anchor="start" font-size="13" font-family="IBM Plex Mono, monospace" font-weight="700" fill="#142421">${4 * task.kmPerCm} km</text></g>`;

    return {
      distCm,
      distKm,
      svg: `
        <svg id="ausRulerSvg" class="map-svg" viewBox="0 0 ${m.width} ${m.height}" role="img" aria-label="Kaart van Australië met interactieve liniaal">
          ${renderAusBaseLayers()}
          <!-- Waternamen -->
          <text x="118" y="340" font-size="17" font-style="italic" fill="#467085" font-weight="600">Indische Oceaan</text>
          <text x="1015" y="210" font-size="17" font-style="italic" fill="#467085" font-weight="600">Koraalzee</text>
          <text x="980" y="905" font-size="17" font-style="italic" fill="#467085" font-weight="600">Tasmanzee</text>
          <text x="485" y="455" font-size="20" letter-spacing="3" fill="rgba(130, 88, 42, 0.55)" font-weight="700">OUTBACK</text>

          <!-- Steden -->
          ${citiesSvg}

          <!-- Schaalstok -->
          ${scaleBarSvg}

          <!-- Interactieve sleepbare liniaal -->
          <g id="rulerGroup">
            <g transform="translate(${pts.ax.toFixed(1)}, ${pts.ay.toFixed(1)}) rotate(${angleDeg.toFixed(2)})">
              <rect x="0" y="-16" width="${Math.max(10, lenPx).toFixed(1)}" height="32" rx="6" fill="rgba(255, 252, 232, 0.88)" stroke="#0f5143" stroke-width="2.2" />
              ${ticksSvg}
            </g>
            <!-- Afstand-label in centimeters midden op liniaal -->
            <g transform="translate(${midX.toFixed(1)}, ${(midY - 34).toFixed(1)})">
              <rect x="-46" y="-16" width="92" height="28" rx="14" fill="#0f5143" stroke="#ffffff" stroke-width="2" />
              <text x="0" y="3" text-anchor="middle" font-size="15" font-family="IBM Plex Mono, monospace" font-weight="700" fill="#ffffff">${formatDutchNumber(distCm, 1)} cm</text>
            </g>
            <!-- Sleepbare bolletjes A en B -->
            <g class="ruler-handle" data-handle="A">
              <circle cx="${pts.ax}" cy="${pts.ay}" r="22" fill="#157347" fill-opacity="0.22" />
              <circle cx="${pts.ax}" cy="${pts.ay}" r="13" fill="#157347" stroke="#ffffff" stroke-width="3" />
              <text x="${pts.ax}" y="${pts.ay + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" pointer-events="none">A</text>
            </g>
            <g class="ruler-handle" data-handle="B">
              <circle cx="${pts.bx}" cy="${pts.by}" r="22" fill="#157347" fill-opacity="0.22" />
              <circle cx="${pts.bx}" cy="${pts.by}" r="13" fill="#157347" stroke="#ffffff" stroke-width="3" />
              <text x="${pts.bx}" y="${pts.by + 5}" text-anchor="middle" font-size="13" font-weight="700" fill="#ffffff" pointer-events="none">B</text>
            </g>
          </g>
        </svg>
      `
    };
  }

  function buildMapPartsSvg(activeTask, foundIds) {
    const m = DATA.AUS_MAP;
    const isFound = (key) => foundIds.includes(key);
    const isHint = (key) => state.r2Hints[activeTask.id] && activeTask.targetPart === key;

    function zoneStyle(key) {
      if (isFound(key)) return 'fill="rgba(21,115,71,0.14)" stroke="#157347" stroke-width="4"';
      if (isHint(key)) return 'fill="rgba(14,116,144,0.16)" stroke="#0e7490" stroke-width="4.5" stroke-dasharray="10 6"';
      return 'fill="rgba(255,255,255,0.02)" stroke="#7fa198" stroke-width="2" stroke-dasharray="6 4"';
    }

    let citiesMini = '';
    ['sydney', 'canberra', 'melbourne', 'brisbane', 'perth', 'darwin', 'aliceSprings'].forEach((k) => {
      const c = DATA.AUS_CITIES[k];
      const cx = ausLonToX(c.lon);
      const cy = ausLatToY(c.lat);
      const dy = k === 'darwin' ? 20 : c.labelDy;
      citiesMini += `
        <circle cx="${cx}" cy="${cy}" r="${c.capital ? 9 : 6}" fill="${c.capital ? '#c83426' : '#142421'}" stroke="#ffffff" stroke-width="2" />
        <text x="${cx + c.labelDx}" y="${cy + dy}" text-anchor="${c.labelDx < 0 ? 'end' : 'start'}" font-size="16" font-weight="600" fill="#142421" stroke="#ffffff" stroke-width="4" paint-order="stroke">${c.name}</text>
      `;
    });

    return `
      <svg id="ausPartsSvg" class="map-svg" viewBox="0 0 ${m.width} ${m.height}" role="img" aria-label="Themakaart van Australië met vier klikbare kaartonderdelen">
        ${renderAusBaseLayers()}
        ${citiesMini}

        <!-- 1. TITEL (bovenaan, ruim vrij van Darwin) -->
        <g class="map-part-zone" data-map-part="titel" tabindex="0" role="button" aria-label="Kaartonderdeel bovenaan">
          <rect x="240" y="16" width="720" height="60" rx="12" fill="rgba(255,255,255,0.96)" stroke="#c7d6ce" stroke-width="2" />
          <text x="600" y="54" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="27" font-weight="700" fill="#142421">Australië: grote steden en landschappen</text>
          <rect class="zone-frame" x="234" y="10" width="732" height="72" rx="14" ${zoneStyle('titel')} />
          ${isFound('titel') ? '<rect x="844" y="2" width="116" height="26" rx="13" fill="#157347"/><text x="902" y="20" text-anchor="middle" font-size="13.5" font-weight="700" fill="#fff">✓ Titel</text>' : ''}
        </g>

        <!-- 2. NOORDPIJL (rechtsboven) -->
        <g class="map-part-zone" data-map-part="noordpijl" tabindex="0" role="button" aria-label="Kaartonderdeel rechtsboven">
          <rect x="1040" y="34" width="124" height="142" rx="12" fill="rgba(255,255,255,0.95)" stroke="#c7d6ce" stroke-width="2" />
          <text x="1102" y="72" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="28" font-weight="700" fill="#0f5143">N</text>
          <polygon points="1102,82 1084,154 1102,138 1120,154" fill="#0f5143" />
          <polygon points="1102,82 1102,138 1120,154" fill="#5da691" />
          <rect class="zone-frame" x="1034" y="28" width="136" height="154" rx="14" ${zoneStyle('noordpijl')} />
          ${isFound('noordpijl') ? '<rect x="1038" y="156" width="128" height="26" rx="13" fill="#157347"/><text x="1102" y="174" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">✓ Noordpijl</text>' : ''}
        </g>

        <!-- 3. LEGENDA (linksonder) -->
        <g class="map-part-zone" data-map-part="legenda" tabindex="0" role="button" aria-label="Kaartonderdeel linksonder">
          <rect x="30" y="748" width="352" height="222" rx="12" fill="rgba(255,255,255,0.96)" stroke="#c7d6ce" stroke-width="2" />
          <text x="52" y="782" font-size="18" font-weight="700" fill="#142421">Verklaring symbolen</text>
          <circle cx="66" cy="816" r="8" fill="#c83426" stroke="#fff" stroke-width="2" />
          <text x="90" y="822" font-size="16" fill="#324642">Hoofdstad (Canberra)</text>
          <circle cx="66" cy="852" r="6" fill="#142421" stroke="#fff" stroke-width="2" />
          <text x="90" y="858" font-size="16" fill="#324642">Grote stad</text>
          <rect x="54" y="880" width="26" height="18" rx="3" fill="#f4ddba" stroke="#b8a17e" />
          <text x="90" y="895" font-size="16" fill="#324642">Droge woestijn / Outback</text>
          <rect x="54" y="916" width="26" height="18" rx="3" fill="#b7dcac" stroke="#7da874" />
          <text x="90" y="931" font-size="16" fill="#324642">Groene, nattere kuststrook</text>
          <rect class="zone-frame" x="24" y="742" width="364" height="234" rx="14" ${zoneStyle('legenda')} />
          ${isFound('legenda') ? '<rect x="256" y="730" width="124" height="28" rx="14" fill="#157347"/><text x="318" y="749" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">✓ Legenda</text>' : ''}
        </g>

        <!-- 4. SCHAAL (rechtsonder, ruim kader rond 1.200 km) -->
        <g class="map-part-zone" data-map-part="schaal" tabindex="0" role="button" aria-label="Kaartonderdeel rechtsonder">
          <rect x="780" y="854" width="394" height="114" rx="12" fill="rgba(255,255,255,0.96)" stroke="#c7d6ce" stroke-width="2" />
          <text x="806" y="886" font-family="IBM Plex Mono, monospace" font-size="18" font-weight="700" fill="#0f5143">1 : 20.000.000</text>
          <rect x="806" y="902" width="75" height="15" fill="#0f5143" stroke="#0f5143" stroke-width="1.8" />
          <rect x="881" y="902" width="75" height="15" fill="#ffffff" stroke="#0f5143" stroke-width="1.8" />
          <rect x="956" y="902" width="75" height="15" fill="#0f5143" stroke="#0f5143" stroke-width="1.8" />
          <rect x="1031" y="902" width="75" height="15" fill="#ffffff" stroke="#0f5143" stroke-width="1.8" />
          <text x="806" y="942" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#142421">0</text>
          <text x="956" y="942" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" fill="#142421">600</text>
          <text x="1106" y="942" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="14" font-weight="700" fill="#142421">1.200 km</text>
          <rect class="zone-frame" x="774" y="848" width="406" height="126" rx="14" ${zoneStyle('schaal')} />
          ${isFound('schaal') ? '<rect x="1044" y="836" width="124" height="28" rx="14" fill="#157347"/><text x="1106" y="855" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">✓ Schaal</text>' : ''}
        </g>
      </svg>
    `;
  }

  function renderRound2() {
    const rulerDone = DATA.ROUND2_RULER.filter((t) => state.results[t.id]).length;
    const partsDone = DATA.ROUND2_PARTS.filter((t) => state.results[t.id]).length;
    const levelsDone =
      DATA.ROUND2_SCALE_LEVELS.filter((t) => state.results[t.id]).length +
      (state.results[DATA.ROUND2_ZOOM_Q.id] ? 1 : 0);

    let bodyHtml = '';

    if (state.r2Sub === 'ruler') {
      const task = DATA.ROUND2_RULER[state.r2RulerIndex];
      const res = state.results[task.id] || null;
      const hintOn = !!state.r2Hints[task.id];
      const rulerObj = buildAusRulerSvg(task);
      const fromName = DATA.AUS_CITIES[task.fromCity].name;
      const toName = DATA.AUS_CITIES[task.toCity].name;
      const draftKm = state.r2RulerDraft[task.id] || '';

      let inputArea = '';
      if (task.answerMode === 'input') {
        inputArea = `
          <form id="r2RulerInputForm" class="text-answer-row">
            <input type="number" id="r2KmInput" class="text-input" min="0" inputmode="numeric" placeholder="Typ afstand in km" value="${escapeHtml(draftKm)}" ${res ? 'disabled' : ''} required />
            <span class="input-unit-suffix">km</span>
            <button type="submit" class="btn btn-primary" ${res ? 'disabled' : ''}>Controleer</button>
          </form>
        `;
      } else {
        const opts = seededShuffle(task.id, task.options);
        const letters = ['A', 'B', 'C', 'D'];
        inputArea = `
          <div class="options-list">
            ${opts
              .map((o, i) => {
                let cls = 'option-btn';
                if (res) {
                  if (o.correct) cls += ' correct';
                  else if (res.chosenText === o.text) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-r2-ruler-opt="${escapeHtml(o.text)}" ${res ? 'disabled' : ''}><span class="option-letter">${letters[i]}</span><span>${escapeHtml(o.text)}</span></button>`;
              })
              .join('')}
          </div>
        `;
      }

      const isLastRuler = state.r2RulerIndex === DATA.ROUND2_RULER.length - 1;
      bodyHtml = `
        <div class="workspace-grid workspace-grid-aus">
          <section class="card map-card">
            <div class="map-toolbar">
              <div class="map-toolbar-title">
                <span>Australië · Interactieve liniaal</span>
                <span class="mode-pill">Schaal ${task.scaleLabel}</span>
              </div>
              <div class="map-tools-right">
                <button type="button" class="zoom-btn" id="r2SnapHelperBtn">Zet liniaal op ${fromName} &amp; ${toName}</button>
              </div>
            </div>
            <div class="map-stage">${rulerObj.svg}</div>
            <div class="map-footer-bar">
              <span>Sleep de groene bolletjes <strong>A</strong> en <strong>B</strong> naar <strong>${fromName}</strong> en <strong>${toName}</strong> (ze klikken vanzelf vast op een stad).</span>
            </div>
          </section>

          <aside class="card question-card">
            <div class="q-meta-row">
              <span class="q-counter">Meetopgave ${state.r2RulerIndex + 1} van ${DATA.ROUND2_RULER.length}</span>
              <span class="q-source-badge">Liniaal &amp; Schaalstok</span>
            </div>
            <h3 class="q-prompt">${escapeHtml(task.prompt)}</h3>
            <p class="q-subprompt">${escapeHtml(task.subprompt)}</p>

            <div class="ruler-readout-bar" aria-live="polite">
              <div class="ruler-metric">
                <span class="ruler-metric-label">Gemeten (A ↔ B)</span>
                <span class="ruler-metric-val" id="rulerCmVal">${formatDutchNumber(rulerObj.distCm, 1)} cm</span>
              </div>
              <div class="ruler-metric">
                <span class="ruler-metric-label">Kaartschaal</span>
                <span class="ruler-metric-val">${task.scaleLabel}</span>
              </div>
              <div class="ruler-metric">
                <span class="ruler-metric-label">1 cm op kaart</span>
                <span class="ruler-metric-val">${task.kmPerCm} km</span>
              </div>
            </div>

            ${inputArea}
            ${hintOn && !res ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(task.hint)}</div>` : ''}
            ${res ? res.feedbackHtml : ''}

            <div class="q-actions-row">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="r2RulerPrev" ${state.r2RulerIndex === 0 ? 'disabled' : ''}>&larr; Vorige</button>
                ${
                  !res
                    ? `<button type="button" class="btn btn-hint btn-sm" id="r2RulerHint">${hintOn ? 'Hint actief' : 'Hint tonen'}</button>`
                    : `<button type="button" class="btn btn-outline btn-sm" id="r2RulerRetry">Opnieuw</button>`
                }
              </div>
              ${
                res
                  ? isLastRuler
                    ? `<button type="button" class="btn btn-primary" id="r2GoParts">Naar 2B: Kaartonderdelen &rarr;</button>`
                    : `<button type="button" class="btn btn-primary" id="r2RulerNext">Volgende meetvraag &rarr;</button>`
                  : ''
              }
            </div>
          </aside>
        </div>
      `;
    } else if (state.r2Sub === 'parts') {
      const task = DATA.ROUND2_PARTS[state.r2PartIndex];
      const res = state.results[task.id] || null;
      const hintOn = !!state.r2Hints[task.id];
      const foundIds = DATA.ROUND2_PARTS.filter((p) => state.results[p.id] && state.results[p.id].correct).map((p) => p.targetPart);
      const isLastPart = state.r2PartIndex === DATA.ROUND2_PARTS.length - 1;

      bodyHtml = `
        <div class="workspace-grid workspace-grid-aus">
          <section class="card map-card">
            <div class="map-toolbar">
              <div class="map-toolbar-title">
                <span>Klik het gevraagde kaartonderdeel aan</span>
                <span class="mode-pill">${foundIds.length} / 4 herkend</span>
              </div>
            </div>
            <div class="map-stage">${buildMapPartsSvg(task, foundIds)}</div>
            <div class="map-footer-bar">
              <span>Klik op de titel, noordpijl, legenda of schaal direct op de kaart van Australië.</span>
            </div>
          </section>

          <aside class="card question-card">
            <div class="q-meta-row">
              <span class="q-counter">Kaartonderdeel ${state.r2PartIndex + 1} van ${DATA.ROUND2_PARTS.length}</span>
              <span class="q-source-badge">Kaartlezen</span>
            </div>
            <h3 class="q-prompt">${escapeHtml(task.prompt)}</h3>
            <p class="q-subprompt">Beweeg over de vier omlijnde vakken op de kaart en klik op het juiste onderdeel.</p>

            ${hintOn && !res ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(task.hint)}</div>` : ''}
            ${
              state.r2PartWrongClick && !res
                ? `<div class="feedback-box partial"><div class="feedback-title"><span>Nog even kijken!</span></div>${state.r2PartWrongClick}</div>`
                : ''
            }
            ${res ? res.feedbackHtml : ''}

            <div class="q-actions-row">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline btn-sm" id="r2PartPrev" ${state.r2PartIndex === 0 ? 'disabled' : ''}>&larr; Vorige</button>
                ${!res ? `<button type="button" class="btn btn-hint btn-sm" id="r2PartHint">${hintOn ? 'Hint actief' : 'Hint tonen'}</button>` : ''}
              </div>
              ${
                res
                  ? isLastPart
                    ? `<button type="button" class="btn btn-primary" id="r2GoLevels">Naar 2C: Schaalniveaus &rarr;</button>`
                    : `<button type="button" class="btn btn-primary" id="r2PartNext">Volgende onderdeel &rarr;</button>`
                  : ''
              }
            </div>
          </aside>
        </div>
      `;
    } else {
      // 2C: Schaalniveaus koppelen + 1 uitzoom-inzichtvraag
      const levels = ['Lokaal', 'Regionaal', 'Nationaal', 'Mondiaal'];
      const cardsHtml = DATA.ROUND2_SCALE_LEVELS.map((item, idx) => {
        const res = state.results[item.id];
        const hintOn = !!state.r2Hints[item.id];
        const cardCls = res ? (res.correct ? 'scale-card correct' : 'scale-card wrong') : 'scale-card';
        return `
          <article class="${cardCls}">
            <div class="q-meta-row">
              <span class="q-counter">Voorbeeld ${idx + 1} van 4</span>
              ${!res ? `<button type="button" class="btn btn-hint btn-sm" data-sl-hint="${item.id}">Hint</button>` : ''}
            </div>
            <p class="scale-card-text">${escapeHtml(item.text)}</p>
            <div class="scale-pill-row">
              ${levels
                .map((lv) => {
                  let cls = 'scale-choice-btn';
                  if (res) {
                    if (lv === item.answer) cls += ' correct';
                    else if (res.chosen === lv) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-sl-pick="${item.id}:${lv}" ${res ? 'disabled' : ''}>${lv}</button>`;
                })
                .join('')}
            </div>
            ${hintOn && !res ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(item.hint)}</div>` : ''}
            ${res ? res.feedbackHtml : ''}
          </article>
        `;
      }).join('');

      const zq = DATA.ROUND2_ZOOM_Q;
      const zRes = state.results[zq.id];
      const zHint = !!state.r2Hints[zq.id];
      const zOpts = seededShuffle(zq.id, zq.options);
      const letters = ['A', 'B', 'C', 'D'];

      bodyHtml = `
        <section class="card card-pad" style="margin-bottom:18px;">
          <div class="q-meta-row">
            <span class="mode-pill">Lokaal (stad) &rarr; Regionaal (gebied) &rarr; Nationaal (land) &rarr; Mondiaal (wereld)</span>
          </div>
          <h3 class="q-prompt" style="margin-top:10px;">Koppel elk Australië-voorbeeld aan het juiste schaalniveau</h3>
          <p class="q-subprompt" style="margin-top:4px;">Klik bij elke kaart op het passende schaalniveau voor directe feedback.</p>
          <div class="scale-level-grid">${cardsHtml}</div>
        </section>

        <section class="card card-pad">
          <div class="q-meta-row">
            <span class="q-counter">Bonus inzichtvraag · In- en uitzoomen</span>
            ${!zRes ? `<button type="button" class="btn btn-hint btn-sm" id="r2ZoomHintBtn">${zHint ? 'Hint actief' : 'Hint tonen'}</button>` : ''}
          </div>
          <h3 class="q-prompt" style="margin:10px 0 12px;">${escapeHtml(zq.prompt)}</h3>
          <div class="options-list" style="margin-bottom:12px;">
            ${zOpts
              .map((o, i) => {
                let cls = 'option-btn';
                if (zRes) {
                  if (o.correct) cls += ' correct';
                  else if (zRes.chosenText === o.text) cls += ' wrong';
                }
                return `<button type="button" class="${cls}" data-r2-zoom-opt="${escapeHtml(o.text)}" ${zRes ? 'disabled' : ''}><span class="option-letter">${letters[i]}</span><span>${escapeHtml(o.text)}</span></button>`;
              })
              .join('')}
          </div>
          ${zHint && !zRes ? `<div class="hint-box" style="margin-bottom:12px;"><strong>Hint:</strong> ${escapeHtml(zq.hint)}</div>` : ''}
          ${zRes ? zRes.feedbackHtml : ''}
          <div style="margin-top:16px;display:flex;justify-content:flex-end;">
            <button type="button" class="btn btn-primary" id="r2ToRound3">Door naar Ronde 3: Landschap &amp; Bevolking &rarr;</button>
          </div>
        </section>
      `;
    }

    appRoot.innerHTML = `
      <div class="round-topbar">
        <div>
          <h2 class="round-heading">Ronde 2: Schaal, Kaartlezen &amp; Schaalniveaus (Australië)</h2>
          <p class="round-subtitle">Meet afstanden op Australië met de liniaal, herken de 4 kaartonderdelen en oefen met schaalniveaus.</p>
        </div>
      </div>

      <div class="sub-tabs" role="tablist">
        <button type="button" class="sub-tab ${state.r2Sub === 'ruler' ? 'active' : ''}" data-r2-sub="ruler">
          2A. Liniaal &amp; Schaalstok (${rulerDone}/3)
        </button>
        <button type="button" class="sub-tab ${state.r2Sub === 'parts' ? 'active' : ''}" data-r2-sub="parts">
          2B. Kaartonderdelen (${partsDone}/4)
        </button>
        <button type="button" class="sub-tab ${state.r2Sub === 'levels' ? 'active' : ''}" data-r2-sub="levels">
          2C. Schaalniveaus (${levelsDone}/5)
        </button>
      </div>

      ${bodyHtml}
    `;

    bindRound2Events();
  }

  function bindRound2Events() {
    appRoot.querySelectorAll('[data-r2-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.r2Sub = btn.getAttribute('data-r2-sub');
        state.r2PartWrongClick = null;
        render();
      });
    });

    if (state.r2Sub === 'ruler') {
      const task = DATA.ROUND2_RULER[state.r2RulerIndex];
      const res = state.results[task.id] || null;
      const svg = document.getElementById('ausRulerSvg');
      const pts = getRulerPoints(task);

      // Sleepbare liniaal (Pointer Events: muis + touchscreen!)
      if (svg) {
        let activeHandle = null;

        function svgCoords(ev) {
          const pt = svg.createSVGPoint();
          pt.x = ev.clientX;
          pt.y = ev.clientY;
          const ctm = svg.getScreenCTM();
          return ctm ? pt.matrixTransform(ctm.inverse()) : null;
        }

        function snapToNearestCity(x, y) {
          let best = { x: clamp(x, 30, DATA.AUS_MAP.width - 30), y: clamp(y, 30, DATA.AUS_MAP.height - 30) };
          let minD = 30;
          Object.values(DATA.AUS_CITIES).forEach((c) => {
            const cx = ausLonToX(c.lon);
            const cy = ausLatToY(c.lat);
            const d = Math.hypot(x - cx, y - cy);
            if (d < minD) {
              minD = d;
              best = { x: cx, y: cy };
            }
          });
          return best;
        }

        function refreshRulerDom() {
          const obj = buildAusRulerSvg(task);
          const cmEl = document.getElementById('rulerCmVal');
          if (cmEl) cmEl.textContent = `${formatDutchNumber(obj.distCm, 1)} cm`;
          const parsed = new DOMParser().parseFromString(obj.svg, 'image/svg+xml');
          const newG = parsed.getElementById('rulerGroup');
          const oldG = svg.querySelector('#rulerGroup');
          if (newG && oldG) {
            const imported = document.importNode(newG, true);
            oldG.replaceWith(imported);
            bindRulerHandles();
          }
        }

        function bindRulerHandles() {
          svg.querySelectorAll('.ruler-handle').forEach((h) => {
            h.addEventListener('pointerdown', (ev) => {
              ev.preventDefault();
              activeHandle = h.getAttribute('data-handle');
              svg.setPointerCapture(ev.pointerId);
            });
          });
        }

        bindRulerHandles();

        // Ook direct op twee steden klikken zet de liniaal (superfijn op tablet!)
        let nextClickHandle = 'A';
        svg.querySelectorAll('[data-aus-city]').forEach((cg) => {
          cg.addEventListener('click', () => {
            const c = DATA.AUS_CITIES[cg.getAttribute('data-aus-city')];
            if (!c) return;
            const cx = ausLonToX(c.lon);
            const cy = ausLatToY(c.lat);
            if (nextClickHandle === 'A') {
              pts.ax = cx;
              pts.ay = cy;
              nextClickHandle = 'B';
            } else {
              pts.bx = cx;
              pts.by = cy;
              nextClickHandle = 'A';
            }
            refreshRulerDom();
          });
        });

        svg.addEventListener('pointermove', (ev) => {
          if (!activeHandle) return;
          const p = svgCoords(ev);
          if (!p) return;
          const snapped = snapToNearestCity(p.x, p.y);
          if (activeHandle === 'A') {
            pts.ax = snapped.x;
            pts.ay = snapped.y;
          } else {
            pts.bx = snapped.x;
            pts.by = snapped.y;
          }
          refreshRulerDom();
        });

        const endDrag = () => {
          activeHandle = null;
        };
        svg.addEventListener('pointerup', endDrag);
        svg.addEventListener('pointercancel', endDrag);
      }

      // Snelle knop om liniaal precies op de 2 steden te leggen (handig op klein scherm)
      const snapBtn = document.getElementById('r2SnapHelperBtn');
      if (snapBtn) {
        snapBtn.addEventListener('click', () => {
          const cA = DATA.AUS_CITIES[task.fromCity];
          const cB = DATA.AUS_CITIES[task.toCity];
          state.r2RulerPts[task.id] = {
            ax: ausLonToX(cA.lon),
            ay: ausLatToY(cA.lat),
            bx: ausLonToX(cB.lon),
            by: ausLatToY(cB.lat)
          };
          render();
        });
      }

      // Invoer (Sydney -> Alice Springs)
      const form = document.getElementById('r2RulerInputForm');
      if (form && !res) {
        const inp = document.getElementById('r2KmInput');
        inp.addEventListener('input', () => {
          state.r2RulerDraft[task.id] = inp.value;
        });
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const val = parseFloat(inp.value);
          if (Number.isNaN(val)) return;
          const ok = val >= task.minKm && val <= task.maxKm;
          let extraTip = '';
          if (!ok) {
            if (val >= 150 && val <= 260) {
              extraTip = 'Let op: je bent een nul vergeten! 10 cm × 200 km = 2.000 km (niet 200 km). ';
            } else if (val >= 15000 && val <= 26000) {
              extraTip = 'Let op: je hebt een nul te veel! Haal bij cm → km altijd 5 nullen weg van 20.000.000 (dus 1 cm = 200 km). ';
            } else if (val >= 8 && val <= 13) {
              extraTip = 'Je vulde het aantal centimeters in! Vermenigvuldig de centimeters met 200 km per cm. ';
            }
          }
          const ptsEarned = ok ? 100 : 0;
          const feedbackHtml = `
            <div class="feedback-box ${ok ? 'good' : 'bad'}">
              <div class="feedback-title"><span>${ok ? 'Prima berekend!' : 'Reken nog even mee'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
              <div>${extraTip}${task.explain}</div>
            </div>
          `;
          state.results[task.id] = {
            points: ptsEarned,
            maxPoints: 100,
            correct: ok,
            partial: false,
            concept: task.concept,
            label: 'Afstand Sydney–Alice Springs',
            feedbackHtml
          };
          render();
        });
      }

      // Meerkeuze liniaalvragen
      appRoot.querySelectorAll('[data-r2-ruler-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (res) return;
          const chosen = btn.getAttribute('data-r2-ruler-opt');
          const opt = task.options.find((o) => o.text === chosen);
          const ok = !!(opt && opt.correct);
          const feedbackHtml = `
            <div class="feedback-box ${ok ? 'good' : 'bad'}">
              <div class="feedback-title"><span>${ok ? 'Helemaal goed!' : 'Let op de schaal!'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
              <div>${ok ? task.explain : `${opt.why}`}</div>
            </div>
          `;
          state.results[task.id] = {
            points: ok ? 100 : 0,
            maxPoints: 100,
            correct: ok,
            partial: false,
            concept: task.concept,
            label: task.id,
            chosenText: chosen,
            feedbackHtml
          };
          render();
        });
      });

      const prev = document.getElementById('r2RulerPrev');
      if (prev) prev.addEventListener('click', () => { state.r2RulerIndex--; render(); });
      const next = document.getElementById('r2RulerNext');
      if (next) next.addEventListener('click', () => { state.r2RulerIndex++; render(); });
      const hint = document.getElementById('r2RulerHint');
      if (hint) hint.addEventListener('click', () => { state.r2Hints[task.id] = true; render(); });
      const retry = document.getElementById('r2RulerRetry');
      if (retry) retry.addEventListener('click', () => { delete state.results[task.id]; render(); });
      const goParts = document.getElementById('r2GoParts');
      if (goParts) goParts.addEventListener('click', () => { state.r2Sub = 'parts'; render(); });
    } else if (state.r2Sub === 'parts') {
      const task = DATA.ROUND2_PARTS[state.r2PartIndex];
      const res = state.results[task.id] || null;
      const partNames = {
        titel: 'de titel (vertelt waar de kaart over gaat)',
        noordpijl: 'de noordpijl (wijst het noorden aan)',
        legenda: 'de legenda (legt kleuren en symbolen uit)',
        schaal: 'de schaal (om afstanden om te rekenen naar km)'
      };

      const handlePartPick = (clickedPart) => {
        if (res) return;
        if (clickedPart === task.targetPart) {
          const firstTry = !state.r2PartWrongClick;
          const pts = firstTry ? 100 : 60;
          state.r2PartWrongClick = null;
          state.results[task.id] = {
            points: pts,
            maxPoints: 100,
            correct: true,
            partial: !firstTry,
            concept: task.concept,
            label: task.label,
            feedbackHtml: `
              <div class="feedback-box good">
                <div class="feedback-title"><span>Goed aangewezen!</span><span class="feedback-points">+${pts} pt</span></div>
                <div>${task.explain}</div>
              </div>
            `
          };
          render();
        } else {
          state.r2PartWrongClick = `Je klikte op <strong>${partNames[clickedPart]}</strong>. Probeer nog eens het gevraagde onderdeel op de kaart te vinden!`;
          render();
        }
      };

      appRoot.querySelectorAll('[data-map-part]').forEach((el) => {
        el.addEventListener('click', () => handlePartPick(el.getAttribute('data-map-part')));
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handlePartPick(el.getAttribute('data-map-part'));
          }
        });
      });

      const prev = document.getElementById('r2PartPrev');
      if (prev) prev.addEventListener('click', () => { state.r2PartIndex--; state.r2PartWrongClick = null; render(); });
      const next = document.getElementById('r2PartNext');
      if (next) next.addEventListener('click', () => { state.r2PartIndex++; state.r2PartWrongClick = null; render(); });
      const hint = document.getElementById('r2PartHint');
      if (hint) hint.addEventListener('click', () => { state.r2Hints[task.id] = true; render(); });
      const goLevels = document.getElementById('r2GoLevels');
      if (goLevels) goLevels.addEventListener('click', () => { state.r2Sub = 'levels'; state.r2PartWrongClick = null; render(); });
    } else {
      // 2C Schaalniveaus + zoomvraag
      appRoot.querySelectorAll('[data-sl-hint]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.r2Hints[btn.getAttribute('data-sl-hint')] = true;
          render();
        });
      });

      appRoot.querySelectorAll('[data-sl-pick]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [id, lv] = btn.getAttribute('data-sl-pick').split(':');
          if (state.results[id]) return;
          const item = DATA.ROUND2_SCALE_LEVELS.find((x) => x.id === id);
          const ok = lv === item.answer;
          state.results[id] = {
            points: ok ? 100 : 0,
            maxPoints: 100,
            correct: ok,
            partial: false,
            concept: item.concept,
            label: `Schaalniveau: ${item.answer}`,
            chosen: lv,
            feedbackHtml: `
              <div class="feedback-box ${ok ? 'good' : 'bad'}" style="padding:10px 12px;font-size:0.84rem;">
                <strong>${ok ? 'Goed!' : `Niet ${lv}:`}</strong> ${item.explain}
              </div>
            `
          };
          render();
        });
      });

      const zq = DATA.ROUND2_ZOOM_Q;
      const zHintBtn = document.getElementById('r2ZoomHintBtn');
      if (zHintBtn) zHintBtn.addEventListener('click', () => { state.r2Hints[zq.id] = true; render(); });

      appRoot.querySelectorAll('[data-r2-zoom-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.results[zq.id]) return;
          const chosen = btn.getAttribute('data-r2-zoom-opt');
          const opt = zq.options.find((o) => o.text === chosen);
          const ok = !!(opt && opt.correct);
          state.results[zq.id] = {
            points: ok ? 100 : 0,
            maxPoints: 100,
            correct: ok,
            partial: false,
            concept: zq.concept,
            label: 'In- en uitzoomen',
            chosenText: chosen,
            feedbackHtml: `
              <div class="feedback-box ${ok ? 'good' : 'bad'}">
                <div class="feedback-title"><span>${ok ? 'Precies!' : 'Even opletten'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
                <div>${ok ? zq.explain : `${opt.why} ${zq.explain}`}</div>
              </div>
            `
          };
          render();
        });
      });

      const toR3 = document.getElementById('r2ToRound3');
      if (toR3) toR3.addEventListener('click', () => navigateTo('round3'));
    }
  }

  // ==========================================================================
  // VIEW 3: RONDE 3 — LANDSCHAP & BEVOLKING IN AUSTRALIË
  // ==========================================================================
  function getLandscapeSvg(kind) {
    if (kind === 'uluru') {
      return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#dbeeff"/><rect y="54" width="240" height="36" fill="#e9b882"/><path d="M50,64 Q60,26 115,24 Q178,24 192,64 Z" fill="#b84a2a"/><path d="M78,64 Q86,38 118,36 Q152,36 164,64 Z" fill="#9f3a1e" opacity="0.5"/><circle cx="32" cy="22" r="10" fill="#f7cf6a"/><circle cx="34" cy="72" r="6" fill="#7c9650"/><circle cx="204" cy="70" r="7" fill="#7c9650"/></svg>`;
    }
    if (kind === 'bridge') {
      return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#d9eef8"/><rect y="60" width="240" height="30" fill="#5da6c8"/><rect x="16" y="24" width="18" height="38" fill="#6f878f"/><rect x="38" y="14" width="16" height="48" fill="#546d75"/><rect x="192" y="20" width="20" height="42" fill="#5c767e"/><rect x="216" y="30" width="14" height="32" fill="#7c949c"/><path d="M56,60 Q120,4 184,60" fill="none" stroke="#334c54" stroke-width="5"/><line x1="50" y1="54" x2="190" y2="54" stroke="#334c54" stroke-width="4"/><line x1="90" y1="30" x2="90" y2="54" stroke="#334c54" stroke-width="2"/><line x1="120" y1="22" x2="120" y2="54" stroke="#334c54" stroke-width="2"/><line x1="150" y1="30" x2="150" y2="54" stroke="#334c54" stroke-width="2"/></svg>`;
    }
    if (kind === 'rainforest') {
      return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#cfe9dd"/><rect y="62" width="240" height="28" fill="#2c6b47"/><circle cx="42" cy="48" r="24" fill="#1e5e3a"/><circle cx="88" cy="42" r="28" fill="#297a4b"/><circle cx="136" cy="46" r="26" fill="#195232"/><circle cx="186" cy="42" r="29" fill="#2d8452"/><circle cx="222" cy="52" r="22" fill="#216840"/><path d="M115,62 Q122,76 136,90 L108,90 Q106,76 115,62 Z" fill="#6cc0d6"/></svg>`;
    }
    if (kind === 'mine') {
      return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#e6eff2"/><rect y="36" width="240" height="54" fill="#c77a54"/><polygon points="22,36 218,36 196,52 44,52" fill="#ad5d3b"/><polygon points="44,52 196,52 176,68 64,68" fill="#914829"/><polygon points="64,68 176,68 158,84 82,84" fill="#70341c"/><rect x="148" y="42" width="22" height="10" rx="2" fill="#eab308"/><circle cx="153" cy="53" r="3" fill="#222"/><circle cx="165" cy="53" r="3" fill="#222"/></svg>`;
    }
    if (kind === 'farm') {
      return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#dff0f8"/><polygon points="0,46 240,46 240,90 0,90" fill="#d9c675"/><polygon points="0,56 125,46 95,90 0,90" fill="#9cc26e"/><polygon points="125,46 240,54 240,90 95,90" fill="#e5cf7e"/><line x1="125" y1="46" x2="95" y2="90" stroke="#7c8f52" stroke-width="2"/><rect x="166" y="34" width="26" height="16" fill="#a84332"/><polygon points="163,34 179,22 195,34" fill="#6b2b20"/><circle cx="52" cy="70" r="4" fill="#ffffff"/><circle cx="64" cy="74" r="4" fill="#ffffff"/><circle cx="44" cy="77" r="4" fill="#ffffff"/></svg>`;
    }
    return `<svg viewBox="0 0 240 90" width="100%" height="100%"><rect width="240" height="90" fill="#70c7d9"/><path d="M0,26 Q60,18 120,26 T240,26 L240,90 L0,90 Z" fill="#2c9bb5"/><ellipse cx="72" cy="64" rx="44" ry="18" fill="#e69172"/><ellipse cx="156" cy="56" rx="52" ry="20" fill="#f0b467"/><ellipse cx="118" cy="72" rx="34" ry="13" fill="#d46b7e"/><circle cx="194" cy="36" r="5" fill="#fff7cc"/><circle cx="182" cy="32" r="3" fill="#fff7cc"/></svg>`;
  }

  function buildAusPopulationSvg() {
    const m = DATA.AUS_MAP;
    const reg = DATA.AUS_POP_REGIONS.find((r) => r.id === state.r3ActiveRegion) || DATA.AUS_POP_REGIONS[0];

    // Visuele dichtheidszones (Oost-/zuidoostkust + zuidwestkust dichtbevolkt, Outback leeg)
    const hotspots = [
      { cx: ausLonToX(151.21), cy: ausLatToY(-33.87), r: 64, o: 0.48 }, // Sydney
      { cx: ausLonToX(144.96), cy: ausLatToY(-37.81), r: 58, o: 0.45 }, // Melbourne
      { cx: ausLonToX(153.03), cy: ausLatToY(-27.47), r: 50, o: 0.40 }, // Brisbane
      { cx: ausLonToX(138.60), cy: ausLatToY(-34.93), r: 38, o: 0.34 }, // Adelaide
      { cx: ausLonToX(115.86), cy: ausLatToY(-31.95), r: 46, o: 0.38 }, // Perth
      { cx: ausLonToX(149.13), cy: ausLatToY(-35.28), r: 30, o: 0.36 }  // Canberra
    ];

    const blobs = hotspots
      .map((h) => `<circle cx="${h.cx}" cy="${h.cy}" r="${h.r}" fill="#c83426" fill-opacity="${h.o}" />`)
      .join('');

    const cities = ['sydney', 'melbourne', 'brisbane', 'adelaide', 'perth', 'aliceSprings', 'darwin']
      .map((k) => {
        const c = DATA.AUS_CITIES[k];
        const cx = ausLonToX(c.lon);
        const cy = ausLatToY(c.lat);
        return `
          <circle cx="${cx}" cy="${cy}" r="6" fill="#142421" stroke="#ffffff" stroke-width="2" />
          <text x="${cx + c.labelDx}" y="${cy + c.labelDy}" text-anchor="${c.labelDx < 0 ? 'end' : 'start'}" font-size="16" font-weight="700" fill="#142421" stroke="#ffffff" stroke-width="4" paint-order="stroke">${c.name}</text>
        `;
      })
      .join('');

    return `
      <svg class="map-svg" viewBox="0 0 ${m.width} ${m.height}" role="img" aria-label="Bevolkingsspreiding in Australië">
        ${renderAusBaseLayers()}
        ${blobs}
        <!-- Geselecteerde regio uitgelicht -->
        <ellipse cx="${reg.cx}" cy="${reg.cy}" rx="${reg.rx}" ry="${reg.ry}" fill="rgba(15, 81, 67, 0.12)" stroke="#0f5143" stroke-width="4" stroke-dasharray="10 6" />
        ${cities}
        <!-- Compacte legenda -->
        <rect x="26" y="820" width="356" height="148" rx="12" fill="rgba(255,255,255,0.95)" stroke="#bdd4ce" stroke-width="2" />
        <text x="48" y="852" font-size="17" font-weight="700" fill="#142421">Bevolking Australië (gem. ±3,5 inw./km²)</text>
        <circle cx="62" cy="886" r="11" fill="#c83426" fill-opacity="0.55" />
        <text x="86" y="892" font-size="15.5" fill="#324642">Dichtbevolkte kuststeden (&gt; 100 inw./km²)</text>
        <rect x="50" y="914" width="24" height="16" rx="3" fill="#f4ddba" stroke="#b8a17e" />
        <text x="86" y="928" font-size="15.5" fill="#324642">Zeer dunbevolkte Outback (&lt; 1 inw./km²)</text>
      </svg>
    `;
  }

  function renderRound3() {
    const sortDone = DATA.ROUND3_LANDSCAPE_ITEMS.filter((i) => state.results[i.id]).length;
    const popDone = DATA.ROUND3_POPULATION_QS.filter((q) => state.results[q.id]).length;

    let bodyHtml = '';

    if (state.r3Sub === 'sort') {
      const remaining = DATA.ROUND3_LANDSCAPE_ITEMS.filter((i) => !state.results[i.id]);
      const placedNatuur = DATA.ROUND3_LANDSCAPE_ITEMS.filter((i) => state.results[i.id] && i.category === 'natuur');
      const placedIngericht = DATA.ROUND3_LANDSCAPE_ITEMS.filter((i) => state.results[i.id] && i.category === 'ingericht');

      const poolHtml =
        remaining.length > 0
          ? `
            <div class="sort-pool">
              ${remaining
                .map(
                  (item) => `
                  <article class="sort-item-card" draggable="true" data-drag-id="${item.id}">
                    <div class="sort-item-illus">
                      <img src="${item.photo}" alt="${escapeHtml(item.photoAlt || item.title)}" loading="lazy" draggable="false" />
                      ${item.photoCredit ? `<span class="sort-item-credit">${escapeHtml(item.photoCredit)}</span>` : ''}
                    </div>
                    <h4 class="sort-item-title">${escapeHtml(item.title)}</h4>
                    <p class="sort-item-desc">${escapeHtml(item.desc)}</p>
                    <div class="sort-quick-btns">
                      <button type="button" class="sort-quick-btn" data-place-item="${item.id}:natuur">Natuurlandschap</button>
                      <button type="button" class="sort-quick-btn" data-place-item="${item.id}:ingericht">Ingericht</button>
                    </div>
                  </article>
                `
                )
                .join('')}
            </div>
          `
          : `
            <div class="feedback-box good" style="margin-bottom:16px;">
              <div class="feedback-title"><span>Alle 6 landschappen gesorteerd!</span></div>
              <div>Bekijk hieronder je gesorteerde overzicht of ga direct door naar de 2 toepassingsvragen over bevolking in Australië.</div>
              <div style="margin-top:12px;">
                <button type="button" class="btn btn-primary" id="r3GoPopBtn">Naar 3B: Bevolkingsdichtheid &amp; -spreiding &rarr;</button>
              </div>
            </div>
          `;

      const renderPlaced = (items) =>
        items.length === 0
          ? `<p class="q-subprompt" style="margin:6px 0 0;">Sleep een kaart hierheen of klik op de knop op een kaartje.</p>`
          : items
              .map((item) => {
                const r = state.results[item.id];
                return `
                  <div class="placed-card ${r.correct ? '' : 'was-corrected'}">
                    <div class="placed-card-title">
                      <span>${escapeHtml(item.title)}</span>
                      <span>${r.correct ? '✓ Goed' : 'Oefenpunt'}</span>
                    </div>
                    <p class="placed-card-why">${item.explain}</p>
                  </div>
                `;
              })
              .join('');

      bodyHtml = `
        <section class="card card-pad">
          <div class="q-meta-row" style="margin-bottom:10px;">
            <span class="q-counter">Sorteeropdracht · ${sortDone} van 6 geplaatst</span>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-hint btn-sm" id="r3SortHintBtn">${state.r3SortHint ? 'Hint actief' : 'Hint tonen'}</button>
              ${sortDone > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="r3ResetSortBtn">Opnieuw sorteren</button>` : ''}
            </div>
          </div>
          <h3 class="q-prompt" style="margin-bottom:6px;">Sleep of plaats elk Australisch landschap in het juiste vak</h3>
          <p class="q-subprompt" style="margin-bottom:14px;">Op een laptop kun je de kaarten verslepen; op een tablet of Chromebook kun je ook direct op één van de twee knoppen op elke kaart tikken.</p>

          ${
            state.r3SortHint
              ? `<div class="hint-box" style="margin-bottom:14px;"><strong>Hint:</strong> Vraag jezelf bij elke kaart af: <em>heeft de mens dit gemaakt of aangepast (zoals gebouwen, akkers of mijnen)?</em> Dan is het een <strong>ingericht landschap</strong>. Is het door de natuur ontstaan? Dan is het een <strong>natuurlandschap</strong>.</div>`
              : ''
          }
          ${state.r3LastSortFeedback ? `<div style="margin-bottom:14px;">${state.r3LastSortFeedback}</div>` : ''}

          ${poolHtml}

          <div class="sort-layout">
            <div class="drop-zone" data-drop-cat="natuur">
              <div class="drop-zone-head">
                <div>
                  <h4 class="drop-zone-title">Natuurlandschap</h4>
                  <span class="drop-zone-sub">Ontstaan door de natuur, nauwelijks door mensen veranderd</span>
                </div>
                <span class="mode-pill">${placedNatuur.length}</span>
              </div>
              ${renderPlaced(placedNatuur)}
            </div>

            <div class="drop-zone" data-drop-cat="ingericht">
              <div class="drop-zone-head">
                <div>
                  <h4 class="drop-zone-title">Ingericht landschap</h4>
                  <span class="drop-zone-sub">Door mensen bebouwd, bewerkt of aangepast</span>
                </div>
                <span class="mode-pill">${placedIngericht.length}</span>
              </div>
              ${renderPlaced(placedIngericht)}
            </div>
          </div>
        </section>
      `;
    } else {
      // 3B: Bevolkingsdichtheid vs. Bevolkingsspreiding
      const activeReg = DATA.AUS_POP_REGIONS.find((r) => r.id === state.r3ActiveRegion) || DATA.AUS_POP_REGIONS[0];
      const letters = ['A', 'B', 'C', 'D'];

      const qsHtml = DATA.ROUND3_POPULATION_QS.map((q, idx) => {
        const res = state.results[q.id];
        const hintOn = !!state.r3PopHints[q.id];
        const opts = seededShuffle(q.id, q.options);
        return `
          <article class="card card-pad" style="margin-bottom:16px;">
            <div class="q-meta-row" style="margin-bottom:8px;">
              <span class="q-counter">Toepassingsvraag ${idx + 1} van 2</span>
              ${!res ? `<button type="button" class="btn btn-hint btn-sm" data-pop-hint="${q.id}">${hintOn ? 'Hint actief' : 'Hint tonen'}</button>` : ''}
            </div>
            <p class="q-subprompt" style="margin:0 0 10px;">${escapeHtml(q.context)}</p>
            <h3 class="q-prompt" style="margin-bottom:12px;">${escapeHtml(q.prompt)}</h3>
            <div class="options-list" style="margin-bottom:12px;">
              ${opts
                .map((o, i) => {
                  let cls = 'option-btn';
                  if (res) {
                    if (o.correct) cls += ' correct';
                    else if (res.chosenText === o.text) cls += ' wrong';
                  }
                  return `<button type="button" class="${cls}" data-pop-opt="${q.id}|||${escapeHtml(o.text)}" ${res ? 'disabled' : ''}><span class="option-letter">${letters[i]}</span><span>${escapeHtml(o.text)}</span></button>`;
                })
                .join('')}
            </div>
            ${hintOn && !res ? `<div class="hint-box"><strong>Hint:</strong> ${escapeHtml(q.hint)}</div>` : ''}
            ${res ? res.feedbackHtml : ''}
          </article>
        `;
      }).join('');

      bodyHtml = `
        <div class="pop-grid">
          <section class="card map-card">
            <div class="map-toolbar">
              <div class="map-toolbar-title">
                <span>Bevolking in Australië verkennen</span>
                <span class="mode-pill">Interactieve kaart</span>
              </div>
            </div>
            <div class="map-stage">${buildAusPopulationSvg()}</div>
            <div style="padding:14px 16px;border-top:1px solid var(--border-light);">
              <strong style="font-size:0.84rem;">Klik een gebied aan om te zien waarom er veel of weinig mensen wonen:</strong>
              <div class="region-explorer-row">
                ${DATA.AUS_POP_REGIONS.map(
                  (r) => `<button type="button" class="region-pill ${r.id === activeReg.id ? 'active' : ''}" data-pop-region="${r.id}">${escapeHtml(r.name.split(' (')[0])}</button>`
                ).join('')}
              </div>
              <div class="region-info-box">
                <strong>${escapeHtml(activeReg.name)}</strong><br />
                <span>${escapeHtml(activeReg.density)}</span> — ${escapeHtml(activeReg.why)}
              </div>
            </div>
          </section>

          <div>
            ${qsHtml}
            <div style="display:flex;justify-content:flex-end;">
              <button type="button" class="btn btn-primary" id="r3ToSummary">Bekijk mijn eindsamenvatting &rarr;</button>
            </div>
          </div>
        </div>
      `;
    }

    appRoot.innerHTML = `
      <div class="round-topbar">
        <div>
          <h2 class="round-heading">Ronde 3: Landschap &amp; Bevolking in Australië</h2>
          <p class="round-subtitle">Onderscheid natuurlandschappen van ingerichte landschappen en pas bevolkingsdichtheid &amp; -spreiding toe.</p>
        </div>
      </div>

      <div class="sub-tabs" role="tablist">
        <button type="button" class="sub-tab ${state.r3Sub === 'sort' ? 'active' : ''}" data-r3-sub="sort">
          3A. Natuur vs. Ingericht (${sortDone}/6)
        </button>
        <button type="button" class="sub-tab ${state.r3Sub === 'population' ? 'active' : ''}" data-r3-sub="population">
          3B. Bevolkingsdichtheid &amp; -spreiding (${popDone}/2)
        </button>
      </div>

      ${bodyHtml}
    `;

    bindRound3Events();
  }

  function placeLandscapeItem(itemId, chosenCat) {
    if (state.results[itemId]) return;
    const item = DATA.ROUND3_LANDSCAPE_ITEMS.find((i) => i.id === itemId);
    if (!item) return;
    const ok = item.category === chosenCat;
    const chosenLabel = chosenCat === 'natuur' ? 'Natuurlandschap' : 'Ingericht landschap';
    state.r3LastSortFeedback = `
      <div class="feedback-box ${ok ? 'good' : 'partial'}">
        <div class="feedback-title">
          <span>${ok ? `Goed geplaatst: ${escapeHtml(item.title)}!` : `Bijna! ${escapeHtml(item.title)} hoort in het andere vak`}</span>
          <span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span>
        </div>
        <div>${ok ? item.explain : `Je koos voor ${chosenLabel}, maar: ${item.explain} We hebben het kaartje alvast in het juiste vak gezet zodat je het goed kunt onthouden.`}</div>
      </div>
    `;
    state.results[itemId] = {
      points: ok ? 100 : 0,
      maxPoints: 100,
      correct: ok,
      partial: false,
      concept: item.concept,
      label: item.title,
      feedbackHtml: state.r3LastSortFeedback
    };
    render();
  }

  function bindRound3Events() {
    appRoot.querySelectorAll('[data-r3-sub]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.r3Sub = btn.getAttribute('data-r3-sub');
        render();
      });
    });

    if (state.r3Sub === 'sort') {
      const hintBtn = document.getElementById('r3SortHintBtn');
      if (hintBtn) hintBtn.addEventListener('click', () => { state.r3SortHint = !state.r3SortHint; render(); });

      const resetBtn = document.getElementById('r3ResetSortBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          DATA.ROUND3_LANDSCAPE_ITEMS.forEach((i) => delete state.results[i.id]);
          state.r3LastSortFeedback = null;
          render();
        });
      }

      const goPop = document.getElementById('r3GoPopBtn');
      if (goPop) goPop.addEventListener('click', () => { state.r3Sub = 'population'; render(); });

      // Tikknoppen per kaart (tablet & toegankelijkheid)
      appRoot.querySelectorAll('[data-place-item]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [id, cat] = btn.getAttribute('data-place-item').split(':');
          placeLandscapeItem(id, cat);
        });
      });

      // Drag & Drop (laptop/Chromebook)
      let draggedId = null;
      appRoot.querySelectorAll('[data-drag-id]').forEach((card) => {
        card.addEventListener('dragstart', (e) => {
          draggedId = card.getAttribute('data-drag-id');
          card.classList.add('dragging');
          if (e.dataTransfer) {
            e.dataTransfer.setData('text/plain', draggedId);
            e.dataTransfer.effectAllowed = 'move';
          }
        });
        card.addEventListener('dragend', () => {
          card.classList.remove('dragging');
          draggedId = null;
        });
      });

      appRoot.querySelectorAll('[data-drop-cat]').forEach((zone) => {
        zone.addEventListener('dragover', (e) => {
          e.preventDefault();
          zone.classList.add('drag-over');
        });
        zone.addEventListener('dragleave', () => {
          zone.classList.remove('drag-over');
        });
        zone.addEventListener('drop', (e) => {
          e.preventDefault();
          zone.classList.remove('drag-over');
          const id = (e.dataTransfer && e.dataTransfer.getData('text/plain')) || draggedId;
          if (id) placeLandscapeItem(id, zone.getAttribute('data-drop-cat'));
        });
      });
    } else {
      appRoot.querySelectorAll('[data-pop-region]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.r3ActiveRegion = btn.getAttribute('data-pop-region');
          render();
        });
      });

      appRoot.querySelectorAll('[data-pop-hint]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.r3PopHints[btn.getAttribute('data-pop-hint')] = true;
          render();
        });
      });

      appRoot.querySelectorAll('[data-pop-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const [qid, chosen] = btn.getAttribute('data-pop-opt').split('|||');
          if (state.results[qid]) return;
          const q = DATA.ROUND3_POPULATION_QS.find((x) => x.id === qid);
          const opt = q.options.find((o) => o.text === chosen);
          const ok = !!(opt && opt.correct);
          state.results[qid] = {
            points: ok ? 100 : 0,
            maxPoints: 100,
            correct: ok,
            partial: false,
            concept: q.concept,
            label: qid === 'r3-pop-1' ? 'Begrip bevolkingsspreiding' : 'Dichtheid vs. spreiding Australië',
            chosenText: chosen,
            feedbackHtml: `
              <div class="feedback-box ${ok ? 'good' : 'bad'}">
                <div class="feedback-title"><span>${ok ? 'Knap toegepast!' : 'Goed om te onthouden!'}</span><span class="feedback-points">${ok ? '+100 pt' : '0 pt'}</span></div>
                <div>${ok ? q.explain : opt.why}</div>
              </div>
            `
          };
          render();
        });
      });

      const toSum = document.getElementById('r3ToSummary');
      if (toSum) toSum.addEventListener('click', () => navigateTo('summary'));
    }
  }

  // ==========================================================================
  // VIEW 4: SAMENVATTING ("Dit beheers je al" & "Oefen nog even met...")
  // ==========================================================================
  function renderSummary() {
    const s = computeStats();
    const conceptMeta = [
      { name: 'Gradennet-begrippen', view: 'round1', tip: 'Onthoud: nulmeridiaan = 0° lengte over Greenwich; breedtecirkel = parallel.' },
      { name: 'Plaats zoeken op coördinaten', view: 'round1', tip: 'Kijk altijd eerst of je boven (N.B.) of onder (Z.B.) de evenaar zit, en dan links (W.L.) of rechts (O.L.) van 0°.' },
      { name: 'Coördinaten aflezen', view: 'round1', tip: 'Noteer altijd eerst breedte (N.B./Z.B.) en daarna lengte (O.L./W.L.). Gebruik de zoomfunctie!' },
      { name: 'Rekenen met schaal & afstand', view: 'round2', tip: 'Truc: haal 5 nullen weg van het schaalgetal om van cm naar km te gaan (1 : 20.000.000 → 1 cm = 200 km).' },
      { name: 'Kaartonderdelen herkennen', view: 'round2', tip: 'Elke goede kaart heeft een titel (onderwerp), legenda (symbolen), noordpijl (richting) en schaal (afstand).' },
      { name: 'Schaalniveaus (lokaal t/m mondiaal)', view: 'round2', tip: 'Lokaal = stad/dorp · Regionaal = gebied/deelstaat · Nationaal = land · Mondiaal = wereld.' },
      { name: 'Natuurlandschap vs. Ingericht landschap', view: 'round3', tip: 'Door mensen aangelegd of aangepast (stad, akker, mijn) = ingericht; door de natuur gevormd = natuurlandschap.' },
      { name: 'Bevolkingsdichtheid vs. Bevolkingsspreiding', view: 'round3', tip: 'Dichtheid = gemiddeld aantal inwoners per km² (Australië: laag, ±3,5). Spreiding = verdeling over het land (ongelijk).' }
    ];

    const mastered = [];
    const practice = [];
    const notStarted = [];

    conceptMeta.forEach((cm) => {
      const items = Object.values(state.results).filter((r) => r.concept === cm.name);
      if (items.length === 0) {
        notStarted.push(cm);
      } else {
        const goodCount = items.filter((r) => r.correct).length;
        const ratio = goodCount / items.length;
        const entry = Object.assign({}, cm, { goodCount, total: items.length, ratio });
        if (ratio >= 0.7) mastered.push(entry);
        else practice.push(entry);
      }
    });

    const masteredHtml =
      mastered.length > 0
        ? mastered
            .map(
              (m) => `
              <li class="mastery-item good">
                <div>
                  <div class="mastery-name">✓ ${escapeHtml(m.name)}</div>
                  <div class="mastery-tip">Goed onder de knie!</div>
                </div>
                <span class="mastery-score">${m.goodCount}/${m.total} goed</span>
              </li>
            `
            )
            .join('')
        : `<li class="mastery-item"><div><div class="mastery-tip">Maak eerst opgaven uit één of meer rondes om te zien welke begrippen je al beheerst!</div></div></li>`;

    const practiceHtml =
      practice.length > 0 || notStarted.length > 0
        ? [
            ...practice.map(
              (p) => `
              <li class="mastery-item practice">
                <div>
                  <div class="mastery-name">${escapeHtml(p.name)} (${p.goodCount}/${p.total} goed)</div>
                  <div class="mastery-tip">${escapeHtml(p.tip)}</div>
                </div>
                <button type="button" class="btn btn-outline btn-sm" data-sum-go="${p.view}">Oefen</button>
              </li>
            `
            ),
            ...notStarted.map(
              (n) => `
              <li class="mastery-item">
                <div>
                  <div class="mastery-name">${escapeHtml(n.name)} (nog niet geoefend)</div>
                  <div class="mastery-tip">${escapeHtml(n.tip)}</div>
                </div>
                <button type="button" class="btn btn-soft btn-sm" data-sum-go="${n.view}">Start</button>
              </li>
            `
            )
          ].join('')
        : `<li class="mastery-item good"><div><div class="mastery-name">Geweldig gedaan!</div><div class="mastery-tip">Je hebt alle onderdelen geoefend en beheerst elk begrip op hoog niveau.</div></div></li>`;

    const bronRows = DATA.WERELDSTEDEN.map(
      (r) => `
        <tr>
          <td>${r.nr}</td>
          <td class="mono">${escapeHtml(r.coordText)}</td>
          <td>${escapeHtml(r.land)}</td>
          <td><strong>${escapeHtml(r.hoofdstad)}</strong></td>
        </tr>
      `
    ).join('');

    appRoot.innerHTML = `
      <section class="summary-hero">
        <div>
          <span class="kicker">Overzicht · H1 Australië</span>
          <h2 class="hero-title" style="margin-bottom:6px;">Jouw voortgang &amp; leeroverzicht</h2>
          <p class="hero-desc" style="margin:0;">
            Je hebt <strong>${s.totalAnswered} van de ${s.totalTasks}</strong> opgaven gemaakt en <strong>${s.totalCorrect}</strong> goed beantwoord (${mastered.length} van de ${conceptMeta.length} kernbegrippen op groen).
          </p>
        </div>
        <div style="text-align:right;">
          <div class="summary-score-big">${s.totalScore} pt</div>
          <span style="font-size:0.84rem;color:var(--ink-muted);">${s.pct}% van alle opgaven afgerond</span>
        </div>
      </section>

      <div class="summary-grid">
        <section class="card card-pad">
          <h3 class="round-card-title" style="color:var(--good);">Dit beheers je al</h3>
          <p class="q-subprompt" style="margin:0;">Onderdelen waarop je minstens 70% goed scoorde.</p>
          <ul class="mastery-list">${masteredHtml}</ul>
        </section>

        <section class="card card-pad">
          <h3 class="round-card-title" style="color:var(--warn);">Oefen nog even met...</h3>
          <p class="q-subprompt" style="margin:0;">Klik op een knop om direct dat onderdeel nog een keer te oefenen.</p>
          <ul class="mastery-list">${practiceHtml}</ul>
        </section>
      </div>

      <section class="card card-pad" style="margin-bottom:18px;">
        <details>
          <summary style="cursor:pointer;font-weight:700;color:var(--accent);font-size:0.98rem;">
            Bekijk naslagtabel: Wereldsteden (alle 16 coördinaten, landen en hoofdsteden)
          </summary>
          <div class="ref-table-wrap">
            <table class="ref-table">
              <thead>
                <tr><th>Nr.</th><th>Coördinaten</th><th>Land</th><th>Hoofdstad</th></tr>
              </thead>
              <tbody>${bronRows}</tbody>
            </table>
          </div>
        </details>
      </section>

      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;">
        <button type="button" class="btn btn-outline" id="resetAllBtn">Alle antwoorden wissen &amp; opnieuw beginnen</button>
        <button type="button" class="btn btn-primary" data-sum-go="home">Terug naar startscherm</button>
      </div>
    `;

    appRoot.querySelectorAll('[data-sum-go]').forEach((btn) => {
      btn.addEventListener('click', () => navigateTo(btn.getAttribute('data-sum-go')));
    });

    const resetAll = document.getElementById('resetAllBtn');
    if (resetAll) {
      resetAll.addEventListener('click', () => {
        state.results = {};
        state.r1Index = 0;
        state.r1Hints = {};
        state.r1Drafts = {};
        state.r2RulerIndex = 0;
        state.r2PartIndex = 0;
        state.r2Hints = {};
        state.r2RulerPts = {};
        state.r2RulerDraft = {};
        state.r2PartWrongClick = null;
        state.r3SortHint = false;
        state.r3LastSortFeedback = null;
        state.r3PopHints = {};
        navigateTo('home');
      });
    }
  }

  // Ondersteuning voor directe leslinks (?view=round1|round2|round3|summary&sub=...)
  (function applyInitialParams() {
    try {
      const p = new URLSearchParams(window.location.search);
      const v = p.get('view');
      if (['home', 'round1', 'round2', 'round3', 'summary'].includes(v)) {
        state.view = v;
      }
      const sub = p.get('sub');
      if (v === 'round2' && ['ruler', 'parts', 'levels'].includes(sub)) state.r2Sub = sub;
      if (v === 'round3' && ['sort', 'population'].includes(sub)) state.r3Sub = sub;
      const idx = parseInt(p.get('q'), 10);
      if (v === 'round1' && !Number.isNaN(idx) && idx >= 0 && idx < DATA.ROUND1_TASKS.length) {
        state.r1Index = idx;
      }
    } catch (_) {
      // Negeer bij beperkte URLSearchParams
    }
  })();

  // Start applicatie
  render();
  tryLoadCountryBorders();
})();
