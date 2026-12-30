/* ==========================================================================
   ITCZ & Moesson in India — GeoAtlas Didactische Data, Begrippen & Fasen
   ========================================================================== */

window.ITCZ_MOESSON_DATA = (function () {
  'use strict';

  const MONTHS_NL = [
    { name: 'Januari',   short: 'Jan', sunLat: -21.5, tag: 'Zuidelijke stand' },
    { name: 'Februari',  short: 'Feb', sunLat: -13.0, tag: 'Zuidelijk' },
    { name: 'Maart',     short: 'Mrt', sunLat:   0.0, tag: 'Equinox (Evenaar)' },
    { name: 'April',     short: 'Apr', sunLat:  10.0, tag: 'Schuift noordwaarts' },
    { name: 'Mei',       short: 'Mei', sunLat:  19.0, tag: 'Voor-moesson' },
    { name: 'Juni',      short: 'Jun', sunLat:  23.4, tag: 'Kreeftskeerkring' },
    { name: 'Juli',      short: 'Jul', sunLat:  21.5, tag: 'Noordelijke stand' },
    { name: 'Augustus',  short: 'Aug', sunLat:  14.0, tag: 'Hoogtepunt moesson' },
    { name: 'September', short: 'Sep', sunLat:   0.0, tag: 'Equinox (Evenaar)' },
    { name: 'Oktober',   short: 'Okt', sunLat: -10.5, tag: 'Schuift zuidwaarts' },
    { name: 'November',  short: 'Nov', sunLat: -19.0, tag: 'Zuidelijk' },
    { name: 'December',  short: 'Dec', sunLat: -23.4, tag: 'Steenbokskeerkring' }
  ];

  // ITCZ breedtegraad in juli en januari per lengtegraad (graden)
  function getItczLatJuly(lonDeg) {
    let lon = ((lonDeg + 180) % 360 + 360) % 360 - 180;
    let lat = 6.5;
    lat += 6.5 * Math.exp(-Math.pow((lon + 95) / 26, 2));
    lat += 12.5 * Math.exp(-Math.pow((lon - 12) / 30, 2));
    lat += 22.5 * Math.exp(-Math.pow((lon - 77) / 28, 2));
    lat += 10.0 * Math.exp(-Math.pow((lon - 115) / 22, 2));
    return Math.min(30.5, lat);
  }

  function getItczLatJanuary(lonDeg) {
    let lon = ((lonDeg + 180) % 360 + 360) % 360 - 180;
    let lat = -1.5;
    lat -= 13.5 * Math.exp(-Math.pow((lon + 58) / 22, 2));
    lat -= 15.5 * Math.exp(-Math.pow((lon - 32) / 25, 2));
    lat -= 14.0 * Math.exp(-Math.pow((lon - 122) / 38, 2));
    lat -= 7.5 * Math.exp(-Math.pow((lon - 78) / 28, 2));
    return Math.max(-21.0, lat);
  }

  function getItczLatForMonth(lonDeg, monthFloat) {
    const t = 0.5 - 0.5 * Math.cos((monthFloat / 12) * Math.PI * 2);
    const jan = getItczLatJanuary(lonDeg);
    const jul = getItczLatJuly(lonDeg);
    return jan + (jul - jan) * t;
  }

  function getSunLatForMonth(monthFloat) {
    const rad = ((monthFloat - 2.2) / 12) * Math.PI * 2;
    return 23.44 * Math.sin(rad);
  }

  const PHASES = {
    1: {
      id: 1,
      num: '01',
      shortTitle: 'Wereldbol & Luchtdruk',
      badge: 'Onderdeel 1 / 5 · Mondiaal',
      title: 'Wereldbol & Luchtdrukverdeling',
      theme: 'dark',
      summary: 'Rond de evenaar warmt de zon het aardoppervlak het sterkst op. Opstijgende lucht vormt een lagedrukgordel (ITCZ), terwijl dalende lucht bij 30° NB en ZB hogedrukgebieden creëert.',
      detail: 'Wind waait altijd van een hogedrukgebied (H) naar een lagedrukgebied (L). Door de draaiing van de aarde (het Corioliseffect) waait de wind niet recht naar de evenaar, maar buigt deze af tot de noordoost- en zuidoostpassaat.',
      metrics: [
        { label: 'ITCZ-GORDEL', value: '0° (Lagedruk)', cls: 'warm' },
        { label: 'SUBTROPISCH HOOG', value: '30° NB & ZB (H)', cls: 'accent' },
        { label: 'OPPERVLAKTEWIND', value: 'NO- & ZO-passaat', cls: '' },
        { label: 'AFWIJKING', value: 'Corioliseffect', cls: 'success' }
      ],
      points: [
        'Hoge zonnestand bij de evenaar zorgt voor opstijgende warme lucht (L = ITCZ).',
        'Rond 30° NB en 30° ZB daalt de lucht weer af: subtropische hogedrukgebieden (H).',
        'Passaten stromen van H naar L en buigen af: rechts op NH (NO-passaat), links op ZH (ZO-passaat).'
      ],
      terms: ['ITCZ', 'Lagedrukgebied (L)', 'Hogedrukgebied (H)', 'Passaatwinden', 'Corioliseffect'],
      goals: [
        'Het verband tussen zoninstraling, temperatuur en luchtdruk (H en L) uitleggen.',
        'Beschrijven waarom passaten naar de evenaar stromen en afbuigen door de aardrotatie.'
      ]
    },
    2: {
      id: 2,
      num: '02',
      shortTitle: 'Doorsnede Hadleycel',
      badge: 'Onderdeel 2 / 5 · Atmosfeer',
      title: 'Dwarsdoorsnede van de Hadleycel',
      theme: 'light',
      summary: 'In de verticale doorsnede tussen 30° ZB en 30° NB zie je hoe één gesloten luchtcirculatie zowel het tropisch regenwoud als de grote subtropische woestijnen verklaart.',
      detail: 'Bij de ITCZ komen de passaten samen (convergentie) en stijgt warme, vochtige lucht op. Tijdens het stijgen koelt de lucht af, waardoor waterdamp condenseert tot zware cumulonimbuswolken met tropische neerslag. Hoog in de atmosfeer stroomt de droge lucht weg (divergentie) en daalt rond 30° breedte opwarmend neer, waardoor wolken oplossen.',
      metrics: [
        { label: 'BIJ 0° EVENAAR', value: 'Stijgende lucht (L)', cls: 'warm' },
        { label: 'NEERSLAG 0°', value: '> 2.000 mm / jaar', cls: 'accent' },
        { label: 'BIJ 30° NB / ZB', value: 'Dalende lucht (H)', cls: '' },
        { label: 'KLIMAAT 30°', value: 'Woestijn (<250 mm)', cls: 'success' }
      ],
      points: [
        'Convergentie bij 0° dwingt warme lucht omhoog: afkoeling, condensatie en dagelijkse regenbuien.',
        'Bovenin de troposfeer stroomt de lucht uiteen (divergentie) richting de keerkringen.',
        'Dalende lucht bij 30° NB en ZB warmt op en droogt uit: hier liggen de Sahara, Arabië en Kalahari.'
      ],
      terms: ['Hadleycel', 'Convergentie', 'Divergentie', 'Cumulonimbus', 'ITCZ'],
      goals: [
        'De vier onderdelen van de Hadleycel (stijgen, divergentie, dalen, convergentie) benoemen.',
        'Verklaren waarom regenwouden bij 0° en woestijnen rond 30° NB/ZB liggen.'
      ]
    },
    3: {
      id: 3,
      num: '03',
      shortTitle: 'ITCZ-verschuiving',
      badge: 'Onderdeel 3 / 5 · Seizoenen',
      title: 'Seizoensverschuiving van de ITCZ',
      theme: 'dark',
      summary: 'Door de scheve stand van de aardas (23,5°) schuift de loodrechte zonnestand in de loop van het jaar heen en weer — en de ITCZ trekt met de warmte mee.',
      detail: 'Omdat land veel sneller opwarmt en afkoelt dan zeewater, buigt de ITCZ in juli extreem ver noordwaarts over Afrika en Noord-India (tot circa 28° NB). De ZO-passaat steekt daarbij de evenaar over naar het noordelijk halfrond, krijgt door het Corioliseffect een afwijking naar rechts en verandert in de aanlandige zuidwestmoesson.',
      metrics: [
        { label: 'MAAND', value: 'Juli (Noordelijk)', cls: 'warm' },
        { label: 'ITCZ BIJ INDIA', value: '28° NB', cls: 'accent' },
        { label: 'HEERSENDE WIND', value: 'ZW-moesson', cls: 'success' },
        { label: 'OORZAAK BOCHT', value: 'Land warmt sneller op', cls: '' }
      ],
      points: [
        'In juli ligt de ITCZ over Noord-India (~28° NB); in januari over de Indische Oceaan (~10° ZB).',
        'Boven oceanen blijft de verschuiving klein omdat water langzaam opwarmt en afkoelt.',
        'Steekt de ZO-passaat de evenaar over, dan buigt hij naar rechts af en wordt de ZW-moesson.'
      ],
      terms: ['ITCZ', 'Corioliseffect', 'Moesson', 'Passaatwinden', 'Thermisch laag'],
      goals: [
        'Verklaren waarom de ITCZ in juli veel verder noordwaarts buigt boven Azië dan boven de oceaan.',
        'Uitleggen hoe de ZO-passaat verandert in de zuidwestmoesson zodra hij de evenaar oversteekt.'
      ]
    },
    4: {
      id: 4,
      num: '04',
      shortTitle: 'Moesson in India',
      badge: 'Onderdeel 4 / 5 · Zuid-Azië',
      title: 'Zomer- & Wintermoesson in India',
      theme: 'light',
      summer: {
        title: 'Natte Zomermoesson in India (Juli)',
        summary: 'In de zomer warmt het Aziatische binnenland sterk op tot een krachtig thermisch lagedrukgebied (L). Warme, vochtige lucht stroomt vanaf de Indische Oceaan (H) als aanlandige ZW-moesson het land op.',
        detail: 'Tegen de steile West-Ghats langs de westkust en tegen de hoge Himalaya wordt de vochtige zeewind gedwongen op te stijgen. De lucht koelt af en veroorzaakt zware stuwingsregen, terwijl het achterliggende Hoogland van Dekan in de regenschaduw merkbaar droger blijft.',
        metrics: [
          { label: 'LUCHTDRUK INDIA', value: 'L • Thermisch laag', cls: 'warm' },
          { label: 'LUCHTDRUK OCEAAN', value: 'H • Indische Oceaan', cls: 'accent' },
          { label: 'WINDRICHTING', value: 'Aanlandige ZW-moesson', cls: 'success' },
          { label: 'NEERSLAGTYPE', value: 'Stuwingsregen', cls: '' }
        ],
        points: [
          'Aanlandige ZW-moesson voert grote hoeveelheden vocht aan vanaf de Arabische Zee en Golf van Bengalen.',
          'Zware stuwingsregen aan de loefzijde van de West-Ghats en de zuidhelling van de Himalaya.',
          'Het Hoogland van Dekan ligt aan de lijzijde (regenschaduw) en ontvangt minder neerslag.'
        ]
      },
      winter: {
        title: 'Droge Wintermoesson in India (Januari)',
        summary: 'In de winter koelt het Aziatische continent sterk af, waardoor boven Siberië en Tibet een krachtig hogedrukgebied (H) ontstaat terwijl de ITCZ (L) ver ten zuiden van de evenaar ligt.',
        detail: 'Vanaf het koude, droge binnenland stroomt de aflandige noordoostmoesson richting de warmere Indische Oceaan. Omdat deze lucht van land komt en weinig vocht bevat, heerst er in vrijwel heel India en Sri Lanka helder, zonnig en droog winterweer.',
        metrics: [
          { label: 'LUCHTDRUK AZIË', value: 'H • Siberisch/Tibetaans', cls: 'accent' },
          { label: 'LUCHTDRUK OCEAAN', value: 'L • Zuidelijke ITCZ', cls: 'warm' },
          { label: 'WINDRICHTING', value: 'Aflandige NO-moesson', cls: '' },
          { label: 'WEERTYPE INDIA', value: 'Helder, zonnig & droog', cls: 'success' }
        ],
        points: [
          'Koude, zware lucht boven het Aziatische binnenland vormt een stabiel hogedrukgebied (H).',
          'De aflandige NO-moesson brengt droge continentale lucht over India en Sri Lanka.',
          'De Himalaya houdt bovendien de extreem koude Siberische winterlucht grotendeels tegen.'
        ]
      },
      terms: ['Moesson', 'Thermisch laag', 'Stuwingsregen', 'Regenschaduw', 'Aanlandige & aflandige wind'],
      goals: [
        'Het druk- en windverschil tussen de natte zomermoesson en droge wintermoesson in India verklaren.',
        'De rol van de West-Ghats, het Hoogland van Dekan en de Himalaya bij stuwingsregen en regenschaduw aanwijzen.'
      ]
    },
    5: {
      id: 5,
      num: '05',
      shortTitle: 'ITCZ-kaart',
      badge: 'Onderdeel 5 / 5 · 2D Wereldkaart',
      title: 'Interactieve ITCZ- & Windkaart',
      theme: 'light',
      summary: 'Verken op een 2D-wereldkaart hoe de loodrechte zonnestand, de ITCZ, neerslag, luchtdrukgebieden (H/L) en passaat- en moessonwinden maand na maand verschuiven.',
      detail: 'Schakel afzonderlijke kaartlagen in of uit om patronen te vergelijken (bijvoorbeeld ITCZ + neerslag, of luchtdruk + wind). Klik op een meetlocatie op de kaart voor de maandelijkse neerslag en windrichting, en test je inzicht met de 5 ontdekopdrachten.',
      metrics: [
        { label: 'MAAND', value: 'Juli', cls: 'warm' },
        { label: 'ZENITSTAND ZON', value: '21,5° NB', cls: 'accent' },
        { label: 'ITCZ BIJ INDIA', value: '28° NB', cls: 'warm' },
        { label: 'ITCZ BIJ AFRIKA', value: '18° NB', cls: 'success' }
      ],
      points: [
        'De ITCZ volgt de loodrechte zonnestand (zenit), maar schiet boven grote landmassa’s zoals Azië en Afrika veel verder door.',
        'Steekt een passaatwind de evenaar over, dan buigt deze door het Corioliseffect om tot een moessonwind (ZW in India, NW in Noord-Australië).',
        'Rond de ITCZ valt zware stijgingsregen; bij de subtropische H-gebieden (30° NB/ZB) is het juist droog.'
      ],
      terms: ['ITCZ', 'Zenitstand van de zon', 'Passaatwinden', 'Corioliseffect', 'Moesson'],
      goals: [
        'Het jaarlijkse verband tussen zonnestand (zenit), ITCZ, luchtdruk (H/L) en neerslag op de wereldkaart aanwijzen.',
        'Met hulp van de kaartlagen en meetlocaties verklaren waarom regio’s als India, de Sahel, Singapore en Noord-Australië totaal verschillende regenseizoenen hebben.'
      ]
    }
  };

  const GLOSSARY = [
    {
      term: 'ITCZ',
      level: 'onderbouw',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      def: 'Intertropische Convergentiezone: de lagedrukgordel rond de thermische evenaar waar passaten samenkomen en warme lucht opstijgt.',
      extra: 'De ITCZ schuift met de loodrechte zonnestand mee naar het noorden in juli en naar het zuiden in januari.'
    },
    {
      term: 'Lagedrukgebied (L)',
      level: 'onderbouw',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      def: 'Gebied waar warme lucht opstijgt, zodat er minder luchtdruk op het aardoppervlak rust. Opstijgende lucht zorgt voor wolken en neerslag.',
      extra: 'Zowel bij de evenaar (ITCZ) als boven Noord-India in de zomer ligt een uitgesproken lagedrukgebied.'
    },
    {
      term: 'Hogedrukgebied (H)',
      level: 'onderbouw',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      def: 'Gebied waar lucht daalt en opwarmt, waardoor wolken oplossen en meestal droog, zonnig weer ontstaat.',
      extra: 'Rond 30° NB en 30° ZB liggen de subtropische hogedrukgebieden; in januari ligt een krachtig hoog boven Siberië en Tibet.'
    },
    {
      term: 'Passaatwinden',
      level: 'onderbouw',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      def: 'Constante winden die vanuit de subtropische hogedrukgebieden (30° NB/ZB) richting de evenaar (ITCZ) waaien.',
      extra: 'Op het noordelijk halfrond waait de noordoostpassaat, op het zuidelijk halfrond de zuidoostpassaat.'
    },
    {
      term: 'Corioliseffect',
      level: 'bovenbouw',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      def: 'Afwijking van bewegende lucht door de draaiing van de aarde (Wet van Buys Ballot): naar rechts op het noordelijk halfrond en naar links op het zuidelijk halfrond.',
      extra: 'Cruciaal voor de moesson: zodra de ZO-passaat de evenaar oversteekt naar het noorden, buigt hij naar rechts af en wordt een ZW-wind.'
    },
    {
      term: 'Hadleycel',
      level: 'bovenbouw',
      phaseId: 2,
      phaseLabel: '02 Hadleycel',
      def: 'Grootschalige tropische luchtcirculatie met opstijgende lucht bij de ITCZ, bovenluchtstroming richting 30° NB/ZB, dalende droge lucht en terugstromende passaten.',
      extra: 'De Hadleycel verbindt de natte tropische regenwouden direct met de droge subtropische woestijngordels.'
    },
    {
      term: 'Convergentie',
      level: 'bovenbouw',
      phaseId: 2,
      phaseLabel: '02 Hadleycel',
      def: 'Het samenstromen van luchtstromen aan het aardoppervlak (zoals de NO- en ZO-passaat bij de ITCZ), waardoor lucht gedwongen wordt op te stijgen.',
      extra: 'Tegenhanger van divergentie (het uiteenstromen van lucht).'
    },
    {
      term: 'Divergentie',
      level: 'bovenbouw',
      phaseId: 2,
      phaseLabel: '02 Hadleycel',
      def: 'Het uiteenstromen van lucht, bijvoorbeeld hoog in de atmosfeer boven de evenaar of aan het aardoppervlak vanuit een hogedrukgebied.',
      extra: 'De afgekoelde lucht stroomt op grote hoogte richting 30° NB en 30° ZB voordat zij daar daalt.'
    },
    {
      term: 'Cumulonimbus',
      level: 'onderbouw',
      phaseId: 2,
      phaseLabel: '02 Hadleycel',
      def: 'Hoog opgebouwde onweers- en stapelwolk die ontstaat door krachtige opstijgende warme, vochtige lucht in de ITCZ.',
      extra: 'Zorgt rond de evenaar voor korte, zeer hevige tropische regenbuien.'
    },
    {
      term: 'Moesson',
      level: 'onderbouw',
      phaseId: 3,
      phaseLabel: '03 ITCZ-verschuiving',
      def: 'Een halfjaarlijks van richting wisselende wind, veroorzaakt door de verschuiving van de ITCZ en het verschil in opwarming tussen land en zee.',
      extra: 'In Zuid-Azië brengt de zomermoesson (ZW) extreme neerslag en de wintermoesson (NO) maandenlange droogte.'
    },
    {
      term: 'Thermisch laag',
      level: 'bovenbouw',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      def: 'Lagedrukgebied dat ontstaat doordat een grote landmassa (zoals Noord-India en de Thar-woestijn) in de zomer sterk opwarmt.',
      extra: 'Trekt de ITCZ ver noordwaarts en versterkt de aanvoer van vochtige lucht vanaf de Indische Oceaan.'
    },
    {
      term: 'Stuwingsregen',
      level: 'onderbouw',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      def: 'Neerslag die ontstaat wanneer vochtige zeewind tegen een gebergte opstijgt, afkoelt en condenseert aan de loefzijde.',
      extra: 'Langs de West-Ghats en aan de voet van de Himalaya (Assam) vallen hierdoor enkele van de hoogste neerslagsommen op aarde.'
    },
    {
      term: 'Regenschaduw',
      level: 'onderbouw',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      def: 'Droger gebied aan de lijzijde (achterzijde) van een gebergte waar de lucht na het uitregenen weer daalt en opwarmt.',
      extra: 'Het Hoogland van Dekan ligt achter de West-Ghats in de regenschaduw en is daardoor veel droger dan de westkust.'
    },
    {
      term: 'Aanlandige & aflandige wind',
      level: 'onderbouw',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      def: 'Aanlandige wind waait vanaf zee het land op (vochtig); aflandige wind waait vanaf land richting zee (droog).',
      extra: 'In India is de ZW-moesson aanlandig (nat) en de NO-moesson aflandig (droog).'
    },
    {
      term: 'Zenitstand van de zon',
      level: 'onderbouw',
      phaseId: 5,
      phaseLabel: '05 ITCZ-kaart',
      def: 'De breedtegraad waar de zon ’s middags precies loodrecht (90°) boven de horizon staat.',
      extra: 'Door de scheve aardas (23,5°) schuift de zenitstand tussen de Kreeftskeerkring (juni, 23,5° NB) en de Steenbokskeerkring (december, 23,5° ZB). De ITCZ trekt met deze maximale verwarming mee.'
    }
  ];

  // Klikbare meetlocaties op de interactieve 2D ITCZ-kaart (WMO-normalen, afgerond)
  const MAP_STATIONS = [
    {
      id: 'mumbai',
      name: 'Mumbai',
      country: 'India',
      lat: 19.1,
      lon: 72.9,
      koppen: 'Am · Moessonklimaat',
      rainMm: [1, 1, 1, 2, 18, 520, 790, 560, 310, 85, 14, 4],
      tempC:  [24, 25, 27, 29, 30, 29, 27, 27, 27, 28, 27, 25],
      summerWind: 'ZW-moesson (aanlandig)',
      winterWind: 'NO-moesson (aflandig)',
      transitionWind: 'Wisselende zeewind / kentering',
      explainSummer: 'De ITCZ ligt ten noorden van Mumbai. De vochtige ZW-moesson waait vanaf de Arabische Zee tegen de West-Ghats en veroorzaakt extreme stuwingsregen.',
      explainWinter: 'De ITCZ ligt ver ten zuiden van de evenaar. Vanuit het droge Aziatische binnenland waait de aflandige NO-moesson: zonnig en vrijwel geen regen.',
      explainTransition: 'De windrichting draait tijdens de kentering tussen de droge winter- en natte zomermoesson. De temperatuur loopt vlak voor de regenpiek hoog op.'
    },
    {
      id: 'delhi',
      name: 'New Delhi',
      country: 'India',
      lat: 28.6,
      lon: 77.2,
      koppen: 'Cwa/BSh · Droge moesson',
      rainMm: [19, 20, 15, 12, 24, 74, 210, 233, 125, 15, 5, 10],
      tempC:  [14, 17, 23, 29, 33, 34, 31, 30, 29, 26, 20, 15],
      summerWind: 'ZW- / ZO-moesson (vochtig)',
      winterWind: 'NO- / NW-landwind (droog)',
      transitionWind: 'Warme continentale wind',
      explainSummer: 'In juli en augustus bereikt de ITCZ het noorden van India. Het krachtige thermische laag zuigt vochtige moessonlucht aan, vooral vanuit de Golf van Bengalen.',
      explainWinter: 'Boven Noord-India heerst in de winter koel, droog en stabiel hogedrukweer onder invloed van de continentale aflandige wind.',
      explainTransition: 'In april en mei warmt het binnenland enorm op voordat de zomermoesson arriveert. Daardoor valt de hoogste temperatuur al vóór de regenpiek.'
    },
    {
      id: 'lagos',
      name: 'Lagos',
      country: 'Nigeria',
      lat: 6.5,
      lon: 3.4,
      koppen: 'Aw · Savanneklimaat',
      rainMm: [25, 45, 95, 150, 250, 380, 210, 95, 195, 175, 65, 25],
      tempC:  [27, 28, 29, 28, 27, 26, 25, 25, 26, 26, 27, 27],
      summerWind: 'ZW-moesson (vanaf Golf van Guinee)',
      winterWind: 'NO-passaat / Harmattan (droog)',
      transitionWind: 'Kentering nabij ITCZ',
      explainSummer: 'De ITCZ trekt twee keer langs Lagos (in juni en september–oktober), wat zorgt voor een duidelijke dubbele regenpiek door vochtige zeewind vanaf de Golf van Guinee.',
      explainWinter: 'In december–januari ligt de ITCZ vlak ten zuiden of rond de kust. De droge, stoffige NO-wind uit de Sahara (Harmattan) dringt geregeld tot de kust door.',
      explainTransition: 'De ITCZ passeert de kuststreek van Nigeria met zware buien en warme, benauwde lucht.'
    },
    {
      id: 'niamey',
      name: 'Niamey',
      country: 'Niger (Sahel)',
      lat: 13.5,
      lon: 2.1,
      koppen: 'BSh · Steppeklimaat',
      rainMm: [0, 0, 3, 8, 35, 78, 155, 195, 92, 15, 0, 0],
      tempC:  [24, 27, 31, 34, 34, 31, 29, 28, 29, 31, 28, 25],
      summerWind: 'ZW-moesson (aanlandig, kort)',
      winterWind: 'NO-passaat / Harmattan (kurkdroog)',
      transitionWind: 'Hete, droge overgangstijd',
      explainSummer: 'Alleen in de noordelijke zomer schuift de ITCZ ver genoeg op om de Sahel te bereiken. De West-Afrikaanse ZW-moesson zorgt dan voor één kort maar cruciaal regenseizoen.',
      explainWinter: 'De ITCZ ligt ver naar het zuiden. Niamey ligt onder het subtropisch hogedrukgebied met droge, warme woestijnwind (NO-passaat): maandenlang 0 mm regen.',
      explainTransition: 'Vóór de regen is het in de Sahel extreem heet en droog; zodra de ITCZ weer wegtrekt stopt de regen abrupt.'
    },
    {
      id: 'singapore',
      name: 'Singapore',
      country: 'Singapore',
      lat: 1.3,
      lon: 103.8,
      koppen: 'Af · Tropisch regenwoud',
      rainMm: [235, 160, 185, 175, 170, 160, 160, 175, 170, 195, 250, 285],
      tempC:  [26, 27, 27, 28, 28, 28, 28, 28, 27, 27, 27, 26],
      summerWind: 'ZO- / ZW-moesson (vochtig)',
      winterWind: 'NO-moesson (vochtig over zee)',
      transitionWind: 'Zwakke kenteringswind (ITCZ)',
      explainSummer: 'Ook in juli blijft Singapore dicht bij de evenaar en stroomt er warme, vochtige zeelucht over. De temperatuur blijft rond de 27 °C en er valt elke maand veel regen.',
      explainWinter: 'In tegenstelling tot India waait de NO-moesson hier over de Zuid-Chinese Zee en neemt dus veel vocht op: het regenseizoen piekt juist rond november–januari.',
      explainTransition: 'Rond de equinoxen ligt de ITCZ vrijwel recht boven Singapore, met warme opstijgende lucht en korte, hevige tropische onweersbuien.'
    },
    {
      id: 'darwin',
      name: 'Darwin',
      country: 'Australië',
      lat: -12.5,
      lon: 130.8,
      koppen: 'Aw · Tropische moesson/savanne',
      rainMm: [425, 370, 320, 100, 20, 2, 1, 5, 15, 70, 140, 250],
      tempC:  [28, 28, 28, 28, 27, 25, 25, 26, 28, 29, 29, 29],
      summerWind: 'ZO-passaat (droog uit binnenland)',
      winterWind: 'NW-moesson (aanlandig, nat)',
      transitionWind: 'Kentering met onweersbuien',
      explainSummer: 'In juli is het winter op het zuidelijk halfrond. De ITCZ ligt boven Azië en over Darwin waait de droge ZO-passaat uit het Australische binnenland: vrijwel geen regen.',
      explainWinter: 'In januari is het zomer op het zuidelijk halfrond! De ITCZ ligt boven Noord-Australië en de overstekende NO-passaat buigt naar links af tot de natte NW-moesson.',
      explainTransition: 'In oktober–november warmt Noord-Australië sterk op en bouwt zich een lagedrukgebied op dat de natte moesson weer binnenhaalt.'
    }
  ];

  // Formatieve ontdekopdrachten bij de 2D ITCZ-kaart (Haubrich + Van Westrhenen, 3 opties)
  const MAP_QUIZ = [
    {
      id: 'q1',
      step: 'Beschrijven · Zon & ITCZ',
      question: 'Zet de tijdbalk op juli. Waarom buigt de ITCZ boven Azië veel verder naar het noorden (~28° NB) dan boven de oceanen (~6–10° NB)?',
      hintLabel: 'Zet kaart op juli (Azië)',
      hintMonth: 6,
      hintRegion: 'africa-asia',
      hintStation: null,
      hintLayers: { itcz: true, sun: true, pressure: true, rain: true, wind: false },
      options: [
        'Land warmt in de zomer veel sneller op dan zeewater, waardoor daar een krachtig lagedrukgebied ontstaat.',
        'De zon staat in juli boven Azië dichter bij de aarde dan boven de oceanen.',
        'Bergketens zoals de Himalaya duwen de evenaar ’s zomers omhoog naar het noorden.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Precies! Door de kleinere warmtecapaciteit warmt het Aziatische vasteland in juli veel sneller op dan de oceaan. Er ontstaat een sterk thermisch laag (L) dat de ITCZ ver voorbij de zenitstand van de zon (21,5° NB) noordwaarts trekt.',
      feedbackWrong: 'Let op de gele stippellijn (zenitstand van de zon) en het rode L-symbool boven Noord-India. De zon schijnt op elke breedtegraad even dichtbij en bergen verplaatsen de evenaar niet: het grote verschil is dat land veel sneller opwarmt dan water.'
    },
    {
      id: 'q2',
      step: 'Verklaren · Coriolis & Moesson',
      question: 'Bekijk in juli de oranje moessonpijlen over de Indische Oceaan. Wat gebeurt er met de ZO-passaat zodra deze de evenaar (0°) oversteekt richting India?',
      hintLabel: 'Bekijk Coriolis-omslag in juli',
      hintMonth: 6,
      hintRegion: 'south-asia',
      hintStation: null,
      hintLayers: { itcz: true, wind: true, pressure: true, graticule: true },
      options: [
        'Hij buigt op het noordelijk halfrond naar links af en wordt een zuidoostelijke wind.',
        'Hij buigt op het noordelijk halfrond naar rechts af en wordt de zuidwestmoesson (ZW).',
        'Hij waait loodrecht van zuid naar noord totdat hij tegen de Himalaya botst.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Heel goed! Door de draaiing van de aarde (Corioliseffect) krijgt bewegende lucht op het noordelijk halfrond een afwijking naar rechts. Daardoor verandert de ZO-passaat boven de Indische Oceaan in de vochtige, aanlandige ZW-moesson.',
      feedbackWrong: 'Volg de oranje pijl van 20° ZB naar 20° NB op de kaart. Onder de evenaar waait hij naar het noordwesten (afwijking naar links). Zodra hij de evenaar oversteekt naar het noorden, buigt hij door het Corioliseffect naar rechts af: je krijgt een ZW-wind.'
    },
    {
      id: 'q3',
      step: 'Relateren · Meetlocatie Mumbai',
      question: 'Klik op Mumbai (westkust van India) en vergelijk januari met juli. Wat verklaart het enorme verschil tussen ~1 mm regen (jan) en ~790 mm regen (jul)?',
      hintLabel: 'Open Mumbai in juli',
      hintMonth: 6,
      hintRegion: 'south-asia',
      hintStation: 'mumbai',
      hintLayers: { itcz: true, wind: true, rain: true, pressure: true, stations: true },
      options: [
        'In juli ligt Mumbai onder een subtropisch hogedrukgebied (H) dat koude lucht naar beneden duwt.',
        'De zon schijnt in juli precies op 0° en zorgt in Mumbai voor directe stijgingsregens boven zee.',
        'In juli voert de aanlandige ZW-moesson vochtige zeelucht aan (stuwingsregen); in januari waait de droge, aflandige NO-moesson vanaf land.'
      ],
      correctIndex: 2,
      feedbackCorrect: 'Uitstekend verbonden! In de zomer ligt Mumbai aan de loefzijde van de aanlandige ZW-moesson: de vochtige zeelucht stijgt op tegen de West-Ghats en regent uit. In de winter komt de wind (NO-moesson) van het droge continent en valt er nauwelijks regen.',
      feedbackWrong: 'Kijk in de meetlocatiekaart van Mumbai naar de windrichting in januari en juli. Een hogedrukgebied (H) geeft juist droog weer, geen 790 mm regen. Het draait om het omkeren van aanlandige vochtige wind (juli) naar aflandige droge landwind (januari).'
    },
    {
      id: 'q4',
      step: 'Toepassen · Noord-Australië (Darwin)',
      question: 'Zet de tijdbalk op januari en klik op Darwin (Noord-Australië). Waarom valt het regenseizoen in Darwin precies in onze winter (dec–mrt)?',
      hintLabel: 'Bekijk Darwin in januari',
      hintMonth: 0,
      hintRegion: 'africa-asia',
      hintStation: 'darwin',
      hintLayers: { itcz: true, sun: true, wind: true, rain: true, pressure: true, stations: true },
      options: [
        'In januari is het zomer op het zuidelijk halfrond: de ITCZ ligt over Noord-Australië en de NO-passaat buigt over de evenaar af tot de natte NW-moesson.',
        'In januari is Australië het koudst, waardoor er een thermisch hogedrukgebied met veel regen ontstaat.',
        'In januari bereikt de zuidwestmoesson uit India rechtstreeks de noordkust van Australië.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Top! Dat is hetzelfde moessonmechanisme in spiegelbeeld. In januari staat de zon loodrecht op het zuidelijk halfrond, zakt de ITCZ tot over Noord-Australië en buigt de overstekende NO-passaat naar links af (Coriolis op ZH) tot de natte NW-moesson.',
      feedbackWrong: 'Bekijk in januari de gele zenitlijn en de blauwe regenband bij Australië. In januari is het daar juist zomer (warm!). Een hogedrukgebied levert droogte op, en de Indiase ZW-moesson waait alleen in juli.'
    },
    {
      id: 'q5',
      step: 'Verklaren · Singapore vs. Niamey',
      question: 'Vergelijk Singapore (1° NB) met Niamey in de Sahel (14° NB). Waarom regent het in Singapore het hele jaar, maar heeft Niamey maar één kort regenseizoen in juli–augustus?',
      hintLabel: 'Vergelijk op Afrika & Azië',
      hintMonth: 7,
      hintRegion: 'africa-asia',
      hintStation: 'niamey',
      hintLayers: { itcz: true, rain: true, graticule: true, stations: true },
      options: [
        'Niamey ligt veel hoger in een gebergte waardoor wolken er het hele jaar overheen waaien.',
        'Singapore blijft dicht bij de evenaar en de ITCZ; Niamey wordt alleen bereikt wanneer de ITCZ in de noordelijke zomer ver opschuift.',
        'De evenaar verschuift in augustus tijdelijk naar de Sahel en zakt in december terug naar Singapore.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Helemaal juist! De evenaar zelf verschuift natuurlijk nooit, alleen de ITCZ doet dat. Singapore ligt pal op 1° NB en blijft het hele jaar onder invloed van warme, vochtige tropische lucht. Niamey (14° NB) ligt het grootste deel van het jaar onder droge NO-passaten, tot de ITCZ in juli–augustus kort noordwaarts schuift.',
      feedbackWrong: 'Kijk naar de breedteligging op de kaart: de evenaar (0°) ligt altijd vast. Controleer op welke breedtegraad Singapore en Niamey liggen en kijk hoe vaak de rode ITCZ-lijn in de buurt van elke stad komt.'
    }
  ];

  const SUMMARY_COMPARE = [
    {
      id: 'summer',
      cls: 'card-summer',
      title: 'Zomermoesson (Juli)',
      tag: 'Natte regentijd · Jun – Sep',
      items: [
        { k: 'Positie ITCZ', v: 'Noord-India (~28° NB)' },
        { k: 'Drukverdeling', v: 'L boven India · H boven Oceaan' },
        { k: 'Windrichting', v: 'Aanlandige ZW-moesson' },
        { k: 'Weer & Neerslag', v: 'Zware stuwingsregen (West-Ghats & Himalaya)' }
      ]
    },
    {
      id: 'winter',
      cls: 'card-winter',
      title: 'Wintermoesson (Januari)',
      tag: 'Droge tijd · Nov – Mrt',
      items: [
        { k: 'Positie ITCZ', v: 'Indische Oceaan (~10° ZB)' },
        { k: 'Drukverdeling', v: 'H boven Azië · L boven Oceaan' },
        { k: 'Windrichting', v: 'Aflandige NO-moesson' },
        { k: 'Weer & Neerslag', v: 'Helder, zonnig en droog over India' }
      ]
    }
  ];

  const SUMMARY_TEXT =
    'De Indiase moesson is het directe gevolg van het snellere opwarmen en afkoelen van het Aziatische vasteland ten opzichte van de Indische Oceaan, gecombineerd met de jaarlijkse verschuiving van de ITCZ en het Corioliseffect. Reliëf (West-Ghats en Himalaya) versterkt de zomerneerslag via stuwingsregen, terwijl het Hoogland van Dekan in de regenschaduw ligt.';

  // Formatieve oefenvragen (8 vragen, 3 opties: Kennis - Inzicht - Toepassing, alle 5 onderdelen)
  const PRACTICE_QUESTIONS = [
    {
      id: 'pq1',
      phaseId: 1,
      phaseLabel: '01 Wereldbol',
      levelTag: 'Kennis',
      question: 'Welke luchtdrukgordel ligt rond de evenaar en welke winden stromen daar vanuit 30° NB en 30° ZB naartoe?',
      options: [
        'Een lagedrukgordel (L / ITCZ), waar de noordoost- en zuidoostpassaat samenkomen.',
        'Een hogedrukgordel (H), waar de westenwinden vandaan waaien.',
        'Een subtropische gordel met dalende, droge lucht zonder enige oppervlaktewind.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Goed! Sterke zoninstraling bij de evenaar laat lucht opstijgen (L = ITCZ). Vanuit de subtropische H-gebieden (30°) stromen de NO- en ZO-passaat daarheen.',
      feedbackWrong: 'Let op: bij de evenaar stijgt warme lucht op, wat juist een lagedrukgebied (L) geeft. Wind waait altijd van H (30°) naar L (0°): dat zijn de passaten.',
      jumpConfig: { phaseId: 1 }
    },
    {
      id: 'pq2',
      phaseId: 2,
      phaseLabel: '02 Hadleycel',
      levelTag: 'Inzicht',
      question: 'Waarom liggen grote subtropische woestijnen zoals de Sahara en de Kalahari juist rond 30° NB en 30° ZB?',
      options: [
        'Omdat het op 30° breedte het hele jaar warmer is dan op de evenaar.',
        'Omdat de lucht uit de Hadleycel daar daalt, opwarmt en uitdroogt, waardoor wolken oplossen.',
        'Omdat bergketens rond 30° breedte alle regenwolken tegenhouden.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Precies! De lucht heeft rond de evenaar haar vocht al verloren. Wanneer die droge lucht rond 30° breedte daalt en opwarmt, ontstaan nauwelijks wolken (H-gebied).',
      feedbackWrong: 'De temperatuur is niet de hoofdoorzaak, en ook over vlak land en zee is 30° droog. Het sleutelproces is dalende, opwarmende lucht in de Hadleycel.',
      jumpConfig: { phaseId: 2 }
    },
    {
      id: 'pq3',
      phaseId: 3,
      phaseLabel: '03 ITCZ-verschuiving',
      levelTag: 'Inzicht',
      question: 'Wat valt op aan de ligging van de ITCZ boven Noord-India in juli vergeleken met de Kreeftskeerkring (23,5° NB)?',
      options: [
        'De ITCZ blijft altijd onder de Kreeftskeerkring, rond ongeveer 10° NB.',
        'De ITCZ schiet boven het sterk opgewarmde Aziatische land voorbij de Kreeftskeerkring (~28° NB).',
        'De ITCZ beweegt in juli juist naar het zuidelijk halfrond tot over de Steenbokskeerkring.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Heel goed gezien! Doordat het Aziatische vasteland sneller opwarmt dan zeewater, trekt het thermische laag de ITCZ tot ongeveer 28° NB — voorbij 23,5° NB.',
      feedbackWrong: 'Kijk op de wereldbol in Onderdeel 03 naar de gele stippellijn (Kreeftskeerkring) en de rode juli-ITCZ: boven India buigt de rode lijn duidelijk verder naar het noorden.',
      jumpConfig: { phaseId: 3, month: 6 }
    },
    {
      id: 'pq4',
      phaseId: 3,
      phaseLabel: '03 ITCZ-verschuiving',
      levelTag: 'Inzicht',
      question: 'Welke verandering ondergaat de ZO-passaat zodra hij in juli over de Indische Oceaan de evenaar oversteekt?',
      options: [
        'Door het Corioliseffect op het noordelijk halfrond buigt hij naar rechts af en wordt de ZW-moesson.',
        'Door de hitte van India verandert hij in een koude noordoostenwind.',
        'Hij blijft recht naar het noordwesten waaien tot in Oost-Afrika.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Top! Op het noordelijk halfrond wijkt wind naar rechts af. Daardoor draait de ZO-passaat na de evenaar om naar een vochtige zuidwestelijke wind: de ZW-moesson.',
      feedbackWrong: 'Herinner je de afwijkingsregel door aardrotatie: links op het zuidelijk halfrond, rechts op het noordelijk halfrond. Na 0° wordt ZO daardoor ZW!',
      jumpConfig: { phaseId: 3, month: 6 }
    },
    {
      id: 'pq5',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      levelTag: 'Kennis',
      question: 'Welke combinatie hoort bij de droge wintermoesson (januari) in Zuid-Azië?',
      options: [
        'Lagedruk boven India, hogedruk boven de Indische Oceaan, aanlandige ZW-wind.',
        'Hogedruk boven Azië, lagedruk ten zuiden van de evenaar, aflandige NO-wind.',
        'Hogedruk boven Australië, lagedruk boven de Himalaya, vochtige NW-wind.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Helemaal juist! In januari is het Aziatische vasteland koud (H). De wind waait aflandig (van land naar zee) als de droge NO-moesson richting de zuidelijke ITCZ.',
      feedbackWrong: 'Draai zomer en winter niet om: in januari is het koude Aziatische binnenland juist een hogedrukgebied (H) met aflandige, droge NO-wind.',
      jumpConfig: { phaseId: 4, season: 'winter' }
    },
    {
      id: 'pq6',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      levelTag: 'Inzicht',
      question: 'Waarom valt er in de zomer extreme regen langs de steile westhelling van de West-Ghats en aan de voet van de Himalaya?',
      options: [
        'De vochtige zeewind wordt gedwongen op te stijgen tegen het gebergte, koelt af en condenseert (stuwingsregen).',
        'Op grote hoogte is de lucht veel droger, waardoor regendruppels daar ontstaan.',
        'Het zeewater bij de West-Ghats verdampt in de winter sneller dan in de zomer.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Exact! Dat heet stuwingsregen. Hoe hoger de vochtige aanlandige moessonlucht tegen de berghelling wordt geduwd, hoe sterker ze afkoelt en uitregent.',
      feedbackWrong: 'Let op het reliëf in de 3D-maquette van India: de warme, vochtige lucht botst op een bergmuur, stijgt op en koelt af. Dat veroorzaakt zware stuwingsregen.',
      jumpConfig: { phaseId: 4, season: 'summer' }
    },
    {
      id: 'pq7',
      phaseId: 4,
      phaseLabel: '04 Moesson India',
      levelTag: 'Toepassing',
      question: 'Een boer op het Hoogland van Dekan (oostelijk van de West-Ghats) klaagt dat zijn akkers veel droger zijn dan de kuststrook bij Mumbai. Welke verklaring klopt?',
      options: [
        'Het Hoogland van Dekan ligt op de evenaar in een tropische woestijn.',
        'Het Hoogland van Dekan ligt aan de lijzijde van de West-Ghats in de regenschaduw.',
        'Tijdens de zomermoesson waait de wind in het Dekan-plateau vanaf het noorden.'
      ],
      correctIndex: 1,
      feedbackCorrect: 'Uitstekend toegepast! Nadat de ZW-moesson aan de loefzijde van de West-Ghats is uitgeregend, daalt de drogere lucht achter de bergen weer en warmt op: regenschaduw.',
      feedbackWrong: 'De ZW-moesson raakt het meeste vocht al kwijt tegen de westkust. Het gebied direct achter de West-Ghats (lijzijde) heet de regenschaduw.',
      jumpConfig: { phaseId: 4, season: 'summer' }
    },
    {
      id: 'pq8',
      phaseId: 5,
      phaseLabel: '05 ITCZ-kaart',
      levelTag: 'Toepassing',
      question: 'Vergelijk op de 2D-kaart het regenseizoen van Darwin (Noord-Australië) met dat van India. Wat is het juiste verband?',
      options: [
        'Darwin heeft juist zijn natte moesson in december–maart, wanneer de ITCZ boven het warme noorden van Australië ligt.',
        'Darwin en India hebben allebei hun natte tijd in juli–augustus.',
        'In Darwin regent het het hele jaar evenveel omdat het pal op 0° ligt.'
      ],
      correctIndex: 0,
      feedbackCorrect: 'Knappe transfer! In januari is het zomer op het zuidelijk halfrond. De ITCZ zakt naar Noord-Australië en de overstekende NO-passaat buigt naar links af tot de natte NW-moesson.',
      feedbackWrong: 'Bekijk Darwin op 12,5° ZB in januari vs. juli op de 2D ITCZ-kaart: omdat de seizoenen omgekeerd zijn aan India, valt de regenpiek in dec–mrt.',
      jumpConfig: { phaseId: 5, month: 0, region: 'africa-asia', station: 'darwin' }
    }
  ];

  // Interactieve regenschaduw-vergelijker (WMO-klimaatnormalen, open databron, gelijke schaal)
  const RAINSHADOW_COMPARE = {
    question: 'Mumbai ligt aan de westkust (loefzijde) en Pune ligt slechts ~120 km verderop aan de andere kant van de West-Ghats (lijzijde / Hoogland van Dekan). Hoeveel zomerregen denk je dat Pune krijgt vergeleken met Mumbai?',
    options: [
      'Ongeveer evenveel regen, want de twee steden liggen heel dicht bij elkaar.',
      'Ongeveer 3 keer zo weinig regen, doordat de lucht eerst tegen de West-Ghats uitregent.',
      'Meer regen dan Mumbai, omdat Pune hoger in de bergen ligt (560 m).'
    ],
    correctIndex: 1,
    feedbackCorrect: 'Goed voorspeld! Mumbai vangt zo’n 2.306 mm per jaar, terwijl Pune in de regenschaduw blijft steken op ongeveer 759 mm — ruim drie keer zo weinig op amper 120 km afstand.',
    feedbackWrong: 'Verrassend hè? Hoewel Pune dichtbij en hoger ligt (560 m), houdt de steile bergrug van de West-Ghats het meeste vocht tegen. Mumbai vangt ~2.306 mm/jaar en Pune slechts ~759 mm/jaar!',
    scaleMaxMm: 800,
    explanation: 'De warme, vochtige ZW-moesson vanaf de Arabische Zee botst op de West-Ghats. Aan de loefzijde (Mumbai) stijgt de lucht, koelt af en verliest het grootste deel van haar vocht in zware stuwingsregen. Zodra de lucht over de kam trekt richting het Hoogland van Dekan (Pune, lijzijde), daalt ze iets, warmt op en valt er merkbaar minder regen: het regenschaduw-effect.',
    stations: [
      {
        id: 'mumbai',
        name: 'Mumbai',
        role: 'Loefzijde · Westkust (14 m)',
        coords: '19,1° NB · 72,9° OL',
        annualMm: 2306,
        color: '#0369a1',
        rainMm: [1, 1, 1, 2, 18, 520, 790, 560, 310, 85, 14, 4]
      },
      {
        id: 'pune',
        name: 'Pune',
        role: 'Lijzijde · Hoogland van Dekan (560 m)',
        coords: '18,5° NB · 73,9° OL',
        annualMm: 759,
        color: '#d97706',
        rainMm: [1, 1, 3, 15, 36, 138, 190, 135, 132, 78, 25, 5]
      }
    ]
  };

  return {
    MONTHS_NL,
    PHASES,
    GLOSSARY,
    MAP_STATIONS,
    MAP_QUIZ,
    PRACTICE_QUESTIONS,
    RAINSHADOW_COMPARE,
    SUMMARY_COMPARE,
    SUMMARY_TEXT,
    getItczLatJuly,
    getItczLatJanuary,
    getItczLatForMonth,
    getSunLatForMonth
  };
})();
