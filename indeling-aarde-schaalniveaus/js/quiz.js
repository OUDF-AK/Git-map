/**
 * ============================================================================
 * DEEL 3: INTERACTIEF ONDERZOEK & QUIZ-PANEEL + BEGRIPPENOVERZICHT
 * Direct gekoppeld aan de 3D-wereldbol (Deel 1) en Schaalniveaus-animatie (Deel 2)
 * ============================================================================
 */
window.GEO_QUIZ = (function () {
  'use strict';

  const CONCEPTS = [
  {
    id: 'evenaar',
    name: 'Evenaar (0° breedte)',
    desc: 'De denkbeeldige cirkel precies tussen de Noordpool en Zuidpool. Verdeelt de aarde in Noorderbreedte (NB) en Zuiderbreedte (ZB).',
    questionIds: ['q1', 'q3'],
    demo: (ctrl) => {
      ctrl.switchTab('globe');
      ctrl.globe.setLayers({ equator: true, hemispheres: true, hemisphereMode: 'ns' });
      ctrl.globe.focusOn(0, 35, 3.05);
      ctrl.globe.openHotspot('equator', false);
    }
  },
  {
    id: 'nulmeridiaan',
    name: 'Nulmeridiaan (0° lengte)',
    desc: 'De halve cirkel van Noordpool naar Zuidpool langs Greenwich (Londen). Scheidt samen met de 180°-meridiaan het Oostelijk en Westelijk halfrond.',
    questionIds: ['q4', 'q5'],
    demo: (ctrl) => {
      ctrl.switchTab('globe');
      ctrl.globe.setLayers({ primeMeridian: true, meridian180: true, hemispheres: true, hemisphereMode: 'ew' });
      ctrl.globe.focusOn(36, 0, 2.8);
      ctrl.globe.openHotspot('primeMeridian', false);
    }
  },
  {
    id: 'halfronden',
    name: 'Halfronden (N/Z & O/W)',
    desc: 'De vier helften van de aarde. Australië ligt op het Zuidelijk en Oostelijk halfrond; Nederland op het Noordelijk en Oostelijk halfrond.',
    questionIds: ['q1', 'q5'],
    demo: (ctrl) => {
      ctrl.switchTab('globe');
      ctrl.globe.setLayers({ equator: true, primeMeridian: true, hemispheres: true, hemisphereMode: 'quad' });
      ctrl.globe.focusOn(-18, 128, 2.95);
    }
  },
  {
    id: 'keerkringen',
    name: 'Keerkringen (23,5° NB / ZB)',
    desc: 'De Kreeftskeerkring (23,5° NB) en de Steenbokskeerkring (23,5° ZB). De Steenbokskeerkring loopt dwars door het midden van Australië.',
    questionIds: ['q2'],
    demo: (ctrl) => {
      ctrl.switchTab('globe');
      ctrl.globe.setLayers({ tropics: true, equator: true });
      ctrl.globe.focusOn(-23.5, 133, 2.45);
      ctrl.globe.openHotspot('tropicCapricorn', false);
    }
  },
  {
    id: 'zoomen',
    name: 'Inzoomen & uitzoomen',
    desc: 'Bij inzoomen zie je een kleiner gebied met meer detail (richting lokaal). Bij uitzoomen zie je een groter gebied met minder detail (richting mondiaal).',
    questionIds: ['q6', 'q7'],
    demo: (ctrl) => {
      ctrl.switchTab('scales');
      ctrl.scales.playAusSequence(0, 4);
    }
  },
  {
    id: 'schaalniveaus',
    name: '5 geografische schaalniveaus',
    desc: 'Van klein naar groot: lokaal (plaats) → regionaal (streek/provincie) → nationaal (land) → continentaal (werelddeel) → mondiaal (wereld).',
    questionIds: ['q6', 'q10'],
    demo: (ctrl) => {
      ctrl.switchTab('scales');
      ctrl.scales.setSubView('australia');
      ctrl.scales.pulseHint('scales', 'Bekijk de 5 schaalniveaus naast de kaart!');
    }
  },
  {
    id: 'generalisatie',
    name: 'Generalisatie & kaartschaal',
    desc: 'Wanneer je uitzoomt naar een kleinere schaal (zoals van 1:25.000 naar 1:100.000), worden details weggelaten of vereenvoudigd (huizen worden wijkvlakken).',
    questionIds: ['q8', 'q9'],
    demo: (ctrl) => {
      ctrl.switchTab('scales');
      ctrl.scales.setNlCompare(true);
    }
  }
];

  const QUESTIONS = [
  // =========================================================================
  // DEEL 1: 3D-WERELDBOL (5 VRAGEN)
  // =========================================================================
  {
    id: 'q1',
    tab: 'globe',
    type: 'multi',
    badge: 'Doe-opdracht · 3D-bol',
    prompt: 'Zet links de Evenaar en Nulmeridiaan aan en draai de bol naar Australië. Op welke twee halfronden ligt Australië?',
    sub: 'Kies precies 2 halfronden. Gebruik gerust de knop "Focus op Australië" of de schakelaar "Halfronden".',
    requiredCount: 2,
    doeChecklist: (gState) => [
      { label: 'Evenaar (0° breedte) aangezet', done: Boolean(gState.equator) },
      { label: 'Nulmeridiaan (0° lengte) aangezet', done: Boolean(gState.primeMeridian) },
      { label: 'Australië op de 3D-bol in beeld gedraaid', done: Boolean(gState.viewedAustralia) }
    ],
    options: [
      { id: 'N', label: 'Noordelijk halfrond' },
      { id: 'Z', label: 'Zuidelijk halfrond', correct: true },
      { id: 'O', label: 'Oostelijk halfrond', correct: true },
      { id: 'W', label: 'Westelijk halfrond' }
    ],
    hintText: 'Kijk op de 3D-bol: ligt Australië boven (noord) of onder (zuid) de oranje evenaar? En ligt het rechts (oost) of links (west) van de blauwe nulmeridiaan?',
    onHint: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, primeMeridian: true, hemispheres: true, hemisphereMode: 'quad' });
      ctrl.globe.focusOn(-24, 134, 2.85);
      ctrl.globe.pulseHint('australia', 'Hint: Kijk naar het kwadrant rond Australië!');
    },
    onFeedback: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, primeMeridian: true, hemispheres: true, hemisphereMode: 'quad' });
      ctrl.globe.focusOn(-24, 134, 2.7);
    },
    explainGood: 'Top! Australië ligt ten zuiden van de evenaar (<strong>Zuidelijk halfrond</strong>) én ten oosten van de nulmeridiaan (<strong>Oostelijk halfrond</strong>).',
    explainBad: 'Nog niet helemaal. Kijk mee op de 3D-bol: Australië ligt onder de evenaar (<strong>Zuidelijk halfrond</strong>) en ten oosten van de nulmeridiaan (<strong>Oostelijk halfrond</strong>).',
    modelNote: 'De 3D-bol toont nu alle vier de kwadranten rond Australië.'
  },
  {
    id: 'q2',
    tab: 'globe',
    type: 'single',
    badge: 'Klik- & aanwijsvraag',
    prompt: 'Zet de Keerkringen aan en bekijk Australië. Welke keerkring loopt dwars door het midden van Australië?',
    sub: 'Tip: als de keerkringen aan staan, kun je ook op de gele pin bij Australië klikken om het kaartje te lezen!',
    doeChecklist: (gState) => [
      { label: 'Laag "Keerkringen" aangezet', done: Boolean(gState.tropics) }
    ],
    hotspotSelectMap: { tropicCapricorn: 'steenbok' },
    options: [
      { id: 'kreeft', label: 'Kreeftskeerkring (23,5° NB)' },
      { id: 'steenbok', label: 'Steenbokskeerkring (23,5° ZB)', correct: true },
      { id: 'evenaar', label: 'Evenaar (0°)' },
      { id: 'zuidpool', label: 'Zuidpoolcirkel (66,5° ZB)' }
    ],
    hintText: 'Kijk naar de opgelichte gele lijn die recht door het midden van Australië (23,5° Zuiderbreedte) loopt en klik op de pin!',
    onHint: (ctrl) => {
      ctrl.globe.setLayers({ tropics: true, equator: true });
      ctrl.globe.focusOn(-23.5, 132, 2.45);
      ctrl.globe.pulseHint('tropicCapricorn', 'Hint: Deze keerkring loopt recht door Australië!');
    },
    onFeedback: (ctrl) => {
      ctrl.globe.setLayers({ tropics: true, equator: true });
      ctrl.globe.focusOn(-23.5, 132, 2.4);
      ctrl.globe.openHotspot('tropicCapricorn', false);
    },
    explainGood: 'Precies! De <strong>Steenbokskeerkring (23,5° ZB)</strong> loopt dwars door het midden van Australië, vlak bij Alice Springs.',
    explainBad: 'Het juiste antwoord is de <strong>Steenbokskeerkring (23,5° ZB)</strong>. De Kreeftskeerkring (23,5° NB) ligt juist op het Noordelijk halfrond.',
    modelNote: 'De 3D-bol focust nu op de Steenbokskeerkring dwars over Australië.'
  },
  {
    id: 'q3',
    tab: 'globe',
    type: 'single',
    badge: 'Vergelijkingsvraag · NB vs. ZB',
    prompt: 'Klik op de 3D-bol op Nederland én op Australië. Waarom ligt Nederland op Noorderbreedte (NB) en Australië op Zuiderbreedte (ZB)?',
    sub: 'Gebruik de knoppen bovenaan of draai zelf de bol om beide uitlegkaartjes te bekijken.',
    doeChecklist: (gState) => [
      { label: 'Op hotspot Nederland geklikt', done: gState.clickedHotspots.has('netherlands') },
      { label: 'Op hotspot Australië geklikt', done: gState.clickedHotspots.has('australia') }
    ],
    options: [
      {
        id: 'eq',
        label: 'Nederland ligt ten noorden van de evenaar (0° breedte) en Australië ligt ten zuiden van de evenaar.',
        correct: true
      },
      {
        id: 'pm',
        label: 'Nederland ligt ten westen van de nulmeridiaan en Australië ligt ten oosten van de nulmeridiaan.'
      },
      {
        id: 'temp',
        label: 'In Nederland is het kouder dan in Australië; koude landen heten altijd Noorderbreedte.'
      },
      {
        id: 'size',
        label: 'Australië is een werelddeel op zichzelf en krijgt daarom altijd Zuiderbreedte.'
      }
    ],
    hintText: 'Breedtegraden (NB en ZB) meten we altijd vanaf de oranje lijn om het midden van de aarde: de evenaar!',
    onHint: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, hemispheres: true, hemisphereMode: 'ns' });
      ctrl.globe.focusOn(10, 68, 3.35);
      ctrl.globe.pulseHint('equator', 'Hint: Kijk ten noorden en ten zuiden van de Evenaar!');
    },
    onFeedback: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, hemispheres: true, hemisphereMode: 'ns' });
      ctrl.globe.focusOn(10, 68, 3.35);
    },
    explainGood: 'Heel goed! De <strong>evenaar (0° breedte)</strong> is het startpunt: alles ten noorden ervan is Noorderbreedte (Nederland: 52° NB), alles ten zuiden is Zuiderbreedte (Australië: 25° ZB).',
    explainBad: 'Noorder- en Zuiderbreedte meten we altijd vanaf de <strong>evenaar</strong>. Nederland ligt ten noorden van de evenaar (NB) en Australië ten zuiden ervan (ZB).',
    modelNote: 'De 3D-bol laat nu het Noordelijk (geel) en Zuidelijk halfrond (roze-magenta) met de evenaar ertussen zien.'
  },
  {
    id: 'q4',
    tab: 'globe',
    type: 'single',
    badge: 'Nulmeridiaan & Halfronden',
    prompt: 'Zet de Nulmeridiaan aan (en eventueel ook de 180°-meridiaan). In welk deel van de wereld ligt het Westelijk halfrond ten opzichte van de nulmeridiaan?',
    sub: 'Draai de bol rond Greenwich (Londen) en kijk welke kant op de Westerlengte (WL) loopt.',
    doeChecklist: (gState) => [
      { label: 'Nulmeridiaan (0° lengte) aangezet', done: Boolean(gState.primeMeridian) }
    ],
    options: [
      {
        id: 'west',
        label: 'Ten westen (links) van de nulmeridiaan, van 0° tot 180° WL — met o.a. Noord- en Zuid-Amerika.',
        correct: true
      },
      {
        id: 'east',
        label: 'Ten oosten (rechts) van de nulmeridiaan, richting Azië en Australië.'
      },
      {
        id: 'south',
        label: 'Ten zuiden van de evenaar, rond Antarctica en Australië.'
      },
      {
        id: 'europe',
        label: 'Alleen in West-Europa, tussen Londen en Nederland.'
      }
    ],
    hintText: 'Kijk recht naar de blauwe nulmeridiaan over Londen: op de bol is links het westen (Noord- en Zuid-Amerika) en rechts het oosten!',
    onHint: (ctrl) => {
      ctrl.globe.setLayers({ primeMeridian: true, meridian180: true, hemispheres: true, hemisphereMode: 'ew' });
      ctrl.globe.focusOn(22, -28, 3.1);
      ctrl.globe.pulseHint('primeMeridian', 'Hint: Links van de blauwe lijn = Westelijk halfrond!');
    },
    onFeedback: (ctrl) => {
      ctrl.globe.setLayers({ primeMeridian: true, meridian180: true, hemispheres: true, hemisphereMode: 'ew' });
      ctrl.globe.focusOn(20, -35, 3.1);
    },
    explainGood: 'Klopt helemaal! Het <strong>Westelijk halfrond</strong> ligt ten westen (links) van de nulmeridiaan tot aan de 180°-meridiaan — daar liggen onder andere Noord- en Zuid-Amerika.',
    explainBad: 'Het <strong>Westelijk halfrond</strong> ligt ten westen (links) van de nulmeridiaan, tussen 0° en 180° WL. Kijk maar op de paarse helft op de 3D-bol!',
    modelNote: 'De 3D-bol draait nu naar het Westelijk halfrond (paars) links van de blauwe nulmeridiaan.'
  },
  {
    id: 'q5',
    tab: 'globe',
    type: 'multi',
    badge: 'Scherpe brugklas-check!',
    prompt: 'Klik op "Focus op Nederland / Nulmeridiaan". Op welke twee halfronden ligt Nederland?',
    sub: 'Let goed op waar de blauwe nulmeridiaan (langs Londen) loopt ten opzichte van Nederland! Kies precies 2 halfronden.',
    requiredCount: 2,
    options: [
      { id: 'N', label: 'Noordelijk halfrond', correct: true },
      { id: 'Z', label: 'Zuidelijk halfrond' },
      { id: 'O', label: 'Oostelijk halfrond', correct: true },
      { id: 'W', label: 'Westelijk halfrond' }
    ],
    hintText: 'Nederland ligt op ca. 52° NB en 5° OL — nét rechts (ten oosten!) van de blauwe nulmeridiaan door Greenwich (Londen).',
    onHint: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, primeMeridian: true, hemispheres: true, hemisphereMode: 'ew' });
      ctrl.globe.focusOn(50, 3, 2.25);
      ctrl.globe.pulseHint('netherlands', 'Hint: Kijk goed aan welke kant van de blauwe lijn Nederland ligt!');
    },
    onFeedback: (ctrl) => {
      ctrl.globe.setLayers({ equator: true, primeMeridian: true, hemispheres: true, hemisphereMode: 'ew' });
      ctrl.globe.focusOn(50, 3, 2.25);
      ctrl.globe.openHotspot('netherlands', false);
    },
    explainGood: 'Scherp gezien! Veel mensen denken dat West-Europa op het Westelijk halfrond ligt, maar Nederland ligt op 5° OL — dus op het <strong>Noordelijk én Oostelijk halfrond</strong>!',
    explainBad: 'Kijk close-up op de 3D-bol: de nulmeridiaan loopt langs Londen. Nederland ligt net rechts daarvan (5° OL) en boven de evenaar (52° NB): dus op het <strong>Noordelijk en Oostelijk halfrond</strong>.',
    modelNote: 'De 3D-bol zoomt in op Nederland, nét ten oosten van de nulmeridiaan.'
  },

  // =========================================================================
  // DEEL 2: SCHAALNIVEAUS & VOORBEELDKAARTEN (5 VRAGEN)
  // =========================================================================
  {
    id: 'q6',
    tab: 'scales',
    type: 'slider-steps',
    badge: 'Animatie-koppelvraag (3 stappen)',
    prompt: 'Schuif de zoom-slider in de Australië-animatie naar het juiste schaalniveau voor deze 3 gebieden:',
    sub: 'Gebruik de zoom-slider links (of het overzicht Schaalniveaus) en klik daarna op "Controleer slider".',
    onEnter: (ctrl) => {
      ctrl.scales.setSubView('australia');
    },
    steps: [
      { targetLabel: 'De hele Outback', expectedLevel: 3, levelName: 'Regionaal' },
      { targetLabel: 'Het centrum van Sydney', expectedLevel: 4, levelName: 'Lokaal' },
      { targetLabel: 'Heel Australië', expectedLevel: 2, levelName: 'Nationaal' }
    ],
    hintText: 'Kijk in het overzicht Schaalniveaus rechts van de kaart: plaats = lokaal, streek/landsdeel = regionaal, land = nationaal!',
    onHint: (ctrl, stepObj) => {
      ctrl.scales.setSubView('australia');
      ctrl.scales.pulseHint('scales', `Hint: Zoek "${stepObj.targetLabel}" — is dat een plaats, streek of land?`);
    },
    onFeedback: (ctrl) => {
      ctrl.scales.setSubView('australia');
      ctrl.scales.animateAusTo(2);
    },
    explainGood: 'Alle 3 de schaalniveaus goed gezet! De Outback is <strong>regionaal</strong> (streek), Sydney Centrum is <strong>lokaal</strong> (plaats) en heel Australië is <strong>nationaal</strong> (land).',
    modelNote: 'Je beheerst de koppeling tussen de Australië-animatie en de schaalniveaus!'
  },
  {
    id: 'q7',
    tab: 'scales',
    type: 'single',
    badge: 'Inzoomen of uitzoomen?',
    prompt: 'De animatie gaat van Sydney Centrum (lokaal) naar de Wereldbol (mondiaal). Ben je aan het inzoomen of uitzoomen, en krijg je meer of minder detail te zien?',
    sub: 'Klik op de knop hieronder om de beweging live op het scherm te bekijken.',
    onEnter: (ctrl) => {
      ctrl.scales.setSubView('australia');
    },
    actionBtn: {
      label: '▶ Speel voorbeeld af (Sydney → Wereldbol)',
      run: (ctrl) => ctrl.scales.playAusSequence(4, 0)
    },
    options: [
      { id: 'out-less', label: 'Uitzoomen — je ziet een groter gebied met minder detail.', correct: true },
      { id: 'out-more', label: 'Uitzoomen — je ziet een kleiner gebied met meer detail.' },
      { id: 'in-less', label: 'Inzoomen — je ziet een groter gebied met minder detail.' },
      { id: 'in-more', label: 'Inzoomen — je ziet een kleiner gebied met meer detail.' }
    ],
    hintText: 'Volg de oranje pijl bij Schaalniveaus: je gaat van boven (lokaal) naar beneden (mondiaal). Wat staat er onderaan de pijl?',
    onHint: (ctrl) => {
      ctrl.scales.setSubView('australia');
      ctrl.scales.pulseHint('arrow-out', 'Hint: Kijk onderaan de oranje pijl bij Schaalniveaus!');
      ctrl.scales.playAusSequence(4, 1);
    },
    onFeedback: (ctrl) => {
      ctrl.scales.playAusSequence(4, 0);
    },
    explainGood: 'Juist! Van lokaal (Sydney) naar mondiaal (wereldbol) is <strong>uitzoomen</strong>: je krijgt overzicht over een veel groter gebied, maar verliest details (generalisatie).',
    explainBad: 'Van een kleine plaats (lokaal) naar de hele wereld (mondiaal) ben je aan het <strong>uitzoomen</strong>. Het gebied wordt groter en je ziet <strong>minder detail</strong>.',
    modelNote: 'De animatie zoomt nu live uit van Sydney Centrum naar de Wereldbol.'
  },
  {
    id: 'q8',
    tab: 'scales',
    type: 'match-select',
    badge: 'Kaartschaal & routes (Nederland-reeks)',
    prompt: 'Zoom links door de Nederland-reeks (van Nederland 1 : 3.000.000 tot Utrecht Centrum 1 : 25.000). Welke kaartschaal past bij elke route?',
    sub: 'Gebruik de zoom-slider of klik op de kaders op de kaart om te zien wat er per schaal zichtbaar is.',
    onEnter: (ctrl) => {
      ctrl.scales.setNlIndexImmediate(2);
    },
    choices: [
      { value: '25k', label: '1 : 25.000 (Utrecht Centrum · lokaal)' },
      { value: '100k', label: '1 : 100.000 (Utrecht Overzicht · lokaal/stad)' },
      { value: '500k', label: '1 : 500.000 (Provincie Utrecht · regionaal)' },
      { value: '3m', label: '1 : 3.000.000 (Nederland · nationaal)' }
    ],
    rows: [
      { id: 'walk', text: 'Een wandelroute door Utrecht Centrum uitstippelen', expected: '25k', nlIdx: 5 },
      { id: 'bike', text: 'Een fietsroute door de hele stad Utrecht uitstippelen', expected: '100k', nlIdx: 4 },
      { id: 'car', text: 'Een autoroute door de hele provincie Utrecht uitstippelen', expected: '500k', nlIdx: 3 },
      { id: 'overview', text: 'Een overzicht krijgen van heel Nederland in één oogopslag', expected: '3m', nlIdx: 2 }
    ],
    hintText: 'Hoe kleiner het getal achter de dubbele punt (bijv. 1 : 25.000), hoe meer detail (wandelen!). Hoe groter het getal, hoe groter het gebied (auto / overzicht).',
    onHint: (ctrl) => {
      ctrl.scales.setNlIndex(5);
      ctrl.scales.pulseHint('kader', 'Hint: Kijk onder de kaart bij "Waarvoor geschikt?" op elk niveau!');
    },
    onFeedback: (ctrl) => {
      ctrl.scales.setNlIndex(5);
    },
    explainGood: 'Knap gekoppeld! <strong>1 : 25.000</strong> = wandelroute (meeste detail), <strong>1 : 100.000</strong> = fietsroute, <strong>1 : 500.000</strong> = autoroute door de provincie, <strong>1 : 3.000.000</strong> = overzicht van heel Nederland.',
    explainBad: 'Bekijk de juiste koppelingen hierboven: hoe kleiner het schaalgetal (1 : 25.000), hoe meer detail voor wandelen; hoe groter het getal (1 : 500.000 en 1 : 3.000.000), hoe beter voor autoroutes en landelijk overzicht.',
    modelNote: 'Links zoomt het model in naar Utrecht Centrum (1 : 25.000) — probeer ook zelf uit te zoomen!'
  },
  {
    id: 'q9',
    tab: 'scales',
    type: 'single',
    badge: 'Generalisatie (1 : 25.000 → 1 : 100.000)',
    prompt: 'Vergelijk links Utrecht Centrum (1 : 25.000) met Utrecht Overzicht (1 : 100.000). Wat gebeurt er met de huizen en smalle straten wanneer je uitzoomt?',
    sub: 'Kijk goed naar het verschil tussen de twee kaarten naast elkaar — of schuif zelf met de zoom-slider!',
    onEnter: (ctrl) => {
      ctrl.scales.setNlCompare(true);
    },
    actionBtn: {
      label: '🔍 Vergelijk 1 : 25.000 ↔ 1 : 100.000',
      run: (ctrl) => ctrl.scales.setNlCompare(true)
    },
    options: [
      {
        id: 'gen',
        label: 'Ze worden gegeneraliseerd (vereenvoudigd): losse gebouwen worden gekleurde wijkvlakken en smalle straten en straatnamen verdwijnen.',
        correct: true
      },
      {
        id: 'bigger',
        label: 'De huizen en smalle straten worden vier keer zo groot getekend zodat je ze beter kunt lezen.'
      },
      {
        id: 'same',
        label: 'Er verandert niets: elk huis en elke straatnaam blijft precies hetzelfde op de kaart staan.'
      },
      {
        id: 'gone-city',
        label: 'De hele stad Utrecht verdwijnt meteen en wordt vervangen door één rode stip.'
      }
    ],
    hintText: 'Kijk naar het roze bebouwde gebied op 1 : 100.000 (rechts): zie je nog losse gebouwen en straatnamen zoals "Biltstraat", of zijn het egale wijkvlakken geworden?',
    onHint: (ctrl) => {
      ctrl.scales.setNlCompare(true);
      ctrl.scales.pulseHint('kader', 'Hint: Vergelijk de losse blokjes links (1 : 25.000) met de egale wijkvlakken rechts (1 : 100.000)!');
    },
    onFeedback: (ctrl) => {
      ctrl.scales.setNlCompare(true);
    },
    explainGood: 'Precies! Dat vereenvoudigen heet <strong>generalisatie</strong>: op 1 : 100.000 worden afzonderlijke gebouwen samengevoegd tot gekleurde wijkvlakken en verdwijnen smalle straten en straatnamen. (Pas op 1 : 3.000.000 wordt Utrecht één rode stip!)',
    explainBad: 'Wanneer je uitzoomt van 1 : 25.000 naar 1 : 100.000 vindt <strong>generalisatie</strong> plaats: losse gebouwen worden gekleurde wijkvlakken en smalle straten/straatnamen verdwijnen.',
    modelNote: 'Links zie je het verschil tussen 1 : 25.000 (detail) en 1 : 100.000 (gegeneraliseerd) direct naast elkaar.'
  },
  {
    id: 'q10',
    tab: 'scales',
    type: 'sort-scales',
    badge: 'Sorteeropdracht · Schaalniveaus',
    prompt: 'Koppel elk praktijkvoorbeeld aan het juiste geografische schaalniveau:',
    sub: 'Kies bij elke zin tussen lokaal, regionaal, nationaal, continentaal of mondiaal. Het model links springt mee!',
    onEnter: (ctrl) => {
      ctrl.scales.setSubView('australia');
    },
    levels: [
      { id: 'lokaal', label: 'lokaal', ausIdx: 4 },
      { id: 'regionaal', label: 'regionaal', ausIdx: 3 },
      { id: 'nationaal', label: 'nationaal', ausIdx: 2 },
      { id: 'continentaal', label: 'continentaal', ausIdx: 1 },
      { id: 'mondiaal', label: 'mondiaal', ausIdx: 0 }
    ],
    items: [
      { id: 'tram', text: 'Een nieuwe tramlijn aanleggen in Sydney', expected: 'lokaal' },
      { id: 'drought', text: 'Langdurige droogte in de Outback', expected: 'regionaal' },
      { id: 'law', text: 'Nieuwe wetgeving voor heel Australië', expected: 'nationaal' },
      { id: 'trade', text: 'Handelsafspraken tussen landen in Oceanië', expected: 'continentaal' },
      { id: 'climate', text: 'Opwarming van de aarde (klimaatverandering)', expected: 'mondiaal' }
    ],
    hintText: 'Gebruik het overzicht Schaalniveaus als spiekbriefje: plaats = lokaal · streek/landsdeel = regionaal · land = nationaal · werelddeel = continentaal · hele wereld = mondiaal.',
    onHint: (ctrl) => {
      ctrl.scales.setSubView('australia');
      ctrl.scales.pulseHint('scales', 'Hint: Kijk naar de 5 rijen bij Schaalniveaus naast de kaart!');
    },
    onFeedback: (ctrl) => {
      ctrl.scales.setSubView('australia');
      ctrl.scales.pulseHint('scales', 'Alle 5 de geografische schaalniveaus op een rij!');
    },
    explainGood: 'Geweldig gedaan! Je kunt praktijkvoorbeelden moeiteloos plaatsen op alle 5 geografische schaalniveaus van <strong>lokaal</strong> tot <strong>mondiaal</strong>.',
    explainBad: 'Kijk nog eens naar de verbeterde rijen hierboven: Sydney = lokaal (plaats), Outback = regionaal (streek), Australië = nationaal (land), Oceanië = continentaal (werelddeel), hele aarde = mondiaal (wereld).',
    modelNote: 'Alle vragen zijn afgerond — bekijk je eindoverzicht met beheerste begrippen!'
  }
];

/**
 * Initialiseert het Onderzoek & Quiz-paneel en koppelt het direct aan de modellen.
 */
  function initQuizModule(ctrl) {
    const AUS_LEVELS = window.GEO_SCALES.AUS_LEVELS;
  const kickerEl = document.getElementById('quizKicker');
  const counterEl = document.getElementById('quizStepCounter');
  const dotsEl = document.getElementById('quizStepDots');
  const bodyEl = document.getElementById('quizBody');

  // Header indicators
  const headerScoreEl = document.getElementById('headerScore');
  const headerProgressEl = document.getElementById('headerProgress');
  const headerMasteredEl = document.getElementById('headerMastered');
  const conceptsDotEl = document.getElementById('conceptsDot');
  const badgeGlobeEl = document.getElementById('badgeGlobe');
  const badgeScalesEl = document.getElementById('badgeScales');
  const globalFillEl = document.getElementById('globalProgressFill');
  const globalTextEl = document.getElementById('globalProgressText');

  // Concepts Modal
  const conceptsModal = document.getElementById('conceptsModal');
  const conceptsModalBody = document.getElementById('conceptsModalBody');

  // Quiz state per question
  const answers = {};
  const draftState = {}; // tijdelijke selecties per vraag
  const hintShown = {};
  let activeTab = 'globe';
  const activeIdxByTab = { globe: 0, scales: 0 };
  let score = 0;

  function getTabQuestions(tab = activeTab) {
    return QUESTIONS.filter((q) => q.tab === tab);
  }

  function getCurrentQuestion() {
    const list = getTabQuestions();
    return list[activeIdxByTab[activeTab]] || list[0];
  }

  function isConceptMastered(concept) {
    return concept.questionIds.every((qid) => answers[qid]?.correct === true);
  }

  function updateGlobalStats() {
    const total = QUESTIONS.length;
    const doneAll = QUESTIONS.filter((q) => answers[q.id]?.submitted).length;
    const doneGlobe = QUESTIONS.filter((q) => q.tab === 'globe' && answers[q.id]?.submitted).length;
    const doneScales = QUESTIONS.filter((q) => q.tab === 'scales' && answers[q.id]?.submitted).length;
    const masteredCount = CONCEPTS.filter(isConceptMastered).length;

    headerScoreEl.textContent = String(score);
    headerProgressEl.textContent = `${doneAll} / ${total}`;
    headerMasteredEl.textContent = `${masteredCount}/${CONCEPTS.length}`;
    conceptsDotEl.classList.toggle('all-done', masteredCount === CONCEPTS.length);

    badgeGlobeEl.textContent = `${doneGlobe}/5`;
    badgeGlobeEl.classList.toggle('complete', doneGlobe === 5);
    badgeScalesEl.textContent = `${doneScales}/5`;
    badgeScalesEl.classList.toggle('complete', doneScales === 5);

    const pct = Math.round((doneAll / total) * 100);
    globalFillEl.style.width = `${pct}%`;
    globalTextEl.textContent = `${pct}% klaar`;
  }

  function renderStepDots() {
    const list = getTabQuestions();
    const curIdx = activeIdxByTab[activeTab];
    kickerEl.textContent = activeTab === 'globe' ? 'Deel 1 · 3D-wereldbol' : 'Deel 2 · Schaalniveaus & Kaarten';
    counterEl.textContent = `Vraag ${curIdx + 1} / ${list.length}`;

    dotsEl.innerHTML = list
      .map((q, i) => {
        const res = answers[q.id];
        const cls = [
          'step-dot-btn',
          i === curIdx ? 'active' : '',
          res?.correct ? 'done' : ''
        ].filter(Boolean).join(' ');
        const mark = res?.correct ? '✓' : String(i + 1);
        return `<button type="button" class="${cls}" data-q-idx="${i}" title="Ga naar vraag ${i + 1}">${mark}</button>`;
      })
      .join('');

    dotsEl.querySelectorAll('.step-dot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectQuestion(Number(btn.dataset.qIdx));
      });
    });
  }

  function selectQuestion(idx, triggerOnEnter = true) {
    const list = getTabQuestions();
    activeIdxByTab[activeTab] = Math.max(0, Math.min(list.length - 1, idx));
    const q = getCurrentQuestion();
    if (triggerOnEnter && typeof q.onEnter === 'function') {
      q.onEnter(ctrl);
    }
    renderQuestion();
  }

  function getDraft(q) {
    if (!draftState[q.id]) {
      if (q.type === 'multi') draftState[q.id] = new Set();
      else if (q.type === 'single') draftState[q.id] = null;
      else if (q.type === 'slider-steps') draftState[q.id] = { stepIdx: 0, doneSteps: [], stepMsg: '' };
      else if (q.type === 'match-select' || q.type === 'sort-scales') draftState[q.id] = {};
    }
    return draftState[q.id];
  }

  function renderQuestion() {
    renderStepDots();
    updateGlobalStats();

    const q = getCurrentQuestion();
    const list = getTabQuestions();
    const curIdx = activeIdxByTab[activeTab];
    const res = answers[q.id];
    const draft = getDraft(q);
    const locked = Boolean(res?.submitted);

    let html = `
      <span class="q-type-tag">${q.badge}</span>
      <h3 class="q-prompt">${q.prompt}</h3>
      <p class="q-sub">${q.sub}</p>
    `;

    // Live doe-checklist gekoppeld aan de 3D-bol
    if (q.doeChecklist) {
      const checks = q.doeChecklist(ctrl.globe.getState());
      html += `<div class="doe-checklist" id="liveDoeChecklist">` +
        checks.map((c) => `
          <div class="doe-item ${c.done ? 'checked' : ''}">
            <span class="doe-check-icon">${c.done ? '✓' : ''}</span>
            <span>${c.label}</span>
          </div>
        `).join('') +
        `</div>`;
    }

    // Eventuele snelactieknop (bijv. Speel Sydney -> Wereldbol af)
    if (q.actionBtn) {
      html += `
        <div class="q-action-strip">
          <button type="button" class="btn btn-outline btn-sm" id="qActionBtn">${q.actionBtn.label}</button>
        </div>
      `;
    }

    // VRAAGTYPE 1 & 2: SINGLE OF MULTI-SELECT
    if (q.type === 'single' || q.type === 'multi') {
      const letters = ['A', 'B', 'C', 'D'];
      html += `<div class="options-list">`;
      q.options.forEach((opt, i) => {
        const isSel = q.type === 'multi' ? draft.has(opt.id) : draft === opt.id;
        let cls = 'option-btn';
        if (locked) {
          if (opt.correct) cls += ' correct';
          else if (isSel && !opt.correct) cls += ' wrong';
        } else if (isSel) {
          cls += ' selected';
        }
        const marker = locked
          ? (opt.correct ? '✓' : isSel ? '✕' : letters[i])
          : (q.type === 'multi' ? (isSel ? '✓' : '') : letters[i]);

        html += `
          <button type="button" class="${cls}" data-opt-id="${opt.id}" ${locked ? 'disabled' : ''}>
            <span class="opt-marker">${marker}</span>
            <span>${opt.label}</span>
          </button>
        `;
      });
      html += `</div>`;
    }

    // VRAAGTYPE 3: 3-STAPS SLIDER-KOPPELOPDRACHT (Vraag 6)
    if (q.type === 'slider-steps') {
      const st = draft;
      const curStep = q.steps[Math.min(st.stepIdx, q.steps.length - 1)];
      const curScaleIdx = ctrl.scales.getState().ausLevelIdx;
      const curScaleObj = AUS_LEVELS[curScaleIdx] || AUS_LEVELS[0];

      html += `<div class="slider-task-box">`;
      html += `<div class="slider-substeps">` +
        q.steps.map((s, idx) => {
          const isDone = st.doneSteps.includes(idx);
          const isAct = !locked && idx === st.stepIdx;
          return `<div class="slider-substep-pill ${isDone ? 'done' : isAct ? 'active' : ''}">
            ${isDone ? '✓ ' : `${idx + 1}. `}${s.targetLabel}
          </div>`;
        }).join('') +
        `</div>`;

      if (!locked) {
        html += `
          <p class="slider-target-call">
            <strong>Opdracht ${st.stepIdx + 1}/3:</strong> Zet de zoom-slider op het juiste schaalniveau voor <strong>"${curStep.targetLabel}"</strong>.
          </p>
          <div class="slider-live-readout">
            <span>Slider staat nu op:</span>
            <strong id="sliderLiveVal">${curScaleObj.shortName} (${curScaleObj.place})</strong>
          </div>
        `;
        if (st.stepMsg) {
          html += `<div class="hint-box" style="margin-top:8px;">${st.stepMsg}</div>`;
        }
      }
      html += `</div>`;
    }

    // VRAAGTYPE 4: KAARTSCHAAL & ROUTE KOPPELEN (Vraag 8)
    if (q.type === 'match-select') {
      html += `<div class="match-list">`;
      q.rows.forEach((row) => {
        const val = draft[row.id] || '';
        const isGood = locked && val === row.expected;
        const isBad = locked && val !== row.expected;
        const expectedObj = q.choices.find((c) => c.value === row.expected);

        html += `
          <div class="match-row ${isGood ? 'correct' : isBad ? 'wrong' : ''}">
            <label class="match-label" for="sel-${row.id}">${row.text}</label>
            <select class="match-select" id="sel-${row.id}" data-row-id="${row.id}" ${locked ? 'disabled' : ''}>
              <option value="">— Kies de beste kaartschaal —</option>
              ${q.choices.map((c) => `<option value="${c.value}" ${val === c.value ? 'selected' : ''}>${c.label}</option>`).join('')}
            </select>
            ${isBad ? `<div class="match-feedback-note">Juist antwoord: ${expectedObj.label}</div>` : ''}
          </div>
        `;
      });
      html += `</div>`;
    }

    // VRAAGTYPE 5: SCHAALNIVEAUS SORTEEROPDRACHT (Vraag 10)
    if (q.type === 'sort-scales') {
      html += `<div class="match-list">`;
      q.items.forEach((item) => {
        const picked = draft[item.id] || '';
        const isGood = locked && picked === item.expected;
        const isBad = locked && picked !== item.expected;

        html += `
          <div class="match-row ${isGood ? 'correct' : isBad ? 'wrong' : ''}">
            <span class="match-label">${item.text}</span>
            <div class="match-pills">
              ${q.levels.map((lv) => {
                let pCls = 'match-pill';
                if (locked && lv.id === item.expected) pCls += ' correct-reveal';
                else if (picked === lv.id) pCls += ' selected';
                return `<button type="button" class="${pCls}" data-sort-item="${item.id}" data-sort-lv="${lv.id}" data-aus-idx="${lv.ausIdx}" ${locked ? 'disabled' : ''}>${lv.label}</button>`;
              }).join('')}
            </div>
          </div>
        `;
      });
      html += `</div>`;
    }

    // ACTIEKNOPPEN (Hint + Controleer)
    if (!locked) {
      const canSubmit = canCheckQuestion(q, draft);
      const checkLabel = q.type === 'slider-steps' ? 'Controleer slider' : 'Controleer antwoord';
      html += `
        <div class="quiz-actions">
          <button type="button" class="btn btn-hint btn-sm" id="btnShowHint">💡 Hint</button>
          <button type="button" class="btn btn-primary" id="btnCheckAnswer" ${canSubmit ? '' : 'disabled'}>${checkLabel}</button>
        </div>
      `;
    }

    // HINT-TEKST
    if (hintShown[q.id] && !locked) {
      html += `<div class="hint-box"><strong>Hint:</strong> ${q.hintText}</div>`;
    }

    // FEEDBACK NA ANTWOORD
    if (locked) {
      html += `
        <div class="feedback-box ${res.correct ? 'good' : 'bad'}">
          <span class="feedback-title">${res.correct ? '✓ Goed gedaan!' : '✕ Bekijk de uitleg'}</span>
          <div>${res.correct ? q.explainGood : (q.explainBad || q.explainGood)}</div>
          ${q.modelNote ? `<div class="feedback-model-note">👀 ${q.modelNote}</div>` : ''}
        </div>
      `;
    }

    // NAVIGATIE ONDERIN (Vorige / Volgende / Naar Deel 2 / Eindoverzicht)
    const isLastInTab = curIdx === list.length - 1;
    const allDone = QUESTIONS.every((item) => answers[item.id]?.submitted);

    html += `<div class="quiz-footer-nav">`;
    html += `<button type="button" class="btn btn-ghost btn-sm" id="btnPrevQ" ${curIdx === 0 ? 'disabled' : ''}>&larr; Vorige</button>`;

    if (locked && !res.correct) {
      html += `<button type="button" class="btn btn-outline btn-sm" id="btnRetryQ">Opnieuw proberen</button>`;
    }

    if (!isLastInTab) {
      html += `<button type="button" class="btn ${locked ? 'btn-orange' : 'btn-outline'} btn-sm" id="btnNextQ">Volgende vraag &rarr;</button>`;
    } else if (activeTab === 'globe') {
      html += `<button type="button" class="btn btn-orange btn-sm" id="btnGoTab2">Naar Deel 2: Schaalniveaus &rarr;</button>`;
    } else {
      html += `<button type="button" class="btn btn-orange btn-sm" id="btnFinishSummary">${allDone ? 'Bekijk eindoverzicht ★' : 'Begrippenoverzicht'}</button>`;
    }
    html += `</div>`;

    bodyEl.innerHTML = html;
    bindQuestionEvents(q, draft, locked);
  }

  function canCheckQuestion(q, draft) {
    if (q.type === 'single') return Boolean(draft);
    if (q.type === 'multi') return draft.size === q.requiredCount;
    if (q.type === 'slider-steps') return true;
    if (q.type === 'match-select') return q.rows.every((r) => Boolean(draft[r.id]));
    if (q.type === 'sort-scales') return q.items.every((it) => Boolean(draft[it.id]));
    return false;
  }

  function bindQuestionEvents(q, draft, locked) {
    // Snelactieknop
    const actBtn = document.getElementById('qActionBtn');
    if (actBtn && q.actionBtn) {
      actBtn.addEventListener('click', () => q.actionBtn.run(ctrl));
    }

    // Single / multi opties
    if (!locked && (q.type === 'single' || q.type === 'multi')) {
      bodyEl.querySelectorAll('.option-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.optId;
          if (q.type === 'single') {
            draftState[q.id] = id;
          } else {
            if (draft.has(id)) {
              draft.delete(id);
            } else {
              if (draft.size >= q.requiredCount) {
                const first = draft.values().next().value;
                draft.delete(first);
              }
              draft.add(id);
            }
          }
          renderQuestion();
        });
      });
    }

    // Match select (Vraag 8)
    if (!locked && q.type === 'match-select') {
      bodyEl.querySelectorAll('.match-select').forEach((sel) => {
        sel.addEventListener('change', () => {
          draft[sel.dataset.rowId] = sel.value;
          // Laat het gekozen schaalniveau direct even zien links in de Nederland-reeks!
          const mapIdx = { '3m': 2, '500k': 3, '100k': 4, '25k': 5 }[sel.value];
          if (mapIdx !== undefined) ctrl.scales.setNlIndex(mapIdx);
          const checkBtn = document.getElementById('btnCheckAnswer');
          if (checkBtn) checkBtn.disabled = !canCheckQuestion(q, draft);
        });
      });
    }

    // Schaalniveaus sorteerknoppen (Vraag 10)
    if (!locked && q.type === 'sort-scales') {
      bodyEl.querySelectorAll('.match-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          draft[pill.dataset.sortItem] = pill.dataset.sortLv;
          // Zoom animatie links direct naar dat schaalniveau!
          ctrl.scales.animateAusTo(Number(pill.dataset.ausIdx));
          renderQuestion();
        });
      });
    }

    // Hint-knop
    const hintBtn = document.getElementById('btnShowHint');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        hintShown[q.id] = true;
        if (typeof q.onHint === 'function') {
          const extra = q.type === 'slider-steps' ? q.steps[draft.stepIdx] : null;
          q.onHint(ctrl, extra);
        }
        renderQuestion();
      });
    }

    // Controleer-knop
    const checkBtn = document.getElementById('btnCheckAnswer');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => evaluateQuestion(q, draft));
    }

    // Navigatieknoppen
    document.getElementById('btnPrevQ')?.addEventListener('click', () => {
      selectQuestion(activeIdxByTab[activeTab] - 1);
    });
    document.getElementById('btnNextQ')?.addEventListener('click', () => {
      selectQuestion(activeIdxByTab[activeTab] + 1);
    });
    document.getElementById('btnGoTab2')?.addEventListener('click', () => {
      ctrl.switchTab('scales');
    });
    document.getElementById('btnFinishSummary')?.addEventListener('click', () => {
      openConceptsModal();
    });
    document.getElementById('btnRetryQ')?.addEventListener('click', () => {
      delete answers[q.id];
      delete draftState[q.id];
      renderQuestion();
    });
  }

  function evaluateQuestion(q, draft) {
    // Speciale 3-staps slider-opdracht (Vraag 6)
    if (q.type === 'slider-steps') {
      const curStep = q.steps[draft.stepIdx];
      const curIdx = ctrl.scales.getState().ausLevelIdx;
      if (curIdx === curStep.expectedLevel) {
        draft.doneSteps.push(draft.stepIdx);
        draft.stepMsg = '';
        if (draft.stepIdx < q.steps.length - 1) {
          draft.stepIdx += 1;
          score += 4;
          renderQuestion();
          return;
        } else {
          score += 6;
          answers[q.id] = { submitted: true, correct: true };
          if (typeof q.onFeedback === 'function') q.onFeedback(ctrl);
          renderQuestion();
          return;
        }
      } else {
        const directionAdvice = curIdx < curStep.expectedLevel
          ? 'Je moet verder <strong>inzoomen</strong> (schuif naar rechts, richting lokaal)!'
          : 'Je moet verder <strong>uitzoomen</strong> (schuif naar links, richting mondiaal)!';
        draft.stepMsg = `Bijna! De slider staat nu op <strong>${AUS_LEVELS[curIdx].shortName}</strong>. ${directionAdvice}`;
        ctrl.scales.pulseHint('scales', curIdx < curStep.expectedLevel ? 'Schuif verder naar rechts (inzoomen)!' : 'Schuif verder naar links (uitzoomen)!');
        renderQuestion();
        return;
      }
    }

    let isCorrect = false;
    if (q.type === 'single') {
      const chosen = q.options.find((o) => o.id === draft);
      isCorrect = Boolean(chosen?.correct);
    } else if (q.type === 'multi') {
      const expectedIds = q.options.filter((o) => o.correct).map((o) => o.id);
      isCorrect = expectedIds.length === draft.size && expectedIds.every((id) => draft.has(id));
    } else if (q.type === 'match-select') {
      isCorrect = q.rows.every((r) => draft[r.id] === r.expected);
    } else if (q.type === 'sort-scales') {
      isCorrect = q.items.every((it) => draft[it.id] === it.expected);
    }

    answers[q.id] = { submitted: true, correct: isCorrect };
    if (isCorrect) {
      score += hintShown[q.id] ? 8 : 10;
    }

    if (typeof q.onFeedback === 'function') {
      q.onFeedback(ctrl);
    }
    renderQuestion();
  }

  // -------------------------------------------------------------------------
  // LIVE SYNCHRONISATIE WANNEER LEERLING LINKS IETS DOET
  // -------------------------------------------------------------------------
  function onGlobeStateChanged() {
    if (activeTab !== 'globe') return;
    const q = getCurrentQuestion();
    if (!q.doeChecklist) return;
    const el = document.getElementById('liveDoeChecklist');
    if (!el) return;
    const checks = q.doeChecklist(ctrl.globe.getState());
    el.innerHTML = checks.map((c) => `
      <div class="doe-item ${c.done ? 'checked' : ''}">
        <span class="doe-check-icon">${c.done ? '✓' : ''}</span>
        <span>${c.label}</span>
      </div>
    `).join('');
  }

  function onGlobeHotspotClicked(hotspotId) {
    if (activeTab !== 'globe') return;
    const q = getCurrentQuestion();
    if (answers[q.id]?.submitted) return;
    if (q.hotspotSelectMap && q.hotspotSelectMap[hotspotId]) {
      draftState[q.id] = q.hotspotSelectMap[hotspotId];
      renderQuestion();
    }
  }

  function onScalesStateChanged() {
    if (activeTab !== 'scales') return;
    const q = getCurrentQuestion();
    if (q.type === 'slider-steps' && !answers[q.id]?.submitted) {
      const liveEl = document.getElementById('sliderLiveVal');
      if (liveEl) {
        const idx = ctrl.scales.getState().ausLevelIdx;
        const lv = AUS_LEVELS[idx] || AUS_LEVELS[0];
        liveEl.textContent = `${lv.shortName} (${lv.place})`;
      }
    }
  }

  // -------------------------------------------------------------------------
  // BEGRIPPENOVERZICHT & EINDRAPPORT MODAL
  // -------------------------------------------------------------------------
  function openConceptsModal() {
    const doneAll = QUESTIONS.filter((q) => answers[q.id]?.submitted).length;
    const correctAll = QUESTIONS.filter((q) => answers[q.id]?.correct).length;
    const masteredCount = CONCEPTS.filter(isConceptMastered).length;

    conceptsModalBody.innerHTML = `
      <div class="summary-score-banner">
        <div class="summary-kpi">
          <span>Jouw score</span>
          <strong>${score} pt</strong>
        </div>
        <div class="summary-kpi">
          <span>Vragen goed</span>
          <strong>${correctAll} / ${QUESTIONS.length}</strong>
        </div>
        <div class="summary-kpi">
          <span>Begrippen beheerst</span>
          <strong>${masteredCount} / ${CONCEPTS.length}</strong>
        </div>
      </div>

      <div class="concepts-grid">
        ${CONCEPTS.map((c) => {
          const mastered = isConceptMastered(c);
          return `
            <div class="concept-row ${mastered ? 'mastered' : ''}">
              <div>
                <h3>${c.name}</h3>
                <p>${c.desc}</p>
              </div>
              <div class="concept-right">
                <span class="mastery-badge ${mastered ? 'done' : 'todo'}">
                  ${mastered ? '✓ Beheerst' : 'Nog oefenen'}
                </span>
                <button type="button" class="btn btn-outline btn-sm" data-demo-concept="${c.id}">
                  Toon op model
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="modal-footer-actions">
        <span style="font-size:0.8rem;color:var(--ink-muted);">
          ${doneAll === QUESTIONS.length ? 'Super! Je hebt alle 10 de onderzoeksopdrachten voltooid.' : `Je hebt ${doneAll} van de ${QUESTIONS.length} vragen beantwoord.`}
        </span>
        <div style="display:flex;gap:8px;">
          <button type="button" class="btn btn-ghost btn-sm" id="btnResetQuizAll">Alles opnieuw oefenen</button>
          <button type="button" class="btn btn-primary btn-sm" id="btnCloseSummaryOk">Verder verkennen</button>
        </div>
      </div>
    `;

    conceptsModal.hidden = false;

    conceptsModalBody.querySelectorAll('[data-demo-concept]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const c = CONCEPTS.find((item) => item.id === btn.dataset.demoConcept);
        conceptsModal.hidden = true;
        if (c) c.demo(ctrl);
      });
    });

    document.getElementById('btnCloseSummaryOk')?.addEventListener('click', () => {
      conceptsModal.hidden = true;
    });

    document.getElementById('btnResetQuizAll')?.addEventListener('click', () => {
      Object.keys(answers).forEach((k) => delete answers[k]);
      Object.keys(draftState).forEach((k) => delete draftState[k]);
      Object.keys(hintShown).forEach((k) => delete hintShown[k]);
      score = 0;
      activeIdxByTab.globe = 0;
      activeIdxByTab.scales = 0;
      conceptsModal.hidden = true;
      renderQuestion();
    });
  }

  function setTab(tab) {
    activeTab = tab;
    const q = getCurrentQuestion();
    if (typeof q.onEnter === 'function') {
      q.onEnter(ctrl);
    }
    renderQuestion();
  }

  // Initiële render
  renderQuestion();

  return {
    setTab,
    onGlobeStateChanged,
    onGlobeHotspotClicked,
    onScalesStateChanged,
    openConceptsModal
  };
}

  return { initQuizModule, CONCEPTS, QUESTIONS };
})();
