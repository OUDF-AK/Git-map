/* ==========================================================================
   AK-OUDF.NL — HiDPI HTML5 Canvas + SVG-overlay voor de groei-animatie
   Fictieve Amerikaanse modelregio: Riverton (t = 0.00 → 3.00)
   ========================================================================== */

(function () {
  'use strict';

  var SVG_NS = 'http://www.w3.org/2000/svg';

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    var t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  // Vaste geometrie in genormaliseerde wereldcoördinaten [0..1]
  // Het kaartbeeld houdt de centrale kern in [0.22..0.78] x [0.16..0.82] zodat
  // buitenrand-labels en de 4 kaartelementen nooit met de kern botsen.
  var WORLD = {
    // Rivier die van west-noordwest naar oost-zuidoost stroomt
    river: [
      [0.0, 0.57], [0.14, 0.55], [0.29, 0.53], [0.43, 0.515],
      [0.54, 0.50], [0.68, 0.54], [0.84, 0.62], [1.0, 0.65]
    ],
    // Spoorlijn (bestaat vanaf 1880)
    rail: [
      [0.02, 0.62], [0.26, 0.56], [0.47, 0.50], [0.65, 0.42], [0.96, 0.25]
    ],
    // Snelwegen (interstates) vanaf Fase 2
    highways: [
      // Oost-West Interstate (I-80)
      [[0.0, 0.46], [0.24, 0.47], [0.48, 0.485], [0.65, 0.50], [0.82, 0.47], [1.0, 0.43]],
      // Noord-Zuid Interstate (I-55)
      [[0.46, 0.0], [0.47, 0.27], [0.48, 0.49], [0.49, 0.72], [0.51, 1.0]],
      // Ringweg (Beltway) rond de stad
      'RING'
    ],
    ringCenter: [0.485, 0.49],
    ringRx: 0.165,
    ringRy: 0.135,
    // Gemeentegrenzen (stippellijnen — bestuurlijk en blijven gelijk!)
    municipalPolygons: [
      {
        name: 'Riverton',
        pts: [[0.40, 0.36], [0.57, 0.35], [0.59, 0.48], [0.57, 0.61], [0.40, 0.62], [0.37, 0.49]]
      },
      {
        name: 'Oakdale',
        pts: [[0.57, 0.35], [0.71, 0.34], [0.72, 0.48], [0.59, 0.48]]
      },
      {
        name: 'Millbrook',
        pts: [[0.24, 0.44], [0.37, 0.49], [0.40, 0.62], [0.26, 0.63]]
      },
      {
        name: 'Westgate',
        pts: [[0.57, 0.48], [0.72, 0.48], [0.71, 0.68], [0.57, 0.61]]
      }
    ],
    // Dorpen: 2 worden opgeslokt (Oakdale, Millbrook), 4 blijven los in het stadsgewest
    towns: [
      { id: 'oakdale',    name: 'Oakdale',     x: 0.635, y: 0.425, r: 0.022, merged: true },
      { id: 'millbrook',  name: 'Millbrook',   x: 0.315, y: 0.565, r: 0.021, merged: true },
      { id: 'cedarfalls', name: 'Cedar Falls', x: 0.245, y: 0.275, r: 0.017, merged: false },
      { id: 'pinehurst',  name: 'Pinehurst',   x: 0.785, y: 0.335, r: 0.018, merged: false },
      { id: 'greenfield', name: 'Greenfield',  x: 0.725, y: 0.720, r: 0.016, merged: false },
      { id: 'clearwater', name: 'Clearwater',  x: 0.265, y: 0.735, r: 0.017, merged: false }
    ],
    // Edge cities (ontstaan vanaf Fase 3)
    edgeCities: [
      { id: 'westgate',   name: 'Westgate',   x: 0.645, y: 0.535, w: 0.056, h: 0.044 },
      { id: 'northcross', name: 'Northcross', x: 0.478, y: 0.352, w: 0.052, h: 0.036 }
    ],
    // Pendelroutes (van -> naar) voor bewegende pijlen
    commuteRoutes: [
      { from: [0.365, 0.415], to: [0.472, 0.482], startT: 0.55, kind: 'suburb' },
      { from: [0.585, 0.615], to: [0.498, 0.515], startT: 0.75, kind: 'suburb' },
      { from: [0.635, 0.425], to: [0.505, 0.488], startT: 1.05, kind: 'suburb' },
      { from: [0.315, 0.565], to: [0.468, 0.500], startT: 1.15, kind: 'suburb' },
      { from: [0.245, 0.275], to: [0.460, 0.455], startT: 2.15, kind: 'metro' },
      { from: [0.785, 0.335], to: [0.530, 0.475], startT: 2.10, kind: 'metro' },
      { from: [0.725, 0.720], to: [0.650, 0.550], startT: 2.25, kind: 'metro' },
      { from: [0.265, 0.735], to: [0.472, 0.525], startT: 2.20, kind: 'metro' },
      // Horizontale pendel van suburb naar edge city
      { from: [0.635, 0.425], to: [0.645, 0.525], startT: 2.35, kind: 'edge' },
      { from: [0.365, 0.415], to: [0.475, 0.355], startT: 2.40, kind: 'edge' }
    ]
  };

  // Suburb / urban sprawl lobben rond de kern
  var SPRAWL_BLOBS = [
    // Fase 2: eerste vingers langs uitvalswegen
    { x: 0.41, y: 0.44, rx: 0.068, ry: 0.044, s0: 0.55, s1: 1.55, seed: 1 },
    { x: 0.55, y: 0.43, rx: 0.065, ry: 0.044, s0: 0.60, s1: 1.65, seed: 2 },
    { x: 0.43, y: 0.56, rx: 0.068, ry: 0.044, s0: 0.65, s1: 1.65, seed: 3 },
    { x: 0.54, y: 0.57, rx: 0.064, ry: 0.046, s0: 0.70, s1: 1.70, seed: 4 },
    // Fase 2->3: opvullen langs corridors richting Oakdale & Millbrook
    { x: 0.59, y: 0.43, rx: 0.072, ry: 0.048, s0: 1.15, s1: 2.15, seed: 5 },
    { x: 0.36, y: 0.555, rx: 0.070, ry: 0.048, s0: 1.20, s1: 2.15, seed: 6 },
    { x: 0.48, y: 0.37, rx: 0.068, ry: 0.044, s0: 1.05, s1: 2.05, seed: 7 },
    { x: 0.49, y: 0.625, rx: 0.072, ry: 0.046, s0: 1.25, s1: 2.30, seed: 8 },
    // Fase 3->4: brede urban sprawl & edge-city uitbreiding
    { x: 0.64, y: 0.55, rx: 0.076, ry: 0.056, s0: 1.55, s1: 2.65, seed: 9 },
    { x: 0.365, y: 0.415, rx: 0.066, ry: 0.044, s0: 1.35, s1: 2.55, seed: 10 },
    { x: 0.615, y: 0.64, rx: 0.068, ry: 0.050, s0: 1.85, s1: 2.90, seed: 11 },
    { x: 0.38, y: 0.645, rx: 0.062, ry: 0.044, s0: 1.80, s1: 2.85, seed: 12 },
    { x: 0.57, y: 0.345, rx: 0.058, ry: 0.042, s0: 1.75, s1: 2.80, seed: 13 }
  ];

  // Interactieve SVG hit-zones voor Zoek & Klik
  var HOTSPOT_DEFS = [
    { zone: 'cbd', label: 'CBD / Downtown', shape: 'ellipse', cx: 0.485, cy: 0.49, rx: 0.052, ry: 0.045 },
    { zone: 'suburb', label: 'Suburb west', shape: 'ellipse', cx: 0.375, cy: 0.43, rx: 0.068, ry: 0.052 },
    { zone: 'suburb', label: 'Suburb noordoost', shape: 'ellipse', cx: 0.555, cy: 0.415, rx: 0.062, ry: 0.048 },
    { zone: 'suburb', label: 'Suburb zuid', shape: 'ellipse', cx: 0.49, cy: 0.60, rx: 0.072, ry: 0.050 },
    { zone: 'merged_border', label: 'Vastgegroeide grens Oakdale', shape: 'rect', x: 0.545, y: 0.375, w: 0.075, h: 0.095 },
    { zone: 'merged_border', label: 'Vastgegroeide grens Millbrook', shape: 'rect', x: 0.335, y: 0.515, w: 0.075, h: 0.095 },
    { zone: 'edge_city', label: 'Edge city Westgate', shape: 'rect', x: 0.605, y: 0.502, w: 0.082, h: 0.070 },
    { zone: 'edge_city', label: 'Edge city Northcross', shape: 'rect', x: 0.440, y: 0.320, w: 0.076, h: 0.064 },
    { zone: 'commuter_town', label: 'Forensendorp Cedar Falls', shape: 'ellipse', cx: 0.245, cy: 0.275, rx: 0.048, ry: 0.048 },
    { zone: 'commuter_town', label: 'Forensendorp Pinehurst', shape: 'ellipse', cx: 0.785, cy: 0.335, rx: 0.048, ry: 0.048 },
    { zone: 'commuter_town', label: 'Forensendorp Greenfield', shape: 'ellipse', cx: 0.725, cy: 0.720, rx: 0.048, ry: 0.048 },
    { zone: 'commuter_town', label: 'Forensendorp Clearwater', shape: 'ellipse', cx: 0.265, cy: 0.735, rx: 0.048, ry: 0.048 }
  ];

  // Subtiele kaartelementen: akkers en bospercelen in het buitengebied
  var FIELDS = [
    [0.06, 0.20, 0.11, 0.08, '#d4e0c8'], [0.18, 0.18, 0.09, 0.06, '#e2e6cf'],
    [0.72, 0.18, 0.11, 0.07, '#d5e1ca'], [0.84, 0.21, 0.10, 0.08, '#e3e5cc'],
    [0.09, 0.66, 0.10, 0.09, '#e0e4ca'], [0.83, 0.66, 0.11, 0.09, '#d1dec5'],
    [0.64, 0.78, 0.10, 0.08, '#e2e5cd'], [0.33, 0.21, 0.09, 0.06, '#dce4ce'],
    [0.05, 0.38, 0.09, 0.08, '#e2e5ce'], [0.86, 0.42, 0.09, 0.09, '#d7e2cb']
  ];

  var FORESTS = [
    [0.14, 0.33, 0.042], [0.17, 0.35, 0.030], [0.76, 0.23, 0.038],
    [0.82, 0.56, 0.040], [0.16, 0.76, 0.042], [0.34, 0.80, 0.035],
    [0.71, 0.80, 0.034], [0.89, 0.31, 0.032]
  ];

  var state = {
    canvas: null,
    ctx: null,
    svg: null,
    width: 800,
    height: 500,
    t: 0,
    showLabels: true,
    activeConceptId: null,
    searchActive: false,
    layers: {
      built: true,
      municipal: true,
      boundaries: true,
      commute: true
    },
    feedbackMarker: null, // { nx, ny, ok, until }
    onLabelSelect: null,
    onHotspotClick: null,
    animClock: 0
  };

  function px(nx) { return nx * state.width; }
  function py(ny) { return ny * state.height; }

  function traceOrganicBlob(ctx, cx, cy, rx, ry, seed) {
    var steps = 20;
    ctx.beginPath();
    for (var i = 0; i <= steps; i++) {
      var a = (i / steps) * Math.PI * 2;
      var wob = 1 + 0.09 * Math.sin(a * 3 + seed * 1.7) + 0.06 * Math.cos(a * 5 - seed * 2.3);
      var x = cx + Math.cos(a) * rx * wob;
      var y = cy + Math.sin(a) * ry * wob;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function tracePolygon(ctx, pts) {
    ctx.beginPath();
    pts.forEach(function (p, i) {
      var x = px(p[0]);
      var y = py(p[1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  }

  function tracePolyline(ctx, pts) {
    ctx.beginPath();
    pts.forEach(function (p, i) {
      var x = px(p[0]);
      var y = py(p[1]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
  }

  function drawBackground(ctx) {
    var w = state.width;
    var h = state.height;

    // Zacht landelijk saliegroen
    ctx.fillStyle = '#dde6d4';
    ctx.fillRect(0, 0, w, h);

    // Subtiele hoogtelijn- / akkerpercelen
    FIELDS.forEach(function (f) {
      ctx.fillStyle = f[4];
      ctx.strokeStyle = 'rgba(84, 108, 76, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(px(f[0]), py(f[1]), px(f[2]), py(f[3]), 4);
      ctx.fill();
      ctx.stroke();
    });

    // Subtiele bosgroepen
    FORESTS.forEach(function (tr) {
      ctx.fillStyle = 'rgba(104, 138, 92, 0.25)';
      ctx.beginPath();
      ctx.arc(px(tr[0]), py(tr[1]), tr[2] * Math.min(w, h), 0, Math.PI * 2);
      ctx.fill();
    });

    // Fijn cartografisch ruitraster
    ctx.strokeStyle = 'rgba(31, 69, 57, 0.045)';
    ctx.lineWidth = 1;
    var step = Math.max(40, Math.round(w / 14));
    for (var x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (var y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  function drawRiver(ctx) {
    var minDim = Math.min(state.width, state.height);
    // Zachte oever
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    tracePolyline(ctx, WORLD.river);
    ctx.strokeStyle = 'rgba(206, 219, 194, 0.9)';
    ctx.lineWidth = minDim * 0.062;
    ctx.stroke();

    // Waterloop
    tracePolyline(ctx, WORLD.river);
    ctx.strokeStyle = '#97c1d6';
    ctx.lineWidth = minDim * 0.044;
    ctx.stroke();

    // Lichte glanslijn in midden
    tracePolyline(ctx, WORLD.river);
    ctx.strokeStyle = 'rgba(227, 242, 249, 0.55)';
    ctx.lineWidth = minDim * 0.011;
    ctx.stroke();
    ctx.restore();
  }

  function drawBuiltUp(ctx, t) {
    var w = state.width;
    var h = state.height;

    // 1. Suburbs / urban sprawl (warm zandgoud)
    SPRAWL_BLOBS.forEach(function (b) {
      var grow = smoothstep(b.s0, b.s1, t);
      if (grow <= 0.01) return;
      ctx.save();
      ctx.fillStyle = 'rgba(232, 184, 109, ' + (0.35 + 0.58 * grow).toFixed(2) + ')';
      ctx.strokeStyle = 'rgba(176, 128, 52, ' + (0.35 * grow).toFixed(2) + ')';
      ctx.lineWidth = 1.1;
      traceOrganicBlob(
        ctx,
        px(b.x),
        py(b.y),
        px(b.rx * (0.25 + 0.75 * grow)),
        py(b.ry * (0.25 + 0.75 * grow)),
        b.seed
      );
      ctx.fill();
      ctx.stroke();

      // Subtiel Amerikaans woonstratenpatroon binnen volgroeide suburb
      if (grow > 0.45) {
        ctx.clip();
        ctx.strokeStyle = 'rgba(143, 98, 34, ' + (0.16 * (grow - 0.35)).toFixed(2) + ')';
        ctx.lineWidth = 0.8;
        var gx0 = px(b.x - b.rx);
        var gy0 = py(b.y - b.ry);
        var gx1 = px(b.x + b.rx);
        var gy1 = py(b.y + b.ry);
        for (var gx = gx0; gx < gx1; gx += 11) {
          ctx.beginPath(); ctx.moveTo(gx, gy0); ctx.lineTo(gx, gy1); ctx.stroke();
        }
        for (var gy = gy0; gy < gy1; gy += 11) {
          ctx.beginPath(); ctx.moveTo(gx0, gy); ctx.lineTo(gx1, gy); ctx.stroke();
        }
      }
      ctx.restore();
    });

    // 2. Dorpen (Oakdale, Millbrook, en 4 buitendorpen)
    WORLD.towns.forEach(function (tw, idx) {
      var extraGrow = tw.merged
        ? smoothstep(0.6, 2.2, t) * 0.017
        : smoothstep(1.2, 3.0, t) * 0.008;
      var rx = px(tw.r + extraGrow);
      var ry = py((tw.r + extraGrow) * 1.18);

      ctx.save();
      ctx.fillStyle = tw.merged ? '#d9a452' : '#d89b47';
      ctx.strokeStyle = '#8b5d22';
      ctx.lineWidth = 1.2;
      traceOrganicBlob(ctx, px(tw.x), py(tw.y), rx, ry, idx + 20);
      ctx.fill();
      ctx.stroke();

      // Kleine dorpskern
      ctx.fillStyle = '#9c5221';
      ctx.beginPath();
      ctx.arc(px(tw.x), py(tw.y), Math.max(3, rx * 0.3), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // 3. Oude stadswijken rond het CBD (oker-terracotta)
    var oldScale = lerp(0.85, 1.32, smoothstep(0, 1.8, t));
    ctx.save();
    ctx.fillStyle = '#cf6d26';
    ctx.strokeStyle = '#8f4313';
    ctx.lineWidth = 1.3;
    traceOrganicBlob(ctx, px(0.485), py(0.49), px(0.056 * oldScale), py(0.056 * oldScale), 99);
    ctx.fill();
    ctx.stroke();

    // Fijn historisch blokraster
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 240, 214, 0.28)';
    ctx.lineWidth = 0.8;
    for (var ox = px(0.40); ox < px(0.57); ox += 9) {
      ctx.beginPath(); ctx.moveTo(ox, py(0.39)); ctx.lineTo(ox, py(0.59)); ctx.stroke();
    }
    for (var oy = py(0.39); oy < py(0.59); oy += 9) {
      ctx.beginPath(); ctx.moveTo(px(0.40), oy); ctx.lineTo(px(0.57), oy); ctx.stroke();
    }
    ctx.restore();

    // 4. CBD / Downtown (diep roestbruin + kleine blokjes hoogbouw)
    var cbdR = lerp(0.024, 0.032, smoothstep(0, 2.2, t));
    ctx.save();
    ctx.fillStyle = '#8f2d14';
    ctx.strokeStyle = '#fcfaf5';
    ctx.lineWidth = 1.4;
    traceOrganicBlob(ctx, px(0.485), py(0.49), px(cbdR), py(cbdR * 1.12), 42);
    ctx.fill();
    ctx.stroke();

    // Mini hoogbouw-silhouetten binnen CBD
    var towers = [
      [-0.008, -0.008, 6, 8],
      [0.003, -0.011, 5, 10],
      [-0.002, 0.001, 6, 7],
      [0.008, 0.003, 5, 6]
    ];
    towers.forEach(function (tw) {
      var sx = px(0.485 + tw[0]);
      var sy = py(0.49 + tw[1]);
      ctx.fillStyle = '#f8e6d2';
      ctx.globalAlpha = 0.85;
      ctx.fillRect(sx - tw[2] / 2, sy - tw[3] / 2, tw[2], tw[3]);
    });
    ctx.restore();

    // 5. Edge cities bij snelwegknooppunten (paars-indigo voor kleurblindcontrast)
    var edgeGrow = smoothstep(1.55, 2.35, t);
    if (edgeGrow > 0.02) {
      WORLD.edgeCities.forEach(function (ec, idx) {
        var g = idx === 1 ? smoothstep(1.95, 2.75, t) : edgeGrow;
        if (g <= 0.02) return;
        var ew = px(ec.w * (0.45 + 0.55 * g));
        var eh = py(ec.h * (0.45 + 0.55 * g));
        var ex = px(ec.x) - ew / 2;
        var ey = py(ec.y) - eh / 2;
        ctx.save();
        ctx.globalAlpha = clamp(g * 1.15, 0, 1);
        ctx.fillStyle = '#5b3e8c';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(ex, ey, ew, eh, 6);
        ctx.fill();
        ctx.stroke();

        // Subtiele rasteraccenten (kantorenpark/mall)
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.fillRect(ex + ew * 0.2, ey + eh * 0.24, ew * 0.24, eh * 0.24);
        ctx.fillRect(ex + ew * 0.54, ey + eh * 0.24, ew * 0.24, eh * 0.24);
        ctx.fillRect(ex + ew * 0.32, ey + eh * 0.58, ew * 0.36, eh * 0.2);
        ctx.restore();
      });
    }

    // Subtiele plaatsnamen (klein, rustig, altijd onder de labels)
    ctx.save();
    ctx.font = '700 ' + Math.round(clamp(w * 0.0135, 9.5, 11.5)) + 'px "Atkinson Hyperlegible", sans-serif';
    ctx.textAlign = 'center';
    WORLD.towns.forEach(function (tw) {
      var tx = px(tw.x);
      var ty;
      if (tw.id === 'millbrook' || tw.id === 'greenfield' || tw.id === 'clearwater') {
        ty = py(tw.y) + py(tw.r * 1.9) + 10;
      } else {
        ty = py(tw.y) - py(tw.r * 1.55) - 4;
      }
      ctx.lineWidth = 3.2;
      ctx.strokeStyle = 'rgba(252, 250, 245, 0.94)';
      ctx.strokeText(tw.name, tx, ty);
      ctx.fillStyle = '#1f2f2b';
      ctx.fillText(tw.name, tx, ty);
    });
    // Riverton naam subtiel onder CBD als geen zoekmodus actief
    ctx.font = '700 ' + Math.round(clamp(w * 0.0145, 10, 12.5)) + 'px "Playfair Display", Georgia, serif';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(252, 250, 245, 0.94)';
    ctx.strokeText('Riverton', px(0.485), py(0.558));
    ctx.fillStyle = '#162521';
    ctx.fillText('Riverton', px(0.485), py(0.558));
    ctx.restore();
  }

  function drawInfrastructure(ctx, t) {
    // Spoorlijn (altijd aanwezig vanaf 1880)
    ctx.save();
    tracePolyline(ctx, WORLD.rail);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.0;
    ctx.stroke();

    tracePolyline(ctx, WORLD.rail);
    ctx.strokeStyle = '#fcfaf5';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([6, 6]);
    ctx.stroke();
    ctx.restore();

    // Snelwegen / Interstates (groeien in vanaf t=0.45)
    var hwAlpha = smoothstep(0.42, 1.05, t);
    if (hwAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = hwAlpha;
      WORLD.highways.forEach(function (hw) {
        if (hw === 'RING') {
          var ringAlpha = smoothstep(0.75, 1.45, t);
          if (ringAlpha <= 0.02) return;
          ctx.save();
          ctx.globalAlpha = ringAlpha;
          ctx.beginPath();
          ctx.ellipse(px(WORLD.ringCenter[0]), py(WORLD.ringCenter[1]), px(WORLD.ringRx), py(WORLD.ringRy), 0, 0, Math.PI * 2);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4.6;
          ctx.stroke();
          ctx.strokeStyle = '#52606d';
          ctx.lineWidth = 2.7;
          ctx.stroke();
          ctx.restore();
        } else {
          tracePolyline(ctx, hw);
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 5.0;
          ctx.stroke();
          ctx.strokeStyle = '#52606d';
          ctx.lineWidth = 3.0;
          ctx.stroke();
        }
      });

      // Verbindingswegen naar buitendorpen in Fase 4
      var secAlpha = smoothstep(1.3, 2.2, t);
      if (secAlpha > 0.02) {
        ctx.globalAlpha = secAlpha * 0.8;
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.6;
        WORLD.towns.forEach(function (tw) {
          if (!tw.merged) {
            ctx.beginPath();
            ctx.moveTo(px(tw.x), py(tw.y));
            ctx.lineTo(px(WORLD.ringCenter[0]), py(WORLD.ringCenter[1]));
            ctx.stroke();
          }
        });
      }
      ctx.restore();
    }
  }

  function drawMunicipalBorders(ctx) {
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.72)';
    WORLD.municipalPolygons.forEach(function (poly) {
      tracePolygon(ctx, poly.pts);
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawBoundaries(ctx, t) {
    // Agglomeratiegrens (bosgroen, stevig) — zichtbaar zodra buurdorpen vastgroeien
    var aggloAlpha = smoothstep(1.35, 2.05, t);
    if (aggloAlpha > 0.02) {
      var aggloPts = [
        [0.42, 0.36], [0.51, 0.32], [0.62, 0.35], [0.69, 0.42],
        [0.70, 0.56], [0.66, 0.68], [0.54, 0.69], [0.41, 0.69],
        [0.30, 0.61], [0.275, 0.53], [0.31, 0.41]
      ];
      ctx.save();
      ctx.globalAlpha = aggloAlpha;
      tracePolygon(ctx, aggloPts);
      ctx.fillStyle = 'rgba(31, 69, 57, 0.07)';
      ctx.fill();
      ctx.strokeStyle = '#fcfaf5';
      ctx.lineWidth = 4.8;
      ctx.stroke();
      ctx.strokeStyle = '#1f4539';
      ctx.lineWidth = 2.6;
      ctx.stroke();
      ctx.restore();
    }

    // Stadsgewestgrens (warm amber, ruim gestreept) — vooral Fase 4
    var metroAlpha = smoothstep(2.05, 2.75, t);
    if (metroAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = metroAlpha;
      ctx.beginPath();
      ctx.ellipse(px(0.515), py(0.51), px(0.375), py(0.335), -0.03, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(217, 119, 6, 0.045)';
      ctx.fill();
      ctx.setLineDash([10, 7]);
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawCommuteFlows(ctx, t) {
    var phase = state.animClock;
    WORLD.commuteRoutes.forEach(function (rt) {
      var a = smoothstep(rt.startT, rt.startT + 0.55, t);
      if (a <= 0.02) return;
      var x0 = px(rt.from[0]);
      var y0 = py(rt.from[1]);
      var x1 = px(rt.to[0]);
      var y1 = py(rt.to[1]);
      var angle = Math.atan2(y1 - y0, x1 - x0);
      var dx = x1 - x0;
      var dy = y1 - y0;
      var len = Math.hypot(dx, dy);

      // Lichte richtingslijn
      ctx.save();
      ctx.globalAlpha = a * (rt.kind === 'metro' ? 0.85 : 0.72);
      ctx.strokeStyle = rt.kind === 'edge' ? '#5b3e8c' : '#d97706';
      ctx.lineWidth = rt.kind === 'metro' ? 2.4 : 2.0;
      ctx.setLineDash([5, 6]);
      ctx.lineDashOffset = -phase * 28;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
      ctx.setLineDash([]);

      // Bewegende chevron-pijl
      var u = (phase * 0.42 + (rt.from[0] * 3.1)) % 1;
      var ax = x0 + dx * u;
      var ay = y0 + dy * u;
      var sz = rt.kind === 'metro' ? 6.5 : 5.5;
      if (len > 18) {
        ctx.translate(ax, ay);
        ctx.rotate(angle);
        ctx.fillStyle = rt.kind === 'edge' ? '#5b3e8c' : '#d97706';
        ctx.strokeStyle = '#fcfaf5';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sz, 0);
        ctx.lineTo(-sz * 0.85, -sz * 0.72);
        ctx.lineTo(-sz * 0.4, 0);
        ctx.lineTo(-sz * 0.85, sz * 0.72);
        ctx.closePath();
        ctx.stroke();
        ctx.fill();
      }
      ctx.restore();
    });
  }

  function drawFeedbackMarker(ctx) {
    if (!state.feedbackMarker) return;
    if (Date.now() > state.feedbackMarker.until) {
      state.feedbackMarker = null;
      return;
    }
    var fm = state.feedbackMarker;
    var x = px(fm.nx);
    var y = py(fm.ny);
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, 16, 0, Math.PI * 2);
    ctx.fillStyle = fm.ok ? 'rgba(21, 115, 71, 0.25)' : 'rgba(180, 35, 24, 0.25)';
    ctx.fill();
    ctx.lineWidth = 2.6;
    ctx.strokeStyle = fm.ok ? '#157347' : '#b42318';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = fm.ok ? '#157347' : '#b42318';
    ctx.fill();
    ctx.restore();
  }

  function renderCanvas() {
    if (!state.ctx) return;
    var ctx = state.ctx;
    drawBackground(ctx);
    drawRiver(ctx);
    if (state.layers.built) {
      drawBuiltUp(ctx, state.t);
    }
    drawInfrastructure(ctx, state.t);
    if (state.layers.municipal) {
      drawMunicipalBorders(ctx);
    }
    if (state.layers.boundaries) {
      drawBoundaries(ctx, state.t);
    }
    if (state.layers.commute) {
      drawCommuteFlows(ctx, state.t);
    }
    drawFeedbackMarker(ctx);
  }

  // Buitenrand-labels met botsingspreventie (minGap = 32px)
  function renderSvgOverlay() {
    var svg = state.svg;
    if (!svg) return;
    var w = state.width;
    var h = state.height;
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.classList.toggle('search-active', state.searchActive);
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // 1. Klikzones voor Zoek & Klik
    if (state.searchActive) {
      HOTSPOT_DEFS.forEach(function (hz) {
        var el;
        if (hz.shape === 'ellipse') {
          el = createSvgEl('ellipse', {
            cx: px(hz.cx),
            cy: py(hz.cy),
            rx: px(hz.rx),
            ry: py(hz.ry),
            class: 'hotspot-zone',
            tabindex: '0',
            role: 'button',
            'aria-label': 'Kies gebied op kaart'
          });
        } else {
          el = createSvgEl('rect', {
            x: px(hz.x),
            y: py(hz.y),
            width: px(hz.w),
            height: py(hz.h),
            rx: 8,
            class: 'hotspot-zone',
            tabindex: '0',
            role: 'button',
            'aria-label': 'Kies gebied op kaart'
          });
        }
        var handlePick = function (ev) {
          ev.preventDefault();
          var nx = hz.cx != null ? hz.cx : (hz.x + hz.w / 2);
          var ny = hz.cy != null ? hz.cy : (hz.y + hz.h / 2);
          if (ev.type === 'click') {
            var rect = svg.getBoundingClientRect();
            if (rect.width > 0 && rect.height > 0) {
              nx = clamp((ev.clientX - rect.left) / rect.width, 0, 1);
              ny = clamp((ev.clientY - rect.top) / rect.height, 0, 1);
            }
          }
          if (typeof state.onHotspotClick === 'function') {
            state.onHotspotClick(hz.zone, nx, ny);
          }
        };
        el.addEventListener('click', handlePick);
        el.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' || ev.key === ' ') handlePick(ev);
        });
        svg.appendChild(el);
      });
    }

    // 2. Buitenrand-labels met 1,5 px aanwijslijnen
    if (!state.showLabels || state.searchActive) return;

    var data = window.AggloData ? window.AggloData.CANVAS_LABELS : [];
    var visible = data.filter(function (lbl) {
      return state.t >= lbl.minT && state.t <= lbl.maxT;
    });

    var pillH = 24;
    var minGap = 32;
    var padX = 11;

    function layoutSide(side, minY, maxY) {
      var list = visible.filter(function (l) { return l.side === side; })
        .map(function (l) {
          return { def: l, y: clamp(l.targetY * h, minY, maxY) };
        })
        .sort(function (a, b) { return a.y - b.y; });

      for (var i = 1; i < list.length; i++) {
        if (list[i].y - list[i - 1].y < minGap) {
          list[i].y = list[i - 1].y + minGap;
        }
      }
      if (list.length > 0 && list[list.length - 1].y > maxY) {
        list[list.length - 1].y = maxY;
        for (var j = list.length - 2; j >= 0; j--) {
          if (list[j + 1].y - list[j].y < minGap) {
            list[j].y = Math.max(minY, list[j + 1].y - minGap);
          }
        }
      }
      return list;
    }

    // Houd linkeronderhoek vrij voor Legenda en rechteronderhoek voor Schaalbalk
    var leftItems = layoutSide('left', h * 0.19, h * 0.65);
    var rightItems = layoutSide('right', h * 0.19, h * 0.80);

    leftItems.concat(rightItems).forEach(function (item) {
      var lbl = item.def;
      var ly = item.y;
      var ax = px(lbl.ax);
      var ay = py(lbl.ay);
      var isSelected = state.activeConceptId === lbl.conceptId;

      var estW = Math.min(182, Math.max(94, lbl.text.length * 6.9 + 20));
      var rectX = lbl.side === 'left' ? padX : (w - padX - estW);
      var anchorLineX = lbl.side === 'left' ? (rectX + estW) : rectX;

      var g = createSvgEl('g', {
        class: 'ov-label-group',
        tabindex: '0',
        role: 'button',
        'aria-label': 'Begrip ' + lbl.text
      });

      // Witte halo + dunne 1,5px aanwijslijn
      g.appendChild(createSvgEl('line', {
        x1: anchorLineX,
        y1: ly,
        x2: ax,
        y2: ay,
        stroke: 'rgba(252, 250, 245, 0.90)',
        'stroke-width': 3.6,
        'stroke-linecap': 'round'
      }));
      g.appendChild(createSvgEl('line', {
        x1: anchorLineX,
        y1: ly,
        x2: ax,
        y2: ay,
        stroke: isSelected ? '#b45309' : '#1f4539',
        'stroke-width': 1.5,
        'stroke-linecap': 'round'
      }));

      // Ankerstipje op exacte kaartpositie
      g.appendChild(createSvgEl('circle', {
        cx: ax,
        cy: ay,
        r: isSelected ? 5 : 3.8,
        fill: isSelected ? '#d97706' : '#1f4539',
        stroke: '#fcfaf5',
        'stroke-width': 1.6
      }));

      // Capsule-pill langs vrije buitenrand
      g.appendChild(createSvgEl('rect', {
        x: rectX,
        y: ly - pillH / 2,
        width: estW,
        height: pillH,
        rx: 12,
        class: 'ov-pill',
        fill: isSelected ? '#1f4539' : 'rgba(252, 250, 245, 0.96)',
        stroke: isSelected ? '#1f4539' : 'rgba(22, 39, 34, 0.28)',
        'stroke-width': isSelected ? 1.8 : 1.2
      }));

      var textEl = createSvgEl('text', {
        x: rectX + estW / 2,
        y: ly + 4,
        'text-anchor': 'middle',
        'font-family': 'Atkinson Hyperlegible, Segoe UI, sans-serif',
        'font-size': '11.5',
        'font-weight': '700',
        fill: isSelected ? '#ffffff' : '#162521'
      });
      textEl.textContent = lbl.text;
      g.appendChild(textEl);

      var activate = function () {
        if (typeof state.onLabelSelect === 'function') {
          state.onLabelSelect(lbl.conceptId);
        }
      };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          activate();
        }
      });

      svg.appendChild(g);
    });
  }

  function resize() {
    if (!state.canvas) return;
    var parent = state.canvas.parentElement;
    if (!parent) return;
    var rect = parent.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = Math.round(rect.width);
    state.height = Math.round(rect.height);
    state.canvas.width = Math.round(state.width * dpr);
    state.canvas.height = Math.round(state.height * dpr);
    state.ctx = state.canvas.getContext('2d');
    state.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    renderCanvas();
    renderSvgOverlay();
  }

  window.AggloCanvas = {
    init: function (opts) {
      state.canvas = document.getElementById(opts.canvasId);
      state.svg = document.getElementById(opts.overlayId);
      state.onLabelSelect = opts.onLabelSelect || null;
      state.onHotspotClick = opts.onHotspotClick || null;
      resize();
      window.addEventListener('resize', resize);
    },
    resize: resize,
    setTime: function (t) {
      state.t = clamp(t, 0, 3);
      renderCanvas();
      renderSvgOverlay();
    },
    setLayer: function (name, enabled) {
      if (Object.prototype.hasOwnProperty.call(state.layers, name)) {
        state.layers[name] = !!enabled;
        renderCanvas();
      }
    },
    setShowLabels: function (show) {
      state.showLabels = !!show;
      renderSvgOverlay();
    },
    setActiveConcept: function (conceptId) {
      state.activeConceptId = conceptId || null;
      renderSvgOverlay();
    },
    setSearchActive: function (active) {
      state.searchActive = !!active;
      renderSvgOverlay();
    },
    showClickFeedback: function (nx, ny, ok) {
      state.feedbackMarker = { nx: nx, ny: ny, ok: !!ok, until: Date.now() + 2600 };
      renderCanvas();
    },
    clearFeedback: function () {
      state.feedbackMarker = null;
      renderCanvas();
    },
    tick: function (dt) {
      state.animClock += dt;
      if (state.layers.commute || state.feedbackMarker) {
        renderCanvas();
      }
    }
  };
})();
