/* ==========================================================================
   VERKEN DE WERELDKAART — Meneer vd Oudenaller (Interactieve Wereldatlas)
   - Echt hoogteprofiel & schaduwreliëf uit OpenStreetMap / Terrarium DEM
   - Echte oceaanbathymetrie (Mid-Atlantische Rug, diepzeetroggen, continentaal plat)
   - Live hoogte-aflezing in meters & Köppen-Geiger klimaatzone bij hover
   - Interactief Hoogteprofiel (doorsnede A -> B) met voorbeelddoorsneden & vrije klikkeuze
   - Echte Natural Earth kustlijnen, meren, rivieren & PB2002-plaatgrenzen
   - Continent-navigatie met vloeiende zoom en uitgebreide aardrijkskundige continent-info
   ========================================================================== */

(function () {
  'use strict';

  function proj(lon, lat) {
    const x = ((lon + 180) / 360) * 1000;
    const y = ((90 - lat) / 180) * 500;
    return [x, y];
  }

  function unproj(x, y) {
    const lon = (x / 1000) * 360 - 180;
    const lat = 90 - (y / 500) * 180;
    return [lon, lat];
  }

  function haversineKm(lon1, lat1, lon2, lat2) {
    const R = 6371;
    const toRad = (d) => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatCoordNl(lon, lat) {
    const latStr = `${Math.abs(lat).toFixed(1).replace('.', ',')}°${lat >= 0 ? 'N' : 'Z'}`;
    const lonStr = `${Math.abs(lon).toFixed(1).replace('.', ',')}°${lon >= 0 ? 'O' : 'W'}`;
    return `${latStr} ${lonStr}`;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  // ========================================================================
  // Continent-informatie (zonder modelpinnen — puur gericht op de wereldkaart)
  // ========================================================================
  const CONTINENTS = [
    {
      id: 'all',
      tabLabel: 'Wereld',
      name: 'Wereldwijd overzicht',
      kicker: 'Wereldatlas · 6 continenten',
      subtitle: 'Reliëf, platentektoniek & klimaatzones op aarde',
      description: 'Schakel tussen de kaartlagen om verbanden te ontdekken tussen hooggebergten, plaatgrenzen en klimaatzones, of klik op een continent om in te zoomen.',
      stats: [
        { label: 'Oppervlakte aarde', value: '510 mln km²' },
        { label: 'Land / oceaan', value: '29% land · 71% zee' },
        { label: 'Hoogste berg', value: 'Mount Everest (8.849 m)' },
        { label: 'Diepste trog', value: 'Marianentrog (−10.984 m)' }
      ],
      reliefInfo: 'Jonge plooiingsgebergten (Andes, Alpen, Himalaya) liggen vaak als lange ketens langs botsende plaatgrenzen, terwijl oude schilden en rivierbekkens uitgestrekte laaglanden vormen.',
      platesInfo: 'De lithosfeer bestaat uit 15 grote en kleine tektonische platen. Bij divergente grenzen (zoals de Mid-Atlantische Rug) ontstaat nieuwe zeebodem; bij convergente grenzen ontstaan troggen en gebergten.',
      climateInfo: 'Door de bolvorm van de aarde en de breedteligging lopen klimaatzones in grote gordels van tropische A-klimaten rond de evenaar naar polaire E-klimaten bij de polen.',
      profilePreset: 'atlantic',
      profileBtnLabel: 'Bekijk hoogteprofiel: Atlantische Rug'
    },
    {
      id: 'europa',
      tabLabel: 'Europa',
      name: 'Europa',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Alpen, Noord-Europees Laagland & Mid-Atlantische Rug',
      description: 'Europa biedt op relatief korte afstand een grote afwisseling van vlakke kust- en rivierlaaglanden, oude middelgebergten en jonge hooggebergten.',
      stats: [
        { label: 'Oppervlakte', value: '10,5 mln km²' },
        { label: 'Hoogste punt', value: 'Elbroes (5.642 m)' },
        { label: 'Hoogste Alp', value: 'Mont Blanc (4.808 m)' },
        { label: 'Hoofdplaat', value: 'Euraziatische plaat' }
      ],
      reliefInfo: 'Het noordwesten en midden bestaan uit het vlakke Noord-Europees Laagland (waaronder Nederland). In het zuiden vormen de Alpen, Pyreneeën en Kaukasus steile jonge plooiingsgebergten.',
      platesInfo: 'De Afrikaanse plaat botst in het zuiden op de Euraziatische plaat (gebergtevorming en aardbevingen rond de Middellandse Zee). In het noordwesten scheurt de Mid-Atlantische Rug dwars door IJsland.',
      climateInfo: 'Dankzij de Warme Golfstroom en westenwinden heeft West-Europa een gematigd zeeklimaat (Cfb). Rond de Middellandse Zee heerst een mediterraans klimaat (Csa) en naar het oosten een landklimaat (D).',
      profilePreset: 'alpen',
      profileBtnLabel: 'Open hoogteprofiel: NL → Alpen'
    },
    {
      id: 'zuid-amerika',
      tabLabel: 'Zuid-Amerika',
      name: 'Zuid-Amerika',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Andes-subductiezone, Amazonebekken & regenschaduw',
      description: 'Zuid-Amerika wordt gekenmerkt door een scherp contrast tussen het extreem lange Andesgebergte in het westen en het uitgestrekte, lage Amazonebekken in het oosten.',
      stats: [
        { label: 'Oppervlakte', value: '17,8 mln km²' },
        { label: 'Hoogste punt', value: 'Aconcagua (6.961 m)' },
        { label: 'Langste gebergte', value: 'Andes (± 7.000 km)' },
        { label: 'Plaatgrens', value: 'Nazca ↔ Zuid-Amerika' }
      ],
      reliefInfo: 'Langs de hele westkust rijst de Andes op tot boven de 6.000 m. Ten oosten daarvan liggen het lage Amazonebekken en het oudere Braziliaanse Hoogland.',
      platesInfo: 'De oceanische Nazcaplaat duikt met hoge snelheid onder de Zuid-Amerikaanse plaat (subductie). Dit veroorzaakt de diepe Peru-Chilitrog, zware aardbevingen en actief vulkanisme in de Andes.',
      climateInfo: 'Rond de evenaar ligt het tropisch regenwoud van de Amazone (Af). Door koude zeestromen en de regenschaduw van de Andes ligt in Noord-Chili de kurkdroge Atacamawoestijn (BWh).',
      profilePreset: 'andes',
      profileBtnLabel: 'Open hoogteprofiel: Trog → Andes'
    },
    {
      id: 'noord-amerika',
      tabLabel: 'Noord-Amerika',
      name: 'Noord-Amerika',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Rocky Mountains, Great Plains & San Andreasbreuk',
      description: 'Van actieve plaatgrenzen en jonge bergketens in het westen tot de uitgestrekte prairies van de Great Plains en het oude Canadese Schild in het noordoosten.',
      stats: [
        { label: 'Oppervlakte', value: '24,7 mln km²' },
        { label: 'Hoogste punt', value: 'Denali (6.190 m)' },
        { label: 'Grootste laagvlakte', value: 'Great Plains / Mississippi' },
        { label: 'Hoofdplaten', value: 'Noord-Am. & Pacifisch' }
      ],
      reliefInfo: 'In het westen liggen de hoge Rocky Mountains en de Sierra Nevada; in het midden de vlakke Great Plains en Mississippi-vallei; in het oosten de lagere, oudere Appalachen.',
      platesInfo: 'Langs de westkust komen alle drie de plaatgrenzen samen: subductie bij de Juan de Fucaplaat (Cascades), en de bekende transforme San Andreasbreuk tussen de Pacifische en Noord-Amerikaanse plaat.',
      climateInfo: 'Noord-Amerika omvat bijna alle Köppen-zones: van pool- en toendraklimaat (EF/ET) op Groenland en Noord-Canada, via uitgestrekte land- en steppeklimaten (D/BSk) tot tropische kusten in Midden-Amerika.',
      customProfile: {
        title: 'Californië → Rocky Mountains → Atlantische kust',
        a: [-125.0, 39.0],
        b: [-74.0, 39.0]
      },
      profileBtnLabel: 'Open hoogteprofiel: West → Oost VS'
    },
    {
      id: 'afrika',
      tabLabel: 'Afrika',
      name: 'Afrika',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Oost-Afrikaanse Slenk, Sahara & symmetrische klimaatgordels',
      description: 'Afrika bestaat grotendeels uit oude hoogvlakten en bekkens en wordt in het oosten doorsneden door een van de grootste continentale breukzones ter wereld.',
      stats: [
        { label: 'Oppervlakte', value: '30,4 mln km²' },
        { label: 'Hoogste punt', value: 'Kilimanjaro (5.895 m)' },
        { label: 'Grootste woestijn', value: 'Sahara (± 9,2 mln km²)' },
        { label: 'Hoofdplaat', value: 'Afrikaanse plaat' }
      ],
      reliefInfo: 'Grote delen van Zuid- en Oost-Afrika zijn hoogvlakten boven 1.000 m. Bekende uitzonderingen zijn het lage Congobekken, het Atlasgebergte in het noordwesten en hoge vulkanen als de Kilimanjaro.',
      platesInfo: 'In Oost-Afrika scheurt de Afrikaanse plaat langzaam open langs de Oost-Afrikaanse Slenk (divergente beweging), met diepe meren en vulkanisme tot gevolg. In het noorden botst Afrika met Europa.',
      climateInfo: 'Omdat de evenaar midden door Afrika loopt, liggen de klimaatzones vrijwel spiegelbeeldig: tropisch regenwoud (Af) in Congo, omringd door savanne (Aw), steppe (BSh) en de Sahara- en Kalahariwoestijn (BWh).',
      customProfile: {
        title: 'Congobekken → Oost-Afrikaanse Slenk → Indische Oceaan',
        a: [8.0, -3.0],
        b: [43.0, -3.0]
      },
      profileBtnLabel: 'Open hoogteprofiel: West → Oost Afrika'
    },
    {
      id: 'azie',
      tabLabel: 'Azië',
      name: 'Azië',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Himalaya, Tibetaans Plateau, Ring van Vuur & moesson',
      description: 'Het grootste en hoogste continent op aarde, met het hoogste gebergte ter wereld, uitgestrekte rivierdelta’s en een van de meest actieve aardbevings- en vulkaanzones.',
      stats: [
        { label: 'Oppervlakte', value: '44,6 mln km²' },
        { label: 'Hoogste punt', value: 'Mount Everest (8.849 m)' },
        { label: 'Hoogste plateau', value: 'Tibet (gem. > 4.500 m)' },
        { label: 'Plaatbotsing', value: 'Indische ↔ Euraziatisch' }
      ],
      reliefInfo: 'De Himalaya en het Tibetaans Plateau vormen het dak van de wereld (> 4.000 m). In het noorden ligt het vlakke West-Siberië en in het zuiden en oosten liggen vruchtbare riviervlakten (Ganges, Yangtze).',
      platesInfo: 'De Indische plaat botst vol op de Euraziatische plaat en duwt de Himalaya nog steeds omhoog. Langs Japan, de Filipijnen en Indonesië zorgt subductie langs de Ring van Vuur voor veel vulkanen en tsunami’s.',
      climateInfo: 'Van polaire toendra (ET) in Noord-Siberië en droge woestijnen (BWk/BWh) in Centraal-Azië en Arabië tot sterke seizoensgebonden moessonklimaten (Am/Aw/Cwa) in Zuid- en Zuidoost-Azië.',
      profilePreset: 'himalaya',
      profileBtnLabel: 'Open hoogteprofiel: India → Himalaya'
    },
    {
      id: 'oceanie',
      tabLabel: 'Oceanië',
      name: 'Oceanië',
      kicker: 'Continent · Ingezoomd',
      subtitle: 'Australische Outback, Groot Scheidingsgebergte & Pacifische eilanden',
      description: 'Oceanië combineert het oude, vlakke en droge continent Australië met jonge, vulkanische en bergachtige eilanden langs de rand van de Pacifische plaat.',
      stats: [
        { label: 'Oppervlakte', value: '8,5 mln km²' },
        { label: 'Hoogste punt', value: 'Puncak Jaya (4.884 m)' },
        { label: 'Hoogste Australië', value: 'Mt Kosciuszko (2.228 m)' },
        { label: 'Hoofdplaten', value: 'Australisch & Pacifisch' }
      ],
      reliefInfo: 'Australië is het vlakste continent op aarde, met het oude West-Australische plateau en alleen langs de oostkust het Groot Scheidingsgebergte. Nieuw-Zeeland en Nieuw-Guinea hebben juist hoge, jonge gebergten.',
      platesInfo: 'Het vasteland van Australië ligt veilig midden op de Australische plaat en kent weinig aardbevingen. Langs de oost- en noordrand (Nieuw-Zeeland, Tonga, Papoea-Nieuw-Guinea) heerst hevige subductie.',
      climateInfo: 'Rond de Steenbokskeerkring (23,5° ZB) ligt de droge Outback met woestijn- en steppeklimaat (BWh/BSh). Het noorden is tropisch (Aw) en het zuidoosten en Nieuw-Zeeland hebben een gematigd zeeklimaat (Cfb).',
      customProfile: {
        title: 'West-Australië → Outback → Groot Scheidingsgebergte',
        a: [113.0, -33.0],
        b: [154.0, -33.0]
      },
      profileBtnLabel: 'Open hoogteprofiel: Australië W → O'
    }
  ];

  // ========================================================================
  // Bosatlas Elevation Legend Metadata (matches world-relief-osm.png & world-dem-grid.png bands 0..6)
  // ========================================================================
  const RELIEF_BANDS = [
    {
      id: 'laagland',
      bandIdx: 0,
      name: 'Laagland',
      code: '0 – 200 m',
      color: '#7AB856',
      rgb: [122, 184, 86],
      info: 'Vlakke kust- en riviergebieden onder 200 m: Nederland & Noord-Europees Laagland, Amazonebekken, West-Siberië en Mississippi-vallei.'
    },
    {
      id: 'heuvelland',
      bandIdx: 1,
      name: 'Heuvelland',
      code: '200 – 500 m',
      color: '#C2D583',
      rgb: [194, 213, 131],
      info: 'Zacht glooiende heuvels en lage plateaus: Canadees Schild, Midden-Europa, Sahara-laagvlakten, Midden-Rusland en binnenland Australië.'
    },
    {
      id: 'hoogvlakte',
      bandIdx: 2,
      name: 'Hoogvlakte',
      code: '500 – 1.000 m',
      color: '#E6D084',
      rgb: [230, 208, 132],
      info: 'Uitgestrekte hoogvlakten en middelgebergten: Great Plains, Braziliaans Hoogland, Zuidelijk Afrika, Deccan, Arabisch Plateau en Oeral.'
    },
    {
      id: 'gebergte',
      bandIdx: 3,
      name: 'Gebergte',
      code: '1.000 – 2.000 m',
      color: '#D29250',
      rgb: [210, 146, 80],
      info: 'Belangrijke plooiings- en breukgebergten: Rocky Mountains, Sierra Madre, Andes, Atlas, Alpen, Kaukasus, Iran, Altaj en Ethiopië.'
    },
    {
      id: 'hooggebergte',
      bandIdx: 4,
      name: 'Hooggebergte',
      code: '2.000 – 4.000 m',
      color: '#A55C32',
      rgb: [165, 92, 50],
      info: 'Steile bergketens boven 2.000 m: hoge Rocky Mountains, Andes, Alpen, Kaukasus, Hindoekoesj, Tiensjan en het Tibetaans Plateau.'
    },
    {
      id: 'extreem-hoog',
      bandIdx: 5,
      name: 'Hoogste pieken',
      code: '> 4.000 m',
      color: '#703920',
      rgb: [112, 57, 32],
      info: 'De hoogste gebergten en hoogvlakten op aarde boven 4.000 m: de Himalaya, Karakoram, Pamir, kern van Tibet en de centrale Andes.'
    },
    {
      id: 'landijs',
      bandIdx: 6,
      name: 'Landijs & sneeuw',
      code: 'IJskappen',
      color: '#EFF4F7',
      rgb: [239, 244, 247],
      info: 'Permanente continentale landijskappen van kilometers dik ijs op Groenland en Antarctica.'
    }
  ];

  // Classic geography cross-section presets for the interactive Hoogteprofiel tool
  const PROFILE_PRESETS = {
    alpen: {
      title: 'Nederland → Alpen → Italië',
      a: [4.9, 52.3],
      b: [11.5, 43.8]
    },
    andes: {
      title: 'Peru-Chilitrog → Andes → Amazone',
      a: [-76.5, -16.5],
      b: [-60.5, -16.5]
    },
    himalaya: {
      title: 'Gangesvlakte → Himalaya → Tibetaans Plateau',
      a: [85.5, 24.5],
      b: [85.5, 38.5]
    },
    atlantic: {
      title: 'Noord-Amerika → Mid-Atlantische Rug → Afrika',
      a: [-76.0, 26.0],
      b: [-10.0, 26.0]
    }
  };

  // Iconic mountain peaks (exact OpenStreetMap coordinates & ele=* values)
  const OSM_PEAKS = [
    { name: 'Mount Everest 8.849 m', lon: 86.925, lat: 27.988, dx: 4, dy: 2 },
    { name: 'Aconcagua 6.961 m', lon: -70.011, lat: -32.653, dx: 4, dy: 2 },
    { name: 'Denali 6.190 m', lon: -151.007, lat: 63.069, dx: 4, dy: 2 },
    { name: 'Kilimanjaro 5.895 m', lon: 37.355, lat: -3.067, dx: 4, dy: 2 },
    { name: 'Elbroes 5.642 m', lon: 42.445, lat: 43.35, dx: 4, dy: -2 },
    { name: 'Mont Blanc 4.808 m', lon: 6.865, lat: 45.832, dx: 4, dy: 7, anchor: 'start' }
  ];

  // Exact 30 Köppen-Geiger class codes from GloH2O – Beck et al. (2023)
  const BECK_KG_CODES = [
    '', 'Af', 'Am', 'Aw', 'BWh', 'BWk', 'BSh', 'BSk',
    'Csa', 'Csb', 'Csc', 'Cwa', 'Cwb', 'Cwc', 'Cfa', 'Cfb', 'Cfc',
    'Dsa', 'Dsb', 'Dsc', 'Dsd', 'Dwa', 'Dwb', 'Dwc', 'Dwd', 'Dfa', 'Dfb', 'Dfc', 'Dfd',
    'ET', 'EF'
  ];

  // Real GloH2O – Beck et al. (2023) Köppen-Geiger (1991–2020) Climate Zones
  const CLIMATE_ZONES = [
    {
      id: 'tropisch-regenwoud',
      zoneIdx: 1,
      name: 'Tropisch regenwoud',
      code: 'Af / Am · Altijd nat & warm',
      color: '#135924',
      rgb: [19, 89, 36],
      info: 'Constant warm (> 18 °C) met hoge neerslag het hele jaar of sterke moesson (Amazone, Congo, Indonesië, West-India).'
    },
    {
      id: 'savanne',
      zoneIdx: 2,
      name: 'Savanneklimaat',
      code: 'Aw · Tropisch grasland',
      color: '#8DA93B',
      rgb: [141, 169, 59],
      info: 'Het hele jaar warm (> 18 °C) met een duidelijke natte regentijd en droge winter (Afrika, Brazilië, India, Noord-Australië).'
    },
    {
      id: 'woestijn',
      zoneIdx: 3,
      name: 'Woestijnklimaat',
      code: 'BWh / BWk · Extreem droog',
      color: '#C74F62',
      rgb: [199, 79, 98],
      info: 'Zeer weinig neerslag en grote dag-nachtverschillen in hete en koude woestijnen (Sahara, Arabië, Atacama, Gobi, Australië).'
    },
    {
      id: 'steppe',
      zoneIdx: 4,
      name: 'Steppeklimaat',
      code: 'BSh / BSk · Halfdroog grasland',
      color: '#D8AD42',
      rgb: [216, 173, 66],
      info: 'Halfdroog overgangsklimaat met te weinig neerslag voor dichte bossen (Sahel, Great Plains, Centraal-Azië, Patagonië).'
    },
    {
      id: 'mediterraans',
      zoneIdx: 5,
      name: 'Middellandse Zeeklimaat',
      code: 'Csa / Csb · Droge zomers',
      color: '#9263A3',
      rgb: [146, 99, 163],
      info: 'Warme, droge zomers en milde, natte winters rond 35° breedte (Middellandse Zeegebied, Californië, Chili, Kaapstreek, ZW-Australië).'
    },
    {
      id: 'zeeklimaat',
      zoneIdx: 6,
      name: 'Zeeklimaat',
      code: 'Cf / Cw · Gematigd',
      color: '#73BC4E',
      rgb: [115, 188, 78],
      info: 'Milde winters, koele tot warme zomers en voldoende neerslag (West-Europa, Oost-VS, Oost-China, Zuid-Brazilië, Nieuw-Zeeland).'
    },
    {
      id: 'land',
      zoneIdx: 7,
      name: 'Landklimaat',
      code: 'D · Taiga & continentaal',
      color: '#438996',
      rgb: [67, 137, 150],
      info: 'Koude winters (< 0 °C), warme tot koele zomers en grote jaarlijkse temperatuurverschillen (Canada, Rusland, Scandinavië).'
    },
    {
      id: 'toendra',
      zoneIdx: 8,
      name: 'Toendraklimaat',
      code: 'ET · Koud & boomloos',
      color: '#8CC3D9',
      rgb: [140, 195, 217],
      info: 'Warmste maand tussen 0 °C en 10 °C; permafrost met mossen, grassen en dwergstruiken (Arctische kusten, Noord-Canada, Siberië).'
    },
    {
      id: 'poolklimaat',
      zoneIdx: 9,
      name: 'Poolklimaat (IJskap)',
      code: 'EF · Altijd onder 0 °C',
      color: '#DCE8EE',
      rgb: [220, 232, 238],
      info: 'Geen enkele maand gemiddeld boven het vriespunt; permanente landijskappen op Groenland en Antarctica.'
    },
    {
      id: 'hooggebergte',
      zoneIdx: 10,
      name: 'Hooggebergteklimaat',
      code: 'EH · Koud door hoogte',
      color: '#53B7D9',
      rgb: [83, 183, 217],
      info: 'Alpien ET/EF-klimaat op grote hoogte (> 1.800 m) waar de temperatuur sterk daalt met de hoogte (Tibetaans Plateau, Himalaya, Andes, Alpen).'
    }
  ];

  // All 15 Dutch tectonic plate names
  const TECTONIC_PLATE_LABELS = [
    { lines: ['Noord-Amerikaanse', 'plaat'], lon: -102, lat: 46, size: 'lg' },
    { lines: ['Juan de', 'Fucaplaat'], lon: -137, lat: 44, size: 'sm', leaderTo: [-126.5, 45.5] },
    { lines: ['Pacifische', 'plaat'], lon: -148, lat: -6, size: 'lg' },
    { lines: ['Pacifische', 'plaat'], lon: 162, lat: 26, size: 'md' },
    { lines: ['Cocos-', 'plaat'], lon: -96, lat: 8, size: 'sm' },
    { lines: ['Caribische', 'plaat'], lon: -74, lat: 16, size: 'sm' },
    { lines: ['Nazca-', 'plaat'], lon: -91, lat: -20, size: 'md' },
    { lines: ['Zuid-Amerikaanse', 'plaat'], lon: -47, lat: -14, size: 'lg' },
    { lines: ['Scotiaplaat'], lon: -48, lat: -57.5, size: 'sm' },
    { lines: ['Euraziatische plaat'], lon: 68, lat: 54, size: 'lg' },
    { lines: ['Afrikaanse', 'plaat'], lon: 15, lat: 10, size: 'lg' },
    { lines: ['Arabische', 'plaat'], lon: 46, lat: 23, size: 'sm' },
    { lines: ['Indische', 'plaat'], lon: 77, lat: 14, size: 'sm' },
    { lines: ['Australische plaat'], lon: 132, lat: -26, size: 'md' },
    { lines: ['Filipijnse', 'plaat'], lon: 133, lat: 18, size: 'sm' },
    { lines: ['Antarctische plaat'], lon: 10, lat: -72, size: 'lg' }
  ];

  const OCEAN_LABELS = [
    { text: 'NOORDELIJKE IJSZEE', lon: 35, lat: 81 },
    { text: 'NOORD-ATLANTISCHE OCEAAN', lon: -40, lat: 33 },
    { text: 'ZUID-ATLANTISCHE OCEAAN', lon: -16, lat: -26 },
    { text: 'GROTE OCEAAN', lon: -145, lat: 12 },
    { text: 'GROTE OCEAAN', lon: 158, lat: 18 },
    { text: 'INDISCHE OCEAAN', lon: 78, lat: -22 },
    { text: 'ZUIDELIJKE OCEAAN', lon: 15, lat: -57 }
  ];

  const REAL_VIEWBOXES = {
    'all': [0, 0, 1000, 500],
    'europa': [442, 46, 178, 122],
    'zuid-amerika': [225, 210, 185, 220],
    'noord-amerika': [25, 28, 375, 218],
    'afrika': [420, 135, 240, 230],
    'azie': [580, 30, 395, 255],
    'oceanie': [770, 238, 225, 162]
  };

  function init() {
    const container = document.getElementById('world-map-container');
    const tabsEl = document.getElementById('continent-tabs');
    const drawerEl = document.getElementById('map-side-drawer');
    const resetBtn = document.getElementById('btn-map-reset');
    const layerButtons = document.querySelectorAll('[data-map-layer]');
    const projectionNoteEl = document.getElementById('map-projection-note');
    const mapModeHintEl = document.getElementById('map-mode-hint');
    const digibordBtn = document.getElementById('digibordBtn');

    const climateLegendPanel = document.getElementById('climate-legend-panel');
    const climateLegendGrid = document.getElementById('climate-legend-grid');
    const climateLegendInfo = document.getElementById('climate-legend-info');
    const climateDetailSwatch = document.getElementById('climate-detail-swatch');
    const climateResetBtn = document.getElementById('btn-climate-reset');

    const reliefLegendPanel = document.getElementById('relief-legend-panel');
    const reliefLegendGrid = document.getElementById('relief-legend-grid');
    const reliefLegendInfo = document.getElementById('relief-legend-info');
    const reliefDetailSwatch = document.getElementById('relief-detail-swatch');
    const reliefResetBtn = document.getElementById('btn-relief-reset');

    const profileToggleBtn = document.getElementById('btn-toggle-profile');
    const profilePanel = document.getElementById('elevation-profile-panel');
    const profilePresetsWrap = document.getElementById('profile-presets');
    const profileChartWrap = document.getElementById('profile-chart-wrap');
    const profileHoverInfo = document.getElementById('profile-hover-info');
    const profileStatsInfo = document.getElementById('profile-stats-info');
    const profileInstruction = document.getElementById('profile-instruction');

    if (!container || !tabsEl || !drawerEl || !window.GEO_WORLD_PATHS) return;

    // Digibord-knop (aansluitend op de Australië-kaart)
    if (digibordBtn) {
      digibordBtn.addEventListener('click', () => {
        const active = document.body.classList.toggle('digibord');
        digibordBtn.setAttribute('aria-pressed', String(active));
      });
    }

    const worldPaths = window.GEO_WORLD_PATHS;
    const worldHydro = window.GEO_WORLD_HYDRO || { lakes: [], rivers: [] };
    const worldPlates = window.GEO_WORLD_PLATES || [];

    let activeContinentId = 'all';
    let currentViewBox = [0, 0, 1000, 500];
    let zoomRaf = null;
    let lockedClimateId = null;
    let lockedReliefId = null;

    const dem = {
      ready: false,
      blocked: false,
      w: 720,
      h: 360,
      pixels: null,
      bandUrlCache: {}
    };

    const climateGrid = {
      ready: false,
      blocked: false,
      w: 720,
      h: 360,
      pixels: null,
      zoneUrlCache: {}
    };

    let isClimateLayerActive = false;

    const profileState = {
      active: false,
      pointA: PROFILE_PRESETS.alpen.a,
      pointB: PROFILE_PRESETS.alpen.b,
      label: PROFILE_PRESETS.alpen.title,
      pendingFirstClick: null
    };

    // Continent-tabs opbouwen
    tabsEl.innerHTML = CONTINENTS.map((c) => `
      <button type="button" class="continent-tab ${c.id === 'all' ? 'is-active' : ''}"
              data-continent="${c.id}" role="tab" aria-selected="${c.id === 'all'}">
        ${c.tabLabel}
      </button>
    `).join('');

    // Graadnet & keerkringen
    const graticuleLines = [];
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = proj(lon, 0);
      const isPrime = lon === 0;
      graticuleLines.push(
        `<line x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="500" stroke="#4D86A8" stroke-width="${isPrime ? '0.75' : '0.45'}" opacity="${isPrime ? '0.42' : '0.28'}" />`
      );
    }

    const latLines = [
      { lat: 66.5, dashed: true, label: '' },
      { lat: 60, dashed: false, label: '60°N' },
      { lat: 30, dashed: false, label: '30°N' },
      { lat: 23.5, dashed: true, label: '' },
      { lat: 0, dashed: false, label: '0°', bold: true },
      { lat: -23.5, dashed: true, label: '' },
      { lat: -30, dashed: false, label: '30°Z' },
      { lat: -60, dashed: false, label: '60°Z' },
      { lat: -66.5, dashed: true, label: '' }
    ];

    const degreeLabels = [];
    latLines.forEach((l) => {
      const [, y] = proj(0, l.lat);
      graticuleLines.push(
        `<line x1="0" y1="${y.toFixed(1)}" x2="1000" y2="${y.toFixed(1)}" stroke="#4D86A8" stroke-width="${l.bold ? '0.85' : '0.45'}" opacity="${l.bold ? '0.52' : '0.3'}" ${l.dashed ? 'stroke-dasharray="3.5 3"' : ''} />`
      );
      if (l.label) {
        degreeLabels.push(`<text class="bosatlas-degree-label" x="6" y="${(y - 2.5).toFixed(1)}">${l.label}</text>`);
        degreeLabels.push(`<text class="bosatlas-degree-label" x="994" y="${(y - 2.5).toFixed(1)}" text-anchor="end">${l.label}</text>`);
      }
    });

    // Natural Earth continent-paden
    const allLandPaths = [];
    const clickableContinentIds = ['noord-amerika', 'zuid-amerika', 'europa', 'afrika', 'azie', 'oceanie'];
    const continentGroupsMarkup = clickableContinentIds.map((cid) => {
      const meta = CONTINENTS.find((c) => c.id === cid);
      const label = meta ? meta.name : cid;
      const paths = worldPaths[cid] || [];
      paths.forEach((d) => allLandPaths.push(d));
      return `
        <g class="map-continent-group" data-continent="${cid}" tabindex="0" role="button" aria-label="Zoom naar ${label}">
          ${paths.map((d) => `<path class="map-continent" data-continent="${cid}" d="${d}" />`).join('')}
        </g>
      `;
    }).join('');

    const antarcticaPaths = worldPaths['antarctica'] || [];
    antarcticaPaths.forEach((d) => allLandPaths.push(d));

    const continentDimOverlays = clickableContinentIds.map((cid) => {
      const paths = worldPaths[cid] || [];
      return `<g class="continent-focus-dim" data-dim-continent="${cid}">${paths.map((d) => `<path d="${d}" />`).join('')}</g>`;
    }).join('');

    // Bergtoppen ▲ (OSM-hoogten)
    const peaksMarkup = OSM_PEAKS.map((p) => {
      const [px, py] = proj(p.lon, p.lat);
      const anchor = p.anchor || 'start';
      return `
        <g class="bosatlas-peak">
          <polygon points="${px.toFixed(1)},${(py - 2.6).toFixed(1)} ${(px - 2.2).toFixed(1)},${(py + 1.5).toFixed(1)} ${(px + 2.2).toFixed(1)},${(py + 1.5).toFixed(1)}" fill="#3A2012" stroke="#FAFAF8" stroke-width="0.45" />
          <text class="bosatlas-peak-label" x="${(px + (p.dx || 4)).toFixed(1)}" y="${(py + (p.dy || 2)).toFixed(1)}" text-anchor="${anchor}">${p.name}</text>
        </g>
      `;
    }).join('');

    // PB2002 tektonische plaatgrenzen + 15 Nederlandse plaatnamen
    const platePathsMarkup = worldPlates.map((d) => `<path d="${d}" />`).join('');
    const plateLabelsMarkup = TECTONIC_PLATE_LABELS.map((p) => {
      const [px, py] = proj(p.lon, p.lat);
      const lineStep = p.size === 'sm' ? 6.8 : (p.size === 'md' ? 8.2 : 9.4);
      const startY = py - ((p.lines.length - 1) * lineStep) / 2;
      let leader = '';
      if (p.leaderTo) {
        const [tx, ty] = proj(p.leaderTo[0], p.leaderTo[1]);
        leader = `<line x1="${(px + 12).toFixed(1)}" y1="${py.toFixed(1)}" x2="${tx.toFixed(1)}" y2="${ty.toFixed(1)}" stroke="#3E322C" stroke-width="0.7" />`;
      }
      const tspans = p.lines.map((txt, idx) =>
        `<tspan x="${px.toFixed(1)}" y="${(startY + idx * lineStep).toFixed(1)}">${txt}</tspan>`
      ).join('');
      return `${leader}<text class="bosatlas-plate-label size-${p.size}" text-anchor="middle">${tspans}</text>`;
    }).join('');

    const oceanLabelsMarkup = OCEAN_LABELS.map((o) => {
      const [ox, oy] = proj(o.lon, o.lat);
      return `<text class="bosatlas-ocean-label" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" text-anchor="middle">${o.text}</text>`;
    }).join('');

    const allLandCombinedMarkup = allLandPaths.map((d) => `<path d="${d}" />`).join('');

    container.innerHTML = `
      <svg class="world-svg" id="world-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Natuurkundige wereldkaart met echt OSM/DEM-hoogteprofiel, plaatgrenzen en klimaatzones">
        <defs>
          <clipPath id="land-clip">
            ${allLandCombinedMarkup}
          </clipPath>
        </defs>

        <!-- Bathymetrische Bosatlas-oceaan uit OSM / Terrarium DEM -->
        <rect x="0" y="0" width="1000" height="500" fill="#B0D7EC" />
        <image href="assets/maps/world-ocean-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />

        <!-- Cartografisch graadnet & keerkringen -->
        <g pointer-events="none">${graticuleLines.join('')}</g>

        <!-- Oceaannamen -->
        <g>${oceanLabelsMarkup}</g>

        <!-- Antarctica basislaag -->
        <g fill="#E6ECF0" stroke="#7A9CB2" stroke-width="0.55">
          ${antarcticaPaths.map((d) => `<path d="${d}" />`).join('')}
        </g>

        <!-- Klikbare Natural Earth continenten (basislaag) -->
        <g id="map-continents-layer">
          ${continentGroupsMarkup}
        </g>

        <!-- Kaartlaag 1: Echt OSM / Terrarium DEM reliëf (geclipt op kustlijnen) -->
        <g class="map-layer-group" data-layer-group="relief" pointer-events="none">
          <g clip-path="url(#land-clip)">
            <image class="relief-raster-full" href="assets/maps/world-relief-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
            <image class="relief-raster-isolated" id="relief-isolated-img" href="" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
          </g>
          <g class="relief-detail-accents">${peaksMarkup}</g>
        </g>

        <!-- Kaartlaag 2: GloH2O – Beck et al. (2023) Köppen-Geiger klimaatzones -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="climate" pointer-events="none">
          <g clip-path="url(#land-clip)">
            <rect class="climate-base-fill" x="0" y="0" width="1000" height="500" fill="#E7E4D7" />
            <image class="climate-raster-full" href="assets/maps/world-climate-beck2023.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
            <image class="climate-raster-isolated" id="climate-isolated-img" href="" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
          </g>
        </g>

        <!-- Hydrografie: rivieren, meren & scherpe kustlijnen -->
        <g pointer-events="none">
          <g fill="none" stroke="#3F5247" stroke-width="0.34" opacity="0.42">
            ${allLandCombinedMarkup}
          </g>
          <g fill="none" stroke="#3A83AE" stroke-width="0.65" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">
            ${worldHydro.rivers.map((d) => `<path d="${d}" />`).join('')}
          </g>
          <g fill="#8BC7E6" stroke="#3A83AE" stroke-width="0.45">
            ${worldHydro.lakes.map((d) => `<path d="${d}" />`).join('')}
          </g>
          <g fill="none" stroke="#2D6282" stroke-width="0.55" opacity="0.72">
            ${allLandCombinedMarkup}
          </g>
        </g>

        <!-- Continent-focus overlay bij inzoomen -->
        <g pointer-events="none">${continentDimOverlays}</g>

        <!-- Kaartlaag 3: Tektonische plaatgrenzen (PB2002 + Nederlandse plaatnamen) -->
        <g class="map-layer-group" data-layer-group="plates" pointer-events="none">
          <g fill="none" stroke="rgba(250, 250, 248, 0.72)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
            ${platePathsMarkup}
          </g>
          <g fill="none" stroke="#4A3C35" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">
            ${platePathsMarkup}
          </g>
          <g>${plateLabelsMarkup}</g>
        </g>

        <!-- Hoogteprofiel doorsnedelijn A -> B op de wereldkaart -->
        <g id="map-profile-overlay" class="is-hidden" pointer-events="none">
          <line id="profile-line-halo" x1="0" y1="0" x2="0" y2="0" stroke="#FAFAF8" stroke-width="3.6" stroke-linecap="round" opacity="0.92" />
          <line id="profile-line-main" x1="0" y1="0" x2="0" y2="0" stroke="#B42318" stroke-width="1.8" stroke-dasharray="4 2.5" stroke-linecap="round" />
          <g id="profile-marker-a">
            <circle cx="0" cy="0" r="5" fill="#0B3D35" stroke="#FAFAF8" stroke-width="1.4" />
            <text x="0" y="2.2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.5" font-weight="600" fill="#FAFAF8">A</text>
          </g>
          <g id="profile-marker-b">
            <circle cx="0" cy="0" r="5" fill="#0B3D35" stroke="#FAFAF8" stroke-width="1.4" />
            <text x="0" y="2.2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.5" font-weight="600" fill="#FAFAF8">B</text>
          </g>
          <circle id="profile-cursor-dot" cx="0" cy="0" r="4.3" fill="#B42318" stroke="#FAFAF8" stroke-width="1.5" opacity="0" />
        </g>

        <!-- Graadaanduiding langs kaartrand -->
        <g pointer-events="none">${degreeLabels.join('')}</g>
      </svg>
    `;

    const svgEl = document.getElementById('world-svg');
    const reliefIsolatedImg = document.getElementById('relief-isolated-img');
    const climateIsolatedImg = document.getElementById('climate-isolated-img');
    const profileOverlay = document.getElementById('map-profile-overlay');
    const profileLineHalo = document.getElementById('profile-line-halo');
    const profileLineMain = document.getElementById('profile-line-main');
    const profileMarkerA = document.getElementById('profile-marker-a');
    const profileMarkerB = document.getElementById('profile-marker-b');
    const profileCursorDot = document.getElementById('profile-cursor-dot');

    // ========================================================================
    // DEM & Beck 2023 Climate pixel-rasters laden (met nette fallback op file://)
    // ========================================================================
    function loadDemGrid() {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = dem.w;
          c.height = dem.h;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, dem.w, dem.h);
          dem.pixels = ctx.getImageData(0, 0, dem.w, dem.h).data;
          dem.ready = true;
          if (profileState.active) renderElevationProfile();
        } catch (_) {
          dem.blocked = true;
          if (profileState.active) renderElevationProfile();
        }
      };
      img.src = 'assets/maps/world-dem-grid.png';
    }
    loadDemGrid();

    function getDemSample(lon, lat) {
      if (!dem.ready || !dem.pixels) return null;
      const gx = Math.max(0, Math.min(dem.w - 1, Math.floor(((lon + 180) / 360) * dem.w)));
      const gy = Math.max(0, Math.min(dem.h - 1, Math.floor(((90 - lat) / 180) * dem.h)));
      const off = (gy * dem.w + gx) * 4;
      const hi = dem.pixels[off];
      const lo = dem.pixels[off + 1];
      const bandIdx = dem.pixels[off + 2];
      const elev = (hi * 256 + lo) - 12000;
      return { elev, bandIdx };
    }

    function getIsolatedBandUrl(bandObj) {
      if (!dem.ready || !dem.pixels) return '';
      if (dem.bandUrlCache[bandObj.id]) return dem.bandUrlCache[bandObj.id];

      const c = document.createElement('canvas');
      c.width = dem.w;
      c.height = dem.h;
      const ctx = c.getContext('2d');
      const out = ctx.createImageData(dem.w, dem.h);
      const dst = out.data;
      const src = dem.pixels;
      const targetIdx = bandObj.bandIdx;
      const [r, g, b] = bandObj.rgb;

      for (let i = 0; i < src.length; i += 4) {
        if (src[i + 2] === targetIdx) {
          dst[i] = r;
          dst[i + 1] = g;
          dst[i + 2] = b;
          dst[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
      const url = c.toDataURL('image/png');
      dem.bandUrlCache[bandObj.id] = url;
      return url;
    }

    function loadClimateGrid() {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = climateGrid.w;
          c.height = climateGrid.h;
          const ctx = c.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(img, 0, 0, climateGrid.w, climateGrid.h);
          climateGrid.pixels = ctx.getImageData(0, 0, climateGrid.w, climateGrid.h).data;
          climateGrid.ready = true;
        } catch (_) {
          climateGrid.blocked = true;
        }
      };
      img.src = 'assets/maps/world-climate-grid.png';
    }
    loadClimateGrid();

    function getClimateSample(lon, lat) {
      if (!climateGrid.ready || !climateGrid.pixels) return null;
      const gx = Math.max(0, Math.min(climateGrid.w - 1, Math.floor(((lon + 180) / 360) * climateGrid.w)));
      const gy = Math.max(0, Math.min(climateGrid.h - 1, Math.floor(((90 - lat) / 180) * climateGrid.h)));
      const off = (gy * climateGrid.w + gx) * 4;
      const zoneIdx = climateGrid.pixels[off];
      const kgClass = climateGrid.pixels[off + 1];
      const isRealLand = climateGrid.pixels[off + 2] > 128;
      return { zoneIdx, kgClass, isRealLand };
    }

    function getIsolatedClimateUrl(zoneObj) {
      if (!climateGrid.ready || !climateGrid.pixels) return '';
      if (climateGrid.zoneUrlCache[zoneObj.id]) return climateGrid.zoneUrlCache[zoneObj.id];

      const c = document.createElement('canvas');
      c.width = climateGrid.w;
      c.height = climateGrid.h;
      const ctx = c.getContext('2d');
      const out = ctx.createImageData(climateGrid.w, climateGrid.h);
      const dst = out.data;
      const src = climateGrid.pixels;
      const targetIdx = zoneObj.zoneIdx;
      const [r, g, b] = zoneObj.rgb;

      for (let i = 0; i < src.length; i += 4) {
        if (src[i] === targetIdx) {
          dst[i] = r;
          dst[i + 1] = g;
          dst[i + 2] = b;
          dst[i + 3] = 255;
        }
      }
      ctx.putImageData(out, 0, 0);
      const url = c.toDataURL('image/png');
      climateGrid.zoneUrlCache[zoneObj.id] = url;
      return url;
    }

    // ========================================================================
    // Live coördinaten-, hoogte- & klimaat-aflezing in de onderbalk
    // ========================================================================
    const reliefFooterText = 'Hoogtedata: © OpenStreetMap-bijdragers / Terrarium DEM · Beweeg over de kaart voor hoogte in meters';
    const climateFooterText = 'Klimaatdata: GloH2O – Beck et al. (2023) (Köppen-Geiger 1991–2020) · Beweeg over land voor klimaatzone';

    function getDefaultFooterText() {
      return isClimateLayerActive ? climateFooterText : reliefFooterText;
    }

    function svgClientToMapXY(clientX, clientY) {
      const rect = svgEl.getBoundingClientRect();
      const vb = currentViewBox;
      const scaleX = vb[2] / rect.width;
      const scaleY = vb[3] / rect.height;
      const scale = Math.max(scaleX, scaleY);
      const renderW = vb[2] / scale;
      const renderH = vb[3] / scale;
      const offX = (rect.width - renderW) / 2;
      const offY = (rect.height - renderH) / 2;
      const mx = vb[0] + (clientX - rect.left - offX) * scale;
      const my = vb[1] + (clientY - rect.top - offY) * scale;
      return [Math.max(0, Math.min(1000, mx)), Math.max(0, Math.min(500, my))];
    }

    svgEl.addEventListener('pointermove', (e) => {
      if (!projectionNoteEl) return;
      const [mx, my] = svgClientToMapXY(e.clientX, e.clientY);
      const [lon, lat] = unproj(mx, my);
      const coordTxt = formatCoordNl(lon, lat);

      if (isClimateLayerActive && climateGrid.ready) {
        const cs = getClimateSample(lon, lat);
        if (cs && cs.isRealLand && cs.zoneIdx > 0) {
          const z = CLIMATE_ZONES.find((item) => item.zoneIdx === cs.zoneIdx);
          const kgCode = BECK_KG_CODES[cs.kgClass] || '';
          if (z) {
            const codeSuffix = kgCode ? ` (${kgCode})` : '';
            projectionNoteEl.textContent = `${coordTxt} · Klimaat: ${z.name}${codeSuffix} · GloH2O – Beck et al. (2023)`;
            return;
          }
        }
        if (dem.ready) {
          const s = getDemSample(lon, lat);
          if (s && s.elev < 0) {
            projectionNoteEl.textContent = `${coordTxt} · Oceaan (zeediepte: ${Math.round(s.elev).toLocaleString('nl-NL')} m) · GloH2O / DEM`;
            return;
          }
        }
        projectionNoteEl.textContent = `${coordTxt} · Oceaan · GloH2O – Beck et al. (2023)`;
        return;
      }

      if (!dem.ready) {
        projectionNoteEl.textContent = `${coordTxt} · Coördinaten op de wereldkaart`;
        return;
      }

      const sample = getDemSample(lon, lat);
      if (!sample) return;
      if (sample.elev >= 0) {
        const band = RELIEF_BANDS[sample.bandIdx] || RELIEF_BANDS[0];
        projectionNoteEl.textContent = `${coordTxt} · Hoogte: +${Math.round(sample.elev).toLocaleString('nl-NL')} m (${band.name}) · OSM / DEM`;
      } else {
        projectionNoteEl.textContent = `${coordTxt} · Zeediepte: ${Math.round(sample.elev).toLocaleString('nl-NL')} m · OSM / DEM`;
      }
    });

    svgEl.addEventListener('pointerleave', () => {
      if (projectionNoteEl) projectionNoteEl.textContent = getDefaultFooterText();
    });

    // ========================================================================
    // Interactief Hoogteprofiel (doorsnede A -> B)
    // ========================================================================
    function updateProfileMapLine() {
      if (!profileOverlay) return;
      profileOverlay.classList.toggle('is-hidden', !profileState.active);
      if (!profileState.active) return;

      const [ax, ay] = proj(profileState.pointA[0], profileState.pointA[1]);
      const [bx, by] = proj(profileState.pointB[0], profileState.pointB[1]);

      [profileLineHalo, profileLineMain].forEach((ln) => {
        ln.setAttribute('x1', ax.toFixed(1));
        ln.setAttribute('y1', ay.toFixed(1));
        ln.setAttribute('x2', bx.toFixed(1));
        ln.setAttribute('y2', by.toFixed(1));
      });
      profileMarkerA.setAttribute('transform', `translate(${ax.toFixed(1)}, ${ay.toFixed(1)})`);
      profileMarkerB.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);
    }

    function renderElevationProfile() {
      if (!profileChartWrap) return;
      updateProfileMapLine();

      if (dem.blocked) {
        profileChartWrap.innerHTML =
          '<div class="mono-note" style="padding:18px;text-align:center;">Het interactieve hoogteprofiel werkt via de website (GitHub Pages) of een lokale webserver. Op een direct geopend lokaal bestand blokkeert de browser het uitlezen van hoogtedata.</div>';
        return;
      }

      if (!dem.ready) {
        profileChartWrap.innerHTML = '<div class="mono-note" style="padding:18px;text-align:center;">Hoogtedata laden…</div>';
        return;
      }

      const [lonA, latA] = profileState.pointA;
      const [lonB, latB] = profileState.pointB;
      const totalKm = Math.max(10, Math.round(haversineKm(lonA, latA, lonB, latB)));
      const samplesCount = 120;
      const samples = [];

      for (let i = 0; i <= samplesCount; i++) {
        const t = i / samplesCount;
        const lon = lonA + (lonB - lonA) * t;
        const lat = latA + (latB - latA) * t;
        const s = getDemSample(lon, lat) || { elev: 0, bandIdx: 0 };
        samples.push({ t, km: t * totalKm, lon, lat, elev: s.elev, bandIdx: s.bandIdx });
      }

      const minElevRaw = Math.min(...samples.map((s) => s.elev));
      const maxElevRaw = Math.max(...samples.map((s) => s.elev));
      const minY = Math.min(-200, Math.floor(minElevRaw / 1000) * 1000 - 400);
      const maxY = Math.max(800, Math.ceil(maxElevRaw / 1000) * 1000 + 400);

      const W = 760;
      const H = 165;
      const pad = { top: 14, right: 18, bottom: 24, left: 54 };
      const plotW = W - pad.left - pad.right;
      const plotH = H - pad.top - pad.bottom;

      const xScale = (t) => pad.left + t * plotW;
      const yScale = (e) => pad.top + plotH - ((e - minY) / (maxY - minY)) * plotH;
      const seaY = yScale(0);

      const topPts = samples.map((s) => `${xScale(s.t).toFixed(1)},${yScale(s.elev).toFixed(1)}`).join(' L');
      const terrainArea = `M${xScale(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${topPts} L${xScale(1).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;

      const yGrid = [];
      const steps = 4;
      for (let i = 0; i <= steps; i++) {
        const val = minY + ((maxY - minY) * i) / steps;
        const yy = yScale(val);
        yGrid.push(`
          <line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${W - pad.right}" y2="${yy.toFixed(1)}" stroke="rgba(11,61,53,0.11)" />
          <text x="${pad.left - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9" fill="#657571">${Math.round(val).toLocaleString('nl-NL')} m</text>
        `);
      }

      const xGrid = [];
      for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const xx = xScale(t);
        const kmVal = Math.round(totalKm * t);
        const lbl = i === 0 ? 'A (0 km)' : (i === 4 ? `B (${kmVal.toLocaleString('nl-NL')} km)` : `${kmVal.toLocaleString('nl-NL')} km`);
        xGrid.push(`
          <text x="${xx.toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : (i === 4 ? 'end' : 'middle')}" font-family="IBM Plex Mono, monospace" font-size="9" fill="#657571">${lbl}</text>
        `);
      }

      const elevToPct = (e) => Math.max(0, Math.min(100, ((maxY - e) / (maxY - minY)) * 100)).toFixed(2);
      const gradientStops = [
        { elev: 5000, color: '#703920' },
        { elev: 2400, color: '#A55C32' },
        { elev: 1100, color: '#D29250' },
        { elev: 450, color: '#DFCC83' },
        { elev: 0, color: '#76B254' },
        { elev: -1, color: '#7B9CB0' },
        { elev: -2500, color: '#537B94' },
        { elev: -6500, color: '#35566E' }
      ].map((st) => `<stop offset="${elevToPct(st.elev)}%" stop-color="${st.color}" />`).join('');

      profileChartWrap.innerHTML = `
        <svg class="profile-svg" id="elevation-profile-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hoogteprofiel ${profileState.label}">
          <defs>
            <linearGradient id="bosatlas-profile-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}">
              ${gradientStops}
            </linearGradient>
          </defs>
          <rect x="${pad.left}" y="${seaY.toFixed(1)}" width="${plotW}" height="${Math.max(0, pad.top + plotH - seaY).toFixed(1)}" fill="#CBE6F5" opacity="0.82" />
          ${yGrid.join('')}
          ${xGrid.join('')}
          <path d="${terrainArea}" fill="url(#bosatlas-profile-fill)" opacity="0.94" />
          <path d="M${topPts}" fill="none" stroke="#142220" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="${pad.left}" y1="${seaY.toFixed(1)}" x2="${W - pad.right}" y2="${seaY.toFixed(1)}" stroke="#2B678C" stroke-width="1.15" stroke-dasharray="4 3" />
          <line id="prof-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#0B3D35" stroke-width="1.1" stroke-dasharray="3 2" opacity="0" />
          <circle id="prof-dot" cx="0" cy="0" r="4" fill="#B42318" stroke="#FAFAF8" stroke-width="1.4" opacity="0" />
          <rect id="prof-hit" x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="transparent" />
        </svg>
      `;

      if (profileStatsInfo) {
        profileStatsInfo.textContent = `${profileState.label} · Afstand ${totalKm.toLocaleString('nl-NL')} km · Hoogste punt ${Math.round(maxElevRaw).toLocaleString('nl-NL')} m · Laagste ${Math.round(minElevRaw).toLocaleString('nl-NL')} m`;
      }

      const profSvg = document.getElementById('elevation-profile-svg');
      const profHit = document.getElementById('prof-hit');
      const profCross = document.getElementById('prof-crosshair');
      const profDot = document.getElementById('prof-dot');

      profHit.addEventListener('pointermove', (e) => {
        const rect = profSvg.getBoundingClientRect();
        const relX = ((e.clientX - rect.left) / rect.width) * W;
        const t = Math.max(0, Math.min(1, (relX - pad.left) / plotW));
        const idx = Math.round(t * samplesCount);
        const pt = samples[idx];
        if (!pt) return;

        const cx = xScale(pt.t);
        const cy = yScale(pt.elev);
        profCross.setAttribute('x1', cx.toFixed(1));
        profCross.setAttribute('x2', cx.toFixed(1));
        profCross.setAttribute('opacity', '1');
        profDot.setAttribute('cx', cx.toFixed(1));
        profDot.setAttribute('cy', cy.toFixed(1));
        profDot.setAttribute('opacity', '1');

        const [mx, my] = proj(pt.lon, pt.lat);
        profileCursorDot.setAttribute('cx', mx.toFixed(1));
        profileCursorDot.setAttribute('cy', my.toFixed(1));
        profileCursorDot.setAttribute('opacity', '1');

        if (profileHoverInfo) {
          const elevLabel = pt.elev >= 0
            ? `+${Math.round(pt.elev).toLocaleString('nl-NL')} m`
            : `${Math.round(pt.elev).toLocaleString('nl-NL')} m (onder zeeniveau)`;
          profileHoverInfo.textContent = `${Math.round(pt.km).toLocaleString('nl-NL')} km · ${formatCoordNl(pt.lon, pt.lat)} · Hoogte: ${elevLabel}`;
        }
      });

      profHit.addEventListener('pointerleave', () => {
        profCross.setAttribute('opacity', '0');
        profDot.setAttribute('opacity', '0');
        profileCursorDot.setAttribute('opacity', '0');
        if (profileHoverInfo) {
          profileHoverInfo.textContent = 'Beweeg over het hoogteprofiel om de hoogte in meters en positie op de kaart te zien.';
        }
      });
    }

    function setProfileActive(active) {
      profileState.active = active;
      profileState.pendingFirstClick = null;
      if (profileToggleBtn) {
        profileToggleBtn.classList.toggle('is-active', active);
        profileToggleBtn.setAttribute('aria-pressed', String(active));
      }
      if (profilePanel) {
        profilePanel.classList.toggle('is-hidden', !active);
      }
      svgEl.classList.toggle('is-profile-picking', active);
      if (mapModeHintEl) {
        mapModeHintEl.classList.toggle('is-picking', active);
        mapModeHintEl.textContent = active
          ? 'Hoogteprofiel actief: klik op 2 punten op de kaart voor een eigen doorsnede'
          : 'Klik op een continent op de kaart om in te zoomen';
      }
      if (active) {
        renderElevationProfile();
      } else {
        updateProfileMapLine();
      }
    }

    function applyProfilePreset(presetKey) {
      const p = PROFILE_PRESETS[presetKey];
      if (!p) return;
      profileState.pointA = p.a;
      profileState.pointB = p.b;
      profileState.label = p.title;
      profileState.pendingFirstClick = null;
      if (profilePresetsWrap) {
        profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.profilePreset === presetKey);
        });
      }
      if (profileInstruction) {
        profileInstruction.textContent = 'Klik op 2 punten op de kaart voor een eigen doorsnede, of kies een voorbeeldtraject.';
      }
      setProfileActive(true);
    }

    function applyCustomProfile(custom) {
      if (!custom) return;
      profileState.pointA = custom.a;
      profileState.pointB = custom.b;
      profileState.label = custom.title;
      profileState.pendingFirstClick = null;
      if (profilePresetsWrap) {
        profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => b.classList.remove('is-active'));
      }
      if (profileInstruction) {
        profileInstruction.textContent = 'Voorbeelddoorsnede geladen. Klik op 2 punten op de kaart voor een eigen traject.';
      }
      setProfileActive(true);
    }

    if (profileToggleBtn && profilePanel) {
      profileToggleBtn.addEventListener('click', () => {
        setProfileActive(!profileState.active);
      });
    }

    if (profilePresetsWrap) {
      profilePresetsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-profile-preset]');
        if (btn) applyProfilePreset(btn.dataset.profilePreset);
      });
    }

    svgEl.addEventListener('click', (e) => {
      if (!profileState.active) return;
      const [mx, my] = svgClientToMapXY(e.clientX, e.clientY);
      const [lon, lat] = unproj(mx, my);

      if (!profileState.pendingFirstClick) {
        profileState.pendingFirstClick = [lon, lat];
        profileState.pointA = [lon, lat];
        profileState.pointB = [lon, lat];
        updateProfileMapLine();
        if (profileInstruction) {
          profileInstruction.textContent = `Punt A geplaatst (${formatCoordNl(lon, lat)}). Klik nu op punt B op de kaart.`;
        }
      } else {
        profileState.pointA = profileState.pendingFirstClick;
        profileState.pointB = [lon, lat];
        profileState.pendingFirstClick = null;
        profileState.label = `Eigen doorsnede (${formatCoordNl(profileState.pointA[0], profileState.pointA[1])} → ${formatCoordNl(lon, lat)})`;
        if (profilePresetsWrap) {
          profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => b.classList.remove('is-active'));
        }
        if (profileInstruction) {
          profileInstruction.textContent = 'Eigen doorsnede getekend. Klik opnieuw op 2 punten voor een nieuw traject.';
        }
        renderElevationProfile();
      }
    });

    // ========================================================================
    // Interactieve Klimaatlegenda (pixel-nauwkeurige isolatie)
    // ========================================================================
    const defaultClimatePrompt = 'Klik op een klimaatzone om alleen die zone op de wereldkaart uit te lichten.';

    function setClimateFocus(zoneId) {
      if (!zoneId) {
        svgEl.classList.remove('has-climate-focus');
        if (climateLegendInfo) climateLegendInfo.textContent = defaultClimatePrompt;
        if (climateDetailSwatch) climateDetailSwatch.style.background = '#0B3D35';
        if (climateResetBtn) climateResetBtn.classList.add('is-hidden');
        return;
      }

      const zone = CLIMATE_ZONES.find((z) => z.id === zoneId);
      if (zone && climateIsolatedImg && climateGrid.ready) {
        const dataUrl = getIsolatedClimateUrl(zone);
        if (dataUrl) {
          climateIsolatedImg.setAttribute('href', dataUrl);
          svgEl.classList.add('has-climate-focus');
        }
      }
      if (climateLegendInfo && zone) {
        climateLegendInfo.textContent = `${zone.name} (${zone.code}): ${zone.info}`;
      }
      if (climateDetailSwatch && zone) {
        climateDetailSwatch.style.background = zone.color;
      }
      if (climateResetBtn) {
        climateResetBtn.classList.toggle('is-hidden', !lockedClimateId);
      }
    }

    if (climateResetBtn) {
      climateResetBtn.addEventListener('click', () => {
        lockedClimateId = null;
        if (climateLegendGrid) {
          climateLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
        }
        setClimateFocus(null);
      });
    }

    if (climateLegendGrid) {
      const legendOrder = [
        'poolklimaat', 'toendra', 'land', 'zeeklimaat', 'mediterraans',
        'steppe', 'woestijn', 'savanne', 'tropisch-regenwoud', 'hooggebergte'
      ];
      const orderedZones = legendOrder
        .map((id) => CLIMATE_ZONES.find((z) => z.id === id))
        .filter(Boolean);

      climateLegendGrid.innerHTML = orderedZones.map((z) => `
        <button type="button" class="legend-item-btn" data-legend-climate="${z.id}">
          <span class="legend-swatch-box" style="background:${z.color};"></span>
          <span class="legend-item-text">
            <span class="legend-item-name">${z.name}</span>
            <span class="legend-item-code">${z.code.split(' · ')[0]}</span>
          </span>
        </button>
      `).join('');

      climateLegendGrid.querySelectorAll('[data-legend-climate]').forEach((btn) => {
        const zId = btn.dataset.legendClimate;
        btn.addEventListener('pointerenter', () => {
          if (!lockedClimateId) setClimateFocus(zId);
        });
        btn.addEventListener('pointerleave', () => {
          if (!lockedClimateId) setClimateFocus(null);
        });
        btn.addEventListener('click', () => {
          lockedClimateId = lockedClimateId === zId ? null : zId;
          climateLegendGrid.querySelectorAll('[data-legend-climate]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.legendClimate === lockedClimateId);
          });
          setClimateFocus(lockedClimateId);
        });
      });
    }

    // ========================================================================
    // Interactieve Reliëflegenda (pixel-nauwkeurige DEM-isolatie)
    // ========================================================================
    const defaultReliefPrompt = 'Klik op een hoogteklasse om alleen die gebergten of laagvlakten op de wereldkaart uit te lichten.';

    function setReliefFocus(zoneId) {
      if (!zoneId) {
        svgEl.classList.remove('has-relief-focus');
        if (reliefLegendInfo) reliefLegendInfo.textContent = defaultReliefPrompt;
        if (reliefDetailSwatch) reliefDetailSwatch.style.background = '#D29250';
        if (reliefResetBtn) reliefResetBtn.classList.add('is-hidden');
        return;
      }

      const bandObj = RELIEF_BANDS.find((z) => z.id === zoneId);
      if (bandObj && reliefIsolatedImg && dem.ready) {
        const dataUrl = getIsolatedBandUrl(bandObj);
        if (dataUrl) {
          reliefIsolatedImg.setAttribute('href', dataUrl);
          svgEl.classList.add('has-relief-focus');
        }
      }
      if (reliefLegendInfo && bandObj) {
        reliefLegendInfo.textContent = `${bandObj.name} (${bandObj.code}): ${bandObj.info}`;
      }
      if (reliefDetailSwatch && bandObj) {
        reliefDetailSwatch.style.background = bandObj.color;
      }
      if (reliefResetBtn) {
        reliefResetBtn.classList.toggle('is-hidden', !lockedReliefId);
      }
    }

    if (reliefResetBtn) {
      reliefResetBtn.addEventListener('click', () => {
        lockedReliefId = null;
        if (reliefLegendGrid) {
          reliefLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
        }
        setReliefFocus(null);
      });
    }

    if (reliefLegendGrid) {
      reliefLegendGrid.innerHTML = RELIEF_BANDS.map((z) => `
        <button type="button" class="legend-item-btn" data-legend-relief="${z.id}">
          <span class="legend-swatch-box" style="background:${z.color};"></span>
          <span class="legend-item-text">
            <span class="legend-item-name">${z.name}</span>
            <span class="legend-item-code">${z.code}</span>
          </span>
        </button>
      `).join('');

      reliefLegendGrid.querySelectorAll('[data-legend-relief]').forEach((btn) => {
        const zId = btn.dataset.legendRelief;
        btn.addEventListener('pointerenter', () => {
          if (!lockedReliefId) setReliefFocus(zId);
        });
        btn.addEventListener('pointerleave', () => {
          if (!lockedReliefId) setReliefFocus(null);
        });
        btn.addEventListener('click', () => {
          lockedReliefId = lockedReliefId === zId ? null : zId;
          reliefLegendGrid.querySelectorAll('[data-legend-relief]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.legendRelief === lockedReliefId);
          });
          setReliefFocus(lockedReliefId);
        });
      });
    }

    // ========================================================================
    // Kaartlagen schakelen (Reliëf & Klimaatzones exclusief; Plaatgrenzen combineert)
    // ========================================================================
    function setLayerActive(layerName, active) {
      const btn = document.querySelector(`[data-map-layer="${layerName}"]`);
      if (btn) {
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      }
      const group = svgEl.querySelector(`[data-layer-group="${layerName}"]`);
      if (group) group.classList.toggle('is-layer-hidden', !active);

      if (layerName === 'climate' && climateLegendPanel) {
        isClimateLayerActive = active;
        climateLegendPanel.classList.toggle('is-hidden', !active);
        if (projectionNoteEl) projectionNoteEl.textContent = getDefaultFooterText();
        if (!active) {
          lockedClimateId = null;
          setClimateFocus(null);
          if (climateLegendGrid) {
            climateLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
          }
        }
      }

      if (layerName === 'plates') {
        svgEl.classList.toggle('has-plates-active', active);
      }

      if (layerName === 'relief' && reliefLegendPanel) {
        reliefLegendPanel.classList.toggle('is-hidden', !active);
        if (!active) {
          lockedReliefId = null;
          setReliefFocus(null);
          if (reliefLegendGrid) {
            reliefLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
          }
        }
      }
    }

    function activateExclusiveBaseLayer(layerName) {
      if (layerName === 'climate') {
        setLayerActive('relief', false);
        setLayerActive('climate', true);
      } else if (layerName === 'relief') {
        setLayerActive('climate', false);
        setLayerActive('relief', true);
      } else if (layerName === 'plates') {
        setLayerActive('plates', true);
      }
    }

    layerButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const layerName = btn.dataset.mapLayer;
        const nextActive = !btn.classList.contains('is-active');
        if (nextActive && layerName === 'climate') {
          setLayerActive('relief', false);
        } else if (nextActive && layerName === 'relief') {
          setLayerActive('climate', false);
        }
        setLayerActive(layerName, nextActive);
      });
    });

    // ========================================================================
    // Vloeiende SVG ViewBox-zoom & Continent-info zijpaneel
    // ========================================================================
    function animateViewBox(targetBox, duration = 620) {
      if (zoomRaf) cancelAnimationFrame(zoomRaf);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        currentViewBox = [...targetBox];
        svgEl.setAttribute('viewBox', currentViewBox.join(' '));
        return;
      }

      const startBox = [...currentViewBox];
      const startTime = performance.now();

      function tick(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const k = easeOutCubic(p);
        currentViewBox = startBox.map((s, i) => s + (targetBox[i] - s) * k);
        svgEl.setAttribute('viewBox', currentViewBox.map((n) => n.toFixed(1)).join(' '));
        if (p < 1) {
          zoomRaf = requestAnimationFrame(tick);
        } else {
          zoomRaf = null;
        }
      }
      zoomRaf = requestAnimationFrame(tick);
    }

    function renderContinentDrawer(continent) {
      const statsMarkup = continent.stats.map((st) => `
        <div class="stat-tile">
          <span class="stat-label">${st.label}</span>
          <span class="stat-value">${st.value}</span>
        </div>
      `).join('');

      const quickContinentsMarkup = continent.id === 'all'
        ? `
          <div>
            <h3 class="quick-continents-title">Zoom naar een continent</h3>
            <div class="quick-continents-grid">
              ${CONTINENTS.filter((c) => c.id !== 'all').map((c) => `
                <button type="button" class="quick-continent-btn" data-jump-continent="${c.id}">
                  <span>${c.name}</span>
                  <span class="quick-continent-arrow" aria-hidden="true">&rarr;</span>
                </button>
              `).join('')}
            </div>
          </div>
        `
        : '';

      const resetActionMarkup = continent.id !== 'all'
        ? `<button type="button" class="drawer-btn-secondary" id="drawerResetWorldBtn">&larr; Terug naar hele wereld</button>`
        : '';

      drawerEl.innerHTML = `
        <div class="drawer-header">
          <span class="drawer-kicker">${continent.kicker}</span>
          <h2 class="drawer-title">${continent.name}</h2>
          <p class="drawer-subtitle">${continent.subtitle}</p>
          <p class="drawer-desc">${continent.description}</p>
        </div>

        <div class="stats-grid">
          ${statsMarkup}
        </div>

        <div class="theme-facts">
          <div class="theme-fact-card">
            <div class="theme-fact-head">
              <span class="theme-fact-title">Reliëf &amp; landschap</span>
              <button type="button" class="theme-layer-btn" data-focus-layer="relief">Toon laag</button>
            </div>
            <p class="theme-fact-body">${continent.reliefInfo}</p>
          </div>

          <div class="theme-fact-card">
            <div class="theme-fact-head">
              <span class="theme-fact-title">Platentektoniek</span>
              <button type="button" class="theme-layer-btn" data-focus-layer="plates">Toon laag</button>
            </div>
            <p class="theme-fact-body">${continent.platesInfo}</p>
          </div>

          <div class="theme-fact-card">
            <div class="theme-fact-head">
              <span class="theme-fact-title">Klimaatzones</span>
              <button type="button" class="theme-layer-btn" data-focus-layer="climate">Toon laag</button>
            </div>
            <p class="theme-fact-body">${continent.climateInfo}</p>
          </div>
        </div>

        ${quickContinentsMarkup}

        <div class="drawer-actions">
          <button type="button" class="drawer-btn-primary" id="drawerProfileBtn">
            ${continent.profileBtnLabel}
          </button>
          ${resetActionMarkup}
        </div>
      `;

      drawerEl.querySelectorAll('[data-focus-layer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activateExclusiveBaseLayer(btn.dataset.focusLayer);
        });
      });

      drawerEl.querySelectorAll('[data-jump-continent]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectContinent(btn.dataset.jumpContinent);
        });
      });

      const drawerProfileBtn = document.getElementById('drawerProfileBtn');
      if (drawerProfileBtn) {
        drawerProfileBtn.addEventListener('click', () => {
          if (continent.profilePreset) {
            applyProfilePreset(continent.profilePreset);
          } else if (continent.customProfile) {
            applyCustomProfile(continent.customProfile);
          }
          if (profilePanel) {
            profilePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        });
      }

      const drawerResetBtn = document.getElementById('drawerResetWorldBtn');
      if (drawerResetBtn) {
        drawerResetBtn.addEventListener('click', () => selectContinent('all'));
      }
    }

    function selectContinent(continentId) {
      activeContinentId = continentId;
      const continent = CONTINENTS.find((c) => c.id === continentId) || CONTINENTS[0];
      const targetBox = REAL_VIEWBOXES[continentId] || [0, 0, 1000, 500];

      animateViewBox(targetBox);
      svgEl.classList.toggle('is-zoomed', continentId !== 'all');

      tabsEl.querySelectorAll('.continent-tab').forEach((btn) => {
        const active = btn.dataset.continent === continentId;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      svgEl.querySelectorAll('.map-continent').forEach((path) => {
        const id = path.dataset.continent;
        path.classList.toggle('is-selected', continentId !== 'all' && id === continentId);
        path.classList.toggle('is-dimmed', continentId !== 'all' && id !== continentId);
      });

      svgEl.querySelectorAll('.continent-focus-dim').forEach((g) => {
        const id = g.dataset.dimContinent;
        g.classList.toggle('is-dimmed', continentId !== 'all' && id !== continentId);
      });

      renderContinentDrawer(continent);
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-continent]');
      if (btn) selectContinent(btn.dataset.continent);
    });

    svgEl.querySelectorAll('.map-continent-group').forEach((g) => {
      const activate = () => {
        if (profileState.active) return;
        const targetId = g.dataset.continent;
        selectContinent(targetId === activeContinentId ? 'all' : targetId);
      };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate();
        }
      });
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => selectContinent('all'));
    }

    // Beginstand: Reliëf + Plaatgrenzen actief, wereldoverzicht
    setLayerActive('relief', true);
    setLayerActive('plates', true);
    setLayerActive('climate', false);
    selectContinent('all');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
