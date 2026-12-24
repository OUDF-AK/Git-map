/* ==========================================================================
   js/quiz.js — Formatieve oefenmodule voor Loop van de rivier (3D)
   Klas 2 havo/vwo · H2 Van de bergen naar de zee · ak-oudf.nl
   Tab 1: Begripsvragen (6 meerkeuzevragen, Kennis → Inzicht → Toepassing)
   Tab 2: Rekenen: Verval & Verhang (5 opdrachten bij het hoogteprofiel)
   ========================================================================== */

(function () {
  'use strict';

  // =========================================================================
  // 1. Begripsvragen (6 vragen, 3 opties)
  // =========================================================================
  const QUESTIONS = [
    {
      level: 'kennis',
      levelLabel: 'Kennis · Bovenloop',
      topic: 'V-dal & diepte-erosie',
      question: 'Waarom schuurt de Rijn in de Zwitserse Alpen een smal, steil V-dal uit?',
      options: [
        'Door het grote verhang stroomt het water heel snel en overheerst diepte-erosie.',
        'Door het vlakke terrein zet het water vooral zware kleilagen langs de oevers af.',
        'Door de lage temperatuur bevriest de hele rivier en breekt het dal vanzelf open.'
      ],
      correct: 0,
      feedbackCorrect:
        'Klopt! In de bovenloop is het verhang groot (hoogteverschil per kilometer). Daardoor stroomt het water snel en schuren meegesleurde keien en grind de bodem diep uit (diepte-erosie).',
      feedbackWrong: [
        '',
        'Klei bezinkt juist pas in de vlakke benedenloop (Nederland), waar de stroomsnelheid laag is. In de steile Alpen heeft het water veel kracht en schuurt het de bodem uit.',
        'Een U-dal ontstaat door een bewegende gletsjer, maar een smal V-dal wordt uitgeschuurd door snelstromend rivierwater met veel diepte-erosie.'
      ],
      viewLabel: 'Bovenloop (V-dal)',
      sectionIdx: 1,
      progress: 0.11,
      channelized: null,
      month: null
    },
    {
      level: 'kennis',
      levelLabel: 'Kennis · Stroomgebied',
      topic: 'Stroomgebied & zijrivieren',
      question: 'Wat wordt bedoeld met het stroomgebied van de Rijn?',
      options: [
        'Alleen het stuk rivier tussen Lobith en de monding in de Noordzee.',
        'Het hele gebied waaruit regen- en smeltwater via hoofdrivier en zijrivieren naar de Rijn stroomt.',
        'De smalle strook uiterwaarden tussen de zomerdijk en de winterdijk.'
      ],
      correct: 1,
      feedbackCorrect:
        'Precies! Een stroomgebied omvat het hele bekken — van de Alpen tot de Noordzee — inclusief alle beken en zijrivieren (zoals Aare, Main en Moezel) die water aanvoeren.',
      feedbackWrong: [
        'Dat is alleen de benedenloop in Nederland. Het stroomgebied is veel groter en loopt van Zwitserland via Duitsland naar de Noordzee.',
        '',
        'De uiterwaarden horen bij het rivierdal in de benedenloop en lopen onder bij hoogwater, maar vormen slechts een heel klein deel van het totale stroomgebied.'
      ],
      viewLabel: 'Overzicht stroomgebied',
      sectionIdx: 0,
      progress: 0.02,
      channelized: null,
      month: null
    },
    {
      level: 'inzicht',
      levelLabel: 'Inzicht · Middenloop',
      topic: 'Meanders & oevers',
      question: 'Aan welke kant van een meander (rivierbocht) slijt de oever het snelst af, en waarom?',
      options: [
        'Aan de binnenbocht (glij-oever), omdat daar veel zand blijft liggen.',
        'Aan beide kanten even snel, omdat de rivier daar helemaal recht stroomt.',
        'Aan de buitenbocht (stootoever), omdat het water daar het snelst stroomt.'
      ],
      correct: 2,
      feedbackCorrect:
        'Helemaal goed! De snelste stroomdraad wordt naar de buitenbocht geduwd (stootoever), waardoor erosie daar overheerst. In de luwe binnenbocht (glij-oever) stroomt het water trager en bezinkt juist zand.',
      feedbackWrong: [
        'In de binnenbocht (glij-oever) stroomt het water juist langzaam, waardoor sedimentatie (zandafzetting) ontstaat in plaats van erosie.',
        'In een bocht is de stroomsnelheid niet gelijk: door de bochtwerking drukt het snelste water tegen de buitenbocht aan.',
        ''
      ],
      viewLabel: 'Middenloop (meanders)',
      sectionIdx: 2,
      progress: 0.44,
      channelized: null,
      month: null
    },
    {
      level: 'inzicht',
      levelLabel: 'Inzicht · Lengteprofiel',
      topic: 'Korrelsortering & sedimentatie',
      question:
        'Waarom liggen er in de Alpen grote keien en grof grind op de rivierbodem, en in Nederland vooral fijn zand en klei?',
      options: [
        'Richting zee daalt het verhang en de stroomsnelheid, waardoor zwaar materiaal eerst bezinkt en fijn slib het verst meegaat.',
        'In Nederland bestaat het gebergte onder de rivier vooral uit heel zachte klei die vanzelf naar boven drijft.',
        'De rivier vervoert in de benedenloop sneller water, waardoor grote keien daar fijngemalen worden tot klei.'
      ],
      correct: 0,
      feedbackCorrect:
        'Uitstekend verband gelegd! Groot verhang → hoge stroomsnelheid → zwaar transport. Zodra de rivier richting zee vlakker en trager wordt, bezinken keien en grind eerst, daarna zand en pas helemaal in de delta klei en slib.',
      feedbackWrong: [
        '',
        'Die kleilagen in Nederland zijn juist door de rivier zelf afgezet (sedimentatie) nadat de stroomsnelheid sterk was afgenomen.',
        'In de vlakke benedenloop stroomt de rivier juist trager dan in de bergen. Keien komen daar helemaal niet aan omdat ze al eerder zijn blijven liggen.'
      ],
      viewLabel: 'Lengteprofiel & lagen',
      sectionIdx: 4,
      progress: 0.46,
      channelized: null,
      month: null
    },
    {
      level: 'toepassing',
      levelLabel: 'Toepassing · 3D-model',
      topic: 'Natuurlijke delta vs. Gekanaliseerd',
      question:
        'Schakel bij de benedenloop over op ‘Gekanaliseerd’. Welk gevolg heeft het rechttrekken en strak bedijken van de rivier bij veel neerslag?',
      options: [
        'Het water krijgt meer ruimte om in de uiterwaarden weg te zakken, waardoor het peil nauwelijks stijgt.',
        'De rivier wordt korter met een groter verhang en hogere stroomsnelheid, wat leidt tot een snellere piekafvoer.',
        'De rivier zet veel meer vruchtbare klei af in de polders, waardoor de bodemdaling stopt.'
      ],
      correct: 1,
      feedbackCorrect:
        'Goed toegepast! Door meanders weg te halen en dijken dicht op de geul te zetten, verdwijnt bergingsruimte en stroomt water sneller door. Het gevolg is een hogere piekafvoer tegen de dijken en grotere kans op hoogwaterproblemen.',
      feedbackWrong: [
        'Bij kanalisatie verdwijnen juist de brede uiterwaarden waar water tijdelijk kan worden opgevangen. Dat geeft meer hoogwaterdruk, niet minder.',
        '',
        'Omdat het water strak tussen dijken naar zee wordt gejaagd, spoelt vruchtbaar slib direct de Noordzee in. Door bemaling klinkt het land juist verder in (bodemdaling).'
      ],
      viewLabel: 'Gekanaliseerde benedenloop',
      sectionIdx: 3,
      progress: 0.82,
      channelized: true,
      month: null
    },
    {
      level: 'toepassing',
      levelLabel: 'Toepassing · Seizoensregime',
      topic: 'Gemengde rivier (januari vs. juni)',
      question:
        'Vergelijk in het 3D-model het regime in januari en juni. Waarom valt de Rijn zelden helemaal droog en is hij geschikt voor scheepvaart?',
      options: [
        'Er valt in elk seizoen evenveel sneeuw in Nederland, waardoor het waterpeil het hele jaar gelijk blijft.',
        'De Noordzee pompt elke maand extra zout water terug richting Zwitserland.',
        'De Rijn is een gemengde rivier: in de zomer voedt smeltwater uit de Alpen de stroom, in de winter regenwater uit het laagland.'
      ],
      correct: 2,
      feedbackCorrect:
        'Knap gezien! Die combinatie van gletsjer-/sneeuwsmelt (piek in voorjaar/zomer) en regenwater uit het heuvelland (piek in herfst/winter) zorgt voor een relatief gelijkmatige afvoer gedurende het jaar.',
      feedbackWrong: [
        'In Nederland valt in de zomer nauwelijks sneeuw en is de verdamping juist hoog. De zomerafvoer komt vooral uit smeltwater in de Alpen.',
        'Zeewater dringt alleen in het uiterste kustgebied iets binnen bij vloed en storm; dat verklaart niet de hoge waterstand stroomopwaarts in Duitsland en Zwitserland.',
        ''
      ],
      viewLabel: 'Regime (juni)',
      sectionIdx: 5,
      progress: 0.36,
      channelized: null,
      month: 5
    }
  ];

  // =========================================================================
  // 2. Hoogteprofiel-meetstations & Rekenopdrachten (Verval & Verhang)
  // =========================================================================
  const STATIONS = [
    { id: 'bron',      label: 'Bron',      sub: 'Alpen',      km: 0,    elev: 2345, lx: 4,   ly: -14, anchor: 'start'  },
    { id: 'chur',      label: 'Chur',      sub: 'V-dal',      km: 100,  elev: 595,  lx: 10,  ly: -10, anchor: 'start'  },
    { id: 'bazel',     label: 'Bazel',     sub: 'grens CH/D', km: 380,  elev: 245,  lx: 0,   ly: -14, anchor: 'middle' },
    { id: 'bonn',      label: 'Bonn',      sub: 'middenloop', km: 780,  elev: 45,   lx: 0,   ly: -14, anchor: 'middle' },
    { id: 'lobith',    label: 'Lobith',    sub: 'grens D/NL', km: 900,  elev: 12,   lx: 0,   ly: -14, anchor: 'middle' },
    { id: 'rotterdam', label: 'Rotterdam', sub: 'delta',      km: 1200, elev: 0,    lx: -4,  ly: -14, anchor: 'end'    }
  ];
  const MOUTH_POINT = { id: 'monding', label: 'Monding', sub: 'Noordzee', km: 1233, elev: 0 };

  const CALC_TASKS = [
    {
      type: 'calc',
      level: 'kennis',
      levelLabel: 'Opdracht 1 · Bovenloop',
      topic: 'Bron → Chur',
      fromId: 'bron',
      toId: 'chur',
      prompt: 'Lees de Bron en Chur af in het hoogteprofiel. Bereken het verval en het gemiddelde verhang in de bovenloop.',
      hint: 'Verval = 2.345 m − 595 m. De afstand tussen km 0 en km 100 is 100 km. Deel het verval door 100 km.',
      fields: [
        { key: 'verval', label: 'Verval (Δh)', unit: 'm', expected: 1750, tol: 1, placeholder: 'bijv. 1750' },
        { key: 'verhang', label: 'Verhang', unit: 'm/km', expected: 17.5, tol: 0.05, placeholder: 'bijv. 17,5' }
      ],
      worked: 'Verval = 2.345 − 595 = 1.750 m  |  Afstand = 100 − 0 = 100 km  |  Verhang = 1.750 ÷ 100 = 17,5 m/km',
      explanation: 'Sterk verhang! Daarom stroomt het water in de Alpen razendsnel en schuurt de Rijn een diep V-dal uit.',
      viewLabel: 'Bovenloop (V-dal)',
      sectionIdx: 1,
      progress: 0.11,
      channelized: null
    },
    {
      type: 'calc',
      level: 'inzicht',
      levelLabel: 'Opdracht 2 · Middenloop',
      topic: 'Bazel → Bonn',
      fromId: 'bazel',
      toId: 'bonn',
      prompt: 'Bereken nu voor de middenloop (Bazel tot Bonn) eerst de afstand, daarna het verval en tot slot het gemiddelde verhang.',
      hint: 'Afstand = 780 − 380 km. Verval = 245 − 45 m. Verhang = verval ÷ afstand.',
      fields: [
        { key: 'afstand', label: 'Afstand (Δkm)', unit: 'km', expected: 400, tol: 1, placeholder: 'bijv. 400' },
        { key: 'verval', label: 'Verval (Δh)', unit: 'm', expected: 200, tol: 1, placeholder: 'bijv. 200' },
        { key: 'verhang', label: 'Verhang', unit: 'm/km', expected: 0.5, tol: 0.01, placeholder: 'bijv. 0,5' }
      ],
      worked: 'Afstand = 780 − 380 = 400 km  |  Verval = 245 − 45 = 200 m  |  Verhang = 200 ÷ 400 = 0,5 m/km (50 cm/km)',
      explanation: 'Het verhang is hier 35× kleiner dan in de bovenloop! De rivier stroomt rustiger en begint flink te meanderen.',
      viewLabel: 'Middenloop (meanders)',
      sectionIdx: 2,
      progress: 0.44,
      channelized: null
    },
    {
      type: 'calc',
      level: 'inzicht',
      levelLabel: 'Opdracht 3 · Benedenloop',
      topic: 'Lobith → Rotterdam',
      fromId: 'lobith',
      toId: 'rotterdam',
      prompt: 'Tussen Lobith (km 900) en Rotterdam (km 1.200) ligt 300 km rivier. Bereken het verval en het verhang in m/km én in cm/km.',
      hint: 'Verval = 12 − 0 m. Deel 12 m door 300 km voor m/km, en vermenigvuldig dat getal met 100 om cm/km te krijgen.',
      fields: [
        { key: 'verval', label: 'Verval (Δh)', unit: 'm', expected: 12, tol: 0.5, placeholder: 'bijv. 12' },
        { key: 'verhangM', label: 'Verhang (m/km)', unit: 'm/km', expected: 0.04, tol: 0.005, placeholder: 'bijv. 0,04' },
        { key: 'verhangCm', label: 'Verhang (cm/km)', unit: 'cm/km', expected: 4, tol: 0.2, placeholder: 'bijv. 4' }
      ],
      worked: 'Afstand = 1.200 − 900 = 300 km  |  Verval = 12 − 0 = 12 m  |  Verhang = 12 ÷ 300 = 0,04 m/km = 4 cm/km',
      explanation: 'In Nederland zakt de Rijn nog maar 4 centimeter per kilometer! Daarom is de stroomsnelheid laag en overheerst sedimentatie.',
      viewLabel: 'Benedenloop (delta)',
      sectionIdx: 3,
      progress: 0.82,
      channelized: false
    },
    {
      type: 'calc',
      level: 'toepassing',
      levelLabel: 'Opdracht 4 · Hele Rijn',
      topic: 'Bron → Monding (Noordzee)',
      fromId: 'bron',
      toId: 'monding',
      prompt: 'Bekijk de hele Rijn van de bron (km 0, 2.345 m) tot de monding in de Noordzee (km 1.233, 0 m). Bereken het totale verval en het gemiddelde verhang (rond af op 1 decimaal).',
      hint: 'Totaal verval = 2.345 − 0 m. Deel dat door 1.233 km en rond je antwoord af op één cijfer achter de komma.',
      fields: [
        { key: 'verval', label: 'Totaal verval', unit: 'm', expected: 2345, tol: 1, placeholder: 'bijv. 2345' },
        { key: 'verhang', label: 'Gem. verhang (1 dec.)', unit: 'm/km', expected: 1.9, tol: 0.05, placeholder: 'bijv. 1,9' }
      ],
      worked: 'Totaal verval = 2.345 − 0 = 2.345 m  |  Afstand = 1.233 km  |  Gem. verhang = 2.345 ÷ 1.233 ≈ 1,90 m/km → 1,9 m/km',
      explanation: 'Let op het verschil tussen gemiddeld verhang (1,9 m/km) en het echte verhang per zone: in de Alpen is het veel steiler (17,5 m/km) en in Nederland bijna vlak (0,04 m/km)!',
      viewLabel: 'Lengteprofiel (hele Rijn)',
      sectionIdx: 4,
      progress: 0.46,
      channelized: null
    },
    {
      type: 'mc',
      level: 'toepassing',
      levelLabel: 'Opdracht 5 · Conclusie',
      topic: 'Van verhang naar landschap',
      fromId: 'bron',
      toId: 'monding',
      prompt: 'Je berekende een scherpe daling van het verhang: van 17,5 m/km (bovenloop) → 0,5 m/km (middenloop) → 0,04 m/km (benedenloop). Welke verandering in rivierprocessen hoort daarbij?',
      options: [
        'Van sterke diepte-erosie (V-dal) → zijdelingse erosie en sedimentatie (meanders) → vooral sedimentatie (delta).',
        'Van vooral sedimentatie (delta) → sterke diepte-erosie (V-dal) → stilstaande gletsjer (U-dal).',
        'De stroomsnelheid blijft overal gelijk, zodat keien uit de Alpen tot op het strand van de Noordzee rollen.'
      ],
      correct: 0,
      feedbackCorrect:
        'Precies goed! Minder verhang betekent een lagere stroomsnelheid en minder transportkracht. Zo verschuift het rivierproces stap voor stap van uitschuren (V-dal) naar meanderen en uiteindelijk naar het neerleggen van zand en klei (delta).',
      feedbackWrong: [
        '',
        'Die volgorde staat juist andersom! Sedimentatie en een delta horen bij het kleinste verhang (benedenloop), niet bij de steile Alpen.',
        'Als het verhang sterk daalt, zakt ook de stroomsnelheid. Zware keien blijven daardoor al in de Alpen en het voorland achter; alleen fijn zand en klei bereiken zee.'
      ],
      viewLabel: 'Midden- & benedenloop',
      sectionIdx: 2,
      progress: 0.44,
      channelized: false
    }
  ];

  const LETTERS = ['A', 'B', 'C'];

  // =========================================================================
  // 3. DOM & status
  // =========================================================================
  const dom = {
    openBtn: document.getElementById('btn-open-quiz'),
    openProfileBtn: document.getElementById('btn-open-profile-calc'),
    modal: document.getElementById('quiz-modal'),
    closeBtn: document.getElementById('quiz-close'),
    badge: document.getElementById('quiz-progress-badge'),
    title: document.getElementById('quiz-title'),
    bar: document.getElementById('quiz-progress-bar'),
    body: document.getElementById('quiz-body'),
    footer: document.getElementById('quiz-footer'),
    tabs: document.querySelectorAll('.quiz-tab-btn')
  };

  if (!dom.openBtn || !dom.modal || !dom.body || !dom.footer) return;

  const state = {
    activeTab: 'concept', // 'concept' | 'profile'
    // Tab 1: begripsvragen
    cIdx: 0,
    cAnswers: new Array(QUESTIONS.length).fill(null),
    cFinished: false,
    // Tab 2: verval & verhang
    pIdx: 0,
    pValues: CALC_TASKS.map(function (t) {
      if (t.type === 'calc') {
        const map = {};
        t.fields.forEach(function (f) { map[f.key] = ''; });
        return map;
      }
      return null;
    }),
    pChecked: new Array(CALC_TASKS.length).fill(false),
    pResults: new Array(CALC_TASKS.length).fill(null), // per field boolean map or boolean for mc
    pFinished: false,
    showFormula: false,
    showHint: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Parseert Nederlandse én Engelse getallen robuust:
   *  "1.750 m" -> 1750, "17,5" -> 17.5, "0.04" -> 0.04
   */
  function parseNumberInput(raw) {
    if (typeof raw !== 'string') return NaN;
    let s = raw.trim().toLowerCase();
    // Verwijder veelgebruikte eenheden of spaties
    s = s.replace(/\s*(cm\/km|m\/km|km|cm|m)\s*$/i, '').replace(/\s+/g, '');
    if (!s) return NaN;
    if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) {
      s = s.replace(/\./g, '');
    } else if (s.indexOf(',') !== -1) {
      // Bij zowel punt als komma (bijv. 1.750,5) is de punt duizendtalscheiding
      if (s.indexOf('.') !== -1) s = s.replace(/\./g, '');
      s = s.replace(',', '.');
    }
    const n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function formatNl(n) {
    if (Math.abs(n) >= 1000 && Number.isInteger(n)) {
      return n.toLocaleString('nl-NL');
    }
    return String(n).replace('.', ',');
  }

  function getStationById(id) {
    if (id === 'monding') return MOUTH_POINT;
    return STATIONS.find(function (s) { return s.id === id; }) || STATIONS[0];
  }

  function openModal(tab) {
    if (tab === 'concept' || tab === 'profile') {
      state.activeTab = tab;
    }
    syncTabs();
    dom.modal.classList.remove('hidden');
    render();
  }

  function closeModal() {
    dom.modal.classList.add('hidden');
  }

  function isOpen() {
    return !dom.modal.classList.contains('hidden');
  }

  function syncTabs() {
    dom.tabs.forEach(function (btn) {
      const active = btn.getAttribute('data-quiz-tab') === state.activeTab;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  function jumpTo3D(cfg) {
    closeModal();

    if (cfg.channelized === true) {
      const btnCh = document.getElementById('btn-mode-channelized');
      if (btnCh) btnCh.click();
    } else if (cfg.channelized === false) {
      const btnNat = document.getElementById('btn-mode-natural');
      if (btnNat) btnNat.click();
    }

    const secBtn = document.querySelector('#section-nav .sec-pill[data-section-idx="' + cfg.sectionIdx + '"]');
    if (secBtn) secBtn.click();

    if (typeof cfg.month === 'number') {
      const seasonSlider = document.getElementById('season-slider');
      if (seasonSlider) {
        seasonSlider.value = String(cfg.month);
        seasonSlider.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    if (typeof cfg.progress === 'number') {
      const riverSlider = document.getElementById('river-slider');
      if (riverSlider) {
        riverSlider.value = cfg.progress.toFixed(3);
        riverSlider.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  }

  // =========================================================================
  // 4. Interactieve SVG Hoogteprofiel-renderer
  // =========================================================================
  function buildProfileSvg(fromId, toId) {
    const W = 640;
    const H = 220;
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const maxKm = 1233;
    const maxElev = 2500;

    function xOf(km) { return padL + (km / maxKm) * plotW; }
    function yOf(elev) { return padT + plotH - (elev / maxElev) * plotH; }

    const xBovenEnd = xOf(380);
    const xMiddenEnd = xOf(900);
    const xEnd = xOf(maxKm);

    const allPts = STATIONS.concat([MOUTH_POINT]);
    const polyPts = allPts.map(function (p) { return xOf(p.km).toFixed(1) + ',' + yOf(p.elev).toFixed(1); }).join(' ');
    const areaPath =
      'M ' + xOf(0).toFixed(1) + ',' + yOf(0).toFixed(1) + ' L ' +
      allPts.map(function (p) { return xOf(p.km).toFixed(1) + ',' + yOf(p.elev).toFixed(1); }).join(' L ') +
      ' L ' + xEnd.toFixed(1) + ',' + yOf(0).toFixed(1) + ' Z';

    // Y-rasterlijnen
    let gridHtml = '';
    [0, 500, 1000, 1500, 2000, 2500].forEach(function (val) {
      const y = yOf(val).toFixed(1);
      gridHtml +=
        '<line x1="' + padL + '" y1="' + y + '" x2="' + xEnd.toFixed(1) + '" y2="' + y + '" stroke="rgba(22,39,34,0.10)" stroke-width="1" />' +
        '<text x="' + (padL - 8) + '" y="' + (Number(y) + 3.5) + '" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#485c56">' +
          val.toLocaleString('nl-NL') + ' m' +
        '</text>';
    });

    // X-ticks
    let xTicksHtml = '';
    [0, 380, 900, 1233].forEach(function (km) {
      const x = xOf(km).toFixed(1);
      xTicksHtml +=
        '<line x1="' + x + '" y1="' + (padT + plotH) + '" x2="' + x + '" y2="' + (padT + plotH + 5) + '" stroke="rgba(22,39,34,0.35)" stroke-width="1" />' +
        '<text x="' + x + '" y="' + (padT + plotH + 17) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#485c56">km ' + km + '</text>';
    });

    // Gemarkeerd traject A -> B
    const pA = getStationById(fromId);
    const pB = getStationById(toId);
    const segPts = allPts.filter(function (p) { return p.km >= pA.km && p.km <= pB.km; });
    const segLine = segPts.map(function (p) { return xOf(p.km).toFixed(1) + ',' + yOf(p.elev).toFixed(1); }).join(' ');

    const xA = xOf(pA.km);
    const yA = yOf(pA.elev);
    const xB = xOf(pB.km);
    const yB = yOf(pB.elev);

    // Gestippelde Δh (verticaal bij xA) en Δkm (horizontaal op hoogte yB) voor duidelijk driehoekseffect
    let deltaHtml = '';
    if (pA.id !== pB.id) {
      deltaHtml =
        '<line x1="' + xA.toFixed(1) + '" y1="' + yA.toFixed(1) + '" x2="' + xA.toFixed(1) + '" y2="' + yB.toFixed(1) + '" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3" />' +
        '<line x1="' + xA.toFixed(1) + '" y1="' + yB.toFixed(1) + '" x2="' + xB.toFixed(1) + '" y2="' + yB.toFixed(1) + '" stroke="#b45309" stroke-width="1.8" stroke-dasharray="4 3" />' +
        '<text x="' + ((xA + xB) * 0.5).toFixed(1) + '" y="' + Math.min(padT + plotH - 5, yB + 13).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="500" fill="#92400e">Δkm = ?</text>' +
        '<text x="' + (xA + 6).toFixed(1) + '" y="' + ((yA + yB) * 0.5 + 3).toFixed(1) + '" text-anchor="start" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="500" fill="#92400e">Δh = ?</text>';
    }

    // Station-stippen & labels
    let dotsHtml = '';
    allPts.forEach(function (p) {
      const cx = xOf(p.km);
      const cy = yOf(p.elev);
      const isActive = p.id === fromId || p.id === toId;
      const r = isActive ? 5.2 : 3.5;
      const fill = isActive ? '#d97706' : '#1f4539';
      const stroke = '#ffffff';

      let lblText = p.label;
      let subText = '';
      if (isActive) {
        subText = p.km + ' km · ' + p.elev.toLocaleString('nl-NL') + ' m';
      }

      // Slimme labelpositie om overlap rond km 900 en 1200/1233 te vermijden
      let tx = cx;
      let ty = cy - 11;
      let anchor = 'middle';
      if (p.id === 'bron') { tx = cx + 6; ty = cy - 9; anchor = 'start'; }
      else if (p.id === 'chur') { tx = cx + 8; ty = cy - 11; anchor = 'start'; }
      else if (p.id === 'bazel') { tx = cx; ty = cy - 13; anchor = 'middle'; }
      else if (p.id === 'bonn') { tx = cx - 4; ty = cy - 14; anchor = 'middle'; }
      else if (p.id === 'lobith') { tx = cx + 4; ty = cy - 30; anchor = 'middle'; }
      else if (p.id === 'rotterdam') { tx = cx - 8; ty = cy - 12; anchor = 'end'; }
      else if (p.id === 'monding') { tx = cx - 2; ty = cy - 30; anchor = 'end'; }

      // Toon monding-label alleen als monding actief is, anders blijft Rotterdam leesbaar
      const showLbl = p.id !== 'monding' || isActive;
      const showRotterdam = p.id !== 'rotterdam' || !((fromId === 'bron' && toId === 'monding'));

      dotsHtml += '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6" />';
      if (showLbl && showRotterdam) {
        if (p.id === 'lobith' || (p.id === 'monding' && isActive)) {
          dotsHtml += '<line x1="' + cx.toFixed(1) + '" y1="' + (cy - r).toFixed(1) + '" x2="' + tx.toFixed(1) + '" y2="' + (ty + 3).toFixed(1) + '" stroke="rgba(22,39,34,0.3)" stroke-width="1" />';
        }
        dotsHtml +=
          '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="' + anchor + '" font-family="Atkinson Hyperlegible, sans-serif" font-size="' + (isActive ? '10.6' : '9.5') + '" font-weight="700" fill="' + (isActive ? '#92400e' : '#162521') + '">' +
            escapeHtml(lblText) +
          '</text>';
        if (subText) {
          dotsHtml +=
            '<text x="' + tx.toFixed(1) + '" y="' + (ty + 11).toFixed(1) + '" text-anchor="' + anchor + '" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="500" fill="#92400e">' +
              escapeHtml(subText) +
            '</text>';
        }
      }
    });

    return (
      '<svg class="calc-profile-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Hoogteprofiel van de Rijn van bron tot monding">' +
        // Zonevlakken
        '<rect x="' + padL + '" y="' + padT + '" width="' + (xBovenEnd - padL).toFixed(1) + '" height="' + plotH + '" fill="rgba(46,100,133,0.09)" />' +
        '<rect x="' + xBovenEnd.toFixed(1) + '" y="' + padT + '" width="' + (xMiddenEnd - xBovenEnd).toFixed(1) + '" height="' + plotH + '" fill="rgba(31,69,57,0.08)" />' +
        '<rect x="' + xMiddenEnd.toFixed(1) + '" y="' + padT + '" width="' + (xEnd - xMiddenEnd).toFixed(1) + '" height="' + plotH + '" fill="rgba(217,119,6,0.09)" />' +
        // Zone-koppen
        '<text x="' + ((padL + xBovenEnd) * 0.5).toFixed(1) + '" y="' + (padT + 12) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="500" fill="#2e6485">BOVENLOOP</text>' +
        '<text x="' + ((xBovenEnd + xMiddenEnd) * 0.5).toFixed(1) + '" y="' + (padT + 12) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="500" fill="#1f4539">MIDDENLOOP</text>' +
        '<text x="' + ((xMiddenEnd + xEnd) * 0.5).toFixed(1) + '" y="' + (padT + 12) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.5" font-weight="500" fill="#b45309">BENEDENLOOP</text>' +
        // Scheidingslijnen
        '<line x1="' + xBovenEnd.toFixed(1) + '" y1="' + padT + '" x2="' + xBovenEnd.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="rgba(22,39,34,0.22)" stroke-dasharray="3 3" />' +
        '<line x1="' + xMiddenEnd.toFixed(1) + '" y1="' + padT + '" x2="' + xMiddenEnd.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="rgba(22,39,34,0.22)" stroke-dasharray="3 3" />' +
        gridHtml +
        '<path d="' + areaPath + '" fill="rgba(30,83,114,0.14)" />' +
        '<polyline points="' + polyPts + '" fill="none" stroke="#1e5372" stroke-width="2.2" stroke-linejoin="round" />' +
        // Gemarkeerd traject
        '<polyline points="' + segLine + '" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />' +
        deltaHtml +
        // Aslijnen
        '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (padT + plotH) + '" stroke="rgba(22,39,34,0.45)" stroke-width="1.2" />' +
        '<line x1="' + padL + '" y1="' + (padT + plotH) + '" x2="' + xEnd.toFixed(1) + '" y2="' + (padT + plotH) + '" stroke="rgba(22,39,34,0.45)" stroke-width="1.2" />' +
        xTicksHtml +
        '<text x="' + ((padL + xEnd) * 0.5).toFixed(1) + '" y="' + (H - 5) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10" fill="#485c56">Afstand vanaf de bron (km)</text>' +
        dotsHtml +
      '</svg>'
    );
  }

  // =========================================================================
  // 5. Render Tab 1: Begripsvragen (6 MC)
  // =========================================================================
  function renderConceptSummary() {
    const score = state.cAnswers.reduce(function (acc, val, i) {
      return acc + (val === QUESTIONS[i].correct ? 1 : 0);
    }, 0);

    dom.badge.textContent = 'Begripsvragen · Resultaat';
    dom.title.textContent = 'Resultaat begripsvragen';
    dom.bar.style.width = '100%';

    let msg = '';
    if (score === QUESTIONS.length) {
      msg = 'Fantastisch! Je hebt de hele loop van de rivier — van V-dal tot gemengde rivier en kanalisatie — helemaal doorzien.';
    } else if (score >= 4) {
      msg = 'Goed gedaan! Je snapt de belangrijkste verbanden al goed. Bekijk de gemiste onderdelen hieronder nog even in 3D.';
    } else {
      msg = 'Mooie eerste ronde! Gebruik de ‘Bekijk in 3D’-knoppen en de uitleg bij elk onderdeel om de verbanden verder te oefenen.';
    }

    const listHtml = QUESTIONS.map(function (q, i) {
      const ok = state.cAnswers[i] === q.correct;
      return (
        '<div class="quiz-summary-item ' + (ok ? 'ok' : 'nok') + '">' +
          '<span><strong>' + (i + 1) + '.</strong> ' + escapeHtml(q.topic) + '</span>' +
          '<button type="button" class="quiz-jump-btn" data-jump-c="' + i + '">' +
            (ok ? 'Goed · ' : 'Bekijk · ') + escapeHtml(q.viewLabel) + ' &rarr;' +
          '</button>' +
        '</div>'
      );
    }).join('');

    dom.body.innerHTML =
      '<div class="quiz-score-card">' +
        '<div class="quiz-score-big">' + score + ' / ' + QUESTIONS.length + '</div>' +
        '<p class="quiz-score-msg">' + escapeHtml(msg) + '</p>' +
        '<div class="quiz-summary-list">' + listHtml + '</div>' +
      '</div>';

    dom.body.querySelectorAll('[data-jump-c]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        jumpTo3D(QUESTIONS[Number(btn.getAttribute('data-jump-c'))]);
      });
    });

    dom.footer.innerHTML =
      '<button type="button" id="quiz-retry-btn" class="nav-step-btn">Opnieuw oefenen</button>' +
      '<div class="quiz-footer-right">' +
        '<button type="button" id="quiz-to-calc-btn" class="nav-step-btn">Naar Verval &amp; Verhang &rarr;</button>' +
        '<button type="button" id="quiz-done-btn" class="nav-step-btn nav-step-primary">Terug naar 3D</button>' +
      '</div>';

    document.getElementById('quiz-retry-btn').addEventListener('click', function () {
      state.cIdx = 0;
      state.cAnswers.fill(null);
      state.cFinished = false;
      render();
    });
    document.getElementById('quiz-to-calc-btn').addEventListener('click', function () {
      state.activeTab = 'profile';
      syncTabs();
      render();
    });
    document.getElementById('quiz-done-btn').addEventListener('click', closeModal);
  }

  function renderConcept() {
    if (state.cFinished) {
      renderConceptSummary();
      return;
    }

    const q = QUESTIONS[state.cIdx];
    const chosen = state.cAnswers[state.cIdx];
    const answered = chosen !== null;
    const isCorrect = answered && chosen === q.correct;

    dom.badge.textContent = 'Begripsvragen · Vraag ' + (state.cIdx + 1) + ' van ' + QUESTIONS.length;
    dom.title.textContent = 'Oefenen: Loop van de rivier';
    dom.bar.style.width = ((state.cIdx + 1) / QUESTIONS.length * 100).toFixed(1) + '%';

    const optionsHtml = q.options.map(function (opt, i) {
      let cls = 'quiz-option-btn';
      if (answered) {
        if (i === q.correct) cls += ' is-correct';
        else if (i === chosen) cls += ' is-wrong';
      }
      return (
        '<button type="button" class="' + cls + '" data-opt-idx="' + i + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="quiz-option-letter">' + LETTERS[i] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
        '</button>'
      );
    }).join('');

    let feedbackHtml = '';
    if (answered) {
      const text = isCorrect ? q.feedbackCorrect : q.feedbackWrong[chosen];
      feedbackHtml =
        '<div class="quiz-feedback ' + (isCorrect ? 'is-correct' : 'is-wrong') + '" role="status">' +
          '<strong>' + (isCorrect ? 'Goed geredeneerd!' : 'Bijna — denk stap voor stap:') + '</strong>' +
          escapeHtml(text) +
        '</div>';
    }

    dom.body.innerHTML =
      '<div class="quiz-meta-row">' +
        '<span class="quiz-level-badge level-' + q.level + '">' + escapeHtml(q.levelLabel) + '</span>' +
        '<button type="button" class="quiz-jump-btn" id="quiz-view-3d-btn">Bekijk in 3D: ' + escapeHtml(q.viewLabel) + ' &rarr;</button>' +
      '</div>' +
      '<p class="quiz-question-text">' + escapeHtml(q.question) + '</p>' +
      '<div class="quiz-options">' + optionsHtml + '</div>' +
      feedbackHtml;

    dom.body.querySelectorAll('.quiz-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.cAnswers[state.cIdx] !== null) return;
        state.cAnswers[state.cIdx] = Number(btn.getAttribute('data-opt-idx'));
        render();
      });
    });

    document.getElementById('quiz-view-3d-btn').addEventListener('click', function () {
      jumpTo3D(q);
    });

    const isLast = state.cIdx === QUESTIONS.length - 1;
    dom.footer.innerHTML =
      '<button type="button" id="quiz-prev-btn" class="nav-step-btn"' + (state.cIdx === 0 ? ' disabled style="opacity:0.45;cursor:default;"' : '') + '>&larr; Vorige</button>' +
      '<div class="quiz-footer-right">' +
        '<button type="button" id="quiz-next-btn" class="nav-step-btn nav-step-primary"' + (!answered ? ' disabled style="opacity:0.55;cursor:default;"' : '') + '>' +
          (isLast ? 'Bekijk resultaat &rarr;' : 'Volgende &rarr;') +
        '</button>' +
      '</div>';

    if (state.cIdx > 0) {
      document.getElementById('quiz-prev-btn').addEventListener('click', function () {
        state.cIdx--;
        render();
      });
    }
    if (answered) {
      document.getElementById('quiz-next-btn').addEventListener('click', function () {
        if (isLast) state.cFinished = true;
        else state.cIdx++;
        render();
      });
    }
  }

  // =========================================================================
  // 6. Render Tab 2: Hoogteprofiel Rekenen — Verval & Verhang (5 opdrachten)
  // =========================================================================
  function isTaskCorrect(i) {
    const t = CALC_TASKS[i];
    if (!state.pChecked[i] || state.pResults[i] === null) return false;
    if (t.type === 'mc') return state.pResults[i] === true;
    return t.fields.every(function (f) { return state.pResults[i][f.key] === true; });
  }

  function renderProfileSummary() {
    let score = 0;
    for (let i = 0; i < CALC_TASKS.length; i++) {
      if (isTaskCorrect(i)) score++;
    }

    dom.badge.textContent = 'Rekenen: Verval & Verhang · Resultaat';
    dom.title.textContent = 'Overzicht hoogteprofiel-berekeningen';
    dom.bar.style.width = '100%';

    let msg = '';
    if (score === CALC_TASKS.length) {
      msg = 'Topwerk! Je kunt verval en verhang foutloos uit het hoogteprofiel berekenen én koppelen aan erosie, meanderen en sedimentatie.';
    } else if (score >= 3) {
      msg = 'Goed op weg! Bekijk de tabel hieronder en probeer eventueel een opdracht opnieuw om elke stap helemaal in de vingers te krijgen.';
    } else {
      msg = 'Geen probleem — rekenen met verhang vraagt even oefenen. Gebruik de formulehulp en hints en probeer het gerust nog een keer!';
    }

    dom.body.innerHTML =
      '<div class="quiz-score-card">' +
        '<div class="quiz-score-big">' + score + ' / ' + CALC_TASKS.length + '</div>' +
        '<p class="quiz-score-msg">' + escapeHtml(msg) + '</p>' +
        '<table class="calc-summary-table" aria-label="Samenvatting berekende waarden van de Rijn">' +
          '<thead><tr><th>Traject</th><th>Afstand</th><th>Verval</th><th>Verhang</th></tr></thead>' +
          '<tbody>' +
            '<tr><td><strong>Bovenloop</strong> (Bron → Chur)</td><td class="num">100 km</td><td class="num">1.750 m</td><td class="num">17,5 m/km</td></tr>' +
            '<tr><td><strong>Middenloop</strong> (Bazel → Bonn)</td><td class="num">400 km</td><td class="num">200 m</td><td class="num">0,5 m/km</td></tr>' +
            '<tr><td><strong>Benedenloop</strong> (Lobith → Rotterdam)</td><td class="num">300 km</td><td class="num">12 m</td><td class="num">0,04 m/km (4 cm/km)</td></tr>' +
            '<tr><td><strong>Hele Rijn</strong> (Bron → Monding)</td><td class="num">1.233 km</td><td class="num">2.345 m</td><td class="num">≈ 1,9 m/km</td></tr>' +
          '</tbody>' +
        '</table>' +
      '</div>';

    dom.footer.innerHTML =
      '<button type="button" id="calc-retry-all-btn" class="nav-step-btn">Opnieuw rekenen</button>' +
      '<div class="quiz-footer-right">' +
        '<button type="button" id="calc-jump-prof-btn" class="nav-step-btn">Bekijk lengteprofiel in 3D &rarr;</button>' +
        '<button type="button" id="calc-done-btn" class="nav-step-btn nav-step-primary">Sluiten</button>' +
      '</div>';

    document.getElementById('calc-retry-all-btn').addEventListener('click', function () {
      state.pIdx = 0;
      state.pValues = CALC_TASKS.map(function (t) {
        if (t.type === 'calc') {
          const map = {};
          t.fields.forEach(function (f) { map[f.key] = ''; });
          return map;
        }
        return null;
      });
      state.pChecked.fill(false);
      state.pResults.fill(null);
      state.pFinished = false;
      state.showHint = false;
      render();
    });
    document.getElementById('calc-jump-prof-btn').addEventListener('click', function () {
      jumpTo3D({ sectionIdx: 4, progress: 0.46, channelized: null });
    });
    document.getElementById('calc-done-btn').addEventListener('click', closeModal);
  }

  function renderProfileTask() {
    if (state.pFinished) {
      renderProfileSummary();
      return;
    }

    const t = CALC_TASKS[state.pIdx];
    const checked = state.pChecked[state.pIdx];
    const res = state.pResults[state.pIdx];
    const allOk = isTaskCorrect(state.pIdx);

    dom.badge.textContent = 'Rekenen: Verval & Verhang · Opdracht ' + (state.pIdx + 1) + ' van ' + CALC_TASKS.length;
    dom.title.textContent = 'Hoogteprofiel: ' + t.topic;
    dom.bar.style.width = ((state.pIdx + 1) / CALC_TASKS.length * 100).toFixed(1) + '%';

    const svgHtml = buildProfileSvg(t.fromId, t.toId);

    const helperHtml =
      '<div class="calc-helper-row">' +
        '<button type="button" class="calc-chip-btn' + (state.showFormula ? ' is-open' : '') + '" id="calc-formula-toggle">Formulehulp</button>' +
        (t.type === 'calc'
          ? '<button type="button" class="calc-chip-btn' + (state.showHint ? ' is-open' : '') + '" id="calc-hint-toggle">Hint</button>'
          : '') +
      '</div>' +
      (state.showFormula
        ? '<div class="calc-formula-box">' +
            '<strong>Verval:</strong> <code>hoogte A − hoogte B</code> (in meters, m)<br />' +
            '<strong>Verhang:</strong> <code>verval ÷ afstand</code> (in m/km) &nbsp;·&nbsp; ' +
            '<strong>Omrekenen:</strong> <code>m/km × 100 = cm/km</code>' +
          '</div>'
        : '') +
      (state.showHint && t.type === 'calc'
        ? '<div class="calc-hint-box"><strong>Tip:</strong> ' + escapeHtml(t.hint) + '</div>'
        : '');

    let interactiveHtml = '';
    if (t.type === 'calc') {
      const vals = state.pValues[state.pIdx];
      const fieldsHtml = t.fields.map(function (f) {
        let wrapCls = 'calc-input-wrap';
        let noteCls = 'calc-field-note';
        let noteTxt = '';
        if (checked && res) {
          if (res[f.key]) {
            wrapCls += ' is-correct';
            noteCls += ' ok';
            noteTxt = '✓ Goed';
          } else {
            wrapCls += ' is-wrong';
            noteCls += ' err';
            noteTxt = '✗ Verwacht: ' + formatNl(f.expected) + ' ' + f.unit;
          }
        }
        return (
          '<label class="calc-field">' +
            '<span class="calc-field-label">' + escapeHtml(f.label) + '</span>' +
            '<div class="' + wrapCls + '">' +
              '<input type="text" inputmode="decimal" class="calc-input" data-field-key="' + f.key + '" value="' + escapeHtml(vals[f.key]) + '" placeholder="' + escapeHtml(f.placeholder) + '" autocomplete="off" />' +
              '<span class="calc-unit">' + escapeHtml(f.unit) + '</span>' +
            '</div>' +
            '<span class="' + noteCls + '">' + escapeHtml(noteTxt) + '</span>' +
          '</label>'
        );
      }).join('');

      interactiveHtml = '<div class="calc-inputs-grid">' + fieldsHtml + '</div>';

      if (checked) {
        interactiveHtml +=
          '<div class="quiz-feedback ' + (allOk ? 'is-correct' : 'is-wrong') + '" role="status">' +
            '<strong>' + (allOk ? 'Helemaal goed berekend!' : 'Kijk de uitwerking stap voor stap na:') + '</strong>' +
            escapeHtml(t.explanation) +
            '<div class="calc-worked-box">' + escapeHtml(t.worked) + '</div>' +
          '</div>';
      }
    } else {
      const chosen = state.pValues[state.pIdx];
      const answered = checked && chosen !== null;
      const optionsHtml = t.options.map(function (opt, i) {
        let cls = 'quiz-option-btn';
        if (answered) {
          if (i === t.correct) cls += ' is-correct';
          else if (i === chosen) cls += ' is-wrong';
        }
        return (
          '<button type="button" class="' + cls + '" data-calc-opt="' + i + '"' + (answered ? ' disabled' : '') + '>' +
            '<span class="quiz-option-letter">' + LETTERS[i] + '</span>' +
            '<span>' + escapeHtml(opt) + '</span>' +
          '</button>'
        );
      }).join('');
      interactiveHtml = '<div class="quiz-options">' + optionsHtml + '</div>';
      if (answered) {
        interactiveHtml +=
          '<div class="quiz-feedback ' + (res ? 'is-correct' : 'is-wrong') + '" role="status">' +
            '<strong>' + (res ? 'Sterke conclusie!' : 'Bijna — check de getallen nog eens:') + '</strong>' +
            escapeHtml(res ? t.feedbackCorrect : t.feedbackWrong[chosen]) +
          '</div>';
      }
    }

    dom.body.innerHTML =
      '<div class="quiz-meta-row">' +
        '<span class="quiz-level-badge level-' + t.level + '">' + escapeHtml(t.levelLabel) + '</span>' +
        '<button type="button" class="quiz-jump-btn" id="calc-view-3d-btn">Bekijk dit traject in 3D: ' + escapeHtml(t.viewLabel) + ' &rarr;</button>' +
      '</div>' +
      '<div class="calc-profile-card">' + svgHtml + '</div>' +
      '<p class="quiz-question-text" style="font-size:16px;">' + escapeHtml(t.prompt) + '</p>' +
      helperHtml +
      interactiveHtml;

    // Bind toggles & 3D-jump
    document.getElementById('calc-formula-toggle').addEventListener('click', function () {
      state.showFormula = !state.showFormula;
      render();
    });
    const hintBtn = document.getElementById('calc-hint-toggle');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        state.showHint = !state.showHint;
        render();
      });
    }
    document.getElementById('calc-view-3d-btn').addEventListener('click', function () {
      jumpTo3D(t);
    });

    function runCalcCheck() {
      const vals = state.pValues[state.pIdx];
      const fieldResults = {};
      t.fields.forEach(function (f) {
        const parsed = parseNumberInput(vals[f.key]);
        fieldResults[f.key] = Number.isFinite(parsed) && Math.abs(parsed - f.expected) <= f.tol;
      });
      state.pChecked[state.pIdx] = true;
      state.pResults[state.pIdx] = fieldResults;
      render();
    }

    if (t.type === 'calc') {
      dom.body.querySelectorAll('.calc-input').forEach(function (inp) {
        const key = inp.getAttribute('data-field-key');
        inp.addEventListener('input', function () {
          state.pValues[state.pIdx][key] = inp.value;
          if (state.pChecked[state.pIdx]) {
            state.pChecked[state.pIdx] = false;
            state.pResults[state.pIdx] = null;
          }
        });
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            e.preventDefault();
            runCalcCheck();
          }
        });
      });
    } else {
      dom.body.querySelectorAll('[data-calc-opt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (state.pChecked[state.pIdx]) return;
          const idx = Number(btn.getAttribute('data-calc-opt'));
          state.pValues[state.pIdx] = idx;
          state.pChecked[state.pIdx] = true;
          state.pResults[state.pIdx] = idx === t.correct;
          render();
        });
      });
    }

    const isLast = state.pIdx === CALC_TASKS.length - 1;
    dom.footer.innerHTML =
      '<button type="button" id="calc-prev-btn" class="nav-step-btn"' + (state.pIdx === 0 ? ' disabled style="opacity:0.45;cursor:default;"' : '') + '>&larr; Vorige</button>' +
      '<div class="quiz-footer-right">' +
        (t.type === 'calc'
          ? '<button type="button" id="calc-check-btn" class="calc-check-btn">' + (checked ? 'Opnieuw controleren' : 'Controleer') + '</button>'
          : '') +
        '<button type="button" id="calc-next-btn" class="nav-step-btn nav-step-primary"' + (!checked ? ' disabled style="opacity:0.55;cursor:default;"' : '') + '>' +
          (isLast ? 'Bekijk overzicht &rarr;' : 'Volgende &rarr;') +
        '</button>' +
      '</div>';

    if (state.pIdx > 0) {
      document.getElementById('calc-prev-btn').addEventListener('click', function () {
        state.pIdx--;
        state.showHint = false;
        render();
      });
    }
    const checkBtn = document.getElementById('calc-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', runCalcCheck);
    }
    if (checked) {
      document.getElementById('calc-next-btn').addEventListener('click', function () {
        if (isLast) state.pFinished = true;
        else {
          state.pIdx++;
          state.showHint = false;
        }
        render();
      });
    }
  }

  function render() {
    if (state.activeTab === 'profile') renderProfileTask();
    else renderConcept();
  }

  // =========================================================================
  // 7. Events & toetsenbordbeveiliging
  // =========================================================================
  dom.openBtn.addEventListener('click', function () {
    openModal(state.activeTab);
  });

  if (dom.openProfileBtn) {
    dom.openProfileBtn.addEventListener('click', function () {
      openModal('profile');
    });
  }

  dom.tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.activeTab = btn.getAttribute('data-quiz-tab') || 'concept';
      syncTabs();
      render();
    });
  });

  dom.closeBtn.addEventListener('click', closeModal);
  dom.modal.addEventListener('click', function (e) {
    if (e.target === dom.modal) closeModal();
  });

  // Voorkom dat 3D-sneltoetsen (Spatie, 1-6, H, Z, K, WASD) achter de modal afgaan,
  // maar laat typen én Enter in invoervelden ongemoeid.
  window.addEventListener(
    'keydown',
    function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') {
        closeModal();
        e.stopPropagation();
        return;
      }
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key !== 'Tab') {
        e.stopPropagation();
      }
    },
    true
  );
})();
