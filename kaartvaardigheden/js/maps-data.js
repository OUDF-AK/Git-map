/* ==========================================================================
   OPEN-DATA KAARTEN & LESSTOF — Kaartvaardigheden (ak-oudf.nl)
   100% eigen en open bronnen:
   - Natural Earth (Public Domain) via ../wereldkaart/js/world-geo.js
   - CBS-gebaseerde relatieve provinciecijfers (afgeronde richtwaarden 2024)
   - Eigen vereenvoudigde vectorcartografie (Nederland, Bergwijk & mini-SVG's)
   ========================================================================== */

(function () {
  'use strict';

  function proj(lon, lat) {
    return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
  }

  function pStr(lon, lat) {
    const p = proj(lon, lat);
    return p[0].toFixed(1) + ',' + p[1].toFixed(1);
  }

  function polyPath(points) {
    return points
      .map(function (pt, idx) {
        return (idx === 0 ? 'M' : 'L') + pStr(pt[0], pt[1]);
      })
      .join('') + 'Z';
  }

  function getWorldPaths() {
    return window.GEO_WORLD_PATHS || {};
  }

  function getWorldHydro() {
    return window.GEO_WORLD_HYDRO || { rivers: [], lakes: [] };
  }

  // --------------------------------------------------------------------------
  // 1. EIGEN VEREENVOUDIGDE SVG-GEOMETRIE VAN NEDERLAND (12 provincies)
  //    viewBox="0 0 420 480"  |  1 cm = 14 px  (op schaal 1 : 2.500.000 ≈ 35 km/14px)
  //    Voor de liniaal-oefening op NL is exact gekalibreerd: 22 px = 1 cm = 25 km
  // --------------------------------------------------------------------------
  const NL_PROVINCES = [
    {
      id: 'gr',
      name: 'Groningen',
      capital: 'Groningen',
      capPos: [302, 82],
      density: 260,
      napClass: 'overgang',
      napLabel: 'Deels onder, deels boven NAP (−1 tot +10 m)',
      grid: 'E1',
      d: 'M252,58 L286,44 L334,42 L352,66 L358,100 L330,114 L300,112 L274,104 L256,88 Z'
    },
    {
      id: 'fr',
      name: 'Friesland',
      capital: 'Leeuwarden',
      capPos: [216, 78],
      density: 197,
      napClass: 'laag',
      napLabel: 'Laag-Nederland (−2 tot +1 m NAP)',
      grid: 'C1',
      d: 'M186,62 L222,48 L252,58 L256,88 L266,120 L248,136 L216,136 L184,124 L172,102 Z'
    },
    {
      id: 'dr',
      name: 'Drenthe',
      capital: 'Assen',
      capPos: [296, 128],
      density: 190,
      napClass: 'hoog',
      napLabel: 'Hoog-Nederland (+5 tot +30 m NAP)',
      grid: 'E2',
      d: 'M256,88 L274,104 L300,112 L330,114 L338,144 L322,166 L278,166 L252,150 L248,136 L266,120 Z'
    },
    {
      id: 'ov',
      name: 'Overijssel',
      capital: 'Zwolle',
      capPos: [256, 186],
      density: 356,
      napClass: 'hoog',
      napLabel: 'Hoog-Nederland (+2 tot +80 m NAP)',
      grid: 'E2',
      d: 'M248,150 L278,166 L322,166 L338,176 L342,208 L314,228 L272,226 L246,214 L232,190 L238,166 Z'
    },
    {
      id: 'fl',
      name: 'Flevoland',
      capital: 'Lelystad',
      capPos: [198, 174],
      density: 317,
      napClass: 'laag',
      napLabel: 'Laag-Nederland (−6 tot −2 m NAP, polder)',
      grid: 'C2',
      d: 'M216,136 L248,136 L248,150 L238,166 L232,190 L216,204 L182,198 L178,174 L194,154 Z'
    },
    {
      id: 'nh',
      name: 'Noord-Holland',
      capital: 'Haarlem',
      capPos: [122, 188],
      density: 1110,
      napClass: 'laag',
      napLabel: 'Laag-Nederland (−5 tot +1 m NAP, duinen hoger)',
      grid: 'B2',
      d: 'M122,94 L148,96 L154,126 L160,154 L162,188 L156,210 L132,216 L112,210 L108,180 L114,138 Z'
    },
    {
      id: 'ut',
      name: 'Utrecht',
      capital: 'Utrecht',
      capPos: [176, 232],
      density: 924,
      napClass: 'overgang',
      napLabel: 'Overgang (west −2 m, Utrechtse Heuvelrug +69 m)',
      grid: 'C3',
      d: 'M156,210 L182,198 L208,214 L212,240 L190,256 L158,252 L146,232 Z'
    },
    {
      id: 'ge',
      name: 'Gelderland',
      capital: 'Arnhem',
      capPos: [252, 248],
      density: 430,
      napClass: 'hoog',
      napLabel: 'Hoog-Nederland (Veluwe +110 m, rivieren +5 m)',
      grid: 'D3',
      d: 'M208,214 L232,190 L246,214 L272,226 L314,228 L330,256 L310,278 L272,282 L238,274 L198,272 L190,256 L212,240 Z'
    },
    {
      id: 'zh',
      name: 'Zuid-Holland',
      capital: 'Den Haag',
      capPos: [106, 244],
      density: 1416,
      napClass: 'laag',
      napLabel: 'Laag-Nederland (−6 tot +1 m NAP)',
      grid: 'B3',
      d: 'M112,210 L132,216 L146,232 L158,252 L156,274 L132,288 L98,288 L76,272 L92,240 Z'
    },
    {
      id: 'ze',
      name: 'Zeeland',
      capital: 'Middelburg',
      capPos: [68, 326],
      density: 221,
      napClass: 'laag',
      napLabel: 'Laag-Nederland (−2 tot +2 m NAP)',
      grid: 'A3',
      d: 'M76,288 L112,292 L120,318 L116,346 L86,356 L46,350 L48,324 L64,306 Z'
    },
    {
      id: 'nb',
      name: 'Noord-Brabant',
      capital: '’s-Hertogenbosch',
      capPos: [192, 306],
      density: 534,
      napClass: 'hoog',
      napLabel: 'Hoog-Nederland (+5 tot +35 m NAP)',
      grid: 'C4',
      d: 'M116,306 L132,288 L156,274 L198,272 L238,274 L256,302 L248,332 L212,350 L158,348 L120,336 Z'
    },
    {
      id: 'li',
      name: 'Limburg',
      capital: 'Maastricht',
      capPos: [256, 422],
      density: 525,
      napClass: 'hoog',
      napLabel: 'Hoog-Nederland (+15 tot +322 m NAP)',
      grid: 'D4',
      d: 'M256,302 L272,282 L286,296 L284,332 L278,366 L286,404 L274,436 L246,434 L240,400 L248,366 L248,332 Z'
    }
  ];

  const NL_CITIES = [
    { id: 'amsterdam', name: 'Amsterdam', x: 142, y: 194, grid: 'B2', note: 'Hoofdstad · Randstad' },
    { id: 'rotterdam', name: 'Rotterdam', x: 112, y: 266, grid: 'B3', note: 'Grote havenstad aan de Nieuwe Maas' },
    { id: 'utrecht', name: 'Utrecht', x: 176, y: 232, grid: 'C3', note: 'Centraal knooppunt van spoor en wegen' },
    { id: 'groningen', name: 'Groningen', x: 302, y: 82, grid: 'E1', note: 'Grootste stad van Noord-Nederland' },
    { id: 'zwolle', name: 'Zwolle', x: 256, y: 186, grid: 'D2', note: 'Hoofdstad van Overijssel aan de IJssel' },
    { id: 'eindhoven', name: 'Eindhoven', x: 208, y: 332, grid: 'C4', note: 'Technologiestad in Zuidoost-Brabant' },
    { id: 'middelburg', name: 'Middelburg', x: 68, y: 326, grid: 'A3', note: 'Hoofdstad van Zeeland op Walcheren' },
    { id: 'maastricht', name: 'Maastricht', x: 256, y: 422, grid: 'D4', note: 'Zuidelijkste provinciehoofdstad aan de Maas' }
  ];

  function densityColor(val) {
    if (val < 250) return '#e7f0c3';
    if (val < 500) return '#f5cb75';
    if (val < 1000) return '#e88b43';
    return '#a8422b';
  }

  function napColor(cls) {
    if (cls === 'laag') return '#7cb0cc';
    if (cls === 'overgang') return '#d4e2a8';
    return '#c99b63';
  }

  function renderNorthArrow(x, y, scale, interactiveAttrs) {
    const s = scale || 1;
    return (
      '<g class="map-el" data-element="noordpijl" ' + (interactiveAttrs || '') +
      ' transform="translate(' + x + ',' + y + ') scale(' + s + ')">' +
      '<rect x="-20" y="-26" width="40" height="54" rx="8" fill="#fcfaf5" fill-opacity="0.93" stroke="rgba(22,37,33,0.28)" stroke-width="1"/>' +
      '<polygon points="0,-16 8,8 0,3 -8,8" fill="#1f4539"/>' +
      '<polygon points="0,-16 8,8 0,3" fill="#d97706"/>' +
      '<text x="0" y="21" text-anchor="middle" font-size="11" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">N</text>' +
      '</g>'
    );
  }

  function renderScaleBar(x, y, barW, labelText, subText, interactiveAttrs) {
    const half = barW / 2;
    const boxW = Math.max(barW + 26, 130);
    return (
      '<g class="map-el" data-element="schaal" ' + (interactiveAttrs || '') +
      ' transform="translate(' + x + ',' + y + ')">' +
      '<rect x="0" y="0" width="' + boxW + '" height="44" rx="8" fill="#fcfaf5" fill-opacity="0.95" stroke="rgba(22,37,33,0.28)" stroke-width="1"/>' +
      '<text x="12" y="15" font-size="9.5" font-weight="700" fill="#162521" font-family="IBM Plex Mono, monospace">' + subText + '</text>' +
      '<rect x="12" y="21" width="' + half + '" height="7" fill="#1f4539" stroke="#162521" stroke-width="0.7"/>' +
      '<rect x="' + (12 + half) + '" y="21" width="' + half + '" height="7" fill="#fcfaf5" stroke="#162521" stroke-width="0.7"/>' +
      '<text x="12" y="38" font-size="8.5" fill="#485c56" font-family="IBM Plex Mono, monospace">0</text>' +
      '<text x="' + (12 + barW) + '" y="38" text-anchor="end" font-size="8.5" fill="#485c56" font-family="IBM Plex Mono, monospace">' + labelText + '</text>' +
      '</g>'
    );
  }

  function renderTitleBanner(x, y, w, title, subtitle) {
    return (
      '<g class="map-el" data-element="titel">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="8" fill="#fcfaf5" fill-opacity="0.96" stroke="rgba(22,37,33,0.28)" stroke-width="1"/>' +
      '<text x="' + (x + 13) + '" y="' + (y + 19) + '" font-size="13" font-weight="700" fill="#162521" font-family="Playfair Display, Georgia, serif">' + title + '</text>' +
      '<text x="' + (x + 13) + '" y="' + (y + 33) + '" font-size="9" fill="#485c56" font-family="Atkinson Hyperlegible, sans-serif">' + subtitle + '</text>' +
      '</g>'
    );
  }

  function renderLegendBox(x, y, w, heading, items) {
    const rowH = 15;
    const h = 24 + items.length * rowH;
    const rows = items
      .map(function (item, idx) {
        const iy = y + 23 + idx * rowH;
        const swatch = item.line
          ? '<line x1="' + (x + 11) + '" y1="' + (iy + 4) + '" x2="' + (x + 25) + '" y2="' + (iy + 4) + '" stroke="' + item.color + '" stroke-width="3" stroke-linecap="round"/>'
          : '<rect x="' + (x + 11) + '" y="' + (iy - 1) + '" width="14" height="10" rx="2" fill="' + item.color + '" stroke="rgba(22,37,33,0.35)" stroke-width="0.6"/>';
        return (
          swatch +
          '<text x="' + (x + 31) + '" y="' + (iy + 7.5) + '" font-size="9" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + item.label + '</text>'
        );
      })
      .join('');
    return (
      '<g class="map-el" data-element="legenda">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" fill="#fcfaf5" fill-opacity="0.96" stroke="rgba(22,37,33,0.28)" stroke-width="1"/>' +
      '<text x="' + (x + 11) + '" y="' + (y + 14) + '" font-size="8.8" font-weight="700" fill="#1f4539" letter-spacing="0.4" font-family="Atkinson Hyperlegible, sans-serif">' + heading + '</text>' +
      rows +
      '</g>'
    );
  }

  // --------------------------------------------------------------------------
  // 2. KAARTBUILDERS VOOR EUROPA (Natural Earth Public Domain)
  // --------------------------------------------------------------------------
  function buildEuropaWorldLayer(mode) {
    const wp = getWorldPaths();
    const hydro = getWorldHydro();
    const palette = ['#e8e2d0', '#d9e7dc', '#f1dfc8', '#dfe4ec', '#ebd9d1', '#dce5d0', '#ede5d2'];

    const otherKeys = ['afrika', 'azie', 'noord-amerika', 'zuid-amerika', 'oceanie', 'antarctica'];
    const bgLand = otherKeys
      .map(function (k) {
        return (wp[k] || [])
          .map(function (d) {
            return '<path d="' + d + '" fill="#dedad0" stroke="#9d9b91" stroke-width="0.6" vector-effect="non-scaling-stroke"/>';
          })
          .join('');
      })
      .join('');

    const euPaths = (wp.europa || [])
      .map(function (d, i) {
        const fill = mode === 'relief' ? '#c8dfb8' : palette[i % palette.length];
        return '<path d="' + d + '" fill="' + fill + '" stroke="#5d6f67" stroke-width="0.85" vector-effect="non-scaling-stroke"/>';
      })
      .join('');

    let extra = '';
    if (mode === 'relief') {
      // Gestileerde hoogtegordels (eigen visualisatie op Natural Earth-ondergrond)
      const highlands = [
        { d: polyPath([[6, 45.2], [11, 46.8], [16, 47.4], [14, 45.6], [7.5, 44.3]]), fill: '#c48f5a', label: 'Alpen', lx: 11.2, ly: 46.3 },
        { d: polyPath([[-2.2, 43.2], [3.1, 42.6], [2.4, 41.8], [-2.5, 42.2]]), fill: '#be844f', label: 'Pyreneeën', lx: 0.4, ly: 42.5 },
        { d: polyPath([[5, 59], [10.5, 62.5], [16.5, 67.5], [20, 68.5], [14, 62.5], [8, 58.2]]), fill: '#c99b68', label: 'Scand. Geb.', lx: 12.2, ly: 63.2 },
        { d: polyPath([[19, 49.4], [25.5, 48.2], [26.8, 45.4], [22.5, 45], [24, 47.4], [19.5, 48.5]]), fill: '#d2aa77', label: 'Karpaten', lx: 23.6, ly: 47.6 },
        { d: polyPath([[9.5, 44.3], [13.5, 43], [16, 40.3], [15, 39.8], [12.3, 42.5], [8.8, 44]]), fill: '#d2aa77', label: '', lx: 0, ly: 0 },
        { d: polyPath([[-6.5, 40.6], [-2, 40.4], [-3, 37.5], [-6.8, 38.2]]), fill: '#e6cf98', label: '', lx: 0, ly: 0 },
        { d: polyPath([[5, 50.5], [13, 50.8], [17, 49], [14, 48], [6, 49.2]]), fill: '#e6d8a2', label: '', lx: 0, ly: 0 }
      ];
      extra += highlands
        .map(function (h) {
          return '<path d="' + h.d + '" fill="' + h.fill + '" fill-opacity="0.86" stroke="#8e6238" stroke-width="0.6" vector-effect="non-scaling-stroke"/>';
        })
        .join('');
      const rivers = (hydro.rivers || [])
        .map(function (d) {
          return '<path d="' + d + '" fill="none" stroke="#4d8fb8" stroke-width="0.9" vector-effect="non-scaling-stroke" opacity="0.8"/>';
        })
        .join('');
      extra += rivers;
      highlands.forEach(function (h) {
        if (!h.label) return;
        const pt = proj(h.lx, h.ly);
        extra += '<text x="' + pt[0].toFixed(1) + '" y="' + pt[1].toFixed(1) + '" text-anchor="middle" font-size="3.1" font-weight="700" fill="#4f3318" font-family="Atkinson Hyperlegible, sans-serif">' + h.label + '</text>';
      });
      const seaLabels = [
        { name: 'Atlantische Oceaan', lon: -11.5, lat: 47.5 },
        { name: 'Noordzee', lon: 3.3, lat: 56.2 },
        { name: 'Middellandse Zee', lon: 14.5, lat: 36.2 }
      ];
      seaLabels.forEach(function (s) {
        const pt = proj(s.lon, s.lat);
        extra += '<text x="' + pt[0].toFixed(1) + '" y="' + pt[1].toFixed(1) + '" text-anchor="middle" font-size="3.0" font-style="italic" fill="#355e7a" font-family="Playfair Display, serif">' + s.name + '</text>';
      });
    } else {
      const capitals = [
        { name: 'Amsterdam', lon: 4.9, lat: 52.37 },
        { name: 'Parijs', lon: 2.35, lat: 48.86 },
        { name: 'Berlijn', lon: 13.4, lat: 52.52 },
        { name: 'Londen', lon: -0.12, lat: 51.51 },
        { name: 'Madrid', lon: -3.7, lat: 40.42 },
        { name: 'Rome', lon: 12.5, lat: 41.9 },
        { name: 'Warschau', lon: 21.0, lat: 52.23 },
        { name: 'Stockholm', lon: 18.06, lat: 59.33 },
        { name: 'Wenen', lon: 16.37, lat: 48.21 },
        { name: 'Athene', lon: 23.72, lat: 37.98 }
      ];
      capitals.forEach(function (c) {
        const pt = proj(c.lon, c.lat);
        extra +=
          '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="1.25" fill="#1f4539" stroke="#ffffff" stroke-width="0.5"/>' +
          '<text x="' + (pt[0] + 1.8).toFixed(1) + '" y="' + (pt[1] + 1).toFixed(1) + '" font-size="2.75" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>';
      });
    }

    return bgLand + euPaths + extra;
  }

  // --------------------------------------------------------------------------
  // 3. VIER INSPECTIEKAARTEN VOOR TAB 1 (Kaart-Inspector)
  // --------------------------------------------------------------------------
  function buildEuropaReliefSVG() {
    // Inner viewBox maps to 720x460 wrapper using nested SVG so overlays stay crisp in px
    return (
      '<svg viewBox="0 0 720 460" role="img" aria-label="Overzichtskaart van Europa met reliëf en hoogteligging">' +
      '<g class="map-base-layer">' +
      '<rect width="720" height="460" fill="#d4e6f1"/>' +
      '<svg x="0" y="0" width="720" height="460" viewBox="455 46 146 112" preserveAspectRatio="xMidYMid slice">' +
      buildEuropaWorldLayer('relief') +
      '</svg>' +
      '</g>' +
      renderTitleBanner(14, 14, 345, 'Europa — Reliëf en hoogteligging', 'Overzichtskaart · natuurkundig (bron: Natural Earth)') +
      renderNorthArrow(682, 46, 0.92) +
      renderLegendBox(14, 344, 198, 'HOOGTELIGGING (m)', [
        { color: '#c8dfb8', label: 'Laagland (0 – 200 m)' },
        { color: '#e6d8a2', label: 'Heuvelland (200 – 500 m)' },
        { color: '#d2aa77', label: 'Middelgebergte (500 – 1.500 m)' },
        { color: '#be844f', label: 'Hooggebergte (> 1.500 m)' },
        { color: '#4d8fb8', label: 'Grote rivier', line: true }
      ]) +
      renderScaleBar(536, 400, 140, '1.000 km', '1 : 20.000.000') +
      '</svg>'
    );
  }

  function buildEuropaStaatkundigSVG() {
    return (
      '<svg viewBox="0 0 720 460" role="img" aria-label="Staatkundige overzichtskaart van Europa met landen en hoofdsteden">' +
      '<g class="map-base-layer">' +
      '<rect width="720" height="460" fill="#d4e6f1"/>' +
      '<svg x="0" y="0" width="720" height="460" viewBox="455 46 146 112" preserveAspectRatio="xMidYMid slice">' +
      buildEuropaWorldLayer('political') +
      '</svg>' +
      '</g>' +
      renderTitleBanner(14, 14, 355, 'Europa — Landen en hoofdsteden', 'Overzichtskaart · staatkundig (bron: Natural Earth)') +
      renderNorthArrow(682, 46, 0.92) +
      renderLegendBox(14, 368, 186, 'LEGENDA', [
        { color: '#d9e7dc', label: 'Landvlak (onderscheid per land)' },
        { color: '#5d6f67', label: 'Landsgrens', line: true },
        { color: '#1f4539', label: 'Stip = hoofdstad' }
      ]) +
      renderScaleBar(536, 400, 140, '1.000 km', '1 : 20.000.000') +
      '</svg>'
    );
  }

  function buildNederlandBevolkingSVG() {
    const provPaths = NL_PROVINCES.map(function (p) {
      return (
        '<path class="nl-prov" data-prov-id="' + p.id + '" d="' + p.d + '" ' +
        'fill="' + densityColor(p.density) + '" stroke="#3c4f49" stroke-width="1.3" ' +
        'tabindex="0" role="button" aria-label="' + p.name + ': ' + p.density + ' inwoners per km²"/>'
      );
    }).join('');

    const cities = NL_CITIES.slice(0, 6).map(function (c) {
      return (
        '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.4" fill="#162521" stroke="#ffffff" stroke-width="1.2" pointer-events="none"/>' +
        '<text x="' + (c.x + 6) + '" y="' + (c.y + 3) + '" font-size="9.5" font-weight="700" fill="#162521" pointer-events="none" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
      );
    }).join('');

    return (
      '<svg viewBox="0 0 720 460" role="img" aria-label="Thematische kaart van Nederland met bevolkingsdichtheid per provincie">' +
      '<g class="map-base-layer">' +
      '<rect width="720" height="460" fill="#d4e6f1"/>' +
      '<path d="M292,0 L720,0 L720,460 L260,460 L248,430 L282,360 L330,220 L356,90 L336,0 Z" fill="#e9e4d7"/>' +
      '<path d="M0,340 L120,342 L150,460 L0,460 Z" fill="#e9e4d7"/>' +
      '<g transform="translate(212,6) scale(0.93)">' +
      provPaths +
      '<path d="M168,144 L214,132 L210,160 L166,184 Z" fill="#d4e6f1" stroke="#7ea8c2" stroke-width="0.9"/>' +
      cities +
      '</g>' +
      '</g>' +
      renderTitleBanner(14, 14, 388, 'Nederland — Bevolkingsdichtheid (2024)', 'Thematische kaart · choropleet met relatieve cijfers (CBS)') +
      renderNorthArrow(682, 46, 0.92) +
      renderLegendBox(14, 336, 224, 'INWONERS PER KM²', [
        { color: '#e7f0c3', label: 'Minder dan 250 inw./km²' },
        { color: '#f5cb75', label: '250 – 500 inw./km²' },
        { color: '#e88b43', label: '500 – 1.000 inw./km²' },
        { color: '#a8422b', label: 'Meer dan 1.000 inw./km²' }
      ]) +
      renderScaleBar(536, 400, 112, '100 km', '1 : 2.500.000') +
      '</svg>'
    );
  }

  function buildTopografischeKaartCore() {
    // 1 cm = 48 px  →  schaal 1 : 25.000  →  1 cm = 250 m
    return (
      '<rect width="720" height="460" fill="#eef3e6"/>' +
      // Polderpercelen met sloten (westkant)
      '<g fill="#dde8ca" stroke="#99b9cf" stroke-width="1.2">' +
      '<rect x="18" y="88" width="66" height="58" rx="2"/><rect x="90" y="88" width="76" height="58" rx="2"/>' +
      '<rect x="18" y="152" width="66" height="72" rx="2"/><rect x="90" y="152" width="76" height="72" rx="2"/>' +
      '<rect x="18" y="232" width="110" height="62" rx="2"/><rect x="134" y="232" width="84" height="62" rx="2"/>' +
      '</g>' +
      // Bosrijke heuvelrug (oostkant) met hoogtelijnen
      '<path d="M476,72 C538,44 654,48 706,112 L706,336 C650,356 544,332 486,274 C446,232 436,120 476,72 Z" fill="#bcd1a4" stroke="#85a66c" stroke-width="1.2"/>' +
      '<path d="M512,102 C558,76 638,84 676,132 C698,176 676,258 622,282 C572,298 518,256 502,208 C490,168 490,122 512,102 Z" fill="none" stroke="#8c6841" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<path d="M548,132 C580,116 628,126 646,162 C660,192 642,232 608,242 C576,250 546,222 538,192 C532,168 534,142 548,132 Z" fill="none" stroke="#8c6841" stroke-width="1.1" stroke-dasharray="4 3"/>' +
      '<text x="502" y="102" font-size="8.5" fill="#6b4d2e" font-family="IBM Plex Mono, monospace">10 m</text>' +
      '<text x="540" y="132" font-size="8.5" fill="#6b4d2e" font-family="IBM Plex Mono, monospace">20 m</text>' +
      '<text x="578" y="182" font-size="9" font-weight="700" fill="#2f4f28" font-family="Atkinson Hyperlegible, sans-serif">Heuvelbos</text>' +
      // Slingerende rivier "Kromme Stroom"
      '<path d="M278,0 C264,74 344,124 346,196 C348,266 286,304 304,376 C314,418 290,446 282,460" fill="none" stroke="#6aa6cc" stroke-width="26" stroke-linecap="round"/>' +
      '<path d="M278,0 C264,74 344,124 346,196 C348,266 286,304 304,376 C314,418 290,446 282,460" fill="none" stroke="#8bc2e2" stroke-width="14" stroke-linecap="round"/>' +
      '<text x="366" y="134" font-size="10" font-style="italic" font-weight="700" fill="#2d678c" font-family="Playfair Display, serif">Kromme Stroom</text>' +
      // Bebouwde kom Bergwijk
      '<g fill="#f0d9c8" stroke="#c39a7d" stroke-width="0.9">' +
      '<rect x="148" y="138" width="122" height="106" rx="10" fill="#eedfd4" stroke="#b9937a" stroke-width="1.2"/>' +
      '<rect x="160" y="150" width="24" height="18"/><rect x="192" y="150" width="22" height="18"/><rect x="224" y="150" width="28" height="22"/>' +
      '<rect x="160" y="178" width="30" height="22"/><rect x="200" y="182" width="22" height="18"/><rect x="230" y="182" width="26" height="26"/>' +
      '<rect x="166" y="210" width="42" height="22"/><rect x="218" y="216" width="36" height="18"/>' +
      '</g>' +
      '<text x="206" y="131" text-anchor="middle" font-size="11.5" font-weight="700" fill="#162521" font-family="Playfair Display, serif">Bergwijk</text>' +
      // Snelweg A12
      '<path d="M0,318 L720,318" fill="none" stroke="#d97706" stroke-width="8"/>' +
      '<path d="M0,318 L720,318" fill="none" stroke="#fef3e2" stroke-width="1.3" stroke-dasharray="10 7"/>' +
      '<rect x="44" y="307" width="32" height="19" rx="4" fill="#b45309"/>' +
      '<text x="60" y="320" text-anchor="middle" font-size="9" font-weight="700" fill="#ffffff" font-family="IBM Plex Mono, monospace">A12</text>' +
      // Spoorlijn met dwarsliggers
      '<path d="M0,204 L212,204 L344,196 L486,204 L720,248" fill="none" stroke="#2c3a35" stroke-width="2.4"/>' +
      '<path d="M0,204 L212,204 L344,196 L486,204 L720,248" fill="none" stroke="#2c3a35" stroke-width="6" stroke-dasharray="1.5 11"/>' +
      // Brug over de rivier
      '<rect x="328" y="188" width="36" height="16" rx="2" fill="#fcfaf5" stroke="#162521" stroke-width="1.8"/>' +
      // Fietspad richting Heuvelbos
      '<path d="M362,196 C418,196 474,178 588,162" fill="none" stroke="#1f6a4f" stroke-width="2.2" stroke-dasharray="6 4"/>' +
      // Herkenningspunten
      '<rect x="190" y="198" width="12" height="12" rx="2" fill="#1f4539" stroke="#ffffff" stroke-width="1.2"/>' +
      '<text x="196" y="192" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1f4539" font-family="Atkinson Hyperlegible, sans-serif">Station</text>' +
      '<circle cx="588" cy="162" r="5" fill="#d97706" stroke="#ffffff" stroke-width="1.5"/>' +
      '<text x="588" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#8a3b08" font-family="Atkinson Hyperlegible, sans-serif">Uitkijkpunt</text>'
    );
  }

  function buildTopoRivierdalSVG() {
    return (
      '<svg viewBox="0 0 720 460" role="img" aria-label="Topografische detailkaart van Bergwijk en Kromme Stroom op schaal 1 op 25.000">' +
      '<g class="map-base-layer">' + buildTopografischeKaartCore() + '</g>' +
      renderTitleBanner(14, 14, 342, 'Bergwijk & Kromme Stroom', 'Topografische kaart · detailkaart op schaal 1 : 25.000') +
      renderNorthArrow(682, 46, 0.92) +
      renderLegendBox(14, 340, 200, 'SYMBOLEN', [
        { color: '#eedfd4', label: 'Bebouwde kom / gebouwen' },
        { color: '#bcd1a4', label: 'Bos / heuvelrug (+ hoogtelijn)' },
        { color: '#6aa6cc', label: 'Rivier (Kromme Stroom)', line: true },
        { color: '#d97706', label: 'Autosnelweg (A12)', line: true },
        { color: '#2c3a35', label: 'Spoorlijn + station', line: true }
      ]) +
      renderScaleBar(506, 400, 192, '1 km (4 cm)', '1 : 25.000  (1 cm = 250 m)') +
      '</svg>'
    );
  }

  const INSPECTOR_ELEMENTS = {
    titel: {
      label: 'Titel',
      short: 'Gebied + onderwerp',
      role: 'De titel vertelt in één oogopslag welk gebied de kaart laat zien en welk onderwerp (of jaartal) je bekijkt.'
    },
    legenda: {
      label: 'Legenda',
      short: 'Uitleg van symbolen',
      role: 'De legenda vertaalt alle kleuren, lijnen, vlakken en pictogrammen op de kaart naar begrijpelijke betekenis.'
    },
    schaal: {
      label: 'Schaalbalk',
      short: 'Verhouding met echt',
      role: 'De schaal geeft aan hoeveel keer de kaart is verkleind ten opzichte van de werkelijkheid, zodat je afstanden kunt meten.'
    },
    noordpijl: {
      label: 'Noordpijl',
      short: 'Richting & oriëntatie',
      role: 'De noordpijl (of windroos) laat zien waar het noorden ligt, zodat je windrichtingen goed kunt bepalen.'
    }
  };

  const INSPECTOR_MAPS = [
    {
      id: 'europa-relief',
      tabLabel: 'Europa · Reliëf',
      category: 'Overzichtskaart (natuurkundig)',
      description: 'Laat natuurlijke kenmerken zien zoals hoogteligging, gebergten, rivieren en zeeën.',
      svg: buildEuropaReliefSVG,
      elementNotes: {
        titel: {
          reads: 'Je ziet meteen het gebied (Europa) én het onderwerp (Reliëf en hoogteligging).',
          missing: 'Zonder titel weet je niet zeker of de bruine vlekken gebergten, neerslag of temperatuur voorstellen.'
        },
        legenda: {
          reads: 'Groen betekent laagland (0–200 m), donkerbruin betekent hooggebergte boven 1.500 m en blauwe lijnen zijn rivieren.',
          missing: 'Zonder legenda kun je niet weten bij hoeveel meter hoogte een gebergte begint.'
        },
        schaal: {
          reads: 'De schaalbalk toont dat dit hele balkstuk 1.000 km in het echt is (1 : 20.000.000).',
          missing: 'Zonder schaalbalk lijkt de afstand van Nederland naar de Alpen misschien net zo groot als een fietstochtje.'
        },
        noordpijl: {
          reads: 'Het noorden ligt recht omhoog; Scandinavië ligt dus ten noorden van Nederland.',
          missing: 'Zonder noordpijl mag je niet zomaar aannemen dat boven op de kaart ook echt het noorden is.'
        }
      }
    },
    {
      id: 'europa-staatkundig',
      tabLabel: 'Europa · Landen',
      category: 'Overzichtskaart (staatkundig)',
      description: 'Toont door mensen getrokken grenzen, landen en hoofdsteden. Kleuren zijn alleen bedoeld om buurlanden te onderscheiden.',
      svg: buildEuropaStaatkundigSVG,
      elementNotes: {
        titel: {
          reads: 'Gebied: Europa. Onderwerp: Landen en hoofdsteden.',
          missing: 'Zonder titel zou iemand kunnen denken dat de verschillende landkleuren klimaat- of taalgebieden zijn.'
        },
        legenda: {
          reads: 'De zwarte lijnen zijn landsgrenzen en de stippen zijn hoofdsteden. De vlakkleuren hebben geen cijferwaarde!',
          missing: 'Zonder legenda raken leerlingen in de war over het verschil tussen grenslijnen, rivieren en de kleur van een land.'
        },
        schaal: {
          reads: 'Ook hier geldt 1 : 20.000.000 — ideaal om rechtstreeks te vergelijken met de reliëfkaart van Europa.',
          missing: 'Zonder schaal kun je niet inschatten hoe ver Parijs in het echt van Warschau ligt.'
        },
        noordpijl: {
          reads: 'Vanuit Amsterdam ligt Madrid in het zuidwesten en Stockholm in het noordoosten.',
          missing: 'Zonder noordpijl worden windrichtingen tussen steden een gok.'
        }
      }
    },
    {
      id: 'nederland-bevolking',
      tabLabel: 'NL · Bevolking',
      category: 'Thematische kaart (choropleet)',
      description: 'Beweeg over een provincie! Een choropleet kleurt gebieden altijd met relatieve cijfers (zoals inwoners per km²), zodat grote en kleine provincies eerlijk te vergelijken zijn.',
      svg: buildNederlandBevolkingSVG,
      interactiveProvinces: true,
      elementNotes: {
        titel: {
          reads: 'Gebied: Nederland. Onderwerp: Bevolkingsdichtheid. Jaartal: 2024 — belangrijk bij veranderende cijfers!',
          missing: 'Zonder jaartal weet je niet of de cijfers actueel zijn of van vijftig jaar geleden.'
        },
        legenda: {
          reads: 'De vier kleuren lopen van licht (< 250 inw./km²) naar donkerrood (> 1.000 inw./km²).',
          missing: 'Zonder legenda weet je niet of donkerrood "veel mensen" of juist "weinig mensen" betekent.'
        },
        schaal: {
          reads: 'Op 1 : 2.500.000 is 1 cm op papier gelijk aan 25 km in het echt (4 cm = 100 km).',
          missing: 'Zonder schaal kun je het oppervlak of de afstand tussen Groningen en Maastricht niet inschatten.'
        },
        noordpijl: {
          reads: 'Limburg ligt in het zuidoosten van Nederland, Friesland in het noorden.',
          missing: 'Zonder noordpijl is de kaart niet eenduidig te oriënteren.'
        }
      }
    },
    {
      id: 'topo-rivierdal',
      tabLabel: 'Bergwijk · 1 : 25.000',
      category: 'Topografische detailkaart',
      description: 'Grootschalige kaart met veel herkenbare details: losse gebouwen, hoogtelijnen, een brug, spoorlijn en fietspad.',
      svg: buildTopoRivierdalSVG,
      elementNotes: {
        titel: {
          reads: 'Gebied: Bergwijk & Kromme Stroom. Soort: topografische detailkaart op schaal 1 : 25.000.',
          missing: 'Zonder titel weet je niet om welk dorp of gebied deze kaart gaat.'
        },
        legenda: {
          reads: 'Laat zien wat de oranje weg (A12), de geblokte lijn (spoor) en de gestippelde bruine lijnen (hoogtelijnen) voorstellen.',
          missing: 'Zonder legenda kun je hoogtelijnen aanzien voor wegen of grenzen.'
        },
        schaal: {
          reads: '1 cm = 250 m, dus 4 cm op de kaart is precies 1 km in het echt. Perfect om wandel- en fietsroutes te meten!',
          missing: 'Zonder schaal kun je niet inschatten of het station op loopafstand van het bos ligt.'
        },
        noordpijl: {
          reads: 'Het Heuvelbos ligt ten oosten van Bergwijk; de snelweg A12 loopt van west naar oost.',
          missing: 'Zonder noordpijl kun je in het veld niet bepalen welke kant je op moet lopen.'
        }
      }
    }
  ];

  // --------------------------------------------------------------------------
  // 4. DRIE VERGELIJKINGSPAREN VOOR TAB 2 (Verbanden-Legger)
  //    Gelijke schaal, gelijke projectie, gelijke periode!
  // --------------------------------------------------------------------------
  function buildCanadaLayer(kind) {
    const wp = getWorldPaths();
    const na = (wp['noord-amerika'] || [])
      .map(function (d) {
        return '<path d="' + d + '" fill="' + (kind === 'temp' ? '#d9e6ee' : '#eef1e4') + '" stroke="#5b6f68" stroke-width="0.6" vector-effect="non-scaling-stroke"/>';
      })
      .join('');

    const clip = (wp['noord-amerika'] || [])
      .map(function (d) {
        return '<path d="' + d + '"/>';
      })
      .join('');

    let bands = '';
    if (kind === 'temp') {
      // Gestileerde gemiddelde jaartemperatuurzones in Noord-Amerika / Canada
      bands =
        '<rect x="90" y="25" width="290" height="45" fill="#77a6cc"/>' +
        '<rect x="90" y="70" width="290" height="19" fill="#a8cce2"/>' +
        '<rect x="90" y="89" width="290" height="20" fill="#d8e7b8"/>' +
        '<rect x="90" y="109" width="290" height="36" fill="#f0c878"/>';
    } else {
      // Relatieve bevolkingsdichtheid: sterk geconcentreerd langs de zuidgrens
      bands =
        '<rect x="90" y="25" width="290" height="120" fill="#edf0d8"/>' +
        '<ellipse cx="160" cy="112" rx="18" ry="8" fill="#e88b43" opacity="0.88"/>' +
        '<ellipse cx="192" cy="108" rx="16" ry="7" fill="#f5cb75" opacity="0.85"/>' +
        '<ellipse cx="232" cy="113" rx="13" ry="6" fill="#f5cb75" opacity="0.85"/>' +
        '<ellipse cx="288" cy="119" rx="22" ry="9" fill="#a8422b" opacity="0.92"/>' +
        '<ellipse cx="315" cy="113" rx="18" ry="8" fill="#e88b43" opacity="0.9"/>';
    }

    const lat60 = proj(-130, 60)[1].toFixed(1);
    const lat49 = proj(-120, 49)[1].toFixed(1);
    const cities = [
      { name: 'Vancouver', lon: -123.1, lat: 49.3 },
      { name: 'Calgary', lon: -114.1, lat: 51.0 },
      { name: 'Winnipeg', lon: -97.1, lat: 49.9 },
      { name: 'Toronto', lon: -79.4, lat: 43.7 },
      { name: 'Montreal', lon: -73.6, lat: 45.5 }
    ]
      .map(function (c) {
        const pt = proj(c.lon, c.lat);
        return (
          '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="1.8" fill="#162521" stroke="#ffffff" stroke-width="0.6"/>' +
          '<text x="' + pt[0].toFixed(1) + '" y="' + (pt[1] + 5.2).toFixed(1) + '" text-anchor="middle" font-size="3.9" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
        );
      })
      .join('');

    const cid = 'clipCanada_' + kind;
    return (
      '<svg viewBox="104 34 252 104" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><clipPath id="' + cid + '">' + clip + '</clipPath></defs>' +
      '<rect x="104" y="34" width="252" height="104" fill="#d4e6f1"/>' +
      na +
      '<g clip-path="url(#' + cid + ')">' + bands + '</g>' +
      '<line x1="104" y1="' + lat60 + '" x2="356" y2="' + lat60 + '" stroke="#1f4539" stroke-width="0.6" stroke-dasharray="3 2"/>' +
      '<text x="112" y="' + (parseFloat(lat60) - 2) + '" font-size="3.6" font-weight="700" fill="#1f4539" font-family="IBM Plex Mono, monospace">60° NB</text>' +
      '<line x1="104" y1="' + lat49 + '" x2="356" y2="' + lat49 + '" stroke="#485c56" stroke-width="0.45" stroke-dasharray="2 2" opacity="0.7"/>' +
      '<g>' + na.replace(/fill="[^"]*"/g, 'fill="none"') + '</g>' +
      cities +
      '</svg>'
    );
  }

  function buildAustraliaLayer(kind) {
    const wp = getWorldPaths();
    const oc = (wp.oceanie || [])
      .map(function (d) {
        return '<path d="' + d + '" fill="#eef1e4" stroke="#5b6f68" stroke-width="0.6" vector-effect="non-scaling-stroke"/>';
      })
      .join('');
    const clip = (wp.oceanie || [])
      .map(function (d) {
        return '<path d="' + d + '"/>';
      })
      .join('');

    let bands = '';
    if (kind === 'rain') {
      // Gestileerde jaarlijkse neerslag (mm/jaar): nat in noord/oostkust, droog binnenland
      bands =
        '<rect x="790" y="265" width="170" height="120" fill="#edd89a"/>' +
        '<ellipse cx="860" cy="316" rx="34" ry="18" fill="#dfb368"/>' +
        '<ellipse cx="872" cy="292" rx="46" ry="12" fill="#9bc79d" opacity="0.92"/>' +
        '<ellipse cx="922" cy="322" rx="16" ry="34" fill="#5e9c8d" opacity="0.9"/>' +
        '<ellipse cx="826" cy="336" rx="12" ry="12" fill="#7cb099" opacity="0.88"/>' +
        '<ellipse cx="892" cy="348" rx="22" ry="10" fill="#9bc79d" opacity="0.85"/>';
    } else {
      // Bevolkingsdichtheid: geconcentreerd langs oost-/zuidoostkust en Perth
      bands =
        '<rect x="790" y="265" width="170" height="120" fill="#edf0d8"/>' +
        '<ellipse cx="922" cy="338" rx="8" ry="13" fill="#a8422b" opacity="0.92"/>' +
        '<ellipse cx="905" cy="352" rx="9" ry="7" fill="#e88b43" opacity="0.9"/>' +
        '<ellipse cx="925" cy="320" rx="7" ry="10" fill="#e88b43" opacity="0.88"/>' +
        '<ellipse cx="888" cy="345" rx="7" ry="6" fill="#f5cb75" opacity="0.9"/>' +
        '<ellipse cx="822" cy="338" rx="7" ry="7" fill="#e88b43" opacity="0.9"/>';
    }

    const tropicY = proj(130, -23.5)[1].toFixed(1);
    const cities = [
      { name: 'Perth', lon: 115.9, lat: -32.0 },
      { name: 'Alice Springs', lon: 133.9, lat: -23.7 },
      { name: 'Adelaide', lon: 138.6, lat: -34.9 },
      { name: 'Melbourne', lon: 144.9, lat: -37.8 },
      { name: 'Sydney', lon: 151.2, lat: -33.9 },
      { name: 'Brisbane', lon: 153.0, lat: -27.5 }
    ]
      .map(function (c) {
        const pt = proj(c.lon, c.lat);
        return (
          '<circle cx="' + pt[0].toFixed(1) + '" cy="' + pt[1].toFixed(1) + '" r="1.4" fill="#162521" stroke="#ffffff" stroke-width="0.45"/>' +
          '<text x="' + (pt[0] + (c.name === 'Perth' ? 2 : -1)).toFixed(1) + '" y="' + (pt[1] - 2.3).toFixed(1) + '" text-anchor="' + (c.name === 'Perth' ? 'start' : 'end') + '" font-size="3.1" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
        );
      })
      .join('');

    const cid = 'clipAus_' + kind;
    return (
      '<svg viewBox="804 274 148 98" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><clipPath id="' + cid + '">' + clip + '</clipPath></defs>' +
      '<rect x="804" y="274" width="148" height="98" fill="#d4e6f1"/>' +
      oc +
      '<g clip-path="url(#' + cid + ')">' + bands + '</g>' +
      '<line x1="804" y1="' + tropicY + '" x2="952" y2="' + tropicY + '" stroke="#b45309" stroke-width="0.55" stroke-dasharray="3 2"/>' +
      '<text x="812" y="' + (parseFloat(tropicY) - 1.8) + '" font-size="2.9" font-weight="700" fill="#8a3b08" font-family="IBM Plex Mono, monospace">23,5° ZB Steenbokskeerkring</text>' +
      '<g>' + oc.replace(/fill="[^"]*"/g, 'fill="none"') + '</g>' +
      cities +
      '</svg>'
    );
  }

  function buildNederlandCompareLayer(kind) {
    const provs = NL_PROVINCES.map(function (p) {
      const fill = kind === 'nap' ? napColor(p.napClass) : densityColor(p.density);
      return '<path d="' + p.d + '" fill="' + fill + '" stroke="#3c4f49" stroke-width="1.35"/>';
    }).join('');
    const labels = NL_CITIES.slice(0, 4).map(function (c) {
      return (
        '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.4" fill="#162521" stroke="#ffffff" stroke-width="1.1"/>' +
        '<text x="' + (c.x + 6) + '" y="' + (c.y + 3) + '" font-size="10.5" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
      );
    }).join('');
    return (
      '<svg viewBox="-120 12 660 445" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect x="-120" y="12" width="660" height="445" fill="#d4e6f1"/>' +
      '<path d="M292,0 L600,0 L600,480 L256,480 L248,430 L282,360 L330,220 L356,90 L336,0 Z" fill="#e9e4d7"/>' +
      '<path d="M-120,340 L120,342 L150,480 L-120,480 Z" fill="#e9e4d7"/>' +
      provs +
      '<path d="M168,144 L214,132 L210,160 L166,184 Z" fill="#d4e6f1" stroke="#7ea8c2" stroke-width="0.9"/>' +
      labels +
      '</svg>'
    );
  }

  const COMPARE_PAIRS = [
    {
      id: 'canada',
      tabLabel: 'Canada · Temperatuur & Bevolking',
      meta: 'Gelijke schaal · gelijke uitsnede · Natural Earth',
      leftTitle: 'Gemiddelde jaartemperatuur (°C)',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#77a6cc', label: 'Onder −5 °C (zeer koud)' },
        { color: '#a8cce2', label: '−5 tot 0 °C (koud)' },
        { color: '#d8e7b8', label: '0 tot +5 °C (koel)' },
        { color: '#f0c878', label: 'Boven +5 °C (gematigd)' }
      ],
      rightLegend: [
        { color: '#edf0d8', label: 'Zeer dunbevolkt (< 1 inw./km²)' },
        { color: '#f5cb75', label: 'Matig bevolkt' },
        { color: '#e88b43', label: 'Dichtbevolkt' },
        { color: '#a8422b', label: 'Stedelijk kerngebied' }
      ],
      leftSvg: function () { return buildCanadaLayer('temp'); },
      rightSvg: function () { return buildCanadaLayer('pop'); },
      steps: [
        { title: 'Beschrijven', text: 'Ten noorden van 60° NB is de gemiddelde jaartemperatuur onder 0 °C en is het land vrijwel leeg.' },
        { title: 'Patroon vergelijken (analyse)', text: 'De grote steden (Toronto, Montreal, Vancouver) liggen allemaal in de warmere, zuidelijke strook.' },
        { title: 'Verklaren met voorkennis (interpretatie)', text: 'Koude winters, permafrost en een kort groeiseizoen maken landbouw en wonen in het noorden moeilijk; in het zuiden liggen bovendien de VS en bevaarbare waterwegen vlakbij.' }
      ],
      question: 'Welke uitspraak past het best bij de gouden regel voor kaartanalyse?',
      options: [
        'De twee kaarten bewijzen dat alleen de temperatuur bepaalt waar Canadezen wonen.',
        'De patronen vallen samen; om ze te verklaren heb je ook extra kennis nodig (zoals landbouw en ligging naast de VS).',
        'Omdat Canada koud is, moeten alle kaarten van Canada een andere schaal krijgen.'
      ],
      correct: 1,
      feedback: 'Precies! Kaarten tonen samenvallende patronen. De echte verklaring (landbouw, permafrost, handel met de VS) haal je uit je aardrijkskundige kennis en andere bronnen.'
    },
    {
      id: 'australie',
      tabLabel: 'Australië · Neerslag & Bevolking',
      meta: 'Gelijke schaal · gelijke uitsnede · Natural Earth',
      leftTitle: 'Jaarlijkse neerslag (mm/jaar)',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#dfb368', label: '< 250 mm (droge woestijn)' },
        { color: '#edd89a', label: '250 – 500 mm (droog)' },
        { color: '#9bc79d', label: '500 – 1.000 mm (voldoende)' },
        { color: '#5e9c8d', label: '> 1.000 mm (nat)' }
      ],
      rightLegend: [
        { color: '#edf0d8', label: 'Vrijwel leeg (< 1 inw./km²)' },
        { color: '#f5cb75', label: 'Matig bevolkt' },
        { color: '#e88b43', label: 'Dichtbevolkt' },
        { color: '#a8422b', label: 'Metropoolregio' }
      ],
      leftSvg: function () { return buildAustraliaLayer('rain'); },
      rightSvg: function () { return buildAustraliaLayer('pop'); },
      steps: [
        { title: 'Beschrijven', text: 'Rond de Steenbokskeerkring (23,5° ZB) valt minder dan 250 mm neerslag per jaar; het is daar zeer dunbevolkt.' },
        { title: 'Patroon vergelijken (analyse)', text: 'De grote steden liggen bijna allemaal aan de nattere oost-, zuidoost- en zuidwestkust.' },
        { title: 'Verklaren met voorkennis (interpretatie)', text: 'Drinkwater, vruchtbare grond, een milder zeeklimaat en goede zeehavens maken de kuststrook aantrekkelijker dan de droge Outback.' }
      ],
      question: 'Waarom is het noorden van Australië ondanks veel neerslag toch veel dunner bevolkt dan het zuidoosten?',
      options: [
        'Omdat het er tropisch heet en vochtig is, met minder grote havens en steden dan in het gematigde zuidoosten.',
        'Omdat het noorden dichter bij de Zuidpool ligt dan het zuidoosten.',
        'Omdat in het noorden de neerslagkaart een verkeerde schaal gebruikt.'
      ],
      correct: 0,
      feedback: 'Goed doorgedacht! Eén kaartlaag (neerslag) vertelt niet het hele verhaal. Ook temperatuur, geschiedenis van vestiging en handelshavens spelen een grote rol.'
    },
    {
      id: 'nederland-nap',
      tabLabel: 'Nederland · Hoogte & Bevolking',
      meta: 'Gelijke schaal · 12 provincies · open CBS-richtwaarden',
      leftTitle: 'Hoogteligging t.o.v. NAP',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#7cb0cc', label: 'Laag-Nederland (< 1 m NAP)' },
        { color: '#d4e2a8', label: 'Overgangsgebied' },
        { color: '#c99b63', label: 'Hoog-Nederland (> 5 m NAP)' }
      ],
      rightLegend: [
        { color: '#e7f0c3', label: '< 250 inw./km²' },
        { color: '#f5cb75', label: '250 – 500 inw./km²' },
        { color: '#e88b43', label: '500 – 1.000 inw./km²' },
        { color: '#a8422b', label: '> 1.000 inw./km²' }
      ],
      leftSvg: function () { return buildNederlandCompareLayer('nap'); },
      rightSvg: function () { return buildNederlandCompareLayer('pop'); },
      steps: [
        { title: 'Beschrijven', text: 'Noord- en Zuid-Holland liggen grotendeels onder of rond zeeniveau (blauw), terwijl Drenthe en Gelderland hoger liggen.' },
        { title: 'Patroon vergelijken (analyse)', text: 'Verrassend contrast: juist in Laag-Nederland (de Randstad) wonen de meeste mensen per km².' },
        { title: 'Verklaren met voorkennis (interpretatie)', text: 'Dankzij dijken, gemalen en polders is het veilig genoeg om er te wonen — en de ligging aan zee en grote rivieren (handel!) trekt al eeuwen mensen aan.' }
      ],
      question: 'Wat is hier de beste verklaring voor het feit dat Laag-Nederland juist het dichtstbevolkt is?',
      options: [
        'Mensen wonen wereldwijd altijd het liefst onder zeeniveau.',
        'Waterbeheersing (dijken en gemalen) maakte de vruchtbare rivier- en kustdelta met wereldhavens geschikt voor grote steden.',
        'In Hoog-Nederland mag wettelijk niemand wonen.'
      ],
      correct: 1,
      feedback: 'Uitstekend! Dit is een mooi voorbeeld van wisselwerking tussen mens en natuur: natuurlijke nadelen (hoogwater) worden opgevangen omdat de ligging aan rivieren en zee economisch heel gunstig is.'
    }
  ];

  // --------------------------------------------------------------------------
  // 5. SCHAAL & LINIAAL (Tab 3)
  // --------------------------------------------------------------------------
  const SCALE_COMPARISON = [
    {
      id: 's25',
      ratio: '1 : 25.000',
      badge: 'Grootschalig',
      cmMeans: '1 cm = 250 m',
      fraction: '1 / 25.000 (grootste breuk)',
      detail: 'Klein gebied, heel veel detail: losse gebouwen, sloten, straten en fietspaden zijn zichtbaar.',
      svg:
        '<svg viewBox="0 0 220 120" aria-hidden="true">' +
        '<rect width="220" height="120" fill="#eef3e6"/>' +
        '<path d="M0,78 L220,78" stroke="#6aa6cc" stroke-width="14"/>' +
        '<path d="M110,0 L110,120" stroke="#c9b8a0" stroke-width="9"/>' +
        '<rect x="26" y="24" width="26" height="18" fill="#e6cbb7" stroke="#9f7a60"/>' +
        '<rect x="60" y="24" width="24" height="22" fill="#e6cbb7" stroke="#9f7a60"/>' +
        '<rect x="132" y="20" width="32" height="20" fill="#e6cbb7" stroke="#9f7a60"/>' +
        '<rect x="132" y="46" width="22" height="16" fill="#e6cbb7" stroke="#9f7a60"/>' +
        '<rect x="172" y="28" width="26" height="26" fill="#bcd1a4" stroke="#85a66c"/>' +
        '<text x="110" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#162521">Losse gebouwen zichtbaar</text>' +
        '</svg>'
    },
    {
      id: 's100',
      ratio: '1 : 100.000',
      badge: 'Middelschalig',
      cmMeans: '1 cm = 1 km',
      fraction: '1 / 100.000 (middelgrote breuk)',
      detail: 'Middelgroot gebied: losse huizen zijn gegeneraliseerd tot woonwijk-vlakken en doorgaande wegen.',
      svg:
        '<svg viewBox="0 0 220 120" aria-hidden="true">' +
        '<rect width="220" height="120" fill="#eef3e6"/>' +
        '<path d="M0,74 C60,64 140,86 220,70" fill="none" stroke="#6aa6cc" stroke-width="7"/>' +
        '<path d="M108,0 L114,120" stroke="#d97706" stroke-width="4"/>' +
        '<rect x="34" y="26" width="60" height="32" rx="5" fill="#e6cbb7" stroke="#9f7a60"/>' +
        '<rect x="128" y="28" width="54" height="28" rx="5" fill="#bcd1a4" stroke="#85a66c"/>' +
        '<text x="110" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#162521">Wijken samengevoegd tot vlak</text>' +
        '</svg>'
    },
    {
      id: 's1000',
      ratio: '1 : 1.000.000',
      badge: 'Kleinschalig',
      cmMeans: '1 cm = 10 km',
      fraction: '1 / 1.000.000 (kleinste breuk)',
      detail: 'Heel groot gebied (hele provincie/land): steden worden stippen en alleen hoofdwegen blijven over.',
      svg:
        '<svg viewBox="0 0 220 120" aria-hidden="true">' +
        '<rect width="220" height="120" fill="#eef3e6"/>' +
        '<path d="M0,84 C70,58 150,78 220,38" fill="none" stroke="#6aa6cc" stroke-width="2.6"/>' +
        '<path d="M22,18 L194,94" stroke="#d97706" stroke-width="2.2"/>' +
        '<circle cx="72" cy="40" r="5" fill="#1f4539" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="72" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521">Bergwijk</text>' +
        '<circle cx="152" cy="75" r="7" fill="#1f4539" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="152" y="92" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521">Hoofdstad</text>' +
        '<text x="110" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#162521">Steden als stippen (sterk gegeneraliseerd)</text>' +
        '</svg>'
    }
  ];

  // Kalibratie voor de interactieve liniaal:
  // Bergwijk SVG (720×460): 1 cm = 48 px, schaal 1 : 25.000 → 1 cm = 250 m
  // NL SVG (720×460): we zetten NL met transform translate(180,10) scale(0.92).
  // Afstand Amsterdam (142,194) → Groningen (302,82) in inner coords: dx=160, dy=-112 → len ≈ 195.3 inner px ≈ 179.7 svg px
  // Werkelijke hemelsbrede afstand Amsterdam → Groningen ≈ 147 km (1 cm = 25 km → 5,88 cm).
  // We kalibreren NL op 30.6 pxPerCm zodat 179.7 / 30.6 = 5,87 cm → 147 km exact klopt!
  const RULER_TASKS = [
    {
      id: 'station-brug',
      title: 'Station Bergwijk → Rivierbrug',
      prompt: 'Meet de afstand van Station Bergwijk naar het midden van de Rivierbrug.',
      mapType: 'topo',
      scaleLabel: '1 : 25.000  (1 cm = 250 m)',
      pxPerCm: 48,
      cmToUnit: 250,
      unit: 'm',
      ptA: { name: 'Station', x: 196, y: 204 },
      ptB: { name: 'Rivierbrug', x: 346, y: 196 },
      hint: 'Reken de gemeten centimeters × 250 meter.'
    },
    {
      id: 'brug-uitkijk',
      title: 'Rivierbrug → Uitkijkpunt Heuvelbos',
      prompt: 'Meet de hemelsbrede afstand van de Rivierbrug naar het Uitkijkpunt in Heuvelbos.',
      mapType: 'topo',
      scaleLabel: '1 : 25.000  (1 cm = 250 m)',
      pxPerCm: 48,
      cmToUnit: 250,
      unit: 'm',
      ptA: { name: 'Rivierbrug', x: 346, y: 196 },
      ptB: { name: 'Uitkijkpunt', x: 588, y: 162 },
      hint: 'Gebruik de schaal: 1 cm op de kaart is 250 m in het echt (4 cm = 1.000 m = 1 km).'
    },
    {
      id: 'ams-gro',
      title: 'Amsterdam → Groningen',
      prompt: 'Meet de hemelsbrede afstand van Amsterdam naar Groningen op de kaart van Nederland.',
      mapType: 'nl',
      scaleLabel: '1 : 2.500.000  (1 cm = 25 km)',
      pxPerCm: 30.6,
      cmToUnit: 25,
      unit: 'km',
      ptA: { name: 'Amsterdam', x: Math.round(180 + 142 * 0.92), y: Math.round(10 + 194 * 0.92) },
      ptB: { name: 'Groningen', x: Math.round(180 + 302 * 0.92), y: Math.round(10 + 82 * 0.92) },
      hint: '1 cm op deze kaart is 25 km in het echt. Vermenigvuldig het aantal cm dus met 25.'
    }
  ];

  function buildRulerMapSVG(task) {
    const core =
      task.mapType === 'topo'
        ? buildTopografischeKaartCore()
        : '<rect width="720" height="460" fill="#d4e6f1"/>' +
          '<path d="M292,0 L720,0 L720,460 L260,460 L248,430 L282,360 L330,220 L356,90 L336,0 Z" fill="#e9e4d7"/>' +
          '<path d="M0,340 L120,342 L150,460 L0,460 Z" fill="#e9e4d7"/>' +
          '<g transform="translate(180,10) scale(0.92)">' +
          NL_PROVINCES.map(function (p) {
            return '<path d="' + p.d + '" fill="#dce8d2" stroke="#4f665d" stroke-width="1.2"/>';
          }).join('') +
          NL_CITIES.map(function (c) {
            return (
              '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.2" fill="#1f4539" stroke="#ffffff" stroke-width="1.1"/>' +
              '<text x="' + (c.x + 6) + '" y="' + (c.y + 3) + '" font-size="9.5" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
            );
          }).join('') +
          '</g>';

    return (
      '<svg id="rulerSvg" viewBox="0 0 720 460" role="img" aria-label="Meetkaart voor opdracht ' + task.title + '">' +
      core +
      // Doelpunten A en B (subtiel gemarkeerd zodat de leerling gericht kan klikken)
      '<g pointer-events="none">' +
      '<circle cx="' + task.ptA.x + '" cy="' + task.ptA.y + '" r="14" fill="rgba(31,69,57,0.16)" stroke="#1f4539" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="' + task.ptB.x + '" cy="' + task.ptB.y + '" r="14" fill="rgba(217,119,6,0.2)" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3"/>' +
      '</g>' +
      // Dynamische liniaallaag
      '<g id="rulerOverlay" pointer-events="none"></g>' +
      // Compacte schaalbadge op de kaart
      '<g pointer-events="none" transform="translate(14,14)">' +
      '<rect width="218" height="32" rx="8" fill="#fcfaf5" fill-opacity="0.94" stroke="rgba(22,37,33,0.25)"/>' +
      '<text x="11" y="20" font-size="10" font-weight="700" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + task.scaleLabel + '</text>' +
      '</g>' +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // 6. ATLAS & ZOEKVAK (Tab 4)
  // --------------------------------------------------------------------------
  const ATLAS_ENTRIES = [
    {
      id: 'bladwijzer',
      tag: 'Zoekingang 1',
      title: 'Bladwijzer',
      short: 'Visuele overzichtskaart voorin of achterin.',
      detail: 'Op de bladwijzer zie je genummerde rechthoeken over een wereld- of Nederlandkaart. Handig als je de ligging van een gebied ongeveer weet en snel het juiste kaartblad wilt kiezen.'
    },
    {
      id: 'inhoud',
      tag: 'Zoekingang 2',
      title: 'Algemene inhoud',
      short: 'Hoofdstukindeling van de atlas.',
      detail: 'De inhoudsopgave ordent de kaarten per regio (Nederland, Europa, werelddelen) en op thema (klimaat, bevolking, economie). Ideaal om het juiste deel van de atlas te vinden.'
    },
    {
      id: 'naamregister',
      tag: 'Zoekingang 3',
      title: 'Naamregister',
      short: 'Alfabetische lijst van plaatsen + zoekvak.',
      detail: 'Weet je een plaatsnaam, rivier of berg maar niet waar die ligt? Zoek hem alfabetisch op in het naamregister; daarachter staat het kaartnummer met een zoekvak (bijv. C3) of coördinaten.'
    },
    {
      id: 'trefwoorden',
      tag: 'Zoekingang 4',
      title: 'Trefwoordenregister',
      short: 'Alfabetische lijst van onderwerpen.',
      detail: 'Wil je weten op welke kaarten iets over "vulkanisme", "neerslag" of "bevolkingsdichtheid" staat? Gebruik dan het trefwoordenregister.'
    }
  ];

  const ATLAS_SCENARIOS = [
    {
      q: 'Je wilt alle kaarten opzoeken waarop iets over "tropisch regenwoud" staat.',
      options: ['Naamregister', 'Trefwoordenregister', 'Bladwijzer'],
      correct: 1,
      feedback: 'Klopt! "Tropisch regenwoud" is een onderwerp (thema), geen plaatsnaam. Dat vind je in het trefwoordenregister.'
    },
    {
      q: 'Je hoort op het nieuws over de plaats "Breda" en wilt meteen weten op welke kaart en in welk vak die ligt.',
      options: ['Naamregister', 'Trefwoordenregister', 'Algemene inhoud'],
      correct: 0,
      feedback: 'Precies! Voor een concrete plaatsnaam gebruik je altijd het alfabetische naamregister.'
    },
    {
      q: 'Je zoekt een kaart van Zuid-Amerika en wilt snel zien welk rechthoekje om dat werelddeel staat.',
      options: ['Trefwoordenregister', 'Naamregister', 'Bladwijzer'],
      correct: 2,
      feedback: 'Goed gekozen! De bladwijzer geeft een visueel overzicht van alle kaartuitsneden.'
    },
    {
      q: 'Je wilt weten in welk deel van de atlas het hoofdstuk over Nederland staat.',
      options: ['Algemene inhoud', 'Naamregister', 'Schaalbalk'],
      correct: 0,
      feedback: 'Juist! De algemene inhoud laat de volgorde van regio’s en thema’s in de atlas zien.'
    }
  ];

  const GRID_COLS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const GRID_ROWS = ['1', '2', '3', '4'];

  const GRID_TASKS = [
    { cityId: 'groningen', city: 'Groningen', correctCell: 'E1', hint: 'Kijk rechtsboven (noordoosten) van Nederland.' },
    { cityId: 'middelburg', city: 'Middelburg', correctCell: 'A3', hint: 'Kijk helemaal linksonder in de provincie Zeeland.' },
    { cityId: 'utrecht', city: 'Utrecht', correctCell: 'C3', hint: 'Ligt vrijwel precies in het midden van Nederland.' },
    { cityId: 'maastricht', city: 'Maastricht', correctCell: 'D4', hint: 'Ligt helemaal in het zuiden van Limburg.' }
  ];

  function buildSearchGridSVG() {
    const W = 420;
    const H = 460;
    const marginL = 32;
    const marginT = 30;
    const gridW = W - marginL - 10;
    const gridH = H - marginT - 10;
    const cellW = gridW / GRID_COLS.length;
    const cellH = gridH / GRID_ROWS.length;

    const colHeaders = GRID_COLS.map(function (c, i) {
      return '<text x="' + (marginL + i * cellW + cellW / 2).toFixed(1) + '" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + c + '</text>';
    }).join('');

    const rowHeaders = GRID_ROWS.map(function (r, j) {
      return '<text x="16" y="' + (marginT + j * cellH + cellH / 2 + 5).toFixed(1) + '" text-anchor="middle" font-size="13" font-weight="700" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + r + '</text>';
    }).join('');

    const cells = [];
    for (let j = 0; j < GRID_ROWS.length; j++) {
      for (let i = 0; i < GRID_COLS.length; i++) {
        const key = GRID_COLS[i] + GRID_ROWS[j];
        cells.push(
          '<rect class="grid-cell" data-cell="' + key + '" x="' + (marginL + i * cellW).toFixed(1) +
          '" y="' + (marginT + j * cellH).toFixed(1) + '" width="' + cellW.toFixed(1) +
          '" height="' + cellH.toFixed(1) + '" tabindex="0" role="button" aria-label="Zoekvak ' + key + '"/>'
        );
      }
    }

    const provs = NL_PROVINCES.map(function (p) {
      return '<path d="' + p.d + '" fill="#dce8d2" stroke="#4f665d" stroke-width="1.2"/>';
    }).join('');

    const cities = NL_CITIES.map(function (c) {
      return (
        '<circle cx="' + c.x + '" cy="' + c.y + '" r="3.4" fill="#162521" stroke="#ffffff" stroke-width="1.1"/>' +
        '<text x="' + (c.x + 5) + '" y="' + (c.y - 5) + '" font-size="8.6" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + c.name + '</text>'
      );
    }).join('');

    return (
      '<svg id="searchGridSvg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Interactief zoekraster over Nederland">' +
      '<rect width="' + W + '" height="' + H + '" fill="#d4e6f1"/>' +
      '<g transform="translate(26,18) scale(0.92)">' + provs + cities + '</g>' +
      colHeaders + rowHeaders +
      '<g id="gridCellsLayer">' + cells.join('') + '</g>' +
      '</svg>'
    );
  }

  const OWN_ATLAS_PROMPTS = [
    'Open je eigen atlas op de overzichtskaart van Europa en controleer of alle 4 kaartelementen (titel, legenda, schaalbalk, noordpijl) zichtbaar zijn.',
    'Zoek een kaart met "neerslag" of "klimaat" op via het trefwoordenregister en vergelijk de legenda met een bevolkingskaart van hetzelfde werelddeel.',
    'Meet op een kaart van Nederland de hemelsbrede afstand tussen je eigen woonplaats en Amsterdam met een liniaal en reken die om met de schaalbalk.'
  ];

  // --------------------------------------------------------------------------
  // 7. BEGRIPPEN (12 flipcards) & WELK WOORD WEG? (3 rondes)
  // --------------------------------------------------------------------------
  const CONCEPTS = [
    { id: 'c1', cat: 'Kaartelementen', term: 'Titel', def: 'Vertelt welk gebied en welk onderwerp (en vaak welk jaartal) de kaart laat zien.', ex: 'Bijv. "Nederland — Bevolkingsdichtheid (2024)".' },
    { id: 'c2', cat: 'Kaartelementen', term: 'Legenda', def: 'Lijst die alle kleuren, lijnen, vlakken en symbolen op een kaart uitlegt.', ex: 'Zonder legenda kun je een choropleet niet aflezen.' },
    { id: 'c3', cat: 'Kaartelementen', term: 'Schaalbalk', def: 'Streepje met afstanden waarmee je kaartafstanden direct kunt omrekenen naar de werkelijkheid.', ex: 'Bij 1 : 25.000 is 4 cm op de kaart 1 km in het echt.' },
    { id: 'c4', cat: 'Kaartelementen', term: 'Noordpijl', def: 'Symbool (of windroos) dat aangeeft in welke richting het noorden ligt.', ex: 'Onmisbaar om windrichtingen goed te benoemen.' },
    { id: 'c5', cat: 'Kaartsoorten', term: 'Overzichtskaart', def: 'Kaart met algemene informatie over een gebied, zoals plaatsen, wegen, rivieren, grenzen en reliëf.', ex: 'Natuurkundig (reliëf) of staatkundig (landen).' },
    { id: 'c6', cat: 'Kaartsoorten', term: 'Thematische kaart', def: 'Kaart die één bepaald onderwerp (thema) in beeld brengt, zoals klimaat, neerslag of bevolking.', ex: 'Een choropleet is een bekende thematische kaart.' },
    { id: 'c7', cat: 'Kaartsoorten', term: 'Choropleet', def: 'Thematische kaart waarin gebieden worden ingekleurd op basis van relatieve cijfers.', ex: 'Altijd inwoners per km², niet alleen het totaal aantal!' },
    { id: 'c8', cat: 'Schaal', term: 'Grootschalig', def: 'Kaart waarop een klein gebied met veel detail staat afgebeeld. De breuk is groot.', ex: '1 : 25.000 is grootschaliger dan 1 : 1.000.000.' },
    { id: 'c9', cat: 'Schaal', term: 'Kleinschalig', def: 'Kaart waarop een heel groot gebied met weinig detail staat afgebeeld. De breuk is klein.', ex: 'Een wereldkaart is extreem kleinschalig.' },
    { id: 'c10', cat: 'Schaal', term: 'Generaliseren', def: 'Bewust vereenvoudigen en weglaten van details wanneer je een kaart verder uitzoomt.', ex: 'Losse huizen → wijkvlak → stip op een landkaart.' },
    { id: 'c11', cat: 'Kaartanalyse', term: 'Kaartanalyse', def: 'Het zoeken van patronen en verbanden binnen één kaart of door twee kaarten te vergelijken.', ex: 'Vergelijk neerslag en bevolking in Australië.' },
    { id: 'c12', cat: 'Kaartanalyse', term: 'Kaartinterpretatie', def: 'Het verklaren van kaartpatronen met behulp van eigen aardrijkskundige kennis en andere bronnen.', ex: 'Een kaart toont een patroon, maar verklaart niet zelf.' }
  ];

  const ODD_ONE_OUT = [
    {
      title: 'Ronde 1 · Kaartelementen',
      words: ['Titel', 'Legenda', 'Schaalbalk', 'Hoofdstad'],
      correct: 3,
      explanation: '"Hoofdstad" is een verschijnsel op de kaart, geen van de 4 verplichte kaartelementen (titel, legenda, schaalbalk en noordpijl).'
    },
    {
      title: 'Ronde 2 · Kaarttypen',
      words: ['Choropleet', 'Stippenkaart', 'Isolijnenkaart', 'Bladwijzer'],
      correct: 3,
      explanation: 'De eerste drie zijn thematische kaarttypen. Een "Bladwijzer" is een zoekingang in een atlas.'
    },
    {
      title: 'Ronde 3 · Schaal & Detail',
      words: ['1 : 25.000', 'Veel detail', 'Klein gebied', 'Wereldkaart'],
      correct: 3,
      explanation: 'De eerste drie horen bij een grootschalige kaart. Een wereldkaart is juist extreem kleinschalig (groot gebied, weinig detail).'
    }
  ];

  // --------------------------------------------------------------------------
  // 8. KAART-CHALLENGE (9 vragen: 3 Kennis, 3 Inzicht, 3 Toepassing)
  //    Precies 3 antwoordopties per vraag (Van Westrhenen / H9)
  // --------------------------------------------------------------------------
  function miniQuizMapSVG(kind) {
    if (kind === 'missing-legend') {
      return (
        '<svg viewBox="0 0 420 175" aria-label="Voorbeeldkaart zonder legenda">' +
        '<rect width="420" height="175" fill="#d4e6f1"/>' +
        '<rect x="14" y="12" width="228" height="28" rx="6" fill="#fcfaf5" stroke="#485c56"/>' +
        '<text x="24" y="30" font-size="11" font-weight="700" fill="#162521" font-family="Playfair Display, serif">Eiland Zilverzand — Bodem</text>' +
        '<polygon points="110,62 248,48 312,92 276,142 146,148 92,110" fill="#f5cb75" stroke="#3c4f49" stroke-width="1.5"/>' +
        '<polygon points="168,78 242,74 252,118 176,122" fill="#a8422b" opacity="0.9"/>' +
        '<polygon points="122,94 166,86 164,132 118,122" fill="#8bb4a2"/>' +
        renderScaleBar(268, 122, 92, '2 km', '1 : 50.000') +
        renderNorthArrow(386, 40, 0.72) +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 420 175" aria-label="Kleine overzichtskaart met een noordpijl die schuin staat">' +
      '<rect width="420" height="175" fill="#eef3e6"/>' +
      '<circle cx="135" cy="90" r="9" fill="#1f4539" stroke="#fff" stroke-width="2"/>' +
      '<text x="135" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#162521">Dorp A</text>' +
      '<circle cx="275" cy="90" r="9" fill="#d97706" stroke="#fff" stroke-width="2"/>' +
      '<text x="275" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#162521">Dorp B</text>' +
      '<line x1="145" y1="90" x2="265" y2="90" stroke="#485c56" stroke-width="2" stroke-dasharray="6 4"/>' +
      '<g transform="translate(362,56) rotate(90)">' +
      '<rect x="-18" y="-24" width="36" height="48" rx="7" fill="#fcfaf5" stroke="#485c56"/>' +
      '<polygon points="0,-15 7,6 0,2 -7,6" fill="#1f4539"/>' +
      '<text x="0" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="#162521">N</text>' +
      '</g>' +
      '<text x="362" y="102" text-anchor="middle" font-size="9.5" fill="#8a3b08" font-weight="700">Let op de pijl!</text>' +
      '</svg>'
    );
  }

  const QUIZ_QUESTIONS = [
    // Niveau 1 — Kennis & Kaartlezen
    {
      level: 1,
      levelName: 'Niveau 1 · Kennis',
      q: 'Welke twee gegevens moet een goede kaarttitel bijna altijd bevatten?',
      options: [
        'Het gebied en het onderwerp (en bij cijfers het jaartal).',
        'De naam van de tekenaar en de kleur van de zee.',
        'De afstand in kilometers en de schaalbreuk.'
      ],
      correct: 0,
      feedback: 'Juist! Met gebied + onderwerp weet de lezer meteen waar de kaart over gaat.'
    },
    {
      level: 1,
      levelName: 'Niveau 1 · Kennis',
      q: 'Welke atlaszoekingang gebruik je als je wilt opzoeken op welke bladzijden iets over "bevolkingsgroei" staat?',
      options: ['Naamregister', 'Trefwoordenregister', 'Noordpijl'],
      correct: 1,
      feedback: 'Goed! Onderwerpen (thema’s) zoek je altijd op in het trefwoordenregister; plaatsnamen staan in het naamregister.'
    },
    {
      level: 1,
      levelName: 'Niveau 1 · Kennis',
      q: 'Bekijk de kaart hieronder. Welk verplicht kaartelement ontbreekt?',
      media: function () { return miniQuizMapSVG('missing-legend'); },
      options: ['De titel', 'De noordpijl', 'De legenda'],
      correct: 2,
      feedback: 'Helemaal goed! Je kunt wel kleuren zien, maar je hebt geen legenda om af te lezen wat rood, geel en groen betekenen.'
    },
    // Niveau 2 — Inzicht & Schaalrekenen
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Welke van de volgende kaarten is het MEEST grootschalig?',
      options: ['1 : 25.000', '1 : 250.000', '1 : 2.500.000'],
      correct: 0,
      feedback: 'Top! Denk aan breuken: 1/25.000 is veel groter dan 1/2.500.000. Een grootschalige kaart toont een klein gebied met veel detail.'
    },
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Op een kaart met schaal 1 : 50.000 meet je 6 cm tussen twee bruggen. Hoe groot is de afstand in het echt?',
      options: ['300 meter', '3 kilometer', '30 kilometer'],
      correct: 1,
      feedback: 'Reken mee met de traptabel: 6 × 50.000 = 300.000 cm. Van cm naar km zijn 5 stappen (÷ 100.000) → 3 km.'
    },
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Let goed op de noordpijl! In welke windrichting reis je van Dorp A naar Dorp B?',
      media: function () { return miniQuizMapSVG('rotated-north'); },
      options: ['Naar het oosten', 'Naar het noorden', 'Naar het westen'],
      correct: 1,
      feedback: 'Scherp gekeken! De noordpijl wijst naar rechts, dus ligt het noorden precies aan de kant van Dorp B.'
    },
    // Niveau 3 — Toepassing & Kaartanalyse
    {
      level: 3,
      levelName: 'Niveau 3 · Toepassing',
      q: 'Een leerling kleurt op een provinciekaart (choropleet) de provincies in met het TOTAAL aantal inwoners in plaats van inwoners per km². Wat is het probleem?',
      options: [
        'Grote provincies lijken al snel "voller", omdat je het oppervlak niet meerekent.',
        'Een choropleet mag alleen in zwart-wit worden getekend.',
        'Je hebt dan geen titel en schaalbalk meer nodig.'
      ],
      correct: 0,
      feedback: 'Precies! Op een choropleet gebruik je altijd relatieve cijfers (zoals inw./km² of %), zodat grote en kleine gebieden eerlijk te vergelijken zijn.',
      biggsTip: 'Van enkelvoudig naar samenhangend: een sterk antwoord benoemt én de fout (absolute cijfers) én het gevolg (oppervlaktevertekening) én de oplossing (relatieve cijfers per km²).'
    },
    {
      level: 3,
      levelName: 'Niveau 3 · Toepassing',
      q: 'Je wilt een thematische kaart van Canada vergelijken met een bevolkingskaart van Canada. Waar moet je dan eerst op letten?',
      options: [
        'Dat beide kaarten precies evenveel tekstlabels in de zee hebben.',
        'Dat beide kaarten zoveel mogelijk dezelfde schaal, gebiedsuitsnede en tijdsaanduiding hebben.',
        'Dat één kaart grootschalig is en de andere kleinschalig.'
      ],
      correct: 1,
      feedback: 'Klopt! Alleen bij gelijke schaal, uitsnede en periode kun je kaartpatronen eerlijk over elkaar leggen en vergelijken.',
      biggsTip: 'Van enkelvoudig naar samenhangend: koppel je antwoord aan kaartanalyse — zonder gelijke schaal en jaartal schuiven patronen ten onrechte langs elkaar.'
    },
    {
      level: 3,
      levelName: 'Niveau 3 · Toepassing',
      q: 'In Australië valt veel neerslag langs de oostkust en wonen daar ook de meeste mensen. Wat mag je op basis van alleen deze twee kaarten concluderen?',
      options: [
        'De patronen vallen samen; om ze te verklaren gebruik je ook kennis over landbouw, drinkwater, temperatuur en havens.',
        'Alleen de neerslag veroorzaakt de bevolkingsspreiding, andere oorzaken bestaan niet.',
        'Je mag hieruit concluderen dat het binnenland niet op de kaart staat.'
      ],
      correct: 0,
      feedback: 'Uitstekend! Je past de gouden regel van kaartanalyse toe: kaarten laten patronen zien, maar geven zelf nog géén bewijs voor een oorzaak.',
      biggsTip: 'Van enkelvoudig naar samenhangend: een volledig aardrijkskundig antwoord combineert beschrijven (patroon op de kaart) met verklaren (meerdere oorzaken uit je voorkennis).'
    }
  ];

  // Exporteer alles schoon via één globaal object
  window.KAARTVAARDIGHEDEN_DATA = {
    NL_PROVINCES: NL_PROVINCES,
    NL_CITIES: NL_CITIES,
    INSPECTOR_ELEMENTS: INSPECTOR_ELEMENTS,
    INSPECTOR_MAPS: INSPECTOR_MAPS,
    COMPARE_PAIRS: COMPARE_PAIRS,
    SCALE_COMPARISON: SCALE_COMPARISON,
    RULER_TASKS: RULER_TASKS,
    buildRulerMapSVG: buildRulerMapSVG,
    ATLAS_ENTRIES: ATLAS_ENTRIES,
    ATLAS_SCENARIOS: ATLAS_SCENARIOS,
    GRID_COLS: GRID_COLS,
    GRID_ROWS: GRID_ROWS,
    GRID_TASKS: GRID_TASKS,
    buildSearchGridSVG: buildSearchGridSVG,
    OWN_ATLAS_PROMPTS: OWN_ATLAS_PROMPTS,
    CONCEPTS: CONCEPTS,
    ODD_ONE_OUT: ODD_ONE_OUT,
    QUIZ_QUESTIONS: QUIZ_QUESTIONS
  };
})();
