/* ==========================================================================
   VERKEN DE WERELDKAART — Meneer vd Oudenaller (Interactieve Wereldatlas)
   - Echt hoogteprofiel & schaduwreliëf uit OpenStreetMap / Terrarium DEM
   - GloH2O – Beck et al. (2023) Köppen-Geiger klimaatzones (1991–2020)
   - 5 relatieve choropleten (dichtheid, verstedelijking, levensverwachting,
     bevolkingsgroei, kindertal) + Totale bevolking symboolkaart (cirkels)
   - Overlays: plaatgrenzen, zeestromen & gyres, vulkanen & aardbevingen,
     rivieren & meren, bergtoppen, gebergten & riviernamen, landennamen,
     hoofdsteden (zoom-afhankelijk), breedtegraden en tijdzones (UTC)
   - 3-koloms Kaartlagen-popover, chips, snelkeuzes, zoom/pan & hoogteprofiel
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

  function formatUtcOffset(lon) {
    const utc = Math.round(lon / 15);
    if (utc === 0) return 'UTC 0';
    return utc > 0 ? `UTC+${utc}` : `UTC−${Math.abs(utc)}`;
  }

  function formatDensityNl(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '';
    const num = Number(val);
    if (num < 10) return num.toFixed(1).replace('.', ',');
    return Math.round(num).toLocaleString('nl-NL');
  }

  function formatPopNl(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return '';
    const num = Number(val);
    if (num >= 1e9) return `${(num / 1e9).toFixed(2).replace('.', ',')} mld`;
    if (num >= 1e7) return `${(num / 1e6).toFixed(1).replace('.', ',')} mln`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(2).replace('.', ',')} mln`;
    return Math.round(num).toLocaleString('nl-NL');
  }

  function escapeAttr(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function smoothPathFromLonLat(pts) {
    if (!pts || pts.length < 2) return '';
    const xy = pts.map(([lon, lat]) => proj(lon, lat));
    let d = `M${xy[0][0].toFixed(1)},${xy[0][1].toFixed(1)}`;
    for (let i = 1; i < xy.length - 1; i++) {
      const mx = (xy[i][0] + xy[i + 1][0]) / 2;
      const my = (xy[i][1] + xy[i + 1][1]) / 2;
      d += ` Q${xy[i][0].toFixed(1)},${xy[i][1].toFixed(1)} ${mx.toFixed(1)},${my.toFixed(1)}`;
    }
    const last = xy[xy.length - 1];
    d += ` L${last[0].toFixed(1)},${last[1].toFixed(1)}`;
    return d;
  }

  // ========================================================================
  // 5 Relatieve choropleet-thema's (gedeelde engine op 176 landen)
  // ========================================================================
  const CHOROPLETH_THEMES = {
    density: {
      label: 'Bevolkingsdichtheid',
      field: 'density',
      yearField: 'year',
      legendTitle: 'Legenda bevolkingsdichtheid (inwoners per km² · World Bank / UN)',
      defaultPrompt: 'Klik op een klasse om landen met die bevolkingsdichtheid uit te lichten. Let op: een choropleet toont het gemiddelde per land; binnen grote landen (zoals China, Australië of Egypte) zijn de regionale verschillen groot.',
      footerDefault: 'Bevolkingsdichtheid: World Bank WDI (2024) / UN · Beweeg over een land voor inwoners per km²',
      readoutLabel: 'Bevolkingsdichtheid',
      formatValue: (v) => `${formatDensityNl(v)} inw./km²`,
      defaultSwatch: '#8E3828',
      classes: [
        { id: 'c0', name: 'Zeer dunbevolkt', range: '< 10 /km²', color: '#F3EEDB', max: 10, info: 'Minder dan 10 inwoners per km²: vaak woestijnen, toendra, taiga of ijskappen (Australië, Canada, Rusland, Mongolië, Namibië, IJsland, Groenland).' },
        { id: 'c1', name: 'Dunbevolkt', range: '10 – 50 /km²', color: '#E6CE97', min: 10, max: 50, info: '10 tot 50 inwoners per km²: veel ruimte met geconcentreerde steden (Verenigde Staten, Brazilië, Argentinië, Noorwegen, Zweden, Soedan).' },
        { id: 'c2', name: 'Matig bevolkt', range: '50 – 150 /km²', color: '#D89F62', min: 50, max: 150, info: '50 tot 150 inwoners per km²: afwisseling van landelijk gebied en steden (Frankrijk, Spanje, Polen, Mexico, Egypte, Ethiopië, Indonesië).' },
        { id: 'c3', name: 'Dichtbevolkt', range: '150 – 300 /km²', color: '#C2673E', min: 150, max: 300, info: '150 tot 300 inwoners per km²: veel steden en vruchtbare laagvlakten (China, Duitsland, Italië, Nigeria, Verenigd Koninkrijk, Zwitserland).' },
        { id: 'c4', name: 'Zeer dichtbevolkt', range: '300 – 600 /km²', color: '#8E3828', min: 300, max: 600, info: '300 tot 600 inwoners per km²: dichte stedelijke netwerken (Nederland, België, India, Japan, Zuid-Korea, Filipijnen, Rwanda).' },
        { id: 'c5', name: 'Extreem dicht', range: '> 600 /km²', color: '#4E1B24', min: 600, info: 'Meer dan 600 inwoners per km²: uitzonderlijk dichtbevolkte landen en delta’s (Bangladesh, Taiwan, Palestijnse gebieden, Singapore, Malta).' }
      ]
    },
    urban: {
      label: 'Verstedelijkingsgraad',
      field: 'urban',
      yearField: 'urbanYear',
      legendTitle: 'Legenda verstedelijkingsgraad (% inwoners in de stad · World Bank / UN)',
      defaultPrompt: 'Klik op een klasse om landen uit te lichten. Vergelijk dit eens met de kaartlaag Totale bevolking: een land als India heeft enorm veel inwoners, maar woont voor een groot deel nog op het platteland.',
      footerDefault: 'Verstedelijkingsgraad: World Bank WDI (2025) / UN · Beweeg over een land voor % stedelijke bevolking',
      readoutLabel: 'Verstedelijking',
      formatValue: (v) => `${Number(v).toFixed(1).replace('.', ',')}%`,
      defaultSwatch: '#3B6E8C',
      classes: [
        { id: 'c0', name: 'Zeer landelijk', range: '< 30%', color: '#ECE8DC', max: 30, info: 'Minder dan 30% woont in de stad: grotendeels agrarische samenlevingen (o.a. Ethiopië, Niger, Oeganda, Papoea-Nieuw-Guinea, Sri Lanka).' },
        { id: 'c1', name: 'Overwegend landelijk', range: '30 – 45%', color: '#CFE0E8', min: 30, max: 45, info: '30% tot 45% stedelijk: veel dorpen, maar snelle groei van steden (o.a. India, Bangladesh, Pakistan, Vietnam, Egypte, Kenia).' },
        { id: 'c2', name: 'Gemengd', range: '45 – 60%', color: '#99C0D6', min: 45, max: 60, info: '45% tot 60% stedelijk: overgangsfase naar een stedelijke samenleving (o.a. Indonesië, Congo DRC, Senegal, Ierland, Oostenrijk/Kroatië).' },
        { id: 'c3', name: 'Verstedelijkt', range: '60 – 75%', color: '#5A90B0', min: 60, max: 75, info: '60% tot 75% stedelijk: merendeel woont in steden (o.a. China, Nigeria, Italië, Marokko, Polen, Zuid-Afrika, Mexico-regio).' },
        { id: 'c4', name: 'Sterk verstedelijkt', range: '75 – 85%', color: '#2B6282', min: 75, max: 85, info: '75% tot 85% stedelijk: hoogwaardige dienstensector en grote agglomeraties (o.a. Verenigde Staten, Duitsland, Frankrijk, Spanje, VK, Rusland).' },
        { id: 'c5', name: 'Zeer sterk stedelijk', range: '> 85%', color: '#14384E', min: 85, info: 'Meer dan 85% woont in de stad (o.a. Nederland, België, Japan, Australië, Brazilië, Argentinië, Zweden, Saoedi-Arabië).' }
      ]
    },
    life: {
      label: 'Levensverwachting',
      field: 'life',
      yearField: 'lifeYear',
      legendTitle: 'Legenda levensverwachting bij geboorte (jaren · World Bank / UN)',
      defaultPrompt: 'Klik op een klasse om landen uit te lichten. Levensverwachting hangt sterk samen met welvaart, gezondheidszorg, schoon drinkwater en voeding.',
      footerDefault: 'Levensverwachting: World Bank WDI (2024) / UN · Beweeg over een land voor de gemiddelde leeftijd in jaren',
      readoutLabel: 'Levensverwachting',
      formatValue: (v) => `${Number(v).toFixed(1).replace('.', ',')} jaar`,
      defaultSwatch: '#2A7A68',
      classes: [
        { id: 'c0', name: 'Erg laag', range: '< 60 jaar', color: '#EBD3C1', max: 60, info: 'Onder 60 jaar: vaak grote uitdagingen in zorg, inkomen en veiligheid (o.a. Nigeria, Tsjaad, Centraal-Afrikaanse Republiek, Somalië, Zuid-Soedan).' },
        { id: 'c1', name: 'Laag', range: '60 – 66 jaar', color: '#DCE4CE', min: 60, max: 66, info: '60 tot 66 jaar: vooral in Sub-Sahara Afrika en enkele lagelonenlanden (o.a. Congo DRC, Kenia, Ethiopië/Mali, Angola, Namibië/Jemen).' },
        { id: 'c2', name: 'Beneden gemiddeld', range: '66 – 72 jaar', color: '#AFD3C4', min: 66, max: 72, info: '66 tot 72 jaar: stijgende zorgkwaliteit, maar onder het wereldgemiddelde (o.a. Pakistan, Indonesië, Egypte, Soedan, Filipijnen, Afghanistan).' },
        { id: 'c3', name: 'Gemiddeld hoog', range: '72 – 77 jaar', color: '#6FB09C', min: 72, max: 77, info: '72 tot 77 jaar: veel opkomende economieën (o.a. India, Brazilië, Rusland, Mexico, Bangladesh, Marokko, Oekraïne, Colombia).' },
        { id: 'c4', name: 'Hoog', range: '77 – 81 jaar', color: '#2F7D6B', min: 77, max: 81, info: '77 tot 81 jaar: sterke basiszorg en hogere welvaart (o.a. Verenigde Staten, China, Duitsland, Polen, Turkije, Argentinië, Tsjechië).' },
        { id: 'c5', name: 'Zeer hoog', range: '> 81 jaar', color: '#13473D', min: 81, info: 'Boven 81 jaar: tot de hoogste levensverwachtingen ter wereld (o.a. Nederland, België, Japan, Australië, Spanje, Italië, Frankrijk, Zwitserland).' }
      ]
    },
    growth: {
      label: 'Bevolkingsgroei',
      field: 'growth',
      yearField: 'growthYear',
      legendTitle: 'Legenda bevolkingsgroei (% per jaar · World Bank / UN)',
      defaultPrompt: 'Klik op een klasse om krimp (blauw) en sterke groei (rood/bordeaux) te vergelijken. Bevolkingsgroei hangt af van geboorte, sterfte en migratie.',
      footerDefault: 'Bevolkingsgroei: World Bank WDI (2025) / UN · Beweeg over een land voor de jaarlijkse groei of krimp in %',
      readoutLabel: 'Bevolkingsgroei',
      formatValue: (v) => `${Number(v) > 0 ? '+' : ''}${Number(v).toFixed(2).replace('.', ',')}% / jr`,
      defaultSwatch: '#C2673E',
      classes: [
        { id: 'c0', name: 'Krimp', range: '< 0%', color: '#4A7FA5', max: 0, info: 'De bevolking krimpt: meer sterfte dan geboorte of vertrek (o.a. Japan, China, Rusland, Polen, Italië, Hongarije, Oekraïne, Zuid-Korea).' },
        { id: 'c1', name: 'Stabiel', range: '0 – 0,5%', color: '#C5DAE8', min: 0, max: 0.5, info: 'Vrijwel stabiele bevolking tussen 0% en 0,5% groei per jaar (o.a. Duitsland, Frankrijk, VK, Brazilië, Argentinië, Chili, Finland).' },
        { id: 'c2', name: 'Lichte groei', range: '0,5 – 1,0%', color: '#F0EAD6', min: 0.5, max: 1.0, info: 'Lichte groei, vaak mede door immigratie (o.a. Nederland, België, Verenigde Staten, Canada, India, Indonesië, Spanje, Mexico).' },
        { id: 'c3', name: 'Matige groei', range: '1,0 – 2,0%', color: '#E4B274', min: 1.0, max: 2.0, info: 'Duidelijke groei door hoger geboortecijfer en jonge bevolking (o.a. Australië, Pakistan, Egypte, Bangladesh, Kenia, Marokko/Turkije-regio).' },
        { id: 'c4', name: 'Sterke groei', range: '2,0 – 2,8%', color: '#C2673E', min: 2.0, max: 2.8, info: 'Sterke jaarlijkse groei: bevolking verdubbelt in ± 25–35 jaar (o.a. Nigeria, Ethiopië, Soedan, Afghanistan, Irak, Senegal, Madagaskar).' },
        { id: 'c5', name: 'Zeer snelle groei', range: '> 2,8%', color: '#6E222B', min: 2.8, info: 'Extreem snelle bevolkingsgroei van boven de 2,8% per jaar (o.a. Niger, Tsjaad, Congo DRC, Mali, Angola, Somalië, Oeganda).' }
      ]
    },
    fertility: {
      label: 'Kindertal per vrouw',
      field: 'fertility',
      yearField: 'fertilityYear',
      legendTitle: 'Legenda kindertal per vrouw (gemiddeld aantal · World Bank / UN)',
      defaultPrompt: 'Klik op een klasse om landen uit te lichten. Rond 2,1 kind per vrouw blijft een bevolking zonder migratie op lange termijn gelijk (vervangingsniveau).',
      footerDefault: 'Kindertal per vrouw: World Bank WDI (2024) / UN · Beweeg over een land voor het gemiddeld aantal kinderen per vrouw',
      readoutLabel: 'Kindertal per vrouw',
      formatValue: (v) => `${Number(v).toFixed(2).replace('.', ',')} kind/vrouw`,
      defaultSwatch: '#A65432',
      classes: [
        { id: 'c0', name: 'Zeer laag', range: '< 1,4', color: '#DCE9E2', max: 1.4, info: 'Ver onder het vervangingsniveau (2,1): snelle vergrijzing (o.a. Zuid-Korea 0,75, China 1,01, Japan 1,15, Spanje, Italië, Polen, Duitsland).' },
        { id: 'c1', name: 'Laag', range: '1,4 – 1,8', color: '#EFE5B8', min: 1.4, max: 1.8, info: 'Onder het vervangingsniveau (2,1) in veel rijke en opkomende landen (o.a. Nederland 1,43, België, Frankrijk, VS, Australië, Brazilië, Rusland).' },
        { id: 'c2', name: 'Rond vervanging', range: '1,8 – 2,3', color: '#E3C07E', min: 1.8, max: 2.3, info: 'Rond de 2,1 kinderen per vrouw: bevolking groeit langzaam of stabiliseert (o.a. India 1,96, Indonesië, Bangladesh, Mexico, Marokko, Turkije).' },
        { id: 'c3', name: 'Vrij hoog', range: '2,3 – 3,5', color: '#D08B52', min: 2.3, max: 3.5, info: 'Ruim boven vervangingsniveau: jonge, groeiende bevolking (o.a. Egypte, Algerije, Kenia, Ghana, Zuid-Afrika-buurlanden, Irak, Filipijnen-buurregio).' },
        { id: 'c4', name: 'Hoog', range: '3,5 – 4,8', color: '#A64D30', min: 3.5, max: 4.8, info: 'Gemiddeld 3,5 tot 4,8 kinderen per vrouw (o.a. Nigeria, Pakistan, Ethiopië, Soedan, Tanzania, Senegal, Madagaskar, Afghanistan).' },
        { id: 'c5', name: 'Zeer hoog', range: '> 4,8', color: '#581D2B', min: 4.8, info: 'Meer dan 4,8 kinderen per vrouw: heel jonge bevolkingspiramide (o.a. Niger, Tsjaad, Congo DRC, Mali, Angola, Somalië, Centraal-Afrikaanse Rep.).' }
      ]
    }
  };

  function classifyByTheme(themeObj, val) {
    if (val === null || val === undefined || val === '' || Number.isNaN(Number(val))) return null;
    const n = Number(val);
    const list = themeObj.classes;
    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      const aboveMin = c.min === undefined || n >= c.min;
      const belowMax = c.max === undefined || n < c.max;
      if (aboveMin && belowMax) return c;
    }
    return list[list.length - 1];
  }

  // ========================================================================
  // Totale bevolking klassen (proportionele cirkels)
  // ========================================================================
  const POP_CLASSES = [
    { id: 'klein', name: 'Klein land', range: '< 5 mln', color: '#CBE5DC', dotPx: 6, info: 'Minder dan 5 miljoen inwoners: o.a. IJsland, Groenland, Uruguay, Namibië, Mongolië, Kroatië en Nieuw-Zeeland.' },
    { id: 'middelklein', name: '5 – 20 mln', range: '5 – 20 mln', color: '#8EC4B4', dotPx: 8, info: 'Tussen 5 en 20 miljoen inwoners: o.a. Nederland (± 18,1 mln), België, Zweden, Portugal, Chili, Griekenland en Oostenrijk.' },
    { id: 'middelgroot', name: '20 – 50 mln', range: '20 – 50 mln', color: '#4F9D8A', dotPx: 10, info: 'Tussen 20 en 50 miljoen inwoners: o.a. Australië (± 27,6 mln), Canada, Spanje, Polen, Argentinië, Marokko en Oekraïne.' },
    { id: 'groot', name: '50 – 100 mln', range: '50 – 100 mln', color: '#297364', dotPx: 12, info: 'Tussen 50 en 100 miljoen inwoners: o.a. Duitsland, Frankrijk, Verenigd Koninkrijk, Italië, Turkije, Thailand, Zuid-Afrika en Iran.' },
    { id: 'zeer-groot', name: '100 – 300 mln', range: '100 – 300 mln', color: '#174E44', dotPx: 14, info: 'Tussen 100 en 300 miljoen inwoners: o.a. Indonesië, Pakistan, Nigeria, Brazilië, Bangladesh, Rusland, Ethiopië, Mexico en Japan.' },
    { id: 'megaland', name: 'Meer dan 300 mln', range: '> 300 mln', color: '#0B2E29', dotPx: 16, info: 'De drie volkrijkste landen op aarde: India (± 1,46 mld), China (± 1,41 mld) en de Verenigde Staten (± 342 mln).' }
  ];

  function classifyPopulation(val) {
    if (val === null || val === undefined || Number.isNaN(Number(val))) return null;
    const n = Number(val);
    if (n < 5e6) return POP_CLASSES[0];
    if (n < 20e6) return POP_CLASSES[1];
    if (n < 50e6) return POP_CLASSES[2];
    if (n < 100e6) return POP_CLASSES[3];
    if (n < 300e6) return POP_CLASSES[4];
    return POP_CLASSES[5];
  }

  function popCircleRadius(val) {
    return Math.max(1.5, Math.sqrt(Number(val) / 1e6) * 0.62);
  }

  // ========================================================================
  // Continent-informatie
  // ========================================================================
  const CONTINENTS = [
    {
      id: 'all', tabLabel: 'Wereld', name: 'Wereldwijd overzicht',
      kicker: 'Wereldatlas · 6 continenten',
      subtitle: 'Reliëf, klimaat, zeestromen, plaatgrenzen, bevolking & welvaart',
      description: 'Open rechtsboven het menu Kaartlagen om themakaarten en overlays te combineren. Klik op een continent om in te zoomen en ontdek verbanden tussen landschap, klimaat en bewoning.',
      stats: [
        { label: 'Oppervlakte aarde', value: '510 mln km²' },
        { label: 'Land / oceaan', value: '29% land · 71% zee' },
        { label: 'Hoogste berg', value: 'Mount Everest (8.849 m)' },
        { label: 'Diepste trog', value: 'Marianentrog (−10.984 m)' }
      ],
      reliefInfo: 'Jonge plooiingsgebergten (Andes, Alpen, Himalaya) liggen vaak als lange ketens langs botsende plaatgrenzen, terwijl oude schilden en rivierbekkens uitgestrekte laaglanden vormen.',
      platesInfo: 'De lithosfeer bestaat uit 15 grote en kleine tektonische platen. Bij divergente grenzen (zoals de Mid-Atlantische Rug) ontstaat nieuwe zeebodem; bij convergente grenzen ontstaan troggen en gebergten.',
      climateInfo: 'Door de bolvorm van de aarde en de breedteligging lopen klimaatzones in grote gordels van tropische A-klimaten rond de evenaar naar polaire E-klimaten bij de polen.',
      densityInfo: 'Mensen wonen ongelijk verdeeld over de aarde. Vruchtbare rivierdelta’s en gematigde kustgebieden zijn vaak dichtbevolkt; woestijnen, poolstreken en hooggebergten blijven juist erg leeg.',
      profilePreset: 'atlantic', profileBtnLabel: 'Bekijk hoogteprofiel: Atlantische Rug'
    },
    {
      id: 'europa', tabLabel: 'Europa', name: 'Europa',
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
      densityInfo: 'West-Europa (met o.a. Nederland, België, Duitsland en het VK) behoort tot de dichtstbevolkte delen van de wereld. Het koele noorden (Scandinavië, IJsland) en Rusland zijn gemiddeld veel dunner bevolkt.',
      profilePreset: 'alpen', profileBtnLabel: 'Open hoogteprofiel: NL → Alpen'
    },
    {
      id: 'zuid-amerika', tabLabel: 'Zuid-Amerika', name: 'Zuid-Amerika',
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
      climateInfo: 'Rond de evenaar ligt het tropisch regenwoud van de Amazone (Af). Door koude zeestromen (Humboldtstroom) en de regenschaduw van de Andes ligt in Noord-Chili de kurkdroge Atacamawoestijn (BWh).',
      densityInfo: 'De gemiddelde bevolkingsdichtheid is laag (Brazilië ± 25 inw./km²), maar de verstedelijking is hoog: bijna iedereen woont langs de kust of in megasteden, terwijl het Amazonegebied grotendeels leeg is.',
      profilePreset: 'andes', profileBtnLabel: 'Open hoogteprofiel: Trog → Andes'
    },
    {
      id: 'noord-amerika', tabLabel: 'Noord-Amerika', name: 'Noord-Amerika',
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
      densityInfo: 'Canada (± 5 inw./km²) en Groenland zijn extreem dunbevolkt door het koude klimaat. De VS (± 37 inw./km²) hebben juist drukke kuststroken; in Midden-Amerika en de Cariben ligt de dichtheid veel hoger.',
      customProfile: { title: 'Californië → Rocky Mountains → Atlantische kust', a: [-125.0, 39.0], b: [-74.0, 39.0] },
      profileBtnLabel: 'Open hoogteprofiel: West → Oost VS'
    },
    {
      id: 'afrika', tabLabel: 'Afrika', name: 'Afrika',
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
      densityInfo: 'Grote contrasten: de Sahara en Namibië zijn bijna leeg (< 5 inw./km²), terwijl de Nijldelta in Egypte, Nigeria (± 255 inw./km²) en Rwanda (± 600 inw./km²) dichtbevolkt zijn. Sub-Sahara Afrika kent de snelste bevolkingsgroei ter wereld.',
      customProfile: { title: 'Congobekken → Oost-Afrikaanse Slenk → Indische Oceaan', a: [8.0, -3.0], b: [43.0, -3.0] },
      profileBtnLabel: 'Open hoogteprofiel: West → Oost Afrika'
    },
    {
      id: 'azie', tabLabel: 'Azië', name: 'Azië',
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
      densityInfo: 'Hier wonen de meeste mensen ter wereld! Vooral de rivierdelta’s en kusten van India (± 488 inw./km²), Bangladesh (> 1.300 inw./km²), Oost-China en Japan zijn erg dichtbevolkt; in Japan en China krimpt de bevolking inmiddels licht.',
      profilePreset: 'himalaya', profileBtnLabel: 'Open hoogteprofiel: India → Himalaya'
    },
    {
      id: 'oceanie', tabLabel: 'Oceanië', name: 'Oceanië',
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
      densityInfo: 'Australië is een van de dunst bevolkte landen ter wereld (± 3,5 inw./km²), maar tegelijk sterk verstedelijkt (± 88%). Door de droge Outback woont het overgrote deel langs de zuidoost- en oostkust.',
      customProfile: { title: 'West-Australië → Outback → Groot Scheidingsgebergte', a: [113.0, -33.0], b: [154.0, -33.0] },
      profileBtnLabel: 'Open hoogteprofiel: Australië W → O'
    }
  ];

  const RELIEF_BANDS = [
    { id: 'laagland', bandIdx: 0, name: 'Laagland', code: '0 – 200 m', color: '#7AB856', rgb: [122, 184, 86], info: 'Vlakke kust- en riviergebieden onder 200 m: Nederland & Noord-Europees Laagland, Amazonebekken, West-Siberië en Mississippi-vallei.' },
    { id: 'heuvelland', bandIdx: 1, name: 'Heuvelland', code: '200 – 500 m', color: '#C2D583', rgb: [194, 213, 131], info: 'Zacht glooiende heuvels en lage plateaus: Canadees Schild, Midden-Europa, Sahara-laagvlakten, Midden-Rusland en binnenland Australië.' },
    { id: 'hoogvlakte', bandIdx: 2, name: 'Hoogvlakte', code: '500 – 1.000 m', color: '#E6D084', rgb: [230, 208, 132], info: 'Uitgestrekte hoogvlakten en middelgebergten: Great Plains, Braziliaans Hoogland, Zuidelijk Afrika, Deccan, Arabisch Plateau en Oeral.' },
    { id: 'gebergte', bandIdx: 3, name: 'Gebergte', code: '1.000 – 2.000 m', color: '#D29250', rgb: [210, 146, 80], info: 'Belangrijke plooiings- en breukgebergten: Rocky Mountains, Sierra Madre, Andes, Atlas, Alpen, Kaukasus, Iran, Altaj en Ethiopië.' },
    { id: 'hooggebergte', bandIdx: 4, name: 'Hooggebergte', code: '2.000 – 4.000 m', color: '#A55C32', rgb: [165, 92, 50], info: 'Steile bergketens boven 2.000 m: hoge Rocky Mountains, Andes, Alpen, Kaukasus, Hindoekoesj, Tiensjan en het Tibetaans Plateau.' },
    { id: 'extreem-hoog', bandIdx: 5, name: 'Hoogste pieken', code: '> 4.000 m', color: '#703920', rgb: [112, 57, 32], info: 'De hoogste gebergten en hoogvlakten op aarde boven 4.000 m: de Himalaya, Karakoram, Pamir, kern van Tibet en de centrale Andes.' },
    { id: 'landijs', bandIdx: 6, name: 'Landijs & sneeuw', code: 'IJskappen', color: '#EFF4F7', rgb: [239, 244, 247], info: 'Permanente continentale landijskappen van kilometers dik ijs op Groenland en Antarctica.' }
  ];

  const PROFILE_PRESETS = {
    alpen: { title: 'Nederland → Alpen → Italië', a: [4.9, 52.3], b: [11.5, 43.8] },
    andes: { title: 'Peru-Chilitrog → Andes → Amazone', a: [-76.5, -16.5], b: [-60.5, -16.5] },
    himalaya: { title: 'Gangesvlakte → Himalaya → Tibetaans Plateau', a: [85.5, 24.5], b: [85.5, 38.5] },
    atlantic: { title: 'Noord-Amerika → Mid-Atlantische Rug → Afrika', a: [-76.0, 26.0], b: [-10.0, 26.0] }
  };

  const OSM_PEAKS = [
    { name: 'Mount Everest 8.849 m', lon: 86.925, lat: 27.988, dx: 4, dy: 2 },
    { name: 'Aconcagua 6.961 m', lon: -70.011, lat: -32.653, dx: 4, dy: 2 },
    { name: 'Denali 6.190 m', lon: -151.007, lat: 63.069, dx: 4, dy: 2 },
    { name: 'Kilimanjaro 5.895 m', lon: 37.355, lat: -3.067, dx: 4, dy: 2 },
    { name: 'Elbroes 5.642 m', lon: 42.445, lat: 43.35, dx: 4, dy: -2 },
    { name: 'Mont Blanc 4.808 m', lon: 6.865, lat: 45.832, dx: 4, dy: 7, anchor: 'start' }
  ];

  const BECK_KG_CODES = [
    '', 'Af', 'Am', 'Aw', 'BWh', 'BWk', 'BSh', 'BSk',
    'Csa', 'Csb', 'Csc', 'Cwa', 'Cwb', 'Cwc', 'Cfa', 'Cfb', 'Cfc',
    'Dsa', 'Dsb', 'Dsc', 'Dsd', 'Dwa', 'Dwb', 'Dwc', 'Dwd', 'Dfa', 'Dfb', 'Dfc', 'Dfd',
    'ET', 'EF'
  ];

  const CLIMATE_ZONES = [
    { id: 'tropisch-regenwoud', zoneIdx: 1, name: 'Tropisch regenwoud', code: 'Af / Am · Altijd nat & warm', color: '#135924', rgb: [19, 89, 36], info: 'Constant warm (> 18 °C) met hoge neerslag het hele jaar of sterke moesson (Amazone, Congo, Indonesië, West-India).' },
    { id: 'savanne', zoneIdx: 2, name: 'Savanneklimaat', code: 'Aw · Tropisch grasland', color: '#8DA93B', rgb: [141, 169, 59], info: 'Het hele jaar warm (> 18 °C) met een duidelijke natte regentijd en droge winter (Afrika, Brazilië, India, Noord-Australië).' },
    { id: 'woestijn', zoneIdx: 3, name: 'Woestijnklimaat', code: 'BWh / BWk · Extreem droog', color: '#C74F62', rgb: [199, 79, 98], info: 'Zeer weinig neerslag en grote dag-nachtverschillen in hete en koude woestijnen (Sahara, Arabië, Atacama, Gobi, Australië).' },
    { id: 'steppe', zoneIdx: 4, name: 'Steppeklimaat', code: 'BSh / BSk · Halfdroog grasland', color: '#D8AD42', rgb: [216, 173, 66], info: 'Halfdroog overgangsklimaat met te weinig neerslag voor dichte bossen (Sahel, Great Plains, Centraal-Azië, Patagonië).' },
    { id: 'mediterraans', zoneIdx: 5, name: 'Middellandse Zeeklimaat', code: 'Csa / Csb · Droge zomers', color: '#9263A3', rgb: [146, 99, 163], info: 'Warme, droge zomers en milde, natte winters rond 35° breedte (Middellandse Zeegebied, Californië, Chili, Kaapstreek, ZW-Australië).' },
    { id: 'zeeklimaat', zoneIdx: 6, name: 'Zeeklimaat', code: 'Cf / Cw · Gematigd', color: '#73BC4E', rgb: [115, 188, 78], info: 'Milde winters, koele tot warme zomers en voldoende neerslag (West-Europa, Oost-VS, Oost-China, Zuid-Brazilië, Nieuw-Zeeland).' },
    { id: 'land', zoneIdx: 7, name: 'Landklimaat', code: 'D · Taiga & continentaal', color: '#438996', rgb: [67, 137, 150], info: 'Koude winters (< 0 °C), warme tot koele zomers en grote jaarlijkse temperatuurverschillen (Canada, Rusland, Scandinavië).' },
    { id: 'toendra', zoneIdx: 8, name: 'Toendraklimaat', code: 'ET · Koud & boomloos', color: '#8CC3D9', rgb: [140, 195, 217], info: 'Warmste maand tussen 0 °C en 10 °C; permafrost met mossen, grassen en dwergstruiken (Arctische kusten, Noord-Canada, Siberië).' },
    { id: 'poolklimaat', zoneIdx: 9, name: 'Poolklimaat (IJskap)', code: 'EF · Altijd onder 0 °C', color: '#DCE8EE', rgb: [220, 232, 238], info: 'Geen enkele maand gemiddeld boven het vriespunt; permanente landijskappen op Groenland en Antarctica.' },
    { id: 'hooggebergte', zoneIdx: 10, name: 'Hooggebergteklimaat', code: 'EH · Koud door hoogte', color: '#53B7D9', rgb: [83, 183, 217], info: 'Alpien ET/EF-klimaat op grote hoogte (> 1.800 m) waar de temperatuur sterk daalt met de hoogte (Tibetaans Plateau, Himalaya, Andes, Alpen).' }
  ];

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

  const BASE_LAYER_META = {
    relief: { label: 'Reliëf & hoogte' },
    climate: { label: 'Klimaatzones' },
    density: { label: 'Bevolkingsdichtheid' },
    population: { label: 'Totale bevolking' },
    urban: { label: 'Verstedelijkingsgraad' },
    life: { label: 'Levensverwachting' },
    growth: { label: 'Bevolkingsgroei' },
    fertility: { label: 'Kindertal per vrouw' },
    none: { label: 'Basiskaart' }
  };

  const OVERLAY_META = {
    plates: { label: 'Plaatgrenzen' },
    currents: { label: 'Zeestromen' },
    hazards: { label: 'Vulkanen & bevingen' },
    hydro: { label: 'Rivieren & meren' },
    peaks: { label: 'Bergtoppen' },
    physlabels: { label: 'Gebergten & rivieren' },
    countrylabels: { label: 'Landennamen' },
    capitals: { label: 'Hoofdsteden' },
    graticule: { label: 'Breedtegraden' },
    timezones: { label: 'Tijdzones' }
  };

  const CHIP_OVERLAY_ORDER = ['plates', 'currents', 'hazards', 'countrylabels', 'capitals', 'timezones', 'physlabels'];

  function isChoroplethLayer(layerName) {
    return Object.prototype.hasOwnProperty.call(CHOROPLETH_THEMES, layerName);
  }

  function init() {
    const mapFrame = document.getElementById('map-frame');
    const container = document.getElementById('world-map-container');
    const tabsEl = document.getElementById('continent-tabs');
    const drawerEl = document.getElementById('map-side-drawer');
    const resetBtn = document.getElementById('btn-map-reset');
    const zoomInBtn = document.getElementById('btn-zoom-in');
    const zoomOutBtn = document.getElementById('btn-zoom-out');
    const fullscreenBtn = document.getElementById('btn-fullscreen');
    const viewStatusEl = document.getElementById('wm-view-status');
    const scaleBarLabel = document.getElementById('scale-bar-label');
    const scaleBarLine = document.getElementById('scale-bar-line');

    const layersMenuBtn = document.getElementById('btn-layers-menu');
    const layersPopover = document.getElementById('wm-layers-popover');
    const layersCountEl = document.getElementById('wm-layers-count');
    const activeChipsEl = document.getElementById('wm-active-chips');
    const overlayLegendEl = document.getElementById('map-overlay-legend');

    const projectionNoteEl = document.getElementById('map-projection-note');
    const mapModeHintEl = document.getElementById('map-mode-hint');

    const reliefLegendPanel = document.getElementById('relief-legend-panel');
    const reliefLegendGrid = document.getElementById('relief-legend-grid');
    const reliefLegendInfo = document.getElementById('relief-legend-info');
    const reliefDetailSwatch = document.getElementById('relief-detail-swatch');
    const reliefResetBtn = document.getElementById('btn-relief-reset');

    const climateLegendPanel = document.getElementById('climate-legend-panel');
    const climateLegendGrid = document.getElementById('climate-legend-grid');
    const climateLegendInfo = document.getElementById('climate-legend-info');
    const climateDetailSwatch = document.getElementById('climate-detail-swatch');
    const climateResetBtn = document.getElementById('btn-climate-reset');

    const choroLegendPanel = document.getElementById('density-legend-panel');
    const choroLegendTitle = document.getElementById('density-legend-title');
    const choroLegendGrid = document.getElementById('density-legend-grid');
    const choroLegendInfo = document.getElementById('density-legend-info');
    const choroDetailSwatch = document.getElementById('density-detail-swatch');
    const choroResetBtn = document.getElementById('btn-density-reset');

    const popLegendPanel = document.getElementById('population-legend-panel');
    const popLegendGrid = document.getElementById('population-legend-grid');
    const popLegendInfo = document.getElementById('population-legend-info');
    const popDetailSwatch = document.getElementById('population-detail-swatch');
    const popResetBtn = document.getElementById('btn-population-reset');

    const profileToggleBtn = document.getElementById('btn-toggle-profile');
    const profilePanel = document.getElementById('elevation-profile-panel');
    const profilePresetsWrap = document.getElementById('profile-presets');
    const profileChartWrap = document.getElementById('profile-chart-wrap');
    const profileHoverInfo = document.getElementById('profile-hover-info');
    const profileStatsInfo = document.getElementById('profile-stats-info');
    const profileInstruction = document.getElementById('profile-instruction');

    if (!container || !tabsEl || !drawerEl || !window.GEO_WORLD_PATHS) return;

    const worldPaths = window.GEO_WORLD_PATHS;
    const worldHydro = window.GEO_WORLD_HYDRO || { lakes: [], rivers: [] };
    const worldPlates = window.GEO_WORLD_PLATES || [];
    const densityData = (window.GEO_WORLD_DENSITY && window.GEO_WORLD_DENSITY.countries) || [];
    const atlasOverlays = window.GEO_ATLAS_OVERLAYS || {
      currents: [], gyres: [], volcanoes: [], earthquakes: [],
      mountainRanges: [], riverLabels: [], capitals: [], tier1Countries: []
    };

    const countryByIso = new Map();
    densityData.forEach((c) => countryByIso.set(c.iso3, c));
    const tier1Set = new Set(atlasOverlays.tier1Countries || []);

    // State
    let activeContinentId = 'all';
    let activeBaseLayer = 'relief';
    const overlays = {
      plates: true,
      currents: false,
      hazards: false,
      hydro: true,
      peaks: true,
      physlabels: false,
      countrylabels: false,
      capitals: false,
      graticule: true,
      timezones: false
    };
    let currentViewBox = [0, 0, 1000, 500];
    let zoomRaf = null;
    let lockedClimateId = null;
    let lockedReliefId = null;
    let lockedChoroId = null;
    let lockedPopId = null;
    let hoveredPopBubble = null;
    let popoverOpen = false;
    let suppressNextClick = false;

    const dem = { ready: false, blocked: false, w: 720, h: 360, pixels: null, bandUrlCache: {} };
    const climateGrid = { ready: false, blocked: false, w: 720, h: 360, pixels: null, zoneUrlCache: {} };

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

    // ========================================================================
    // SVG Opbouw
    // ========================================================================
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
        degreeLabels.push(`<text class="atlas-degree-label" x="6" y="${(y - 2.5).toFixed(1)}">${l.label}</text>`);
        degreeLabels.push(`<text class="atlas-degree-label" x="994" y="${(y - 2.5).toFixed(1)}" text-anchor="end">${l.label}</text>`);
      }
    });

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

    // Gedeelde choropleet-laag (176 landen)
    const choroCountriesMarkup = densityData.map((c) => {
      return `<path class="density-country" data-iso3="${escapeAttr(c.iso3)}" data-name="${escapeAttr(c.name)}" data-continent="${escapeAttr(c.continent || 'all')}" data-active-class="geen-data" data-active-val="" data-active-year="" fill="#D6D4CC" d="${c.d}" />`;
    }).join('');

    // Totale bevolking symboolkaart (176 landvlakken + 175 proportionele cirkels)
    const popCountriesMarkup = densityData.map((c) => {
      const cls = classifyPopulation(c.pop);
      const classId = cls ? cls.id : 'geen-data';
      const popVal = c.pop === null || c.pop === undefined ? '' : String(c.pop);
      const yearVal = c.popYear ? String(c.popYear) : '';
      return `<path class="pop-country" data-iso3="${escapeAttr(c.iso3)}" data-name="${escapeAttr(c.name)}" data-continent="${escapeAttr(c.continent || 'all')}" data-pop="${escapeAttr(popVal)}" data-pop-year="${escapeAttr(yearVal)}" data-pop-class="${classId}" d="${c.d}" />`;
    }).join('');

    const popBubblesSorted = densityData
      .filter((c) => c.pop !== null && c.pop !== undefined && Number(c.pop) > 0 && typeof c.cx === 'number' && typeof c.cy === 'number')
      .slice()
      .sort((a, b) => Number(b.pop) - Number(a.pop));

    const popBubblesMarkup = popBubblesSorted.map((c) => {
      const cls = classifyPopulation(c.pop);
      const r = popCircleRadius(c.pop);
      const yearVal = c.popYear ? String(c.popYear) : '';
      return `<circle class="pop-bubble" cx="${c.cx.toFixed(1)}" cy="${c.cy.toFixed(1)}" r="${r.toFixed(2)}" fill="${cls.color}" data-iso3="${escapeAttr(c.iso3)}" data-name="${escapeAttr(c.name)}" data-continent="${escapeAttr(c.continent || 'all')}" data-pop="${escapeAttr(c.pop)}" data-pop-year="${escapeAttr(yearVal)}" data-pop-class="${cls.id}" />`;
    }).join('');

    // Tijdzones (24 stroken van 15° lengtegraad)
    const tzMarkupParts = [];
    for (let utc = -12; utc < 12; utc++) {
      const lonLeft = utc * 15 - 7.5;
      const xLeft = ((lonLeft + 180) / 360) * 1000;
      const w = (15 / 360) * 1000;
      const isUtc0 = utc === 0;
      const bandClass = isUtc0 ? 'tz-band-utc0' : (Math.abs(utc) % 2 === 1 ? 'tz-band-alt' : '');
      const lbl = utc === 0 ? '0' : (utc > 0 ? `+${utc}` : `−${Math.abs(utc)}`);

      if (xLeft < 0) {
        const rightPartW = -xLeft;
        tzMarkupParts.push(`<rect class="${bandClass}" x="0" y="0" width="${(w - rightPartW).toFixed(2)}" height="500" />`);
        tzMarkupParts.push(`<rect class="${bandClass}" x="${(1000 - rightPartW).toFixed(2)}" y="0" width="${rightPartW.toFixed(2)}" height="500" />`);
      } else {
        tzMarkupParts.push(`<rect class="${bandClass}" x="${xLeft.toFixed(2)}" y="0" width="${w.toFixed(2)}" height="500" />`);
        tzMarkupParts.push(`<line class="tz-divider" x1="${xLeft.toFixed(2)}" y1="0" x2="${xLeft.toFixed(2)}" y2="500" />`);
      }
      const centerX = ((utc * 15 + 180) / 360) * 1000;
      if (centerX > 10 && centerX < 990) {
        tzMarkupParts.push(`<text class="tz-label" x="${centerX.toFixed(1)}" y="11" text-anchor="middle">${lbl}</text>`);
        tzMarkupParts.push(`<text class="tz-label" x="${centerX.toFixed(1)}" y="494" text-anchor="middle">${lbl}</text>`);
      }
    }

    // Zeestromen & gyres
    const currentsMarkup = (atlasOverlays.currents || []).map((cur) => {
      const d = smoothPathFromLonLat(cur.pts);
      const isWarm = cur.type === 'warm';
      const markerId = isWarm ? 'url(#arrow-warm)' : 'url(#arrow-cold)';
      const lineClass = isWarm ? 'current-warm' : 'current-cold';
      const kindLabel = isWarm ? 'Warme zeestroom' : 'Koude zeestroom';
      return `
        <g>
          <path class="current-halo" d="${d}" />
          <path class="current-line ${lineClass}" d="${d}" marker-end="${markerId}" />
          <path class="current-hit" d="${d}" data-current-kind="${kindLabel}" data-current-name="${escapeAttr(cur.name)}" data-current-note="${escapeAttr(cur.note)}" />
        </g>
      `;
    }).join('');

    const gyresMarkup = (atlasOverlays.gyres || []).map((g) => {
      const [gx, gy] = proj(g.lon, g.lat);
      return `
        <g class="gyre-group" transform="translate(${gx.toFixed(1)}, ${gy.toFixed(1)})">
          <text class="gyre-symbol" x="0" y="4" text-anchor="middle">${g.dir}</text>
          <text class="gyre-label" x="0" y="13" text-anchor="middle">${escapeAttr(g.name)}</text>
        </g>
      `;
    }).join('');

    // Vulkanen & aardbevingen
    const volcanoesMarkup = (atlasOverlays.volcanoes || []).map((v) => {
      const [vx, vy] = proj(v.lon, v.lat);
      return `
        <g class="hazard-marker" transform="translate(${vx.toFixed(1)}, ${vy.toFixed(1)})"
           data-hazard-kind="Vulkaan" data-hazard-title="${escapeAttr(v.name)} (${escapeAttr(v.country)})" data-hazard-detail="${escapeAttr(v.note)}">
          <polygon class="hazard-volcano-shape" points="0,-4.4 -3.6,2.8 3.6,2.8" />
        </g>
      `;
    }).join('');

    const earthquakesMarkup = (atlasOverlays.earthquakes || []).map((q) => {
      const [qx, qy] = proj(q.lon, q.lat);
      const rOuter = q.mag.startsWith('9') ? 5.6 : (q.mag.startsWith('8') ? 4.6 : 3.8);
      return `
        <g class="hazard-marker" transform="translate(${qx.toFixed(1)}, ${qy.toFixed(1)})"
           data-hazard-kind="Aardbeving" data-hazard-title="${escapeAttr(q.name)} (${q.year}, M ${escapeAttr(q.mag)})" data-hazard-detail="${escapeAttr(q.note)}">
          <circle class="hazard-quake-outer" cx="0" cy="0" r="${rOuter}" />
          <circle class="hazard-quake-inner" cx="0" cy="0" r="1.7" />
        </g>
      `;
    }).join('');

    // Gebergten & riviernamen
    const physRangesMarkup = (atlasOverlays.mountainRanges || []).map((r) => {
      const [rx, ry] = proj(r.lon, r.lat);
      const tierClass = r.tier === 2 ? 'tier-2' : 'tier-1';
      return `<text class="phys-range-label ${tierClass}" transform="translate(${rx.toFixed(1)}, ${ry.toFixed(1)}) rotate(${r.rot || 0})" text-anchor="middle">${escapeAttr(r.name)}</text>`;
    }).join('');

    const physRiversMarkup = (atlasOverlays.riverLabels || []).map((rv) => {
      const [rx, ry] = proj(rv.lon, rv.lat);
      const tierClass = rv.tier === 2 ? 'tier-2' : 'tier-1';
      return `<text class="phys-river-label ${tierClass}" transform="translate(${rx.toFixed(1)}, ${ry.toFixed(1)}) rotate(${rv.rot || 0})" text-anchor="middle">${escapeAttr(rv.name)}</text>`;
    }).join('');

    // Landennamen (uit GEO_WORLD_DENSITY)
    const countryLabelsMarkup = densityData
      .filter((c) => c.iso3 !== 'ATF' && typeof c.cx === 'number' && typeof c.cy === 'number')
      .map((c) => {
        const tierClass = tier1Set.has(c.iso3) ? 'tier-1' : 'tier-2';
        return `<text class="atlas-country-label ${tierClass}" x="${c.cx.toFixed(1)}" y="${c.cy.toFixed(1)}" text-anchor="middle">${escapeAttr(c.name)}</text>`;
      }).join('');

    // Hoofdsteden (zoom-afhankelijk)
    const capitalsMarkup = (atlasOverlays.capitals || []).map((cap) => {
      const [cx, cy] = proj(cap.lon, cap.lat);
      const tierClass = cap.tier === 2 ? 'tier-2' : 'tier-1';
      return `
        <g class="capital-group">
          <circle class="capital-dot ${tierClass}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.2"
                  data-capital-name="${escapeAttr(cap.name)}" data-capital-country="${escapeAttr(cap.country)}" />
          <circle class="capital-dot-center ${tierClass}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="0.9" />
          <text class="atlas-capital-label ${tierClass}" x="${(cx + 3.2).toFixed(1)}" y="${(cy + 1.4).toFixed(1)}">${escapeAttr(cap.name)}</text>
        </g>
      `;
    }).join('');

    // Bergtoppen ▲ (OSM-hoogten)
    const peaksMarkup = OSM_PEAKS.map((p) => {
      const [px, py] = proj(p.lon, p.lat);
      const anchor = p.anchor || 'start';
      return `
        <g class="atlas-peak">
          <polygon points="${px.toFixed(1)},${(py - 2.6).toFixed(1)} ${(px - 2.2).toFixed(1)},${(py + 1.5).toFixed(1)} ${(px + 2.2).toFixed(1)},${(py + 1.5).toFixed(1)}" fill="#3A2012" stroke="#FAFAF8" stroke-width="0.45" />
          <text class="atlas-peak-label" x="${(px + (p.dx || 4)).toFixed(1)}" y="${(py + (p.dy || 2)).toFixed(1)}" text-anchor="${anchor}">${p.name}</text>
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
      return `${leader}<text class="atlas-plate-label size-${p.size}" text-anchor="middle">${tspans}</text>`;
    }).join('');

    const oceanLabelsMarkup = OCEAN_LABELS.map((o) => {
      const [ox, oy] = proj(o.lon, o.lat);
      return `<text class="atlas-ocean-label" x="${ox.toFixed(1)}" y="${oy.toFixed(1)}" text-anchor="middle">${o.text}</text>`;
    }).join('');

    const allLandCombinedMarkup = allLandPaths.map((d) => `<path d="${d}" />`).join('');

    container.innerHTML = `
      <svg class="world-svg" id="world-svg" viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Interactieve wereldkaart met reliëf, klimaatzones, bevolking, welvaart, zeestromen, vulkanen en topografie">
        <defs>
          <clipPath id="land-clip">${allLandCombinedMarkup}</clipPath>
          <marker id="arrow-warm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
            <path d="M0,1.5 L8.5,5 L0,8.5 Z" fill="#d14928" />
          </marker>
          <marker id="arrow-cold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto-start-reverse">
            <path d="M0,1.5 L8.5,5 L0,8.5 Z" fill="#1d649c" />
          </marker>
        </defs>

        <!-- Bathymetrische oceaan -->
        <rect x="0" y="0" width="1000" height="500" fill="#B0D7EC" />
        <image href="assets/maps/world-ocean-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />

        <!-- Overlay: Breedtegraden & graadnet -->
        <g class="map-layer-group" data-layer-group="graticule" pointer-events="none">${graticuleLines.join('')}</g>

        <!-- Oceaannamen -->
        <g>${oceanLabelsMarkup}</g>

        <!-- Antarctica basislaag -->
        <g fill="#E6ECF0" stroke="#7A9CB2" stroke-width="0.55">${antarcticaPaths.map((d) => `<path d="${d}" />`).join('')}</g>

        <!-- Klikbare Natural Earth continenten -->
        <g id="map-continents-layer">${continentGroupsMarkup}</g>

        <!-- Thematische laag 1: Reliëf (OSM / DEM) -->
        <g class="map-layer-group" data-layer-group="relief" pointer-events="none">
          <g clip-path="url(#land-clip)">
            <image class="relief-raster-full" href="assets/maps/world-relief-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
            <image class="relief-raster-isolated" id="relief-isolated-img" href="" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
          </g>
        </g>

        <!-- Thematische laag 2: Klimaatzones (Köppen-Geiger) -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="climate" pointer-events="none">
          <g clip-path="url(#land-clip)">
            <rect class="climate-base-fill" x="0" y="0" width="1000" height="500" fill="#E7E4D7" />
            <image class="climate-raster-full" href="assets/maps/world-climate-beck2023.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
            <image class="climate-raster-isolated" id="climate-isolated-img" href="" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" />
          </g>
        </g>

        <!-- Thematische laag 3..7 (gedeelde choropleet): dichtheid / verstedelijking / levensverwachting / groei / kindertal -->
        <g class="map-layer-group is-layer-hidden" id="density-layer-group" data-layer-group="density">
          ${choroCountriesMarkup}
        </g>

        <!-- Thematische laag 8: Totale bevolking (proportionele cirkels) -->
        <g class="map-layer-group is-layer-hidden" id="population-layer-group" data-layer-group="population">
          <g id="population-base-countries">${popCountriesMarkup}</g>
          <g id="population-bubbles">${popBubblesMarkup}</g>
        </g>

        <!-- Overlay: Rivieren & meren -->
        <g class="map-layer-group" data-layer-group="hydro" pointer-events="none">
          <g fill="none" stroke="#3A83AE" stroke-width="0.65" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">${worldHydro.rivers.map((d) => `<path d="${d}" />`).join('')}</g>
          <g fill="#8BC7E6" stroke="#3A83AE" stroke-width="0.45">${worldHydro.lakes.map((d) => `<path d="${d}" />`).join('')}</g>
        </g>

        <!-- Scherpe kustlijnen -->
        <g pointer-events="none">
          <g fill="none" stroke="#3F5247" stroke-width="0.32" opacity="0.34">${allLandCombinedMarkup}</g>
          <g fill="none" stroke="#2D6282" stroke-width="0.5" opacity="0.68">${allLandCombinedMarkup}</g>
        </g>

        <!-- Overlay: Tijdzones (24 stroken) -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="timezones" pointer-events="none">
          ${tzMarkupParts.join('')}
        </g>

        <!-- Continent-focus overlay bij inzoomen -->
        <g pointer-events="none">${continentDimOverlays}</g>

        <!-- Overlay: Zeestromen & gyres -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="currents">
          ${currentsMarkup}
          ${gyresMarkup}
        </g>

        <!-- Overlay: Plaatgrenzen (PB2002) -->
        <g class="map-layer-group" data-layer-group="plates" pointer-events="none">
          <g fill="none" stroke="rgba(250, 250, 248, 0.72)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${platePathsMarkup}</g>
          <g fill="none" stroke="#4A3C35" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${platePathsMarkup}</g>
          <g>${plateLabelsMarkup}</g>
        </g>

        <!-- Overlay: Vulkanen & aardbevingen -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="hazards">
          ${earthquakesMarkup}
          ${volcanoesMarkup}
        </g>

        <!-- Overlay: Gebergten & riviernamen -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="physlabels" pointer-events="none">
          ${physRangesMarkup}
          ${physRiversMarkup}
        </g>

        <!-- Overlay: Bergtoppen ▲ -->
        <g class="map-layer-group" data-layer-group="peaks" pointer-events="none">${peaksMarkup}</g>

        <!-- Overlay: Landennamen -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="countrylabels" pointer-events="none">
          ${countryLabelsMarkup}
        </g>

        <!-- Overlay: Hoofdsteden -->
        <g class="map-layer-group is-layer-hidden" data-layer-group="capitals">
          ${capitalsMarkup}
        </g>

        <!-- Hoogteprofiel doorsnedelijn A -> B -->
        <g id="map-profile-overlay" class="is-hidden" pointer-events="none">
          <line id="profile-line-halo" x1="0" y1="0" x2="0" y2="0" stroke="#FAFAF8" stroke-width="3.6" stroke-linecap="round" opacity="0.92" />
          <line id="profile-line-main" x1="0" y1="0" x2="0" y2="0" stroke="#B42318" stroke-width="1.8" stroke-dasharray="4 2.5" stroke-linecap="round" />
          <g id="profile-marker-a">
            <circle cx="0" cy="0" r="5" fill="#1f4539" stroke="#FAFAF8" stroke-width="1.4" />
            <text x="0" y="2.2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.5" font-weight="600" fill="#FAFAF8">A</text>
          </g>
          <g id="profile-marker-b">
            <circle cx="0" cy="0" r="5" fill="#1f4539" stroke="#FAFAF8" stroke-width="1.4" />
            <text x="0" y="2.2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.5" font-weight="600" fill="#FAFAF8">B</text>
          </g>
          <circle id="profile-cursor-dot" cx="0" cy="0" r="4.3" fill="#B42318" stroke="#FAFAF8" stroke-width="1.5" opacity="0" />
        </g>

        <!-- Graadaanduiding langs kaartrand -->
        <g class="map-layer-group" data-layer-group="graticule" pointer-events="none">${degreeLabels.join('')}</g>
      </svg>
    `;

    const svgEl = document.getElementById('world-svg');
    const reliefIsolatedImg = document.getElementById('relief-isolated-img');
    const climateIsolatedImg = document.getElementById('climate-isolated-img');
    const choroLayerGroup = document.getElementById('density-layer-group');
    const profileOverlay = document.getElementById('map-profile-overlay');
    const profileLineHalo = document.getElementById('profile-line-halo');
    const profileLineMain = document.getElementById('profile-line-main');
    const profileMarkerA = document.getElementById('profile-marker-a');
    const profileMarkerB = document.getElementById('profile-marker-b');
    const profileCursorDot = document.getElementById('profile-cursor-dot');

    const bubbleByIso = new Map();
    svgEl.querySelectorAll('.pop-bubble').forEach((el) => {
      bubbleByIso.set(el.dataset.iso3, el);
    });

    function clearHoveredPopBubble() {
      if (hoveredPopBubble) {
        hoveredPopBubble.classList.remove('is-hovered');
        hoveredPopBubble = null;
      }
    }

    // ========================================================================
    // DEM & Beck 2023 Climate pixel-rasters laden
    // ========================================================================
    function loadDemGrid() {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = dem.w; c.height = dem.h;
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
      return { elev: (dem.pixels[off] * 256 + dem.pixels[off + 1]) - 12000, bandIdx: dem.pixels[off + 2] };
    }

    function getIsolatedBandUrl(bandObj) {
      if (!dem.ready || !dem.pixels) return '';
      if (dem.bandUrlCache[bandObj.id]) return dem.bandUrlCache[bandObj.id];
      const c = document.createElement('canvas');
      c.width = dem.w; c.height = dem.h;
      const ctx = c.getContext('2d');
      const out = ctx.createImageData(dem.w, dem.h);
      const dst = out.data; const src = dem.pixels;
      const [r, g, b] = bandObj.rgb;
      for (let i = 0; i < src.length; i += 4) {
        if (src[i + 2] === bandObj.bandIdx) { dst[i] = r; dst[i + 1] = g; dst[i + 2] = b; dst[i + 3] = 255; }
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
          c.width = climateGrid.w; c.height = climateGrid.h;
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
      return { zoneIdx: climateGrid.pixels[off], kgClass: climateGrid.pixels[off + 1], isRealLand: climateGrid.pixels[off + 2] > 128 };
    }

    function getIsolatedClimateUrl(zoneObj) {
      if (!climateGrid.ready || !climateGrid.pixels) return '';
      if (climateGrid.zoneUrlCache[zoneObj.id]) return climateGrid.zoneUrlCache[zoneObj.id];
      const c = document.createElement('canvas');
      c.width = climateGrid.w; c.height = climateGrid.h;
      const ctx = c.getContext('2d');
      const out = ctx.createImageData(climateGrid.w, climateGrid.h);
      const dst = out.data; const src = climateGrid.pixels;
      const [r, g, b] = zoneObj.rgb;
      for (let i = 0; i < src.length; i += 4) {
        if (src[i] === zoneObj.zoneIdx) { dst[i] = r; dst[i + 1] = g; dst[i + 2] = b; dst[i + 3] = 255; }
      }
      ctx.putImageData(out, 0, 0);
      const url = c.toDataURL('image/png');
      climateGrid.zoneUrlCache[zoneObj.id] = url;
      return url;
    }

    // ========================================================================
    // Dynamische schaalbalk
    // ========================================================================
    function updateScaleBar() {
      if (!scaleBarLabel || !scaleBarLine) return;
      const rect = svgEl.getBoundingClientRect();
      if (!rect.width) return;
      const kmPerSvgUnit = 40.075;
      const pxPerSvgUnit = rect.width / currentViewBox[2];
      const kmPerPx = kmPerSvgUnit / pxPerSvgUnit;
      const niceSteps = [100, 200, 500, 1000, 2000, 2500, 4000, 5000, 10000];
      const rawKm = kmPerPx * 100;
      let chosenKm = niceSteps[0];
      for (let i = 0; i < niceSteps.length; i++) {
        if (niceSteps[i] <= rawKm * 1.35) chosenKm = niceSteps[i];
      }
      scaleBarLine.style.width = `${Math.max(44, Math.min(160, Math.round(chosenKm / kmPerPx)))}px`;
      scaleBarLabel.textContent = `${chosenKm.toLocaleString('nl-NL')} km`;
    }
    window.addEventListener('resize', updateScaleBar);

    // ========================================================================
    // Live aflezing in de onderbalk
    // ========================================================================
    function getDefaultFooterText() {
      if (isChoroplethLayer(activeBaseLayer)) return CHOROPLETH_THEMES[activeBaseLayer].footerDefault;
      if (activeBaseLayer === 'climate') return 'Klimaatdata: GloH2O – Beck et al. (2023) (Köppen-Geiger 1991–2020) · Beweeg over land voor klimaatzone';
      if (activeBaseLayer === 'population') return 'Totale bevolking: World Bank WDI (2025) / UN · Beweeg over een land of cirkel voor het aantal inwoners';
      if (activeBaseLayer === 'none') return 'Basiskaart: Natural Earth · Beweeg over de kaart voor coördinaten';
      return 'Hoogtedata: © OpenStreetMap-bijdragers / Terrarium DEM · Beweeg over de kaart voor hoogte in meters';
    }

    function svgClientToMapXY(clientX, clientY) {
      const rect = svgEl.getBoundingClientRect();
      const vb = currentViewBox;
      const scale = Math.max(vb[2] / rect.width, vb[3] / rect.height);
      const offX = (rect.width - vb[2] / scale) / 2;
      const offY = (rect.height - vb[3] / scale) / 2;
      return [
        Math.max(0, Math.min(1000, vb[0] + (clientX - rect.left - offX) * scale)),
        Math.max(0, Math.min(500, vb[1] + (clientY - rect.top - offY) * scale))
      ];
    }

    svgEl.addEventListener('pointermove', (e) => {
      if (!projectionNoteEl) return;
      const [mx, my] = svgClientToMapXY(e.clientX, e.clientY);
      const [lon, lat] = unproj(mx, my);
      const tzSuffix = overlays.timezones ? ` · ${formatUtcOffset(lon)}` : '';
      const coordTxt = formatCoordNl(lon, lat) + tzSuffix;

      // Prioriteit 1: Overlays met directe hover-info
      const hazardHit = overlays.hazards && e.target.closest ? e.target.closest('.hazard-marker') : null;
      if (hazardHit) {
        clearHoveredPopBubble();
        projectionNoteEl.textContent = `${coordTxt} · ${hazardHit.dataset.hazardKind}: ${hazardHit.dataset.hazardTitle} — ${hazardHit.dataset.hazardDetail}`;
        return;
      }

      const capHit = overlays.capitals && e.target.closest ? e.target.closest('.capital-dot') : null;
      if (capHit) {
        clearHoveredPopBubble();
        projectionNoteEl.textContent = `${coordTxt} · Hoofdstad: ${capHit.dataset.capitalName} (${capHit.dataset.capitalCountry})`;
        return;
      }

      const curHit = overlays.currents && e.target.closest ? e.target.closest('.current-hit') : null;
      if (curHit) {
        clearHoveredPopBubble();
        projectionNoteEl.textContent = `${coordTxt} · ${curHit.dataset.currentKind}: ${curHit.dataset.currentName} — ${curHit.dataset.currentNote}`;
        return;
      }

      // Prioriteit 2: Actieve thematische laag
      if (isChoroplethLayer(activeBaseLayer)) {
        const theme = CHOROPLETH_THEMES[activeBaseLayer];
        const hitCountry = e.target && e.target.closest ? e.target.closest('.density-country') : null;
        if (hitCountry) {
          const name = hitCountry.dataset.name || hitCountry.dataset.iso3;
          const rawVal = hitCountry.dataset.activeVal;
          if (rawVal === '') {
            projectionNoteEl.textContent = `${coordTxt} · ${name} · Geen gegevens · World Bank / UN`;
          } else {
            const val = Number(rawVal);
            const cls = classifyByTheme(theme, val);
            const clsTxt = cls ? ` (${cls.name})` : '';
            const yrTxt = hitCountry.dataset.activeYear ? ` (${hitCountry.dataset.activeYear})` : '';
            projectionNoteEl.textContent = `${coordTxt} · ${name} · ${theme.readoutLabel}: ${theme.formatValue(val)}${clsTxt}${yrTxt}`;
          }
          return;
        }
        projectionNoteEl.textContent = `${coordTxt} · ${theme.label} (World Bank / UN)`;
        return;
      }

      if (activeBaseLayer === 'population') {
        const hit = e.target && e.target.closest ? e.target.closest('.pop-bubble, .pop-country') : null;
        if (hit) {
          const iso = hit.dataset.iso3;
          const bubble = bubbleByIso.get(iso) || null;
          if (bubble !== hoveredPopBubble) {
            clearHoveredPopBubble();
            if (bubble) { bubble.classList.add('is-hovered'); hoveredPopBubble = bubble; }
          }
          const name = hit.dataset.name || iso;
          const rawPop = hit.dataset.pop;
          if (rawPop === '') {
            projectionNoteEl.textContent = `${coordTxt} · ${name} · Geen permanente bewoning · World Bank / UN`;
          } else {
            const val = Number(rawPop);
            const cls = classifyPopulation(val);
            const yrTxt = hit.dataset.popYear ? ` (${hit.dataset.popYear})` : '';
            projectionNoteEl.textContent = `${coordTxt} · ${name} · Totale bevolking: ${formatPopNl(val)} inwoners${cls ? ` (${cls.range})` : ''}${yrTxt}`;
          }
          return;
        }
        clearHoveredPopBubble();
        projectionNoteEl.textContent = `${coordTxt} · Totale bevolking (World Bank / UN)`;
        return;
      }

      if (activeBaseLayer === 'climate' && climateGrid.ready) {
        const cs = getClimateSample(lon, lat);
        if (cs && cs.isRealLand && cs.zoneIdx > 0) {
          const z = CLIMATE_ZONES.find((item) => item.zoneIdx === cs.zoneIdx);
          const kgCode = BECK_KG_CODES[cs.kgClass] || '';
          if (z) {
            projectionNoteEl.textContent = `${coordTxt} · Klimaat: ${z.name}${kgCode ? ` (${kgCode})` : ''} · GloH2O – Beck et al. (2023)`;
            return;
          }
        }
        projectionNoteEl.textContent = `${coordTxt} · Oceaan · GloH2O – Beck et al. (2023)`;
        return;
      }

      if (activeBaseLayer === 'none' || !dem.ready) {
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
      clearHoveredPopBubble();
      if (projectionNoteEl) projectionNoteEl.textContent = getDefaultFooterText();
    });

    // ========================================================================
    // Drag-to-pan, Zoom (+/−) & Volledig scherm
    // ========================================================================
    let dragState = null;

    svgEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || profileState.active || currentViewBox[2] >= 999) return;
      const rect = svgEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dragState = {
        pointerId: e.pointerId, startX: e.clientX, startY: e.clientY,
        startBox: [...currentViewBox],
        scale: Math.max(currentViewBox[2] / rect.width, currentViewBox[3] / rect.height),
        moved: false
      };
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      const dx = e.clientX - dragState.startX;
      const dy = e.clientY - dragState.startY;
      if (!dragState.moved && Math.hypot(dx, dy) > 5) {
        dragState.moved = true;
        svgEl.classList.add('is-dragging');
        if (zoomRaf) { cancelAnimationFrame(zoomRaf); zoomRaf = null; }
      }
      if (!dragState.moved) return;
      const [sx, sy, vbW, vbH] = dragState.startBox;
      currentViewBox = [
        Math.max(0, Math.min(1000 - vbW, sx - dx * dragState.scale)),
        Math.max(0, Math.min(500 - vbH, sy - dy * dragState.scale)),
        vbW, vbH
      ];
      svgEl.setAttribute('viewBox', currentViewBox.map((n) => n.toFixed(1)).join(' '));
    });

    window.addEventListener('pointerup', (e) => {
      if (!dragState || e.pointerId !== dragState.pointerId) return;
      if (dragState.moved) { suppressNextClick = true; setTimeout(() => { suppressNextClick = false; }, 0); }
      svgEl.classList.remove('is-dragging');
      dragState = null;
    });

    function updatePannableClass() {
      const zoomedIn = currentViewBox[2] < 999;
      svgEl.classList.toggle('is-zoomed', zoomedIn);
      svgEl.classList.toggle('is-zoomed-detail', currentViewBox[2] < 540);
      svgEl.classList.toggle('is-pannable', zoomedIn && !profileState.active);
      updateScaleBar();
    }

    function animateViewBox(targetBox, duration = 560) {
      if (zoomRaf) cancelAnimationFrame(zoomRaf);
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced) {
        currentViewBox = [...targetBox];
        svgEl.setAttribute('viewBox', currentViewBox.join(' '));
        updatePannableClass();
        return;
      }
      const startBox = [...currentViewBox];
      const startTime = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - startTime) / duration);
        const k = easeOutCubic(p);
        currentViewBox = startBox.map((s, i) => s + (targetBox[i] - s) * k);
        svgEl.setAttribute('viewBox', currentViewBox.map((n) => n.toFixed(1)).join(' '));
        updateScaleBar();
        if (p < 1) { zoomRaf = requestAnimationFrame(tick); }
        else { zoomRaf = null; updatePannableClass(); }
      }
      zoomRaf = requestAnimationFrame(tick);
    }

    function zoomBy(factor) {
      const cx = currentViewBox[0] + currentViewBox[2] / 2;
      const cy = currentViewBox[1] + currentViewBox[3] / 2;
      const newW = Math.max(160, Math.min(1000, currentViewBox[2] * factor));
      const newH = newW / 2;
      const newX = Math.max(0, Math.min(1000 - newW, cx - newW / 2));
      const newY = Math.max(0, Math.min(500 - newH, cy - newH / 2));
      if (newW >= 998) selectContinent('all');
      else animateViewBox([newX, newY, newW, newH], 320);
    }

    if (zoomInBtn) zoomInBtn.addEventListener('click', () => zoomBy(0.65));
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => zoomBy(1 / 0.65));

    if (fullscreenBtn && mapFrame) {
      fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) { if (mapFrame.requestFullscreen) mapFrame.requestFullscreen().catch(() => {}); }
        else { if (document.exitFullscreen) document.exitFullscreen().catch(() => {}); }
      });
      document.addEventListener('fullscreenchange', () => {
        fullscreenBtn.textContent = document.fullscreenElement === mapFrame ? 'Sluit scherm' : 'Volledig scherm';
        setTimeout(updateScaleBar, 120);
      });
    }

    // ========================================================================
    // Interactief Hoogteprofiel
    // ========================================================================
    function updateProfileMapLine() {
      if (!profileOverlay) return;
      profileOverlay.classList.toggle('is-hidden', !profileState.active);
      if (!profileState.active) return;
      const [ax, ay] = proj(profileState.pointA[0], profileState.pointA[1]);
      const [bx, by] = proj(profileState.pointB[0], profileState.pointB[1]);
      [profileLineHalo, profileLineMain].forEach((ln) => {
        ln.setAttribute('x1', ax.toFixed(1)); ln.setAttribute('y1', ay.toFixed(1));
        ln.setAttribute('x2', bx.toFixed(1)); ln.setAttribute('y2', by.toFixed(1));
      });
      profileMarkerA.setAttribute('transform', `translate(${ax.toFixed(1)}, ${ay.toFixed(1)})`);
      profileMarkerB.setAttribute('transform', `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`);
    }

    function renderElevationProfile() {
      if (!profileChartWrap) return;
      updateProfileMapLine();
      if (dem.blocked) {
        profileChartWrap.innerHTML = '<div class="mono-note" style="padding:18px;text-align:center;">Het interactieve hoogteprofiel werkt via de website (GitHub Pages) of een lokale webserver. Op een direct geopend lokaal bestand blokkeert de browser het uitlezen van hoogtedata.</div>';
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
        samples.push({ t, km: t * totalKm, lon, lat, elev: s.elev });
      }
      const minElevRaw = Math.min(...samples.map((s) => s.elev));
      const maxElevRaw = Math.max(...samples.map((s) => s.elev));
      const minY = Math.min(-200, Math.floor(minElevRaw / 1000) * 1000 - 400);
      const maxY = Math.max(800, Math.ceil(maxElevRaw / 1000) * 1000 + 400);
      const W = 900, H = 175, pad = { top: 14, right: 20, bottom: 24, left: 56 };
      const plotW = W - pad.left - pad.right, plotH = H - pad.top - pad.bottom;
      const xScale = (t) => pad.left + t * plotW;
      const yScale = (e) => pad.top + plotH - ((e - minY) / (maxY - minY)) * plotH;
      const seaY = yScale(0);
      const topPts = samples.map((s) => `${xScale(s.t).toFixed(1)},${yScale(s.elev).toFixed(1)}`).join(' L');
      const terrainArea = `M${xScale(0).toFixed(1)},${(pad.top + plotH).toFixed(1)} L${topPts} L${xScale(1).toFixed(1)},${(pad.top + plotH).toFixed(1)} Z`;

      const yGrid = [];
      for (let i = 0; i <= 4; i++) {
        const val = minY + ((maxY - minY) * i) / 4;
        const yy = yScale(val);
        yGrid.push(`<line x1="${pad.left}" y1="${yy.toFixed(1)}" x2="${W - pad.right}" y2="${yy.toFixed(1)}" stroke="rgba(11,61,53,0.11)" /><text x="${pad.left - 6}" y="${(yy + 3).toFixed(1)}" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="9" fill="#5f726c">${Math.round(val).toLocaleString('nl-NL')} m</text>`);
      }
      const xGrid = [];
      for (let i = 0; i <= 4; i++) {
        const t = i / 4; const kmVal = Math.round(totalKm * t);
        const lbl = i === 0 ? 'A (0 km)' : (i === 4 ? `B (${kmVal.toLocaleString('nl-NL')} km)` : `${kmVal.toLocaleString('nl-NL')} km`);
        xGrid.push(`<text x="${xScale(t).toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : (i === 4 ? 'end' : 'middle')}" font-family="IBM Plex Mono, monospace" font-size="9" fill="#5f726c">${lbl}</text>`);
      }
      const elevToPct = (e) => Math.max(0, Math.min(100, ((maxY - e) / (maxY - minY)) * 100)).toFixed(2);
      const stops = [
        { elev: 5000, color: '#703920' }, { elev: 2400, color: '#A55C32' }, { elev: 1100, color: '#D29250' },
        { elev: 450, color: '#DFCC83' }, { elev: 0, color: '#76B254' }, { elev: -1, color: '#7B9CB0' },
        { elev: -2500, color: '#537B94' }, { elev: -6500, color: '#35566E' }
      ].map((st) => `<stop offset="${elevToPct(st.elev)}%" stop-color="${st.color}" />`).join('');

      profileChartWrap.innerHTML = `
        <svg class="profile-svg" id="elevation-profile-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Hoogteprofiel ${escapeAttr(profileState.label)}">
          <defs><linearGradient id="atlas-profile-fill" gradientUnits="userSpaceOnUse" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}">${stops}</linearGradient></defs>
          <rect x="${pad.left}" y="${seaY.toFixed(1)}" width="${plotW}" height="${Math.max(0, pad.top + plotH - seaY).toFixed(1)}" fill="#CBE6F5" opacity="0.82" />
          ${yGrid.join('')}${xGrid.join('')}
          <path d="${terrainArea}" fill="url(#atlas-profile-fill)" opacity="0.94" />
          <path d="M${topPts}" fill="none" stroke="#162521" stroke-width="1.6" stroke-linejoin="round" />
          <line x1="${pad.left}" y1="${seaY.toFixed(1)}" x2="${W - pad.right}" y2="${seaY.toFixed(1)}" stroke="#2B678C" stroke-width="1.15" stroke-dasharray="4 3" />
          <line id="prof-crosshair" x1="0" y1="${pad.top}" x2="0" y2="${pad.top + plotH}" stroke="#1f4539" stroke-width="1.1" stroke-dasharray="3 2" opacity="0" />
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
        const t = Math.max(0, Math.min(1, (((e.clientX - rect.left) / rect.width) * W - pad.left) / plotW));
        const pt = samples[Math.round(t * samplesCount)];
        if (!pt) return;
        const cx = xScale(pt.t), cy = yScale(pt.elev);
        profCross.setAttribute('x1', cx.toFixed(1)); profCross.setAttribute('x2', cx.toFixed(1)); profCross.setAttribute('opacity', '1');
        profDot.setAttribute('cx', cx.toFixed(1)); profDot.setAttribute('cy', cy.toFixed(1)); profDot.setAttribute('opacity', '1');
        const [mx, my] = proj(pt.lon, pt.lat);
        profileCursorDot.setAttribute('cx', mx.toFixed(1)); profileCursorDot.setAttribute('cy', my.toFixed(1)); profileCursorDot.setAttribute('opacity', '1');
        if (profileHoverInfo) {
          const elevLabel = pt.elev >= 0 ? `+${Math.round(pt.elev).toLocaleString('nl-NL')} m` : `${Math.round(pt.elev).toLocaleString('nl-NL')} m (onder zeeniveau)`;
          profileHoverInfo.textContent = `${Math.round(pt.km).toLocaleString('nl-NL')} km · ${formatCoordNl(pt.lon, pt.lat)} · Hoogte: ${elevLabel}`;
        }
      });
      profHit.addEventListener('pointerleave', () => {
        profCross.setAttribute('opacity', '0'); profDot.setAttribute('opacity', '0'); profileCursorDot.setAttribute('opacity', '0');
        if (profileHoverInfo) profileHoverInfo.textContent = 'Beweeg over het hoogteprofiel om de hoogte in meters en positie op de kaart te zien.';
      });
    }

    function setProfileActive(active) {
      profileState.active = active;
      profileState.pendingFirstClick = null;
      if (profileToggleBtn) { profileToggleBtn.classList.toggle('is-active', active); profileToggleBtn.setAttribute('aria-pressed', String(active)); }
      if (profilePanel) profilePanel.classList.toggle('is-hidden', !active);
      svgEl.classList.toggle('is-profile-picking', active);
      if (mapModeHintEl) mapModeHintEl.classList.toggle('is-hidden', !active);
      updatePannableClass();
      if (active) renderElevationProfile(); else updateProfileMapLine();
      syncLayerUI();
    }

    function applyProfilePreset(presetKey) {
      const p = PROFILE_PRESETS[presetKey];
      if (!p) return;
      profileState.pointA = p.a; profileState.pointB = p.b; profileState.label = p.title; profileState.pendingFirstClick = null;
      if (profilePresetsWrap) profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => b.classList.toggle('is-active', b.dataset.profilePreset === presetKey));
      if (profileInstruction) profileInstruction.textContent = 'Klik op 2 punten op de kaart voor een eigen doorsnede, of kies een voorbeeldtraject.';
      setProfileActive(true);
    }

    function applyCustomProfile(custom) {
      if (!custom) return;
      profileState.pointA = custom.a; profileState.pointB = custom.b; profileState.label = custom.title; profileState.pendingFirstClick = null;
      if (profilePresetsWrap) profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => b.classList.remove('is-active'));
      if (profileInstruction) profileInstruction.textContent = 'Voorbeelddoorsnede geladen. Klik op 2 punten op de kaart voor een eigen traject.';
      setProfileActive(true);
    }

    if (profileToggleBtn && profilePanel) profileToggleBtn.addEventListener('click', () => setProfileActive(!profileState.active));
    if (profilePresetsWrap) profilePresetsWrap.addEventListener('click', (e) => { const btn = e.target.closest('[data-profile-preset]'); if (btn) applyProfilePreset(btn.dataset.profilePreset); });

    svgEl.addEventListener('click', (e) => {
      if (!profileState.active || suppressNextClick) return;
      const [mx, my] = svgClientToMapXY(e.clientX, e.clientY);
      const [lon, lat] = unproj(mx, my);
      if (!profileState.pendingFirstClick) {
        profileState.pendingFirstClick = [lon, lat];
        profileState.pointA = [lon, lat]; profileState.pointB = [lon, lat];
        updateProfileMapLine();
        if (profileInstruction) profileInstruction.textContent = `Punt A geplaatst (${formatCoordNl(lon, lat)}). Klik nu op punt B op de kaart.`;
      } else {
        profileState.pointA = profileState.pendingFirstClick; profileState.pointB = [lon, lat]; profileState.pendingFirstClick = null;
        profileState.label = `Eigen doorsnede (${formatCoordNl(profileState.pointA[0], profileState.pointA[1])} → ${formatCoordNl(lon, lat)})`;
        if (profilePresetsWrap) profilePresetsWrap.querySelectorAll('[data-profile-preset]').forEach((b) => b.classList.remove('is-active'));
        if (profileInstruction) profileInstruction.textContent = 'Eigen doorsnede getekend. Klik opnieuw op 2 punten voor een nieuw traject.';
        renderElevationProfile();
      }
    });

    // ========================================================================
    // Legenda's: Reliëf, Klimaat, Gedeelde Choropleet & Totale bevolking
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
        const url = getIsolatedBandUrl(bandObj);
        if (url) { reliefIsolatedImg.setAttribute('href', url); svgEl.classList.add('has-relief-focus'); }
      }
      if (reliefLegendInfo && bandObj) reliefLegendInfo.textContent = `${bandObj.name} (${bandObj.code}): ${bandObj.info}`;
      if (reliefDetailSwatch && bandObj) reliefDetailSwatch.style.background = bandObj.color;
      if (reliefResetBtn) reliefResetBtn.classList.toggle('is-hidden', !lockedReliefId);
    }
    if (reliefResetBtn) reliefResetBtn.addEventListener('click', () => { lockedReliefId = null; reliefLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active')); setReliefFocus(null); });
    if (reliefLegendGrid) {
      reliefLegendGrid.innerHTML = RELIEF_BANDS.map((z) => `<button type="button" class="legend-item-btn" data-legend-relief="${z.id}"><span class="legend-swatch-box" style="background:${z.color};"></span><span class="legend-item-text"><span class="legend-item-name">${z.name}</span><span class="legend-item-code">${z.code}</span></span></button>`).join('');
      reliefLegendGrid.querySelectorAll('[data-legend-relief]').forEach((btn) => {
        const zId = btn.dataset.legendRelief;
        btn.addEventListener('pointerenter', () => { if (!lockedReliefId) setReliefFocus(zId); });
        btn.addEventListener('pointerleave', () => { if (!lockedReliefId) setReliefFocus(null); });
        btn.addEventListener('click', () => { lockedReliefId = lockedReliefId === zId ? null : zId; reliefLegendGrid.querySelectorAll('[data-legend-relief]').forEach((b) => b.classList.toggle('is-active', b.dataset.legendRelief === lockedReliefId)); setReliefFocus(lockedReliefId); });
      });
    }

    const defaultClimatePrompt = 'Klik op een klimaatzone om alleen die zone op de wereldkaart uit te lichten.';
    function setClimateFocus(zoneId) {
      if (!zoneId) {
        svgEl.classList.remove('has-climate-focus');
        if (climateLegendInfo) climateLegendInfo.textContent = defaultClimatePrompt;
        if (climateDetailSwatch) climateDetailSwatch.style.background = '#1f4539';
        if (climateResetBtn) climateResetBtn.classList.add('is-hidden');
        return;
      }
      const zone = CLIMATE_ZONES.find((z) => z.id === zoneId);
      if (zone && climateIsolatedImg && climateGrid.ready) {
        const url = getIsolatedClimateUrl(zone);
        if (url) { climateIsolatedImg.setAttribute('href', url); svgEl.classList.add('has-climate-focus'); }
      }
      if (climateLegendInfo && zone) climateLegendInfo.textContent = `${zone.name} (${zone.code}): ${zone.info}`;
      if (climateDetailSwatch && zone) climateDetailSwatch.style.background = zone.color;
      if (climateResetBtn) climateResetBtn.classList.toggle('is-hidden', !lockedClimateId);
    }
    if (climateResetBtn) climateResetBtn.addEventListener('click', () => { lockedClimateId = null; climateLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active')); setClimateFocus(null); });
    if (climateLegendGrid) {
      const order = ['poolklimaat', 'toendra', 'land', 'zeeklimaat', 'mediterraans', 'steppe', 'woestijn', 'savanne', 'tropisch-regenwoud', 'hooggebergte'];
      climateLegendGrid.innerHTML = order.map((id) => CLIMATE_ZONES.find((z) => z.id === id)).filter(Boolean).map((z) => `<button type="button" class="legend-item-btn" data-legend-climate="${z.id}"><span class="legend-swatch-box" style="background:${z.color};"></span><span class="legend-item-text"><span class="legend-item-name">${z.name}</span><span class="legend-item-code">${z.code.split(' · ')[0]}</span></span></button>`).join('');
      climateLegendGrid.querySelectorAll('[data-legend-climate]').forEach((btn) => {
        const zId = btn.dataset.legendClimate;
        btn.addEventListener('pointerenter', () => { if (!lockedClimateId) setClimateFocus(zId); });
        btn.addEventListener('pointerleave', () => { if (!lockedClimateId) setClimateFocus(null); });
        btn.addEventListener('click', () => { lockedClimateId = lockedClimateId === zId ? null : zId; climateLegendGrid.querySelectorAll('[data-legend-climate]').forEach((b) => b.classList.toggle('is-active', b.dataset.legendClimate === lockedClimateId)); setClimateFocus(lockedClimateId); });
      });
    }

    // Gedeelde choropleet-engine voor density, urban, life, growth, fertility
    function setChoroFocus(classId) {
      const paths = svgEl.querySelectorAll('.density-country');
      const theme = CHOROPLETH_THEMES[activeBaseLayer] || CHOROPLETH_THEMES.density;
      if (!classId) {
        svgEl.classList.remove('has-density-focus');
        paths.forEach((p) => p.classList.remove('is-density-match'));
        if (choroLegendInfo) choroLegendInfo.textContent = theme.defaultPrompt;
        if (choroDetailSwatch) choroDetailSwatch.style.background = theme.defaultSwatch;
        if (choroResetBtn) choroResetBtn.classList.add('is-hidden');
        return;
      }
      const cls = theme.classes.find((c) => c.id === classId);
      svgEl.classList.add('has-density-focus');
      paths.forEach((p) => p.classList.toggle('is-density-match', p.dataset.activeClass === classId));
      if (choroLegendInfo && cls) choroLegendInfo.textContent = `${cls.name} (${cls.range}): ${cls.info}`;
      if (choroDetailSwatch && cls) choroDetailSwatch.style.background = cls.color;
      if (choroResetBtn) choroResetBtn.classList.toggle('is-hidden', !lockedChoroId);
    }

    function applyChoroplethTheme(themeKey) {
      const theme = CHOROPLETH_THEMES[themeKey];
      if (!theme || !choroLayerGroup) return;
      lockedChoroId = null;

      choroLayerGroup.querySelectorAll('.density-country').forEach((path) => {
        const c = countryByIso.get(path.dataset.iso3);
        const val = c ? c[theme.field] : null;
        const yr = c && theme.yearField ? c[theme.yearField] : '';
        const cls = classifyByTheme(theme, val);
        path.setAttribute('fill', cls ? cls.color : '#D6D4CC');
        path.dataset.activeClass = cls ? cls.id : 'geen-data';
        path.dataset.activeVal = (val === null || val === undefined) ? '' : String(val);
        path.dataset.activeYear = yr ? String(yr) : '';
      });

      if (choroLegendTitle) choroLegendTitle.textContent = theme.legendTitle;
      if (choroLegendGrid) {
        choroLegendGrid.innerHTML = theme.classes.map((c) => `
          <button type="button" class="legend-item-btn" data-legend-choro="${c.id}">
            <span class="legend-swatch-box" style="background:${c.color};"></span>
            <span class="legend-item-text">
              <span class="legend-item-name">${c.name}</span>
              <span class="legend-item-code">${c.range}</span>
            </span>
          </button>
        `).join('');

        choroLegendGrid.querySelectorAll('[data-legend-choro]').forEach((btn) => {
          const cId = btn.dataset.legendChoro;
          btn.addEventListener('pointerenter', () => { if (!lockedChoroId) setChoroFocus(cId); });
          btn.addEventListener('pointerleave', () => { if (!lockedChoroId) setChoroFocus(null); });
          btn.addEventListener('click', () => {
            lockedChoroId = lockedChoroId === cId ? null : cId;
            choroLegendGrid.querySelectorAll('[data-legend-choro]').forEach((b) => b.classList.toggle('is-active', b.dataset.legendChoro === lockedChoroId));
            setChoroFocus(lockedChoroId);
          });
        });
      }
      setChoroFocus(null);
    }

    if (choroResetBtn) {
      choroResetBtn.addEventListener('click', () => {
        lockedChoroId = null;
        if (choroLegendGrid) choroLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
        setChoroFocus(null);
      });
    }

    // Totale bevolking legenda
    const defaultPopPrompt = 'Klik op een klasse om landen van die grootte uit te lichten. Voor absolute aantallen gebruiken we cirkels in plaats van vlakkleuren, zodat grote maar lege landen (zoals Canada of Australië) niet onterecht drukker lijken dan kleine, drukbevolkte landen (zoals Bangladesh of Nederland).';
    function setPopFocus(classId) {
      const bubbles = svgEl.querySelectorAll('.pop-bubble');
      const countries = svgEl.querySelectorAll('.pop-country');
      if (!classId) {
        svgEl.classList.remove('has-pop-focus');
        bubbles.forEach((b) => b.classList.remove('is-pop-match'));
        countries.forEach((p) => p.classList.remove('is-pop-match'));
        if (popLegendInfo) popLegendInfo.textContent = defaultPopPrompt;
        if (popDetailSwatch) popDetailSwatch.style.background = '#297364';
        if (popResetBtn) popResetBtn.classList.add('is-hidden');
        return;
      }
      const cls = POP_CLASSES.find((c) => c.id === classId);
      svgEl.classList.add('has-pop-focus');
      bubbles.forEach((b) => b.classList.toggle('is-pop-match', b.dataset.popClass === classId));
      countries.forEach((p) => p.classList.toggle('is-pop-match', p.dataset.popClass === classId));
      if (popLegendInfo && cls) popLegendInfo.textContent = `${cls.name} (${cls.range}): ${cls.info}`;
      if (popDetailSwatch && cls) popDetailSwatch.style.background = cls.color;
      if (popResetBtn) popResetBtn.classList.toggle('is-hidden', !lockedPopId);
    }
    if (popResetBtn) popResetBtn.addEventListener('click', () => { lockedPopId = null; popLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active')); setPopFocus(null); });
    if (popLegendGrid) {
      popLegendGrid.innerHTML = POP_CLASSES.map((c) => `<button type="button" class="legend-item-btn" data-legend-pop="${c.id}"><span class="legend-dot-wrap" aria-hidden="true"><span class="legend-dot-swatch" style="width:${c.dotPx}px;height:${c.dotPx}px;background:${c.color};"></span></span><span class="legend-item-text"><span class="legend-item-name">${c.name}</span><span class="legend-item-code">${c.range}</span></span></button>`).join('');
      popLegendGrid.querySelectorAll('[data-legend-pop]').forEach((btn) => {
        const cId = btn.dataset.legendPop;
        btn.addEventListener('pointerenter', () => { if (!lockedPopId) setPopFocus(cId); });
        btn.addEventListener('pointerleave', () => { if (!lockedPopId) setPopFocus(null); });
        btn.addEventListener('click', () => { lockedPopId = lockedPopId === cId ? null : cId; popLegendGrid.querySelectorAll('[data-legend-pop]').forEach((b) => b.classList.toggle('is-active', b.dataset.legendPop === lockedPopId)); setPopFocus(lockedPopId); });
      });
    }

    // ========================================================================
    // Dynamische symboollegenda in de kaartonderbalk
    // ========================================================================
    function renderOverlayLegend() {
      if (!overlayLegendEl) return;
      const items = [];
      if (overlays.plates) items.push('<span class="legend-entry"><span class="legend-swatch swatch-plate"></span>Plaatgrens</span>');
      if (overlays.currents) {
        items.push('<span class="legend-entry"><span class="legend-swatch swatch-warm-current"></span>Warme stroom</span>');
        items.push('<span class="legend-entry"><span class="legend-swatch swatch-cold-current"></span>Koude stroom</span>');
      }
      if (overlays.hazards) {
        items.push('<span class="legend-entry"><span class="legend-swatch swatch-volcano"></span>Vulkaan</span>');
        items.push('<span class="legend-entry"><span class="legend-swatch swatch-quake"></span>Aardbeving</span>');
      }
      if (overlays.capitals) items.push('<span class="legend-entry"><span class="legend-swatch swatch-capital"></span>Hoofdstad</span>');
      if (overlays.timezones) items.push('<span class="legend-entry"><span class="legend-swatch swatch-tz"></span>Tijdzone (UTC)</span>');
      if (overlays.hydro) items.push('<span class="legend-entry"><span class="legend-swatch swatch-river"></span>Rivier / meer</span>');
      if (overlays.peaks) items.push('<span class="legend-entry"><span class="legend-swatch swatch-peak"></span>Bergtop</span>');
      overlayLegendEl.innerHTML = items.join('');
    }

    // ========================================================================
    // Basislaag, Overlays, Chips, Popover & Presets
    // ========================================================================
    function setOverlayVisible(overlayName, visible) {
      overlays[overlayName] = visible;
      svgEl.querySelectorAll(`[data-layer-group="${overlayName}"]`).forEach((g) => {
        g.classList.toggle('is-layer-hidden', !visible);
      });
      if (overlayName === 'plates') svgEl.classList.toggle('has-plates-active', visible);
      renderOverlayLegend();
      syncLayerUI();
    }

    function setBaseLayer(layerName, options = {}) {
      activeBaseLayer = layerName;
      const isChoro = isChoroplethLayer(layerName);

      svgEl.querySelector('[data-layer-group="relief"]').classList.toggle('is-layer-hidden', layerName !== 'relief');
      svgEl.querySelector('[data-layer-group="climate"]').classList.toggle('is-layer-hidden', layerName !== 'climate');
      if (choroLayerGroup) choroLayerGroup.classList.toggle('is-layer-hidden', !isChoro);
      svgEl.querySelector('[data-layer-group="population"]').classList.toggle('is-layer-hidden', layerName !== 'population');

      if (reliefLegendPanel) reliefLegendPanel.classList.toggle('is-hidden', layerName !== 'relief');
      if (climateLegendPanel) climateLegendPanel.classList.toggle('is-hidden', layerName !== 'climate');
      if (choroLegendPanel) choroLegendPanel.classList.toggle('is-hidden', !isChoro);
      if (popLegendPanel) popLegendPanel.classList.toggle('is-hidden', layerName !== 'population');

      clearHoveredPopBubble();

      if (isChoro) {
        applyChoroplethTheme(layerName);
      } else {
        lockedChoroId = null;
        svgEl.classList.remove('has-density-focus');
        svgEl.querySelectorAll('.density-country').forEach((p) => p.classList.remove('is-density-match'));
      }
      if (layerName !== 'relief') {
        lockedReliefId = null; setReliefFocus(null);
        if (reliefLegendGrid) reliefLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
      }
      if (layerName !== 'climate') {
        lockedClimateId = null; setClimateFocus(null);
        if (climateLegendGrid) climateLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
      }
      if (layerName !== 'population') {
        lockedPopId = null; setPopFocus(null);
        if (popLegendGrid) popLegendGrid.querySelectorAll('.legend-item-btn').forEach((b) => b.classList.remove('is-active'));
      }

      if (!options.preservePeaks) {
        if (isChoro || layerName === 'population') setOverlayVisible('peaks', false);
        else if (layerName === 'relief') setOverlayVisible('peaks', true);
      }

      if (projectionNoteEl) projectionNoteEl.textContent = getDefaultFooterText();
      syncLayerUI();
    }

    function syncLayerUI() {
      document.querySelectorAll('[data-base-layer]').forEach((btn) => {
        const active = btn.dataset.baseLayer === activeBaseLayer;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
      });
      document.querySelectorAll('[data-overlay-layer]').forEach((btn) => {
        const active = Boolean(overlays[btn.dataset.overlayLayer]);
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      const chips = [];
      if (activeBaseLayer !== 'none' && BASE_LAYER_META[activeBaseLayer]) {
        chips.push({ kind: 'base', id: activeBaseLayer, label: BASE_LAYER_META[activeBaseLayer].label });
      }
      CHIP_OVERLAY_ORDER.forEach((k) => {
        if (overlays[k] && OVERLAY_META[k]) chips.push({ kind: 'overlay', id: k, label: OVERLAY_META[k].label });
      });
      if (profileState.active) chips.push({ kind: 'profile', id: 'profile', label: 'Hoogteprofiel' });

      if (layersCountEl) {
        let count = activeBaseLayer === 'none' ? 0 : 1;
        Object.keys(overlays).forEach((k) => { if (overlays[k]) count++; });
        if (profileState.active) count++;
        layersCountEl.textContent = String(count);
      }

      if (activeChipsEl) {
        const maxVisible = 3;
        const visibleChips = chips.slice(0, maxVisible);
        const hiddenCount = chips.length - visibleChips.length;
        let html = visibleChips.map((ch) => `
          <button type="button" class="wm-chip ${ch.kind === 'profile' ? 'is-profile' : ''}"
                  data-remove-chip="${ch.kind}:${ch.id}" aria-label="Verberg laag ${escapeAttr(ch.label)}">
            <span>${ch.label}</span>
            <span class="wm-chip-x" aria-hidden="true">&times;</span>
          </button>
        `).join('');
        if (hiddenCount > 0) {
          html += `<span class="wm-chip" style="cursor:default;opacity:0.85;">+${hiddenCount} meer</span>`;
        }
        activeChipsEl.innerHTML = html;
      }
    }

    if (activeChipsEl) {
      activeChipsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-remove-chip]');
        if (!btn) return;
        const [kind, id] = btn.dataset.removeChip.split(':');
        if (kind === 'base') setBaseLayer('none');
        else if (kind === 'overlay') setOverlayVisible(id, false);
        else if (kind === 'profile') setProfileActive(false);
      });
    }

    function setPopoverOpen(open) {
      popoverOpen = open;
      if (layersPopover) layersPopover.classList.toggle('is-hidden', !open);
      if (layersMenuBtn) layersMenuBtn.setAttribute('aria-expanded', String(open));
    }

    if (layersMenuBtn && layersPopover) {
      layersMenuBtn.addEventListener('click', (e) => { e.stopPropagation(); setPopoverOpen(!popoverOpen); });
      document.addEventListener('click', (e) => {
        if (popoverOpen && !layersPopover.contains(e.target) && !layersMenuBtn.contains(e.target)) setPopoverOpen(false);
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popoverOpen) { setPopoverOpen(false); layersMenuBtn.focus(); }
      });
    }

    document.querySelectorAll('[data-base-layer]').forEach((btn) => {
      btn.addEventListener('click', () => setBaseLayer(btn.dataset.baseLayer));
    });
    document.querySelectorAll('[data-overlay-layer]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.overlayLayer;
        setOverlayVisible(name, !overlays[name]);
      });
    });

    function clearAllOptionalOverlays() {
      ['plates', 'currents', 'hazards', 'hydro', 'peaks', 'physlabels', 'countrylabels', 'capitals', 'timezones'].forEach((k) => {
        setOverlayVisible(k, false);
      });
      setProfileActive(false);
    }

    document.querySelectorAll('[data-layer-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.layerPreset;
        clearAllOptionalOverlays();
        if (preset === 'relief-plates') {
          setBaseLayer('relief', { preservePeaks: true });
          setOverlayVisible('plates', true); setOverlayVisible('hydro', true); setOverlayVisible('peaks', true); setOverlayVisible('graticule', true);
        } else if (preset === 'climate-currents') {
          setBaseLayer('climate', { preservePeaks: true });
          setOverlayVisible('currents', true); setOverlayVisible('graticule', true);
        } else if (preset === 'ring-of-fire') {
          setBaseLayer('relief', { preservePeaks: true });
          setOverlayVisible('plates', true); setOverlayVisible('hazards', true); setOverlayVisible('graticule', true);
        } else if (preset === 'density') {
          setBaseLayer('density', { preservePeaks: true });
          setOverlayVisible('graticule', true);
        } else if (preset === 'population') {
          setBaseLayer('population', { preservePeaks: true });
          setOverlayVisible('graticule', true);
        } else if (preset === 'wellbeing') {
          setBaseLayer('life', { preservePeaks: true });
          setOverlayVisible('graticule', true);
        } else if (preset === 'topography') {
          setBaseLayer('none', { preservePeaks: true });
          setOverlayVisible('hydro', true); setOverlayVisible('physlabels', true);
          setOverlayVisible('countrylabels', true); setOverlayVisible('capitals', true); setOverlayVisible('graticule', true);
        }
        setPopoverOpen(false);
      });
    });

    // ========================================================================
    // Continent-info sectie onder de kaart
    // ========================================================================
    function renderContinentDrawer(continent) {
      const statsMarkup = continent.stats.map((st) => `
        <div class="stat-tile">
          <span class="stat-label">${st.label}</span>
          <span class="stat-value">${st.value}</span>
        </div>
      `).join('');

      const quickContinentsMarkup = continent.id === 'all'
        ? `
          <div class="quick-continents-wrap">
            <h3 class="quick-continents-title">Zoom naar continent</h3>
            <div class="quick-continents-grid">
              ${CONTINENTS.filter((c) => c.id !== 'all').map((c) => `
                <button type="button" class="quick-continent-btn" data-jump-continent="${c.id}">
                  <span>${c.name}</span><span class="quick-continent-arrow" aria-hidden="true">&rarr;</span>
                </button>
              `).join('')}
            </div>
          </div>
        `
        : '';

      const resetActionMarkup = continent.id !== 'all'
        ? `<button type="button" class="drawer-btn-secondary" id="drawerResetWorldBtn">&larr; Hele wereld</button>`
        : '';

      drawerEl.innerHTML = `
        <div class="drawer-top-grid">
          <div class="drawer-header">
            <span class="drawer-kicker">${continent.kicker}</span>
            <h2 class="drawer-title">${continent.name}</h2>
            <p class="drawer-subtitle">${continent.subtitle}</p>
            <p class="drawer-desc">${continent.description}</p>
          </div>
          <div class="drawer-top-right">
            <div class="stats-grid">${statsMarkup}</div>
            <div class="drawer-actions-row">
              <button type="button" class="drawer-btn-primary" id="drawerProfileBtn">${continent.profileBtnLabel}</button>
              ${resetActionMarkup}
            </div>
          </div>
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
          <div class="theme-fact-card">
            <div class="theme-fact-head">
              <span class="theme-fact-title">Bevolking &amp; dichtheid</span>
              <span class="theme-fact-actions">
                <button type="button" class="theme-layer-btn" data-focus-layer="density">Dichtheid</button>
                <button type="button" class="theme-layer-btn" data-focus-layer="population">Aantal</button>
              </span>
            </div>
            <p class="theme-fact-body">${continent.densityInfo}</p>
          </div>
        </div>

        ${quickContinentsMarkup}
      `;

      drawerEl.querySelectorAll('[data-focus-layer]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = btn.dataset.focusLayer;
          if (target === 'plates') setOverlayVisible('plates', true);
          else setBaseLayer(target);
          if (mapFrame) mapFrame.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      drawerEl.querySelectorAll('[data-jump-continent]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectContinent(btn.dataset.jumpContinent);
          if (mapFrame) mapFrame.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      const drawerProfileBtn = document.getElementById('drawerProfileBtn');
      if (drawerProfileBtn) {
        drawerProfileBtn.addEventListener('click', () => {
          if (continent.profilePreset) applyProfilePreset(continent.profilePreset);
          else if (continent.customProfile) applyCustomProfile(continent.customProfile);
          if (profilePanel) profilePanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
      const drawerResetBtn = document.getElementById('drawerResetWorldBtn');
      if (drawerResetBtn) {
        drawerResetBtn.addEventListener('click', () => {
          selectContinent('all');
          if (mapFrame) mapFrame.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }

    function selectContinent(continentId) {
      activeContinentId = continentId;
      const continent = CONTINENTS.find((c) => c.id === continentId) || CONTINENTS[0];
      animateViewBox(REAL_VIEWBOXES[continentId] || [0, 0, 1000, 500]);
      if (viewStatusEl) viewStatusEl.textContent = continentId === 'all' ? 'Wereldwijd overzicht' : continent.name;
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
        g.classList.toggle('is-dimmed', continentId !== 'all' && g.dataset.dimContinent !== continentId);
      });
      renderContinentDrawer(continent);
    }

    tabsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-continent]');
      if (btn) selectContinent(btn.dataset.continent);
    });

    svgEl.querySelectorAll('.map-continent-group').forEach((g) => {
      const activate = () => {
        if (profileState.active || suppressNextClick) return;
        const targetId = g.dataset.continent;
        selectContinent(targetId === activeContinentId ? 'all' : targetId);
      };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); } });
    });

    svgEl.querySelectorAll('.density-country').forEach((path) => {
      path.addEventListener('click', () => {
        if (profileState.active || suppressNextClick || !isChoroplethLayer(activeBaseLayer)) return;
        const targetContinent = path.dataset.continent;
        if (!targetContinent || targetContinent === 'all') return;
        selectContinent(targetContinent === activeContinentId ? 'all' : targetContinent);
      });
    });

    svgEl.querySelectorAll('.pop-country, .pop-bubble').forEach((el) => {
      el.addEventListener('click', () => {
        if (profileState.active || suppressNextClick || activeBaseLayer !== 'population') return;
        const targetContinent = el.dataset.continent;
        if (!targetContinent || targetContinent === 'all') return;
        selectContinent(targetContinent === activeContinentId ? 'all' : targetContinent);
      });
    });

    if (resetBtn) resetBtn.addEventListener('click', () => selectContinent('all'));

    // Beginstand: Reliëf + Plaatgrenzen + Rivieren + Bergtoppen + Breedtegraden
    setBaseLayer('relief', { preservePeaks: true });
    setOverlayVisible('plates', true);
    setOverlayVisible('hydro', true);
    setOverlayVisible('peaks', true);
    setOverlayVisible('graticule', true);
    renderOverlayLegend();
    selectContinent('all');
    setTimeout(updateScaleBar, 50);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
