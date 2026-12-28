/**
 * Hoofdscript voor de module "Landen cijfers vergelijken" (ak-oudf.nl).
 * Verbindt World Bank Open Data API v2, de interactieve SVG-grafiek,
 * de 8 KPI-kaarten, DTM-duiding, de ~217-landen tabel en de oefenvragen.
 */
(function () {
  'use strict';

  const NL = window.LANDEN_NL;
  const API = window.WB_API;
  const Chart = window.DemographyChart;
  const Pyramid = window.PopulationPyramid;

  const TAB_CONFIG = {
    pop: {
      label: 'Bevolkingsverloop',
      codes: ['SP.POP.TOTL'],
      yAxisNote: 'Aantal inwoners',
      formatKey: 'pop'
    },
    vital: {
      label: 'Geboorte- & sterftecijfer',
      codes: ['SP.DYN.CBRT.IN', 'SP.DYN.CDRT.IN'],
      yAxisNote: 'Per 1.000 inwoners (‰)',
      formatKey: 'birth'
    },
    life: {
      label: 'Levensverwachting',
      codes: ['SP.DYN.LE00.IN'],
      yAxisNote: 'Gemiddelde levensverwachting (jaar)',
      formatKey: 'life'
    },
    urban: {
      label: 'Verstedelijking',
      codes: ['SP.URB.TOTL.IN.ZS'],
      yAxisNote: 'Aandeel in steden (%)',
      formatKey: 'urban'
    }
  };

  const KPI_ORDER = ['pop', 'growth', 'birth', 'death', 'life', 'fertility', 'urban', 'density'];

  const QUIZ_QUESTIONS = [
    {
      id: 'q1',
      title: 'Opdracht 1 · Nederland & Nigeria',
      primary: 'NLD',
      compare: 'NGA',
      tab: 'vital',
      question:
        'Klik op "Laad deze landen in de grafiek ↑" (of kies het tabblad "Geboorte- & sterftecijfer" en vink "Ook vergelijkingsland tonen" aan). Bekijk bij Nederland en Nigeria het verschil tussen het geboortecijfer en het sterftecijfer. Welke uitspraak klopt het best?',
      options: [
        'Nigeria zit in een vroege fase (hoog geboortecijfer, dalend sterftecijfer) met sterke natuurlijke groei; Nederland zit in fase 4/5 met bijna geen groei of zelfs lichte krimp.',
        'Beide landen zitten in dezelfde fase van het demografisch transitiemodel, alleen heeft Nigeria meer inwoners.',
        'Nederland heeft een hoger geboortecijfer dan Nigeria omdat de levensverwachting in Nederland hoger ligt.'
      ],
      correctIndex: 0,
      feedback: {
        ok: 'Klopt! In Nigeria ligt het geboortecijfer veel hoger dan het sterftecijfer (groot geboorteoverschot, fase 2/3). In Nederland liggen beide cijfers laag en dicht bij elkaar — soms sterven er zelfs iets meer mensen dan er geboren worden (fase 5, vergrijzing).',
        wrong:
          'Nog eens goed kijken naar de grafiek "Geboorte- & sterftecijfer". Een hoge levensverwachting betekent juist dat mensen oud worden, niet dat er meer baby’s worden geboren. Vergelijk het gat tussen de twee lijnen voor Nigeria en voor Nederland.'
      }
    },
    {
      id: 'q2',
      title: 'Opdracht 2 · China & India',
      primary: 'CHN',
      compare: 'IND',
      tab: 'pop',
      question:
        'Vergelijk het bevolkingsverloop van China en India vanaf 1960. Wat valt op in de laatste jaren?',
      options: [
        'China groeit nog altijd sneller dan India en blijft veruit het land met de meeste inwoners.',
        'De bevolking van China vlakt af en daalt licht, terwijl India nog licht groeit en China rond 2023 heeft ingehaald.',
        'Beide landen zijn sinds 1980 gekrompen door een sterk gestegen sterftecijfer.'
      ],
      correctIndex: 1,
      feedback: {
        ok: 'Precies! China’s groei zakte sterk (onder meer door de vroegere eenkindpolitiek en een lage vruchtbaarheid), waardoor de lijn afvlakt en licht daalt. India’s lijn loopt rustig door en passeerde China als volkrijkste land ter wereld.',
        wrong:
          'Kijk rechts in de grafiek naar de jaren 2015–heden (je kunt op een jaartal klikken om het vast te pinnen). Zie je welke lijn inmiddels vlak loopt of licht daalt en welke lijn daarbovenuit komt?'
      }
    },
    {
      id: 'q3',
      title: 'Opdracht 3 · Japan & Brazilië',
      primary: 'JPN',
      compare: 'BRA',
      tab: 'life',
      question:
        'Vergelijk Japan en Brazilië op levensverwachting en vruchtbaarheidscijfer. Welke combinatie verklaart de sterke vergrijzing in Japan?',
      options: [
        'Een lage levensverwachting gecombineerd met veel kinderen per vrouw.',
        'Een zeer hoge levensverwachting gecombineerd met een laag vruchtbaarheidscijfer (ver onder 2,1 kind per vrouw).',
        'Een snel stijgend geboortecijfer en een lage verstedelijkingsgraad.'
      ],
      correctIndex: 1,
      feedback: {
        ok: 'Helemaal goed! Voor een stabiele bevolking zijn gemiddeld ongeveer 2,1 kinderen per vrouw nodig (vervangingsniveau). In Japan ligt dat cijfer er ver onder, terwijl mensen juist erg oud worden. Daardoor stijgt het aandeel ouderen sterk.',
        wrong:
          'Vergrijzing ontstaat aan twee kanten: ouderen worden steeds ouder (hoge levensverwachting) én er komen tegelijk weinig jonge mensen bij (laag vruchtbaarheidscijfer, onder 2,1 kind per vrouw). Kijk links bij Japan maar eens naar beide tegelwaarden.'
      }
    }
  ];

  const GLOSSARY_ITEMS = [
    {
      term: 'Geboortecijfer (‰)',
      def: 'Het aantal levendgeborenen per 1.000 inwoners in één jaar. Een promille-teken (‰) betekent dus "per duizend".'
    },
    {
      term: 'Sterftecijfer (‰)',
      def: 'Het aantal overledenen per 1.000 inwoners in één jaar. In rijke, vergrijsde landen kan dit cijfer soms weer iets stijgen doordat er veel ouderen wonen.'
    },
    {
      term: 'Natuurlijke bevolkingsgroei',
      def: 'Geboortecijfer min sterftecijfer. Is dit positief, dan is er een geboorteoverschot; is dit negatief, dan is er een sterfteoverschot (natuurlijke krimp). Migratie telt hierbij niet mee.'
    },
    {
      term: 'Vruchtbaarheidscijfer',
      def: 'Het gemiddelde aantal kinderen dat een vrouw in haar leven krijgt. Ongeveer 2,1 kinderen per vrouw is nodig om de bevolking op lange termijn gelijk te houden (zonder migratie).'
    },
    {
      term: 'Levensverwachting',
      def: 'Hoe oud een pasgeboren baby gemiddeld wordt als de sterftecijfers van nu gelijk blijven. Goede zorg, hygiëne en voeding verhogen dit cijfer sterk.'
    },
    {
      term: 'Verstedelijkingsgraad (%)',
      def: 'Het percentage van de bevolking van een land dat in stedelijke gebieden woont.'
    },
    {
      term: 'Bevolkingsdichtheid (/km²)',
      def: 'Het gemiddelde aantal inwoners per vierkante kilometer landoppervlak. Let op: een landgemiddelde verhult grote verschillen tussen lege gebieden (bijv. woestijn) en drukke steden.'
    },
    {
      term: 'Demografisch transitiemodel (DTM)',
      def: 'Model dat laat zien hoe geboorte- en sterftecijfers veranderen als een land zich ontwikkelt: van hoog en wisselend (fase 1), via dalende sterfte en sterke groei (fase 2–3), naar laag en stabiel of krimp (fase 4–5).'
    },
    {
      term: 'Bevolkingsdiagram (piramide, granaat, urn)',
      def: 'Staafdiagram dat de bevolking per leeftijdsgroep van 5 jaar laat zien, met mannen links en vrouwen rechts. Een piramidevorm wijst op veel jongeren en snelle groei; een granaatvorm op afvlakkende groei; een urnvorm op weinig geboorten en vergrijzing.'
    },
    {
      term: 'Groene en grijze druk',
      def: 'Groene druk is het aantal jongeren (0–14 jr) per 100 mensen van werkende leeftijd (15–64 jr). Grijze druk is het aantal ouderen (65+ jr) per 100 werkenden. Samen laten ze zien hoe groot de groep is die niet zelf werkt.'
    }
  ];

  // App-status
  const state = {
    live: false,
    staticBundle: false,
    datasetYear: null,
    syncedAt: null,
    countries: [],
    byIso: new Map(),
    primaryIso: 'NLD',
    compareIso: 'NGA',
    activeTab: 'pop',
    compareVital: false,
    pinnedYear: null,
    searchQuery: '',
    regionFilter: 'ALL',
    sortKey: 'pop',
    sortDir: 'desc',
    renderToken: 0,
    pyramidToken: 0,
    pyramidYear: 2025,
    pyramidMinYear: 1960,
    pyramidMaxYear: 2025,
    pyramidPlaying: false,
    pyramidTimer: null,
    pyramidDatasets: {},
    pyramidScaleMax: 10
  };

  // DOM-referenties
  const els = {
    syncBadge: document.getElementById('syncBadge'),
    syncText: document.getElementById('syncText'),
    quickPicks: document.getElementById('quickPicks'),
    btnSwap: document.getElementById('btnSwapCountries'),
    selectPrimary: document.getElementById('selectPrimary'),
    selectCompare: document.getElementById('selectCompare'),
    profileMetaLine: document.getElementById('profileMetaLine'),
    profilePrimaryName: document.getElementById('profilePrimaryName'),
    profileCompareBadge: document.getElementById('profileCompareBadge'),
    kpiGrid: document.getElementById('kpiGrid'),
    dtmNote: document.getElementById('dtmNote'),
    chartCard: document.getElementById('chartCard'),
    chartTabs: document.getElementById('chartTabs'),
    vitalCompareWrap: document.getElementById('vitalCompareToggleWrap'),
    toggleCompareVital: document.getElementById('toggleCompareVital'),
    chartLoading: document.getElementById('chartLoading'),
    chartSourceCode: document.getElementById('chartSourceCode'),
    btnPyramidPlay: document.getElementById('btnPyramidPlay'),
    pyramidPlayIcon: document.getElementById('pyramidPlayIcon'),
    pyramidPlayLabel: document.getElementById('pyramidPlayLabel'),
    pyramidYearSlider: document.getElementById('pyramidYearSlider'),
    pyramidYearBadge: document.getElementById('pyramidYearBadge'),
    pyramidYearPresets: document.getElementById('pyramidYearPresets'),
    pyramidGrid: document.getElementById('pyramidGrid'),
    pyramidScaleNote: document.getElementById('pyramidScaleNote'),
    tableCountBadge: document.getElementById('tableCountBadge'),
    tableSearch: document.getElementById('tableSearch'),
    regionPills: document.getElementById('regionPills'),
    countriesTable: document.getElementById('countriesTable'),
    countriesTableBody: document.getElementById('countriesTableBody'),
    quizList: document.getElementById('quizList'),
    glossaryList: document.getElementById('glossaryList'),
    fallbackNotice: document.getElementById('fallbackNotice'),
    footerSyncInfo: document.getElementById('footerSyncInfo'),
    sectionPills: document.querySelectorAll('.section-pill')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function readInitialParams() {
    try {
      const p = new URLSearchParams(window.location.search);
      const land = p.get('land');
      const vergelijk = p.get('vergelijk');
      const tab = p.get('tab');
      if (land) state.primaryIso = land.trim().toUpperCase();
      if (vergelijk !== null) {
        const cleaned = vergelijk.trim().toUpperCase();
        state.compareIso = cleaned === '' || cleaned === 'NONE' || cleaned === 'GEEN' ? '' : cleaned;
      }
      if (tab && TAB_CONFIG[tab]) {
        state.activeTab = tab;
      }
    } catch (_) {
      // Negeer bij beperkte URL-omgeving
    }
  }

  function syncUrlParams() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('land', state.primaryIso);
      if (state.compareIso) {
        url.searchParams.set('vergelijk', state.compareIso);
      } else {
        url.searchParams.set('vergelijk', 'geen');
      }
      url.searchParams.set('tab', state.activeTab);
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (_) {
      // Negeer op file://
    }
  }

  function formatTime(date) {
    if (!date) return '';
    return date.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' });
  }

  function updateSyncBadge() {
    const countryOnlyCount = state.countries.filter((c) => c.iso3 !== 'WLD').length;
    if (state.staticBundle) {
      const yr = state.datasetYear || 2024;
      els.syncBadge.className = 'sync-badge is-live';
      els.syncText.textContent = `Wereldbank · ${yr}`;
      els.syncBadge.title = `Lokale open-databundel · World Bank WDI / UN WPP (CC BY 4.0) · ${countryOnlyCount} landen + wereld`;
      els.fallbackNotice.hidden = true;
      els.footerSyncInfo.textContent = `${countryOnlyCount} landen + wereld · Open data: World Bank WDI (CC BY 4.0)`;
    } else if (state.live) {
      els.syncBadge.className = 'sync-badge is-live';
      els.syncText.textContent = `Live (${formatTime(state.syncedAt)})`;
      els.syncBadge.title = `Live Wereldbank-data gesynchroniseerd om ${formatTime(state.syncedAt)}`;
      els.fallbackNotice.hidden = true;
      els.footerSyncInfo.textContent = `${state.countries.length} gebieden · Live gesynchroniseerd om ${formatTime(state.syncedAt)}`;
    } else {
      els.syncBadge.className = 'sync-badge is-offline';
      els.syncText.textContent = 'Offline dataset';
      els.syncBadge.title = `Offline voorbeelddataset (${state.countries.length} kernlanden)`;
      els.fallbackNotice.hidden = false;
      els.footerSyncInfo.textContent = `Offline fallback (${state.countries.length} kernlanden)`;
    }
  }

  function populateSelects() {
    const optionsHtml = state.countries
      .map(
        (c) =>
          `<option value="${escapeHtml(c.iso3)}">${escapeHtml(c.nameNl)}${c.iso3 === 'WLD' ? '' : ` (${escapeHtml(c.iso3)})`}</option>`
      )
      .join('');

    els.selectPrimary.innerHTML = optionsHtml;
    els.selectCompare.innerHTML = `<option value="">Geen vergelijking</option>${optionsHtml}`;

    if (!state.byIso.has(state.primaryIso)) {
      state.primaryIso = state.byIso.has('NLD') ? 'NLD' : state.countries[0].iso3;
    }
    if (state.compareIso && (!state.byIso.has(state.compareIso) || state.compareIso === state.primaryIso)) {
      state.compareIso = state.primaryIso !== 'NGA' && state.byIso.has('NGA') ? 'NGA' : '';
    }

    els.selectPrimary.value = state.primaryIso;
    els.selectCompare.value = state.compareIso;
  }

  function renderQuickPicks() {
    const available = NL.QUICK_PICKS.filter((iso) => state.byIso.has(iso));
    els.quickPicks.innerHTML = available
      .map((iso) => {
        const c = state.byIso.get(iso);
        const shortName = iso === 'WLD' ? 'Wereld' : c.nameNl;
        const cls =
          iso === state.primaryIso
            ? 'quick-pill is-primary'
            : iso === state.compareIso
              ? 'quick-pill is-compare'
              : 'quick-pill';
        return `<button type="button" class="${cls}" data-iso="${escapeHtml(iso)}">${escapeHtml(shortName)}</button>`;
      })
      .join('');

    els.quickPicks.querySelectorAll('.quick-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        setPrimaryCountry(btn.dataset.iso, false);
      });
    });
  }

  function classifyDtmPhase(country) {
    const birth = country.metrics.birth ? country.metrics.birth.value : null;
    const death = country.metrics.death ? country.metrics.death.value : null;
    const growth = country.metrics.growth ? country.metrics.growth.value : null;

    if (birth === null || death === null) {
      return {
        phase: 'Onbekend',
        short: 'Geen compleet geboorte-/sterftecijfer',
        text: `Voor ${country.nameNl} ontbreekt op dit moment een actueel geboorte- of sterftecijfer om de fase in het demografisch transitiemodel te bepalen.`
      };
    }

    const natural = birth - death;
    const natStr = `${natural > 0 ? '+' : ''}${natural.toFixed(1).replace('.', ',')} ‰`;
    const bStr = `${birth.toFixed(1).replace('.', ',')} ‰`;
    const dStr = `${death.toFixed(1).replace('.', ',')} ‰`;

    if (birth >= 33 && death >= 14) {
      return {
        phase: 'Fase 1 / 2',
        short: 'Vroege transitie',
        text: `Het geboortecijfer (${bStr}) en sterftecijfer (${dStr}) liggen beide nog hoog. Door een daling van de sterfte ontstaat een flink geboorteoverschot (${natStr}).`
      };
    }
    if (birth >= 25) {
      return {
        phase: 'Fase 2',
        short: 'Sterke bevolkingsgroei',
        text: `Het sterftecijfer (${dStr}) is al gedaald door betere zorg en voeding, terwijl het geboortecijfer (${bStr}) nog hoog blijft. Dat zorgt voor sterke natuurlijke groei (${natStr}).`
      };
    }
    if (birth >= 15 && natural >= 4) {
      return {
        phase: 'Fase 3',
        short: 'Afvlakkende groei',
        text: `Het geboortecijfer (${bStr}) daalt duidelijk richting het lagere sterftecijfer (${dStr}). De bevolking groeit nog (${natStr}), maar minder snel dan in fase 2.`
      };
    }
    if (natural < -0.1) {
      return {
        phase: 'Fase 5',
        short: 'Vergrijzing & krimp',
        text: `Het sterftecijfer (${dStr}) ligt hoger dan het geboortecijfer (${bStr}), wat zorgt voor een sterfteoverschot (${natStr}). Dit past bij een sterk vergrijsde samenleving.${growth !== null && growth > 0 ? ' De totale bevolking groeit toch nog door immigratie.' : ''}`
      };
    }
    return {
      phase: 'Fase 4',
      short: 'Laag & stabiel',
      text: `Zowel het geboortecijfer (${bStr}) als het sterftecijfer (${dStr}) ligt laag en dicht bij elkaar (natuurlijke groei: ${natStr}). De bevolking blijft vrij stabiel of groeit langzaam.`
    };
  }

  function renderProfileAndKpis() {
    const primary = state.byIso.get(state.primaryIso);
    if (!primary) return;
    const compare = state.compareIso ? state.byIso.get(state.compareIso) : null;

    els.selectPrimary.value = state.primaryIso;
    els.selectCompare.value = state.compareIso || '';
    els.btnSwap.disabled = !compare;

    els.profileMetaLine.textContent = `${primary.regionNl} · ISO ${primary.iso3}`;
    els.profilePrimaryName.textContent = primary.nameNl;

    if (compare) {
      els.profileCompareBadge.hidden = false;
      els.profileCompareBadge.innerHTML = `<span class="kpi-compare-dot" aria-hidden="true"></span> vs. ${escapeHtml(compare.nameNl)}`;
    } else {
      els.profileCompareBadge.hidden = true;
    }

    // 8 KPI-tegels
    els.kpiGrid.innerHTML = KPI_ORDER.map((key) => {
      const def = API.INDICATORS[key];
      const m = primary.metrics[key];
      const valText = m ? Chart.formatMetric(key, m.value) : '—';
      const yrText = m
        ? key === 'birth' || key === 'death'
          ? `${m.year} (per 1.000)`
          : String(m.year)
        : 'Geen data';

      let compareHtml = '';
      if (compare) {
        const cm = compare.metrics[key];
        const cVal = cm ? Chart.formatMetric(key, cm.value) : '—';
        compareHtml = `
          <div class="kpi-compare" title="${escapeHtml(compare.nameNl)}${cm ? ` (${cm.year})` : ''}">
            <span class="kpi-compare-label">
              <span class="kpi-compare-dot" aria-hidden="true"></span>
              <span>${escapeHtml(compare.iso3 === 'WLD' ? 'Wereld' : compare.nameNl)}</span>
            </span>
            <span class="kpi-compare-val">${escapeHtml(cVal)}</span>
          </div>
        `;
      }

      return `
        <div class="kpi-tile">
          <span class="kpi-label">${escapeHtml(def.label)}</span>
          <span class="kpi-value">${escapeHtml(valText)}</span>
          <span class="kpi-year">${escapeHtml(yrText)}</span>
          ${compareHtml}
        </div>
      `;
    }).join('');

    // Demografische duiding (DTM)
    const pDtm = classifyDtmPhase(primary);
    let compareDtmHtml = '';
    if (compare) {
      const cDtm = classifyDtmPhase(compare);
      compareDtmHtml = `<p><strong>Vergelijking met ${escapeHtml(compare.nameNl)}:</strong> ${escapeHtml(compare.nameNl)} past bij <strong>${escapeHtml(cDtm.phase)}</strong> (${escapeHtml(cDtm.short.toLowerCase())}). ${
        pDtm.phase === cDtm.phase
          ? 'Beide landen bevinden zich dus in een vergelijkbare demografische fase.'
          : 'De landen zitten in een verschillende fase van de demografische transitie — bekijk het verschil goed in de grafiek.'
      }</p>`;
    }

    els.dtmNote.innerHTML = `
      <div class="dtm-note-head">
        <span class="dtm-note-kicker">Demografische duiding · ${escapeHtml(primary.nameNl)}</span>
        <span class="dtm-phase-badge">${escapeHtml(pDtm.phase)}</span>
      </div>
      <p>${escapeHtml(pDtm.text)}</p>
      ${compareDtmHtml}
    `;
  }

  function updateTabUi() {
    els.chartTabs.querySelectorAll('.chart-tab').forEach((btn) => {
      const active = btn.dataset.tab === state.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const showCompareVital = state.activeTab === 'vital' && Boolean(state.compareIso);
    els.vitalCompareWrap.hidden = !showCompareVital;
    els.toggleCompareVital.checked = state.compareVital;

    const cfg = TAB_CONFIG[state.activeTab];
    els.chartSourceCode.textContent = `World Bank · ${cfg.codes.join(' & ')}`;
  }

  async function renderActiveChart() {
    const token = ++state.renderToken;
    const cfg = TAB_CONFIG[state.activeTab];
    const primary = state.byIso.get(state.primaryIso);
    if (!primary) return;

    const compare = state.compareIso ? state.byIso.get(state.compareIso) : null;
    const includeCompare =
      Boolean(compare) && (state.activeTab !== 'vital' || state.compareVital);

    const isoList = includeCompare ? [primary.iso3, compare.iso3] : [primary.iso3];

    els.chartLoading.hidden = false;
    const result = await API.loadTimeSeries(isoList, cfg.codes);
    if (token !== state.renderToken) return;
    els.chartLoading.hidden = true;

    const seriesList = [];
    if (state.activeTab === 'vital') {
      seriesList.push({
        id: 'primary-birth',
        label: `${primary.nameNl} · Geboortecijfer (‰)`,
        shortLabel: `${primary.iso3 === 'WLD' ? 'Wereld' : primary.nameNl} geb.`,
        color: Chart.COLORS.birth,
        dashed: false,
        formatKey: 'birth',
        points: result.data[primary.iso3]['SP.DYN.CBRT.IN'] || []
      });
      seriesList.push({
        id: 'primary-death',
        label: `${primary.nameNl} · Sterftecijfer (‰)`,
        shortLabel: `${primary.iso3 === 'WLD' ? 'Wereld' : primary.nameNl} sterf.`,
        color: Chart.COLORS.death,
        dashed: false,
        formatKey: 'death',
        points: result.data[primary.iso3]['SP.DYN.CDRT.IN'] || []
      });

      if (includeCompare && compare) {
        seriesList.push({
          id: 'compare-birth',
          label: `${compare.nameNl} · Geboortecijfer (‰)`,
          shortLabel: `${compare.iso3 === 'WLD' ? 'Wereld' : compare.nameNl} geb.`,
          color: Chart.COLORS.birth,
          dashed: true,
          formatKey: 'birth',
          points: result.data[compare.iso3]['SP.DYN.CBRT.IN'] || []
        });
        seriesList.push({
          id: 'compare-death',
          label: `${compare.nameNl} · Sterftecijfer (‰)`,
          shortLabel: `${compare.iso3 === 'WLD' ? 'Wereld' : compare.nameNl} sterf.`,
          color: Chart.COLORS.death,
          dashed: true,
          formatKey: 'death',
          points: result.data[compare.iso3]['SP.DYN.CDRT.IN'] || []
        });
      }
    } else {
      const code = cfg.codes[0];
      seriesList.push({
        id: 'primary',
        label: primary.nameNl,
        shortLabel: primary.iso3 === 'WLD' ? 'Wereld' : primary.nameNl,
        color: Chart.COLORS.primary,
        dashed: false,
        formatKey: cfg.formatKey,
        points: result.data[primary.iso3][code] || []
      });

      if (includeCompare && compare) {
        seriesList.push({
          id: 'compare',
          label: compare.nameNl,
          shortLabel: compare.iso3 === 'WLD' ? 'Wereld' : compare.nameNl,
          color: Chart.COLORS.compare,
          dashed: false,
          formatKey: cfg.formatKey,
          points: result.data[compare.iso3][code] || []
        });
      }
    }

    Chart.renderChart(
      els.chartCard,
      {
        mode: state.activeTab,
        yAxisNote: cfg.yAxisNote,
        seriesList
      },
      {
        getPinnedYear: () => state.pinnedYear,
        setPinnedYear: (yr) => {
          state.pinnedYear = yr;
        }
      }
    );
  }

  function renderRegionPills() {
    const present = new Set(state.countries.map((c) => c.regionId));
    const ordered = NL.REGION_ORDER.filter((r) => present.has(r));

    const pills = [
      { id: 'ALL', label: "Alle regio's" },
      ...ordered.map((r) => ({ id: r, label: NL.REGION_LABELS[r] || r }))
    ];

    els.regionPills.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="region-pill${state.regionFilter === p.id ? ' is-active' : ''}" data-region="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
      )
      .join('');

    els.regionPills.querySelectorAll('.region-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.regionFilter = btn.dataset.region;
        renderRegionPills();
        renderTable();
      });
    });
  }

  function getFilteredAndSortedCountries() {
    const q = state.searchQuery.trim().toLowerCase();
    const filtered = state.countries.filter((c) => {
      if (state.regionFilter !== 'ALL' && c.regionId !== state.regionFilter) {
        return false;
      }
      if (!q) return true;
      return (
        c.nameNl.toLowerCase().includes(q) ||
        c.nameEn.toLowerCase().includes(q) ||
        c.iso3.toLowerCase().includes(q)
      );
    });

    const dir = state.sortDir === 'asc' ? 1 : -1;
    filtered.sort((a, b) => {
      if (state.sortKey === 'nameNl') {
        return a.nameNl.localeCompare(b.nameNl, 'nl') * dir;
      }
      const va = a.metrics[state.sortKey] ? a.metrics[state.sortKey].value : null;
      const vb = b.metrics[state.sortKey] ? b.metrics[state.sortKey].value : null;
      if (va === null && vb === null) return a.nameNl.localeCompare(b.nameNl, 'nl');
      if (va === null) return 1;
      if (vb === null) return -1;
      return (va - vb) * dir;
    });

    return filtered;
  }

  function updateSortHeaders() {
    els.countriesTable.querySelectorAll('.sort-btn').forEach((btn) => {
      const isSorted = btn.dataset.sort === state.sortKey;
      btn.classList.toggle('is-sorted', isSorted);
      const arrow = btn.querySelector('.sort-arrow');
      if (arrow) {
        arrow.textContent = isSorted ? (state.sortDir === 'asc' ? '▲' : '▼') : '↕';
      }
    });
  }

  function renderTable() {
    const rows = getFilteredAndSortedCountries();
    const countryOnlyCount = state.countries.filter((c) => c.iso3 !== 'WLD').length;
    els.tableCountBadge.textContent =
      rows.length === state.countries.length
        ? `${countryOnlyCount} landen + wereld`
        : `${rows.length} van ${state.countries.length} zichtbaar`;

    updateSortHeaders();

    if (rows.length === 0) {
      els.countriesTableBody.innerHTML =
        '<tr><td colspan="10" class="table-empty-cell">Geen landen gevonden voor deze zoekterm of regio.</td></tr>';
      return;
    }

    els.countriesTableBody.innerHTML = rows
      .map((c) => {
        const isPrimary = c.iso3 === state.primaryIso;
        const isCompare = c.iso3 === state.compareIso;
        const trClass = isPrimary
          ? 'is-primary-row'
          : isCompare
            ? 'is-compare-row'
            : '';

        const actionHtml = isPrimary
          ? '<span class="row-primary-pill">Hoofdland</span>'
          : `<button type="button" class="row-compare-btn${isCompare ? ' is-active' : ''}" data-compare-iso="${escapeHtml(c.iso3)}">${isCompare ? 'Gekozen' : 'Vergelijk'}</button>`;

        const cells = KPI_ORDER.map((k) => {
          const m = c.metrics[k];
          return `<td>${escapeHtml(m ? Chart.formatMetric(k, m.value) : '—')}</td>`;
        }).join('');

        return `
          <tr class="${trClass}" data-iso="${escapeHtml(c.iso3)}">
            <td class="cell-country">
              <div class="country-cell-main">
                <span>${escapeHtml(c.nameNl)}</span>
                <span class="iso-tag">${escapeHtml(c.iso3)}</span>
              </div>
              <div class="country-cell-sub">${escapeHtml(c.regionNl)}</div>
            </td>
            ${cells}
            <td class="cell-action">${actionHtml}</td>
          </tr>
        `;
      })
      .join('');

    els.countriesTableBody.querySelectorAll('tr[data-iso]').forEach((tr) => {
      tr.addEventListener('click', (e) => {
        const compareBtn = e.target.closest('.row-compare-btn');
        if (compareBtn) {
          e.stopPropagation();
          const targetIso = compareBtn.dataset.compareIso;
          setCompareCountry(state.compareIso === targetIso ? '' : targetIso, true);
          return;
        }
        setPrimaryCountry(tr.dataset.iso, true);
      });
    });
  }

  function renderQuiz() {
    els.quizList.innerHTML = QUIZ_QUESTIONS.map((q) => {
      const opts = q.options
        .map(
          (opt, idx) =>
            `<button type="button" class="quiz-opt-btn" data-q="${escapeHtml(q.id)}" data-idx="${idx}">${escapeHtml(opt)}</button>`
        )
        .join('');

      return `
        <article class="quiz-item" data-quiz-id="${escapeHtml(q.id)}">
          <div class="quiz-item-top">
            <span class="quiz-num">${escapeHtml(q.title)}</span>
            <button type="button" class="quiz-load-btn" data-primary="${escapeHtml(q.primary)}" data-compare="${escapeHtml(q.compare)}" data-tab="${escapeHtml(q.tab)}">
              Laad deze landen in de grafiek &uarr;
            </button>
          </div>
          <p class="quiz-question">${escapeHtml(q.question)}</p>
          <div class="quiz-options">${opts}</div>
          <div class="quiz-feedback" hidden></div>
        </article>
      `;
    }).join('');

    els.quizList.querySelectorAll('.quiz-load-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.primaryIso = state.byIso.has(btn.dataset.primary) ? btn.dataset.primary : state.primaryIso;
        state.compareIso = state.byIso.has(btn.dataset.compare) ? btn.dataset.compare : '';
        state.activeTab = btn.dataset.tab;
        if (state.activeTab === 'vital' && state.compareIso) {
          state.compareVital = true;
        }
        state.pinnedYear = null;
        refreshAll(true);
      });
    });

    els.quizList.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = QUIZ_QUESTIONS.find((item) => item.id === btn.dataset.q);
        if (!q) return;
        const chosen = Number(btn.dataset.idx);
        const card = btn.closest('.quiz-item');
        const feedback = card.querySelector('.quiz-feedback');
        card.querySelectorAll('.quiz-opt-btn').forEach((b, i) => {
          b.classList.remove('is-correct', 'is-wrong');
          if (i === chosen) {
            b.classList.add(chosen === q.correctIndex ? 'is-correct' : 'is-wrong');
          }
          if (i === q.correctIndex && chosen !== q.correctIndex) {
            b.classList.add('is-correct');
          }
        });
        const isCorrect = chosen === q.correctIndex;
        feedback.hidden = false;
        feedback.className = `quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}`;
        feedback.textContent = isCorrect ? q.feedback.ok : q.feedback.wrong;
      });
    });
  }

  function renderGlossary() {
    els.glossaryList.innerHTML = GLOSSARY_ITEMS.map(
      (item, idx) => `
        <details class="glossary-item"${idx === 0 ? ' open' : ''}>
          <summary>${escapeHtml(item.term)}</summary>
          <p class="glossary-def">${escapeHtml(item.def)}</p>
        </details>
      `
    ).join('');
  }

  function scrollToCompare() {
    els.sectionPills.forEach((p) => {
      p.classList.toggle('is-active', p.getAttribute('href') === '#vergelijken');
    });
    const el = document.getElementById('vergelijken');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function setPrimaryCountry(iso, shouldScroll) {
    if (!state.byIso.has(iso)) return;
    if (iso === state.compareIso) {
      // Wissel om in plaats van twee keer hetzelfde land te tonen
      state.compareIso = state.primaryIso;
    }
    state.primaryIso = iso;
    refreshAll(shouldScroll);
  }

  function setCompareCountry(iso, shouldScroll) {
    if (iso && (!state.byIso.has(iso) || iso === state.primaryIso)) return;
    state.compareIso = iso;
    refreshAll(shouldScroll);
  }

  function refreshAll(shouldScroll) {
    renderQuickPicks();
    renderProfileAndKpis();
    updateTabUi();
    renderTable();
    syncUrlParams();
    renderActiveChart();
    loadAndRenderPyramids();
    if (shouldScroll) scrollToCompare();
  }

  // =========================================================================
  // Bevolkingsdiagram (leeftijdsopbouw per 5-jaarsgroep, 1960–heden)
  // =========================================================================

  function pickClosestYear(years, target) {
    if (!years || years.length === 0) return null;
    if (years.includes(target)) return target;
    let best = years[0];
    let bestDist = Math.abs(years[0] - target);
    for (let i = 1; i < years.length; i++) {
      const d = Math.abs(years[i] - target);
      if (d < bestDist) {
        bestDist = d;
        best = years[i];
      }
    }
    return best;
  }

  function updatePyramidControlsUi() {
    if (!els.pyramidYearSlider || !els.pyramidYearBadge) return;
    els.pyramidYearSlider.min = String(state.pyramidMinYear);
    els.pyramidYearSlider.max = String(state.pyramidMaxYear);
    els.pyramidYearSlider.value = String(state.pyramidYear);
    els.pyramidYearBadge.textContent = String(state.pyramidYear);

    if (els.btnPyramidPlay) {
      els.btnPyramidPlay.classList.toggle('is-playing', state.pyramidPlaying);
      els.btnPyramidPlay.setAttribute('aria-pressed', String(state.pyramidPlaying));
      els.pyramidPlayIcon.innerHTML = state.pyramidPlaying ? '&#10074;&#10074;' : '&#9654;';
      els.pyramidPlayLabel.textContent = state.pyramidPlaying ? 'Pauzeren' : 'Afspelen';
    }

    if (els.pyramidYearPresets) {
      els.pyramidYearPresets.querySelectorAll('.pyr-preset-btn').forEach((btn) => {
        const raw = btn.dataset.pyrYear;
        const target = raw === 'latest' ? state.pyramidMaxYear : Number(raw);
        if (raw === 'latest') {
          btn.textContent = String(state.pyramidMaxYear);
        }
        btn.classList.toggle('is-active', target === state.pyramidYear);
      });
    }
  }

  function stopPyramidPlayback() {
    if (state.pyramidTimer) {
      clearInterval(state.pyramidTimer);
      state.pyramidTimer = null;
    }
    state.pyramidPlaying = false;
    updatePyramidControlsUi();
  }

  function togglePyramidPlayback() {
    if (state.pyramidPlaying) {
      stopPyramidPlayback();
      return;
    }
    if (state.pyramidYear >= state.pyramidMaxYear) {
      state.pyramidYear = state.pyramidMinYear;
    }
    state.pyramidPlaying = true;
    updatePyramidControlsUi();
    renderPyramidPanels();

    state.pyramidTimer = setInterval(() => {
      if (state.pyramidYear >= state.pyramidMaxYear) {
        stopPyramidPlayback();
        return;
      }
      state.pyramidYear += 1;
      updatePyramidControlsUi();
      renderPyramidPanels();
    }, 160);
  }

  async function loadAndRenderPyramids() {
    if (!els.pyramidGrid || !Pyramid) return;
    const token = ++state.pyramidToken;
    const primary = state.byIso.get(state.primaryIso);
    if (!primary) return;
    const compare = state.compareIso ? state.byIso.get(state.compareIso) : null;
    const targets = compare ? [primary, compare] : [primary];

    els.pyramidGrid.className = `pyramid-grid ${compare ? 'is-dual' : 'is-single'}`;
    els.pyramidGrid.innerHTML = targets
      .map(
        (c, idx) => `
          <div class="pyramid-panel${idx === 1 ? ' is-compare' : ''}">
            <div class="pyramid-panel-head">
              <h3 class="pyramid-country-title">
                <span class="label-dot ${idx === 1 ? 'label-dot-compare' : 'label-dot-primary'}" aria-hidden="true"></span>
                <span>${escapeHtml(c.nameNl)}</span>
              </h3>
            </div>
            <div class="pyramid-svg-wrap">
              <div class="chart-loading">
                <span class="spinner" aria-hidden="true"></span>
                <span>Leeftijdsopbouw ophalen…</span>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    const results = [];
    for (let i = 0; i < targets.length; i++) {
      const ds = await API.loadPyramidData(targets[i].iso3);
      if (token !== state.pyramidToken) return;
      results.push(ds);
    }

    const newMap = {};
    let minY = Infinity;
    let maxY = -Infinity;
    let allYearsMax = 0;

    results.forEach((ds, idx) => {
      const iso = targets[idx].iso3;
      newMap[iso] = ds;
      if (ds && ds.years && ds.years.length > 0) {
        minY = Math.min(minY, ds.years[0]);
        maxY = Math.max(maxY, ds.years[ds.years.length - 1]);
        ds.years.forEach((yr) => {
          const groups = ds.byYear[yr] || [];
          groups.forEach((g) => {
            if (g.male > allYearsMax) allYearsMax = g.male;
            if (g.female > allYearsMax) allYearsMax = g.female;
          });
        });
      }
    });

    state.pyramidDatasets = newMap;
    state.pyramidScaleMax =
      allYearsMax > 0 ? Pyramid.computeNiceMaxPct(allYearsMax * 1.05) : 10;
    if (Number.isFinite(minY) && Number.isFinite(maxY)) {
      state.pyramidMinYear = minY;
      state.pyramidMaxYear = maxY;
      if (state.pyramidYear < minY || state.pyramidYear > maxY) {
        state.pyramidYear = maxY;
      }
    }

    updatePyramidControlsUi();
    renderPyramidPanels();
  }

  function renderPyramidPanels() {
    if (!els.pyramidGrid || !Pyramid) return;
    const primary = state.byIso.get(state.primaryIso);
    if (!primary) return;
    const compare = state.compareIso ? state.byIso.get(state.compareIso) : null;
    const targets = compare ? [primary, compare] : [primary];

    const resolved = targets.map((c) => {
      const ds = state.pyramidDatasets[c.iso3];
      const yr = ds ? pickClosestYear(ds.years, state.pyramidYear) : null;
      const groups = ds && yr !== null ? ds.byYear[yr] : [];
      return { country: c, ds, year: yr, groups };
    });

    const scaleMax = state.pyramidScaleMax || 10;
    if (els.pyramidScaleNote) {
      els.pyramidScaleNote.textContent = compare
        ? `Vaste gelijke schaal (${state.pyramidMinYear}–${state.pyramidMaxYear}: 0–${scaleMax}%) · % van totale bevolking`
        : `Vaste schaal (${state.pyramidMinYear}–${state.pyramidMaxYear}: 0–${scaleMax}%) · % van totale bevolking`;
    }

    els.pyramidGrid.className = `pyramid-grid ${compare ? 'is-dual' : 'is-single'}`;
    els.pyramidGrid.innerHTML = resolved
      .map((item, idx) => {
        const stats = Pyramid.analyzeStructure(item.groups);
        const isComp = idx === 1;
        const yrText = item.year !== null ? String(item.year) : '—';
        const hasFallback = item.ds && item.ds.live === false;

        return `
          <article class="pyramid-panel${isComp ? ' is-compare' : ''}" data-pyr-idx="${idx}">
            <div class="pyramid-panel-head">
              <h3 class="pyramid-country-title">
                <span class="label-dot ${isComp ? 'label-dot-compare' : 'label-dot-primary'}" aria-hidden="true"></span>
                <span>${escapeHtml(item.country.nameNl)}</span>
                <span class="pyramid-country-year">${escapeHtml(yrText)}${hasFallback ? ' · voorbeeld' : ''}</span>
              </h3>
              <span class="pyramid-shape-badge shape-${escapeHtml(stats.shapeKey)}">${escapeHtml(stats.shape)}</span>
            </div>

            <div class="pyramid-svg-wrap">
              <svg class="pyramid-svg" viewBox="0 0 480 355" role="img"></svg>
            </div>

            <div class="pyramid-hover-bar" id="pyrHover${idx}">
              <span>Wijs een leeftijdsbalk aan voor exacte percentages.</span>
            </div>

            <div class="pyramid-stats-row">
              <div class="pyramid-stat-box">
                <span class="pyramid-stat-label">Jongeren (0–14)</span>
                <span class="pyramid-stat-val">${escapeHtml(Pyramid.fmtPct(stats.youngPct, 1))}%</span>
                <span class="pyramid-stat-sub">Groene druk: ${escapeHtml(Pyramid.fmtPct(stats.greenPressure, 0))}</span>
              </div>
              <div class="pyramid-stat-box">
                <span class="pyramid-stat-label">Werkenden (15–64)</span>
                <span class="pyramid-stat-val">${escapeHtml(Pyramid.fmtPct(stats.workingPct, 1))}%</span>
                <span class="pyramid-stat-sub">Beroepsgroep</span>
              </div>
              <div class="pyramid-stat-box">
                <span class="pyramid-stat-label">Ouderen (65+)</span>
                <span class="pyramid-stat-val">${escapeHtml(Pyramid.fmtPct(stats.oldPct, 1))}%</span>
                <span class="pyramid-stat-sub">Grijze druk: ${escapeHtml(Pyramid.fmtPct(stats.greyPressure, 0))}</span>
              </div>
            </div>

            <p class="pyramid-summary-text">${escapeHtml(stats.summary)}</p>
          </article>
        `;
      })
      .join('');

    resolved.forEach((item, idx) => {
      const panel = els.pyramidGrid.querySelector(`[data-pyr-idx="${idx}"]`);
      if (!panel) return;
      const svg = panel.querySelector('.pyramid-svg');
      const hoverBar = panel.querySelector(`#pyrHover${idx}`);

      Pyramid.renderPyramid(svg, {
        countryName: item.country.nameNl,
        year: item.year !== null ? item.year : state.pyramidYear,
        groups: item.groups,
        maxBarPct: scaleMax,
        totalPop: item.country.metrics.pop ? item.country.metrics.pop.value : null,
        onHoverGroup: (info) => {
          if (!hoverBar) return;
          if (!info) {
            hoverBar.innerHTML = '<span>Wijs een leeftijdsbalk aan voor exacte percentages.</span>';
            return;
          }
          hoverBar.innerHTML = `
            <span><strong>${escapeHtml(info.label)} jaar</strong></span>
            <span>
              <span class="pyr-hover-male">Mannen: ${escapeHtml(Pyramid.fmtPct(info.male, 2))}%</span>
              &nbsp;·&nbsp;
              <span class="pyr-hover-female">Vrouwen: ${escapeHtml(Pyramid.fmtPct(info.female, 2))}%</span>
              &nbsp;·&nbsp;
              <strong>Totaal: ${escapeHtml(Pyramid.fmtPct(info.total, 2))}%</strong>
            </span>
          `;
        }
      });
    });
  }

  function bindEvents() {
    els.selectPrimary.addEventListener('change', () => {
      setPrimaryCountry(els.selectPrimary.value, false);
    });

    els.selectCompare.addEventListener('change', () => {
      setCompareCountry(els.selectCompare.value, false);
    });

    els.btnSwap.addEventListener('click', () => {
      if (!state.compareIso) return;
      const tmp = state.primaryIso;
      state.primaryIso = state.compareIso;
      state.compareIso = tmp;
      refreshAll(false);
    });

    els.chartTabs.querySelectorAll('.chart-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        updateTabUi();
        syncUrlParams();
        renderActiveChart();
      });
    });

    els.toggleCompareVital.addEventListener('change', () => {
      state.compareVital = els.toggleCompareVital.checked;
      renderActiveChart();
    });

    els.tableSearch.addEventListener('input', () => {
      state.searchQuery = els.tableSearch.value;
      renderTable();
    });

    els.countriesTable.querySelectorAll('.sort-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.sort;
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          state.sortKey = key;
          state.sortDir = key === 'nameNl' ? 'asc' : 'desc';
        }
        renderTable();
      });
    });

    // Actieve sectie-pil bij klikken
    els.sectionPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        els.sectionPills.forEach((p) => p.classList.remove('is-active'));
        pill.classList.add('is-active');
      });
    });

    // Bediening bevolkingsdiagram (tijdbalk, afspelen, presets)
    if (els.btnPyramidPlay) {
      els.btnPyramidPlay.addEventListener('click', togglePyramidPlayback);
    }

    if (els.pyramidYearSlider) {
      els.pyramidYearSlider.addEventListener('input', () => {
        if (state.pyramidPlaying) stopPyramidPlayback();
        state.pyramidYear = Number(els.pyramidYearSlider.value);
        updatePyramidControlsUi();
        renderPyramidPanels();
      });
    }

    if (els.pyramidYearPresets) {
      els.pyramidYearPresets.querySelectorAll('.pyr-preset-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (state.pyramidPlaying) stopPyramidPlayback();
          const raw = btn.dataset.pyrYear;
          state.pyramidYear =
            raw === 'latest'
              ? state.pyramidMaxYear
              : Math.max(state.pyramidMinYear, Math.min(state.pyramidMaxYear, Number(raw)));
          updatePyramidControlsUi();
          renderPyramidPanels();
        });
      });
    }
  }

  async function init() {
    readInitialParams();
    renderQuiz();
    renderGlossary();
    bindEvents();

    const snapshot = await API.loadWorldSnapshot();
    state.live = snapshot.live;
    state.staticBundle = Boolean(snapshot.staticBundle);
    state.datasetYear = snapshot.datasetYear || null;
    state.syncedAt = snapshot.syncedAt;
    state.countries = snapshot.countries;
    state.byIso = snapshot.byIso;

    updateSyncBadge();
    populateSelects();
    renderRegionPills();
    refreshAll(false);
  }

  init();
})();
