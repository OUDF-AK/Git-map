/* ==========================================================================
   OPEN-DATA KAARTEN & LESSTOF — Kaartvaardigheden (ak-oudf.nl)
   Schoolatlas-kwaliteit op 100% eigen & open bronnen:
   - Natural Earth 50m (Public Domain) via d3-geo + topojson-client
     (world-atlas@2/countries-50m.json) + lokale 110m fallback (world-geo.js)
   - Echt OSM/DEM hoogtereliëf (../wereldkaart/assets/maps/world-relief-osm.png)
     hergeprojecteerd op geoConicConformal (+ vloeiende geclipte SVG-fallback)
   - PDOK / Cartomap Nederlandse provincies 2024 GeoJSON (+ gedetailleerde
     lokale fallback incl. Waddeneilanden, Zeeland, Flevoland & IJsselmeer)
   - PDOK BRT Standaardkaart / OpenStreetMap 1:25.000 tegels van Amersfoort
     (+ anatomisch kloppende vector-fallback met De Eem, binnenstad,
     Onze Lieve Vrouwetoren, Station Amersfoort Centraal, Birkhoven & A28)
   ========================================================================== */

(function () {
  'use strict';

  // Kaartframe-constanten (identiek voor alle 4 de inspectiekaarten)
  const MAP_W = 760;
  const MAP_H = 480;
  const OUTER_M = 10;
  const INNER_X = 22;
  const INNER_Y = 22;
  const INNER_W = MAP_W - INNER_X * 2; // 716
  const INNER_H = MAP_H - INNER_Y * 2; // 436
  const SAFE_LEFT = 36;                // min. 14px binnen het binnenkader
  const SAFE_TOP = 36;
  const SAFE_RIGHT = MAP_W - 36;       // 724
  const SAFE_BOTTOM = MAP_H - 36;      // 444

  // Runtime cache voor asynchroon geladen open geodata
  const geoCache = {
    started: false,
    worldCountries: null,
    worldBordersMesh: null,
    worldCoastMesh: null,
    nlGeoJson: null,
    euReliefDataUrl: null,
    euReliefTried: false,
    listeners: []
  };

  function hasD3() {
    return typeof window.d3 === 'object' && typeof window.d3.geoConicConformal === 'function' && typeof window.d3.geoPath === 'function';
  }

  function hasTopo() {
    return typeof window.topojson === 'object' && typeof window.topojson.feature === 'function';
  }

  function notifyGeoListeners() {
    geoCache.listeners.forEach(function (fn) {
      try { fn(); } catch (e) {}
    });
  }

  function projEquirect(lon, lat) {
    return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
  }

  function getWorldPaths() {
    return window.GEO_WORLD_PATHS || {};
  }

  function getWorldHydro() {
    return window.GEO_WORLD_HYDRO || { rivers: [], lakes: [] };
  }

  // --------------------------------------------------------------------------
  // PROJECTIES
  // --------------------------------------------------------------------------
  function getEuropaProjection() {
    if (!hasD3()) return null;
    // Rotate -13° zet Centraal-Europa en Scandinavië recht zonder uitrekking,
    // met ruime open Atlantische Oceaan linksboven voor de Titel-cartouche.
    return window.d3.geoConicConformal()
      .parallels([43, 62])
      .rotate([-13, 0])
      .center([0, 52.8])
      .scale(700)
      .translate([408, 246]);
  }

  function euProject(lon, lat) {
    const p = getEuropaProjection();
    if (p) {
      const xy = p([lon, lat]);
      if (xy) return xy;
    }
    // Nette cos-gecorrigeerde fallback wanneer d3-geo offline niet beschikbaar is
    const cosMid = Math.cos((53 * Math.PI) / 180);
    const x = 408 + (lon - 13) * 11.9 * cosMid * 1.48;
    const y = 246 - (lat - 52.8) * 13.8;
    return [x, y];
  }

  function euPolyPath(coords, closed) {
    return coords.map(function (c, i) {
      const xy = euProject(c[0], c[1]);
      return (i === 0 ? 'M' : 'L') + xy[0].toFixed(1) + ',' + xy[1].toFixed(1);
    }).join('') + (closed ? 'Z' : '');
  }

  function euSmoothPath(coords) {
    if (!coords || coords.length < 2) return '';
    const pts = coords.map(function (c) { return euProject(c[0], c[1]); });
    let d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
    }
    const last = pts[pts.length - 1];
    d += ' L' + last[0].toFixed(1) + ',' + last[1].toFixed(1);
    return d;
  }

  function haversineKm(lon1, lat1, lon2, lat2) {
    const R = 6371;
    const rad = Math.PI / 180;
    const dLat = (lat2 - lat1) * rad;
    const dLon = (lon2 - lon1) * rad;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  // Exacte pixelbreedte van 1.000 km op 52° NB in de Europa-projectie
  function euScaleBar1000KmWidth() {
    const a = euProject(0, 52);
    const b = euProject(14.55, 52); // ~1.000 km op 52° NB
    const km = haversineKm(0, 52, 14.55, 52);
    const px = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return Math.round((px / km) * 1000);
  }

  // --------------------------------------------------------------------------
  // ASYNCHRONE OPEN GEODATA LOADER (Natural Earth 50m, PDOK NL, OSM Reliëf)
  // --------------------------------------------------------------------------
  function reprojectEuropaRelief() {
    if (geoCache.euReliefTried || !hasD3()) return;
    geoCache.euReliefTried = true;
    const projection = getEuropaProjection();
    if (!projection || typeof projection.invert !== 'function') return;

    const img = new Image();
    img.onload = function () {
      try {
        const sw = img.naturalWidth || img.width;
        const sh = img.naturalHeight || img.height;
        const srcCanvas = document.createElement('canvas');
        srcCanvas.width = sw;
        srcCanvas.height = sh;
        const sctx = srcCanvas.getContext('2d');
        sctx.drawImage(img, 0, 0);
        // Kan SecurityError geven bij file:/// — gevangen in try/catch voor vloeiende fallback
        const srcData = sctx.getImageData(0, 0, sw, sh).data;

        const dw = Math.round(INNER_W / 2); // 358
        const dh = Math.round(INNER_H / 2); // 218
        const dstCanvas = document.createElement('canvas');
        dstCanvas.width = dw;
        dstCanvas.height = dh;
        const dctx = dstCanvas.getContext('2d');
        const dstImg = dctx.createImageData(dw, dh);
        const dst = dstImg.data;

        for (let py = 0; py < dh; py++) {
          const syMap = INNER_Y + (py + 0.5) * 2;
          for (let px = 0; px < dw; px++) {
            const sxMap = INNER_X + (px + 0.5) * 2;
            const ll = projection.invert([sxMap, syMap]);
            if (!ll || !isFinite(ll[0]) || !isFinite(ll[1])) continue;
            const lon = ll[0];
            const lat = ll[1];
            if (lon < -180 || lon > 180 || lat < -90 || lat > 90) continue;
            const sx = Math.min(sw - 1, Math.max(0, Math.floor(((lon + 180) / 360) * sw)));
            const sy = Math.min(sh - 1, Math.max(0, Math.floor(((90 - lat) / 180) * sh)));
            const si = (sy * sw + sx) * 4;
            const di = (py * dw + px) * 4;
            dst[di] = srcData[si];
            dst[di + 1] = srcData[si + 1];
            dst[di + 2] = srcData[si + 2];
            dst[di + 3] = 255;
          }
        }
        dctx.putImageData(dstImg, 0, 0);
        geoCache.euReliefDataUrl = dstCanvas.toDataURL('image/png');
        notifyGeoListeners();
      } catch (e) {
        // file:/// tainted canvas: gebruik vloeiende geclipte SVG-hoogtecontouren
      }
    };
    img.src = '../wereldkaart/assets/maps/world-relief-osm.png';
  }

  function ensureGeoDataLoaded(onUpdate) {
    if (typeof onUpdate === 'function' && geoCache.listeners.indexOf(onUpdate) === -1) {
      geoCache.listeners.push(onUpdate);
    }
    if (geoCache.started) return;
    geoCache.started = true;

    // 1. Natural Earth 50m TopoJSON
    if (typeof fetch === 'function') {
      fetch('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (world) {
          if (!world || !hasTopo() || !world.objects || !world.objects.countries) return;
          geoCache.worldCountries = window.topojson.feature(world, world.objects.countries).features || [];
          if (typeof window.topojson.mesh === 'function') {
            geoCache.worldBordersMesh = window.topojson.mesh(world, world.objects.countries, function (a, b) { return a !== b; });
            geoCache.worldCoastMesh = window.topojson.mesh(world, world.objects.countries, function (a, b) { return a === b; });
          }
          notifyGeoListeners();
        })
        .catch(function () {});

      // 2. PDOK / Cartomap Nederlandse provincies 2024 (fallback 2023)
      fetch('https://cartomap.github.io/nl/wgs84/provincie_2024.geojson')
        .then(function (r) {
          if (r.ok) return r.json();
          return fetch('https://cartomap.github.io/nl/wgs84/provincie_2023.geojson').then(function (r2) { return r2.ok ? r2.json() : null; });
        })
        .then(function (gj) {
          if (!gj || !Array.isArray(gj.features)) return;
          geoCache.nlGeoJson = gj;
          notifyGeoListeners();
        })
        .catch(function () {});
    }

    // 3. Echt OSM/DEM hoogtereliëf herprojecteren op geoConicConformal
    reprojectEuropaRelief();
  }

  // --------------------------------------------------------------------------
  // ATLAS-KADER (NEATLINE MET SUBTIELE GRADENRAND) + 4 VEILIGE ELEMENTEN
  // Alle 4 elementen liggen gegarandeerd 100% binnen x: 36..724, y: 36..444!
  // --------------------------------------------------------------------------
  function renderNeatline(clipId, xTicks, yTicks) {
    const segW = INNER_W / 12;
    const segH = INNER_H / 8;
    let bars = '';
    for (let i = 0; i < 12; i++) {
      const col = i % 2 === 0 ? '#1f4539' : '#f3efe6';
      bars += '<rect x="' + (INNER_X + i * segW).toFixed(1) + '" y="' + OUTER_M + '" width="' + segW.toFixed(1) + '" height="4" fill="' + col + '"/>';
      bars += '<rect x="' + (INNER_X + i * segW).toFixed(1) + '" y="' + (MAP_H - OUTER_M - 4) + '" width="' + segW.toFixed(1) + '" height="4" fill="' + col + '"/>';
    }
    for (let j = 0; j < 8; j++) {
      const col = j % 2 === 0 ? '#f3efe6' : '#1f4539';
      bars += '<rect x="' + OUTER_M + '" y="' + (INNER_Y + j * segH).toFixed(1) + '" width="4" height="' + segH.toFixed(1) + '" fill="' + col + '"/>';
      bars += '<rect x="' + (MAP_W - OUTER_M - 4) + '" y="' + (INNER_Y + j * segH).toFixed(1) + '" width="4" height="' + segH.toFixed(1) + '" fill="' + col + '"/>';
    }

    let labels = '';
    (xTicks || []).forEach(function (t) {
      if (t.x < INNER_X + 26 || t.x > MAP_W - INNER_X - 26) return;
      labels += '<text x="' + t.x.toFixed(1) + '" y="' + (OUTER_M + 10) + '" text-anchor="middle" font-size="6.4" font-weight="600" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + t.label + '</text>';
      labels += '<text x="' + t.x.toFixed(1) + '" y="' + (MAP_H - OUTER_M - 5.5) + '" text-anchor="middle" font-size="6.4" font-weight="600" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + t.label + '</text>';
    });
    (yTicks || []).forEach(function (t) {
      if (t.y < INNER_Y + 24 || t.y > MAP_H - INNER_Y - 24) return;
      labels += '<text x="' + (OUTER_M + 9) + '" y="' + t.y.toFixed(1) + '" text-anchor="middle" font-size="6.2" font-weight="600" fill="#1f4539" font-family="IBM Plex Mono, monospace" transform="rotate(-90,' + (OUTER_M + 9) + ',' + t.y.toFixed(1) + ')">' + t.label + '</text>';
      labels += '<text x="' + (MAP_W - OUTER_M - 6.5) + '" y="' + t.y.toFixed(1) + '" text-anchor="middle" font-size="6.2" font-weight="600" fill="#1f4539" font-family="IBM Plex Mono, monospace" transform="rotate(90,' + (MAP_W - OUTER_M - 6.5) + ',' + t.y.toFixed(1) + ')">' + t.label + '</text>';
    });

    return (
      '<g class="map-neatline-labels" pointer-events="none">' +
      '<rect x="0" y="0" width="' + MAP_W + '" height="' + MAP_H + '" fill="#fcfaf5"/>' +
      '<rect x="' + OUTER_M + '" y="' + OUTER_M + '" width="' + (MAP_W - OUTER_M * 2) + '" height="' + (MAP_H - OUTER_M * 2) + '" fill="#f3efe6" stroke="#1f4539" stroke-width="1.2"/>' +
      bars +
      labels +
      '<rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '" fill="#c5dfee" stroke="#1f4539" stroke-width="0.9"/>' +
      '</g>'
    );
  }

  function renderNeatlineBorderOnly() {
    return '<rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '" fill="none" stroke="#1f4539" stroke-width="1" pointer-events="none"/>';
  }

  function renderTitleBanner(title, subtitle, width) {
    const w = Math.min(width || 292, 340);
    const h = 44;
    const x = SAFE_LEFT;
    const y = SAFE_TOP;
    return (
      '<g class="map-el" data-element="titel" data-bbox="' + x + ',' + y + ',' + w + ',' + h + '">' +
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#fcfaf5" fill-opacity="0.95" stroke="#1f4539" stroke-opacity="0.32" stroke-width="1"/>' +
      '<rect x="' + x + '" y="' + y + '" width="4" height="' + h + '" rx="2" fill="#1f4539"/>' +
      '<text x="' + (x + 13) + '" y="' + (y + 19) + '" font-size="13.2" font-weight="700" fill="#162521" font-family="Playfair Display, Georgia, serif">' + title + '</text>' +
      '<text x="' + (x + 13) + '" y="' + (y + 34) + '" font-size="8.6" fill="#485c56" font-family="Atkinson Hyperlegible, sans-serif">' + subtitle + '</text>' +
      '</g>'
    );
  }

  function renderNorthArrow(cx, cy) {
    const x = cx || 702;
    const y = cy || 62;
    const bx = x - 21;
    const by = y - 26;
    return (
      '<g class="map-el" data-element="noordpijl" data-bbox="' + bx + ',' + by + ',42,52">' +
      '<rect x="' + bx + '" y="' + by + '" width="42" height="52" rx="8" fill="#fcfaf5" fill-opacity="0.95" stroke="#1f4539" stroke-opacity="0.32" stroke-width="1"/>' +
      '<g transform="translate(' + x + ',' + (y - 2) + ')">' +
      '<circle cx="0" cy="0" r="13" fill="none" stroke="rgba(31,69,57,0.22)" stroke-width="0.9"/>' +
      '<polygon points="0,-16 6.5,6 0,2 -6.5,6" fill="#1f4539"/>' +
      '<polygon points="0,-16 6.5,6 0,2" fill="#d97706"/>' +
      '<text x="0" y="21" text-anchor="middle" font-size="10.5" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">N</text>' +
      '</g>' +
      '</g>'
    );
  }

  function renderLegendBox(w, heading, items) {
    const rowH = 14.5;
    const h = 24 + items.length * rowH;
    const x = SAFE_LEFT;
    const y = SAFE_BOTTOM - h;
    const rows = items.map(function (item, idx) {
      const iy = y + 22 + idx * rowH;
      let swatch;
      if (item.line) {
        swatch = '<line x1="' + (x + 10) + '" y1="' + (iy + 4) + '" x2="' + (x + 24) + '" y2="' + (iy + 4) + '" stroke="' + item.color + '" stroke-width="' + (item.lineW || 2.8) + '" stroke-linecap="round"' + (item.dash ? ' stroke-dasharray="' + item.dash + '"' : '') + '/>';
      } else if (item.dot) {
        swatch = '<circle cx="' + (x + 17) + '" cy="' + (iy + 4) + '" r="3.4" fill="' + item.color + '" stroke="#ffffff" stroke-width="1"/>';
      } else {
        swatch = '<rect x="' + (x + 10) + '" y="' + (iy - 1) + '" width="14" height="9.5" rx="2" fill="' + item.color + '" stroke="rgba(22,37,33,0.34)" stroke-width="0.6"/>';
      }
      return swatch + '<text x="' + (x + 30) + '" y="' + (iy + 7.2) + '" font-size="8.6" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">' + item.label + '</text>';
    }).join('');

    return (
      '<g class="map-el" data-element="legenda" data-bbox="' + x + ',' + y.toFixed(1) + ',' + w + ',' + h.toFixed(1) + '">' +
      '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="' + w + '" height="' + h.toFixed(1) + '" rx="7" fill="#fcfaf5" fill-opacity="0.96" stroke="#1f4539" stroke-opacity="0.32" stroke-width="1"/>' +
      '<text x="' + (x + 10) + '" y="' + (y + 13.5).toFixed(1) + '" font-size="7.9" font-weight="700" fill="#1f4539" letter-spacing="0.5" font-family="Atkinson Hyperlegible, sans-serif">' + heading + '</text>' +
      rows +
      '</g>'
    );
  }

  function renderScaleBarRight(barW, ticks, scaleLine) {
    const boxW = Math.max(barW + 52, 188);
    const boxH = 46;
    const x = SAFE_RIGHT - boxW;
    const y = SAFE_BOTTOM - boxH;
    const startX = x + (boxW - barW) / 2;
    const segs = ticks.length - 1;
    const segW = barW / segs;

    let bar = '';
    for (let i = 0; i < segs; i++) {
      bar += '<rect x="' + (startX + i * segW).toFixed(1) + '" y="' + (y + 21) + '" width="' + segW.toFixed(1) + '" height="6.5" fill="' + (i % 2 === 0 ? '#1f4539' : '#fcfaf5') + '" stroke="#162521" stroke-width="0.7"/>';
    }
    const labels = ticks.map(function (t, i) {
      const lx = startX + i * segW;
      return '<text x="' + lx.toFixed(1) + '" y="' + (y + 39) + '" text-anchor="middle" font-size="7.8" fill="#485c56" font-family="IBM Plex Mono, monospace">' + t + '</text>';
    }).join('');

    return (
      '<g class="map-el" data-element="schaal" data-bbox="' + x.toFixed(1) + ',' + y + ',' + boxW.toFixed(1) + ',' + boxH + '">' +
      '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + boxW.toFixed(1) + '" height="' + boxH + '" rx="7" fill="#fcfaf5" fill-opacity="0.96" stroke="#1f4539" stroke-opacity="0.32" stroke-width="1"/>' +
      '<text x="' + (x + boxW / 2).toFixed(1) + '" y="' + (y + 14) + '" text-anchor="middle" font-size="8.6" font-weight="700" fill="#162521" font-family="IBM Plex Mono, monospace">' + scaleLine + '</text>' +
      bar + labels +
      '</g>'
    );
  }

  // --------------------------------------------------------------------------
  // KAART 1 & 2: EUROPA (Natural Earth 50m + geoConicConformal + echt reliëf)
  // --------------------------------------------------------------------------
  const EU_RIVERS = [
    // Rijn
    [[9.2, 46.6], [9.5, 47.5], [7.6, 47.56], [8.2, 49.0], [8.3, 50.0], [7.6, 50.4], [6.9, 50.9], [6.1, 51.85], [4.4, 51.95]],
    // Maas
    [[5.6, 48.0], [5.4, 49.2], [4.8, 50.2], [5.6, 50.85], [5.9, 51.3], [5.1, 51.72]],
    // Donau
    [[8.5, 48.0], [10.0, 48.4], [12.1, 49.0], [14.3, 48.3], [16.4, 48.2], [17.1, 48.1], [19.0, 47.5], [20.4, 44.8], [22.6, 44.2], [25.0, 43.7], [28.0, 44.8], [29.6, 45.2]],
    // Seine
    [[4.7, 47.5], [4.0, 48.3], [2.35, 48.86], [1.1, 49.44], [0.1, 49.48]],
    // Rhône
    [[8.3, 46.5], [6.15, 46.2], [4.84, 45.76], [4.8, 44.9], [4.75, 43.45]],
    // Po
    [[7.2, 44.6], [7.7, 45.06], [9.2, 45.05], [10.9, 45.0], [12.3, 44.95]],
    // Elbe
    [[15.5, 50.7], [14.2, 50.5], [13.7, 51.05], [12.1, 51.8], [11.6, 52.1], [10.0, 53.55], [8.7, 53.9]],
    // Loire
    [[4.1, 44.8], [3.1, 46.9], [1.9, 47.9], [0.68, 47.4], [-2.1, 47.27]],
    // Ebro
    [[-4.1, 43.0], [-2.4, 42.5], [-0.88, 41.65], [0.8, 40.72]],
    // Weichsel
    [[19.0, 49.7], [19.9, 50.06], [21.6, 50.8], [21.0, 52.23], [18.6, 53.0], [18.9, 54.35]]
  ];

  // Organische fallback-hoogtecontouren (vloeiend geblurd — GEEN rechte balken!)
  const EU_RELIEF_FALLBACK_ZONES = {
    h200: [
      [[-9.5, 37], [-9.2, 43.6], [1, 44], [5, 43.3], [13, 41], [18, 40], [22, 37], [26, 40], [28, 44], [26, 49], [18, 50.5], [10, 51.5], [5, 50.5], [-2, 49], [-5, 48], [-9.5, 37]],
      [[5, 58.2], [5.8, 62.5], [12, 68.5], [22, 70.5], [28, 69], [20, 62], [14, 58.5], [8, 57.8]],
      [[15, 44], [24, 42], [27, 46], [22, 49.5], [15, 48.5]]
    ],
    h500: [
      [[5.8, 44.3], [7.8, 46.8], [13.5, 47.7], [16.4, 47.2], [14.6, 45.4], [9.5, 44.3], [7.2, 43.8]],
      [[-2.8, 43.2], [3.1, 42.5], [2.4, 41.7], [-2.8, 42.0]],
      [[-6.8, 41.5], [-2.2, 41.4], [-1.8, 37.2], [-6.6, 37.6]],
      [[18.8, 49.5], [25.6, 48.2], [26.6, 45.1], [22.6, 44.9], [24.2, 47.2], [19.4, 48.4]],
      [[9.2, 44.5], [13.0, 43.1], [16.0, 40.3], [15.1, 39.2], [12.1, 42.2], [8.6, 44.0]],
      [[6.2, 59.0], [9.8, 63.0], [16.0, 68.0], [20.5, 69.2], [15.0, 63.2], [8.6, 58.8]],
      [[13.6, 43.6], [19.5, 42.0], [23.8, 41.2], [22.8, 38.5], [18.5, 40.8], [14.8, 43.2]]
    ],
    h1500: [
      [[6.6, 45.1], [8.8, 46.6], [12.6, 47.1], [14.2, 46.8], [11.8, 45.9], [7.5, 44.7]],
      [[-1.6, 42.9], [2.1, 42.5], [1.6, 42.1], [-1.5, 42.3]],
      [[24.0, 47.7], [25.6, 46.4], [25.2, 45.3], [23.0, 45.4], [24.4, 46.2]],
      [[7.6, 60.4], [9.6, 62.4], [14.2, 66.2], [17.0, 67.6], [13.8, 64.4], [9.0, 60.2]]
    ]
  };

  // Klassiek 6-kleuren pastelpalet met expliciete toewijzing per land-ID (ISO 3166-1 numeric)
  // zodat buurlanden in Europa nooit dezelfde kleur delen.
  const EU_PASTEL = ['#f2dbc8', '#d6e6cf', '#f2e7b9', '#d9e0f0', '#ebd4dc', '#cfe2dc'];
  const EU_COUNTRY_COLOR_IDX = {
    '528': 1, // NL
    '056': 2, // BE
    '442': 4, // LU
    '276': 0, // DE
    '250': 3, // FR
    '724': 2, // ES
    '620': 1, // PT
    '380': 1, // IT
    '756': 4, // CH
    '040': 2, // AT
    '203': 3, // CZ
    '616': 1, // PL
    '703': 4, // SK
    '348': 0, // HU
    '642': 2, // RO
    '100': 3, // BG
    '300': 0, // GR
    '826': 0, // UK
    '372': 2, // IE
    '208': 2, // DK
    '578': 3, // NO
    '752': 1, // SE
    '246': 0, // FI
    '352': 4, // IS
    '233': 3, // EE
    '428': 2, // LV
    '440': 4, // LT
    '112': 0, // BY
    '804': 3, // UA
    '643': 5, // RU
    '498': 1, // MD
    '191': 3, // HR
    '705': 5, // SI
    '070': 2, // BA
    '688': 1, // RS
    '499': 4, // ME
    '008': 2, // AL
    '807': 5, // MK
    '792': 4, // TR
    '196': 2  // CY
  };

  const EU_CAPITALS = [
    { name: 'Amsterdam', lon: 4.90, lat: 52.37, dx: -5, dy: -6, anchor: 'end' },
    { name: 'Brussel', lon: 4.35, lat: 50.85, dx: -5, dy: 8, anchor: 'end' },
    { name: 'Londen', lon: -0.12, lat: 51.51, dx: -5, dy: -5, anchor: 'end' },
    { name: 'Dublin', lon: -6.26, lat: 53.35, dx: -5, dy: 3, anchor: 'end' },
    { name: 'Parijs', lon: 2.35, lat: 48.86, dx: 0, dy: 10, anchor: 'middle' },
    { name: 'Madrid', lon: -3.70, lat: 40.42, dx: 5, dy: 3, anchor: 'start' },
    { name: 'Lissabon', lon: -9.14, lat: 38.72, dx: -5, dy: 4, anchor: 'end' },
    { name: 'Berlijn', lon: 13.40, lat: 52.52, dx: 5, dy: 3, anchor: 'start' },
    { name: 'Bern', lon: 7.45, lat: 46.95, dx: -4, dy: -5, anchor: 'end' },
    { name: 'Rome', lon: 12.50, lat: 41.90, dx: 5, dy: 3, anchor: 'start' },
    { name: 'Wenen', lon: 16.37, lat: 48.21, dx: 5, dy: -4, anchor: 'start' },
    { name: 'Praag', lon: 14.43, lat: 50.08, dx: 5, dy: 2, anchor: 'start' },
    { name: 'Warschau', lon: 21.01, lat: 52.23, dx: 5, dy: 2, anchor: 'start' },
    { name: 'Kopenhagen', lon: 12.57, lat: 55.68, dx: 5, dy: 2, anchor: 'start' },
    { name: 'Oslo', lon: 10.75, lat: 59.91, dx: -5, dy: -4, anchor: 'end' },
    { name: 'Stockholm', lon: 18.06, lat: 59.33, dx: 5, dy: 2, anchor: 'start' },
    { name: 'Helsinki', lon: 24.94, lat: 60.17, dx: 5, dy: -3, anchor: 'start' },
    { name: 'Boedapest', lon: 19.04, lat: 47.50, dx: 5, dy: 6, anchor: 'start' },
    { name: 'Boekarest', lon: 26.10, lat: 44.43, dx: 5, dy: 3, anchor: 'start' },
    { name: 'Athene', lon: 23.72, lat: 37.98, dx: -5, dy: 2, anchor: 'end' }
  ];

  function buildEuropaGraticule() {
    let g = '';
    const lons = [-10, 0, 10, 20, 30];
    const lats = [40, 50, 60];
    const xTicks = [];
    const yTicks = [];

    if (hasD3()) {
      const pathGen = window.d3.geoPath(getEuropaProjection());
      const grat = window.d3.geoGraticule().step([10, 10]).extent([[-30, 30], [50, 75]]);
      g += '<path d="' + pathGen(grat()) + '" fill="none" stroke="rgba(31,69,57,0.14)" stroke-width="0.65" stroke-dasharray="3 3"/>';
    } else {
      lons.forEach(function (lon) {
        g += '<path d="' + euPolyPath([[lon, 32], [lon, 72]], false) + '" fill="none" stroke="rgba(31,69,57,0.14)" stroke-width="0.6" stroke-dasharray="3 3"/>';
      });
      lats.forEach(function (lat) {
        g += '<path d="' + euPolyPath([[-20, lat], [42, lat]], false) + '" fill="none" stroke="rgba(31,69,57,0.14)" stroke-width="0.6" stroke-dasharray="3 3"/>';
      });
    }

    lons.forEach(function (lon) {
      const pt = euProject(lon, 40);
      const lbl = lon === 0 ? '0°' : (Math.abs(lon) + '° ' + (lon < 0 ? 'WL' : 'OL'));
      xTicks.push({ x: pt[0], label: lbl });
    });
    lats.forEach(function (lat) {
      const pt = euProject(-12, lat);
      yTicks.push({ y: pt[1], label: lat + '° NB' });
    });

    return { svg: g, xTicks: xTicks, yTicks: yTicks };
  }

  function renderEuropaBasePaths(mode) {
    // 1. Primaire bron: Natural Earth 50m + geoConicConformal
    if (geoCache.worldCountries && hasD3()) {
      const pathGen = window.d3.geoPath(getEuropaProjection());
      if (mode === 'relief') {
        const clipPaths = geoCache.worldCountries.map(function (f) {
          const d = pathGen(f);
          return d ? '<path d="' + d + '"/>' : '';
        }).join('');
        const coast = geoCache.worldCoastMesh ? pathGen(geoCache.worldCoastMesh) : '';
        const borders = geoCache.worldBordersMesh ? pathGen(geoCache.worldBordersMesh) : '';
        return { clipPaths: clipPaths, landFill: '', coastPath: coast, bordersPath: borders };
      }
      // Staatkundig: klassiek 6-kleuren pastelpalet
      let fills = '';
      geoCache.worldCountries.forEach(function (f, idx) {
        const d = pathGen(f);
        if (!d) return;
        const idStr = String(f.id || '').padStart(3, '0');
        const cIdx = Object.prototype.hasOwnProperty.call(EU_COUNTRY_COLOR_IDX, idStr)
          ? EU_COUNTRY_COLOR_IDX[idStr]
          : (idx % EU_PASTEL.length);
        fills += '<path d="' + d + '" fill="' + EU_PASTEL[cIdx] + '" stroke="#586962" stroke-width="0.65" stroke-linejoin="round"/>';
      });
      return { clipPaths: '', landFill: fills, coastPath: '', bordersPath: '' };
    }

    // 2. Fallback: lokale Natural Earth 110m paden (world-geo.js) hergeprojecteerd
    const wp = getWorldPaths();
    const keys = ['europa', 'afrika', 'azie', 'noord-amerika'];
    let clipPaths = '';
    let fills = '';
    let idx = 0;
    keys.forEach(function (k) {
      (wp[k] || []).forEach(function (rawD) {
        const fill = k === 'europa' ? EU_PASTEL[idx % EU_PASTEL.length] : '#e4e0d4';
        const d = '<path d="' + rawD + '"';
        if (hasD3()) {
          // Converteer equirectangular 1000×500 padpunten naar [lon,lat] → geoConicConformal
          const tokens = rawD.match(/[MLZ]|-?\d+(?:\.\d+)?/g) || [];
          let newD = '';
          for (let i = 0; i < tokens.length; i++) {
            const tk = tokens[i];
            if (tk === 'M' || tk === 'L') {
              const ex = parseFloat(tokens[i + 1]);
              const ey = parseFloat(tokens[i + 2]);
              i += 2;
              const lon = (ex / 1000) * 360 - 180;
              const lat = 90 - (ey / 500) * 180;
              const p = euProject(lon, lat);
              newD += tk + p[0].toFixed(1) + ',' + p[1].toFixed(1);
            } else if (tk === 'Z') {
              newD += 'Z';
            }
          }
          clipPaths += '<path d="' + newD + '"/>';
          fills += '<path d="' + newD + '" fill="' + fill + '" stroke="#586962" stroke-width="0.65" stroke-linejoin="round"/>';
        } else {
          clipPaths += d + '/>';
          fills += d + ' fill="' + fill + '" stroke="#586962" stroke-width="0.65"/>';
        }
        idx++;
      });
    });
    return { clipPaths: clipPaths, landFill: fills, coastPath: '', bordersPath: '' };
  }

  function buildEuropaReliefSVG() {
    const grat = buildEuropaGraticule();
    const base = renderEuropaBasePaths('relief');
    const barW = Math.min(180, Math.max(120, euScaleBar1000KmWidth()));

    let reliefContent = '';
    if (geoCache.euReliefDataUrl) {
      reliefContent =
        '<image href="' + geoCache.euReliefDataUrl + '" x="' + INNER_X + '" y="' + INNER_Y +
        '" width="' + INNER_W + '" height="' + INNER_H + '" preserveAspectRatio="none"/>';
    } else {
      // Vloeiende geclipte organische hoogtetreden (geen hoekige balken!)
      reliefContent =
        '<rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '" fill="#7ab856"/>' +
        '<g filter="url(#euSoftRelief)">' +
        EU_RELIEF_FALLBACK_ZONES.h200.map(function (z) {
          return '<path d="' + euPolyPath(z, true) + '" fill="#c2d583"/>';
        }).join('') +
        EU_RELIEF_FALLBACK_ZONES.h500.map(function (z) {
          return '<path d="' + euPolyPath(z, true) + '" fill="#d8a359"/>';
        }).join('') +
        EU_RELIEF_FALLBACK_ZONES.h1500.map(function (z) {
          return '<path d="' + euPolyPath(z, true) + '" fill="#9e512d"/>';
        }).join('') +
        '</g>';
    }

    const riversSvg = EU_RIVERS.map(function (r) {
      return '<path d="' + euSmoothPath(r) + '" fill="none" stroke="#3c84b5" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" opacity="0.88"/>';
    }).join('');

    const mtnCurves = [
      { id: 'mtn-alpen', text: 'ALPEN', size: 10.5, pts: [[6.4, 45.2], [9.8, 46.5], [14.0, 47.0]] },
      { id: 'mtn-pyr', text: 'PYRENEEËN', size: 7.4, pts: [[-2.6, 42.9], [0.4, 42.4], [3.0, 42.1]] },
      { id: 'mtn-karp', text: 'KARPATEN', size: 8.2, pts: [[19.3, 49.4], [24.2, 48.0], [26.0, 45.2]] },
      { id: 'mtn-scand', text: 'SCANDINAVISCH HOOGLAND', size: 8.0, pts: [[7.4, 59.5], [11.8, 63.6], [17.4, 67.8]] },
      { id: 'mtn-apen', text: 'APENNIJNEN', size: 7.0, pts: [[10.0, 44.3], [13.1, 42.5], [15.5, 40.4]] }
    ];

    const mtnDefs = mtnCurves.map(function (m) {
      return '<path id="' + m.id + '" d="' + euSmoothPath(m.pts) + '"/>';
    }).join('');

    const mtnText = mtnCurves.map(function (m) {
      return '<text class="map-mtn-label" font-size="' + m.size + '"><textPath href="#' + m.id + '" startOffset="50%" text-anchor="middle">' + m.text + '</textPath></text>';
    }).join('');

    const seaLabels = [
      { name: 'Atlantische', name2: 'Oceaan', lon: -10.5, lat: 47.5, size: 10.5 },
      { name: 'Noordzee', name2: '', lon: 3.1, lat: 56.2, size: 9.2 },
      { name: 'Oostzee', name2: '', lon: 19.6, lat: 56.8, size: 8.2 },
      { name: 'Middellandse Zee', name2: '', lon: 13.8, lat: 36.2, size: 9.6 },
      { name: 'Adriatische Zee', name2: '', lon: 15.6, lat: 43.0, size: 6.8 },
      { name: 'Zwarte Zee', name2: '', lon: 33.4, lat: 43.2, size: 8.5 }
    ].map(function (s) {
      const p = euProject(s.lon, s.lat);
      if (s.name2) {
        return '<text class="map-sea-label" x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle" font-size="' + s.size + '">' + s.name + '<tspan x="' + p[0].toFixed(1) + '" dy="11.5">' + s.name2 + '</tspan></text>';
      }
      return '<text class="map-sea-label" x="' + p[0].toFixed(1) + '" y="' + p[1].toFixed(1) + '" text-anchor="middle" font-size="' + s.size + '">' + s.name + '</text>';
    }).join('');

    return (
      '<svg viewBox="0 0 ' + MAP_W + ' ' + MAP_H + '" role="img" aria-label="Natuurkundige overzichtskaart van Europa met reliëf, rivieren en gebergten">' +
      '<defs>' +
      '<clipPath id="euFrameClip"><rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '"/></clipPath>' +
      '<clipPath id="euReliefLandClip">' + base.clipPaths + '</clipPath>' +
      '<filter id="euSoftRelief" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="5.5"/></filter>' +
      mtnDefs +
      '</defs>' +
      renderNeatline('euFrameClip', grat.xTicks, grat.yTicks) +
      '<g class="map-base-layer" clip-path="url(#euFrameClip)">' +
      grat.svg +
      '<g clip-path="url(#euReliefLandClip)">' + reliefContent + '</g>' +
      (base.bordersPath ? '<path d="' + base.bordersPath + '" fill="none" stroke="rgba(40,56,48,0.42)" stroke-width="0.6" stroke-dasharray="3 2"/>' : '') +
      riversSvg +
      (base.coastPath ? '<path d="' + base.coastPath + '" fill="none" stroke="#2c5773" stroke-width="0.75" stroke-linejoin="round"/>' : '<g fill="none" stroke="#2c5773" stroke-width="0.7" stroke-linejoin="round">' + base.clipPaths + '</g>') +
      seaLabels +
      mtnText +
      '</g>' +
      renderNeatlineBorderOnly() +
      renderTitleBanner('Europa — Reliëf', 'Overzichtskaart · natuurkundig (Natural Earth 50m)', 258) +
      renderNorthArrow(702, 62) +
      renderLegendBox(194, 'HOOGTELIGGING (m)', [
        { color: '#7ab856', label: 'Laagland (0 – 200 m)' },
        { color: '#c2d583', label: 'Heuvelland (200 – 500 m)' },
        { color: '#d8a359', label: 'Middelgebergte (500 – 1.500 m)' },
        { color: '#9e512d', label: 'Hooggebergte (> 1.500 m)' },
        { color: '#3c84b5', label: 'Grote rivier', line: true }
      ]) +
      renderScaleBarRight(barW, ['0', '500', '1.000 km'], '1 : 20.000.000') +
      '</svg>'
    );
  }

  function buildEuropaStaatkundigSVG() {
    const grat = buildEuropaGraticule();
    const base = renderEuropaBasePaths('political');
    const barW = Math.min(180, Math.max(120, euScaleBar1000KmWidth()));

    const caps = EU_CAPITALS.map(function (c) {
      const p = euProject(c.lon, c.lat);
      if (p[0] < INNER_X + 20 || p[0] > MAP_W - INNER_X - 20 || p[1] < INNER_Y + 20 || p[1] > MAP_H - INNER_Y - 20) return '';
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.7" fill="#1f4539" stroke="#ffffff" stroke-width="1"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="8.2">' + c.name + '</text>'
      );
    }).join('');

    return (
      '<svg viewBox="0 0 ' + MAP_W + ' ' + MAP_H + '" role="img" aria-label="Staatkundige overzichtskaart van Europa met landen en hoofdsteden">' +
      '<defs>' +
      '<clipPath id="euPolFrameClip"><rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '"/></clipPath>' +
      '</defs>' +
      renderNeatline('euPolFrameClip', grat.xTicks, grat.yTicks) +
      '<g class="map-base-layer" clip-path="url(#euPolFrameClip)">' +
      grat.svg +
      base.landFill +
      caps +
      '</g>' +
      renderNeatlineBorderOnly() +
      renderTitleBanner('Europa — Landen', 'Overzichtskaart · staatkundig (Natural Earth 50m)', 258) +
      renderNorthArrow(702, 62) +
      renderLegendBox(194, 'LEGENDA', [
        { color: '#d6e6cf', label: 'Land (pasteltint per land)' },
        { color: '#586962', label: 'Landsgrens', line: true, lineW: 1.8 },
        { color: '#1f4539', label: 'Hoofdstad', dot: true }
      ]) +
      renderScaleBarRight(barW, ['0', '500', '1.000 km'], '1 : 20.000.000') +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // KAART 3: NEDERLAND — BEVOLKINGSDICHTHEID (PDOK GeoJSON + rijke lokale fallback)
  // --------------------------------------------------------------------------
  const NL_PROVINCES = [
    {
      id: 'gr', name: 'Groningen', capital: 'Groningen', lon: 6.5665, lat: 53.2194,
      density: 260, napClass: 'overgang', napLabel: 'Deels onder, deels boven NAP (−1 tot +10 m)', grid: 'E1',
      wgs: [[6.22, 53.40], [6.83, 53.47], [7.21, 53.24], [7.18, 53.03], [7.09, 52.84], [6.76, 52.95], [6.50, 53.04], [6.25, 53.16], [6.18, 53.30]]
    },
    {
      id: 'fr', name: 'Friesland', capital: 'Leeuwarden', lon: 5.7999, lat: 53.2012,
      density: 197, napClass: 'laag', napLabel: 'Laag-Nederland (−2 tot +1 m NAP)', grid: 'C1',
      wgs: [[5.40, 53.17], [5.72, 53.39], [6.22, 53.40], [6.18, 53.30], [6.25, 53.16], [6.36, 52.98], [6.09, 52.83], [5.68, 52.84], [5.38, 52.89], [5.43, 53.06]]
    },
    {
      id: 'dr', name: 'Drenthe', capital: 'Assen', lon: 6.5625, lat: 52.9929,
      density: 190, napClass: 'hoog', napLabel: 'Hoog-Nederland (+5 tot +30 m NAP)', grid: 'E2',
      wgs: [[6.18, 53.14], [6.50, 53.04], [6.76, 52.95], [7.09, 52.84], [7.06, 52.63], [6.78, 52.62], [6.24, 52.66], [6.09, 52.83], [6.36, 52.98]]
    },
    {
      id: 'ov', name: 'Overijssel', capital: 'Zwolle', lon: 6.0944, lat: 52.5125,
      density: 356, napClass: 'hoog', napLabel: 'Hoog-Nederland (+2 tot +80 m NAP)', grid: 'E2',
      wgs: [[5.86, 52.78], [6.09, 52.83], [6.24, 52.66], [6.78, 52.62], [7.06, 52.45], [7.01, 52.21], [6.69, 52.14], [6.24, 52.21], [5.86, 52.46], [5.84, 52.64]]
    },
    {
      id: 'fl', name: 'Flevoland', capital: 'Lelystad', lon: 5.4714, lat: 52.5185,
      density: 317, napClass: 'laag', napLabel: 'Laag-Nederland (−6 tot −2 m NAP, polder)', grid: 'C2',
      wgs: [[5.60, 52.78], [5.86, 52.78], [5.84, 52.64], [5.86, 52.46], [5.53, 52.26], [5.14, 52.34], [5.28, 52.52], [5.56, 52.63]]
    },
    {
      id: 'nh', name: 'Noord-Holland', capital: 'Haarlem', lon: 4.6462, lat: 52.3874,
      density: 1110, napClass: 'laag', napLabel: 'Laag-Nederland (−5 tot +1 m NAP, duinen hoger)', grid: 'B2',
      wgs: [[4.74, 52.96], [4.95, 52.92], [5.12, 52.74], [5.29, 52.71], [5.11, 52.54], [5.03, 52.35], [5.20, 52.22], [4.92, 52.22], [4.54, 52.27], [4.62, 52.56], [4.69, 52.78]]
    },
    {
      id: 'ut', name: 'Utrecht', capital: 'Utrecht', lon: 5.1214, lat: 52.0907,
      density: 924, napClass: 'overgang', napLabel: 'Overgang (west −2 m, Utrechtse Heuvelrug +69 m)', grid: 'C3',
      wgs: [[4.92, 52.22], [5.20, 52.22], [5.46, 52.21], [5.60, 52.01], [5.38, 51.96], [4.86, 51.98], [4.82, 52.14]]
    },
    {
      id: 'ge', name: 'Gelderland', capital: 'Arnhem', lon: 5.8987, lat: 51.9851,
      density: 430, napClass: 'hoog', napLabel: 'Hoog-Nederland (Veluwe +110 m, rivieren +5 m)', grid: 'D3',
      wgs: [[5.53, 52.26], [5.86, 52.46], [6.24, 52.21], [6.69, 52.14], [6.82, 51.96], [6.40, 51.84], [5.95, 51.78], [5.42, 51.77], [4.98, 51.81], [4.86, 51.98], [5.38, 51.96], [5.60, 52.01], [5.46, 52.21]]
    },
    {
      id: 'zh', name: 'Zuid-Holland', capital: 'Den Haag', lon: 4.3007, lat: 52.0705,
      density: 1416, napClass: 'laag', napLabel: 'Laag-Nederland (−6 tot +1 m NAP)', grid: 'B3',
      wgs: [[4.54, 52.27], [4.82, 52.14], [4.86, 51.98], [4.98, 51.81], [4.54, 51.68], [4.01, 51.78], [3.86, 51.84], [4.18, 52.04], [4.38, 52.19]]
    },
    {
      id: 'ze', name: 'Zeeland', capital: 'Middelburg', lon: 3.6109, lat: 51.4988,
      density: 221, napClass: 'laag', napLabel: 'Laag-Nederland (−2 tot +2 m NAP)', grid: 'A3',
      wgs: [[3.68, 51.70], [4.18, 51.68], [4.25, 51.41], [4.03, 51.23], [3.38, 51.27], [3.38, 51.39], [3.55, 51.53]]
    },
    {
      id: 'nb', name: 'Noord-Brabant', capital: '’s-Hertogenbosch', lon: 5.3037, lat: 51.6978,
      density: 534, napClass: 'hoog', napLabel: 'Hoog-Nederland (+5 tot +35 m NAP)', grid: 'C4',
      wgs: [[4.25, 51.41], [4.54, 51.68], [4.98, 51.81], [5.42, 51.77], [5.95, 51.78], [6.04, 51.58], [5.78, 51.27], [5.24, 51.26], [4.82, 51.42], [4.42, 51.39]]
    },
    {
      id: 'li', name: 'Limburg', capital: 'Maastricht', lon: 5.6910, lat: 50.8514,
      density: 525, napClass: 'hoog', napLabel: 'Hoog-Nederland (+15 tot +322 m NAP)', grid: 'D4',
      wgs: [[5.95, 51.78], [6.16, 51.62], [6.22, 51.34], [6.08, 51.02], [6.01, 50.76], [5.68, 50.76], [5.66, 50.95], [5.80, 51.14], [5.78, 51.27], [6.04, 51.58]]
    }
  ];

  // Fallback Waddeneilanden (alleen als PDOK GeoJSON nog niet geladen is)
  const NL_WADDEN_FALLBACK = [
    { provId: 'nh', wgs: [[4.70, 53.01], [4.88, 53.16], [4.94, 53.13], [4.81, 53.00]] }, // Texel
    { provId: 'fr', wgs: [[4.94, 53.25], [5.08, 53.30], [5.10, 53.27], [4.96, 53.23]] }, // Vlieland
    { provId: 'fr', wgs: [[5.20, 53.36], [5.49, 53.41], [5.52, 53.38], [5.24, 53.34]] }, // Terschelling
    { provId: 'fr', wgs: [[5.62, 53.44], [5.92, 53.45], [5.92, 53.42], [5.63, 53.42]] }, // Ameland
    { provId: 'fr', wgs: [[6.12, 53.48], [6.27, 53.49], [6.27, 53.46], [6.12, 53.46]] }  // Schiermonnikoog
  ];

  // 6 ankersteden voor NL Choropleet (inclusief Amersfoort)
  const NL_ANCHOR_CITIES = [
    { id: 'amsterdam', name: 'Amsterdam', lon: 4.9041, lat: 52.3676, dx: -6, dy: -6, anchor: 'end', grid: 'B2' },
    { id: 'rotterdam', name: 'Rotterdam', lon: 4.4777, lat: 51.9244, dx: -6, dy: 11, anchor: 'end', grid: 'B3' },
    { id: 'utrecht', name: 'Utrecht', lon: 5.1214, lat: 52.0907, dx: -6, dy: 4, anchor: 'end', grid: 'C3' },
    { id: 'amersfoort', name: 'Amersfoort', lon: 5.3878, lat: 52.1561, dx: 6, dy: -3, anchor: 'start', grid: 'C3' },
    { id: 'groningen', name: 'Groningen', lon: 6.5665, lat: 53.2194, dx: 0, dy: -7, anchor: 'middle', grid: 'E1' },
    { id: 'eindhoven', name: 'Eindhoven', lon: 5.4697, lat: 51.4416, dx: 6, dy: 4, anchor: 'start', grid: 'C4' }
  ];

  const NL_CITIES = [
    { id: 'amsterdam', name: 'Amsterdam', lon: 4.9041, lat: 52.3676, grid: 'B2', dx: -6, dy: -5, anchor: 'end' },
    { id: 'rotterdam', name: 'Rotterdam', lon: 4.4777, lat: 51.9244, grid: 'B3', dx: -6, dy: 10, anchor: 'end' },
    { id: 'utrecht', name: 'Utrecht', lon: 5.1214, lat: 52.0907, grid: 'C3', dx: -6, dy: 3, anchor: 'end' },
    { id: 'amersfoort', name: 'Amersfoort', lon: 5.3878, lat: 52.1561, grid: 'C3', dx: 6, dy: -4, anchor: 'start' },
    { id: 'groningen', name: 'Groningen', lon: 6.5665, lat: 53.2194, grid: 'E1', dx: 0, dy: -7, anchor: 'middle' },
    { id: 'zwolle', name: 'Zwolle', lon: 6.0944, lat: 52.5125, grid: 'D2', dx: 6, dy: 3, anchor: 'start' },
    { id: 'eindhoven', name: 'Eindhoven', lon: 5.4697, lat: 51.4416, grid: 'C4', dx: 6, dy: 4, anchor: 'start' },
    { id: 'middelburg', name: 'Middelburg', lon: 3.6109, lat: 51.4988, grid: 'A3', dx: 6, dy: 3, anchor: 'start' },
    { id: 'maastricht', name: 'Maastricht', lon: 5.6910, lat: 50.8514, grid: 'D4', dx: -6, dy: 4, anchor: 'end' }
  ];

  // 5-klassige kleurenblindveilige choropleet-kleuren
  function densityColor(val) {
    if (val < 200) return '#f4f1d0';
    if (val < 350) return '#f5d282';
    if (val < 550) return '#ea9e4e';
    if (val < 1000) return '#cf6336';
    return '#8f2d24';
  }

  function napColor(cls) {
    if (cls === 'laag') return '#7cb0cc';
    if (cls === 'overgang') return '#d4e2a8';
    return '#c99b63';
  }

  function matchNlProvince(props) {
    const raw = String((props && (props.statnaam || props.name || props.naam || props.provincie || props.PROVINCIENAAM || props.PROV_NAAM)) || '').toLowerCase();
    return NL_PROVINCES.find(function (p) {
      const target = p.name.toLowerCase();
      if (raw === target) return true;
      if (target === 'friesland' && (raw === 'fryslân' || raw === 'fryslan')) return true;
      return raw.indexOf(target) !== -1;
    }) || null;
  }

  // Exacte analytische Mercator-projectie voor Nederland (immuun voor GeoJSON CW/CCW winding-order)
  const NL_BOUNDS = { lonMin: 3.30, lonMax: 7.25, latMin: 50.73, latMax: 53.57 };

  function mercY(lat) {
    return Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
  }

  function makeNlProjector(extent) {
    const box = extent || [[182, 34], [588, 444]];
    const w = box[1][0] - box[0][0];
    const h = box[1][1] - box[0][1];
    const lonMinR = (NL_BOUNDS.lonMin * Math.PI) / 180;
    const lonMaxR = (NL_BOUNDS.lonMax * Math.PI) / 180;
    const yMin = mercY(NL_BOUNDS.latMin);
    const yMax = mercY(NL_BOUNDS.latMax);
    const scale = Math.min(w / (lonMaxR - lonMinR), h / (yMax - yMin));
    const midX = (box[0][0] + box[1][0]) / 2;
    const midY = (box[0][1] + box[1][1]) / 2;
    const midLonR = (lonMinR + lonMaxR) / 2;
    const midMercY = (yMin + yMax) / 2;
    return function (lon, lat) {
      const x = midX + ((lon * Math.PI) / 180 - midLonR) * scale;
      const y = midY - (mercY(lat) - midMercY) * scale;
      return [x, y];
    };
  }

  function nlProjectPoint(lon, lat, extent) {
    return makeNlProjector(extent)(lon, lat);
  }

  function nlRingToPath(ring, projectFn) {
    if (!Array.isArray(ring) || ring.length < 3) return '';
    return ring.map(function (c, i) {
      const xy = projectFn(c[0], c[1]);
      return (i === 0 ? 'M' : 'L') + xy[0].toFixed(1) + ',' + xy[1].toFixed(1);
    }).join('') + 'Z';
  }

  function nlGeoFeatureToPath(feature, projectFn) {
    const geom = feature && feature.geometry;
    if (!geom || !Array.isArray(geom.coordinates)) return '';
    if (geom.type === 'Polygon') {
      return geom.coordinates.map(function (ring) { return nlRingToPath(ring, projectFn); }).join('');
    }
    if (geom.type === 'MultiPolygon') {
      return geom.coordinates.map(function (poly) {
        return poly.map(function (ring) { return nlRingToPath(ring, projectFn); }).join('');
      }).join('');
    }
    return '';
  }

  function nlWgsPoly(wgs, extent) {
    const projectFn = makeNlProjector(extent);
    return nlRingToPath(wgs, projectFn);
  }

  function renderNlProvincesMarkup(mode, extent, interactive) {
    const fillFn = mode === 'nap'
      ? function (p) { return napColor(p.napClass); }
      : function (p) { return densityColor(p.density); };

    if (geoCache.nlGeoJson && Array.isArray(geoCache.nlGeoJson.features)) {
      const projectFn = makeNlProjector(extent);
      return geoCache.nlGeoJson.features.map(function (f) {
        const prov = matchNlProvince(f.properties);
        const d = nlGeoFeatureToPath(f, projectFn);
        if (!d) return '';
        const fill = prov ? fillFn(prov) : '#e6e2d5';
        const attrs = interactive && prov
          ? ' class="nl-prov" data-prov-id="' + prov.id + '" tabindex="0" role="button" aria-label="' + prov.name + ': ' + prov.density + ' inwoners per km²"'
          : '';
        return '<path d="' + d + '" fill="' + fill + '" fill-rule="evenodd" stroke="#3c4f49" stroke-width="0.9" stroke-linejoin="round"' + attrs + '/>';
      }).join('');
    }

    // Gedetailleerde lokale fallback (incl. Waddeneilanden & IJsselmeer)
    let html = NL_PROVINCES.map(function (p) {
      const attrs = interactive
        ? ' class="nl-prov" data-prov-id="' + p.id + '" tabindex="0" role="button" aria-label="' + p.name + ': ' + p.density + ' inwoners per km²"'
        : '';
      return '<path d="' + nlWgsPoly(p.wgs, extent) + '" fill="' + fillFn(p) + '" stroke="#3c4f49" stroke-width="1.0" stroke-linejoin="round"' + attrs + '/>';
    }).join('');
    html += NL_WADDEN_FALLBACK.map(function (w) {
      const prov = NL_PROVINCES.find(function (p) { return p.id === w.provId; });
      return '<path d="' + nlWgsPoly(w.wgs, extent) + '" fill="' + (prov ? fillFn(prov) : '#f4f1d0') + '" stroke="#3c4f49" stroke-width="0.8"/>';
    }).join('');
    return html;
  }

  function renderNlNeighborsMarkup(extent) {
    // Zachtgrijze buurlanden (Duitsland & België)
    const east = [[7.10, 53.55], [10.0, 53.55], [10.0, 50.5], [5.95, 50.5], [6.08, 51.02], [6.22, 51.34], [6.16, 51.62], [5.95, 51.78], [6.40, 51.84], [6.82, 51.96], [6.69, 52.14], [7.01, 52.21], [7.06, 52.45], [7.06, 52.63], [7.09, 52.84], [7.18, 53.03], [7.21, 53.24]];
    const south = [[2.1, 51.35], [3.38, 51.39], [3.38, 51.27], [4.03, 51.23], [4.25, 51.41], [4.42, 51.39], [4.82, 51.42], [5.24, 51.26], [5.78, 51.27], [5.80, 51.14], [5.66, 50.95], [5.68, 50.76], [6.01, 50.76], [6.01, 50.3], [2.1, 50.3]];
    const dLbl = nlProjectPoint(7.72, 52.28, extent);
    const bLbl = nlProjectPoint(4.65, 50.98, extent);
    return (
      '<path d="' + nlWgsPoly(east, extent) + '" fill="#e5e2d8" stroke="#9ea49d" stroke-width="0.7"/>' +
      '<path d="' + nlWgsPoly(south, extent) + '" fill="#e5e2d8" stroke="#9ea49d" stroke-width="0.7"/>' +
      '<text x="' + dLbl[0].toFixed(1) + '" y="' + dLbl[1].toFixed(1) + '" font-size="11" font-weight="700" fill="#7c827b" letter-spacing="1.4" font-family="Atkinson Hyperlegible, sans-serif">DUITSLAND</text>' +
      '<text x="' + bLbl[0].toFixed(1) + '" y="' + bLbl[1].toFixed(1) + '" font-size="10.5" font-weight="700" fill="#7c827b" letter-spacing="1.2" font-family="Atkinson Hyperlegible, sans-serif">BELGIË</text>'
    );
  }

  function nlScaleBar100KmWidth(extent) {
    const a = nlProjectPoint(4.5, 52.1, extent);
    const b = nlProjectPoint(5.962, 52.1, extent); // ~100 km op 52,1° NB
    const km = haversineKm(4.5, 52.1, 5.962, 52.1);
    return Math.round((Math.hypot(b[0] - a[0], b[1] - a[1]) / km) * 100);
  }

  function buildNederlandBevolkingSVG() {
    const ext = [[182, 34], [588, 444]];
    const xTicks = [4, 5, 6, 7].map(function (lon) {
      return { x: nlProjectPoint(lon, 52, ext)[0], label: lon + '° OL' };
    });
    const yTicks = [51, 52, 53].map(function (lat) {
      return { y: nlProjectPoint(5, lat, ext)[1], label: lat + '° NB' };
    });
    const barW = Math.min(180, Math.max(100, nlScaleBar100KmWidth(ext)));

    const ijsselmeer = geoCache.nlGeoJson ? '' :
      '<path d="' + nlWgsPoly([[5.11, 52.54], [5.29, 52.71], [5.43, 52.95], [5.68, 52.84], [5.56, 52.63], [5.28, 52.52], [5.14, 52.34], [5.03, 52.35]], ext) + '" fill="#c5dfee" stroke="#6d99b5" stroke-width="0.7"/>';

    const cities = NL_ANCHOR_CITIES.map(function (c) {
      const p = nlProjectPoint(c.lon, c.lat, ext);
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.1" fill="#162521" stroke="#ffffff" stroke-width="1.1" pointer-events="none"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="9">' + c.name + '</text>'
      );
    }).join('');

    const seaLbl = nlProjectPoint(3.62, 52.62, ext);
    return (
      '<svg viewBox="0 0 ' + MAP_W + ' ' + MAP_H + '" role="img" aria-label="Thematische kaart van Nederland met bevolkingsdichtheid per provincie in inwoners per km²">' +
      '<defs><clipPath id="nlFrameClip"><rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '"/></clipPath></defs>' +
      renderNeatline('nlFrameClip', xTicks, yTicks) +
      '<g class="map-base-layer" clip-path="url(#nlFrameClip)">' +
      renderNlNeighborsMarkup(ext) +
      renderNlProvincesMarkup('pop', ext, true) +
      ijsselmeer +
      '<text class="map-sea-label" x="' + seaLbl[0].toFixed(1) + '" y="' + seaLbl[1].toFixed(1) + '" text-anchor="middle" font-size="11.5">Noordzee</text>' +
      cities +
      '</g>' +
      renderNeatlineBorderOnly() +
      renderTitleBanner('Nederland — Bevolking', 'Thematische kaart · choropleet (inw./km², CBS)', 276) +
      renderNorthArrow(702, 62) +
      renderLegendBox(196, 'INWONERS PER KM² (2024)', [
        { color: '#f4f1d0', label: 'Minder dan 200' },
        { color: '#f5d282', label: '200 – 350' },
        { color: '#ea9e4e', label: '350 – 550' },
        { color: '#cf6336', label: '550 – 1.000' },
        { color: '#8f2d24', label: 'Meer dan 1.000' }
      ]) +
      renderScaleBarRight(barW, ['0', '50', '100 km'], '1 : 2.500.000') +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // KAART 4: AMERSFOORT · 1 : 50.000 (PDOK BRT / OSM tegels + rijke vector-fallback)
  // Vergrendeld Web Mercator zoom 12 venster gecentreerd op 52.1670° NB, 5.3880° OL
  // met AM_TILE_SCALE = 1.12 zodat heel Amersfoort (~15 km × 9,1 km) mooi past:
  //   - Birkhoven / Amersfoortse Berg & A28 in het zuiden
  //   - Binnenstad, OLV-toren, Station CS & De Eem in het midden
  //   - Hoogland, Nieuwland, Kattenbroek, Vathorst & A1 in het noorden
  //   - Knooppunt Hoevelaken in het oosten
  // Resolutie: ~20.92 m/px → 1.000 m ≈ 47.8 px, 1 cm (= 500 m) ≈ 23.9 px
  // --------------------------------------------------------------------------
  const AM_ZOOM = 12;
  const AM_TILE_SCALE = 1.12;
  const AM_CENTER_LAT = 52.1670;
  const AM_CENTER_LON = 5.3880;
  const AM_M_PER_PX = (156543.03392 * Math.cos((AM_CENTER_LAT * Math.PI) / 180) / Math.pow(2, AM_ZOOM)) / AM_TILE_SCALE;
  const AM_PX_PER_1000M = 1000 / AM_M_PER_PX;
  const AM_PX_PER_CM = 500 / AM_M_PER_PX; // 1 : 50.000 → 1 cm = 500 m

  function lonLatToWorldPx(lon, lat, z) {
    const scale = 256 * Math.pow(2, z);
    const x = ((lon + 180) / 360) * scale;
    const rad = (lat * Math.PI) / 180;
    const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * scale;
    return [x, y];
  }

  function amProject(lon, lat) {
    const c = lonLatToWorldPx(AM_CENTER_LON, AM_CENTER_LAT, AM_ZOOM);
    const p = lonLatToWorldPx(lon, lat, AM_ZOOM);
    return [
      INNER_X + INNER_W / 2 + (p[0] - c[0]) * AM_TILE_SCALE,
      INNER_Y + INNER_H / 2 + (p[1] - c[1]) * AM_TILE_SCALE
    ];
  }

  function amPath(coords, closed) {
    return coords.map(function (c, i) {
      const p = amProject(c[0], c[1]);
      return (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join('') + (closed ? 'Z' : '');
  }

  function amSmooth(coords) {
    if (coords.length < 2) return '';
    const pts = coords.map(function (c) { return amProject(c[0], c[1]); });
    let d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
    }
    const last = pts[pts.length - 1];
    return d + ' L' + last[0].toFixed(1) + ',' + last[1].toFixed(1);
  }

  // Echte referentiepunten in Amersfoort (WGS84)
  const AM_POINTS = {
    station: { name: 'Station Amersfoort Centraal', short: 'Station CS', lon: 5.3706, lat: 52.1538 },
    olv: { name: 'Onze Lieve Vrouwetoren', short: 'OLV-toren', lon: 5.3873, lat: 52.1552 },
    birkhoven: { name: 'Bosgebied Birkhoven', short: 'Birkhoven', lon: 5.3590, lat: 52.1486 },
    vathorst: { name: 'Amersfoort Vathorst', short: 'Vathorst', lon: 5.4337, lat: 52.1928 }
  };

  function buildAmersfoortVectorFallback() {
    // Bos- en natuurgebieden (Birkhoven / Amersfoortse Berg, Den Treek, Lockhorst, Park Schothorst)
    const birkhoven = [
      [5.330, 52.156], [5.360, 52.154], [5.367, 52.145], [5.364, 52.132],
      [5.330, 52.132], [5.324, 52.146]
    ];
    const denTreek = [
      [5.336, 52.130], [5.392, 52.132], [5.396, 52.118], [5.332, 52.118]
    ];
    const lockhorst = [
      [5.398, 52.141], [5.424, 52.142], [5.428, 52.128], [5.402, 52.128]
    ];
    const hooglandBos = [
      [5.365, 52.198], [5.382, 52.197], [5.384, 52.186], [5.366, 52.186]
    ];
    const hoogtelijnen = [
      [[5.344, 52.150], [5.362, 52.148], [5.378, 52.143], [5.386, 52.137], [5.374, 52.131], [5.348, 52.135]],
      [[5.354, 52.148], [5.368, 52.146], [5.376, 52.141], [5.368, 52.137], [5.352, 52.140]]
    ];

    // Bebouwde wijken van heel Amersfoort
    const wijken = [
      [[5.380, 52.160], [5.393, 52.160], [5.396, 52.153], [5.390, 52.149], [5.381, 52.151]], // Binnenstad
      [[5.358, 52.162], [5.379, 52.162], [5.379, 52.155], [5.358, 52.155]], // Soesterkwartier
      [[5.367, 52.153], [5.383, 52.151], [5.385, 52.139], [5.367, 52.139]], // Bergkwartier
      [[5.385, 52.150], [5.402, 52.151], [5.403, 52.140], [5.386, 52.139]], // Leusderkwartier / Vermeerkwartier
      [[5.393, 52.164], [5.414, 52.165], [5.416, 52.153], [5.396, 52.152]], // Kruiskamp / Rustenburg / Liendert
      [[5.372, 52.178], [5.399, 52.179], [5.403, 52.164], [5.374, 52.163]], // Schothorst / Zielhorst
      [[5.352, 52.192], [5.376, 52.192], [5.376, 52.174], [5.352, 52.174]], // Hoogland
      [[5.378, 52.195], [5.404, 52.196], [5.404, 52.179], [5.378, 52.179]], // Kattenbroek / Nieuwland
      [[5.408, 52.201], [5.448, 52.202], [5.448, 52.182], [5.408, 52.181]]  // Vathorst
    ];

    // Rivier de Eem (kronkelend vanuit de stad naar het noordwesten)
    const eem = [
      [5.383, 52.156], [5.379, 52.160], [5.373, 52.165], [5.366, 52.172],
      [5.356, 52.181], [5.344, 52.192], [5.332, 52.204]
    ];
    // Historische Stadsgracht om de binnenstad
    const gracht = [
      [5.380, 52.156], [5.384, 52.160], [5.392, 52.159], [5.396, 52.155], [5.392, 52.150], [5.384, 52.151], [5.380, 52.156]
    ];

    // Spoorlijnen (knooppunt Amersfoort CS richting Utrecht, Amsterdam, Zwolle/Vathorst & Apeldoorn)
    const spoorMain = [[5.320, 52.132], [5.352, 52.147], [5.3706, 52.1538], [5.392, 52.164], [5.418, 52.181], [5.4337, 52.1928], [5.458, 52.210]];
    const spoorAdam = [[5.308, 52.182], [5.340, 52.166], [5.3706, 52.1538]];
    const spoorApel = [[5.3706, 52.1538], [5.394, 52.157], [5.424, 52.155], [5.465, 52.146]];

    // Autosnelwegen A28 & A1 + knooppunt Hoevelaken
    const a28 = [[5.318, 52.126], [5.362, 52.134], [5.394, 52.139], [5.418, 52.156], [5.430, 52.172], [5.448, 52.192], [5.468, 52.212]];
    const a1 = [[5.298, 52.208], [5.352, 52.194], [5.398, 52.183], [5.426, 52.166], [5.456, 52.157], [5.490, 52.154]];
    const stadsring = [[5.372, 52.156], [5.380, 52.152], [5.386, 52.149], [5.396, 52.152], [5.399, 52.158], [5.391, 52.163], [5.379, 52.162]];
    const hoofdwegen = [
      [[5.326, 52.142], [5.358, 52.149], [5.372, 52.153], [5.384, 52.152]],
      [[5.386, 52.150], [5.390, 52.140], [5.396, 52.124]],
      [[5.344, 52.163], [5.372, 52.157], [5.382, 52.157]],
      [[5.397, 52.157], [5.416, 52.166], [5.428, 52.184]]
    ];

    const a28Lbl = amProject(5.378, 52.136);
    const a1Lbl = amProject(5.360, 52.192);

    return (
      '<rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '" fill="#eef3e4"/>' +
      '<path d="' + amPath(birkhoven, true) + '" fill="#bdd5a3" stroke="#8aa86e" stroke-width="0.9"/>' +
      '<path d="' + amPath(denTreek, true) + '" fill="#bdd5a3" stroke="#8aa86e" stroke-width="0.9"/>' +
      '<path d="' + amPath(lockhorst, true) + '" fill="#c7dca9" stroke="#8aa86e" stroke-width="0.8"/>' +
      '<path d="' + amPath(hooglandBos, true) + '" fill="#c7dca9" stroke="#8aa86e" stroke-width="0.8"/>' +
      hoogtelijnen.map(function (h) {
        return '<path d="' + amSmooth(h) + '" fill="none" stroke="#9b7748" stroke-width="0.8" stroke-dasharray="4 3"/>';
      }).join('') +
      wijken.map(function (w, i) {
        return '<path d="' + amPath(w, true) + '" fill="' + (i === 0 ? '#ebd0ba' : '#f1dfd0') + '" stroke="#c7a184" stroke-width="0.8"/>';
      }).join('') +
      '<path d="' + amSmooth(eem) + '" fill="none" stroke="#5b9ec7" stroke-width="6.5" stroke-linecap="round"/>' +
      '<path d="' + amSmooth(eem) + '" fill="none" stroke="#89c1e3" stroke-width="4.0" stroke-linecap="round"/>' +
      '<path d="' + amSmooth(gracht) + '" fill="none" stroke="#7cb6d9" stroke-width="2.4"/>' +
      hoofdwegen.map(function (w) {
        return '<path d="' + amSmooth(w) + '" fill="none" stroke="#e8b86d" stroke-width="2.4" stroke-linecap="round"/>';
      }).join('') +
      '<path d="' + amSmooth(stadsring) + '" fill="none" stroke="#e5a94c" stroke-width="2.6" stroke-linejoin="round"/>' +
      '<path d="' + amSmooth(a28) + '" fill="none" stroke="#c85a11" stroke-width="5.2" stroke-linecap="round"/>' +
      '<path d="' + amSmooth(a28) + '" fill="none" stroke="#fef3e2" stroke-width="1.0" stroke-dasharray="8 5"/>' +
      '<path d="' + amSmooth(a1) + '" fill="none" stroke="#c85a11" stroke-width="5.2" stroke-linecap="round"/>' +
      '<path d="' + amSmooth(a1) + '" fill="none" stroke="#fef3e2" stroke-width="1.0" stroke-dasharray="8 5"/>' +
      [spoorMain, spoorAdam, spoorApel].map(function (sp) {
        return '<path d="' + amSmooth(sp) + '" fill="none" stroke="#26332f" stroke-width="1.8"/>' +
          '<path d="' + amSmooth(sp) + '" fill="none" stroke="#26332f" stroke-width="4.2" stroke-dasharray="1.3 9"/>';
      }).join('') +
      // A1 & A28 schildjes alleen in de vector-fallback (PDOK BRT toont ze zelf al)
      '<g pointer-events="none">' +
      '<rect x="' + (a28Lbl[0] - 14).toFixed(1) + '" y="' + (a28Lbl[1] - 7).toFixed(1) + '" width="28" height="14" rx="3" fill="#c85a11" stroke="#ffffff" stroke-width="0.8"/>' +
      '<text x="' + a28Lbl[0].toFixed(1) + '" y="' + (a28Lbl[1] + 2.8).toFixed(1) + '" text-anchor="middle" font-size="7.6" font-weight="700" fill="#ffffff" font-family="IBM Plex Mono, monospace">A28</text>' +
      '<rect x="' + (a1Lbl[0] - 12).toFixed(1) + '" y="' + (a1Lbl[1] - 7).toFixed(1) + '" width="24" height="14" rx="3" fill="#c85a11" stroke="#ffffff" stroke-width="0.8"/>' +
      '<text x="' + a1Lbl[0].toFixed(1) + '" y="' + (a1Lbl[1] + 2.8).toFixed(1) + '" text-anchor="middle" font-size="7.6" font-weight="700" fill="#ffffff" font-family="IBM Plex Mono, monospace">A1</text>' +
      '</g>'
    );
  }

  function buildAmersfoortTilesMarkup() {
    const centerPx = lonLatToWorldPx(AM_CENTER_LON, AM_CENTER_LAT, AM_ZOOM);
    const tileSize = 256 * AM_TILE_SCALE;
    const leftPx = centerPx[0] - (INNER_W / 2) / AM_TILE_SCALE;
    const topPx = centerPx[1] - (INNER_H / 2) / AM_TILE_SCALE;
    const txMin = Math.floor(leftPx / 256);
    const txMax = Math.floor((leftPx + INNER_W / AM_TILE_SCALE) / 256);
    const tyMin = Math.floor(topPx / 256);
    const tyMax = Math.floor((topPx + INNER_H / AM_TILE_SCALE) / 256);

    let tiles = '';
    for (let tx = txMin; tx <= txMax; tx++) {
      for (let ty = tyMin; ty <= tyMax; ty++) {
        const x = INNER_X + (tx * 256 - leftPx) * AM_TILE_SCALE;
        const y = INNER_Y + (ty * 256 - topPx) * AM_TILE_SCALE;
        // Let op: GEEN crossorigin attribuut zodat PDOK/OSM altijd zonder CORS-fout laden
        const pdokUrl = 'https://service.pdok.nl/brt/achtergrondkaart/wmts/v2_0/standaard/EPSG:3857/' + AM_ZOOM + '/' + tx + '/' + ty + '.png';
        const osmUrl = 'https://tile.openstreetmap.org/' + AM_ZOOM + '/' + tx + '/' + ty + '.png';
        tiles += '<image class="tile-img" href="' + pdokUrl + '" data-osm-src="' + osmUrl +
          '" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + tileSize.toFixed(2) + '" height="' + tileSize.toFixed(2) + '" preserveAspectRatio="none"/>';
      }
    }
    return tiles;
  }

  function buildAmersfoortLabels(showMarkers) {
    const st = amProject(AM_POINTS.station.lon, AM_POINTS.station.lat);
    const olv = amProject(AM_POINTS.olv.lon, AM_POINTS.olv.lat);
    const birk = amProject(AM_POINTS.birkhoven.lon, AM_POINTS.birkhoven.lat);
    const vat = amProject(AM_POINTS.vathorst.lon, AM_POINTS.vathorst.lat);
    const eem = amProject(5.3670, 52.1740);

    let html =
      '<g pointer-events="none">' +
      '<text class="map-sea-label" x="' + eem[0].toFixed(1) + '" y="' + (eem[1] - 5).toFixed(1) + '" text-anchor="middle" font-size="9">De Eem</text>' +
      '<text class="map-city-label" x="' + birk[0].toFixed(1) + '" y="' + (birk[1] + 14).toFixed(1) + '" text-anchor="middle" font-size="7.8" fill="#1f4539">Birkhoven /</text>' +
      '<text class="map-city-label" x="' + birk[0].toFixed(1) + '" y="' + (birk[1] + 22).toFixed(1) + '" text-anchor="middle" font-size="7.8" fill="#1f4539">Amersfoortse Berg</text>' +
      '<text class="map-city-label" x="' + (olv[0] + 6).toFixed(1) + '" y="' + (olv[1] - 6).toFixed(1) + '" font-size="8.0">Onze Lieve Vrouwetoren</text>' +
      '<text class="map-city-label" x="' + (st[0] - 4).toFixed(1) + '" y="' + (st[1] - 8).toFixed(1) + '" text-anchor="end" font-size="7.8">Station Amersfoort CS</text>' +
      '<text class="map-city-label" x="' + (vat[0] - 6).toFixed(1) + '" y="' + (vat[1] - 7).toFixed(1) + '" text-anchor="end" font-size="8.0">Vathorst</text>';

    if (showMarkers) {
      html +=
        '<rect x="' + (st[0] - 4.5).toFixed(1) + '" y="' + (st[1] - 4.5).toFixed(1) + '" width="9" height="9" rx="2" fill="#1f4539" stroke="#ffffff" stroke-width="1.3"/>' +
        '<circle cx="' + olv[0].toFixed(1) + '" cy="' + olv[1].toFixed(1) + '" r="4.3" fill="#d97706" stroke="#ffffff" stroke-width="1.3"/>' +
        '<circle cx="' + birk[0].toFixed(1) + '" cy="' + birk[1].toFixed(1) + '" r="3.9" fill="#1f6a4f" stroke="#ffffff" stroke-width="1.3"/>' +
        '<circle cx="' + vat[0].toFixed(1) + '" cy="' + vat[1].toFixed(1) + '" r="4.0" fill="#1f4539" stroke="#ffffff" stroke-width="1.3"/>';
    }
    html += '</g>';
    return html;
  }

  function buildAmersfoortTopoSVG() {
    const xTicks = [
      { x: amProject(5.3333, AM_CENTER_LAT)[0], label: "5°20' OL" },
      { x: amProject(5.3833, AM_CENTER_LAT)[0], label: "5°23' OL" },
      { x: amProject(5.4333, AM_CENTER_LAT)[0], label: "5°26' OL" }
    ];
    const yTicks = [
      { y: amProject(AM_CENTER_LON, 52.1333)[1], label: "52°08' NB" },
      { y: amProject(AM_CENTER_LON, 52.1667)[1], label: "52°10' NB" },
      { y: amProject(AM_CENTER_LON, 52.2000)[1], label: "52°12' NB" }
    ];

    return (
      '<svg viewBox="0 0 ' + MAP_W + ' ' + MAP_H + '" role="img" aria-label="Topografische overzichtskaart van heel Amersfoort op schaal 1 op 50.000">' +
      '<defs><clipPath id="amFrameClip"><rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '"/></clipPath></defs>' +
      renderNeatline('amFrameClip', xTicks, yTicks) +
      '<g class="map-base-layer" clip-path="url(#amFrameClip)">' +
      buildAmersfoortVectorFallback() +
      buildAmersfoortTilesMarkup() +
      buildAmersfoortLabels(true) +
      '</g>' +
      renderNeatlineBorderOnly() +
      renderTitleBanner('Amersfoort — 1 : 50.000', 'Topografische kaart · PDOK BRT / OpenStreetMap', 284) +
      renderNorthArrow(702, 62) +
      renderLegendBox(194, 'TOPOGRAFISCHE SYMBOLEN', [
        { color: '#ebd0ba', label: 'Bebouwd gebied / binnenstad' },
        { color: '#bdd5a3', label: 'Bos / natuurgebied' },
        { color: '#6aa6cc', label: 'Water (De Eem / gracht)', line: true },
        { color: '#c85a11', label: 'Autosnelweg (A1 / A28)', line: true, lineW: 3.6 },
        { color: '#26332f', label: 'Spoorweg & Station', line: true, dash: '3 3' }
      ]) +
      renderScaleBarRight(Math.round(AM_PX_PER_1000M * 3), ['0', '1', '2', '3 km'], '1 : 50.000 · 1 cm = 500 m') +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // METADATA VOOR TAB 1 (Kaart-Inspector)
  // --------------------------------------------------------------------------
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
      description: 'Laat natuurlijke kenmerken zien zoals hoogteligging, gebergten, rivieren en zeeën op een echte Natural Earth 50m-ondergrond met hoogtecontouren.',
      svg: buildEuropaReliefSVG,
      elementNotes: {
        titel: {
          reads: 'Gebied: Europa. Onderwerp: Reliëf (hoogteligging). De titel staat bewust in open zee linksboven, zodat hij geen land bedekt.',
          missing: 'Zonder titel weet je niet zeker of de bruine zones gebergten, neerslag of temperatuur voorstellen.'
        },
        legenda: {
          reads: 'Groen betekent laagland (0–200 m), oker middelgebergte (500–1.500 m), donkerbruin hooggebergte boven 1.500 m en blauwe lijnen zijn grote rivieren.',
          missing: 'Zonder legenda kun je niet weten bij hoeveel meter hoogte een gebergte begint.'
        },
        schaal: {
          reads: 'De schaalbalk geeft de echte afstand tot 1.000 km aan (schaal 1 : 20.000.000).',
          missing: 'Zonder schaalbalk lijkt de afstand van Nederland naar de Alpen misschien net zo groot als een fietstochtje.'
        },
        noordpijl: {
          reads: 'Het noorden ligt boven; Scandinavië ligt dus ten noorden van Nederland.',
          missing: 'Zonder noordpijl mag je niet zomaar aannemen dat boven op de kaart ook echt het noorden is.'
        }
      }
    },
    {
      id: 'europa-staatkundig',
      tabLabel: 'Europa · Landen',
      category: 'Overzichtskaart (staatkundig)',
      description: 'Toont landen, grenzen en hoofdsteden op Natural Earth 50m. De zachte pasteltinten onderscheiden alleen buurlanden — ze hebben geen getalswaarde.',
      svg: buildEuropaStaatkundigSVG,
      elementNotes: {
        titel: {
          reads: 'Gebied: Europa. Onderwerp: Landen en hoofdsteden (staatkundig).',
          missing: 'Zonder titel zou iemand kunnen denken dat de verschillende landkleuren klimaat- of taalgebieden zijn.'
        },
        legenda: {
          reads: 'Grijze lijnen zijn landsgrenzen en stippen zijn hoofdsteden. Buurlanden hebben verschillende pasteltinten voor goed overzicht.',
          missing: 'Zonder legenda raken lezers in de war over het verschil tussen grenslijnen en de betekenis van de kleuren.'
        },
        schaal: {
          reads: 'Net als bij de reliëfkaart geldt schaal 1 : 20.000.000 — ideaal om beide kaarten eerlijk te vergelijken.',
          missing: 'Zonder schaal kun je niet inschatten hoe ver Parijs in het echt van Warschau ligt.'
        },
        noordpijl: {
          reads: 'Vanuit Amsterdam ligt Madrid in het zuidwesten en Stockholm in het noordoosten.',
          missing: 'Zonder noordpijl worden windrichtingen tussen hoofdsteden een gok.'
        }
      }
    },
    {
      id: 'nederland-bevolking',
      tabLabel: 'NL · Bevolking',
      category: 'Thematische kaart (choropleet)',
      description: 'Beweeg over een provincie! Een choropleet kleurt gebieden altijd met relatieve cijfers (inwoners per km²), zodat grote en kleine provincies eerlijk te vergelijken zijn.',
      svg: buildNederlandBevolkingSVG,
      interactiveProvinces: true,
      elementNotes: {
        titel: {
          reads: 'Gebied: Nederland. Onderwerp: Bevolkingsdichtheid in inwoners per km².',
          missing: 'Zonder onderwerp en eenheid weet je niet of de kleuren over inwoners, neerslag of inkomen gaan.'
        },
        legenda: {
          reads: 'Vijf kleurenblindveilige klassen lopen op van lichtgeel (< 200 inw./km²) naar donkerrood (> 1.000 inw./km²).',
          missing: 'Zonder legenda weet je niet of donkerrood "heel dichtbevolkt" of juist "dunbevolkt" betekent.'
        },
        schaal: {
          reads: 'Op 1 : 2.500.000 is 1 cm op papier gelijk aan 25 km in het echt (4 cm = 100 km).',
          missing: 'Zonder schaal kun je de afstand tussen Groningen en Amersfoort of Eindhoven niet inschatten.'
        },
        noordpijl: {
          reads: 'Friesland en Groningen liggen in het noorden van Nederland, Limburg in het zuidoosten.',
          missing: 'Zonder noordpijl is de kaart niet eenduidig te oriënteren.'
        }
      }
    },
    {
      id: 'amersfoort-topo',
      tabLabel: 'Amersfoort · 1 : 50.000',
      category: 'Topografische overzichtskaart',
      description: 'Echte open Nederlandse kaarttegels (PDOK BRT / OpenStreetMap) van heel Amersfoort: Binnenstad (Onze Lieve Vrouwetoren), Station Amersfoort CS, Birkhoven, De Eem, Hoogland, Nieuwland, Vathorst en de snelwegen A1 en A28.',
      svg: buildAmersfoortTopoSVG,
      elementNotes: {
        titel: {
          reads: 'Gebied: heel Amersfoort. Soort: topografische kaart op schaal 1 : 50.000.',
          missing: 'Zonder titel weet je niet welke stad of omgeving deze kaart laat zien.'
        },
        legenda: {
          reads: 'Legt de kleuren en lijnen uit voor bebouwd gebied, bos/natuur (Birkhoven), water (De Eem), autosnelwegen (A1 / A28) en het spoorwegknooppunt.',
          missing: 'Zonder legenda kun je een spoorlijn, wandelpad of snelweg niet snel uit elkaar houden.'
        },
        schaal: {
          reads: '1 cm = 500 m, dus 2 cm op de kaart is exact 1.000 m (1 km) in het echt — ideaal om afstanden door heel Amersfoort te meten!',
          missing: 'Zonder schaal kun je niet inschatten hoe ver Vathorst van Station Amersfoort Centraal ligt.'
        },
        noordpijl: {
          reads: 'De A28 loopt langs de zuidkant van de stad; Vathorst en de A1 liggen in het noorden en noordoosten.',
          missing: 'Zonder noordpijl kun je in de stad niet goed bepalen welke richting je op moet.'
        }
      }
    }
  ];

  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // TAB 2: VERBANDEN-LEGGER — Schoolatlas-kwaliteit (Canada, Australië, Oostenrijk)
  // --------------------------------------------------------------------------
  function reprojectEquirectPath(rawD, projFn) {
    if (!rawD) return '';
    const tokens = rawD.match(/[MLZmlz]|-?\d+(?:\.\d+)?/g) || [];
    let out = '';
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (tk === 'M' || tk === 'L') {
        const ex = parseFloat(tokens[++i]);
        const ey = parseFloat(tokens[++i]);
        const lon = (ex / 1000) * 360 - 180;
        const lat = 90 - (ey / 500) * 180;
        const xy = projFn(lon, lat);
        if (xy && isFinite(xy[0]) && isFinite(xy[1])) {
          out += tk + xy[0].toFixed(1) + ',' + xy[1].toFixed(1);
        }
      } else if (tk === 'Z' || tk === 'z') {
        out += 'Z';
      }
    }
    return out;
  }

  function smoothLine(coords, projFn) {
    if (!coords || coords.length < 2) return '';
    const pts = coords.map(function (c) { return projFn(c[0], c[1]); });
    let d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
    }
    const last = pts[pts.length - 1];
    return d + ' L' + last[0].toFixed(1) + ',' + last[1].toFixed(1);
  }

  function smoothRing(coords, projFn) {
    if (!coords || coords.length < 3) return '';
    const pts = coords.map(function (c) { return projFn(c[0], c[1]); });
    const n = pts.length;
    const startX = (pts[n - 1][0] + pts[0][0]) / 2;
    const startY = (pts[n - 1][1] + pts[0][1]) / 2;
    let d = 'M' + startX.toFixed(1) + ',' + startY.toFixed(1);
    for (let i = 0; i < n; i++) {
      const cur = pts[i];
      const nxt = pts[(i + 1) % n];
      const mx = (cur[0] + nxt[0]) / 2;
      const my = (cur[1] + nxt[1]) / 2;
      d += ' Q' + cur[0].toFixed(1) + ',' + cur[1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
    }
    return d + 'Z';
  }

  function measureScalePx(projFn, lonA, latA, lonB, latB, targetKm) {
    const a = projFn(lonA, latA);
    const b = projFn(lonB, latB);
    const km = haversineKm(lonA, latA, lonB, latB);
    if (!a || !b || km <= 0) return 96;
    const px = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return Math.round((px / km) * targetKm);
  }

  function renderCompareCartoChrome(W, H, scalePx, scaleMaxLabel, scaleMidLabel, scaleX, scaleY, northX, northY) {
    const half = scalePx / 2;
    const boxW = scalePx + 60;
    const boxH = 34;
    const startX = scaleX + 20;
    const barY = scaleY + 11;
    const scaleBar =
      '<g pointer-events="none">' +
      '<rect x="' + scaleX + '" y="' + scaleY + '" width="' + boxW + '" height="' + boxH + '" rx="6" fill="#fcfaf5" fill-opacity="0.90" stroke="#1f4539" stroke-opacity="0.28" stroke-width="0.9"/>' +
      '<rect x="' + startX.toFixed(1) + '" y="' + barY + '" width="' + half.toFixed(1) + '" height="5.5" fill="#1f4539" stroke="#162521" stroke-width="0.6"/>' +
      '<rect x="' + (startX + half).toFixed(1) + '" y="' + barY + '" width="' + half.toFixed(1) + '" height="5.5" fill="#fcfaf5" stroke="#162521" stroke-width="0.6"/>' +
      '<text x="' + startX.toFixed(1) + '" y="' + (barY + 15.5) + '" text-anchor="middle" font-size="8.0" fill="#162521" font-family="IBM Plex Mono, monospace">0</text>' +
      '<text x="' + (startX + half).toFixed(1) + '" y="' + (barY + 15.5) + '" text-anchor="middle" font-size="8.0" fill="#162521" font-family="IBM Plex Mono, monospace">' + scaleMidLabel + '</text>' +
      '<text x="' + (startX + scalePx).toFixed(1) + '" y="' + (barY + 15.5) + '" text-anchor="middle" font-size="8.0" fill="#162521" font-family="IBM Plex Mono, monospace">' + scaleMaxLabel + '</text>' +
      '</g>';

    const north =
      '<g pointer-events="none" transform="translate(' + northX + ',' + northY + ')">' +
      '<rect x="-15" y="-19" width="30" height="38" rx="6" fill="#fcfaf5" fill-opacity="0.90" stroke="#1f4539" stroke-opacity="0.28" stroke-width="0.9"/>' +
      '<polygon points="0,-13 4.8,3 0,0.4 -4.8,3" fill="#1f4539"/>' +
      '<polygon points="0,-13 4.8,3 0,0.4" fill="#d97706"/>' +
      '<text x="0" y="14.5" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521" font-family="Atkinson Hyperlegible, sans-serif">N</text>' +
      '</g>';

    return scaleBar + north;
  }

  function renderCountryContextLabel(text, x, y, size) {
    return (
      '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" ' +
      'font-size="' + (size || 9.0) + '" font-weight="600" letter-spacing="1.4" fill="#7c7b72" ' +
      'font-family="Atkinson Hyperlegible, sans-serif" pointer-events="none">' + text + '</text>'
    );
  }

  // --------------------------------------------------------------------------
  // 1. CANADA: Gemiddelde jaartemperatuur vs. Bevolkingsdichtheid
  // --------------------------------------------------------------------------
  const CA_GREAT_LAKES = [
    // Superior
    [[-92.1, 46.8], [-90.8, 47.7], [-88.3, 48.7], [-86.0, 48.5], [-84.8, 47.0], [-85.2, 46.5], [-88.0, 46.5], [-90.9, 46.7]],
    // Huron + Georgian Bay
    [[-84.4, 46.0], [-83.2, 46.1], [-81.6, 46.1], [-80.0, 45.4], [-80.2, 44.5], [-81.5, 44.7], [-81.9, 43.0], [-82.5, 43.3], [-83.6, 44.2], [-83.9, 45.5]],
    // Erie
    [[-83.4, 41.7], [-81.8, 42.3], [-79.2, 42.8], [-78.9, 42.4], [-80.8, 41.8], [-82.8, 41.5]],
    // Ontario
    [[-79.8, 43.3], [-78.8, 43.9], [-76.5, 44.1], [-76.2, 43.6], [-78.2, 43.2]],
    // Great Bear Lake
    [[-125.0, 65.8], [-122.4, 66.8], [-118.4, 66.3], [-118.0, 65.5], [-121.0, 64.9], [-124.2, 65.1]],
    // Great Slave Lake
    [[-117.2, 61.1], [-115.6, 62.5], [-112.4, 62.8], [-109.2, 62.6], [-111.5, 61.7], [-115.8, 60.8]],
    // Lake Winnipeg
    [[-99.1, 53.7], [-97.8, 53.6], [-96.5, 51.6], [-96.8, 50.4], [-97.4, 51.2], [-98.6, 52.8]]
  ];

  const CA_RIVERS = [
    // Mackenzie River
    [[-116.5, 61.3], [-121.4, 61.9], [-123.7, 63.3], [-126.2, 65.0], [-128.9, 66.4], [-131.2, 67.5], [-134.5, 68.8]],
    // St. Lawrence River
    [[-76.4, 44.2], [-73.6, 45.5], [-71.2, 46.8], [-68.8, 48.2], [-66.5, 49.6], [-64.2, 50.0]]
  ];

  function getCanadaProjection() {
    if (hasD3()) {
      return window.d3.geoConicConformal()
        .parallels([49, 77])
        .rotate([95, 0])
        .center([0, 60.2])
        .scale(485)
        .translate([376, 268]);
    }
    return null;
  }

  function caProject(lon, lat) {
    const p = getCanadaProjection();
    if (p) {
      const xy = p([lon, lat]);
      if (xy) return xy;
    }
    const cosMid = Math.cos((60 * Math.PI) / 180);
    return [376 + (lon + 95) * 9.0 * cosMid, 268 - (lat - 60.2) * 8.6];
  }

  function buildCanadaLayer(kind) {
    const W = 760;
    const H = 475;
    const proj = getCanadaProjection();
    const pathGen = proj && hasD3() ? window.d3.geoPath(proj) : null;
    const cid = 'clipCanada_' + kind;
    const blurId = 'caBlur_' + kind;
    const oceanId = 'caOcean_' + kind;

    let neighborsSvg = '';
    let caClipPath = '';
    let caBorderPath = '';
    let caFillFallback = '';

    if (geoCache.worldCountries && pathGen) {
      geoCache.worldCountries.forEach(function (f) {
        const idStr = String(f.id || '').padStart(3, '0');
        const d = pathGen(f);
        if (!d) return;
        if (idStr === '124') {
          caClipPath = '<path d="' + d + '"/>';
          caBorderPath = '<path d="' + d + '" fill="none" stroke="#2c3f39" stroke-width="1.3" stroke-linejoin="round"/>';
        } else if (idStr === '840' || idStr === '304' || idStr === '484') {
          neighborsSvg += '<path d="' + d + '" fill="#e8e4da" stroke="#b3b0a6" stroke-width="0.75" stroke-linejoin="round"/>';
        }
      });
    } else {
      const wp = getWorldPaths();
      (wp['noord-amerika'] || []).forEach(function (rawD) {
        const d = reprojectEquirectPath(rawD, caProject);
        if (!d) return;
        caClipPath += '<path d="' + d + '"/>';
        caFillFallback += '<path d="' + d + '" fill="#eef1e4" stroke="#5b6f68" stroke-width="0.9"/>';
      });
    }

    // Graticule (curved conic parallels & meridians)
    let gratSvg = '';
    if (pathGen) {
      const grat = window.d3.geoGraticule().step([15, 10]).extent([[-160, 35], [-30, 84]]);
      gratSvg = '<path d="' + pathGen(grat()) + '" fill="none" stroke="rgba(31,69,57,0.13)" stroke-width="0.65" stroke-dasharray="2.5 2.5"/>';
    } else {
      [50, 60, 70].forEach(function (lat) {
        const pts = [];
        for (let lon = -145; lon <= -50; lon += 5) pts.push([lon, lat]);
        gratSvg += '<path d="' + smoothLine(pts, caProject) + '" fill="none" stroke="rgba(31,69,57,0.13)" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>';
      });
    }

    // Curved 60° NB & 49° NB reference lines
    const lat60Coords = [];
    for (let lon = -145; lon <= -55; lon += 4) lat60Coords.push([lon, 60]);
    const lat49Coords = [];
    for (let lon = -132; lon <= -64; lon += 4) lat49Coords.push([lon, 49]);

    let themeContent = '';
    let isolinesSvg = '';
    if (kind === 'temp') {
      // Curved realistic annual mean temperature isotherms for Canada
      const zMinus5 = [[-144, 62.5], [-130, 63.0], [-115, 60.2], [-101, 57.6], [-89, 55.2], [-77, 54.0], [-64, 55.4], [-52, 57.2], [-50, 82], [-145, 82]];
      const zMinus10 = [[-144, 68.2], [-125, 68.0], [-108, 65.5], [-92, 62.8], [-76, 61.5], [-60, 63.0], [-50, 66.0], [-50, 84], [-145, 84]];
      const zZero = [[-142, 56.5], [-130, 56.8], [-118, 53.8], [-104, 51.8], [-91, 50.0], [-79, 49.0], [-68, 49.6], [-54, 51.2], [-50, 64], [-144, 64]];
      const zPlus5 = [[-136, 52.8], [-124, 51.6], [-115, 50.4], [-103, 49.5], [-88, 47.4], [-78, 45.6], [-69, 46.6], [-59, 46.8], [-54, 42], [-138, 42]];

      themeContent =
        '<rect width="' + W + '" height="' + H + '" fill="#f0c878"/>' +
        '<g filter="url(#' + blurId + ')">' +
        '<path d="' + smoothRing(zZero, caProject) + '" fill="#d8e7b8"/>' +
        '<path d="' + smoothRing(zMinus5, caProject) + '" fill="#a8cce2"/>' +
        '<path d="' + smoothRing(zMinus10, caProject) + '" fill="#77a6cc"/>' +
        '<path d="' + smoothRing(zPlus5, caProject) + '" fill="#f0c878"/>' +
        '</g>';

      const iso0 = [[-135, 56.8], [-118, 53.9], [-104, 51.8], [-90, 50.1], [-78, 49.2], [-66, 49.8], [-55, 51.4]];
      const isoM5 = [[-140, 62.6], [-124, 62.2], [-110, 59.5], [-96, 56.7], [-82, 54.4], [-68, 54.7], [-56, 56.5]];
      const isoP5 = [[-129, 51.4], [-120, 50.6], [-106, 49.4], [-86, 46.4], [-76, 45.2], [-66, 45.8], [-60, 45.3]];
      isolinesSvg =
        '<path d="' + smoothLine(isoM5, caProject) + '" fill="none" stroke="rgba(26,64,96,0.42)" stroke-width="0.9"/>' +
        '<path d="' + smoothLine(iso0, caProject) + '" fill="none" stroke="rgba(31,69,57,0.45)" stroke-width="0.95"/>' +
        '<path d="' + smoothLine(isoP5, caProject) + '" fill="none" stroke="rgba(148,92,20,0.42)" stroke-width="0.9"/>';
    } else {
      // Feathered realistic settlement corridors hug southern border, St. Lawrence & Prairies
      const popBands = [
        // BC coast / Lower Mainland & Okanagan
        { pts: [[-125.6, 49.8], [-122.4, 50.0], [-119.2, 49.6], [-122.0, 48.2], [-125.2, 48.6]], fill: '#f5d282' },
        { pts: [[-123.9, 49.5], [-122.2, 49.5], [-122.2, 48.9], [-123.8, 48.9]], fill: '#cf6336' },
        { pts: [[-123.4, 49.4], [-122.7, 49.4], [-122.7, 49.0], [-123.4, 49.0]], fill: '#8f2d24' },
        // Prairies (Edmonton–Calgary–Saskatoon–Winnipeg)
        { pts: [[-116.2, 54.4], [-112.0, 54.2], [-105.0, 52.8], [-95.5, 51.4], [-96.5, 49.1], [-108.0, 49.1], [-114.8, 49.4]], fill: '#f5d282' },
        { pts: [[-114.5, 53.9], [-112.9, 53.8], [-113.2, 50.6], [-114.8, 50.7]], fill: '#ea9e4e' },
        { pts: [[-114.6, 51.4], [-113.5, 51.4], [-113.5, 50.7], [-114.6, 50.7]], fill: '#cf6336' },
        { pts: [[-98.0, 50.4], [-96.4, 50.4], [-96.5, 49.5], [-98.0, 49.5]], fill: '#cf6336' },
        // Quebec City–Montreal–Ottawa–Toronto–Windsor corridor
        { pts: [[-83.4, 42.1], [-80.6, 44.6], [-74.8, 46.2], [-69.6, 48.0], [-69.2, 46.5], [-74.2, 44.7], [-79.2, 42.4]], fill: '#f5d282' },
        { pts: [[-82.8, 42.6], [-80.2, 44.1], [-75.0, 45.9], [-70.7, 47.1], [-71.4, 46.2], [-75.8, 44.8], [-79.7, 42.9]], fill: '#ea9e4e' },
        { pts: [[-80.2, 44.0], [-78.4, 44.0], [-78.6, 43.0], [-80.2, 43.1]], fill: '#8f2d24' },
        { pts: [[-76.2, 45.7], [-75.2, 45.7], [-75.3, 45.1], [-76.2, 45.1]], fill: '#cf6336' },
        { pts: [[-74.3, 45.9], [-73.0, 45.9], [-73.1, 45.1], [-74.3, 45.1]], fill: '#8f2d24' },
        // Maritimes (NB / Nova Scotia / PEI)
        { pts: [[-67.4, 46.4], [-63.2, 46.6], [-62.4, 44.8], [-64.8, 44.2], [-67.2, 45.0]], fill: '#f5d282' },
        { pts: [[-64.2, 45.0], [-63.1, 45.0], [-63.1, 44.3], [-64.2, 44.3]], fill: '#cf6336' }
      ];
      themeContent =
        '<rect width="' + W + '" height="' + H + '" fill="#f4f1d0"/>' +
        '<g filter="url(#' + blurId + ')">' +
        popBands.map(function (b) { return '<path d="' + smoothRing(b.pts, caProject) + '" fill="' + b.fill + '"/>'; }).join('') +
        '</g>';
    }

    const lakesSvg = CA_GREAT_LAKES.map(function (r) {
      return '<path d="' + smoothRing(r, caProject) + '" fill="#a8cfe4" stroke="#4f8fb8" stroke-width="0.65"/>';
    }).join('');
    const riversSvg = CA_RIVERS.map(function (r) {
      return '<path d="' + smoothLine(r, caProject) + '" fill="none" stroke="#4f8fb8" stroke-width="1.2" stroke-linecap="round" opacity="0.88"/>';
    }).join('');

    const caCities = [
      { name: 'Vancouver', lon: -123.1, lat: 49.3, dx: -6, dy: -5, anchor: 'end' },
      { name: 'Edmonton', lon: -113.5, lat: 53.5, dx: 5, dy: -6, anchor: 'start' },
      { name: 'Calgary', lon: -114.1, lat: 51.0, dx: 6, dy: 4, anchor: 'start' },
      { name: 'Winnipeg', lon: -97.1, lat: 49.9, dx: 0, dy: 12, anchor: 'middle' },
      { name: 'Toronto', lon: -79.4, lat: 43.7, dx: -6, dy: 11, anchor: 'end' },
      { name: 'Ottawa', lon: -75.7, lat: 45.4, dx: -5, dy: -7, anchor: 'end' },
      { name: 'Montreal', lon: -73.6, lat: 45.5, dx: 7, dy: 4, anchor: 'start' },
      { name: 'Halifax', lon: -63.6, lat: 44.6, dx: 6, dy: 4, anchor: 'start' }
    ].map(function (c) {
      const p = caProject(c.lon, c.lat);
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.1" fill="#162521" stroke="#ffffff" stroke-width="1.1"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="9.6">' + c.name + '</text>'
      );
    }).join('');

    const p60Lbl = caProject(-126, 60);
    const pUs = caProject(-99, 44.2);
    const pAk = caProject(-147, 64.5);
    const pGl = caProject(-46, 70.5);
    const pPac = caProject(-137, 49.5);
    const pHud = caProject(-85, 59.5);
    const pAtl = caProject(-50, 49.0);
    const pArc = caProject(-138, 72.5);
    const caScalePx = Math.min(130, measureScalePx(caProject, -105, 55, -89.4, 55, 1000));

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + oceanId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b8d9ec"/><stop offset="100%" stop-color="#cee6f3"/></linearGradient>' +
      '<clipPath id="' + cid + '">' + caClipPath + '</clipPath>' +
      '<filter id="' + blurId + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + oceanId + ')"/>' +
      gratSvg +
      neighborsSvg +
      caFillFallback +
      '<g clip-path="url(#' + cid + ')">' + themeContent + isolinesSvg + '</g>' +
      lakesSvg + riversSvg +
      caBorderPath +
      '<path d="' + smoothLine(lat60Coords, caProject) + '" fill="none" stroke="#1f4539" stroke-width="1.25" stroke-dasharray="6 4"/>' +
      '<path d="' + smoothLine(lat49Coords, caProject) + '" fill="none" stroke="#485c56" stroke-width="0.9" stroke-dasharray="3 3" opacity="0.65"/>' +
      '<text x="' + p60Lbl[0].toFixed(1) + '" y="' + (p60Lbl[1] - 5).toFixed(1) + '" font-size="8.8" font-weight="700" fill="#1f4539" stroke="rgba(252,250,245,0.88)" stroke-width="2.6" paint-order="stroke" font-family="IBM Plex Mono, monospace">60° NB</text>' +
      renderCountryContextLabel('VERENIGDE STATEN', pUs[0], pUs[1], 9.4) +
      renderCountryContextLabel('ALASKA (VS)', pAk[0], pAk[1], 7.8) +
      renderCountryContextLabel('GROENLAND', pGl[0], pGl[1], 8.2) +
      '<text class="map-sea-label" x="' + pPac[0].toFixed(1) + '" y="' + pPac[1].toFixed(1) + '" text-anchor="middle" font-size="9.4">Grote Oceaan</text>' +
      '<text class="map-sea-label" x="' + pHud[0].toFixed(1) + '" y="' + pHud[1].toFixed(1) + '" text-anchor="middle" font-size="8.6">Hudsonbaai</text>' +
      '<text class="map-sea-label" x="' + pAtl[0].toFixed(1) + '" y="' + pAtl[1].toFixed(1) + '" text-anchor="middle" font-size="8.8">Atlantische<tspan x="' + pAtl[0].toFixed(1) + '" dy="10">Oceaan</tspan></text>' +
      '<text class="map-sea-label" x="' + pArc[0].toFixed(1) + '" y="' + pArc[1].toFixed(1) + '" text-anchor="middle" font-size="8.2">Noordelijke IJszee</text>' +
      caCities +
      renderCompareCartoChrome(W, H, caScalePx, '1.000 km', '500', 18, H - 50, W - 32, H - 36) +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // 2. AUSTRALIË: Jaarlijkse neerslag vs. Bevolkingsdichtheid
  // --------------------------------------------------------------------------
  const AU_MURRAY_DARLING = [
    [[148.5, -36.5], [146.9, -36.1], [144.8, -36.0], [142.1, -34.2], [139.6, -34.0], [139.0, -35.5]],
    [[150.2, -29.0], [146.5, -29.9], [144.2, -31.0], [142.6, -32.6], [141.9, -34.1]]
  ];
  const AU_LAKE_EYRE = [
    [136.9, -28.0], [137.7, -28.2], [137.9, -29.2], [137.2, -29.5], [136.8, -28.9]
  ];

  function getAustraliaProjection() {
    if (hasD3()) {
      return window.d3.geoConicConformal()
        .parallels([-18, -36])
        .rotate([-134, 0])
        .center([0, -27.5])
        .scale(760)
        .translate([382, 248]);
    }
    return null;
  }

  function auProject(lon, lat) {
    const p = getAustraliaProjection();
    if (p) {
      const xy = p([lon, lat]);
      if (xy) return xy;
    }
    const cosMid = Math.cos((-27.5 * Math.PI) / 180);
    return [382 + (lon - 134) * 12.6 * cosMid, 248 - (lat + 27.5) * 13.0];
  }

  function buildAustraliaLayer(kind) {
    const W = 760;
    const H = 475;
    const proj = getAustraliaProjection();
    const pathGen = proj && hasD3() ? window.d3.geoPath(proj) : null;
    const cid = 'clipAus_' + kind;
    const blurId = 'auBlur_' + kind;
    const oceanId = 'auOcean_' + kind;

    let neighborsSvg = '';
    let auClipPath = '';
    let auBorderPath = '';
    let auFillFallback = '';

    if (geoCache.worldCountries && Array.isArray(geoCache.worldCountries)) {
      geoCache.worldCountries.forEach(function (f) {
        const idStr = String(f.id || '').padStart(3, '0');
        if (idStr !== '036' && idStr !== '598' && idStr !== '360' && idStr !== '626' && idStr !== '554') return;
        const d = nlGeoFeatureToPath(f, auProject);
        if (!d) return;
        if (idStr === '036') {
          auClipPath += '<path d="' + d + '" clip-rule="evenodd"/>';
          auBorderPath += '<path d="' + d + '" fill="none" fill-rule="evenodd" stroke="#2c3f39" stroke-width="1.35" stroke-linejoin="round"/>';
        } else {
          neighborsSvg += '<path d="' + d + '" fill="#e8e4da" fill-rule="evenodd" stroke="#b3b0a6" stroke-width="0.75" stroke-linejoin="round"/>';
        }
      });
    }
    if (!auClipPath) {
      const wp = getWorldPaths();
      (wp.oceanie || []).forEach(function (rawD) {
        const d = reprojectEquirectPath(rawD, auProject);
        if (!d) return;
        auClipPath += '<path d="' + d + '" clip-rule="evenodd"/>';
        auFillFallback += '<path d="' + d + '" fill="#eef1e4" fill-rule="evenodd" stroke="#5b6f68" stroke-width="0.9"/>';
      });
    }

    // Graticule
    let gratSvg = '';
    if (pathGen) {
      const grat = window.d3.geoGraticule().step([10, 10]).extent([[100, -50], [170, -5]]);
      gratSvg = '<path d="' + pathGen(grat()) + '" fill="none" stroke="rgba(31,69,57,0.13)" stroke-width="0.65" stroke-dasharray="2.5 2.5"/>';
    } else {
      [-15, -25, -35].forEach(function (lat) {
        const pts = [];
        for (let lon = 108; lon <= 160; lon += 4) pts.push([lon, lat]);
        gratSvg += '<path d="' + smoothLine(pts, auProject) + '" fill="none" stroke="rgba(31,69,57,0.13)" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>';
      });
    }

    // Steenbokskeerkring (23,5° ZB)
    const tropicPts = [];
    for (let lon = 104; lon <= 166; lon += 4) tropicPts.push([lon, -23.5]);

    let themeContent = '';
    let isolinesSvg = '';
    if (kind === 'rain') {
      // Realistic concentric Australian annual precipitation zones (mm/yr)
      const arid250 = [[113.2, -23.0], [119.5, -21.5], [128.0, -21.8], [137.0, -23.8], [142.2, -26.2], [141.6, -30.5], [138.2, -31.8], [131.5, -31.6], [123.5, -30.8], [116.8, -28.0], [113.2, -25.4]];
      const semi500N = [[121.0, -17.0], [132.5, -16.8], [141.8, -17.8], [146.2, -20.5], [148.6, -24.8], [147.6, -31.0], [144.2, -34.2], [139.6, -34.4], [135.8, -34.2], [125.0, -33.2], [116.2, -31.4], [114.6, -27.5], [118.0, -19.8]];
      const humidN = [[123.5, -17.2], [130.5, -16.2], [136.8, -15.6], [142.6, -15.2], [146.6, -16.2], [145.6, -10.0], [127.0, -10.0]];
      const humidE = [[144.8, -15.2], [149.4, -20.8], [151.6, -25.5], [151.2, -31.2], [149.4, -34.8], [147.0, -37.2], [142.2, -38.8], [156.0, -40.0], [156.0, -13.0]];
      const humidSW = [[113.8, -31.4], [117.4, -33.6], [120.2, -34.8], [113.8, -36.2]];
      const wetTop = [[129.0, -13.6], [133.2, -13.6], [136.6, -12.6], [136.2, -10.4], [129.0, -10.4]];
      const wetFNQ = [[144.8, -18.2], [146.8, -18.5], [146.2, -10.2], [143.6, -10.2]];
      const wetEC = [[151.6, -24.8], [152.2, -28.6], [150.6, -33.4], [148.9, -37.6], [155.5, -38.5], [155.5, -23.5]];
      const wetTas = [[143.8, -40.4], [146.6, -40.6], [146.6, -44.2], [143.8, -44.2]];

      themeContent =
        '<rect width="' + W + '" height="' + H + '" fill="#edd89a"/>' +
        '<g filter="url(#' + blurId + ')">' +
        '<path d="' + smoothRing(arid250, auProject) + '" fill="#dfb368"/>' +
        '<path d="' + smoothRing(semi500N, auProject) + '" fill="#9bc79d"/>' +
        '<path d="' + smoothRing(humidN, auProject) + '" fill="#9bc79d"/>' +
        '<path d="' + smoothRing(humidE, auProject) + '" fill="#9bc79d"/>' +
        '<path d="' + smoothRing(humidSW, auProject) + '" fill="#9bc79d"/>' +
        '<path d="' + smoothRing(wetTop, auProject) + '" fill="#5e9c8d"/>' +
        '<path d="' + smoothRing(wetFNQ, auProject) + '" fill="#5e9c8d"/>' +
        '<path d="' + smoothRing(wetEC, auProject) + '" fill="#5e9c8d"/>' +
        '<path d="' + smoothRing(wetTas, auProject) + '" fill="#5e9c8d"/>' +
        '</g>';

      isolinesSvg =
        '<path d="' + smoothRing(arid250, auProject) + '" fill="none" stroke="rgba(138,78,20,0.34)" stroke-width="0.85"/>' +
        '<path d="' + smoothLine([[123.5, -17.2], [130.5, -16.2], [136.8, -15.6], [142.6, -15.2], [146.4, -18.0], [149.2, -23.0], [148.6, -30.5], [145.6, -36.5]], auProject) + '" fill="none" stroke="rgba(31,69,57,0.36)" stroke-width="0.85"/>';
    } else {
      const popBands = [
        // Southeast boomerang (Brisbane -> Sydney -> Canberra -> Melbourne -> Adelaide)
        { pts: [[154.0, -25.2], [151.4, -25.6], [149.0, -32.2], [144.6, -36.2], [137.8, -34.2], [137.5, -36.4], [144.2, -39.0], [151.0, -38.4], [154.2, -31.8]], fill: '#f5d282' },
        { pts: [[153.6, -26.4], [152.1, -26.8], [151.8, -28.9], [153.6, -28.6]], fill: '#ea9e4e' },
        { pts: [[153.3, -27.0], [152.6, -27.1], [152.6, -28.0], [153.3, -28.0]], fill: '#8f2d24' },
        { pts: [[151.9, -32.6], [150.4, -33.2], [150.5, -35.2], [151.7, -34.9]], fill: '#ea9e4e' },
        { pts: [[151.5, -33.4], [150.8, -33.5], [150.8, -34.2], [151.5, -34.2]], fill: '#8f2d24' },
        { pts: [[149.5, -35.0], [148.7, -35.0], [148.7, -35.6], [149.5, -35.6]], fill: '#ea9e4e' },
        { pts: [[146.2, -37.2], [143.8, -37.2], [143.8, -38.6], [146.2, -38.6]], fill: '#ea9e4e' },
        { pts: [[145.4, -37.5], [144.5, -37.5], [144.5, -38.2], [145.4, -38.2]], fill: '#8f2d24' },
        { pts: [[139.2, -34.4], [138.0, -34.4], [138.0, -35.5], [139.2, -35.5]], fill: '#ea9e4e' },
        { pts: [[138.8, -34.7], [138.4, -34.7], [138.4, -35.2], [138.8, -35.2]], fill: '#8f2d24' },
        // Southwest WA (Perth + Wheatbelt)
        { pts: [[114.6, -30.5], [118.4, -31.8], [118.2, -35.2], [114.6, -34.8]], fill: '#f5d282' },
        { pts: [[116.4, -31.4], [115.3, -31.4], [115.3, -32.6], [116.4, -32.6]], fill: '#8f2d24' },
        // Tropical coastal pockets (Cairns, Darwin, Hobart)
        { pts: [[146.3, -16.4], [145.2, -16.4], [145.2, -17.5], [146.3, -17.5]], fill: '#ea9e4e' },
        { pts: [[131.3, -12.1], [130.5, -12.1], [130.5, -12.8], [131.3, -12.8]], fill: '#ea9e4e' },
        { pts: [[148.4, -40.8], [146.4, -40.8], [146.6, -43.5], [148.2, -43.2]], fill: '#f5d282' },
        { pts: [[147.6, -42.5], [147.0, -42.5], [147.0, -43.1], [147.6, -43.1]], fill: '#ea9e4e' }
      ];
      themeContent =
        '<rect width="' + W + '" height="' + H + '" fill="#f4f1d0"/>' +
        '<g filter="url(#' + blurId + ')">' +
        popBands.map(function (b) { return '<path d="' + smoothRing(b.pts, auProject) + '" fill="' + b.fill + '"/>'; }).join('') +
        '</g>';
    }

    const riversSvg = AU_MURRAY_DARLING.map(function (r) {
      return '<path d="' + smoothLine(r, auProject) + '" fill="none" stroke="#4f8fb8" stroke-width="1.25" stroke-linecap="round" opacity="0.88"/>';
    }).join('') +
    '<path d="' + smoothRing(AU_LAKE_EYRE, auProject) + '" fill="#a8cfe4" stroke="#4f8fb8" stroke-width="0.65"/>';

    const auCities = [
      { name: 'Perth', lon: 115.86, lat: -31.95, dx: 6, dy: 3, anchor: 'start' },
      { name: 'Darwin', lon: 130.84, lat: -12.46, dx: 6, dy: 3, anchor: 'start' },
      { name: 'Cairns', lon: 145.77, lat: -16.92, dx: 6, dy: 3, anchor: 'start' },
      { name: 'Alice Springs', lon: 133.88, lat: -23.70, dx: 0, dy: 12, anchor: 'middle' },
      { name: 'Brisbane', lon: 153.03, lat: -27.47, dx: 6, dy: 2, anchor: 'start' },
      { name: 'Sydney', lon: 151.21, lat: -33.87, dx: 6, dy: 2, anchor: 'start' },
      { name: 'Canberra', lon: 149.13, lat: -35.28, dx: -6, dy: -5, anchor: 'end' },
      { name: 'Adelaide', lon: 138.60, lat: -34.93, dx: -6, dy: 10, anchor: 'end' },
      { name: 'Melbourne', lon: 144.96, lat: -37.81, dx: -6, dy: 11, anchor: 'end' },
      { name: 'Hobart', lon: 147.33, lat: -42.88, dx: 6, dy: 3, anchor: 'start' }
    ].map(function (c) {
      const p = auProject(c.lon, c.lat);
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.0" fill="#162521" stroke="#ffffff" stroke-width="1.1"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="9.3">' + c.name + '</text>'
      );
    }).join('');

    const pTropicLbl = auProject(110.2, -23.5);
    const pInd = auProject(108.5, -28.5);
    const pCoral = auProject(155.5, -18.5);
    const pTas = auProject(156.5, -36.5);
    const pGab = auProject(129.0, -35.8);
    const auScalePx = Math.min(138, measureScalePx(auProject, 128, -28, 138.2, -28, 1000));

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
      '<linearGradient id="' + oceanId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#b8d9ec"/><stop offset="100%" stop-color="#cee6f3"/></linearGradient>' +
      '<clipPath id="' + cid + '">' + auClipPath + '</clipPath>' +
      '<filter id="' + blurId + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6"/></filter>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="url(#' + oceanId + ')"/>' +
      gratSvg +
      neighborsSvg +
      auFillFallback +
      '<g clip-path="url(#' + cid + ')">' + themeContent + isolinesSvg + '</g>' +
      riversSvg +
      auBorderPath +
      '<path d="' + smoothLine(tropicPts, auProject) + '" fill="none" stroke="#b45309" stroke-width="1.2" stroke-dasharray="6 4"/>' +
      '<text x="' + pTropicLbl[0].toFixed(1) + '" y="' + (pTropicLbl[1] - 5).toFixed(1) + '" font-size="8.0" font-weight="700" fill="#8a3b08" stroke="rgba(252,250,245,0.88)" stroke-width="2.5" paint-order="stroke" font-family="IBM Plex Mono, monospace">23,5° ZB Steenbokskeerkring</text>' +
      '<text class="map-sea-label" x="' + pInd[0].toFixed(1) + '" y="' + pInd[1].toFixed(1) + '" text-anchor="middle" font-size="9.0">Indische<tspan x="' + pInd[0].toFixed(1) + '" dy="10">Oceaan</tspan></text>' +
      '<text class="map-sea-label" x="' + pCoral[0].toFixed(1) + '" y="' + pCoral[1].toFixed(1) + '" text-anchor="middle" font-size="9.0">Koraalzee</text>' +
      '<text class="map-sea-label" x="' + pTas[0].toFixed(1) + '" y="' + pTas[1].toFixed(1) + '" text-anchor="middle" font-size="9.0">Tasmanzee</text>' +
      '<text class="map-sea-label" x="' + pGab[0].toFixed(1) + '" y="' + pGab[1].toFixed(1) + '" text-anchor="middle" font-size="8.1">Grote Australische Bocht</text>' +
      auCities +
      renderCompareCartoChrome(W, H, auScalePx, '1.000 km', '500', 18, H - 50, W - 32, H - 36) +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // OOSTENRIJK: Hoogteligging (reliëf) vs. Bevolkingsdichtheid (Tab 2)
  // Analytische Mercator-projectie (immuun voor GeoJSON winding-order)
  // --------------------------------------------------------------------------
  const AT_BOUNDS = { lonMin: 8.85, lonMax: 17.65, latMin: 45.85, latMax: 49.55 };
  const AT_NEIGHBOR_IDS = ['276', '203', '703', '348', '705', '380', '756']; // DE, CZ, SK, HU, SI, IT, CH

  const AT_FALLBACK_WGS = [
    [9.53, 47.27], [9.62, 47.55], [10.17, 47.28], [10.45, 47.53], [11.20, 47.43],
    [12.16, 47.69], [12.99, 47.60], [12.78, 48.10], [13.50, 48.56], [13.84, 48.77],
    [14.90, 48.59], [15.05, 49.02], [16.05, 48.76], [16.95, 48.62], [17.16, 48.01],
    [16.54, 47.70], [16.48, 47.37], [16.12, 46.87], [15.90, 46.66], [15.02, 46.64],
    [14.48, 46.42], [13.71, 46.52], [12.80, 46.64], [12.14, 46.97], [11.45, 46.99],
    [10.47, 46.85], [9.95, 47.06], [9.53, 47.27]
  ];

  const AT_CITIES = [
    { name: 'Wenen', lon: 16.3738, lat: 48.2082, dx: -7, dy: -6, anchor: 'end' },
    { name: 'Graz', lon: 15.4395, lat: 47.0707, dx: 6, dy: 4, anchor: 'start' },
    { name: 'Linz', lon: 14.2858, lat: 48.3069, dx: 0, dy: -8, anchor: 'middle' },
    { name: 'Salzburg', lon: 13.0550, lat: 47.8095, dx: -6, dy: -6, anchor: 'end' },
    { name: 'Innsbruck', lon: 11.4041, lat: 47.2692, dx: 0, dy: -8, anchor: 'middle' },
    { name: 'Klagenfurt', lon: 14.3050, lat: 46.6247, dx: 6, dy: 4, anchor: 'start' },
    { name: 'Bregenz', lon: 9.7471, lat: 47.5031, dx: 6, dy: 3, anchor: 'start' }
  ];

  const AT_DONAU = [
    [13.46, 48.57], [13.86, 48.46], [14.29, 48.31], [14.78, 48.22],
    [15.60, 48.40], [16.37, 48.21], [16.95, 48.14]
  ];
  const AT_INN = [
    [10.50, 47.14], [11.05, 47.29], [11.40, 47.27], [11.88, 47.41], [12.17, 47.58]
  ];

  function makeAtProjector() {
    const W = 760;
    const H = 475;
    const lonMinR = (AT_BOUNDS.lonMin * Math.PI) / 180;
    const lonMaxR = (AT_BOUNDS.lonMax * Math.PI) / 180;
    const yMin = mercY(AT_BOUNDS.latMin);
    const yMax = mercY(AT_BOUNDS.latMax);
    const scale = Math.min(W / (lonMaxR - lonMinR), H / (yMax - yMin));
    const midLonR = (lonMinR + lonMaxR) / 2;
    const midMercY = (yMin + yMax) / 2;
    return function (lon, lat) {
      return [
        W / 2 + ((lon * Math.PI) / 180 - midLonR) * scale,
        H / 2 - (mercY(lat) - midMercY) * scale
      ];
    };
  }

  function atSmoothPath(coords, projFn) {
    if (!coords || coords.length < 2) return '';
    const pts = coords.map(function (c) { return projFn(c[0], c[1]); });
    let d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) / 2;
      const my = (pts[i][1] + pts[i + 1][1]) / 2;
      d += ' Q' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1) + ' ' + mx.toFixed(1) + ',' + my.toFixed(1);
    }
    const last = pts[pts.length - 1];
    return d + ' L' + last[0].toFixed(1) + ',' + last[1].toFixed(1);
  }

  function atPoly(coords, projFn) {
    return coords.map(function (c, i) {
      const p = projFn(c[0], c[1]);
      return (i === 0 ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1);
    }).join('') + 'Z';
  }

  function buildAustriaCompareLayer(kind) {
    const W = 760;
    const H = 475;
    const atProj = makeAtProjector();
    const cid = 'clipAt_' + kind;
    const blurId = 'atBlur_' + kind;

    let neighborsSvg = '';
    let austriaClipPath = '';
    let austriaBorderPath = '';

    if (geoCache.worldCountries && Array.isArray(geoCache.worldCountries)) {
      geoCache.worldCountries.forEach(function (f) {
        const idStr = String(f.id || '').padStart(3, '0');
        if (idStr === '040') {
          const d = nlGeoFeatureToPath(f, atProj);
          austriaClipPath = '<path d="' + d + '" clip-rule="evenodd"/>';
          austriaBorderPath = '<path d="' + d + '" fill="none" fill-rule="evenodd" stroke="#2c3f39" stroke-width="1.6" stroke-linejoin="round"/>';
        } else if (AT_NEIGHBOR_IDS.indexOf(idStr) !== -1) {
          const d = nlGeoFeatureToPath(f, atProj);
          neighborsSvg += '<path d="' + d + '" fill="#e6e3d9" fill-rule="evenodd" stroke="#b8b7ad" stroke-width="0.9" stroke-linejoin="round"/>';
        }
      });
    }

    if (!austriaClipPath) {
      const d = atPoly(AT_FALLBACK_WGS, atProj);
      austriaClipPath = '<path d="' + d + '"/>';
      austriaBorderPath = '<path d="' + d + '" fill="none" stroke="#2c3f39" stroke-width="1.6" stroke-linejoin="round"/>';
    }

    let content = '';
    if (kind === 'relief') {
      const h400_800 = [
        [[12.5, 48.62], [15.5, 48.88], [15.9, 48.05], [15.3, 47.42], [14.95, 46.82], [15.5, 46.60], [13.5, 46.52], [12.1, 46.96], [10.6, 46.88], [9.52, 47.06], [9.62, 47.54], [12.4, 47.82]]
      ];
      const h800_1500 = [
        [[9.75, 47.34], [10.5, 47.50], [12.4, 47.62], [14.2, 47.80], [15.4, 47.76], [15.9, 47.52], [15.1, 47.06], [14.65, 46.60], [13.2, 46.52], [12.0, 46.88], [10.45, 46.82], [9.85, 47.05]]
      ];
      const h1500 = [
        [[10.05, 47.18], [10.95, 47.12], [11.95, 47.22], [13.05, 47.18], [13.85, 47.08], [13.45, 46.82], [12.35, 46.86], [11.25, 46.88], [10.25, 46.94]],
        [[13.45, 47.56], [14.22, 47.60], [14.35, 47.34], [13.58, 47.34]], // Dachstein & Tauern
        [[10.02, 47.36], [10.52, 47.42], [10.60, 47.22], [10.06, 47.20]]  // Arlberg / Lechtal
      ];
      const highPeaks = [
        [[12.22, 47.12], [13.04, 47.14], [13.08, 46.96], [12.28, 46.96]], // Hohe Tauern / Großglockner
        [[10.58, 46.98], [11.18, 47.00], [11.16, 46.86], [10.60, 46.86]]  // Ötztaler Alpen
      ];
      const carvedValleys = [
        [[10.52, 47.16], [11.08, 47.28], [11.40, 47.27], [11.88, 47.41], [12.18, 47.58]], // Inndal
        [[12.78, 47.28], [13.18, 47.38], [13.16, 47.62], [13.06, 47.82]],                 // Salzachdal
        [[13.46, 47.38], [14.12, 47.56], [14.62, 47.58]],                                 // Ennsdal
        [[14.08, 47.12], [14.88, 47.22], [15.32, 47.28], [15.44, 47.06]],                 // Murdal
        [[12.76, 46.82], [13.56, 46.76], [14.32, 46.63], [14.92, 46.64]]                  // Draudal
      ];

      content =
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#7ab856"/>' +
        '<g filter="url(#' + blurId + ')">' +
        h400_800.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="#c2d583"/>'; }).join('') +
        h800_1500.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="#d8a359"/>'; }).join('') +
        h1500.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="#9e512d"/>'; }).join('') +
        highPeaks.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="#f2ece0" opacity="0.52"/>'; }).join('') +
        carvedValleys.map(function (v) { return '<path d="' + smoothLine(v, atProj) + '" fill="none" stroke="#c2d583" stroke-width="8.5" stroke-linecap="round"/>'; }).join('') +
        '</g>' +
        h800_1500.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="none" stroke="rgba(76,44,18,0.22)" stroke-width="0.7"/>'; }).join('') +
        h1500.map(function (z) { return '<path d="' + smoothRing(z, atProj) + '" fill="none" stroke="rgba(60,32,14,0.26)" stroke-width="0.7"/>'; }).join('');
    } else {
      const popBands = [
        // Donaucorridor Linz–St. Pölten–Wenen & Burgenland
        { d: smoothRing([[13.15, 48.52], [16.92, 48.52], [16.92, 47.62], [15.55, 47.92], [13.25, 47.82]], atProj), fill: '#f5d282' },
        { d: smoothRing([[13.85, 48.42], [16.82, 48.38], [16.80, 47.96], [15.05, 48.08], [13.95, 48.18]], atProj), fill: '#ea9e4e' },
        // Graz & Zuidoost-Stiermarken
        { d: smoothRing([[14.95, 47.34], [16.08, 47.24], [16.08, 46.66], [15.02, 46.68]], atProj), fill: '#f5d282' },
        { d: smoothRing([[15.16, 47.22], [15.72, 47.20], [15.72, 46.88], [15.16, 46.90]], atProj), fill: '#cf6336' },
        // Klagenfurter Bekken (Karinthië)
        { d: smoothRing([[13.65, 46.84], [14.78, 46.82], [14.78, 46.50], [13.65, 46.52]], atProj), fill: '#f5d282' },
        // Salzburg & Vorarlberg (Rijndal)
        { d: smoothRing([[12.82, 47.98], [13.34, 47.98], [13.34, 47.66], [12.82, 47.68]], atProj), fill: '#cf6336' },
        { d: smoothRing([[9.50, 47.58], [9.92, 47.56], [9.92, 47.18], [9.50, 47.20]], atProj), fill: '#ea9e4e' },
        // Smalle bevolkte strook in het Inndal (Innsbruck)
        { d: smoothLine([[10.65, 47.18], [11.40, 47.27], [12.16, 47.56]], atProj), stroke: '#ea9e4e', sw: 12 },
        { d: smoothLine([[11.24, 47.26], [11.54, 47.28]], atProj), stroke: '#cf6336', sw: 10 },
        // Stedelijke kerngebieden: Linz & metropoolregio Wenen
        { d: smoothRing([[14.06, 48.42], [14.52, 48.42], [14.52, 48.18], [14.06, 48.18]], atProj), fill: '#cf6336' },
        { d: smoothRing([[16.02, 48.42], [16.72, 48.40], [16.72, 47.94], [16.02, 47.96]], atProj), fill: '#cf6336' },
        { d: smoothRing([[16.18, 48.32], [16.56, 48.31], [16.56, 48.09], [16.18, 48.10]], atProj), fill: '#8f2d24' }
      ];

      content =
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" fill="#f4f1d0"/>' +
        '<g filter="url(#' + blurId + ')">' +
        popBands.map(function (b) {
          return b.stroke
            ? '<path d="' + b.d + '" fill="none" stroke="' + b.stroke + '" stroke-width="' + b.sw + '" stroke-linecap="round"/>'
            : '<path d="' + b.d + '" fill="' + b.fill + '"/>';
        }).join('') +
        '</g>';
    }

    const atExtraRivers = [
      [[12.78, 47.28], [13.18, 47.38], [13.14, 47.62], [13.05, 47.82], [12.92, 48.04]], // Salzach
      [[13.46, 47.38], [14.12, 47.56], [14.58, 47.58], [14.42, 48.04], [14.52, 48.22]], // Enns
      [[14.08, 47.12], [14.88, 47.22], [15.32, 47.28], [15.44, 47.06], [15.58, 46.72]], // Mur
      [[12.42, 46.75], [13.56, 46.76], [14.32, 46.63], [14.98, 46.64]]                  // Drau
    ];
    const atLakes = [
      [[9.44, 47.56], [9.74, 47.52], [9.62, 47.46], [9.38, 47.52]],   // Bodensee
      [[16.68, 47.92], [16.84, 47.90], [16.80, 47.68], [16.64, 47.70]] // Neusiedler See
    ];

    const riversSvg =
      '<path d="' + atSmoothPath(AT_DONAU, atProj) + '" fill="none" stroke="#3c84b5" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>' +
      '<path d="' + atSmoothPath(AT_INN, atProj) + '" fill="none" stroke="#3c84b5" stroke-width="1.4" stroke-linecap="round" opacity="0.88"/>' +
      atExtraRivers.map(function (r) {
        return '<path d="' + smoothLine(r, atProj) + '" fill="none" stroke="#3c84b5" stroke-width="1.15" stroke-linecap="round" opacity="0.82"/>';
      }).join('') +
      atLakes.map(function (lk) {
        return '<path d="' + smoothRing(lk, atProj) + '" fill="#a8cfe4" stroke="#4f8fb8" stroke-width="0.65"/>';
      }).join('');

    // Subtle graticule
    let atGrat = '';
    [47, 48, 49].forEach(function (lat) {
      atGrat += '<path d="' + smoothLine([[8.8, lat], [17.7, lat]], atProj) + '" fill="none" stroke="rgba(31,69,57,0.10)" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>';
    });
    [10, 12, 14, 16].forEach(function (lon) {
      atGrat += '<path d="' + smoothLine([[lon, 45.8], [lon, 49.6]], atProj) + '" fill="none" stroke="rgba(31,69,57,0.10)" stroke-width="0.6" stroke-dasharray="2.5 2.5"/>';
    });

    const mtnCurveId = 'atMtn_' + kind;
    const mtnCurve = kind === 'relief'
      ? '<defs><path id="' + mtnCurveId + '" d="' + atSmoothPath([[10.4, 47.02], [12.3, 47.04], [14.1, 46.96]], atProj) + '"/></defs>' +
        '<text font-family="Atkinson Hyperlegible, sans-serif" font-weight="700" letter-spacing="2.4" font-size="11.5" fill="#fcfaf5" stroke="#4f2f16" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke" pointer-events="none"><textPath href="#' + mtnCurveId + '" startOffset="50%" text-anchor="middle">ALPEN</textPath></text>'
      : '';

    const neighborLabels = [
      ['DUITSLAND', 11.4, 48.35],
      ['TSJECHIË', 14.5, 49.18],
      ['SLOWAKIJE', 17.25, 48.36],
      ['HONGARIJE', 17.15, 47.20],
      ['SLOVENIË', 15.1, 46.22],
      ['ITALIË', 12.1, 46.24],
      ['ZWITSERLAND', 9.45, 46.55]
    ].map(function (n) {
      const p = atProj(n[1], n[2]);
      return renderCountryContextLabel(n[0], p[0], p[1], 7.8);
    }).join('');

    const citiesSvg = AT_CITIES.map(function (c) {
      const p = atProj(c.lon, c.lat);
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.4" fill="#162521" stroke="#ffffff" stroke-width="1.15"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="10.2">' + c.name + '</text>'
      );
    }).join('');

    const atScalePx = Math.min(130, measureScalePx(atProj, 13.0, 47.5, 14.32, 47.5, 100));

    return (
      '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs>' +
      '<clipPath id="' + cid + '">' + austriaClipPath + '</clipPath>' +
      '<filter id="' + blurId + '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4.5"/></filter>' +
      '</defs>' +
      '<rect width="' + W + '" height="' + H + '" fill="#eceae2"/>' +
      atGrat +
      neighborsSvg +
      '<g clip-path="url(#' + cid + ')">' + content + '</g>' +
      riversSvg +
      austriaBorderPath +
      neighborLabels +
      mtnCurve +
      citiesSvg +
      renderCompareCartoChrome(W, H, atScalePx, '100 km', '50', 18, H - 50, W - 32, H - 36) +
      '</svg>'
    );
  }

  const COMPARE_PAIRS = [
    {
      id: 'canada',
      tabLabel: 'Canada · Temperatuur & Bevolking',
      meta: 'Gelijke schaal · gelijke uitsnede · Natural Earth 50m',
      leftTitle: 'Gemiddelde jaartemperatuur (°C)',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#77a6cc', label: 'Onder −5 °C (zeer koud)' },
        { color: '#a8cce2', label: '−5 tot 0 °C (koud)' },
        { color: '#d8e7b8', label: '0 tot +5 °C (koel)' },
        { color: '#f0c878', label: 'Boven +5 °C (gematigd)' }
      ],
      rightLegend: [
        { color: '#f4f1d0', label: 'Zeer dunbevolkt (< 1 inw./km²)' },
        { color: '#f5d282', label: 'Matig bevolkt' },
        { color: '#cf6336', label: 'Dichtbevolkt' },
        { color: '#8f2d24', label: 'Stedelijk kerngebied' }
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
      meta: 'Gelijke schaal · gelijke uitsnede · Natural Earth 50m',
      leftTitle: 'Jaarlijkse neerslag (mm/jaar)',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#dfb368', label: '< 250 mm (droge woestijn)' },
        { color: '#edd89a', label: '250 – 500 mm (droog)' },
        { color: '#9bc79d', label: '500 – 1.000 mm (voldoende)' },
        { color: '#5e9c8d', label: '> 1.000 mm (nat)' }
      ],
      rightLegend: [
        { color: '#f4f1d0', label: 'Vrijwel leeg (< 1 inw./km²)' },
        { color: '#f5d282', label: 'Matig bevolkt' },
        { color: '#ea9e4e', label: 'Dichtbevolkt' },
        { color: '#8f2d24', label: 'Metropoolregio' }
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
      id: 'oostenrijk',
      tabLabel: 'Oostenrijk · Hoogte & Bevolking',
      meta: 'Gelijke schaal · gelijke uitsnede · Natural Earth 50m',
      leftTitle: 'Hoogteligging (reliëf)',
      rightTitle: 'Bevolkingsdichtheid (inw./km²)',
      leftLegend: [
        { color: '#7ab856', label: 'Laagland (< 400 m)' },
        { color: '#c2d583', label: 'Heuvelland & dalen (400 – 800 m)' },
        { color: '#d8a359', label: 'Middelgebergte (800 – 1.500 m)' },
        { color: '#9e512d', label: 'Hooggebergte (> 1.500 m)' }
      ],
      rightLegend: [
        { color: '#f4f1d0', label: '< 50 inw./km²' },
        { color: '#f5d282', label: '50 – 150 inw./km²' },
        { color: '#ea9e4e', label: '150 – 400 inw./km²' },
        { color: '#cf6336', label: '400 – 1.000 inw./km²' },
        { color: '#8f2d24', label: '> 1.000 inw./km²' }
      ],
      leftSvg: function () { return buildAustriaCompareLayer('relief'); },
      rightSvg: function () { return buildAustriaCompareLayer('pop'); },
      steps: [
        { title: 'Beschrijven', text: 'Het westen en midden van Oostenrijk zijn hooggebergte (Alpen, bruin); het noordoosten en oosten zijn juist groen laagland langs de Donau.' },
        { title: 'Patroon vergelijken (analyse)', text: 'De meeste mensen wonen in het lage Donaugebied (Wenen, Linz), rond Graz en in brede dalen — de hoge Alpen zijn juist dunbevolkt.' },
        { title: 'Verklaren met voorkennis (interpretatie)', text: 'Steile berghellingen en koude hoogtes maken bouwen, landbouw en verkeer lastig; in vlakke, vruchtbare dalen en langs grote rivieren is wonen en werken veel makkelijker.' }
      ],
      question: 'Midden in de hoge Alpen (Tirol) loopt bij Innsbruck toch een smalle strook waar meer mensen wonen. Hoe komt dat?',
      options: [
        'Mensen in Tirol bouwen hun steden het liefst op de hoogste, koudste bergtoppen.',
        'Daar ligt het lagere, brede Inndal met een rivier, vlakkere bouwgrond en belangrijke vervoersroutes door de Alpen.',
        'De bevolkingskaart gebruikt rond Innsbruck een andere schaal dan de hoogtekaart.'
      ],
      correct: 1,
      feedback: 'Helemaal goed! Juist in een bergland als Oostenrijk zie je scherp hoe sterk de mens de lagere rivierdalen opzoekt voor woningen, landbouw, wegen en spoorlijnen.'
    }
  ];

  // --------------------------------------------------------------------------
  // TAB 3: SCHAAL & LINIAAL (gekalibreerd op Amersfoort 1:50.000 & Nederland)
  // --------------------------------------------------------------------------
  const SCALE_COMPARISON = [
    {
      id: 's25',
      ratio: '1 : 25.000',
      badge: 'Grootschalig',
      cmMeans: '1 cm = 250 m',
      fraction: '1 / 25.000 (grootste breuk)',
      detail: 'Klein gebied, heel veel detail: losse gebouwen, straten, spoorlijnen en parken in Amersfoort zijn zichtbaar.',
      svg:
        '<svg viewBox="0 0 220 120" aria-hidden="true">' +
        '<rect width="220" height="120" fill="#eef3e4"/>' +
        '<path d="M0,78 C60,72 140,86 220,76" fill="none" stroke="#6aa6cc" stroke-width="11"/>' +
        '<path d="M110,0 L110,120" stroke="#c9b8a0" stroke-width="7"/>' +
        '<rect x="24" y="24" width="26" height="18" fill="#ebd0ba" stroke="#9f7a60"/>' +
        '<rect x="58" y="24" width="24" height="22" fill="#ebd0ba" stroke="#9f7a60"/>' +
        '<rect x="132" y="20" width="32" height="20" fill="#ebd0ba" stroke="#9f7a60"/>' +
        '<rect x="132" y="46" width="22" height="16" fill="#ebd0ba" stroke="#9f7a60"/>' +
        '<rect x="172" y="26" width="26" height="28" fill="#bdd5a3" stroke="#8aa86e"/>' +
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
        '<rect width="220" height="120" fill="#eef3e4"/>' +
        '<path d="M0,74 C60,64 140,86 220,70" fill="none" stroke="#6aa6cc" stroke-width="6"/>' +
        '<path d="M108,0 L114,120" stroke="#c85a11" stroke-width="3.6"/>' +
        '<rect x="34" y="26" width="60" height="32" rx="5" fill="#ebd0ba" stroke="#9f7a60"/>' +
        '<rect x="128" y="28" width="54" height="28" rx="5" fill="#bdd5a3" stroke="#8aa86e"/>' +
        '<text x="110" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#162521">Wijken samengevoegd tot vlak</text>' +
        '</svg>'
    },
    {
      id: 's1000',
      ratio: '1 : 1.000.000',
      badge: 'Kleinschalig',
      cmMeans: '1 cm = 10 km',
      fraction: '1 / 1.000.000 (kleinste breuk)',
      detail: 'Heel groot gebied (hele regio/land): steden zoals Amersfoort en Utrecht worden stippen en alleen hoofdwegen blijven over.',
      svg:
        '<svg viewBox="0 0 220 120" aria-hidden="true">' +
        '<rect width="220" height="120" fill="#eef3e4"/>' +
        '<path d="M0,84 C70,58 150,78 220,38" fill="none" stroke="#6aa6cc" stroke-width="2.6"/>' +
        '<path d="M22,18 L194,94" stroke="#c85a11" stroke-width="2.2"/>' +
        '<circle cx="72" cy="40" r="5" fill="#1f4539" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="72" y="30" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521">Amersfoort</text>' +
        '<circle cx="152" cy="75" r="7" fill="#1f4539" stroke="#ffffff" stroke-width="1.2"/>' +
        '<text x="152" y="92" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521">Utrecht</text>' +
        '<text x="110" y="110" text-anchor="middle" font-size="9" font-weight="700" fill="#162521">Steden als stippen (sterk gegeneraliseerd)</text>' +
        '</svg>'
    }
  ];

  function getRulerTasks() {
    const st = amProject(AM_POINTS.station.lon, AM_POINTS.station.lat);
    const olv = amProject(AM_POINTS.olv.lon, AM_POINTS.olv.lat);
    const vat = amProject(AM_POINTS.vathorst.lon, AM_POINTS.vathorst.lat);

    const nlExt = [[190, 26], [570, 444]];
    const ams = nlProjectPoint(4.9041, 52.3676, nlExt);
    const gro = nlProjectPoint(6.5665, 53.2194, nlExt);
    const nlDistKm = haversineKm(4.9041, 52.3676, 6.5665, 53.2194); // ≈ 147 km
    const nlPx = Math.hypot(gro[0] - ams[0], gro[1] - ams[1]);
    const nlPxPerCm = nlPx / (nlDistKm / 25); // 1 cm = 25 km

    return [
      {
        id: 'cs-olv',
        title: 'Station Amersfoort CS → Onze Lieve Vrouwetoren',
        prompt: 'Meet op de kaart van Amersfoort de hemelsbrede afstand van Station Amersfoort Centraal naar de Onze Lieve Vrouwetoren.',
        mapType: 'amersfoort',
        scaleLabel: '1 : 50.000  (1 cm = 500 m)',
        pxPerCm: AM_PX_PER_CM,
        cmToUnit: 500,
        unit: 'm',
        ptA: { name: 'Station CS', x: st[0], y: st[1] },
        ptB: { name: 'OLV-toren', x: olv[0], y: olv[1] },
        hint: 'Vermenigvuldig de gemeten centimeters met 500 meter (2 cm = 1.000 m).'
      },
      {
        id: 'cs-vathorst',
        title: 'Station Amersfoort CS → Amersfoort Vathorst',
        prompt: 'Meet de hemelsbrede afstand van Station Amersfoort Centraal naar de wijk Vathorst in het noordoosten.',
        mapType: 'amersfoort',
        scaleLabel: '1 : 50.000  (1 cm = 500 m)',
        pxPerCm: AM_PX_PER_CM,
        cmToUnit: 0.5,
        unit: 'km',
        ptA: { name: 'Station CS', x: st[0], y: st[1] },
        ptB: { name: 'Vathorst', x: vat[0], y: vat[1] },
        hint: '1 cm = 500 m = 0,5 km; deel het aantal cm door 2 voor kilometers.'
      },
      {
        id: 'ams-gro',
        title: 'Amsterdam → Groningen',
        prompt: 'Meet de hemelsbrede afstand van Amsterdam naar Groningen op de kaart van Nederland.',
        mapType: 'nl',
        scaleLabel: '1 : 2.500.000  (1 cm = 25 km)',
        pxPerCm: nlPxPerCm,
        cmToUnit: 25,
        unit: 'km',
        ptA: { name: 'Amsterdam', x: ams[0], y: ams[1] },
        ptB: { name: 'Groningen', x: gro[0], y: gro[1] },
        hint: '1 cm op deze kaart is 25 km in het echt. Vermenigvuldig het aantal cm dus met 25.'
      }
    ];
  }

  function buildRulerMapSVG(task) {
    let base = '';
    if (task.mapType === 'amersfoort') {
      base =
        '<defs><clipPath id="rulerAmClip"><rect x="' + INNER_X + '" y="' + INNER_Y + '" width="' + INNER_W + '" height="' + INNER_H + '"/></clipPath></defs>' +
        '<rect x="0" y="0" width="' + MAP_W + '" height="' + MAP_H + '" fill="#fcfaf5"/>' +
        '<g clip-path="url(#rulerAmClip)">' +
        buildAmersfoortVectorFallback() +
        buildAmersfoortTilesMarkup() +
        buildAmersfoortLabels(true) +
        '</g>' +
        renderNeatlineBorderOnly();
    } else {
      const ext = [[190, 26], [570, 444]];
      const cities = NL_ANCHOR_CITIES.map(function (c) {
        const p = nlProjectPoint(c.lon, c.lat, ext);
        return (
          '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.2" fill="#1f4539" stroke="#ffffff" stroke-width="1.1"/>' +
          '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="9.2">' + c.name + '</text>'
        );
      }).join('');
      base =
        '<rect x="0" y="0" width="' + MAP_W + '" height="' + MAP_H + '" fill="#c5dfee"/>' +
        renderNlNeighborsMarkup(ext) +
        renderNlProvincesMarkup('nap', ext, false) +
        cities;
    }

    return (
      '<svg id="rulerSvg" viewBox="0 0 ' + MAP_W + ' ' + MAP_H + '" role="img" aria-label="Meetkaart voor opdracht ' + task.title + '">' +
      base +
      '<g pointer-events="none">' +
      '<circle cx="' + task.ptA.x.toFixed(1) + '" cy="' + task.ptA.y.toFixed(1) + '" r="15" fill="rgba(31,69,57,0.18)" stroke="#1f4539" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<circle cx="' + task.ptB.x.toFixed(1) + '" cy="' + task.ptB.y.toFixed(1) + '" r="15" fill="rgba(217,119,6,0.22)" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3"/>' +
      '</g>' +
      '<g id="rulerOverlay" pointer-events="none"></g>' +
      '<g pointer-events="none" transform="translate(34,34)">' +
      '<rect width="218" height="32" rx="8" fill="#fcfaf5" fill-opacity="0.94" stroke="rgba(22,37,33,0.28)"/>' +
      '<text x="11" y="20" font-size="9.8" font-weight="700" fill="#1f4539" font-family="IBM Plex Mono, monospace">' + task.scaleLabel + '</text>' +
      '</g>' +
      '</svg>'
    );
  }

  // --------------------------------------------------------------------------
  // TAB 4: ATLAS & ZOEKVAK (met verbeterde Nederland-kaart incl. Amersfoort)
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
      q: 'Je hoort op het nieuws over de plaats "Amersfoort" en wilt meteen weten op welke kaart en in welk vak die ligt.',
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
    { cityId: 'amersfoort', city: 'Amersfoort', correctCell: 'C3', hint: 'Ligt vrijwel precies in het midden van Nederland, net ten noordoosten van Utrecht.' },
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
    const ext = [[48, 42], [394, 438]];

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

    const cities = NL_CITIES.map(function (c) {
      const p = nlProjectPoint(c.lon, c.lat, ext);
      return (
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3.1" fill="#162521" stroke="#ffffff" stroke-width="1"/>' +
        '<text class="map-city-label" x="' + (p[0] + c.dx).toFixed(1) + '" y="' + (p[1] + c.dy).toFixed(1) + '" text-anchor="' + c.anchor + '" font-size="8.4">' + c.name + '</text>'
      );
    }).join('');

    return (
      '<svg id="searchGridSvg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Interactief zoekraster over Nederland">' +
      '<rect width="' + W + '" height="' + H + '" fill="#c5dfee"/>' +
      renderNlNeighborsMarkup(ext) +
      renderNlProvincesMarkup('nap', ext, false) +
      cities +
      colHeaders + rowHeaders +
      '<g id="gridCellsLayer">' + cells.join('') + '</g>' +
      '</svg>'
    );
  }

  const OWN_ATLAS_PROMPTS = [
    'Open je eigen atlas op de overzichtskaart van Europa en controleer of alle 4 kaartelementen (titel, legenda, schaalbalk, noordpijl) zichtbaar zijn.',
    'Zoek een kaart met "neerslag" of "klimaat" op via het trefwoordenregister en vergelijk de legenda met een bevolkingskaart van hetzelfde werelddeel.',
    'Meet op een kaart van Nederland de hemelsbrede afstand tussen Amersfoort en Groningen met een liniaal en reken die om met de schaalbalk.'
  ];

  // --------------------------------------------------------------------------
  // TAB 5: BEGRIPPEN (12 flipcards) & WELK WOORD WEG? (3 rondes)
  // --------------------------------------------------------------------------
  const CONCEPTS = [
    { id: 'c1', cat: 'Kaartelementen', term: 'Titel', def: 'Vertelt welk gebied en welk onderwerp (en vaak welk jaartal) de kaart laat zien.', ex: 'Bijv. "Nederland — Bevolking (inw./km²)".' },
    { id: 'c2', cat: 'Kaartelementen', term: 'Legenda', def: 'Lijst die alle kleuren, lijnen, vlakken en symbolen op een kaart uitlegt.', ex: 'Zonder legenda kun je een choropleet niet aflezen.' },
    { id: 'c3', cat: 'Kaartelementen', term: 'Schaalbalk', def: 'Streepje met afstanden waarmee je kaartafstanden direct kunt omrekenen naar de werkelijkheid.', ex: 'Bij 1 : 25.000 is 4 cm op de kaart 1 km in het echt.' },
    { id: 'c4', cat: 'Kaartelementen', term: 'Noordpijl', def: 'Symbool (of windroos) dat aangeeft in welke richting het noorden ligt.', ex: 'Onmisbaar om windrichtingen goed te benoemen.' },
    { id: 'c5', cat: 'Kaartsoorten', term: 'Overzichtskaart', def: 'Kaart met algemene informatie over een gebied, zoals plaatsen, wegen, rivieren, grenzen en reliëf.', ex: 'Natuurkundig (reliëf) of staatkundig (landen).' },
    { id: 'c6', cat: 'Kaartsoorten', term: 'Thematische kaart', def: 'Kaart die één bepaald onderwerp (thema) in beeld brengt, zoals klimaat, neerslag of bevolking.', ex: 'Een choropleet is een bekende thematische kaart.' },
    { id: 'c7', cat: 'Kaartsoorten', term: 'Choropleet', def: 'Thematische kaart waarin gebieden worden ingekleurd op basis van relatieve cijfers.', ex: 'Altijd inwoners per km², niet alleen het totaal aantal!' },
    { id: 'c8', cat: 'Schaal', term: 'Grootschalig', def: 'Kaart waarop een klein gebied met veel detail staat afgebeeld. De breuk is groot.', ex: '1 : 25.000 (Amersfoort) is grootschaliger dan 1 : 1.000.000.' },
    { id: 'c9', cat: 'Schaal', term: 'Kleinschalig', def: 'Kaart waarop een heel groot gebied met weinig detail staat afgebeeld. De breuk is klein.', ex: 'Een wereldkaart is extreem kleinschalig.' },
    { id: 'c10', cat: 'Schaal', term: 'Generaliseren', def: 'Bewust vereenvoudigen en weglaten van details wanneer je een kaart verder uitzoomt.', ex: 'Losse huizen in Amersfoort → wijkvlak → stip op landkaart.' },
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
      explanation: 'De eerste drie horen bij een grootschalige kaart (zoals Amersfoort 1 : 25.000). Een wereldkaart is juist extreem kleinschalig.'
    }
  ];

  // --------------------------------------------------------------------------
  // TAB 6: KAART-CHALLENGE (9 vragen, 3 opties per vraag)
  // --------------------------------------------------------------------------
  function miniQuizMapSVG(kind) {
    if (kind === 'missing-legend') {
      return (
        '<svg viewBox="0 0 420 175" aria-label="Voorbeeldkaart zonder legenda">' +
        '<rect width="420" height="175" fill="#c5dfee"/>' +
        '<rect x="14" y="12" width="228" height="28" rx="6" fill="#fcfaf5" stroke="#485c56"/>' +
        '<text x="24" y="30" font-size="11" font-weight="700" fill="#162521" font-family="Playfair Display, serif">Eiland Zilverzand — Bodem</text>' +
        '<polygon points="110,62 248,48 312,92 276,142 146,148 92,110" fill="#f5d282" stroke="#3c4f49" stroke-width="1.5"/>' +
        '<polygon points="168,78 242,74 252,118 176,122" fill="#8f2d24" opacity="0.9"/>' +
        '<polygon points="122,94 166,86 164,132 118,122" fill="#8bb4a2"/>' +
        '<g transform="translate(268,120)"><rect width="124" height="40" rx="6" fill="#fcfaf5" stroke="#485c56"/>' +
        '<text x="62" y="14" text-anchor="middle" font-size="8.5" font-weight="700" fill="#162521" font-family="IBM Plex Mono, monospace">1 : 50.000</text>' +
        '<rect x="18" y="19" width="44" height="6" fill="#1f4539"/><rect x="62" y="19" width="44" height="6" fill="#fcfaf5" stroke="#162521" stroke-width="0.6"/>' +
        '<text x="18" y="34" font-size="7.5" fill="#485c56">0</text><text x="106" y="34" text-anchor="end" font-size="7.5" fill="#485c56">2 km</text></g>' +
        '<g transform="translate(386,38) scale(0.75)"><rect x="-20" y="-24" width="40" height="48" rx="7" fill="#fcfaf5" stroke="#485c56"/>' +
        '<polygon points="0,-15 6,6 0,2 -6,6" fill="#1f4539"/><text x="0" y="19" text-anchor="middle" font-size="10" font-weight="700" fill="#162521">N</text></g>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 420 175" aria-label="Kleine overzichtskaart van Amersfoort met een gedraaide noordpijl">' +
      '<rect width="420" height="175" fill="#eef3e4"/>' +
      '<circle cx="135" cy="90" r="8" fill="#1f4539" stroke="#fff" stroke-width="2"/>' +
      '<text x="135" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#162521">Station CS</text>' +
      '<circle cx="275" cy="90" r="8" fill="#d97706" stroke="#fff" stroke-width="2"/>' +
      '<text x="275" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#162521">OLV-toren</text>' +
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
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Welke van de volgende kaarten is het MEEST grootschalig?',
      options: ['1 : 25.000 (Amersfoort)', '1 : 250.000 (Utrecht & regio)', '1 : 2.500.000 (Nederland)'],
      correct: 0,
      feedback: 'Top! Denk aan breuken: 1/25.000 is veel groter dan 1/2.500.000. Een grootschalige kaart toont een klein gebied met veel detail.'
    },
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Op een kaart van Amersfoort met schaal 1 : 25.000 meet je 4 cm tussen Station CS en een park. Hoe groot is de afstand in het echt?',
      options: ['100 meter', '1 kilometer (1.000 m)', '10 kilometer'],
      correct: 1,
      feedback: 'Reken mee met de traptabel: 4 × 25.000 = 100.000 cm. Van cm naar km zijn 5 stappen (÷ 100.000) → 1 km (1.000 m).'
    },
    {
      level: 2,
      levelName: 'Niveau 2 · Inzicht',
      q: 'Let goed op de noordpijl! In welke windrichting loop je op deze gedraaide kaart van Station CS naar de OLV-toren?',
      media: function () { return miniQuizMapSVG('rotated-north'); },
      options: ['Naar het oosten', 'Naar het noorden', 'Naar het westen'],
      correct: 1,
      feedback: 'Scherp gekeken! De noordpijl wijst naar rechts, dus ligt het noorden op déze kaart precies aan de kant van de OLV-toren.'
    },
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
    ensureGeoDataLoaded: ensureGeoDataLoaded,
    NL_PROVINCES: NL_PROVINCES,
    NL_CITIES: NL_CITIES,
    INSPECTOR_ELEMENTS: INSPECTOR_ELEMENTS,
    INSPECTOR_MAPS: INSPECTOR_MAPS,
    COMPARE_PAIRS: COMPARE_PAIRS,
    SCALE_COMPARISON: SCALE_COMPARISON,
    getRulerTasks: getRulerTasks,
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
