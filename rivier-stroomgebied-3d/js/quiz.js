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
    },
    {
      level: 'kennis',
      levelLabel: 'Kennis · Exogene krachten',
      topic: 'Verwering, erosie & waterscheiding',
      question:
        'Wat is het verschil tussen verwering en erosie, en welke rol speelt de waterscheiding bij een stroomgebied?',
      options: [
        'Verwering maakt gesteente ter plekke los; erosie neemt het losse materiaal mee binnen het stroomgebied dat wordt begrensd door de waterscheiding.',
        'Erosie breekt stenen ter plekke af zonder ze te verplaatsen; verwering zorgt ervoor dat de rivier richting een andere zee stroomt.',
        'Verwering en erosie betekenen precies hetzelfde; de waterscheiding is alleen de grens tussen de middenloop en de benedenloop.'
      ],
      correct: 0,
      feedbackCorrect:
        'Helemaal scherp! Verwering (vorst, zon, wortels) maakt steen ter plekke los. Zodra water, ijs of wind dat losse materiaal meeneemt en verder uitschurt, spreek je van erosie. De waterscheiding bepaalt naar welk stroomgebied dat water wegstroomt.',
      feedbackWrong: [
        '',
        'Die twee begrippen zijn omgewisseld: verwering gebeurt ter plekke (zonder transport), terwijl erosie juist het uitschuren en meenemen van materiaal is.',
        'Het zijn twee aparte stappen in de exogene kringloop (verwering → erosie → sedimentatie), en de waterscheiding ligt op de hoge kammen tussen twee verschillende stroomgebieden.'
      ],
      viewLabel: 'Waterscheiding',
      sectionIdx: 0,
      progress: 0.02,
      channelized: null,
      month: null
    },
    {
      level: 'toepassing',
      levelLabel: 'Toepassing · Rivierbalans',
      topic: 'Dynamisch evenwicht & kanalisatie',
      question:
        'Volgens de rivierbalans (afvoer × verhang ↔ sediment × korrelgrootte) zoekt een rivier een nieuw evenwicht als één factor verandert. Wat gebeurt er als een rivier wordt rechtgetrokken of achter een stuwdam/meer bijna geen sediment meer krijgt?',
      options: [
        'De rivier verliest al haar energie en legt meteen dikke lagen grind en klei op de bodem neer.',
        'Het water heeft energie over en gaat de eigen rivierbodem en oevers sterker eroderen om weer sediment op te nemen.',
        'De vorm van de riviergeul verandert helemaal niet, omdat rivieren in de natuur vaste buizen zijn.'
      ],
      correct: 1,
      feedbackCorrect:
        'Precies! Een rivier is een levend, dynamisch systeem. Bij een groter verhang (rechttrekken) of minder sediment (achter een dam/meer) krijgt het water extra energie en schuurt het de bodem dieper uit (erosie) tot een nieuw evenwicht is bereikt.',
      feedbackWrong: [
        'Sedimentatie treedt juist op als het verhang kleiner wordt of als er heel veel grof sediment wordt aangevoerd — niet als de rivier steiler wordt of minder lading krijgt.',
        '',
        'Een rivier is geen vaste buis maar vervoert zowel water als sediment. Probeer het zelf uit in het tabblad Lab: Meander & Rivierbalans!'
      ],
      viewLabel: 'Gekanaliseerde benedenloop',
      sectionIdx: 3,
      progress: 0.82,
      channelized: true,
      month: null
    },
    {
      level: 'inzicht',
      levelLabel: 'Inzicht · Waterval & erosie',
      topic: 'Terugschrijdende erosie (Schaffhausen)',
      question:
        'Waarom schuift een waterval zoals bij Schaffhausen (Rheinfall) in de loop van duizenden jaren langzaam stroomopwaarts op?',
      options: [
        'Het zachte gesteente onderaan slijt sneller weg (ondermijning), waardoor de overhangende harde rotslaag afbreekt en in het kolkgat stort.',
        'De rivier legt steeds hogere lagen klei voor de waterval neer, waardoor het water omhoog wordt geduwd.',
        'De harde bovenste rotslaag smelt sneller dan het zachte gesteente, waardoor de hele kloof vlak wordt.'
      ],
      correct: 0,
      feedbackCorrect:
        'Helemaal goed! Door ongelijke erosie wordt de zachte laag onder de rand uitgehold (ondermijning). Zonder steun breekt de harde bovenlaag af en valt in het kolkgat, waardoor de waterval steeds verder stroomopwaarts terugtrekt (terugschrijdende erosie).',
      feedbackWrong: [
        '',
        'Klei bezinkt pas in de trage benedenloop; bij een krachtige waterval overheerst juist sterke erosie in het kolkgat.',
        'Gesteente smelt hier niet. De harde kalklaag slijt juist trager dan het zachte gesteente eronder, zodat er een steile overhang ontstaat die uiteindelijk afbreekt.'
      ],
      viewLabel: 'Waterval (Schaffhausen)',
      sectionIdx: 1,
      progress: 0.25,
      hotspotId: 'waterval',
      channelized: null,
      month: null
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
    openLabBtn: document.getElementById('btn-open-river-lab'),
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
    activeTab: 'concept', // 'concept' | 'profile' | 'lab'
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
    showHint: false,
    // Tab 3: Interactief Lab (Meander-groei, Waterval & Rivierbalans)
    labSub: 'meander', // 'meander' | 'waterfall' | 'balance'
    meanderT: 38,      // 0..100 (%)
    meanderPlaying: false,
    meanderTimer: null,
    waterfallT: 48,    // 0..100 (%)
    waterfallPlaying: false,
    waterfallTimer: null,
    bankVeg: true,
    balDischarge: 50,  // 10..100
    balSlope: 50,      // 10..100
    balSediment: 50    // 10..100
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

  function stopMeanderAnim() {
    if (state.meanderTimer !== null) {
      clearInterval(state.meanderTimer);
      state.meanderTimer = null;
    }
    state.meanderPlaying = false;
    if (state.waterfallTimer !== null) {
      clearInterval(state.waterfallTimer);
      state.waterfallTimer = null;
    }
    state.waterfallPlaying = false;
  }

  function openModal(tab) {
    if (tab === 'concept' || tab === 'profile' || tab === 'lab') {
      state.activeTab = tab;
    }
    if (state.activeTab !== 'lab') stopMeanderAnim();
    syncTabs();
    dom.modal.classList.remove('hidden');
    render();
  }

  function closeModal() {
    stopMeanderAnim();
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

    if (cfg.hotspotId) {
      const hsBtn = document.querySelector('.hotspot-marker[data-hotspot-id="' + cfg.hotspotId + '"]');
      if (hsBtn) hsBtn.click();
    }
  }

  // =========================================================================
  // 4. Interactieve SVG Hoogteprofiel-renderer
  // =========================================================================
  function buildProfileSvg(fromId, toId) {
    const W = 640;
    const H = 232;
    const padL = 56;
    const padR = 26;
    const padT = 34;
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
    [0, 380, 600, 900, 1233].forEach(function (km) {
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
      if (p.id === 'bron') { tx = cx + 8; ty = cy + 3; anchor = 'start'; }
      else if (p.id === 'chur') { tx = cx + 10; ty = cy - 6; anchor = 'start'; }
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
        // Zone-koppen (boven de bovenrand van de grafiek zodat ze nooit met labels botsen)
        '<text x="' + ((padL + xBovenEnd) * 0.5).toFixed(1) + '" y="' + (padT - 11) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="500" fill="#2e6485">BOVENLOOP</text>' +
        '<text x="' + ((xBovenEnd + xMiddenEnd) * 0.5).toFixed(1) + '" y="' + (padT - 11) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="500" fill="#1f4539">MIDDENLOOP</text>' +
        '<text x="' + ((xMiddenEnd + xEnd) * 0.5).toFixed(1) + '" y="' + (padT - 11) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.8" font-weight="500" fill="#b45309">BENEDENLOOP</text>' +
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

  // =========================================================================
  // 7. Render Tab 3: Lab — Meander-groei & Rivierbalans (Lane's Balance)
  // =========================================================================
  function buildMeanderPlanSvg(tPct, bankVeg) {
    const t = Math.max(0, Math.min(1, tPct / 100));
    const W = 640;
    const H = 206;
    const cx = 320;
    const baseY = 156;
    const halfW = 10; // 20 px rivierbreedte

    const g = Math.min(1, t / 0.82);
    const isCutoff = t >= 0.82;
    const cutF = isCutoff ? Math.min(1, (t - 0.82) / 0.18) : 0;

    function lerp(a, b, f) { return a + (b - a) * f; }
    function sampleCubic(p0, p1, p2, p3, steps) {
      const out = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const m = 1 - u;
        out.push([
          m * m * m * p0[0] + 3 * m * m * u * p1[0] + 3 * m * u * u * p2[0] + u * u * u * p3[0],
          m * m * m * p0[1] + 3 * m * m * u * p1[1] + 3 * m * u * u * p2[1] + u * u * u * p3[1]
        ]);
      }
      return out;
    }

    // Parametrische Ω-meander: van flauwe bocht (g=0) naar smalle hals (g=1)
    const gp = Math.pow(g, 0.94);
    const neckHalf = lerp(98, 20, Math.pow(g, 1.08));
    const xL = cx - neckHalf;
    const xR = cx + neckHalf;
    const topY = lerp(142, 46, gp);
    const shoulderY = lerp(148, 86, gp);
    const bellyHalf = lerp(74, 84, gp);
    const entryY = lerp(152, 146, gp);
    const neckInX = lerp(-26, 12, Math.pow(g, 1.15)); // trekt de hals vloeiend naar binnen!
    const neckCtrlY = lerp(152, 126, gp);
    const topCtrlY = lerp(topY + 2, topY, gp);

    // 6 opeenvolgende kubische Bézier-segmenten
    const seg1 = sampleCubic([16, baseY], [116, baseY], [xL - 52, lerp(baseY, 162, gp)], [xL - 8, entryY], 16);
    const seg2 = sampleCubic([xL - 8, entryY], [xL + neckInX, neckCtrlY], [cx - bellyHalf, shoulderY + 24 * gp], [cx - bellyHalf, shoulderY], 18);
    const seg3 = sampleCubic([cx - bellyHalf, shoulderY], [cx - bellyHalf, topCtrlY], [cx - bellyHalf * 0.44, topY], [cx, topY], 16);
    const seg4 = sampleCubic([cx, topY], [cx + bellyHalf * 0.44, topY], [cx + bellyHalf, topCtrlY], [cx + bellyHalf, shoulderY], 16);
    const seg5 = sampleCubic([cx + bellyHalf, shoulderY], [cx + bellyHalf, shoulderY + 24 * gp], [xR - neckInX, neckCtrlY], [xR + 8, entryY], 18);
    const seg6 = sampleCubic([xR + 8, entryY], [xR + 52, lerp(baseY, 162, gp)], [524, baseY], [624, baseY], 16);

    function joinSegs(segs) {
      const out = [];
      segs.forEach(function (seg, sIdx) {
        for (let i = sIdx === 0 ? 0 : 1; i < seg.length; i++) out.push(seg[i]);
      });
      return out;
    }

    const fullPts = joinSegs([seg1, seg2, seg3, seg4, seg5, seg6]);
    const loopPts = joinSegs([seg2, seg3, seg4, seg5]);

    // Rechte doorbraak-geul bij fase 4
    const straightPts = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const x = 16 + u * (W - 32);
      const y = baseY - Math.sin(u * Math.PI) * 2.5;
      straightPts.push([x, y]);
    }

    function pathFrom(pts) {
      return pts.map(function (p, i) {
        return (i === 0 ? 'M ' : 'L ') + p[0].toFixed(1) + ',' + p[1].toFixed(1);
      }).join(' ');
    }

    // Tangenten, lokalenormalen & kromming voor nauwkeurige buitenbocht (erosie) en binnenbocht (sedimentatie)
    function analyze(pts) {
      const n = pts.length;
      const arr = [];
      for (let i = 0; i < n; i++) {
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(n - 1, i + 1)];
        let tx = next[0] - prev[0];
        let ty = next[1] - prev[1];
        const tl = Math.hypot(tx, ty) || 1;
        tx /= tl;
        ty /= tl;
        const p2 = pts[Math.max(0, i - 3)];
        const n2 = pts[Math.min(n - 1, i + 3)];
        const v1x = pts[i][0] - p2[0];
        const v1y = pts[i][1] - p2[1];
        const v2x = n2[0] - pts[i][0];
        const v2y = n2[1] - pts[i][1];
        const l1 = Math.hypot(v1x, v1y) || 1;
        const l2 = Math.hypot(v2x, v2y) || 1;
        const cross = (v1x * v2y - v1y * v2x) / (l1 * l2);
        arr.push({ x: pts[i][0], y: pts[i][1], tx: tx, ty: ty, nx: -ty, ny: tx, k: cross });
      }
      return arr;
    }

    const activePts = isCutoff ? straightPts : fullPts;
    const activeInfo = analyze(activePts);

    // Bouw gekleurde erosie- (buitenbocht) en sedimentatiestroken (binnenbocht) in fases 1–3
    let erosionBandsHtml = '';
    let sedBandsHtml = '';
    if (!isCutoff && g > 0.06) {
      const thresh = 0.010;
      let eroSeg = [];
      let sedSeg = [];
      const flushSeg = function (seg, isEro) {
        if (seg.length < 3) return;
        const d = pathFrom(seg);
        if (isEro) {
          erosionBandsHtml +=
            '<path d="' + d + '" fill="none" stroke="#c88635" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" opacity="' + Math.min(0.88, 0.25 + g * 0.65).toFixed(2) + '" />' +
            '<path d="' + d + '" fill="none" stroke="#a6641d" stroke-width="11" stroke-linecap="round" stroke-dasharray="1.5 6" opacity="0.55" />';
        } else {
          sedBandsHtml +=
            '<path d="' + d + '" fill="none" stroke="#f2cf46" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="' + Math.min(0.95, 0.30 + g * 0.68).toFixed(2) + '" />';
        }
      };

      for (let i = 1; i < activeInfo.length - 1; i++) {
        const it = activeInfo[i];
        if (Math.abs(it.k) > thresh) {
          // cross > 0 -> buigt rechtsom (+y bij +x), dus buitenbocht = (-nx, -ny), binnenbocht = (+nx, +ny)
          const signOut = it.k > 0 ? -1 : 1;
          const outP = [it.x + it.nx * signOut * (halfW + 3.8), it.y + it.ny * signOut * (halfW + 3.8)];
          const inP = [it.x - it.nx * signOut * (halfW + 2.4), it.y - it.ny * signOut * (halfW + 2.4)];
          if (eroSeg.length && Math.hypot(outP[0] - eroSeg[eroSeg.length - 1][0], outP[1] - eroSeg[eroSeg.length - 1][1]) > 26) {
            flushSeg(eroSeg, true);
            eroSeg = [];
          }
          if (sedSeg.length && Math.hypot(inP[0] - sedSeg[sedSeg.length - 1][0], inP[1] - sedSeg[sedSeg.length - 1][1]) > 26) {
            flushSeg(sedSeg, false);
            sedSeg = [];
          }
          eroSeg.push(outP);
          sedSeg.push(inP);
        } else {
          if (eroSeg.length) { flushSeg(eroSeg, true); eroSeg = []; }
          if (sedSeg.length) { flushSeg(sedSeg, false); sedSeg = []; }
        }
      }
      if (eroSeg.length) flushSeg(eroSeg, true);
      if (sedSeg.length) flushSeg(sedSeg, false);
    }

    // Stroomdraad (snelste stroming) verschuift in bochten duidelijk richting de buitenbocht!
    const flowPts = activeInfo.map(function (it) {
      const shift = Math.max(-5.5, Math.min(5.5, -it.k * 42.0));
      return [it.x + it.nx * shift, it.y + it.ny * shift];
    });
    const flowD = pathFrom(flowPts);

    // Pijlpunten langs de snelste stroomdraad
    let arrowsHtml = '';
    const arrowFracs = isCutoff ? [0.14, 0.34, 0.50, 0.68, 0.86] : [0.09, 0.24, 0.39, 0.50, 0.61, 0.76, 0.91];
    arrowFracs.forEach(function (frac) {
      const idx = Math.max(1, Math.min(flowPts.length - 2, Math.round(frac * (flowPts.length - 1))));
      const p0 = flowPts[idx - 1];
      const p1 = flowPts[idx + 1];
      const ang = (Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) * 180) / Math.PI;
      const p = flowPts[idx];
      arrowsHtml +=
        '<path d="M -5,-3.6 L 3.5,0 L -5,3.6" transform="translate(' + p[0].toFixed(1) + ',' + p[1].toFixed(1) + ') rotate(' + ang.toFixed(1) + ')" fill="none" stroke="#155e75" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />';
    });

    // Fase 4: Afgesneden hoefijzermeer + gele sedimentprop in de hals
    let oxbowHtml = '';
    if (isCutoff) {
      const oxD = pathFrom(loopPts);
      const plugOp = Math.min(1, 0.45 + cutF * 0.55).toFixed(2);
      const plugW = (38 + cutF * 18).toFixed(1);
      oxbowHtml =
        '<path d="' + oxD + '" fill="none" stroke="#7fb3cc" stroke-width="23" stroke-linecap="round" opacity="0.92" />' +
        '<path d="' + oxD + '" fill="none" stroke="#a8d5ea" stroke-width="17" stroke-linecap="round" opacity="0.95" />' +
        // Gele sediment-afzetting (dichtslibben) tussen de rechte rivier en beide afgesneden uiteinden
        '<polygon points="' + (cx - Number(plugW) * 0.85).toFixed(1) + ',148 ' + (cx - 18) + ',124 ' + cx + ',139 ' + (cx + 18) + ',124 ' + (cx + Number(plugW) * 0.85).toFixed(1) + ',148" fill="#f2cf46" stroke="#d9a926" stroke-width="1.2" opacity="' + plugOp + '" />' +
        '<text x="' + cx + '" y="' + (topY + 48).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="11.5" font-weight="700" fill="#164e63">Hoefijzermeer</text>' +
        '<text x="' + cx + '" y="' + (topY + 61).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.4" fill="#3b6e82">afgesneden lus (stilstaand water)</text>';
    }

    // Veilig geplaatste oevervegetatie (min. 26 px afstand tot rivier én hoefijzermeer!)
    let vegHtml = '';
    if (bankVeg) {
      const checkPts = isCutoff ? fullPts.concat(straightPts) : fullPts;
      const candidates = [
        [44, 122], [86, 118], [134, 114], [178, 92], [198, 56], [148, 62], [96, 68], [52, 74],
        [44, 186], [108, 188], [178, 186], [248, 188], [392, 188], [462, 186], [534, 188], [592, 184],
        [458, 94], [504, 118], [556, 120], [598, 118], [492, 82], [568, 86], [320, 108]
      ];
      candidates.forEach(function (pt, idx) {
        let minD = 9999;
        for (let i = 0; i < checkPts.length; i += 2) {
          const d = Math.hypot(pt[0] - checkPts[i][0], pt[1] - checkPts[i][1]);
          if (d < minD) minD = d;
        }
        if (minD >= 26) {
          vegHtml +=
            '<circle cx="' + pt[0] + '" cy="' + pt[1] + '" r="4.8" fill="' + (idx % 2 === 0 ? '#2f6b47' : '#3d7f55') + '" opacity="0.72" />';
        }
      });
    }

    // Dwarsdoorsnede-lijn A–B over de top van de bocht (fases 2 & 3)
    let labelsHtml = '';
    if (t < 0.20) {
      labelsHtml +=
        '<circle cx="' + cx + '" cy="' + (topY + 13).toFixed(1) + '" r="5.5" fill="#7c6c5e" stroke="#ffffff" stroke-width="1.2" />' +
        '<text x="' + cx + '" y="' + (topY - 10).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.8" font-weight="700" fill="#4b3f35">Kleine verstoring duwt de stroom opzij</text>';
    } else if (!isCutoff) {
      // A (buitenbocht) -> B (binnenbocht)
      labelsHtml +=
        '<line x1="' + cx + '" y1="' + (topY - 15).toFixed(1) + '" x2="' + cx + '" y2="' + (topY + 23).toFixed(1) + '" stroke="#162521" stroke-width="1.5" stroke-dasharray="3.5 2.5" />' +
        '<text x="' + cx + '" y="' + (topY - 21).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.2" font-weight="700" fill="#92400e">A · buitenbocht (erosie)</text>' +
        '<text x="' + cx + '" y="' + (topY + 41).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="9.8" font-weight="700" fill="#7a5b00" paint-order="stroke" stroke="#e5eccb" stroke-width="3.2" stroke-linejoin="round">B · binnenbocht (sedimentatie)</text>';
      if (g >= 0.66) {
        labelsHtml +=
          '<line x1="' + (xL + 10).toFixed(1) + '" y1="145" x2="' + (xR - 10).toFixed(1) + '" y2="145" stroke="#991b1b" stroke-width="1.6" />' +
          '<text x="' + cx + '" y="182" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.6" font-weight="700" fill="#991b1b">meanders komen dichter bij elkaar (smalle hals)</text>';
      }
    } else {
      labelsHtml +=
        '<text x="' + cx + '" y="184" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.6" font-weight="700" fill="#164e63">rivier breekt door &middot; uiteinden slibben dicht</text>';
    }

    // Compacte legenda rechtsboven (altijd vrij van de Ω-lus die tot x≈418 loopt!)
    const legendHtml =
      '<g transform="translate(442,10)">' +
        '<rect x="0" y="0" width="188" height="58" rx="6" fill="rgba(252,250,245,0.95)" stroke="rgba(22,39,34,0.2)" stroke-width="1" />' +
        '<text x="10" y="14" font-family="IBM Plex Mono, monospace" font-size="8.4" font-weight="500" fill="#162521">LEGENDA</text>' +
        '<rect x="10" y="21" width="16" height="9" rx="2" fill="#c88635" stroke="#a6641d" stroke-width="0.8" />' +
        '<text x="32" y="29" font-family="Atkinson Hyperlegible, sans-serif" font-size="9.5" fill="#162521">erosie (buitenbocht)</text>' +
        '<rect x="10" y="34" width="16" height="9" rx="2" fill="#f2cf46" stroke="#d9a926" stroke-width="0.8" />' +
        '<text x="32" y="42" font-family="Atkinson Hyperlegible, sans-serif" font-size="9.5" fill="#162521">sedimentatie (binnenbocht)</text>' +
        '<line x1="10" y1="51" x2="26" y2="51" stroke="#155e75" stroke-width="1.8" />' +
        '<path d="M 22,48 L 27,51 L 22,54" fill="none" stroke="#155e75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />' +
        '<text x="32" y="54" font-family="Atkinson Hyperlegible, sans-serif" font-size="9.5" fill="#162521">snelste stroming</text>' +
      '</g>';

    const riverD = pathFrom(activePts);

    return (
      '<svg class="lab-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Bovenaanzicht van de vorming van een meander en hoefijzermeer">' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="8" fill="#e5eccb" />' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="8" fill="none" stroke="rgba(22,39,34,0.12)" />' +
        vegHtml +
        oxbowHtml +
        erosionBandsHtml +
        sedBandsHtml +
        // Actieve riviergeul
        '<path d="' + riverD + '" fill="none" stroke="#5b96b5" stroke-width="' + (halfW * 2 + 2.4) + '" stroke-linecap="round" stroke-linejoin="round" />' +
        '<path d="' + riverD + '" fill="none" stroke="#a6d5eb" stroke-width="' + (halfW * 2 - 1.2) + '" stroke-linecap="round" stroke-linejoin="round" />' +
        '<path d="' + flowD + '" fill="none" stroke="#155e75" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.88" />' +
        arrowsHtml +
        labelsHtml +
        legendHtml +
        '<text x="14" y="18" font-family="IBM Plex Mono, monospace" font-size="8.8" fill="#374a44">STROOMRICHTING &rarr;</text>' +
        '<text x="' + (W - 14) + '" y="' + (H - 8) + '" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="8.5" fill="#374a44">Oevervegetatie: ' + (bankVeg ? 'AAN' : 'UIT') + '</text>' +
      '</svg>'
    );
  }

  function buildCrossSectionSvg(tPct) {
    const t = Math.max(0, Math.min(1, tPct / 100));
    const asym = Math.min(1, t / 0.7);
    const leftDepth = 30 + asym * 19;   // max y = 24 + 49 = 73 (ruimschoots boven onderschrift!)
    const rightDepth = 28 - asym * 12;  // ondiepere glij-oever
    const W = 640;
    const H = 96;
    const waterY = 24;

    const bedPath =
      'M 0,18 L 88,18 Q 112,' + (waterY + leftDepth * 0.90).toFixed(1) + ' 172,' + (waterY + leftDepth).toFixed(1) +
      ' Q 312,' + (waterY + (leftDepth + rightDepth) * 0.48).toFixed(1) + ' 452,' + (waterY + rightDepth).toFixed(1) +
      ' L 548,20 L 640,20 L 640,' + H + ' L 0,' + H + ' Z';

    return (
      '<svg class="lab-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Dwarsdoorsnede A tot B door de rivierbocht">' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="6" fill="#f7f4ec" />' +
        '<rect x="82" y="' + waterY + '" width="474" height="54" fill="#82bfd9" opacity="0.82" />' +
        '<path d="' + bedPath + '" fill="#8f7858" />' +
        '<path d="M 408,' + (waterY + rightDepth + 1).toFixed(1) + ' Q 468,' + (waterY + rightDepth - 5).toFixed(1) + ' 546,20 L 546,27 Q 472,' + (waterY + rightDepth + 8).toFixed(1) + ' 408,' + (waterY + rightDepth + 8).toFixed(1) + ' Z" fill="#f2cf46" />' +
        '<text x="12" y="13" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="500" fill="#991b1b">A · STOOTOEVER (diep &amp; snel → erosie)</text>' +
        '<text x="' + (W - 12) + '" y="13" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9.2" font-weight="500" fill="#92400e">B · GLIJ-OEVER (ondiep &amp; traag → zandbank)</text>' +
        '<text x="320" y="89" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10" fill="#fcfaf5">Dwarsdoorsnede A–B: door de bochtwerking slijt A steil uit en groeit B aan met zand</text>' +
      '</svg>'
    );
  }

  function buildBalanceSvg(energyScore, loadScore) {
    // Positieve diff -> links zwaarder (waterenergie wint = EROSIE)
    // Negatieve diff -> rechts zwaarder (sediment wint = SEDIMENTATIE)
    const diff = energyScore - loadScore;
    const tiltDeg = Math.max(-18, Math.min(18, -diff * 0.24));
    const rad = (tiltDeg * Math.PI) / 180;
    const cx = 320;
    const cy = 96;
    const halfBeam = 158;
    const lx = cx - Math.cos(rad) * halfBeam;
    const ly = cy - Math.sin(rad) * halfBeam;
    const rx = cx + Math.cos(rad) * halfBeam;
    const ry = cy + Math.sin(rad) * halfBeam;

    const leftColor = diff > 12 ? '#b91c1c' : '#1e5a78';
    const rightColor = diff < -12 ? '#b45309' : '#6c5a44';
    const beamState = diff > 12 ? 'EROSIE (bodem schuurt uit)' : (diff < -12 ? 'SEDIMENTATIE (zand/grind hoopt op)' : 'DYNAMISCH EVENWICHT');
    const badgeFill = diff > 12 ? '#fef2f2' : (diff < -12 ? '#fef3e2' : '#e5f0eb');
    const badgeStroke = diff > 12 ? '#991b1b' : (diff < -12 ? '#b45309' : '#1f4539');
    const badgeText = diff > 12 ? '#991b1b' : (diff < -12 ? '#92400e' : '#1f4539');

    return (
      '<svg class="lab-svg" viewBox="0 0 640 228" role="img" aria-label="Rivierbalans tussen waterenergie en sedimentaanvoer">' +
        '<rect x="0" y="0" width="640" height="228" rx="8" fill="#f7f4ec" />' +
        // Voetstuk & draaipunt
        '<polygon points="320,96 292,172 348,172" fill="#374a44" />' +
        '<rect x="256" y="172" width="128" height="12" rx="4" fill="#1f4539" />' +
        // Statusbadge bovenin
        '<rect x="195" y="10" width="250" height="24" rx="12" fill="' + badgeFill + '" stroke="' + badgeStroke + '" stroke-width="1.4" />' +
        '<text x="320" y="26" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10.2" font-weight="500" fill="' + badgeText + '">' + beamState + '</text>' +
        // Balansbalk
        '<line x1="' + lx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + ry.toFixed(1) + '" stroke="#162521" stroke-width="7" stroke-linecap="round" />' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="#d97706" stroke="#fcfaf5" stroke-width="2" />' +
        // Linkerschaal: Waterenergie (Afvoer x Verhang)
        '<line x1="' + lx.toFixed(1) + '" y1="' + ly.toFixed(1) + '" x2="' + lx.toFixed(1) + '" y2="' + (ly + 24).toFixed(1) + '" stroke="#485c56" stroke-width="2" />' +
        '<rect x="' + (lx - 66).toFixed(1) + '" y="' + (ly + 24).toFixed(1) + '" width="132" height="36" rx="7" fill="' + leftColor + '" />' +
        '<text x="' + lx.toFixed(1) + '" y="' + (ly + 39).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.4" font-weight="700" fill="#ffffff">Waterenergie</text>' +
        '<text x="' + lx.toFixed(1) + '" y="' + (ly + 53).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="#e0f2fe">afvoer × verhang = ' + Math.round(energyScore) + '</text>' +
        // Rechterschaal: Sedimentlading (Sediment x Korrelgrootte)
        '<line x1="' + rx.toFixed(1) + '" y1="' + ry.toFixed(1) + '" x2="' + rx.toFixed(1) + '" y2="' + (ry + 24).toFixed(1) + '" stroke="#485c56" stroke-width="2" />' +
        '<rect x="' + (rx - 66).toFixed(1) + '" y="' + (ry + 24).toFixed(1) + '" width="132" height="36" rx="7" fill="' + rightColor + '" />' +
        '<text x="' + rx.toFixed(1) + '" y="' + (ry + 39).toFixed(1) + '" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.4" font-weight="700" fill="#ffffff">Sedimentlading</text>' +
        '<text x="' + rx.toFixed(1) + '" y="' + (ry + 53).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.2" fill="#fef3e2">aanvoer × grootte = ' + Math.round(loadScore) + '</text>' +
        '<text x="320" y="217" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="9.8" fill="#485c56">Geïnspireerd op Lane’s Balance (Practical Engineering): een rivier zoekt steeds opnieuw evenwicht</text>' +
      '</svg>'
    );
  }

  function buildWaterfallCrossSectionSvg(tPct) {
    const t = Math.max(0, Math.min(1, tPct / 100));
    const W = 640;
    const H = 218;
    const origX = 420;
    // Terugtrekking van de watervalrand: 420 -> 342 -> 262
    const lipX = origX - t * 158;
    const topY = 58;
    const hardBottomY = 102;
    const softBottomY = 176;
    const poolSurfaceY = 166;
    const poolFloorY = 198;

    // Cyclus van ondermijning (groeit diep uit vlak voor een nieuwe instorting!)
    const cycle = (t * 2.5) % 1.0;
    const undercutDepth = 12 + Math.sin(Math.min(1, cycle * 1.15) * Math.PI * 0.5) * 32;
    const caveRightX = lipX;
    const caveBackX = Math.max(110, lipX - undercutDepth);
    const waterLandX = lipX + 44;

    // Harde kalksteenlaag (bovenste band) met subtiele gelaagde lijnen
    const hardRect =
      '<rect x="64" y="' + topY + '" width="' + (lipX - 64).toFixed(1) + '" height="' + (hardBottomY - topY) + '" fill="#b9b1a3" stroke="#6f675a" stroke-width="1.3" />' +
      '<line x1="64" y1="73" x2="' + lipX.toFixed(1) + '" y2="73" stroke="#8e8577" stroke-width="0.9" stroke-dasharray="14 6" />' +
      '<line x1="64" y1="88" x2="' + lipX.toFixed(1) + '" y2="88" stroke="#8e8577" stroke-width="0.9" stroke-dasharray="18 8" />';

    // Zachte zandsteenlaag (onderste band) met gekromde ondermijningsholte
    const softPath =
      'M 64,' + hardBottomY +
      ' L ' + caveRightX.toFixed(1) + ',' + hardBottomY +
      ' Q ' + (caveRightX - 4).toFixed(1) + ',118 ' + caveBackX.toFixed(1) + ',138' +
      ' Q ' + (caveBackX - 6).toFixed(1) + ',160 ' + (lipX - 8).toFixed(1) + ',' + softBottomY +
      ' L 64,' + softBottomY + ' Z';

    // Donkere holteschaduw onder de overhang
    const caveShadow =
      'M ' + caveRightX.toFixed(1) + ',' + hardBottomY +
      ' Q ' + (caveRightX - 4).toFixed(1) + ',118 ' + caveBackX.toFixed(1) + ',138' +
      ' Q ' + (caveBackX - 6).toFixed(1) + ',160 ' + (lipX - 8).toFixed(1) + ',' + softBottomY +
      ' L ' + (lipX + 12).toFixed(1) + ',' + softBottomY +
      ' L ' + (lipX + 12).toFixed(1) + ',' + hardBottomY + ' Z';

    // Rivierbedding stroomafwaarts & kolkgat (plunge pool)
    const bedPath =
      'M 64,' + softBottomY +
      ' L ' + (lipX - 8).toFixed(1) + ',' + softBottomY +
      ' Q ' + (waterLandX - 6).toFixed(1) + ',' + poolFloorY + ' ' + (waterLandX + 42).toFixed(1) + ',' + (poolFloorY - 8) +
      ' Q ' + (waterLandX + 96).toFixed(1) + ',174 590,174 L 590,218 L 64,218 Z';

    // Vallend water (gebogen watergordijn + schuimstrepen)
    const waterTop =
      '<path d="M 64,45 L ' + (lipX + 4).toFixed(1) + ',45 Q ' + (lipX + 38).toFixed(1) + ',49 ' + (waterLandX + 14).toFixed(1) + ',' + (poolSurfaceY + 2) +
      ' L ' + (waterLandX - 18).toFixed(1) + ',' + (poolSurfaceY + 2) +
      ' Q ' + (lipX + 10).toFixed(1) + ',76 ' + (lipX - 6).toFixed(1) + ',58 L 64,58 Z" fill="#4fa2cc" opacity="0.90" />';

    const foamLines =
      '<path d="M ' + (lipX + 2).toFixed(1) + ',52 Q ' + (lipX + 24).toFixed(1) + ',88 ' + (waterLandX - 4).toFixed(1) + ',162" fill="none" stroke="#eaf8ff" stroke-width="2.2" stroke-dasharray="10 6" opacity="0.9" />' +
      '<path d="M ' + (lipX + 8).toFixed(1) + ',54 Q ' + (lipX + 32).toFixed(1) + ',90 ' + (waterLandX + 5).toFixed(1) + ',162" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-dasharray="8 8" opacity="0.82" />';

    // Kolkgat-water + wervelende schuimring
    const poolWater =
      '<path d="M ' + (lipX - 6).toFixed(1) + ',' + poolSurfaceY +
      ' L 590,' + poolSurfaceY + ' L 590,175 Q ' + (waterLandX + 90).toFixed(1) + ',175 ' + (waterLandX + 38).toFixed(1) + ',' + (poolFloorY - 8) +
      ' Q ' + (waterLandX - 4).toFixed(1) + ',' + poolFloorY + ' ' + (lipX - 6).toFixed(1) + ',' + softBottomY + ' Z" fill="#3a8cb8" opacity="0.86" />' +
      '<ellipse cx="' + waterLandX.toFixed(1) + '" cy="' + (poolSurfaceY + 1) + '" rx="26" ry="5.5" fill="#e8f8ff" opacity="0.85" />';

    // Opspattende druppels
    const spray =
      '<circle cx="' + (waterLandX - 24).toFixed(1) + '" cy="154" r="2.2" fill="#e0f2fe" />' +
      '<circle cx="' + (waterLandX - 18).toFixed(1) + '" cy="146" r="1.8" fill="#ffffff" />' +
      '<circle cx="' + (waterLandX + 26).toFixed(1) + '" cy="152" r="2.2" fill="#e0f2fe" />' +
      '<circle cx="' + (waterLandX + 19).toFixed(1) + '" cy="143" r="1.6" fill="#ffffff" />';

    // Afgevallen rotsblokken in het kolkgat (hoe verder teruggetrokken, hoe meer blokken!)
    let blocksHtml = '';
    const blockCount = t < 0.25 ? 2 : (t < 0.65 ? 4 : 6);
    for (let i = 0; i < blockCount; i++) {
      const bx = lipX + 22 + i * 26;
      const by = 176 + (i % 2) * 5;
      if (bx > 530) continue;
      blocksHtml += '<polygon points="' + bx.toFixed(1) + ',' + by + ' ' + (bx + 15).toFixed(1) + ',' + (by - 7) + ' ' + (bx + 22).toFixed(1) + ',' + (by + 4) + ' ' + (bx + 4).toFixed(1) + ',' + (by + 8) + '" fill="#a89f91" stroke="#5f574b" stroke-width="1" />';
    }

    // Oorspronkelijke positie-stippellijn (voor duidelijk terugtrekkingseffect)
    const origLine =
      t > 0.06
        ? '<line x1="' + origX + '" y1="34" x2="' + origX + '" y2="162" stroke="#991b1b" stroke-width="1.5" stroke-dasharray="4 3" />' +
          '<text x="' + (origX + 4) + '" y="42" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="500" fill="#991b1b">Oorspronkelijke plek</text>' +
          '<line x1="' + (origX - 6) + '" y1="34" x2="' + (lipX + 6).toFixed(1) + '" y2="34" stroke="#991b1b" stroke-width="1.6" />' +
          '<path d="M ' + (lipX + 12).toFixed(1) + ',30.5 L ' + (lipX + 4).toFixed(1) + ',34 L ' + (lipX + 12).toFixed(1) + ',37.5" fill="none" stroke="#991b1b" stroke-width="1.5" stroke-linecap="round" />' +
          '<text x="' + ((origX + lipX) * 0.5).toFixed(1) + '" y="27" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="500" fill="#991b1b">&larr; trekt terug</text>'
        : '';

    // Stromingspijl op de bovenste rivier
    const flowArrow =
      '<line x1="120" y1="51" x2="188" y2="51" stroke="#155e75" stroke-width="1.8" />' +
      '<path d="M 182,47.5 L 190,51 L 182,54.5" fill="none" stroke="#155e75" stroke-width="1.6" stroke-linecap="round" />';

    return (
      '<svg class="lab-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Dwarsdoorsnede van de vorming en terugtrekking van een waterval">' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="8" fill="#eef4f7" />' +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="8" fill="none" stroke="rgba(22,39,34,0.12)" />' +
        // Subtiele grasrand bovenop
        '<rect x="64" y="54" width="' + (lipX - 64).toFixed(1) + '" height="5" fill="#4f7d48" />' +
        '<path d="' + caveShadow + '" fill="#3c3128" opacity="0.88" />' +
        '<path d="' + softPath + '" fill="#d6b481" stroke="#8f6f42" stroke-width="1.2" />' +
        hardRect +
        '<path d="' + bedPath + '" fill="#7c6850" />' +
        poolWater +
        blocksHtml +
        waterTop +
        foamLines +
        spray +
        flowArrow +
        origLine +
        // Heldere, niet-overlappende Nederlandse labels
        '<text x="76" y="83" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.2" font-weight="700" fill="#2d2924">Harde laag (kalksteen)</text>' +
        '<text x="76" y="142" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.2" font-weight="700" fill="#5e4321">Zachte laag (zandsteen)</text>' +
        '<text x="' + Math.max(138, caveBackX + 8).toFixed(1) + '" y="192" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="8.6" font-weight="500" fill="#fcfaf5">Ondermijning</text>' +
        '<text x="' + Math.min(542, waterLandX + 48).toFixed(1) + '" y="159" font-family="Atkinson Hyperlegible, sans-serif" font-size="10" font-weight="700" fill="#164e63">Kolkgat</text>' +
        '<text x="14" y="18" font-family="IBM Plex Mono, monospace" font-size="8.6" fill="#374a44">STROOMRICHTING &rarr; (Schaffhausen / Rheinfall)</text>' +
        '<text x="582" y="209" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#fcfaf5">Afgebroken blokken in kolkgat</text>' +
      '</svg>'
    );
  }

  function renderLab() {
    dom.badge.textContent = 'Interactief Lab · Stroomgoot, Waterval & Rivierbalans';
    dom.bar.style.width = '100%';

    const subBarHtml =
      '<div class="lab-subtabs" role="tablist" aria-label="Kies simulatie">' +
        '<button type="button" class="lab-subtab-btn' + (state.labSub === 'meander' ? ' is-active' : '') + '" data-lab-sub="meander">A. Meander &amp; hoefijzermeer</button>' +
        '<button type="button" class="lab-subtab-btn' + (state.labSub === 'waterfall' ? ' is-active' : '') + '" data-lab-sub="waterfall">B. Waterval (Schaffhausen)</button>' +
        '<button type="button" class="lab-subtab-btn' + (state.labSub === 'balance' ? ' is-active' : '') + '" data-lab-sub="balance">C. De Rivierbalans</button>' +
      '</div>';

    if (state.labSub === 'waterfall') {
      dom.title.textContent = 'Lab: Waterval & terugtrekking';
      const WF_STEPS = [
        'Een rivier stroomt over een harde gesteentelaag (kalksteen) boven een zachtere laag (zandsteen).',
        'Het zachte gesteente slijt veel sneller weg dan het harde gesteente erboven.',
        'Ondermijning: vallend water en opspattend grind hollen de zachte laag onder de rand uit.',
        'Zonder steun breekt het overhangende stuk hard gesteente af en stort in het diepe kolkgat.',
        'De waterval trekt langzaam stroomopwaarts terug en laat een steile kloof achter.'
      ];

      function activeStepIndex(pct) {
        if (pct < 18) return 0;
        if (pct < 38) return 1;
        if (pct < 60) return 2;
        if (pct < 82) return 3;
        return 4;
      }

      const curStep = activeStepIndex(state.waterfallT);
      const stepsHtml = WF_STEPS.map(function (txt, idx) {
        return (
          '<li class="wf-step-item' + (idx === curStep ? ' is-active' : '') + '" data-wf-step="' + idx + '">' +
            '<span class="wf-step-num">' + (idx + 1) + '</span>' +
            '<span>' + escapeHtml(txt) + '</span>' +
          '</li>'
        );
      }).join('');

      dom.body.innerHTML =
        subBarHtml +
        '<div class="lab-stage-card" id="lab-wf-visual">' +
          buildWaterfallCrossSectionSvg(state.waterfallT) +
        '</div>' +
        '<div class="lab-controls-bar">' +
          '<button type="button" id="lab-wf-play" class="calc-check-btn">' + (state.waterfallPlaying ? 'Pauze' : 'Afspelen') + '</button>' +
          '<input type="range" id="lab-wf-slider" class="sim-slider" min="0" max="100" step="1" value="' + state.waterfallT + '" aria-label="Terugtrekking van de waterval in de tijd" />' +
        '</div>' +
        '<div class="lab-stage-pills">' +
          '<button type="button" class="lab-pill-btn' + (state.waterfallT < 30 ? ' is-active' : '') + '" data-wf-jump="8">Fase 1: Start</button>' +
          '<button type="button" class="lab-pill-btn' + (state.waterfallT >= 30 && state.waterfallT < 70 ? ' is-active' : '') + '" data-wf-jump="50">Fase 2: Ondermijning</button>' +
          '<button type="button" class="lab-pill-btn' + (state.waterfallT >= 70 ? ' is-active' : '') + '" data-wf-jump="92">Fase 3: Teruggetrokken</button>' +
        '</div>' +
        '<ol class="wf-steps-list" id="lab-wf-steps">' + stepsHtml + '</ol>' +
        '<div class="wf-summary-box">&#9733; Watervallen ontstaan en trekken terug door ongelijke erosie van hard en zacht gesteente.</div>';

      dom.footer.innerHTML =
        '<button type="button" class="quiz-jump-btn" id="lab-jump-3d-wf">Bekijk Waterval in 3D &rarr;</button>' +
        '<div class="quiz-footer-right">' +
          '<button type="button" id="lab-close-btn" class="nav-step-btn nav-step-primary">Sluiten</button>' +
        '</div>';

      function updateWaterfallInPlace() {
        const curT = state.waterfallT;
        const visEl = document.getElementById('lab-wf-visual');
        if (visEl) visEl.innerHTML = buildWaterfallCrossSectionSvg(curT);
        const sIdx = activeStepIndex(curT);
        dom.body.querySelectorAll('[data-wf-step]').forEach(function (li) {
          li.classList.toggle('is-active', Number(li.getAttribute('data-wf-step')) === sIdx);
        });
        dom.body.querySelectorAll('[data-wf-jump]').forEach(function (b) {
          const j = Number(b.getAttribute('data-wf-jump'));
          const act = (j === 8 && curT < 30) || (j === 50 && curT >= 30 && curT < 70) || (j === 92 && curT >= 70);
          b.classList.toggle('is-active', act);
        });
        const sl = document.getElementById('lab-wf-slider');
        if (sl && Number(sl.value) !== Math.round(curT)) sl.value = String(Math.round(curT));
      }

      document.getElementById('lab-wf-play').addEventListener('click', function () {
        if (state.waterfallPlaying) {
          stopMeanderAnim();
          const pb = document.getElementById('lab-wf-play');
          if (pb) pb.textContent = 'Afspelen';
          return;
        }
        if (state.waterfallT >= 98) state.waterfallT = 0;
        state.waterfallPlaying = true;
        document.getElementById('lab-wf-play').textContent = 'Pauze';
        state.waterfallTimer = setInterval(function () {
          if (!isOpen() || state.activeTab !== 'lab' || state.labSub !== 'waterfall') {
            stopMeanderAnim();
            return;
          }
          state.waterfallT = Math.min(100, state.waterfallT + 1.35);
          if (state.waterfallT >= 100) {
            stopMeanderAnim();
            const pb = document.getElementById('lab-wf-play');
            if (pb) pb.textContent = 'Afspelen';
          }
          updateWaterfallInPlace();
        }, 70);
      });

      document.getElementById('lab-wf-slider').addEventListener('input', function (e) {
        stopMeanderAnim();
        const pb = document.getElementById('lab-wf-play');
        if (pb) pb.textContent = 'Afspelen';
        state.waterfallT = Number(e.target.value);
        updateWaterfallInPlace();
      });

      dom.body.querySelectorAll('[data-wf-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopMeanderAnim();
          state.waterfallT = Number(btn.getAttribute('data-wf-jump'));
          updateWaterfallInPlace();
        });
      });

      document.getElementById('lab-jump-3d-wf').addEventListener('click', function () {
        jumpTo3D({ sectionIdx: 1, progress: 0.245, hotspotId: 'waterval', channelized: null });
      });
    } else if (state.labSub === 'meander') {
      dom.title.textContent = 'Lab: Meander-groei & hoefijzermeer';
      const t = state.meanderT;
      let phaseTitle = '1. Kleine verstoring';
      let phaseText =
        'Een volkomen rechte rivier is in de natuur onstabiel. Eén kleine obstakel (zoals een steen of hol) duwt de snelste stroomdraad een beetje naar één oever.';
      if (t >= 22 && t < 56) {
        phaseTitle = '2. Zelfversterkende bochten groeien';
        phaseText =
          'Net als in een snelle autobocht wordt het water naar de buitenbocht geduwd (diep & snel → erosie / stootoever). In de luwe binnenbocht bezinkt zand (ondiep & traag → glij-oever).';
      } else if (t >= 56 && t < 84) {
        phaseTitle = '3. Smalle meanderhals (≈ 6× rivierbreedte)';
        phaseText =
          'De lussen worden steeds ruimer tot de bocht vaak ongeveer 6× zo breed is als de rivier zelf. Het stuk land tussen twee bochten (de meanderhals) wordt gevaarlijk smal.';
      } else if (t >= 84) {
        phaseTitle = '4. Doorbraak & hoefijzermeer!';
        phaseText =
          'Bij hoogwater kiest de rivier de kortere, steilere weg recht door de hals. Beide uiteinden van de oude lus slibben dicht en vormen een boogvormig hoefijzermeer.';
      }

      const vegNote = state.bankVeg
        ? 'Met plantenwortels eroderen de oevers trager en schuiven meanders langzamer op.'
        : 'Zonder oevervegetatie krijgt het water vrij spel en verplaatst de rivier zich veel sneller!';

      dom.body.innerHTML =
        subBarHtml +
        '<div class="lab-stage-card" id="lab-meander-visual">' +
          buildMeanderPlanSvg(t, state.bankVeg) +
          buildCrossSectionSvg(t) +
        '</div>' +
        '<div class="lab-controls-bar">' +
          '<button type="button" id="lab-meander-play" class="calc-check-btn">' + (state.meanderPlaying ? 'Pauze' : 'Afspelen') + '</button>' +
          '<input type="range" id="lab-meander-slider" class="sim-slider" min="0" max="100" step="1" value="' + t + '" aria-label="Ontwikkeling van de meander in de tijd" />' +
          '<button type="button" id="lab-veg-toggle" class="lab-toggle-btn' + (state.bankVeg ? ' is-on' : '') + '">Oevervegetatie: ' + (state.bankVeg ? 'Aan' : 'Uit') + '</button>' +
        '</div>' +
        '<div class="lab-stage-pills">' +
          '<button type="button" class="lab-pill-btn' + (t < 22 ? ' is-active' : '') + '" data-meander-jump="8">1. Verstoring</button>' +
          '<button type="button" class="lab-pill-btn' + (t >= 22 && t < 56 ? ' is-active' : '') + '" data-meander-jump="40">2. Bocht groeit</button>' +
          '<button type="button" class="lab-pill-btn' + (t >= 56 && t < 84 ? ' is-active' : '') + '" data-meander-jump="74">3. Smalle hals</button>' +
          '<button type="button" class="lab-pill-btn' + (t >= 84 ? ' is-active' : '') + '" data-meander-jump="96">4. Hoefijzermeer</button>' +
        '</div>' +
        '<div class="lab-status-card" id="lab-meander-status">' +
          '<strong>' + phaseTitle + '</strong>' +
          escapeHtml(phaseText + ' ' + vegNote) +
        '</div>';

      dom.footer.innerHTML =
        '<button type="button" class="quiz-jump-btn" id="lab-jump-3d-mid">Bekijk meanders in 3D &rarr;</button>' +
        '<div class="quiz-footer-right">' +
          '<button type="button" id="lab-close-btn" class="nav-step-btn nav-step-primary">Sluiten</button>' +
        '</div>';

      function updateMeanderInPlace() {
        const curT = state.meanderT;
        let pTitle = '1. Kleine verstoring';
        let pText =
          'Een volkomen rechte rivier is in de natuur onstabiel. Eén kleine obstakel (zoals een steen of hol) duwt de snelste stroomdraad een beetje naar één oever.';
        if (curT >= 22 && curT < 56) {
          pTitle = '2. Zelfversterkende bochten groeien';
          pText =
            'Net als in een snelle autobocht wordt het water naar de buitenbocht geduwd (diep & snel → erosie / stootoever). In de luwe binnenbocht bezinkt zand (ondiep & traag → glij-oever).';
        } else if (curT >= 56 && curT < 84) {
          pTitle = '3. Smalle meanderhals (≈ 6× rivierbreedte)';
          pText =
            'De lussen worden steeds ruimer tot de bocht vaak ongeveer 6× zo breed is als de rivier zelf. Het stuk land tussen twee bochten (de meanderhals) wordt gevaarlijk smal.';
        } else if (curT >= 84) {
          pTitle = '4. Doorbraak & hoefijzermeer!';
          pText =
            'Bij hoogwater kiest de rivier de kortere, steilere weg recht door de hals. Beide uiteinden van de oude lus slibben dicht en vormen een boogvormig hoefijzermeer.';
        }
        const vNote = state.bankVeg
          ? 'Met plantenwortels eroderen de oevers trager en schuiven meanders langzamer op.'
          : 'Zonder oevervegetatie krijgt het water vrij spel en verplaatst de rivier zich veel sneller!';
        const visEl = document.getElementById('lab-meander-visual');
        const stEl = document.getElementById('lab-meander-status');
        if (visEl) visEl.innerHTML = buildMeanderPlanSvg(curT, state.bankVeg) + buildCrossSectionSvg(curT);
        if (stEl) stEl.innerHTML = '<strong>' + pTitle + '</strong>' + escapeHtml(pText + ' ' + vNote);
        dom.body.querySelectorAll('[data-meander-jump]').forEach(function (b) {
          const j = Number(b.getAttribute('data-meander-jump'));
          const act = (j === 8 && curT < 22) || (j === 40 && curT >= 22 && curT < 56) || (j === 74 && curT >= 56 && curT < 84) || (j === 96 && curT >= 84);
          b.classList.toggle('is-active', act);
        });
        const sl = document.getElementById('lab-meander-slider');
        if (sl && Number(sl.value) !== Math.round(curT)) sl.value = String(Math.round(curT));
      }

      document.getElementById('lab-meander-play').addEventListener('click', function () {
        if (state.meanderPlaying) {
          stopMeanderAnim();
          renderLab();
          return;
        }
        if (state.meanderT >= 98) state.meanderT = 0;
        state.meanderPlaying = true;
        document.getElementById('lab-meander-play').textContent = 'Pauze';
        state.meanderTimer = setInterval(function () {
          if (!isOpen() || state.activeTab !== 'lab' || state.labSub !== 'meander') {
            stopMeanderAnim();
            return;
          }
          const step = state.bankVeg ? 1.4 : 2.6;
          state.meanderT = Math.min(100, state.meanderT + step);
          if (state.meanderT >= 100) {
            stopMeanderAnim();
            const pb = document.getElementById('lab-meander-play');
            if (pb) pb.textContent = 'Afspelen';
          }
          updateMeanderInPlace();
        }, 70);
      });

      document.getElementById('lab-meander-slider').addEventListener('input', function (e) {
        stopMeanderAnim();
        const pb = document.getElementById('lab-meander-play');
        if (pb) pb.textContent = 'Afspelen';
        state.meanderT = Number(e.target.value);
        updateMeanderInPlace();
      });

      document.getElementById('lab-veg-toggle').addEventListener('click', function () {
        state.bankVeg = !state.bankVeg;
        renderLab();
      });

      dom.body.querySelectorAll('[data-meander-jump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopMeanderAnim();
          state.meanderT = Number(btn.getAttribute('data-meander-jump'));
          renderLab();
        });
      });

      document.getElementById('lab-jump-3d-mid').addEventListener('click', function () {
        jumpTo3D({ sectionIdx: 2, progress: 0.44, channelized: false });
      });
    } else {
      dom.title.textContent = 'Lab: De Rivierbalans';
      const energyScore = (state.balDischarge * state.balSlope) / 25; // 100 bij (50,50)
      const loadScore = state.balSediment * 2.0;                         // 100 bij 50
      const diff = energyScore - loadScore;

      let statusCls = '';
      let statusHead = 'Dynamisch evenwicht';
      let statusMsg =
        'De waterenergie past precies bij de hoeveelheid sediment. De rivier vervoert haar lading zonder dat de bodem als geheel sterk daalt of ophoopt.';
      if (diff > 12) {
        statusCls = 'is-erosion';
        statusHead = 'Erosie overheerst (bodeminsnijding)';
        statusMsg =
          'Het water heeft energie over! Ofwel doordat de rivier steiler/korter is gemaakt (kanalisatie) of meer water afvoert, ofwel doordat een meer/stuwdam sediment tegenhoudt. De rivier schuurt haar eigen bodem en oevers weg.';
      } else if (diff < -12) {
        statusCls = 'is-deposition';
        statusHead = 'Sedimentatie overheerst (aanzanding / delta)';
        statusMsg =
          'De lading is te zwaar voor de beschikbare stroming — bijvoorbeeld waar een bergrivier vlakker wordt (puinwaaier) of de Rijn Nederland binnenstroomt. Zand, grind en klei blijven liggen.';
      }

      dom.body.innerHTML =
        subBarHtml +
        '<div class="lab-stage-card" id="lab-balance-visual">' +
          buildBalanceSvg(energyScore, loadScore) +
        '</div>' +
        '<div class="lab-stage-pills">' +
          '<button type="button" class="lab-pill-btn" data-bal-preset="eq">Evenwicht</button>' +
          '<button type="button" class="lab-pill-btn" data-bal-preset="canal">Kanalisatie (rechttrekken)</button>' +
          '<button type="button" class="lab-pill-btn" data-bal-preset="dam">Achter stuwdam / Bodenmeer</button>' +
          '<button type="button" class="lab-pill-btn" data-bal-preset="fan">Voet van de Alpen (puinwaaier)</button>' +
        '</div>' +
        '<div class="lab-sliders-grid">' +
          '<label class="lab-slider-field">' +
            '<span class="lab-slider-head"><strong>Waterafvoer</strong><span class="lab-slider-val" id="lab-val-q">' + state.balDischarge + '%</span></span>' +
            '<input type="range" id="lab-bal-q" class="sim-slider" min="15" max="95" value="' + state.balDischarge + '" />' +
          '</label>' +
          '<label class="lab-slider-field">' +
            '<span class="lab-slider-head"><strong>Verhang (helling)</strong><span class="lab-slider-val" id="lab-val-s">' + state.balSlope + '%</span></span>' +
            '<input type="range" id="lab-bal-s" class="sim-slider" min="15" max="95" value="' + state.balSlope + '" />' +
          '</label>' +
          '<label class="lab-slider-field">' +
            '<span class="lab-slider-head"><strong>Sedimentaanvoer</strong><span class="lab-slider-val" id="lab-val-sed">' + state.balSediment + '%</span></span>' +
            '<input type="range" id="lab-bal-sed" class="sim-slider" min="10" max="95" value="' + state.balSediment + '" />' +
          '</label>' +
        '</div>' +
        '<div class="lab-status-card ' + statusCls + '" id="lab-balance-status">' +
          '<strong>' + statusHead + '</strong>' +
          escapeHtml(statusMsg) +
        '</div>';

      dom.footer.innerHTML =
        '<button type="button" class="quiz-jump-btn" id="lab-jump-3d-canal">Vergelijk Gekanaliseerd in 3D &rarr;</button>' +
        '<div class="quiz-footer-right">' +
          '<button type="button" id="lab-close-btn" class="nav-step-btn nav-step-primary">Sluiten</button>' +
        '</div>';

      function updateBalanceInPlace() {
        const eScore = (state.balDischarge * state.balSlope) / 25;
        const lScore = state.balSediment * 2.0;
        const d = eScore - lScore;
        let sCls = '';
        let sHead = 'Dynamisch evenwicht';
        let sMsg =
          'De waterenergie past precies bij de hoeveelheid sediment. De rivier vervoert haar lading zonder dat de bodem als geheel sterk daalt of ophoopt.';
        if (d > 12) {
          sCls = 'is-erosion';
          sHead = 'Erosie overheerst (bodeminsnijding)';
          sMsg =
            'Het water heeft energie over! Ofwel doordat de rivier steiler/korter is gemaakt (kanalisatie) of meer water afvoert, ofwel doordat een meer/stuwdam sediment tegenhoudt. De rivier schuurt haar eigen bodem en oevers weg.';
        } else if (d < -12) {
          sCls = 'is-deposition';
          sHead = 'Sedimentatie overheerst (aanzanding / delta)';
          sMsg =
            'De lading is te zwaar voor de beschikbare stroming — bijvoorbeeld waar een bergrivier vlakker wordt (puinwaaier) of de Rijn Nederland binnenstroomt. Zand, grind en klei blijven liggen.';
        }
        const visEl = document.getElementById('lab-balance-visual');
        const stEl = document.getElementById('lab-balance-status');
        if (visEl) visEl.innerHTML = buildBalanceSvg(eScore, lScore);
        if (stEl) {
          stEl.className = 'lab-status-card ' + sCls;
          stEl.innerHTML = '<strong>' + sHead + '</strong>' + escapeHtml(sMsg);
        }
        const vq = document.getElementById('lab-val-q');
        const vs = document.getElementById('lab-val-s');
        const vsed = document.getElementById('lab-val-sed');
        if (vq) vq.textContent = state.balDischarge + '%';
        if (vs) vs.textContent = state.balSlope + '%';
        if (vsed) vsed.textContent = state.balSediment + '%';
      }

      document.getElementById('lab-bal-q').addEventListener('input', function (e) {
        state.balDischarge = Number(e.target.value);
        updateBalanceInPlace();
      });
      document.getElementById('lab-bal-s').addEventListener('input', function (e) {
        state.balSlope = Number(e.target.value);
        updateBalanceInPlace();
      });
      document.getElementById('lab-bal-sed').addEventListener('input', function (e) {
        state.balSediment = Number(e.target.value);
        updateBalanceInPlace();
      });

      const presets = {
        eq:    { q: 50, s: 50, sed: 50 },
        canal: { q: 60, s: 78, sed: 42 },
        dam:   { q: 52, s: 50, sed: 14 },
        fan:   { q: 52, s: 24, sed: 82 }
      };
      dom.body.querySelectorAll('[data-bal-preset]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const p = presets[btn.getAttribute('data-bal-preset')];
          if (!p) return;
          state.balDischarge = p.q;
          state.balSlope = p.s;
          state.balSediment = p.sed;
          renderLab();
        });
      });

      document.getElementById('lab-jump-3d-canal').addEventListener('click', function () {
        jumpTo3D({ sectionIdx: 3, progress: 0.82, channelized: true });
      });
    }

    dom.body.querySelectorAll('[data-lab-sub]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopMeanderAnim();
        state.labSub = btn.getAttribute('data-lab-sub') || 'meander';
        renderLab();
      });
    });

    const closeBtn = document.getElementById('lab-close-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
  }

  function render() {
    if (state.activeTab === 'profile') renderProfileTask();
    else if (state.activeTab === 'lab') renderLab();
    else renderConcept();
  }

  // =========================================================================
  // 8. Events & toetsenbordbeveiliging
  // =========================================================================
  dom.openBtn.addEventListener('click', function () {
    openModal(state.activeTab);
  });

  if (dom.openProfileBtn) {
    dom.openProfileBtn.addEventListener('click', function () {
      openModal('profile');
    });
  }

  if (dom.openLabBtn) {
    dom.openLabBtn.addEventListener('click', function () {
      openModal('lab');
    });
  }

  window.openRhineLabSub = function (sub) {
    stopMeanderAnim();
    if (sub === 'meander' || sub === 'waterfall' || sub === 'balance') {
      state.labSub = sub;
    }
    openModal('lab');
  };

  dom.tabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      stopMeanderAnim();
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
