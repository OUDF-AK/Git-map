/* ==========================================================================
   ITCZ & Moesson — Interactieve 2D Wereldkaart (Onderdeel 05)
   Gebruikt Natural Earth 110m kustlijnen (../wereldkaart/js/world-geo.js)
   en optioneel OSM/Terrarium DEM-reliëf (../wereldkaart/assets/maps/).
   ========================================================================== */

window.ITCZ_MAP = (function () {
  'use strict';

  const DATA = window.ITCZ_MOESSON_DATA;

  // Equirectangulaire projectie exact passend op Natural Earth 110m (1000x500)
  const SVG_W = 1000;
  const SVG_H = 500;

  function proj(lon, lat) {
    return [((lon + 180) / 360) * SVG_W, ((90 - lat) / 180) * SVG_H];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function formatLatNl(lat) {
    const abs = Math.abs(lat);
    if (abs < 0.3) return '0° (Evenaar)';
    return abs.toFixed(1).replace('.', ',') + '° ' + (lat >= 0 ? 'NB' : 'ZB');
  }

  function formatCoordShortNl(lon, lat) {
    const latStr = Math.abs(lat).toFixed(1).replace('.', ',') + '° ' + (lat >= 0 ? 'NB' : 'ZB');
    const lonStr = Math.abs(lon).toFixed(1).replace('.', ',') + '° ' + (lon >= 0 ? 'OL' : 'WL');
    return latStr + ' · ' + lonStr;
  }

  // Regio-presets (viewBox in 1000x500 SVG-eenheden)
  const REGIONS = {
    world: { x: 0, y: 22, w: 1000, h: 456, label: 'Wereld' },
    'africa-asia': { x: 410, y: 80, w: 460, h: 270, label: 'Afrika & Azië' },
    'south-asia': { x: 605, y: 108, w: 255, h: 185, label: 'Zuid-Azië & Indische Oceaan' }
  };

  // Kaartlayer-presets
  const LAYER_PRESETS = {
    all: {
      itcz: true,
      rain: true,
      wind: true,
      pressure: true,
      graticule: true,
      sun: true,
      stations: true
    },
    'itcz-rain': {
      itcz: true,
      rain: true,
      wind: false,
      pressure: false,
      graticule: true,
      sun: true,
      stations: true
    },
    'pressure-wind': {
      itcz: true,
      rain: false,
      wind: true,
      pressure: true,
      graticule: true,
      sun: false,
      stations: false
    }
  };

  // Interne state
  let initialized = false;
  let isActive = false;
  let currentMonth = 6; // Juli
  let currentRegion = 'world';
  let currentBasemap = 'overview';
  let labelsVisible = true;
  let selectedStationId = null;

  const layers = {
    itcz: true,
    rain: true,
    wind: true,
    pressure: true,
    graticule: true,
    sun: true,
    stations: true
  };

  // ViewBox animatie-state
  const vb = { x: 0, y: 22, w: 1000, h: 456 };
  const targetVb = { x: 0, y: 22, w: 1000, h: 456 };
  let isPanning = false;
  let panStartClient = { x: 0, y: 0 };
  let panStartVb = { x: 0, y: 0 };
  let panMoved = false;

  // Callbacks naar app.js
  let callbacks = {
    onSelectMonth: null,
    onStateChange: null
  };

  // DOM & SVG referenties
  let svgWrap = null;
  let svgEl = null;
  let titleTextEl = null;
  let subtitleTextEl = null;
  let scaleBarEl = null;
  let scaleLabelEl = null;
  let stationCardEl = null;
  let basemapOverviewG = null;
  let basemapReliefG = null;
  let layerGroups = {};
  let dynamicWindPaths = [];
  let flowPhase = 0;

  // ------------------------------------------------------------------------
  // SVG-paden bouwen voor vloeiende curven
  // ------------------------------------------------------------------------
  function buildItczRibbonPath(monthFloat, halfWidthDeg, extraLatFn) {
    const upper = [];
    const lower = [];
    for (let lon = -180; lon <= 180; lon += 4) {
      const baseLat = DATA.getItczLatForMonth(lon, monthFloat);
      const extra = extraLatFn ? extraLatFn(lon, baseLat) : halfWidthDeg;
      const latTop = clamp(baseLat + extra, -82, 82);
      const latBot = clamp(baseLat - extra, -82, 82);
      const [ux, uy] = proj(lon, latTop);
      const [lx, ly] = proj(lon, latBot);
      upper.push((lon === -180 ? 'M' : 'L') + ux.toFixed(1) + ',' + uy.toFixed(1));
      lower.push('L' + lx.toFixed(1) + ',' + ly.toFixed(1));
    }
    return upper.join('') + lower.reverse().join('') + 'Z';
  }

  function buildItczLinePath(latFn) {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 3) {
      const [x, y] = proj(lon, latFn(lon));
      pts.push((lon === -180 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1));
    }
    return pts.join('');
  }

  function buildCurvePath(lonLatPoints) {
    if (!lonLatPoints.length) return '';
    return lonLatPoints
      .map((pt, i) => {
        const [x, y] = proj(pt[0], pt[1]);
        return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1);
      })
      .join('');
  }

  // Eenvoudige ellips op (lon, lat) met (rLon, rLat) in graden
  function rainEllipseMarkup(lon, lat, rLon, rLat, fill, opacity) {
    const [cx, cy] = proj(lon, lat);
    const rx = (rLon / 360) * SVG_W;
    const ry = (rLat / 180) * SVG_H;
    return (
      '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) +
      '" rx="' + rx.toFixed(1) + '" ry="' + ry.toFixed(1) +
      '" fill="' + fill + '" fill-opacity="' + opacity.toFixed(2) + '" />'
    );
  }

  // ------------------------------------------------------------------------
  // SVG-structuur aanmaken (eenmalig bij init)
  // ------------------------------------------------------------------------
  function buildBaseSvg() {
    const worldPaths = window.GEO_WORLD_PATHS || {};
    const landIds = ['noord-amerika', 'zuid-amerika', 'europa', 'afrika', 'azie', 'oceanie'];
    const allLand = [];
    const landMarkupParts = [];

    landIds.forEach((cid) => {
      const paths = worldPaths[cid] || [];
      paths.forEach((d) => {
        allLand.push(d);
        landMarkupParts.push('<path d="' + d + '" />');
      });
    });

    const antarctica = worldPaths['antarctica'] || [];
    const antMarkup = antarctica.map((d) => {
      allLand.push(d);
      return '<path d="' + d + '" />';
    }).join('');

    const clipPaths = allLand.map((d) => '<path d="' + d + '" />').join('');

    // Graadnet & keerkringen
    const graticuleParts = [];
    for (let lon = -150; lon <= 150; lon += 30) {
      const [x] = proj(lon, 0);
      const isPrime = lon === 0;
      graticuleParts.push(
        '<line x1="' + x.toFixed(1) + '" y1="0" x2="' + x.toFixed(1) + '" y2="500" ' +
        'stroke="#2D6282" stroke-width="' + (isPrime ? '0.8' : '0.45') + '" ' +
        'stroke-opacity="' + (isPrime ? '0.42' : '0.24') + '" />'
      );
    }

    const latDefs = [
      { lat: 60, dashed: false, label: '60° NB' },
      { lat: 30, dashed: false, label: '30° NB' },
      { lat: 23.5, dashed: true, label: 'Kreeftskeerkring (23,5° NB)', isTropic: true },
      { lat: 0, dashed: false, label: '0° Evenaar', isEquator: true },
      { lat: -23.5, dashed: true, label: 'Steenbokskeerkring (23,5° ZB)', isTropic: true },
      { lat: -30, dashed: false, label: '30° ZB' },
      { lat: -60, dashed: false, label: '60° ZB' }
    ];

    latDefs.forEach((ld) => {
      const [, y] = proj(0, ld.lat);
      const stroke = ld.isEquator ? '#122634' : ld.isTropic ? '#7F6A45' : '#2D6282';
      const sw = ld.isEquator ? '1.05' : ld.isTropic ? '0.75' : '0.45';
      const op = ld.isEquator ? '0.58' : ld.isTropic ? '0.55' : '0.24';
      const dash = ld.dashed ? 'stroke-dasharray="4 3"' : '';
      graticuleParts.push(
        '<line x1="0" y1="' + y.toFixed(1) + '" x2="1000" y2="' + y.toFixed(1) + '" ' +
        'stroke="' + stroke + '" stroke-width="' + sw + '" stroke-opacity="' + op + '" ' + dash + ' />'
      );
      if (ld.isEquator || ld.isTropic) {
        graticuleParts.push(
          '<text class="itcz-lat-label itcz-map-label" x="14" y="' + (y - 2.6).toFixed(1) + '">' + ld.label + '</text>'
        );
      } else {
        graticuleParts.push(
          '<text class="itcz-deg-label" x="10" y="' + (y - 2.4).toFixed(1) + '">' + ld.label + '</text>'
        );
      }
    });

    // Referentielijnen ITCZ Jan & Jul (blijven subtiel zichtbaar voor vergelijking)
    const janRefPath = buildItczLinePath(DATA.getItczLatJanuary);
    const julRefPath = buildItczLinePath(DATA.getItczLatJuly);

    // Kustlijnen overlay boven reliëf en regen
    const coastOverlay = landMarkupParts.join('');

    svgWrap.innerHTML =
      '<svg id="itcz-map-svg" viewBox="' + vb.x + ' ' + vb.y + ' ' + vb.w + ' ' + vb.h + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Interactieve 2D ITCZ- en windkaart van de wereld">' +
        '<defs>' +
          '<clipPath id="itcz-land-clip">' + clipPaths + '</clipPath>' +
          '<marker id="arrow-trade" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="4.6" markerHeight="4.6" orient="auto">' +
            '<path d="M 0 1 L 9 5 L 0 9 z" fill="#1E5372" />' +
          '</marker>' +
          '<marker id="arrow-monsoon" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.2" markerHeight="5.2" orient="auto">' +
            '<path d="M 0 1 L 9 5 L 0 9 z" fill="#C2590A" />' +
          '</marker>' +
          '<marker id="arrow-monsoon-dry" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="4.8" markerHeight="4.8" orient="auto">' +
            '<path d="M 0 1 L 9 5 L 0 9 z" fill="#0E7490" />' +
          '</marker>' +
        '</defs>' +

        // Ondergrond 1: Rustige overzichtskaart
        '<g id="itcz-basemap-overview">' +
          '<rect x="0" y="0" width="1000" height="500" fill="#CFE2EE" />' +
          '<g fill="#EAE2CF" stroke="#9AA398" stroke-width="0.55">' + landMarkupParts.join('') + '</g>' +
          '<g fill="#E4ECEF" stroke="#94A8B5" stroke-width="0.5">' + antMarkup + '</g>' +
        '</g>' +

        // Ondergrond 2: OSM/Terrarium DEM reliëf (hergebruikt uit ../wereldkaart)
        '<g id="itcz-basemap-relief" class="is-hidden">' +
          '<rect x="0" y="0" width="1000" height="500" fill="#B6D7E8" />' +
          '<image href="../wereldkaart/assets/maps/world-ocean-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" opacity="0.82" />' +
          '<g clip-path="url(#itcz-land-clip)">' +
            '<image href="../wereldkaart/assets/maps/world-relief-osm.png" x="0" y="0" width="1000" height="500" preserveAspectRatio="none" opacity="0.84" />' +
          '</g>' +
          '<g fill="#E6ECF0" stroke="#7A9CB2" stroke-width="0.45" opacity="0.85">' + antMarkup + '</g>' +
        '</g>' +

        // Laag: Neerslagzone
        '<g id="itcz-layer-rain" pointer-events="none"></g>' +

        // Subtiele kustlijn over neerslag zodat continenten altijd haarscherp blijven
        '<g fill="none" stroke="#2D4A57" stroke-width="0.55" stroke-opacity="0.52" pointer-events="none">' + coastOverlay + '</g>' +

        // Laag: Breedtegraden & keerkringen
        '<g id="itcz-layer-graticule" pointer-events="none">' + graticuleParts.join('') + '</g>' +

        // Laag: Loodrechte zonnestand (Zenit)
        '<g id="itcz-layer-sun" pointer-events="none"></g>' +

        // Laag: ITCZ-lijn + referentie jan/jul
        '<g id="itcz-layer-itcz" pointer-events="none">' +
          '<path d="' + janRefPath + '" fill="none" stroke="#1E5372" stroke-width="0.9" stroke-dasharray="3 3" stroke-opacity="0.45" />' +
          '<path d="' + julRefPath + '" fill="none" stroke="#B84233" stroke-width="0.9" stroke-dasharray="3 3" stroke-opacity="0.45" />' +
          '<path id="itcz-active-halo" d="" fill="none" stroke="#FAF9F5" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85" />' +
          '<path id="itcz-active-line" d="" fill="none" stroke="#C93B2B" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" />' +
          '<g id="itcz-active-badge"></g>' +
        '</g>' +

        // Laag: Windsystemen (passaten & moesson)
        '<g id="itcz-layer-wind" pointer-events="none"></g>' +

        // Laag: Luchtdrukgebieden (H/L)
        '<g id="itcz-layer-pressure" pointer-events="none"></g>' +

        // Laag: Klikbare meetlocaties
        '<g id="itcz-layer-stations"></g>' +
      '</svg>';

    svgEl = document.getElementById('itcz-map-svg');
    basemapOverviewG = document.getElementById('itcz-basemap-overview');
    basemapReliefG = document.getElementById('itcz-basemap-relief');

    layerGroups = {
      rain: document.getElementById('itcz-layer-rain'),
      graticule: document.getElementById('itcz-layer-graticule'),
      sun: document.getElementById('itcz-layer-sun'),
      itcz: document.getElementById('itcz-layer-itcz'),
      wind: document.getElementById('itcz-layer-wind'),
      pressure: document.getElementById('itcz-layer-pressure'),
      stations: document.getElementById('itcz-layer-stations')
    };

    bindMapInteractions();
  }

  // ------------------------------------------------------------------------
  // Dynamische lagen updaten op basis van currentMonth
  // ------------------------------------------------------------------------
  function updateRainLayer(monthFloat, summerT) {
    const g = layerGroups.rain;
    if (!g) return;

    // 3 gelaagde neerslagbanden langs de ITCZ (kleurblindvriendelijk blauw/cyaan)
    const outer = buildItczRibbonPath(monthFloat, 10.5, (lon) => {
      // Iets breder boven oceanen/tropen en Zuid-Azië in de zomer
      const asiaBoost = (lon > 65 && lon < 105) ? 4.0 * summerT : 0;
      const ausBoost = (lon > 110 && lon < 145) ? 3.5 * (1 - summerT) : 0;
      return 10.0 + asiaBoost + ausBoost;
    });
    const mid = buildItczRibbonPath(monthFloat, 6.2, (lon) => {
      const asiaBoost = (lon > 68 && lon < 100) ? 3.0 * summerT : 0;
      return 6.0 + asiaBoost;
    });
    const core = buildItczRibbonPath(monthFloat, 3.0);

    // Extra seizoensgebonden stuwings-/moessonneerslagkernen
    const cells = [];
    // Zomer (noordelijk halfrond): India, Golf van Bengalen, ZO-Azië, West-Afrika/Sahel
    if (summerT > 0.15) {
      const op = summerT;
      cells.push(rainEllipseMarkup(73, 17, 6.5, 8.5, '#0369A1', 0.36 * op));   // West-Ghats / Mumbai
      cells.push(rainEllipseMarkup(89, 23, 11, 8.5, '#0284C7', 0.38 * op));    // Golf van Bengalen / Assam
      cells.push(rainEllipseMarkup(104, 15, 11, 9, '#0EA5E9', 0.28 * op));     // Zuidoost-Azië
      cells.push(rainEllipseMarkup(5, 8, 13, 6.5, '#0284C7', 0.32 * op));      // Golf van Guinee / Nigeria
      cells.push(rainEllipseMarkup(2, 13.5, 15, 5.5, '#38BDF8', 0.26 * op));   // Sahel
      cells.push(rainEllipseMarkup(37, 9, 8, 6.5, '#0EA5E9', 0.24 * op));      // Ethiopisch Hoogland
    }
    // Winter (zuidelijk halfrond): Indonesië, Noord-Australië, ZO-Afrika, Amazone
    if (summerT < 0.85) {
      const op = 1 - summerT;
      cells.push(rainEllipseMarkup(130, -13, 13, 8, '#0284C7', 0.36 * op));    // Noord-Australië (Darwin)
      cells.push(rainEllipseMarkup(112, -4, 18, 8.5, '#0369A1', 0.32 * op));   // Indonesië
      cells.push(rainEllipseMarkup(42, -14, 12, 9, '#0EA5E9', 0.28 * op));     // Madagaskar / ZO-Afrika
      cells.push(rainEllipseMarkup(-60, -8, 17, 11, '#0284C7', 0.30 * op));    // Amazone
    }
    // Singapore / Maritiem Continent (heel jaar vochtig)
    cells.push(rainEllipseMarkup(105, 1.5, 12, 7.5, '#0369A1', 0.24));

    g.innerHTML =
      '<path d="' + outer + '" fill="#38BDF8" fill-opacity="0.22" />' +
      '<path d="' + mid + '" fill="#0EA5E9" fill-opacity="0.28" />' +
      '<path d="' + core + '" fill="#0369A1" fill-opacity="0.30" />' +
      cells.join('');
  }

  function updateItczLayer(monthFloat) {
    const halo = document.getElementById('itcz-active-halo');
    const line = document.getElementById('itcz-active-line');
    const badge = document.getElementById('itcz-active-badge');
    if (!halo || !line || !badge) return;

    const d = buildItczLinePath((lon) => DATA.getItczLatForMonth(lon, monthFloat));
    halo.setAttribute('d', d);
    line.setAttribute('d', d);

    // Compact ITCZ-label boven de Indische Oceaan/India (~62° OL, goed zichtbaar in alle regio's)
    const labelLon = 62;
    const labelLat = DATA.getItczLatForMonth(labelLon, monthFloat);
    const [bx, by] = proj(labelLon, labelLat);
    const ly = by - 9;
    badge.innerHTML =
      '<g class="itcz-map-label">' +
        '<rect x="' + (bx - 21).toFixed(1) + '" y="' + (ly - 5.5).toFixed(1) + '" width="42" height="10.5" rx="2.5" fill="#C93B2B" stroke="#FAF9F5" stroke-width="0.8" />' +
        '<text x="' + bx.toFixed(1) + '" y="' + (ly + 2.2).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.1" font-weight="600" fill="#FAF9F5">ITCZ (L)</text>' +
      '</g>';
  }

  function updateSunLayer(monthFloat) {
    const g = layerGroups.sun;
    if (!g) return;
    const sunLat = DATA.getSunLatForMonth(monthFloat);
    const [, sy] = proj(0, sunLat);
    const [sx] = proj(40, sunLat); // zichtbaar in wereld en Afrika & Azië
    const [sxIndia] = proj(85, sunLat);
    const badgeX = currentRegion === 'south-asia' ? sxIndia : sx;

    g.innerHTML =
      '<line x1="0" y1="' + sy.toFixed(1) + '" x2="1000" y2="' + sy.toFixed(1) + '" ' +
      'stroke="#D97706" stroke-width="1.35" stroke-dasharray="6 4" stroke-opacity="0.92" />' +
      '<g transform="translate(' + badgeX.toFixed(1) + ',' + sy.toFixed(1) + ')">' +
        '<circle r="4.6" fill="#FDE047" stroke="#B45309" stroke-width="1.1" />' +
        '<g class="itcz-map-label">' +
          '<rect x="7" y="-5.6" width="60" height="11.2" rx="2.5" fill="#FEF3C7" stroke="#D97706" stroke-width="0.8" />' +
          '<text x="37" y="2.2" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="5.6" font-weight="600" fill="#92400E">Zenit ' + formatLatNl(sunLat).replace(' (Evenaar)', '') + '</text>' +
        '</g>' +
      '</g>';
  }

  function pressureBadgeMarkup(lon, lat, type, scale, sublabel) {
    if (scale < 0.28) return '';
    const [px, py] = proj(lon, lat);
    const r = 6.2 + scale * 3.4;
    const isHigh = type === 'H';
    const fill = isHigh ? '#1E5372' : '#C93B2B';
    const op = clamp(0.32 + scale * 0.66, 0.3, 0.98);
    const fontSize = 7.4 + scale * 3.0;
    const labelHtml = sublabel
      ? '<text class="itcz-pressure-sub itcz-map-label" x="' + px.toFixed(1) + '" y="' + (py + r + 7.2).toFixed(1) + '" text-anchor="middle">' + sublabel + '</text>'
      : '';
    return (
      '<g opacity="' + op.toFixed(2) + '">' +
        '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + fill + '" stroke="#FAF9F5" stroke-width="1.1" />' +
        '<text x="' + px.toFixed(1) + '" y="' + (py + fontSize * 0.35).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="' + fontSize.toFixed(1) + '" font-weight="700" fill="#FAF9F5">' + type + '</text>' +
        labelHtml +
      '</g>'
    );
  }

  function updatePressureLayer(monthFloat, summerT) {
    const g = layerGroups.pressure;
    if (!g) return;
    const parts = [];
    const latShift = (summerT - 0.5) * 9; // Subtropische H-gordel schuift ~4,5° mee

    // Permanente/halfpermanente subtropische H-gebieden
    parts.push(pressureBadgeMarkup(-32, 32 + latShift, 'H', 0.72, 'Azoren-H'));
    parts.push(pressureBadgeMarkup(-140, 32 + latShift, 'H', 0.65, ''));
    parts.push(pressureBadgeMarkup(-18, -28 + latShift * 0.6, 'H', 0.62, ''));
    parts.push(pressureBadgeMarkup(66, -27 + latShift * 0.6, 'H', 0.52 + summerT * 0.38, summerT > 0.55 ? 'Ind. Oceaan H' : ''));
    parts.push(pressureBadgeMarkup(-105, -28 + latShift * 0.6, 'H', 0.58, ''));

    // Sahara/Arabië subtropisch hoog in de winter, zwakker in zomer
    parts.push(pressureBadgeMarkup(14, 28, 'H', (1 - summerT) * 0.78, (1 - summerT) > 0.5 ? 'Sahara-H' : ''));

    // Australië: H in juli (zuidelijke winter), L in januari (zuidelijke zomer)
    if (summerT > 0.45) {
      parts.push(pressureBadgeMarkup(132, -26, 'H', (summerT - 0.35) * 1.1, 'Australië-H'));
    } else {
      parts.push(pressureBadgeMarkup(131, -16, 'L', (0.65 - summerT) * 1.15, 'Moessonlaag'));
    }

    // Azië / India: krachtig Thermisch L in zomer, Siberisch/Aziatisch H in winter
    if (summerT >= 0.42) {
      const s = clamp((summerT - 0.35) / 0.65, 0, 1);
      parts.push(pressureBadgeMarkup(73, 28, 'L', 0.35 + s * 0.72, 'Thermisch laag'));
    }
    if (summerT <= 0.58) {
      const s = clamp((0.65 - summerT) / 0.65, 0, 1);
      parts.push(pressureBadgeMarkup(92, 42, 'H', 0.35 + s * 0.78, 'Aziatisch hoog'));
    }

    // Equatoriale L-centra langs ITCZ (Afrika & Zuid-Amerika)
    parts.push(pressureBadgeMarkup(18, DATA.getItczLatForMonth(18, monthFloat), 'L', 0.56, ''));
    parts.push(pressureBadgeMarkup(-60, DATA.getItczLatForMonth(-60, monthFloat), 'L', 0.52, ''));

    g.innerHTML = parts.join('');
  }

  function updateWindLayer(monthFloat, summerT) {
    const g = layerGroups.wind;
    if (!g) return;
    dynamicWindPaths = [];

    const parts = [];
    const flowMarkup = [];

    function addArrow(points, kind) {
      const d = buildCurvePath(points);
      let stroke = '#1E5372';
      let sw = 1.35;
      let marker = 'url(#arrow-trade)';
      let op = 0.84;

      if (kind === 'monsoon-wet') {
        stroke = '#C2590A';
        sw = 2.05;
        marker = 'url(#arrow-monsoon)';
        op = 0.94;
        parts.push('<path d="' + d + '" fill="none" stroke="#FAF9F5" stroke-width="3.4" stroke-opacity="0.58" stroke-linecap="round" />');
      } else if (kind === 'monsoon-dry') {
        stroke = '#0E7490';
        sw = 1.8;
        marker = 'url(#arrow-monsoon-dry)';
        op = 0.90;
        parts.push('<path d="' + d + '" fill="none" stroke="#FAF9F5" stroke-width="3.0" stroke-opacity="0.50" stroke-linecap="round" />');
      }

      parts.push(
        '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw +
        '" stroke-opacity="' + op + '" stroke-linecap="round" marker-end="' + marker + '" />'
      );

      // Geanimeerde streeppuls erbovenop
      const pulseColor = kind === 'monsoon-wet' ? '#FEF08A' : kind === 'monsoon-dry' ? '#CFFAFE' : '#BAE6FD';
      const id = 'itcz-wf-' + flowMarkup.length;
      flowMarkup.push(
        '<path id="' + id + '" d="' + d + '" fill="none" stroke="' + pulseColor + '" ' +
        'stroke-width="' + (sw * 0.62).toFixed(2) + '" stroke-dasharray="3.5 9.5" stroke-linecap="round" stroke-opacity="0.72" />'
      );
      dynamicWindPaths.push({ id, dir: 1 });
    }

    // 1. Mondiale NO-passaten (waaien vanaf ~29° NB naar de ITCZ, buigen naar rechts -> richting ZW)
    const neLons = [-150, -125, -45, -20, 18, 150, 170];
    neLons.forEach((lon) => {
      const itczLat = DATA.getItczLatForMonth(lon - 8, monthFloat);
      const startLat = 30 + (summerT - 0.5) * 6;
      const endLat = Math.max(itczLat + 2.5, 2);
      if (startLat - endLat < 8) return;
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const lat = lerp(startLat, endLat, u);
        const dLon = -Math.pow(u, 1.15) * 14;
        pts.push([clamp(lon + dLon, -178, 178), lat]);
      }
      addArrow(pts, 'trade');
    });

    // 2. Mondiale ZO-passaten (waaien vanaf ~28° ZB naar de ITCZ, buigen naar links -> richting NW)
    const seLons = [-145, -118, -32, -8, 152, 172];
    seLons.forEach((lon) => {
      const itczLat = DATA.getItczLatForMonth(lon - 8, monthFloat);
      const startLat = -28 + (summerT - 0.5) * 5;
      const endLat = Math.min(itczLat - 2.5, -2);
      if (endLat - startLat < 8) return;
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const u = i / 8;
        const lat = lerp(startLat, endLat, u);
        const dLon = -Math.pow(u, 1.15) * 13;
        pts.push([clamp(lon + dLon, -178, 178), lat]);
      }
      addArrow(pts, 'trade');
    });

    // 3. Dynamische moesson- & Coriolis-oversteek bij Indische Oceaan, India, West-Afrika en Australië
    if (summerT >= 0.45) {
      // ZOMER: ZO-passaat steekt de evenaar over en buigt door Coriolis scherp naar rechts -> ZW-moesson!
      [56, 68, 80, 92].forEach((sLon) => {
        const targetLat = clamp(DATA.getItczLatForMonth(sLon + 6, monthFloat) - 2.5, 10, 26);
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          const u = i / 12;
          const lat = lerp(-22, targetLat, u);
          let lonOffset = 0;
          if (lat < 0) {
            const fracS = (lat + 22) / 22;
            lonOffset = -Math.sin(fracS * Math.PI * 0.5) * 9.5;
          } else {
            const fracN = lat / Math.max(8, targetLat);
            lonOffset = -9.5 + Math.pow(fracN, 1.28) * 19;
          }
          pts.push([sLon + lonOffset, lat]);
        }
        addArrow(pts, 'monsoon-wet');
      });

      // West-Afrikaanse ZW-moesson (steekt over de Golf van Guinee naar Sahel)
      [-4, 5].forEach((sLon) => {
        const targetLat = clamp(DATA.getItczLatForMonth(sLon, monthFloat) - 2, 8, 17);
        const pts = [];
        for (let i = 0; i <= 10; i++) {
          const u = i / 10;
          const lat = lerp(-15, targetLat, u);
          let lonOffset = 0;
          if (lat < 0) {
            lonOffset = -Math.sin(((lat + 15) / 15) * Math.PI * 0.5) * 6.5;
          } else {
            lonOffset = -6.5 + Math.pow(lat / Math.max(6, targetLat), 1.25) * 13.5;
          }
          pts.push([sLon + lonOffset, lat]);
        }
        addArrow(pts, 'monsoon-wet');
      });

      // Droge ZO-passaat boven Noord-Australië in juli
      [126, 138].forEach((sLon) => {
        const pts = [
          [sLon + 6, -24],
          [sLon + 1, -17],
          [sLon - 6, -10]
        ];
        addArrow(pts, 'trade');
      });

      // Windlabels
      const [wx, wy] = proj(64, 10);
      parts.push(
        '<g class="itcz-map-label">' +
          '<rect x="' + (wx - 31).toFixed(1) + '" y="' + (wy - 5.2).toFixed(1) + '" width="62" height="10.4" rx="2.5" fill="rgba(255,247,237,0.94)" stroke="#C2590A" stroke-width="0.7" />' +
          '<text x="' + wx.toFixed(1) + '" y="' + (wy + 2.2).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="5.6" font-weight="600" fill="#9A3412">ZW-moesson</text>' +
        '</g>'
      );
    } else {
      // WINTER: Droge aflandige NO-moesson over India + oversteek naar NW-moesson in Noord-Australië!
      [69, 80, 91].forEach((sLon) => {
        const targetLat = DATA.getItczLatForMonth(sLon - 12, monthFloat) + 2;
        const pts = [];
        for (let i = 0; i <= 10; i++) {
          const u = i / 10;
          const lat = lerp(29, targetLat, u);
          const lon = sLon - Math.pow(u, 1.15) * 14;
          pts.push([lon, lat]);
        }
        addArrow(pts, 'monsoon-dry');
      });

      // Overstekende NO-passaat -> NW-moesson richting Noord-Australië (Darwin)
      [112, 126].forEach((sLon) => {
        const targetLat = clamp(DATA.getItczLatForMonth(sLon + 6, monthFloat), -16, -9);
        const pts = [];
        for (let i = 0; i <= 12; i++) {
          const u = i / 12;
          const lat = lerp(16, targetLat, u);
          let lonOffset = 0;
          if (lat > 0) {
            lonOffset = -Math.sin((1 - lat / 16) * Math.PI * 0.5) * 7.5;
          } else {
            lonOffset = -7.5 + Math.pow(lat / targetLat, 1.28) * 16;
          }
          pts.push([sLon + lonOffset, lat]);
        }
        addArrow(pts, 'monsoon-wet');
      });

      // Droge NO-passaat / Harmattan over West-Afrika
      [4, 14].forEach((sLon) => {
        const pts = [
          [sLon + 6, 25],
          [sLon + 1, 16],
          [sLon - 6, 7]
        ];
        addArrow(pts, 'trade');
      });

      const [wx, wy] = proj(73, 13);
      parts.push(
        '<g class="itcz-map-label">' +
          '<rect x="' + (wx - 31).toFixed(1) + '" y="' + (wy - 5.2).toFixed(1) + '" width="62" height="10.4" rx="2.5" fill="rgba(236,254,255,0.94)" stroke="#0E7490" stroke-width="0.7" />' +
          '<text x="' + wx.toFixed(1) + '" y="' + (wy + 2.2).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="5.6" font-weight="600" fill="#155E75">NO-moesson</text>' +
        '</g>'
      );
      const [ax, ay] = proj(124, -6);
      parts.push(
        '<g class="itcz-map-label">' +
          '<rect x="' + (ax - 32).toFixed(1) + '" y="' + (ay - 5.2).toFixed(1) + '" width="64" height="10.4" rx="2.5" fill="rgba(255,247,237,0.94)" stroke="#C2590A" stroke-width="0.7" />' +
          '<text x="' + ax.toFixed(1) + '" y="' + (ay + 2.2).toFixed(1) + '" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-size="5.6" font-weight="600" fill="#9A3412">NW-moesson</text>' +
        '</g>'
      );
    }

    // Korte passaatlabels op de Atlantische Oceaan
    const [txN, tyN] = proj(-36, 17);
    const [txS, tyS] = proj(-26, -15);
    parts.push(
      '<text class="itcz-wind-tag itcz-map-label" x="' + txN.toFixed(1) + '" y="' + tyN.toFixed(1) + '" text-anchor="middle">NO-passaat</text>' +
      '<text class="itcz-wind-tag itcz-map-label" x="' + txS.toFixed(1) + '" y="' + tyS.toFixed(1) + '" text-anchor="middle">ZO-passaat</text>'
    );

    g.innerHTML = parts.join('') + flowMarkup.join('');
  }

  function updateStationsLayer() {
    const g = layerGroups.stations;
    if (!g) return;
    const list = DATA.MAP_STATIONS || [];
    const mIdx = Math.round(currentMonth) % 12;

    g.innerHTML = list.map((st) => {
      const [sx, sy] = proj(st.lon, st.lat);
      const isSel = st.id === selectedStationId;
      const rain = st.rainMm[mIdx];
      const dotColor = isSel ? '#D97706' : '#214037';
      const ringColor = isSel ? '#FEF08A' : '#FAF9F5';
      const labelDx = st.id === 'mumbai' ? -8 : st.id === 'niamey' ? 0 : 7;
      const labelDy = st.id === 'niamey' ? -7 : st.id === 'delhi' ? -6 : 2.2;
      const anchor = st.id === 'mumbai' ? 'end' : st.id === 'niamey' ? 'middle' : 'start';

      return (
        '<g class="itcz-station-marker' + (isSel ? ' is-selected' : '') + '" data-station-id="' + st.id + '" role="button" tabindex="0" aria-label="Meetlocatie ' + st.name + ', ' + rain + ' mm regen">' +
          '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="9" fill="transparent" />' +
          (isSel ? '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="6.6" fill="#D97706" fill-opacity="0.28" />' : '') +
          '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="4.0" fill="' + dotColor + '" stroke="' + ringColor + '" stroke-width="1.35" />' +
          '<text class="itcz-station-label" x="' + (sx + labelDx).toFixed(1) + '" y="' + (sy + labelDy).toFixed(1) + '" text-anchor="' + anchor + '">' + st.name + '</text>' +
        '</g>'
      );
    }).join('');

    g.querySelectorAll('.itcz-station-marker').forEach((el) => {
      const id = el.getAttribute('data-station-id');
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        selectStation(id);
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectStation(id);
        }
      });
    });
  }

  function renderStationCard() {
    if (!stationCardEl) return;
    if (!selectedStationId) {
      stationCardEl.classList.add('hidden');
      return;
    }

    const st = (DATA.MAP_STATIONS || []).find((s) => s.id === selectedStationId);
    if (!st) {
      stationCardEl.classList.add('hidden');
      return;
    }

    const mIdx = Math.round(currentMonth) % 12;
    const mObj = DATA.MONTHS_NL[mIdx];
    const rain = st.rainMm[mIdx];
    const temp = st.tempC[mIdx];
    const itczLatHere = DATA.getItczLatForMonth(st.lon, currentMonth);
    const diff = itczLatHere - st.lat;
    let itczPosText = 'Nabij ITCZ';
    if (diff > 4) itczPosText = 'ITCZ ten noorden (' + Math.round(diff) + '°)';
    else if (diff < -4) itczPosText = 'ITCZ ten zuiden (' + Math.round(Math.abs(diff)) + '°)';

    const isSummer = mIdx >= 4 && mIdx <= 8;
    const isWinter = mIdx === 10 || mIdx === 11 || mIdx <= 2;
    const windText = isSummer ? st.summerWind : isWinter ? st.winterWind : st.transitionWind;
    const explainText = isSummer ? st.explainSummer : isWinter ? st.explainWinter : st.explainTransition;

    // Mini SVG neerslaggrafiek (12 klikbare maandbalken)
    const maxRain = Math.max(200, ...st.rainMm);
    const bars = st.rainMm.map((val, i) => {
      const h = Math.max(2, (val / maxRain) * 52);
      const x = 6 + i * 21;
      const y = 58 - h;
      const isCur = i === mIdx;
      const fill = isCur ? '#D97706' : '#0284C7';
      return (
        '<g class="itcz-mini-bar" data-bar-month="' + i + '" role="button" tabindex="0" aria-label="' + DATA.MONTHS_NL[i].name + ': ' + val + ' mm">' +
          '<rect x="' + x + '" y="4" width="17" height="58" fill="transparent" />' +
          '<rect x="' + (x + 1.5) + '" y="' + y.toFixed(1) + '" width="14" height="' + h.toFixed(1) + '" rx="1.5" fill="' + fill + '" fill-opacity="' + (isCur ? '1' : '0.78') + '" />' +
          '<text x="' + (x + 8.5) + '" y="70" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.8" font-weight="' + (isCur ? '600' : '400') + '" fill="' + (isCur ? '#122634' : '#5F666C') + '">' + DATA.MONTHS_NL[i].short.slice(0, 1) + '</text>' +
        '</g>'
      );
    }).join('');

    stationCardEl.innerHTML =
      '<div class="itcz-sc-head">' +
        '<div>' +
          '<span class="itcz-sc-kicker">' + st.koppen + '</span>' +
          '<h3>' + st.name + ', ' + st.country + '</h3>' +
          '<span class="itcz-sc-coord">' + formatCoordShortNl(st.lon, st.lat) + '</span>' +
        '</div>' +
        '<button type="button" id="itcz-station-close" class="mini-btn" aria-label="Sluit meetlocatie">&times;</button>' +
      '</div>' +
      '<div class="itcz-sc-stats">' +
        '<div class="itcz-sc-stat"><span>Neerslag (' + mObj.short + ')</span><strong>' + rain + ' mm</strong></div>' +
        '<div class="itcz-sc-stat"><span>Temp. (' + mObj.short + ')</span><strong>' + temp + ' °C</strong></div>' +
        '<div class="itcz-sc-stat itcz-sc-stat-wide"><span>Windrichting</span><strong>' + windText + '</strong></div>' +
        '<div class="itcz-sc-stat itcz-sc-stat-wide"><span>Positie t.o.v. ITCZ</span><strong>' + itczPosText + '</strong></div>' +
      '</div>' +
      '<div class="itcz-sc-chart">' +
        '<div class="itcz-sc-chart-label">NEERSLAG PER MAAND (KLIK OP EEN BALK)</div>' +
        '<svg viewBox="0 0 264 76" width="100%" height="76" role="img" aria-label="Maandelijkse neerslaggrafiek van ' + st.name + '">' +
          '<line x1="4" y1="58" x2="260" y2="58" stroke="rgba(18,38,52,0.22)" stroke-width="1" />' +
          bars +
        '</svg>' +
      '</div>' +
      '<p class="itcz-sc-explain">' + explainText + '</p>';

    stationCardEl.classList.remove('hidden');

    const closeBtn = document.getElementById('itcz-station-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        selectedStationId = null;
        renderStationCard();
        updateStationsLayer();
      });
    }

    stationCardEl.querySelectorAll('.itcz-mini-bar').forEach((bar) => {
      const m = Number(bar.getAttribute('data-bar-month'));
      const jump = () => {
        if (typeof callbacks.onSelectMonth === 'function') {
          callbacks.onSelectMonth(m);
        } else {
          setMonth(m);
        }
      };
      bar.addEventListener('click', jump);
      bar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          jump();
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // Schaalbalk & Kaarttitel bijwerken
  // ------------------------------------------------------------------------
  function updateScaleBar() {
    if (!svgEl || !scaleBarEl || !scaleLabelEl) return;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width < 40) return;

    // 1000 SVG-eenheden over volle breedte = 360° = 40.075 km langs de evenaar
    const kmPerSvgUnit = 40075 / SVG_W;
    const visibleKm = vb.w * kmPerSvgUnit;
    const pxPerKm = rect.width / visibleKm;

    const niceSteps = [250, 500, 1000, 2000, 4000, 5000, 8000];
    let chosen = 2000;
    for (let i = 0; i < niceSteps.length; i++) {
      const px = niceSteps[i] * pxPerKm;
      if (px >= 46 && px <= 118) {
        chosen = niceSteps[i];
        break;
      }
      if (px < 46) chosen = niceSteps[i];
    }
    const barPx = clamp(chosen * pxPerKm, 36, 128);
    scaleBarEl.style.width = Math.round(barPx) + 'px';
    scaleLabelEl.textContent = chosen.toLocaleString('nl-NL') + ' km (op evenaar)';
  }

  function updateHeaderText() {
    const mObj = DATA.MONTHS_NL[Math.round(currentMonth) % 12];
    const reg = REGIONS[currentRegion] || REGIONS.world;
    if (titleTextEl) {
      titleTextEl.textContent = reg.label + ' — ITCZ, neerslag & wind (' + mObj.name + ')';
    }
    if (subtitleTextEl) {
      const sunLat = DATA.getSunLatForMonth(currentMonth);
      subtitleTextEl.textContent = 'Zenitstand zon: ' + formatLatNl(sunLat) + ' · Bron: Natural Earth & OSM/DEM';
    }
  }

  function applyLayerVisibility() {
    Object.keys(layerGroups).forEach((key) => {
      if (layerGroups[key]) {
        layerGroups[key].classList.toggle('is-hidden', !layers[key]);
      }
    });
    if (svgEl) {
      svgEl.classList.toggle('labels-hidden', !labelsVisible);
    }
  }

  function renderDynamic() {
    const summerT = 0.5 - 0.5 * Math.cos((currentMonth / 12) * Math.PI * 2);
    updateRainLayer(currentMonth, summerT);
    updateItczLayer(currentMonth);
    updateSunLayer(currentMonth);
    updatePressureLayer(currentMonth, summerT);
    updateWindLayer(currentMonth, summerT);
    updateStationsLayer();
    updateHeaderText();
    renderStationCard();
    applyLayerVisibility();
  }

  // ------------------------------------------------------------------------
  // Zoom / Pan interactie binnen de SVG
  // ------------------------------------------------------------------------
  function clampViewBox(box) {
    box.w = clamp(box.w, 160, SVG_W);
    box.h = clamp(box.h, 90, SVG_H);
    box.x = clamp(box.x, 0, SVG_W - box.w);
    box.y = clamp(box.y, 0, SVG_H - box.h);
  }

  function zoomBy(factor) {
    const cx = targetVb.x + targetVb.w * 0.5;
    const cy = targetVb.y + targetVb.h * 0.5;
    const newW = clamp(targetVb.w * factor, 160, SVG_W);
    const newH = clamp(targetVb.h * factor, 90, SVG_H);
    targetVb.w = newW;
    targetVb.h = newH;
    targetVb.x = cx - newW * 0.5;
    targetVb.y = cy - newH * 0.5;
    clampViewBox(targetVb);
  }

  function bindMapInteractions() {
    if (!svgEl) return;

    svgEl.addEventListener('wheel', (e) => {
      if (!isActive) return;
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.16 : 0.85;
      zoomBy(factor);
    }, { passive: false });

    svgEl.addEventListener('pointerdown', (e) => {
      if (!isActive) return;
      if (e.target && e.target.closest && e.target.closest('.itcz-station-marker')) return;
      isPanning = true;
      panMoved = false;
      panStartClient = { x: e.clientX, y: e.clientY };
      panStartVb = { x: targetVb.x, y: targetVb.y };
      try { svgEl.setPointerCapture(e.pointerId); } catch (_) {}
    });

    svgEl.addEventListener('pointermove', (e) => {
      if (!isPanning || !svgEl) return;
      const rect = svgEl.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const dx = e.clientX - panStartClient.x;
      const dy = e.clientY - panStartClient.y;
      if (Math.hypot(dx, dy) > 3) panMoved = true;

      targetVb.x = panStartVb.x - (dx / rect.width) * targetVb.w;
      targetVb.y = panStartVb.y - (dy / rect.height) * targetVb.h;
      clampViewBox(targetVb);
    });

    const endPan = (e) => {
      if (!isPanning) return;
      isPanning = false;
      if (e && e.pointerId !== undefined) {
        try { svgEl.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      if (!panMoved && selectedStationId) {
        // Klik op lege kaart sluit popover niet te agressief als niet gewenst — laat open tot ×
      }
    };

    svgEl.addEventListener('pointerup', endPan);
    svgEl.addEventListener('pointercancel', endPan);
  }

  // ------------------------------------------------------------------------
  // Publieke API
  // ------------------------------------------------------------------------
  function init(opts) {
    if (initialized) return;
    initialized = true;
    callbacks = Object.assign(callbacks, opts || {});

    svgWrap = document.getElementById('itcz-map-svg-wrap');
    titleTextEl = document.getElementById('itcz-map-title-text');
    subtitleTextEl = document.getElementById('itcz-map-subtitle-text');
    scaleBarEl = document.getElementById('itcz-scale-bar');
    scaleLabelEl = document.getElementById('itcz-scale-label');
    stationCardEl = document.getElementById('itcz-station-card');

    if (!svgWrap) return;
    buildBaseSvg();

    const btnIn = document.getElementById('itcz-btn-zoom-in');
    const btnOut = document.getElementById('itcz-btn-zoom-out');
    const btnReset = document.getElementById('itcz-btn-zoom-reset');
    if (btnIn) btnIn.addEventListener('click', () => zoomBy(0.76));
    if (btnOut) btnOut.addEventListener('click', () => zoomBy(1.30));
    if (btnReset) btnReset.addEventListener('click', resetView);

    window.addEventListener('resize', () => {
      if (isActive) updateScaleBar();
    });

    renderDynamic();
  }

  function setActive(active) {
    isActive = Boolean(active);
    if (isActive) {
      renderDynamic();
      setTimeout(updateScaleBar, 40);
    }
  }

  function setMonth(monthFloat) {
    currentMonth = ((monthFloat % 12) + 12) % 12;
    if (initialized) {
      renderDynamic();
    }
  }

  function setLayer(layerKey, enabled) {
    if (!(layerKey in layers)) return;
    layers[layerKey] = Boolean(enabled);
    applyLayerVisibility();
    if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
  }

  function getLayers() {
    return Object.assign({}, layers);
  }

  function applyLayerPreset(presetId) {
    const preset = LAYER_PRESETS[presetId];
    if (!preset) return;
    Object.keys(preset).forEach((k) => {
      layers[k] = preset[k];
    });
    applyLayerVisibility();
    if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
  }

  function setBasemap(mode) {
    currentBasemap = mode === 'relief' ? 'relief' : 'overview';
    if (basemapOverviewG) basemapOverviewG.classList.toggle('is-hidden', currentBasemap !== 'overview');
    if (basemapReliefG) basemapReliefG.classList.toggle('is-hidden', currentBasemap !== 'relief');
    if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
  }

  function setRegion(regionId) {
    const reg = REGIONS[regionId] || REGIONS.world;
    currentRegion = regionId in REGIONS ? regionId : 'world';
    targetVb.x = reg.x;
    targetVb.y = reg.y;
    targetVb.w = reg.w;
    targetVb.h = reg.h;
    updateSunLayer(currentMonth);
    updateHeaderText();
    if (typeof callbacks.onStateChange === 'function') callbacks.onStateChange();
  }

  function setLabelsVisible(visible) {
    labelsVisible = Boolean(visible);
    applyLayerVisibility();
  }

  function selectStation(stationId) {
    selectedStationId = stationId || null;
    updateStationsLayer();
    renderStationCard();
  }

  function resetView() {
    setRegion('world');
  }

  function tick(dt) {
    if (!isActive || !svgEl) return;

    // Vloeiende interpolatie van viewBox
    const k = Math.min(1, dt * 8.0);
    const changed =
      Math.abs(vb.x - targetVb.x) > 0.08 ||
      Math.abs(vb.y - targetVb.y) > 0.08 ||
      Math.abs(vb.w - targetVb.w) > 0.08 ||
      Math.abs(vb.h - targetVb.h) > 0.08;

    if (changed) {
      vb.x = lerp(vb.x, targetVb.x, k);
      vb.y = lerp(vb.y, targetVb.y, k);
      vb.w = lerp(vb.w, targetVb.w, k);
      vb.h = lerp(vb.h, targetVb.h, k);
      svgEl.setAttribute(
        'viewBox',
        vb.x.toFixed(2) + ' ' + vb.y.toFixed(2) + ' ' + vb.w.toFixed(2) + ' ' + vb.h.toFixed(2)
      );
      updateScaleBar();
    }

    // Lichte wind-stroomanimatie via dashoffset
    if (layers.wind && dynamicWindPaths.length > 0) {
      flowPhase = (flowPhase + dt * 11.0) % 13;
      const offsetStr = (-flowPhase).toFixed(2);
      for (let i = 0; i < dynamicWindPaths.length; i++) {
        const p = document.getElementById(dynamicWindPaths[i].id);
        if (p) p.setAttribute('stroke-dashoffset', offsetStr);
      }
    }
  }

  return {
    init,
    setActive,
    setMonth,
    setLayer,
    getLayers,
    applyLayerPreset,
    setBasemap,
    setRegion,
    setLabelsVisible,
    selectStation,
    resetView,
    tick
  };
})();
