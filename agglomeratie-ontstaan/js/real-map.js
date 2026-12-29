/* ==========================================================================
   AK-OUDF.NL — Echte kaart (VS) met Leaflet + offline/fallback-bescherming
   Open data: CartoDB Positron / OpenStreetMap & Esri World Imagery
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  var state = {
    map: null,
    basemapLayers: {},
    overlayGroup: null,
    currentBasemap: 'map',
    currentPresetId: 'chicago',
    showOverlay: true,
    initialized: false,
    tileErrorCount: 0,
    tileSuccessCount: 0,
    fallbackShown: false
  };

  function getPreset(id) {
    var list = window.AggloData ? window.AggloData.MAP_PRESETS : [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0] || null;
  }

  function showFallback(show, title, desc) {
    var box = document.getElementById('mapFallback');
    if (!box) return;
    state.fallbackShown = !!show;
    box.hidden = !show;
    if (show) {
      var t = document.getElementById('fallbackTitle');
      var d = document.getElementById('fallbackDesc');
      if (t && title) t.textContent = title;
      if (d && desc) d.textContent = desc;
      renderFallbackDiagram(getPreset(state.currentPresetId));
    }
  }

  function renderFallbackDiagram(preset) {
    var svg = document.getElementById('fallbackSvg');
    if (!svg || !preset) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    function el(tag, attrs, text) {
      var node = document.createElementNS(SVG_NS, tag);
      Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, String(attrs[k])); });
      if (text) node.textContent = text;
      return node;
    }

    // Schematisch rooster + polygonen uit preset (werkt volledig offline)
    svg.appendChild(el('rect', { x: 0, y: 0, width: 600, height: 320, fill: '#e8eee6' }));
    for (var gx = 60; gx < 600; gx += 60) {
      svg.appendChild(el('line', { x1: gx, y1: 0, x2: gx, y2: 320, stroke: 'rgba(31,69,57,0.09)', 'stroke-width': 1 }));
    }
    for (var gy = 60; gy < 320; gy += 60) {
      svg.appendChild(el('line', { x1: 0, y1: gy, x2: 600, y2: gy, stroke: 'rgba(31,69,57,0.09)', 'stroke-width': 1 }));
    }

    var allPts = [];
    var ov = preset.overlays || {};
    ['metro', 'agglo', 'core', 'corridor'].forEach(function (k) {
      if (Array.isArray(ov[k])) allPts = allPts.concat(ov[k]);
    });
    if (Array.isArray(ov.hubs)) {
      ov.hubs.forEach(function (h) { allPts.push([h.lat, h.lng]); });
    }
    if (!allPts.length) return;

    var minLat = Infinity, maxLat = -Infinity, minLng = Infinity, maxLng = -Infinity;
    allPts.forEach(function (p) {
      if (p[0] < minLat) minLat = p[0];
      if (p[0] > maxLat) maxLat = p[0];
      if (p[1] < minLng) minLng = p[1];
      if (p[1] > maxLng) maxLng = p[1];
    });
    var padLat = Math.max(0.08, (maxLat - minLat) * 0.25);
    var padLng = Math.max(0.10, (maxLng - minLng) * 0.25);
    minLat -= padLat; maxLat += padLat;
    minLng -= padLng; maxLng += padLng;

    function proj(lat, lng) {
      var x = 40 + ((lng - minLng) / (maxLng - minLng)) * 520;
      var y = 280 - ((lat - minLat) / (maxLat - minLat)) * 240;
      return [x, y];
    }

    function polyStr(pts) {
      return pts.map(function (p) {
        var c = proj(p[0], p[1]);
        return c[0].toFixed(1) + ',' + c[1].toFixed(1);
      }).join(' ');
    }

    if (ov.corridor) {
      svg.appendChild(el('polygon', {
        points: polyStr(ov.corridor),
        fill: 'rgba(217,119,6,0.16)',
        stroke: '#b45309',
        'stroke-width': 2.5,
        'stroke-dasharray': '8 6'
      }));
    }
    if (ov.metro) {
      svg.appendChild(el('polygon', {
        points: polyStr(ov.metro),
        fill: 'rgba(217,119,6,0.08)',
        stroke: '#b45309',
        'stroke-width': 2.2,
        'stroke-dasharray': '8 6'
      }));
    }
    if (ov.agglo) {
      svg.appendChild(el('polygon', {
        points: polyStr(ov.agglo),
        fill: 'rgba(31,69,57,0.18)',
        stroke: '#1f4539',
        'stroke-width': 2.4
      }));
    }
    if (ov.core) {
      svg.appendChild(el('polygon', {
        points: polyStr(ov.core),
        fill: 'rgba(143,45,20,0.38)',
        stroke: '#8f2d14',
        'stroke-width': 2
      }));
    }
    if (Array.isArray(ov.hubs)) {
      ov.hubs.forEach(function (h) {
        var c = proj(h.lat, h.lng);
        svg.appendChild(el('circle', { cx: c[0], cy: c[1], r: 12, fill: 'rgba(143,45,20,0.36)', stroke: '#8f2d14', 'stroke-width': 2 }));
        svg.appendChild(el('text', { x: c[0] + 15, y: c[1] + 4, 'font-family': 'Atkinson Hyperlegible, sans-serif', 'font-size': 12, 'font-weight': 700, fill: '#162521' }, h.name));
      });
    }
    if (Array.isArray(ov.markers)) {
      ov.markers.forEach(function (m) {
        var c = proj(m.lat, m.lng);
        svg.appendChild(el('circle', { cx: c[0], cy: c[1], r: 5, fill: '#1f4539', stroke: '#fcfaf5', 'stroke-width': 1.8 }));
        svg.appendChild(el('text', { x: c[0] + 9, y: c[1] + 4, 'font-family': 'Atkinson Hyperlegible, sans-serif', 'font-size': 11, 'font-weight': 700, fill: '#162521' }, m.name));
      });
    }
  }

  function updateLegendAndTitle(preset) {
    if (!preset) return;
    var titleEl = document.getElementById('realTitleMain');
    var scaleEl = document.getElementById('realScaleBadge');
    var legendWrap = document.getElementById('realLegendItems');
    if (titleEl) titleEl.textContent = preset.mapTitle;
    if (scaleEl) scaleEl.textContent = preset.scaleLabel.replace(' schaalniveau', '');

    if (legendWrap) {
      while (legendWrap.firstChild) legendWrap.removeChild(legendWrap.firstChild);
      preset.legend.forEach(function (item) {
        var row = document.createElement('div');
        row.className = 'legend-item';
        var sw = document.createElement('span');
        sw.className = 'sw';
        sw.style.background = item.fill;
        sw.style.border = '2px ' + (item.dash ? 'dashed ' : 'solid ') + item.color;
        var txt = document.createElement('span');
        txt.textContent = item.label;
        row.appendChild(sw);
        row.appendChild(txt);
        legendWrap.appendChild(row);
      });
    }
  }

  function drawPresetOverlays(preset) {
    if (!state.map || !state.overlayGroup || typeof window.L === 'undefined') return;
    state.overlayGroup.clearLayers();
    if (!state.showOverlay || !preset || !preset.overlays) return;

    var L = window.L;
    var ov = preset.overlays;

    if (ov.corridor) {
      L.polygon(ov.corridor, {
        color: '#b45309',
        weight: 2.5,
        dashArray: '8 6',
        fillColor: '#d97706',
        fillOpacity: 0.12
      }).addTo(state.overlayGroup);
    }

    if (ov.metro) {
      L.polygon(ov.metro, {
        color: '#b45309',
        weight: 2.3,
        dashArray: '8 6',
        fillColor: '#d97706',
        fillOpacity: 0.06
      }).bindTooltip('Stadsgewest (pendelzone)', { sticky: true }).addTo(state.overlayGroup);
    }

    if (ov.agglo) {
      L.polygon(ov.agglo, {
        color: '#1f4539',
        weight: 2.4,
        fillColor: '#1f4539',
        fillOpacity: 0.15
      }).bindTooltip('Aaneengesloten agglomeratie', { sticky: true }).addTo(state.overlayGroup);
    }

    if (ov.core) {
      L.polygon(ov.core, {
        color: '#8f2d14',
        weight: 2.2,
        fillColor: '#8f2d14',
        fillOpacity: 0.30
      }).bindTooltip('Centrale stad / Downtown', { sticky: true }).addTo(state.overlayGroup);
    }

    if (Array.isArray(ov.hubs)) {
      ov.hubs.forEach(function (h) {
        L.circle([h.lat, h.lng], {
          radius: h.r,
          color: '#8f2d14',
          weight: 2.2,
          fillColor: '#8f2d14',
          fillOpacity: 0.30
        }).bindTooltip(h.name, { permanent: true, direction: 'right', offset: [8, 0] })
          .addTo(state.overlayGroup);
      });
    }

    if (Array.isArray(ov.secondary)) {
      ov.secondary.forEach(function (s) {
        L.circleMarker([s.lat, s.lng], {
          radius: 7,
          color: '#ffffff',
          weight: 2,
          fillColor: '#5b3e8c',
          fillOpacity: 0.92
        }).bindTooltip(s.name, { direction: 'top', offset: [0, -6] })
          .addTo(state.overlayGroup);
      });
    }

    if (Array.isArray(ov.markers)) {
      ov.markers.forEach(function (m) {
        L.circleMarker([m.lat, m.lng], {
          radius: 5.5,
          color: '#fcfaf5',
          weight: 2,
          fillColor: '#1f4539',
          fillOpacity: 1
        }).bindTooltip(m.name, { direction: 'top', offset: [0, -6] })
          .addTo(state.overlayGroup);
      });
    }
  }

  function bindTileEvents(layer) {
    layer.on('tileload', function () {
      state.tileSuccessCount += 1;
      if (state.fallbackShown) {
        showFallback(false);
      }
    });
    layer.on('tileerror', function () {
      state.tileErrorCount += 1;
      if (state.tileSuccessCount === 0 && state.tileErrorCount >= 4) {
        showFallback(
          true,
          'Kaarttegels konden niet worden geladen',
          'Geen verbinding met de open kaartserver (Carto/OSM/Esri). Hieronder zie je het schematische overzicht van de grenzen; de Groei-animatie werkt altijd volledig offline.'
        );
      }
    });
  }

  function initIfNeeded() {
    var preset = getPreset(state.currentPresetId);
    updateLegendAndTitle(preset);

    if (state.initialized) {
      if (state.map) {
        setTimeout(function () { state.map.invalidateSize(); }, 80);
      }
      return;
    }

    if (typeof window.L === 'undefined') {
      showFallback(
        true,
        'Kaartbibliotheek (Leaflet) is niet beschikbaar',
        'Waarschijnlijk ben je offline of blokkeert een netwerkfilter de CDN. Hieronder zie je het schematische overzicht van de grenzen; de Groei-animatie werkt altijd volledig offline.'
      );
      return;
    }

    var L = window.L;
    var mapEl = document.getElementById('leafletMap');
    if (!mapEl) return;

    state.map = L.map(mapEl, {
      center: preset ? preset.center : [41.8781, -87.82],
      zoom: preset ? preset.zoom : 9,
      zoomControl: true,
      scrollWheelZoom: true
    });

    // Vaste schaalbalk rechtsonder (metrisch, km)
    L.control.scale({
      position: 'bottomright',
      imperial: false,
      metric: true
    }).addTo(state.map);

    var lightBase = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16,
      attribution: '&copy; Esri, OpenStreetMap contributors, HERE, Garmin'
    });
    var lightRef = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 16,
      opacity: 0.9
    });
    var lightLayer = L.layerGroup([lightBase, lightRef]);

    var satLayer = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 17,
      attribution: 'Satelliet: Esri, Maxar, Earthstar Geographics'
    });

    bindTileEvents(lightBase);
    bindTileEvents(satLayer);

    state.basemapLayers = {
      map: lightLayer,
      satellite: satLayer
    };

    state.basemapLayers[state.currentBasemap].addTo(state.map);
    state.overlayGroup = L.layerGroup().addTo(state.map);
    drawPresetOverlays(preset);

    state.initialized = true;
    setTimeout(function () {
      if (state.map) state.map.invalidateSize();
    }, 100);
  }

  window.AggloRealMap = {
    activate: function () {
      initIfNeeded();
      if (state.map) {
        setTimeout(function () { state.map.invalidateSize(); }, 90);
      }
    },
    setPreset: function (presetId) {
      state.currentPresetId = presetId;
      var preset = getPreset(presetId);
      updateLegendAndTitle(preset);
      if (state.fallbackShown) {
        renderFallbackDiagram(preset);
      }
      if (state.map && preset) {
        state.map.setView(preset.center, preset.zoom, { animate: true });
        drawPresetOverlays(preset);
      }
    },
    setBasemap: function (kind) {
      if (kind !== 'map' && kind !== 'satellite') return;
      state.currentBasemap = kind;
      if (!state.map) return;
      var other = kind === 'map' ? 'satellite' : 'map';
      if (state.map.hasLayer(state.basemapLayers[other])) {
        state.map.removeLayer(state.basemapLayers[other]);
      }
      if (!state.map.hasLayer(state.basemapLayers[kind])) {
        state.basemapLayers[kind].addTo(state.map);
      }
      state.tileErrorCount = 0;
    },
    setOverlayVisible: function (visible) {
      state.showOverlay = !!visible;
      drawPresetOverlays(getPreset(state.currentPresetId));
    },
    retry: function () {
      state.tileErrorCount = 0;
      state.tileSuccessCount = 0;
      showFallback(false);
      if (!state.initialized) {
        initIfNeeded();
      } else if (state.map) {
        var layer = state.basemapLayers[state.currentBasemap];
        if (layer && typeof layer.redraw === 'function') {
          layer.redraw();
        } else if (layer && typeof layer.eachLayer === 'function') {
          layer.eachLayer(function (sub) { if (typeof sub.redraw === 'function') sub.redraw(); });
        }
        state.map.invalidateSize();
      }
    }
  };
})();
