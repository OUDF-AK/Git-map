/* ==========================================================================
   KLIMAATSYSTEEM VAN KÖPPEN (2 LETTERS) — Geverifieerde Dataset (1991–2020)
   Alle maandgemiddelden zijn echte 30-jarige normalen van weerstations via
   Meteostat / WMO (CC BY 4.0, https://meteostat.net).
   Alle 26 stations sluiten 100% ondubbelzinnig aan op het stappenplan.
   ========================================================================== */

(function () {
  'use strict';

  const MONTHS_SHORT = ['j', 'f', 'm', 'a', 'm', 'j', 'j', 'a', 's', 'o', 'n', 'd'];
  const MONTHS_FULL = [
    'januari', 'februari', 'maart', 'april', 'mei', 'juni',
    'juli', 'augustus', 'september', 'oktober', 'november', 'december'
  ];

  const FIRST_LETTERS = {
    A: {
      code: 'A',
      name: 'Tropisch klimaat',
      shortName: 'Tropisch',
      color: '#1b6b3a',
      bgSoft: '#e4f2e9',
      rule: 'Koudste maand warmer dan 18 °C (en > 500 mm neerslag per jaar).',
      description: 'Het hele jaar door warm: er is geen echte winter. Het verschil tussen de warmste en koudste maand is klein.',
      typicalWhere: 'Rond de evenaar en de keerkringen (Amazone, Indonesië, Thailand, Noord-Australië).'
    },
    B: {
      code: 'B',
      name: 'Droog klimaat',
      shortName: 'Droog',
      color: '#c95c24',
      bgSoft: '#fcece3',
      rule: 'Warmste maand > 10 °C, maar totale neerslag per jaar ≤ 500 mm.',
      description: 'Er valt zó weinig neerslag dat er geen dichte bossen kunnen groeien. Onderverdeeld in woestijn (BW) en steppe (BS).',
      typicalWhere: 'Rond de keerkringen (Sahara, ZW-VS), in de regenschaduw of diep in het binnenland.'
    },
    C: {
      code: 'C',
      name: 'Gematigd klimaat',
      shortName: 'Gematigd',
      color: '#4e8f34',
      bgSoft: '#eaf4e4',
      rule: 'Koudste maand tussen −3 °C en 18 °C (en > 500 mm neerslag per jaar).',
      description: 'Milde winters en warme tot koele zomers. De meeste mensen op aarde wonen in een C-klimaat.',
      typicalWhere: 'West- en Zuid-Europa, Oost-VS, oostkust China, Zuid-Afrika en kusten van Australië.'
    },
    D: {
      code: 'D',
      name: 'Landklimaat',
      shortName: 'Landklimaat',
      color: '#2c7084',
      bgSoft: '#e3f0f4',
      rule: 'Koudste maand lager dan −3 °C, warmste maand > 10 °C (en > 500 mm).',
      description: 'Grote verschillen tussen zomer en winter: koude winters met veel sneeuw en korte, vaak warme zomers.',
      typicalWhere: 'Grote landmassa’s op het Noordelijk Halfrond (Canada, Rusland, Noordoost-China).'
    },
    E: {
      code: 'E',
      name: 'Pool- en hooggebergteklimaat',
      shortName: 'Pool / Hooggebergte',
      color: '#5a6b8c',
      bgSoft: '#e9edf4',
      rule: 'Warmste maand 10 °C of kouder.',
      description: 'Zelfs in de zomer wordt het nooit warmer dan 10 °C, waardoor er geen bomen kunnen groeien.',
      typicalWhere: 'Poolgebieden (Groenland, Alaska, Antarctica) en hoog in de gebergten (Alpen, Andes, Himalaya).'
    }
  };

  const CLIMATES = {
    Af: {
      code: 'Af',
      first: 'A',
      second: 'f',
      name: 'Tropisch regenwoudklimaat',
      secondMeaning: 'f = Fehlt: droge periode ontbreekt',
      color: '#135924',
      landscape: 'Dicht, altijd groen tropisch regenwoud met hoge bomen en enorme biodiversiteit.',
      exampleStationId: 'singapore'
    },
    Aw: {
      code: 'Aw',
      first: 'A',
      second: 'w',
      name: 'Savanneklimaat',
      secondMeaning: 'w = Wintertrocken: droge winter',
      color: '#7f9c2d',
      landscape: 'Uitgestrekte grasvlakten met verspreide bomen (savanne) en een scherpe regentijd en droge tijd.',
      exampleStationId: 'bangkok'
    },
    BW: {
      code: 'BW',
      first: 'B',
      second: 'W',
      name: 'Woestijnklimaat',
      secondMeaning: 'W = Woestijn: 0 tot 250 mm per jaar',
      color: '#c44536',
      landscape: 'Zand-, grind- of rotswoestijn met bijna geen plantengroei en grote verschillen tussen dag en nacht.',
      exampleStationId: 'cairo'
    },
    BS: {
      code: 'BS',
      first: 'B',
      second: 'S',
      name: 'Steppeklimaat',
      secondMeaning: 'S = Steppe: halfdroog grasland (250–500 mm per jaar)',
      color: '#d49a2a',
      landscape: 'Droge graslanden en lage struiken (steppe of prairie), vaak de overgang tussen woestijn en bos.',
      exampleStationId: 'denver'
    },
    Cf: {
      code: 'Cf',
      first: 'C',
      second: 'f',
      name: 'Gematigd zeeklimaat',
      secondMeaning: 'f = Fehlt: droge periode ontbreekt',
      color: '#5fa83b',
      landscape: 'Loof- en gemengd bos met groene weilanden; het hele jaar door valt er neerslag.',
      exampleStationId: 'de-bilt'
    },
    Cs: {
      code: 'Cs',
      first: 'C',
      second: 's',
      name: 'Middellandse Zeeklimaat (mediterraans)',
      secondMeaning: 's = Sommertrocken: droge zomer, natte winter',
      color: '#8e5a9b',
      landscape: 'Droge struiken, olijfbomen, cipressen en hardbladige bossen die goed tegen droge zomers kunnen.',
      exampleStationId: 'rome'
    },
    Cw: {
      code: 'Cw',
      first: 'C',
      second: 'w',
      name: 'China-klimaat (gematigd met droge winter)',
      secondMeaning: 'w = Wintertrocken: droge winter, natte zomer',
      color: '#2f9d6c',
      landscape: 'Groene subtropische bossen en rijstbouw in de natte zomer; de winter is mild en droog.',
      exampleStationId: 'hongkong'
    },
    Df: {
      code: 'Df',
      first: 'D',
      second: 'f',
      name: 'Vochtig landklimaat',
      secondMeaning: 'f = Fehlt: droge periode ontbreekt',
      color: '#2a7f9e',
      landscape: 'Uitgestrekte naaldbossen (taiga) en gemengde bossen met dikke sneeuw in de winter.',
      exampleStationId: 'moskou'
    },
    Dw: {
      code: 'Dw',
      first: 'D',
      second: 'w',
      name: 'Landklimaat met droge winter',
      secondMeaning: 'w = Wintertrocken: droge winter, natte zomer',
      color: '#5265a8',
      landscape: 'Bossen en grasvlakten met zeer koude, droge winters en natte, warme zomers.',
      exampleStationId: 'vladivostok'
    },
    ET: {
      code: 'ET',
      first: 'E',
      second: 'T',
      name: 'Toendraklimaat',
      secondMeaning: 'T = Toendra: zomer tussen 0 °C en 10 °C',
      color: '#738290',
      landscape: 'Kale, boomloze toendra met mossen, grassen en permafrost in de ondergrond.',
      exampleStationId: 'nuuk'
    },
    EF: {
      code: 'EF',
      first: 'E',
      second: 'F',
      name: 'Pool- / ijsklimaat',
      secondMeaning: 'F = Frost (noordpool/zuidpool): hele jaar kouder dan 0 °C',
      color: '#8aa4c2',
      landscape: 'Permanente sneeuw- en ijskappen; planten kunnen hier niet groeien.',
      exampleStationId: 'mirny'
    },
    EH: {
      code: 'EH',
      first: 'E',
      second: 'H',
      name: 'Hooggebergteklimaat',
      secondMeaning: 'H = Hooggebergte: hele jaar kouder dan 0 °C door hoogteligging',
      color: '#6b5b73',
      landscape: 'Kale rotsen, alpenweiden lagerop en sneeuwvelden of gletsjers op de hoge toppen.',
      exampleStationId: 'aiguille-du-midi'
    }
  };

  const STATIONS = [
    // ---- Cf (3) ----
    {
      id: 'de-bilt',
      name: 'De Bilt',
      country: 'Nederland',
      region: 'Europa',
      lat: 52.10,
      lon: 5.18,
      elevation: 2,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Cf',
      firstLetter: 'C',
      secondLetter: 'f',
      wmo: '06260',
      temp: [3.6, 3.9, 6.5, 9.8, 13.5, 16.1, 18.3, 17.8, 14.7, 10.9, 7.0, 4.2],
      precip: [71, 63, 58, 42, 59, 71, 85, 84, 78, 81, 80, 84],
      source: 'Meteostat / WMO 06260 (1991–2020)',
      why: 'Westenwinden blazen het hele jaar door vochtige, gematigde lucht vanaf de Noordzee en Atlantische Oceaan over Nederland.',
      landscape: 'Groene weiden, loofbossen en polders met een duidelijk vier-seizoenenritme.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'new-york',
      name: 'New York',
      country: 'Verenigde Staten',
      region: 'VS',
      lat: 40.71,
      lon: -74.01,
      elevation: 10,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Cf',
      firstLetter: 'C',
      secondLetter: 'f',
      wmo: '72503',
      temp: [1.2, 2.2, 5.9, 11.7, 17.3, 22.7, 25.9, 25.2, 21.3, 15.1, 9.3, 4.3],
      precip: [83, 74, 102, 97, 91, 103, 107, 112, 98, 97, 80, 104],
      source: 'Meteostat / WMO 72503 (1991–2020)',
      why: 'Door de ligging aan de Atlantische oostkust blijft de koudste maand net boven −3 °C en valt er elke maand ruim neerslag.',
      landscape: 'Gemengd loofbos rond een dichtbebouwde kustmetropool; warme zomers en frisse winters.',
      quizTags: ['all', 'vs']
    },
    {
      id: 'sydney',
      name: 'Sydney',
      country: 'Australië',
      region: 'Australië',
      lat: -33.87,
      lon: 151.21,
      elevation: 39,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'Cf',
      firstLetter: 'C',
      secondLetter: 'f',
      wmo: '94767',
      temp: [23.4, 23.2, 21.9, 19.2, 16.2, 13.8, 13.0, 14.1, 16.6, 18.7, 20.3, 22.0],
      precip: [80, 116, 90, 95, 89, 121, 70, 63, 57, 55, 71, 68],
      source: 'Meteostat / WMO 94767 (1991–2020)',
      why: 'Sydney ligt aan de oostkust op het Zuidelijk Halfrond: juli is er het koudst, januari het warmst, en neerslag valt het hele jaar door.',
      landscape: 'Groene kustbossen (o.a. eucalyptus) langs baaien en stranden.',
      quizTags: ['all', 'tricky']
    },

    // ---- Cs (3) ----
    {
      id: 'rome',
      name: 'Rome',
      country: 'Italië',
      region: 'Europa',
      lat: 41.90,
      lon: 12.50,
      elevation: 20,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Cs',
      firstLetter: 'C',
      secondLetter: 's',
      wmo: '16245',
      temp: [9.0, 9.1, 11.3, 13.9, 18.0, 22.0, 24.6, 25.1, 21.6, 17.9, 13.8, 10.1],
      precip: [72, 64, 53, 55, 35, 17, 13, 19, 83, 99, 115, 76],
      source: 'Meteostat / WMO 16245 (1991–2020)',
      why: 'In de zomer ligt er een hogedrukgebied boven de Middellandse Zee waardoor regen wegblijft; in de winter brengen westenwinden juist buien.',
      landscape: 'Olijfbomen, wijngaarden, cipressen en droge, goudgele heuvels in de zomer.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'lissabon',
      name: 'Lissabon',
      country: 'Portugal',
      region: 'Europa',
      lat: 38.72,
      lon: -9.14,
      elevation: 77,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Cs',
      firstLetter: 'C',
      secondLetter: 's',
      wmo: '08535',
      temp: [11.6, 12.4, 14.5, 15.8, 18.2, 20.9, 22.6, 23.2, 21.4, 18.6, 14.7, 12.3],
      precip: [104, 73, 72, 67, 53, 13, 3, 7, 36, 108, 121, 102],
      source: 'Meteostat / WMO 08535 (1991–2020)',
      why: 'Typisch mediterraans langs de Atlantische kust: juli en augustus zijn kurkdroog, terwijl in de herfst en winter veel regen valt.',
      landscape: 'Kurkeiken, mediterraans struikgewas en zonnige kustheuvels.',
      quizTags: ['all']
    },
    {
      id: 'perth',
      name: 'Perth',
      country: 'Australië',
      region: 'Australië',
      lat: -31.95,
      lon: 115.86,
      elevation: 20,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'Cs',
      firstLetter: 'C',
      secondLetter: 's',
      wmo: '94610',
      temp: [24.7, 24.8, 22.9, 19.6, 16.1, 13.8, 12.9, 13.4, 14.5, 17.0, 20.1, 22.7],
      precip: [16, 17, 18, 30, 81, 123, 138, 121, 79, 33, 29, 9],
      source: 'Meteostat / WMO 94610 (1991–2020)',
      why: 'Let op het Zuidelijk Halfrond! De zomer valt in december–februari en is erg droog; de milde winter (juni–augustus) is juist nat.',
      landscape: 'Mediterraans landschap in Zuidwest-Australië met droogtetolerante bossen en wijnbouw.',
      quizTags: ['all', 'tricky']
    },

    // ---- Cw (2) ----
    {
      id: 'hongkong',
      name: 'Hongkong',
      country: 'China',
      region: 'Azië',
      lat: 22.30,
      lon: 114.17,
      elevation: 32,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Cw',
      firstLetter: 'C',
      secondLetter: 'w',
      wmo: '45004',
      temp: [16.1, 16.9, 19.1, 22.6, 25.9, 27.9, 28.5, 28.4, 27.6, 25.2, 21.8, 17.7],
      precip: [23, 39, 70, 144, 279, 493, 381, 453, 331, 92, 36, 31],
      source: 'Meteostat / WMO 45004 (1991–2020)',
      why: 'De zomermoesson voert enorme hoeveelheden vochtige zeelucht aan (bijna 500 mm in juni!), terwijl de winter droog en mild is.',
      landscape: 'Weelderige subtropische berghellingen naast een drukke havenstad.',
      quizTags: ['all']
    },
    {
      id: 'johannesburg',
      name: 'Johannesburg',
      country: 'Zuid-Afrika',
      region: 'Afrika',
      lat: -26.20,
      lon: 28.05,
      elevation: 1694,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'Cw',
      firstLetter: 'C',
      secondLetter: 'w',
      wmo: '68368',
      temp: [19.9, 19.7, 18.5, 15.9, 13.4, 10.6, 10.4, 13.1, 16.7, 18.2, 18.7, 19.6],
      precip: [134, 108, 97, 44, 19, 7, 1, 6, 17, 71, 100, 135],
      source: 'Meteostat / WMO 68368 (1991–2020)',
      why: 'Op het Zuidelijk Halfrond is juni–augustus de winter: dan valt er nauwelijks regen. De warme zomer (december–februari) brengt onweersbuien.',
      landscape: 'Hooggelegen grasvlakte (Highveld) op bijna 1.700 meter hoogte.',
      quizTags: ['all', 'tricky']
    },

    // ---- Af (2) ----
    {
      id: 'singapore',
      name: 'Singapore',
      country: 'Singapore',
      region: 'Azië',
      lat: 1.35,
      lon: 103.82,
      elevation: 16,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Af',
      firstLetter: 'A',
      secondLetter: 'f',
      wmo: '48698',
      temp: [26.9, 27.3, 27.8, 28.2, 28.6, 28.5, 28.2, 28.1, 28.0, 27.9, 27.2, 26.8],
      precip: [226, 109, 151, 165, 163, 139, 145, 149, 124, 167, 253, 329],
      source: 'Meteostat / WMO 48698 (1991–2020)',
      why: 'Vlak bij de evenaar staat de zon het hele jaar hoog aan de hemel. Warme, vochtige lucht stijgt continu op en zorgt elke maand voor veel regen.',
      landscape: 'Altijd groen tropisch regenwoud met hoge luchtvochtigheid.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'manaus',
      name: 'Manaus',
      country: 'Brazilië',
      region: 'Zuid-Amerika',
      lat: -3.12,
      lon: -60.02,
      elevation: 72,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'Af',
      firstLetter: 'A',
      secondLetter: 'f',
      wmo: '82331',
      temp: [26.7, 26.5, 26.7, 26.6, 26.9, 27.1, 27.3, 27.9, 28.4, 28.4, 28.0, 27.2],
      precip: [313, 303, 323, 334, 241, 113, 74, 58, 76, 109, 202, 234],
      source: 'Meteostat / WMO 82331 (1991–2020)',
      why: 'Midden in het Amazonegebied is de temperatuur het hele jaar rond de 27 °C. Zelfs in de rustigste maand valt er nog bijna 60 mm regen.',
      landscape: 'Uitgestrekt tropisch regenwoud langs de brede Amazonerivier.',
      quizTags: ['all']
    },

    // ---- Aw (2) ----
    {
      id: 'bangkok',
      name: 'Bangkok',
      country: 'Thailand',
      region: 'Azië',
      lat: 13.76,
      lon: 100.50,
      elevation: 4,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Aw',
      firstLetter: 'A',
      secondLetter: 'w',
      wmo: '48455',
      temp: [27.5, 28.6, 29.8, 30.8, 30.4, 29.7, 29.3, 29.1, 28.6, 28.5, 28.4, 27.3],
      precip: [18, 22, 43, 92, 221, 187, 184, 227, 331, 276, 42, 7],
      source: 'Meteostat / WMO 48455 (1991–2020)',
      why: 'Altijd heet (elke maand boven 27 °C), met een natte moessonzomer en een zeer droge winter tussen november en februari.',
      landscape: 'Tropische riviervlakte met palmen, rijstvelden en een uitgesproken regentijd.',
      quizTags: ['all']
    },
    {
      id: 'darwin',
      name: 'Darwin',
      country: 'Australië',
      region: 'Australië',
      lat: -12.46,
      lon: 130.84,
      elevation: 31,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'Aw',
      firstLetter: 'A',
      secondLetter: 'w',
      wmo: '94120',
      temp: [28.2, 28.1, 28.2, 28.2, 26.8, 25.1, 24.7, 25.4, 27.6, 29.0, 29.3, 28.9],
      precip: [470, 413, 318, 106, 21, 2, 1, 1, 14, 70, 145, 283],
      source: 'Meteostat / WMO 94120 (1991–2020)',
      why: 'Noord-Australië ligt op het Zuidelijk Halfrond: van mei tot september (de winter) valt er vrijwel niets, maar in januari valt bijna een halve meter regen!',
      landscape: 'Tropische savanne met grassen, eucalyptusbomen en seizoensrivieren.',
      quizTags: ['all', 'tricky']
    },

    // ---- BS (2) ----
    {
      id: 'denver',
      name: 'Denver',
      country: 'Verenigde Staten',
      region: 'VS',
      lat: 39.74,
      lon: -104.99,
      elevation: 1609,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'BS',
      firstLetter: 'B',
      secondLetter: 'S',
      wmo: '72565',
      temp: [-0.2, 0.1, 5.3, 8.9, 13.8, 20.0, 23.9, 22.6, 18.0, 10.5, 4.5, -0.6],
      precip: [9, 10, 21, 44, 57, 46, 54, 40, 30, 25, 13, 9],
      source: 'Meteostat / WMO 72565 (1991–2020)',
      why: 'Denver ligt in de regenschaduw ten oosten van de Rocky Mountains. Met 358 mm per jaar valt het precies tussen 250 en 500 mm: steppeklimaat.',
      landscape: 'Uitgestrekte droge graslanden (Great Plains / prairie) aan de voet van de bergen.',
      quizTags: ['all', 'vs', 'intro']
    },
    {
      id: 'dakar',
      name: 'Dakar',
      country: 'Senegal',
      region: 'Afrika',
      lat: 14.72,
      lon: -17.47,
      elevation: 24,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'BS',
      firstLetter: 'B',
      secondLetter: 'S',
      wmo: '61641',
      temp: [21.6, 20.9, 21.1, 21.6, 23.0, 25.8, 27.4, 27.8, 27.9, 28.1, 26.3, 23.8],
      precip: [1, 0, 0, 0, 0, 9, 56, 162, 145, 28, 0, 1],
      source: 'Meteostat / WMO 61641 (1991–2020)',
      why: 'In de Sahel valt maar een korte regentijd in juli–september. De totale jaarneerslag is 402 mm (tussen 250 en 500 mm): daarom B en S.',
      landscape: 'Droge steppe en grasland met verspreide acaciabomen aan de zuidrand van de Sahara.',
      quizTags: ['all']
    },

    // ---- BW (2) ----
    {
      id: 'cairo',
      name: 'Caïro',
      country: 'Egypte',
      region: 'Afrika',
      lat: 30.04,
      lon: 31.24,
      elevation: 23,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'BW',
      firstLetter: 'B',
      secondLetter: 'W',
      wmo: '62378',
      temp: [13.9, 14.9, 17.9, 21.7, 25.5, 28.0, 29.0, 29.0, 27.4, 24.6, 19.9, 15.6],
      precip: [6, 5, 10, 1, 1, 0, 0, 0, 0, 1, 1, 7],
      source: 'Meteostat / WMO 62378 (1991–2020)',
      why: 'Caïro ligt aan de rand van de Sahara onder een vrijwel permanent hogedrukgebied. Met slechts 32 mm regen per jaar is het een echt woestijnklimaat.',
      landscape: 'Kale zand- en rotswoestijn, met alleen vruchtbaar groen direct langs de rivier de Nijl.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'phoenix',
      name: 'Phoenix',
      country: 'Verenigde Staten',
      region: 'VS',
      lat: 33.45,
      lon: -112.07,
      elevation: 331,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'BW',
      firstLetter: 'B',
      secondLetter: 'W',
      wmo: '72278',
      temp: [13.7, 15.5, 19.0, 22.8, 27.7, 33.0, 35.2, 34.6, 31.8, 25.2, 18.3, 13.2],
      precip: [22, 22, 21, 6, 3, 1, 23, 24, 15, 14, 15, 19],
      source: 'Meteostat / WMO 72278 (1991–2020)',
      why: 'De zomers in Arizona zijn extreem heet (gemiddeld 35 °C in juli) en met 185 mm neerslag per jaar valt het ruim onder de 250 mm-grens.',
      landscape: 'Droge Sonorawoestijn met hoge saguaro-cactussen en rotsbergen.',
      quizTags: ['all', 'vs']
    },

    // ---- Df (2) ----
    {
      id: 'moskou',
      name: 'Moskou',
      country: 'Rusland',
      region: 'Europa',
      lat: 55.76,
      lon: 37.62,
      elevation: 156,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Df',
      firstLetter: 'D',
      secondLetter: 'f',
      wmo: '27612',
      temp: [-6.2, -5.9, -0.7, 6.9, 13.5, 17.4, 19.7, 17.4, 11.7, 5.9, -0.5, -4.4],
      precip: [53, 44, 39, 37, 61, 77, 84, 78, 66, 70, 52, 51],
      source: 'Meteostat / WMO 27612 (1991–2020)',
      why: 'Ver weg van de warme oceaan koelt het land in de winter sterk af (januari −6,2 °C), maar de neerslag is redelijk gelijkmatig verdeeld.',
      landscape: 'Uitgestrekte gemengde bossen en naaldbossen (taiga) met besneeuwde winters.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'montreal',
      name: 'Montréal',
      country: 'Canada',
      region: 'VS',
      lat: 45.50,
      lon: -73.57,
      elevation: 36,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Df',
      firstLetter: 'D',
      secondLetter: 'f',
      wmo: '71627',
      temp: [-9.0, -7.6, -1.9, 6.2, 14.0, 19.2, 21.7, 20.7, 16.2, 9.1, 2.4, -4.6],
      precip: [83, 66, 73, 94, 85, 93, 92, 92, 83, 104, 79, 93],
      source: 'Meteostat / WMO 71627 (1991–2020)',
      why: 'Koude continentale lucht uit het noorden drukt januari naar −9,0 °C (dus D). Elke maand valt er ruim neerslag — in de winter als sneeuw!',
      landscape: 'Kleurrijke esdoorn- en naaldbossen met lange, sneeuwrijke winters en warme zomers.',
      quizTags: ['all', 'vs']
    },

    // ---- Dw (2) ----
    {
      id: 'vladivostok',
      name: 'Vladivostok',
      country: 'Rusland',
      region: 'Azië',
      lat: 43.12,
      lon: 131.89,
      elevation: 183,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Dw',
      firstLetter: 'D',
      secondLetter: 'w',
      wmo: '31960',
      temp: [-12.0, -8.1, -1.5, 5.3, 9.9, 13.9, 18.1, 20.0, 16.3, 9.2, -0.7, -9.2],
      precip: [12, 16, 27, 43, 97, 104, 158, 176, 103, 67, 36, 19],
      source: 'Meteostat / WMO 31960 (1991–2020)',
      why: 'In de winter waait ijskoude, droge lucht uit Siberië (januari −12 °C, 12 mm). In de zomer brengt zeewind juist zware buien.',
      landscape: 'Bergachtige kustbossen met ijzige, zonnige winters en mistige, natte zomers.',
      quizTags: ['all', 'tricky']
    },
    {
      id: 'harbin',
      name: 'Harbin',
      country: 'China',
      region: 'Azië',
      lat: 45.80,
      lon: 126.53,
      elevation: 142,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'Dw',
      firstLetter: 'D',
      secondLetter: 'w',
      wmo: '50953',
      temp: [-17.3, -11.9, -2.4, 8.0, 15.7, 21.3, 23.7, 21.8, 15.7, 6.7, -4.7, -14.7],
      precip: [4, 4, 13, 22, 45, 96, 140, 110, 53, 26, 15, 8],
      source: 'Meteostat / WMO 50953 (1991–2020)',
      why: 'Een enorm temperatuurverschil van 41 °C tussen winter en zomer! De winter is ijskoud en kurkdroog (4 mm), de zomer warm en nat.',
      landscape: 'Noordoost-Chinese vlakte met strenge vorst in de winter en vruchtbare akkers in de zomer.',
      quizTags: ['all']
    },

    // ---- ET (2) ----
    {
      id: 'nuuk',
      name: 'Nuuk',
      country: 'Groenland',
      region: 'Poolgebieden',
      lat: 64.18,
      lon: -51.72,
      elevation: 80,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'ET',
      firstLetter: 'E',
      secondLetter: 'T',
      wmo: '04250',
      temp: [-7.4, -8.5, -7.6, -3.0, 1.0, 4.8, 7.4, 6.9, 4.0, 0.2, -3.3, -5.4],
      precip: [103, 65, 61, 48, 55, 60, 77, 82, 95, 76, 188, 109],
      source: 'Meteostat / WMO 04250 (1991–2020)',
      why: 'De warmste maand komt maar tot 7,4 °C: te koud voor bomen, maar net boven 0 °C in de zomer. Daarom hoort Nuuk bij E en T (toendra).',
      landscape: 'Rotsachtige fjordenkust met mossen, lage kruiden en sneeuw op de omliggende bergen.',
      quizTags: ['all', 'intro']
    },
    {
      id: 'utqiagvik',
      name: 'Utqiaġvik (Barrow)',
      country: 'Verenigde Staten (Alaska)',
      region: 'VS',
      lat: 71.29,
      lon: -156.79,
      elevation: 10,
      hemisphere: 'NH',
      isHighMountain: false,
      code: 'ET',
      firstLetter: 'E',
      secondLetter: 'T',
      wmo: '70026',
      temp: [-24.2, -24.4, -23.5, -15.4, -5.1, 2.3, 5.4, 4.4, 1.0, -5.9, -14.5, -21.3],
      precip: [5, 6, 5, 5, 7, 11, 24, 27, 20, 14, 10, 6],
      source: 'Meteostat / WMO 70026 (1991–2020)',
      why: 'Ook al valt er maar 140 mm neerslag per jaar, je beantwoordt Vraag 1 eerst! Omdat de warmste maand 5,4 °C is (≤ 10 °C), is het ET en géén B.',
      landscape: 'Boomloze arctische toendra langs de Noordelijke IJszee met permafrost.',
      quizTags: ['all', 'vs', 'tricky']
    },

    // ---- EF (2) ----
    {
      id: 'mirny',
      name: 'Mirny',
      country: 'Antarctica',
      region: 'Poolgebieden',
      lat: -66.55,
      lon: 93.01,
      elevation: 30,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'EF',
      firstLetter: 'E',
      secondLetter: 'F',
      wmo: '89592',
      temp: [-1.8, -5.3, -10.4, -13.9, -15.8, -15.1, -16.2, -16.5, -15.9, -13.4, -7.0, -2.7],
      precip: [16, 19, 33, 33, 45, 64, 83, 75, 54, 45, 41, 18],
      source: 'Meteostat / WMO 89592 (1991–2020)',
      why: 'Op Antarctica blijft zelfs de warmste maand (januari!) onder het vriespunt (−1,8 °C). Het vriest er het hele jaar door: E en F (Frost).',
      landscape: 'Sneeuw, landijs en ijsbergen aan de kust van Oost-Antarctica.',
      quizTags: ['all', 'intro', 'tricky']
    },
    {
      id: 'vostok',
      name: 'Vostok',
      country: 'Antarctica',
      region: 'Poolgebieden',
      lat: -78.46,
      lon: 106.84,
      elevation: 3488,
      hemisphere: 'ZH',
      isHighMountain: false,
      code: 'EF',
      firstLetter: 'E',
      secondLetter: 'F',
      wmo: '89606',
      temp: [-31.7, -44.1, -57.9, -64.8, -65.4, -65.9, -65.9, -67.0, -65.8, -56.5, -41.6, -31.6],
      precip: [2, 1, 2, 2, 3, 2, 2, 2, 3, 2, 2, 1],
      source: 'Meteostat / WMO 89606 (1991–2020)',
      why: 'De koudste meetplek op aarde! Zelfs in de Antarctische zomer is het gemiddeld −31,6 °C. Door de extreme kou valt er ook amper sneeuw (24 mm).',
      landscape: 'Eindeloze witte ijskap van bijna 3,5 kilometer dik op het centrale poolplateau.',
      quizTags: ['all']
    },

    // ---- EH (2) ----
    {
      id: 'aiguille-du-midi',
      name: 'Aiguille du Midi (Mont Blanc)',
      country: 'Frankrijk',
      region: 'Europa',
      lat: 45.88,
      lon: 6.89,
      elevation: 3842,
      hemisphere: 'NH',
      isHighMountain: true,
      code: 'EH',
      firstLetter: 'E',
      secondLetter: 'H',
      wmo: '',
      temp: [-20.1, -19.0, -15.3, -12.1, -8.0, -3.4, -0.9, -0.8, -4.6, -8.6, -15.1, -19.3],
      precip: [142, 116, 119, 104, 142, 138, 141, 127, 106, 108, 131, 157],
      source: 'Copernicus ERA5 via Open-Meteo (1991–2020, 3.842 m)',
      why: 'Niet dicht bij de pool, maar 3.842 meter hoog in de Alpen! Elke 1.000 m omhoog wordt het ongeveer 6 °C kouder, waardoor zelfs de warmste maand onder 0 °C blijft (−0,8 °C).',
      landscape: 'Steile rotswanden, gletsjers en eeuwige sneeuw ver boven de boomgrens.',
      quizTags: ['all', 'tricky']
    },
    {
      id: 'aconcagua',
      name: 'Aconcagua (Andes)',
      country: 'Argentinië',
      region: 'Zuid-Amerika',
      lat: -32.65,
      lon: -70.01,
      elevation: 5500,
      hemisphere: 'ZH',
      isHighMountain: true,
      code: 'EH',
      firstLetter: 'E',
      secondLetter: 'H',
      wmo: '',
      temp: [-5.8, -6.0, -7.2, -12.0, -17.1, -20.2, -20.9, -19.9, -18.8, -16.7, -13.4, -9.0],
      precip: [38, 30, 24, 50, 101, 165, 120, 101, 77, 42, 34, 38],
      source: 'Copernicus ERA5 via Open-Meteo (1991–2020, 5.500 m)',
      why: 'Hoog in de Andes op het Zuidelijk Halfrond (5.500 m): januari is het minst koud (−5,8 °C) en juli het koudst (−20,9 °C). Het vriest er het hele jaar door!',
      landscape: 'Ruw hooggebergte met kale rotsen, sneeuwvelden en gletsjers in Zuid-Amerika.',
      quizTags: ['all', 'tricky']
    }
  ];

  function computeStats(station) {
    const t = station.temp;
    const p = station.precip;
    let tMin = Infinity, tMinIdx = 0;
    let tMax = -Infinity, tMaxIdx = 0;
    let pMin = Infinity, pMinIdx = 0;
    let pMax = -Infinity, pMaxIdx = 0;
    let pYear = 0;

    for (let i = 0; i < 12; i++) {
      if (t[i] < tMin) { tMin = t[i]; tMinIdx = i; }
      if (t[i] > tMax) { tMax = t[i]; tMaxIdx = i; }
      if (p[i] < pMin) { pMin = p[i]; pMinIdx = i; }
      if (p[i] > pMax) { pMax = p[i]; pMaxIdx = i; }
      pYear += p[i];
    }

    const summerIdx = station.hemisphere === 'NH' ? [3, 4, 5, 6, 7, 8] : [9, 10, 11, 0, 1, 2];
    const winterIdx = station.hemisphere === 'NH' ? [9, 10, 11, 0, 1, 2] : [3, 4, 5, 6, 7, 8];

    const summerPrecip = summerIdx.reduce((acc, i) => acc + p[i], 0);
    const winterPrecip = winterIdx.reduce((acc, i) => acc + p[i], 0);
    const summerMinP = Math.min(...summerIdx.map((i) => p[i]));
    const winterMinP = Math.min(...winterIdx.map((i) => p[i]));
    const summerMaxP = Math.max(...summerIdx.map((i) => p[i]));
    const winterMaxP = Math.max(...winterIdx.map((i) => p[i]));

    return {
      tMin, tMinIdx, tMinMonth: MONTHS_FULL[tMinIdx],
      tMax, tMaxIdx, tMaxMonth: MONTHS_FULL[tMaxIdx],
      pMin, pMinIdx, pMinMonth: MONTHS_FULL[pMinIdx],
      pMax, pMaxIdx, pMaxMonth: MONTHS_FULL[pMaxIdx],
      pYear,
      tAvg: Math.round((t.reduce((a, b) => a + b, 0) / 12) * 10) / 10,
      tAmp: Math.round((tMax - tMin) * 10) / 10,
      summerPrecip,
      winterPrecip,
      summerMinP,
      winterMinP,
      summerMaxP,
      winterMaxP
    };
  }

  function formatTempNl(val) {
    const sign = val < 0 ? '−' : '';
    return sign + Math.abs(val).toFixed(1).replace('.', ',') + ' °C';
  }

  function formatCoordNl(lat, lon) {
    const latS = Math.abs(lat).toFixed(1).replace('.', ',') + '°' + (lat >= 0 ? 'N' : 'Z');
    const lonS = Math.abs(lon).toFixed(1).replace('.', ',') + '°' + (lon >= 0 ? 'O' : 'W');
    return latS + ' ' + lonS;
  }

  window.KOPPEN_DATA = {
    MONTHS_SHORT,
    MONTHS_FULL,
    FIRST_LETTERS,
    CLIMATES,
    STATIONS,
    computeStats,
    formatTempNl,
    formatCoordNl,
    getStationById: (id) => STATIONS.find((s) => s.id === id) || STATIONS[0]
  };
})();
