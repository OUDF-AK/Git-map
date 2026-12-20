/**
 * ============================================================================
 * DEEL 2: ANIMATIE SCHAALNIVEAUS & IN-/UITZOOMEN
 * Twee volledig interactieve, vloeiende kader-in-kader zoomreeksen op canvas:
 *   1. Australië-reeks: Wereldbol -> Oceanië -> Australië -> De Outback -> Sydney Centrum
 *   2. Nederland-reeks: Wereldbol -> Europa -> Nederland (1:3.000.000) ->
 *      Provincie Utrecht (1:500.000) -> Utrecht Overzicht (1:100.000) ->
 *      Utrecht Centrum (1:25.000)
 * Plus altijd gekoppelde Bron 11 schaalindicator en Generalisatie-vergelijker!
 * ============================================================================
 */

window.GEO_SCALES = (function () {
  'use strict';

  const CW = 960;
  const CH = 620;

  // ==========================================================================
  // 1. DATA: AUSTRALIË-REEKS (5 NIVEAUS) & NEDERLAND-REEKS (6 NIVEAUS)
  // ==========================================================================
  const AUS_LEVELS = [
    {
      idx: 0,
      id: 'mondiaal',
      bron11Idx: 0,
      bron11: 'Mondiaal (wereld)',
      shortName: 'Mondiaal',
      stopSub: 'Wereldbol',
      place: 'Wereldbol / Wereldkaart',
      scaleText: 'ca. 1 : 120.000.000',
      detail: 'Sterk gegeneraliseerd: je ziet alleen continenten, oceanen, de evenaar en grote gebergten. Landen zijn klein en steden of wegen passen er niet op.',
      use: 'Wereldwijde patronen bekijken, zoals werelddelen, klimaatzones of de opwarming van de aarde.',
      kaderLabel: '→ Continentaal: Oceanië',
      kaderRect: { x: 0.695, y: 0.505, w: 0.255, h: 0.315 },
      photo: null
    },
    {
      idx: 1,
      id: 'continentaal',
      bron11Idx: 1,
      bron11: 'Continentaal (landen, werelddeel)',
      shortName: 'Continentaal',
      stopSub: 'Oceanië',
      place: 'Oceanië',
      scaleText: 'ca. 1 : 35.000.000',
      detail: 'Je ziet een heel werelddeel met grote landen en eilandgroepen (Australië, Nieuw-Zeeland, Papoea-Nieuw-Guinea). Kleine plaatsen en wegen zijn nog weggelaten.',
      use: 'Overzicht krijgen van een werelddeel, bijvoorbeeld voor handel, afstanden of vliegroutes binnen Oceanië.',
      kaderLabel: '→ Nationaal: Australië',
      kaderRect: { x: 0.14, y: 0.25, w: 0.54, h: 0.57 },
      photo: null
    },
    {
      idx: 2,
      id: 'nationaal',
      bron11Idx: 2,
      bron11: 'Nationaal (land)',
      shortName: 'Nationaal',
      stopSub: 'Australië',
      place: 'Australië',
      scaleText: 'ca. 1 : 18.000.000',
      detail: 'Heel Australië past op de kaart: deelstaten, de Steenbokskeerkring, het Grote Scheidingsgebergte en grote steden als stippen. Dorpen en gewone straten zijn verdwenen.',
      use: 'Een heel land overzien, zoals nationale wetgeving, bevolkingsspreiding of grote landschapsverschillen.',
      kaderLabel: '→ Regionaal: De Outback',
      kaderRect: { x: 0.27, y: 0.28, w: 0.40, h: 0.37 },
      photo: null
    },
    {
      idx: 3,
      id: 'regionaal',
      bron11Idx: 3,
      bron11: 'Regionaal (streek, provincie, landsdeel)',
      shortName: 'Regionaal',
      stopSub: 'De Outback',
      place: 'De Outback (Centraal-Australië)',
      scaleText: 'ca. 1 : 4.000.000',
      detail: 'Een grote streek in beeld: woestijnnamen, droge rivierbeddingen, Uluru, Alice Springs en lange doorgaande snelwegen (Stuart Highway). Afzonderlijke straten en huizen zijn nog niet zichtbaar.',
      use: 'Een streek of landsdeel onderzoeken, zoals droogte in de Outback of een autoroute door het binnenland.',
      kaderLabel: '→ Lokaal: Sydney Centrum',
      kaderRect: { x: 0.72, y: 0.64, w: 0.24, h: 0.26 },
      photo: { src: '../australie-kaart/img/alice-springs-uluru.jpg', caption: 'Outback · Uluru' }
    },
    {
      idx: 4,
      id: 'lokaal',
      bron11Idx: 4,
      bron11: 'Lokaal (plaats)',
      shortName: 'Lokaal',
      stopSub: 'Sydney Centrum',
      place: 'Sydney Centrum (CBD)',
      scaleText: '1 : 25.000',
      detail: 'Zeer veel detail (weinig generalisatie): afzonderlijke gebouwen (Opera House, Town Hall), parken, smalle straten, straatnamen, tramlijn en een schaalstok in meters!',
      use: 'Een wandelroute uitstippelen door het centrum of een nieuwe tramlijn in Sydney plannen.',
      kaderLabel: null,
      kaderRect: null,
      photo: { src: '../australie-kaart/img/sydney.jpg', caption: 'Sydney Harbour' }
    }
  ];

  const NL_LEVELS = [
    {
      idx: 0,
      id: 'mondiaal',
      bron11Idx: 0,
      bron11: 'Mondiaal (wereld)',
      shortName: 'Mondiaal',
      stopSub: 'Wereldbol',
      place: 'Wereldbol / Wereldkaart',
      scaleText: 'ca. 1 : 120.000.000',
      detail: 'Sterk gegeneraliseerd: je ziet alle werelddelen en oceanen. Europa is een klein deel op het Noordelijk halfrond; losse steden en wegen zijn onzichtbaar.',
      use: 'Wereldwijde patronen bekijken, zoals ligging van Europa, klimaatzones of mondiale handel.',
      kaderLabel: '→ Continentaal: Europa',
      kaderRect: { x: 0.458, y: 0.105, w: 0.155, h: 0.205 },
      photo: null
    },
    {
      idx: 1,
      id: 'continentaal',
      bron11Idx: 1,
      bron11: 'Continentaal (landen, werelddeel)',
      shortName: 'Continentaal',
      stopSub: 'Europa',
      place: 'Europa',
      scaleText: 'ca. 1 : 25.000.000',
      detail: 'Je ziet het werelddeel Europa met omliggende zeeën en buurlanden. Nederland ligt klein aan de Noordzee; steden en wegen zijn nog sterk vereenvoudigd.',
      use: 'Overzicht krijgen van Europese landen, afstanden of internationale verbindingen binnen Europa.',
      kaderLabel: '→ Nationaal: Nederland',
      kaderRect: { x: 0.295, y: 0.395, w: 0.115, h: 0.145 },
      photo: null
    },
    {
      idx: 2,
      id: 'nationaal',
      bron11Idx: 2,
      bron11: 'Nationaal (land)',
      shortName: 'Nationaal',
      stopSub: 'Nederland · 1:3M',
      place: 'Nederland',
      scaleText: '1 : 3.000.000',
      detail: 'Heel Nederland past op de kaart. Utrecht is nog maar een rode stip en alleen grote steden, rivieren en hoofdsnelwegen staan erop; dorpen en dijken zijn verdwenen (sterke generalisatie).',
      use: 'Een goed overzicht krijgen van een groot gebied (heel Nederland) · schaalstok in km (0–75 km).',
      kaderLabel: '→ Regionaal: Prov. Utrecht',
      kaderRect: { x: 0.425, y: 0.435, w: 0.195, h: 0.16 },
      photo: null
    },
    {
      idx: 3,
      id: 'regionaal',
      bron11Idx: 3,
      bron11: 'Regionaal (provincie)',
      shortName: 'Regionaal',
      stopSub: 'Prov. Utrecht · 1:500k',
      place: 'Provincie Utrecht',
      scaleText: '1 : 500.000',
      detail: 'Vrijwel de hele provincie is zichtbaar (Utrechtse Heuvelrug, Lek, Amsterdam-Rijnkanaal). Kleine plaatsen worden als stip getekend en alleen hoofd- en autosnelwegen blijven over.',
      use: 'Geschikt om een autoroute door de provincie uit te stippelen · schaalstok in km (0–10 km).',
      kaderLabel: '→ Lokaal (stad): Utrecht',
      kaderRect: { x: 0.335, y: 0.33, w: 0.245, h: 0.255 },
      photo: null
    },
    {
      idx: 4,
      id: 'lokaal-stad',
      bron11Idx: 4,
      bron11: 'Lokaal / Stedelijk (stad)',
      shortName: 'Lokaal (stad)',
      stopSub: 'Utrecht · 1:100k',
      place: 'Utrecht (Overzicht)',
      scaleText: '1 : 100.000',
      detail: 'Duidelijke generalisatie: afzonderlijke gebouwen zijn samengevoegd tot gekleurde wijkvlakken (Overvecht, Lombok, Wittevrouwen). Smalle straten en straatnamen zijn verdwenen.',
      use: 'Geschikt om een fietsroute door de hele stad uit te stippelen · schaalstok in km (0–2 km).',
      kaderLabel: '→ Lokaal: Utrecht Centrum',
      kaderRect: { x: 0.365, y: 0.33, w: 0.275, h: 0.285 },
      photo: null
    },
    {
      idx: 5,
      id: 'lokaal-centrum',
      bron11Idx: 4,
      bron11: 'Lokaal (plaats / centrum)',
      shortName: 'Lokaal (centrum)',
      stopSub: 'Centrum · 1:25k',
      place: 'Utrecht (Centrum)',
      scaleText: '1 : 25.000',
      detail: 'Weinig generalisatie, maximaal detail: afzonderlijke gebouwen (Domkerk, Jaarbeurs, Spoorwegmuseum), grachten, parken, smalle straten en straatnamen (Biltstraat, Maliebaan) zijn zichtbaar.',
      use: 'Geschikt om een wandelroute door het centrum uit te stippelen · schaalstok in meters (0–600 m).',
      kaderLabel: null,
      kaderRect: null,
      photo: null
    }
  ];

  // ==========================================================================
  // 2. GEDEELDE KAART-TEKENHULPFUNCTIES
  // ==========================================================================
  function drawScaleBar(ctx, x, y, widthPx, labels, unit) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = 'rgba(20, 36, 33, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 22, widthPx + 54, 36, 7);
    ctx.fill();
    ctx.stroke();

    const segs = labels.length - 1;
    const segW = widthPx / segs;
    for (let i = 0; i < segs; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#142421' : '#ffffff';
      ctx.fillRect(x + i * segW, y, segW, 6);
      ctx.strokeStyle = '#142421';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x + i * segW, y, segW, 6);
    }
    ctx.fillStyle = '#142421';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    labels.forEach((lbl, idx) => {
      ctx.fillText(lbl, x + idx * segW, y - 6);
    });
    ctx.textAlign = 'left';
    ctx.fillText(unit, x + widthPx + 8, y + 6);
    ctx.restore();
  }

  function drawKaderBox(ctx, rect, label, highlight = false) {
    if (!rect) return;
    const rx = rect.x * CW;
    const ry = rect.y * CH;
    const rw = rect.w * CW;
    const rh = rect.h * CH;

    ctx.save();
    ctx.fillStyle = highlight ? 'rgba(232, 91, 34, 0.22)' : 'rgba(232, 91, 34, 0.09)';
    ctx.fillRect(rx, ry, rw, rh);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.lineWidth = highlight ? 6 : 4.5;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.strokeStyle = highlight ? '#e85b22' : '#142421';
    ctx.lineWidth = highlight ? 3.2 : 2.4;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.font = '700 12.5px "Open Sans", sans-serif';
    const tw = ctx.measureText(label).width;
    const bx = Math.min(CW - tw - 24, Math.max(8, rx));
    const by = Math.max(44, ry - 26);

    ctx.fillStyle = highlight ? '#e85b22' : '#142421';
    ctx.beginPath();
    ctx.roundRect(bx, by, tw + 16, 22, 5);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + 8, by + 11.5);
    ctx.restore();
  }

  function makeProjector(bounds) {
    return (lon, lat) => {
      const x = ((lon - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * CW;
      const y = ((bounds.latMax - lat) / (bounds.latMax - bounds.latMin)) * CH;
      return [x, y];
    };
  }

  function drawWorldCanvas(highlightContinent) {
    const c = document.createElement('canvas');
    c.width = CW;
    c.height = CH;
    const ctx = c.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 0, CH);
    bg.addColorStop(0, '#c6e4f7');
    bg.addColorStop(0.5, '#a2d2ee');
    bg.addColorStop(1, '#c6e4f7');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1;
    for (let lon = -150; lon <= 150; lon += 30) {
      const x = ((lon + 180) / 360) * CW;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CH); ctx.stroke();
    }
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * CH;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(232, 91, 34, 0.72)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(0, CH * 0.5); ctx.lineTo(CW, CH * 0.5); ctx.stroke();
    ctx.strokeStyle = 'rgba(29, 111, 184, 0.65)';
    ctx.beginPath(); ctx.moveTo(CW * 0.5, 0); ctx.lineTo(CW * 0.5, CH); ctx.stroke();
    ctx.setLineDash([]);

    const paths = window.GEO_WORLD_PATHS;
    if (paths) {
      ctx.save();
      ctx.scale(CW / 1000, CH / 500);
      Object.entries(paths).forEach(([cont, list]) => {
        const isHi = cont === highlightContinent;
        ctx.fillStyle = isHi ? '#f2a16b' : cont === 'antarctica' ? '#edf4f7' : '#d2e2be';
        ctx.strokeStyle = isHi ? '#a63e0f' : '#6c8574';
        ctx.lineWidth = isHi ? 1.4 : 0.7;
        list.forEach((d) => {
          const p = new Path2D(d);
          ctx.fill(p);
          ctx.stroke(p);
        });
      });
      ctx.restore();
    }

    ctx.font = '700 14px "Open Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#234039';
    [
      ['Noord-Amerika', 0.21, 0.27],
      ['Zuid-Amerika', 0.31, 0.66],
      ['Europa', 0.55, 0.22],
      ['Afrika', 0.56, 0.52],
      ['Azië', 0.74, 0.27],
      ['Oceanië', 0.85, 0.70]
    ].forEach(([txt, fx, fy]) => {
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(255,255,255,0.82)';
      ctx.strokeText(txt, fx * CW, fy * CH);
      ctx.fillText(txt, fx * CW, fy * CH);
    });

    ctx.font = '700 11px "Open Sans", sans-serif';
    ctx.fillStyle = '#c84514';
    ctx.textAlign = 'left';
    ctx.fillText('Evenaar (0°)', 12, CH * 0.5 - 7);

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '2500', '5000'], 'km');
    return c;
  }

  function drawWorldSubregion(ctx, bounds, ausFill, otherFill) {
    const proj = makeProjector(bounds);
    const paths = window.GEO_WORLD_PATHS;
    if (paths) {
      const sx = (360 / (bounds.lonMax - bounds.lonMin)) * (CW / 1000);
      const sy = (180 / (bounds.latMax - bounds.latMin)) * (CH / 500);
      const tx = -((bounds.lonMin + 180) / 360) * 1000;
      const ty = -((90 - bounds.latMax) / 180) * 500;

      ctx.save();
      ctx.scale(sx, sy);
      ctx.translate(tx, ty);
      Object.entries(paths).forEach(([, list]) => {
        ctx.fillStyle = otherFill;
        ctx.strokeStyle = '#6f8578';
        ctx.lineWidth = 1.0 / Math.max(sx, sy);
        list.forEach((d) => {
          const p = new Path2D(d);
          ctx.fill(p);
          ctx.stroke(p);
        });
      });
      ctx.restore();
    }

    if (ausFill) {
      const aus = window.AUS_THEMATIC_DATA?.AUS_COASTLINE;
      if (aus?.features) {
        ctx.save();
        aus.features.forEach((f) => {
          ctx.beginPath();
          f.geometry.coordinates.forEach((ring) => {
            ring.forEach(([lon, lat], i) => {
              const [x, y] = proj(lon, lat);
              if (i === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            });
            ctx.closePath();
          });
          ctx.fillStyle = ausFill;
          ctx.fill();
          ctx.strokeStyle = '#6e4e2e';
          ctx.lineWidth = 1.6;
          ctx.stroke();
        });
        ctx.restore();
      }
    }
  }

  function drawRoadPolyline(ctx, pts, width, color = '#ffffff', border = '#a8a29e') {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = border;
    ctx.lineWidth = width + 2.4;
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  function drawRailway(ctx, pts, width = 3.2) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = '#475551';
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = width - 1.4;
    ctx.setLineDash([7, 7]);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawMapLabel(ctx, text, x, y, opts = {}) {
    ctx.save();
    ctx.font = opts.font || '700 12.5px "Open Sans", sans-serif';
    ctx.textAlign = opts.align || 'left';
    ctx.textBaseline = opts.baseline || 'middle';
    ctx.lineWidth = opts.haloWidth || 3.4;
    ctx.strokeStyle = opts.halo || 'rgba(255, 255, 255, 0.9)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = opts.color || '#142421';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  // ==========================================================================
  // 3. AUSTRALIË-REEKS CANVASSEN (0..4)
  // ==========================================================================
  function buildAusLevel1Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: 98, lonMax: 184, latMax: 6, latMin: -52 };
    const proj = makeProjector(bounds);

    const bg = ctx.createLinearGradient(0, 0, CW, CH);
    bg.addColorStop(0, '#b5dcf4');
    bg.addColorStop(1, '#92c7e8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 1;
    for (let lon = 100; lon <= 180; lon += 20) {
      const [x] = proj(lon, 0);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CH); ctx.stroke();
    }
    for (let lat = 0; lat >= -40; lat -= 20) {
      const [, y] = proj(100, lat);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
    }

    const [, eqY] = proj(120, 0);
    const [, capY] = proj(120, -23.5);
    ctx.save();
    ctx.setLineDash([7, 5]);
    ctx.strokeStyle = 'rgba(232, 91, 34, 0.78)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, eqY); ctx.lineTo(CW, eqY); ctx.stroke();
    ctx.strokeStyle = 'rgba(217, 130, 18, 0.85)';
    ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
    ctx.restore();

    drawWorldSubregion(ctx, bounds, '#f2d3a2', '#d2e2be');

    ctx.font = 'italic 600 15px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#25608a';
    ctx.textAlign = 'center';
    [
      ['INDISCHE OCEAAN', 108, -32],
      ['STILLE OCEAAN', 168, -14],
      ['KORAALZEE', 156, -18],
      ['TASMANZEE', 161, -38]
    ].forEach(([t, lon, lat]) => {
      const [x, y] = proj(lon, lat);
      ctx.fillText(t, x, y);
    });

    [
      ['AUSTRALIË', 134, -25.5],
      ['Nieuw-Zeeland', 172, -41.5],
      ['Papoea-Nieuw-Guinea', 146, -6.5],
      ['Indonesië', 117, -4.0]
    ].forEach(([t, lon, lat]) => {
      const [x, y] = proj(lon, lat);
      drawMapLabel(ctx, t, x, y, { font: '700 15px "Open Sans", sans-serif', align: 'center', color: '#1d332d' });
    });

    ctx.font = '700 11px "Open Sans", sans-serif';
    ctx.fillStyle = '#b45309';
    ctx.fillText('Steenbokskeerkring (23,5° ZB)', 14, capY - 6);

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '1000', '2000'], 'km');
    return c;
  }

  function buildAusLevel2Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: 108.5, lonMax: 159.5, latMax: -8.0, latMin: -46.0 };
    const proj = makeProjector(bounds);

    const bg = ctx.createLinearGradient(0, 0, 0, CH);
    bg.addColorStop(0, '#bde1f5');
    bg.addColorStop(1, '#9acae8');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    ctx.strokeStyle = 'rgba(255,255,255,0.48)';
    ctx.lineWidth = 1;
    for (let lon = 110; lon <= 155; lon += 10) {
      const [x] = proj(lon, -20);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CH); ctx.stroke();
    }
    for (let lat = -10; lat >= -40; lat -= 10) {
      const [, y] = proj(130, lat);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
    }

    drawWorldSubregion(ctx, bounds, '#f2d9ae', '#d4e2c3');

    const aus = window.AUS_THEMATIC_DATA?.AUS_COASTLINE;
    if (aus?.features) {
      ctx.save();
      ctx.beginPath();
      aus.features.forEach((f) => {
        f.geometry.coordinates.forEach((ring) => {
          ring.forEach(([lon, lat], i) => {
            const [x, y] = proj(lon, lat);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          });
          ctx.closePath();
        });
      });
      ctx.clip();

      const eastCoast = ctx.createLinearGradient(...proj(154, -27), ...proj(140, -27));
      eastCoast.addColorStop(0, 'rgba(139, 190, 122, 0.78)');
      eastCoast.addColorStop(0.55, 'rgba(176, 211, 146, 0.35)');
      eastCoast.addColorStop(1, 'rgba(242, 217, 174, 0)');
      ctx.fillStyle = eastCoast;
      ctx.fillRect(0, 0, CW, CH);

      const northCoast = ctx.createLinearGradient(...proj(133, -10), ...proj(133, -21));
      northCoast.addColorStop(0, 'rgba(143, 192, 126, 0.72)');
      northCoast.addColorStop(1, 'rgba(242, 217, 174, 0)');
      ctx.fillStyle = northCoast;
      ctx.fillRect(0, 0, CW, CH);

      const [cx, cy] = proj(131.5, -25.5);
      const outbackGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
      outbackGlow.addColorStop(0, 'rgba(232, 147, 84, 0.56)');
      outbackGlow.addColorStop(1, 'rgba(232, 147, 84, 0)');
      ctx.fillStyle = outbackGlow;
      ctx.fillRect(0, 0, CW, CH);

      const gdrPts = [[145.5, -16], [148.5, -22], [151.5, -28], [150.2, -33.5], [148.3, -36.5], [145.8, -37.6]];
      ctx.strokeStyle = 'rgba(155, 102, 58, 0.45)';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      gdrPts.forEach(([lon, lat], idx) => {
        const [x, y] = proj(lon, lat);
        if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();

      ctx.strokeStyle = 'rgba(110, 84, 60, 0.52)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      [
        [[129, -14.8], [129, -31.7]],
        [[138, -16.6], [138, -26], [141, -26], [141, -38.1]],
        [[129, -26], [141, -26]],
        [[141, -29], [153.5, -28.2]],
        [[141, -34], [149.9, -37.5]]
      ].forEach((seg) => {
        ctx.beginPath();
        seg.forEach(([lon, lat], idx) => {
          const [x, y] = proj(lon, lat);
          if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();
    }

    const [, capY] = proj(130, -23.5);
    ctx.save();
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 5]);
    ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 11.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#9a4907';
    ctx.fillText('Steenbokskeerkring (23,5° ZB)', 16, capY - 6);
    ctx.restore();

    [
      { name: 'Canberra ★', lon: 149.1, lat: -35.3, capital: true, dx: -72, dy: 4 },
      { name: 'Sydney', lon: 151.2, lat: -33.87, major: true, dx: 10, dy: 4 },
      { name: 'Melbourne', lon: 144.96, lat: -37.81, major: true, dx: -12, dy: 18 },
      { name: 'Brisbane', lon: 153.0, lat: -27.47, dx: 10, dy: 4 },
      { name: 'Perth', lon: 115.86, lat: -31.95, dx: -44, dy: 4 },
      { name: 'Adelaide', lon: 138.6, lat: -34.93, dx: -60, dy: 14 },
      { name: 'Darwin', lon: 130.84, lat: -12.46, dx: -52, dy: -6 },
      { name: 'Alice Springs', lon: 133.88, lat: -23.7, dx: 9, dy: 13 }
    ].forEach((ct) => {
      const [x, y] = proj(ct.lon, ct.lat);
      ctx.beginPath();
      ctx.arc(x, y, ct.capital || ct.major ? 5.5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = ct.capital ? '#e85b22' : '#c02626';
      ctx.fill();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      drawMapLabel(ctx, ct.name, x + ct.dx, y + ct.dy, {
        font: ct.capital || ct.major ? '700 12.5px "Open Sans", sans-serif' : '600 11.5px "Open Sans", sans-serif'
      });
    });

    const [sydX, sydY] = proj(151.2, -33.87);
    ctx.save();
    ctx.strokeStyle = '#0f5143';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([3, 3]);
    ctx.strokeRect(sydX - 11, sydY - 11, 22, 22);
    ctx.restore();

    ctx.font = '700 17px "Playfair Display", Georgia, serif';
    ctx.fillStyle = 'rgba(130, 56, 18, 0.84)';
    ctx.textAlign = 'center';
    const [obX, obY] = proj(132, -26.5);
    ctx.fillText('DE OUTBACK', obX, obY);

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '500', '1000'], 'km');
    return c;
  }

  function buildAusLevel3Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: 121.0, lonMax: 141.5, latMax: -17.5, latMin: -31.5 };
    const proj = makeProjector(bounds);

    const bg = ctx.createLinearGradient(0, 0, CW, CH);
    bg.addColorStop(0, '#f3d7a8');
    bg.addColorStop(0.5, '#eebc82');
    bg.addColorStop(1, '#e6ae73');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    [
      { name: 'TANAMIWOESTIJN', lon: 130.5, lat: -20.2, rx: 140, ry: 55 },
      { name: 'GIBSONWOESTIJN', lon: 125.0, lat: -24.5, rx: 130, ry: 65 },
      { name: 'SIMPSONWOESTIJN', lon: 137.4, lat: -25.4, rx: 115, ry: 72 },
      { name: 'GROTE VICTORIAWOESTIJN', lon: 127.8, lat: -29.0, rx: 175, ry: 55 }
    ].forEach((d) => {
      const [x, y] = proj(d.lon, d.lat);
      ctx.save();
      ctx.fillStyle = 'rgba(218, 125, 58, 0.25)';
      ctx.beginPath();
      ctx.ellipse(x, y, d.rx, d.ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '700 12.5px "Open Sans", sans-serif';
      ctx.fillStyle = 'rgba(128, 55, 16, 0.85)';
      ctx.textAlign = 'center';
      ctx.fillText(d.name, x, y);
      ctx.restore();
    });

    ctx.save();
    ctx.strokeStyle = 'rgba(133, 76, 38, 0.52)';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    const [m1x, m1y] = proj(131.5, -23.6);
    const [m2x, m2y] = proj(135.4, -23.7);
    ctx.beginPath(); ctx.moveTo(m1x, m1y); ctx.lineTo(m2x, m2y); ctx.stroke();
    ctx.font = 'italic 600 11.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#5c3419';
    ctx.fillText('MacDonnell Ranges', (m1x + m2x) / 2 - 42, m1y - 12);
    ctx.restore();

    [
      { name: 'Amadeusmeer (zout)', lon: 130.9, lat: -24.8, rx: 46, ry: 12 },
      { name: 'Eyremeer (Kati Thanda)', lon: 137.3, lat: -28.5, rx: 48, ry: 34 }
    ].forEach((lk) => {
      const [x, y] = proj(lk.lon, lk.lat);
      ctx.save();
      ctx.fillStyle = '#bce0f2';
      ctx.strokeStyle = '#5b99ba';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.ellipse(x, y, lk.rx, lk.ry, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = 'italic 600 11px "Open Sans", sans-serif';
      ctx.fillStyle = '#1f5a7a';
      ctx.textAlign = 'center';
      ctx.fillText(lk.name, x, y + lk.ry + 14);
      ctx.restore();
    });

    ctx.save();
    ctx.strokeStyle = 'rgba(145, 72, 92, 0.72)';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([8, 5]);
    const [x129, yTop] = proj(129, -17.5);
    const [, yBot] = proj(129, -31.5);
    const [x138] = proj(138, -17.5);
    const [, y26] = proj(129, -26);
    ctx.beginPath(); ctx.moveTo(x129, yTop); ctx.lineTo(x129, yBot); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x129, y26); ctx.lineTo(CW, y26); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x138, yTop); ctx.lineTo(x138, y26); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    const [, capY] = proj(133, -23.5);
    ctx.save();
    ctx.strokeStyle = '#d95700';
    ctx.lineWidth = 2.6;
    ctx.setLineDash([9, 5]);
    ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 12px "Open Sans", sans-serif';
    ctx.fillStyle = '#9a3412';
    ctx.fillText('Steenbokskeerkring · 23,5° ZB', 16, capY - 8);
    ctx.restore();

    const stuartPts = [
      [133.5, -17.5], [134.19, -19.65], [133.88, -23.70], [133.20, -25.18],
      [133.25, -26.0], [134.75, -29.01], [135.8, -31.5]
    ].map(([lon, lat]) => proj(lon, lat));
    drawRoadPolyline(ctx, stuartPts, 3.6, '#e5a00d', '#ffffff');

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(...proj(133.20, -25.18));
    ctx.lineTo(...proj(131.03, -25.34));
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    const [hwX, hwY] = proj(134.0, -21.6);
    ctx.fillStyle = '#7c2d12';
    ctx.font = '700 11.5px "Open Sans", sans-serif';
    ctx.fillText('Stuart Highway (A87)', hwX + 10, hwY);
    ctx.restore();

    [
      { name: 'Alice Springs', lon: 133.88, lat: -23.70, major: true },
      { name: 'Uluru (Ayers Rock)', lon: 131.03, lat: -25.34, landmark: true },
      { name: 'Tennant Creek', lon: 134.19, lat: -19.65 },
      { name: 'Coober Pedy', lon: 134.75, lat: -29.01 }
    ].forEach((s) => {
      const [x, y] = proj(s.lon, s.lat);
      ctx.beginPath();
      ctx.arc(x, y, s.major ? 7 : s.landmark ? 6.5 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = s.landmark ? '#c2410c' : s.major ? '#dc2626' : '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = s.major || s.landmark ? '#ffffff' : '#142421';
      ctx.stroke();
      drawMapLabel(ctx, s.name, x + 11, y + 2, {
        font: s.major || s.landmark ? '700 13.5px "Open Sans", sans-serif' : '600 12px "Open Sans", sans-serif'
      });
    });

    const insetX = CW * 0.72, insetY = CH * 0.64, insetW = CW * 0.24, insetH = CH * 0.26;
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.beginPath(); ctx.roundRect(insetX, insetY, insetW, insetH, 8); ctx.fill();
    ctx.fillStyle = '#a3d5f0';
    ctx.fillRect(insetX + 8, insetY + 26, insetW - 16, insetH - 54);
    ctx.fillStyle = '#f2b7ba';
    ctx.fillRect(insetX + 8, insetY + 62, insetW - 16, insetH - 90);
    ctx.fillStyle = '#b9dc9e';
    ctx.fillRect(insetX + insetW * 0.56, insetY + 56, insetW * 0.34, insetH - 84);
    ctx.fillStyle = '#142421';
    ctx.font = '700 11.5px "Open Sans", sans-serif';
    ctx.fillText('Volgende stap (Lokaal):', insetX + 10, insetY + 17);
    ctx.fillStyle = '#0f5143';
    ctx.font = '700 11px "Open Sans", sans-serif';
    ctx.fillText('Sydney Centrum · 1 : 25.000', insetX + 10, insetY + insetH - 10);
    ctx.restore();

    drawScaleBar(ctx, 255, CH - 24, 150, ['0', '200', '400'], 'km');
    return c;
  }

  function buildAusLevel4Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#f6f3eb';
    ctx.fillRect(0, 0, CW, CH);

    ctx.save();
    ctx.fillStyle = '#9ed2ef';
    ctx.strokeStyle = '#539ac2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(CW, 0); ctx.lineTo(CW, 240);
    ctx.lineTo(840, 240); ctx.lineTo(825, 315); ctx.lineTo(775, 315); ctx.lineTo(760, 225);
    ctx.lineTo(705, 198); ctx.lineTo(660, 268); ctx.lineTo(590, 265);
    ctx.lineTo(575, 160); ctx.lineTo(540, 156);
    ctx.lineTo(530, 248); ctx.lineTo(445, 250);
    ctx.lineTo(430, 148); ctx.lineTo(355, 146); ctx.lineTo(300, 195);
    ctx.lineTo(255, 235); ctx.lineTo(240, 560); ctx.lineTo(138, 560); ctx.lineTo(132, 235);
    ctx.lineTo(0, 215);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#216999';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(490, 246); ctx.quadraticCurveTo(500, 110, 680, 65); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(480, 246); ctx.quadraticCurveTo(440, 105, 210, 82); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    [
      { x: 585, y: 270, w: 175, h: 145 },
      { x: 540, y: 425, w: 105, h: 165 },
      { x: 675, y: 418, w: 120, h: 115 },
      { x: 376, y: 318, w: 46, h: 52 },
      { x: 258, y: 225, w: 48, h: 115 }
    ].forEach((p) => {
      ctx.save();
      ctx.fillStyle = '#c5e2a8';
      ctx.strokeStyle = '#7ba863';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7bb05c';
      for (let bx = p.x + 12; bx < p.x + p.w - 10; bx += 22) {
        for (let by = p.y + 14; by < p.y + p.h - 10; by += 22) {
          ctx.beginPath(); ctx.arc(bx + ((by * 7) % 7), by, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    });

    ctx.save();
    ctx.fillStyle = '#f2b7b7';
    ctx.strokeStyle = '#cc7d7d';
    ctx.lineWidth = 1;
    const cols = [278, 326, 374, 428, 480];
    const rows = [265, 315, 368, 422, 476, 532];
    cols.forEach((bx, ci) => {
      rows.forEach((by, ri) => {
        if (ci === 2 && ri === 1) return;
        if (ci === 0 && ri < 2) return;
        const bw = 37, bh = 40;
        ctx.fillRect(bx, by, bw * 0.48, bh * 0.52); ctx.strokeRect(bx, by, bw * 0.48, bh * 0.52);
        ctx.fillRect(bx + bw * 0.54, by, bw * 0.46, bh * 0.44); ctx.strokeRect(bx + bw * 0.54, by, bw * 0.46, bh * 0.44);
        ctx.fillRect(bx, by + bh * 0.58, bw * 0.58, bh * 0.42); ctx.strokeRect(bx, by + bh * 0.58, bw * 0.58, bh * 0.42);
        ctx.fillRect(bx + bw * 0.64, by + bh * 0.50, bw * 0.36, bh * 0.50); ctx.strokeRect(bx + bw * 0.64, by + bh * 0.50, bw * 0.36, bh * 0.50);
      });
    });
    [
      [340, 175, 40, 26], [388, 175, 36, 32], [322, 212, 44, 34], [374, 214, 46, 28],
      [32, 250, 78, 46], [32, 310, 78, 52], [32, 378, 78, 56], [32, 452, 78, 60],
      [820, 335, 95, 42], [820, 392, 95, 48], [820, 456, 95, 52], [820, 522, 95, 56],
      [668, 548, 118, 44]
    ].forEach(([x, y, w, h]) => {
      ctx.fillRect(x, y, w * 0.47, h); ctx.strokeRect(x, y, w * 0.47, h);
      ctx.fillRect(x + w * 0.53, y, w * 0.47, h); ctx.strokeRect(x + w * 0.53, y, w * 0.47, h);
    });
    ctx.restore();

    drawRoadPolyline(ctx, [[420, 252], [420, 610]], 8, '#fff7d6', '#b89f5d');
    drawRoadPolyline(ctx, [[472, 252], [472, 610]], 6.5);
    drawRoadPolyline(ctx, [[528, 252], [528, 610]], 7, '#fff7d6', '#b89f5d');
    drawRoadPolyline(ctx, [[574, 245], [574, 425]], 6.5);
    drawRoadPolyline(ctx, [[265, 307], [574, 307]], 6.5);
    drawRoadPolyline(ctx, [[265, 360], [574, 360]], 6);
    drawRoadPolyline(ctx, [[265, 414], [655, 414]], 7, '#fff7d6', '#b89f5d');
    drawRoadPolyline(ctx, [[265, 468], [805, 468]], 7.5, '#fff7d6', '#b89f5d');
    drawRoadPolyline(ctx, [[265, 524], [655, 524]], 6);
    drawRoadPolyline(ctx, [[420, 0], [412, 165], [405, 255]], 13, '#fde08d', '#9a6b16');

    ctx.save();
    ctx.strokeStyle = '#0f5143';
    ctx.lineWidth = 2.4;
    ctx.setLineDash([7, 4]);
    ctx.beginPath(); ctx.moveTo(492, 256); ctx.lineTo(420, 256); ctx.lineTo(420, 605); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    [
      { name: 'Sydney Opera House', x: 545, y: 162, w: 30, h: 32, lx: 586, ly: 174 },
      { name: 'Town Hall (Stadhuis)', x: 382, y: 478, w: 30, h: 24, lx: 300, ly: 492 },
      { name: 'Sydney Tower Eye', x: 444, y: 424, w: 20, h: 20, lx: 432, ly: 454 },
      { name: 'Art Gallery NSW', x: 702, y: 432, w: 34, h: 22, lx: 742, ly: 446 },
      { name: 'Station Circular Quay', x: 454, y: 245, w: 66, h: 14, lx: 486, ly: 236, station: true }
    ].forEach((lm) => {
      ctx.save();
      ctx.fillStyle = lm.station ? '#5c6664' : '#dc3522';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(lm.x, lm.y, lm.w, lm.h, 3); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawMapLabel(ctx, lm.name, lm.lx, lm.ly, {
        font: '700 11.5px "Open Sans", sans-serif',
        align: lm.station ? 'center' : 'left'
      });
    });

    ctx.save();
    ctx.font = 'italic 700 16px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#1c5a82';
    ctx.textAlign = 'center';
    ctx.fillText('SYDNEY HARBOUR', 680, 96);
    ctx.font = 'italic 600 12.5px "Playfair Display", Georgia, serif';
    ctx.fillText('Darling', 190, 385);
    ctx.fillText('Harbour', 190, 402);

    drawMapLabel(ctx, 'Sydney Harbour Bridge', 322, 92, { font: '700 11.5px "Open Sans", sans-serif', align: 'center', color: '#5c3b08' });
    ctx.font = 'italic 700 12px "Open Sans", sans-serif';
    ctx.fillStyle = '#255222';
    ctx.fillText('Royal Botanic', 672, 336);
    ctx.fillText('Garden', 672, 352);
    ctx.fillText('Hyde Park', 592, 512);

    ctx.font = '600 10.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#33413d';
    ctx.textAlign = 'left';
    ctx.fillText('Bridge Street', 310, 303);
    ctx.fillText('Park Street', 548, 464);

    ctx.save();
    ctx.translate(416, 420); ctx.rotate(-Math.PI / 2);
    ctx.font = '700 10.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#0f5143';
    ctx.fillText('George Street (Tramlijn)', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(469, 398); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#33413d';
    ctx.fillText('Pitt Street', 0, 0);
    ctx.restore();
    ctx.restore();

    drawScaleBar(ctx, 255, CH - 24, 150, ['0', '200', '400', '600'], 'm');
    return c;
  }

  // ==========================================================================
  // 4. NEDERLAND-REEKS CANVASSEN (0..5 — VLOEIEND VAN WERELDBOL NAAR UTRECHT)
  // ==========================================================================

  /** Niveau 1: Continentaal — Europa (ca. 1 : 25.000.000) */
  function buildNlLevel1Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: -13, lonMax: 39, latMax: 66, latMin: 36 };
    const proj = makeProjector(bounds);

    const bg = ctx.createLinearGradient(0, 0, CW, CH);
    bg.addColorStop(0, '#b2daf2');
    bg.addColorStop(1, '#8ec3e6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    // Gradenraster
    ctx.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx.lineWidth = 1;
    for (let lon = -10; lon <= 35; lon += 10) {
      const [x] = proj(lon, 50);
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, CH); ctx.stroke();
    }
    for (let lat = 40; lat <= 60; lat += 10) {
      const [, y] = proj(10, lat);
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(CW, y); ctx.stroke();
    }

    drawWorldSubregion(ctx, bounds, null, '#d4e4c1');

    // Nulmeridiaan (0° lengte, langs Londen/Greenwich)
    const [x0] = proj(0, 50);
    ctx.save();
    ctx.strokeStyle = 'rgba(29, 111, 184, 0.78)';
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, CH); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '700 11px "Open Sans", sans-serif';
    ctx.fillStyle = '#1d6fb8';
    ctx.fillText('Nulmeridiaan (0°)', x0 + 6, 62);
    ctx.restore();

    // Accentueer Nederland op de Europakaart
    const nlPoly = [[3.4, 51.4], [4.7, 52.9], [6.2, 53.4], [7.2, 53.2], [7.0, 52.2], [6.1, 51.8], [5.9, 50.8], [4.2, 51.4]];
    ctx.save();
    ctx.beginPath();
    nlPoly.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = '#f29c60';
    ctx.fill();
    ctx.strokeStyle = '#9c360b';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // Zee- en landenlabels
    ctx.save();
    ctx.font = 'italic 600 14px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#1e5c85';
    ctx.textAlign = 'center';
    [
      ['ATLANTISCHE OCEAAN', -7.5, 48.5],
      ['NOORDZEE', 2.8, 56.2],
      ['MIDDELLANDSE ZEE', 14.5, 38.2],
      ['OOSTZEE', 19.5, 57.5]
    ].forEach(([t, lon, lat]) => {
      const [x, y] = proj(lon, lat);
      ctx.fillText(t, x, y);
    });
    ctx.restore();

    [
      ['NEDERLAND', 5.3, 52.2, '#8a2b07'],
      ['Ver. Koninkrijk', -2.5, 54.5, '#2b423b'],
      ['Frankrijk', 2.2, 46.8, '#2b423b'],
      ['Duitsland', 10.6, 51.1, '#2b423b'],
      ['Spanje', -3.8, 40.3, '#2b423b'],
      ['Italië', 12.6, 43.2, '#2b423b'],
      ['Polen', 19.4, 52.1, '#2b423b'],
      ['Zweden', 15.8, 61.5, '#2b423b']
    ].forEach(([t, lon, lat, col]) => {
      const [x, y] = proj(lon, lat);
      drawMapLabel(ctx, t, x, y, {
        font: t === 'NEDERLAND' ? '700 13.5px "Open Sans", sans-serif' : '600 12px "Open Sans", sans-serif',
        align: 'center',
        color: col
      });
    });

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '400', '800'], 'km');
    return c;
  }

  /** Niveau 2: Nationaal — Nederland (1 : 3.000.000) */
  function buildNlLevel2Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: 2.2, lonMax: 7.9, latMax: 53.78, latMin: 50.58 };
    const proj = makeProjector(bounds);

    // Noordzee
    const bg = ctx.createLinearGradient(0, 0, CW, CH);
    bg.addColorStop(0, '#b9dff5');
    bg.addColorStop(1, '#9ccde9');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, CW, CH);

    // Achtergrond vasteland (België & Duitsland lichtgeel-groen)
    const europeBg = [
      [2.2, 51.1], [3.3, 51.35], [3.95, 51.95], [4.65, 52.5], [4.75, 52.95],
      [5.4, 53.25], [6.2, 53.4], [7.1, 53.35], [7.9, 53.65], [7.9, 50.58], [2.2, 50.58]
    ];
    ctx.beginPath();
    europeBg.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = '#ececd2';
    ctx.fill();

    // Exact herkenbare omtrek van Nederland (grasland + landbouw + zandgronden)
    const nlMain = [
      [3.37, 51.38], [3.56, 51.57], [3.85, 51.82], [4.10, 51.98], [4.38, 52.16],
      [4.60, 52.48], [4.73, 52.96], [5.12, 52.92], [5.40, 53.18], [5.95, 53.38],
      [6.82, 53.45], [7.21, 53.24], [7.09, 52.84], [6.72, 52.63], [7.07, 52.32],
      [6.74, 51.92], [6.08, 51.85], [6.22, 51.40], [6.07, 51.12], [5.96, 50.76],
      [5.68, 50.76], [5.72, 51.15], [5.42, 51.28], [4.95, 51.45], [4.35, 51.42],
      [4.05, 51.23], [3.37, 51.26]
    ];
    ctx.save();
    ctx.beginPath();
    nlMain.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = '#d3e5ac';
    ctx.fill();

    // Veluwe & Utrechtse Heuvelrug bosgroen (binnen clip)
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#a8cf83';
    const [vx, vy] = proj(5.78, 52.22);
    ctx.beginPath(); ctx.ellipse(vx, vy, 44, 54, -0.15, 0, Math.PI * 2); ctx.fill();
    const [hx, hy] = proj(5.32, 52.08);
    ctx.beginPath(); ctx.ellipse(hx, hy, 26, 15, 0.55, 0, Math.PI * 2); ctx.fill();
    const [bx, by] = proj(5.6, 51.55);
    ctx.fillStyle = '#e7e2b9';
    ctx.beginPath(); ctx.ellipse(bx, by, 95, 55, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Roze landsgrens van Nederland (pad opnieuw opbouwen na clip-ellipsen!)
    ctx.beginPath();
    nlMain.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.strokeStyle = '#cf6d93';
    ctx.lineWidth = 3.2;
    ctx.stroke();
    ctx.restore();

    // IJsselmeer, Markermeer & Flevoland
    ctx.save();
    ctx.fillStyle = '#a6d6f0';
    ctx.strokeStyle = '#5c9ec4';
    ctx.lineWidth = 1.4;
    const ijsselmeer = [
      [5.05, 52.94], [5.38, 53.08], [5.72, 52.84], [5.95, 52.62],
      [5.52, 52.27], [5.05, 52.36], [4.98, 52.68]
    ];
    ctx.beginPath();
    ijsselmeer.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Flevoland polder
    const flevo = [[5.22, 52.34], [5.48, 52.54], [5.88, 52.73], [5.96, 52.62], [5.68, 52.36], [5.38, 52.27]];
    ctx.beginPath();
    flevo.forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = '#dce7b5';
    ctx.fill(); ctx.stroke();

    // Waddeneilanden
    [
      [4.82, 53.08, 16, 6, -0.6],
      [5.06, 53.28, 14, 4, -0.3],
      [5.35, 53.40, 20, 5, -0.2],
      [5.75, 53.45, 18, 4.5, -0.1],
      [6.18, 53.49, 12, 4, -0.1]
    ].forEach(([lon, lat, rx, ry, rot]) => {
      const [x, y] = proj(lon, lat);
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
      ctx.fillStyle = '#e7e2b9'; ctx.fill(); ctx.strokeStyle = '#739988'; ctx.lineWidth = 1; ctx.stroke();
    });
    ctx.restore();

    // Grote rivieren: Rijn/Lek/Waal, Maas, IJssel
    ctx.save();
    ctx.strokeStyle = '#3c8fc4';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    [
      [[7.2, 51.65], [6.1, 51.86], [5.65, 51.96], [5.15, 51.98], [4.55, 51.92], [4.1, 51.98]], // Rijn-Lek
      [[6.05, 51.86], [5.85, 51.84], [5.25, 51.82], [4.65, 51.84], [4.15, 51.85]],              // Waal
      [[5.70, 50.85], [5.95, 51.18], [6.16, 51.37], [5.78, 51.78], [5.28, 51.76], [4.75, 51.73]], // Maas
      [[6.05, 51.95], [6.20, 52.20], [6.08, 52.52], [5.88, 52.58]]                                // IJssel
    ].forEach((riv) => {
      ctx.beginPath();
      riv.forEach(([lon, lat], i) => {
        const [x, y] = proj(lon, lat);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
    ctx.restore();

    // Hoofdwegen / Autosnelwegen (geel met grijze rand)
    [
      [[4.90, 52.37], [5.12, 52.09], [5.30, 51.69], [5.47, 51.44], [5.69, 50.85]], // A2
      [[4.31, 52.07], [4.80, 52.08], [5.12, 52.09], [5.90, 51.98], [6.4, 51.90]],  // A12
      [[4.90, 52.37], [5.39, 52.16], [6.09, 52.51], [6.56, 53.22]],                // A1/A28
      [[4.90, 52.37], [4.48, 51.92], [4.77, 51.59], [5.47, 51.44]],                // A4/A16/A58
      [[5.39, 52.16], [6.2, 52.25], [6.89, 52.22]]                                 // A1 oost
    ].forEach((pts) => {
      drawRoadPolyline(ctx, pts.map(([lo, la]) => proj(lo, la)), 2.8, '#f6d155', '#877640');
    });

    // Steden als rode stippen (op 1:3.000.000 is Utrecht één rode stip!)
    [
      { name: 'Amsterdam', lon: 4.90, lat: 52.37, dx: -74, dy: -6, major: true },
      { name: 'Utrecht', lon: 5.12, lat: 52.09, dx: -56, dy: 12, utrecht: true },
      { name: 'Rotterdam', lon: 4.48, lat: 51.92, dx: -76, dy: 6, major: true },
      { name: 'Den Haag', lon: 4.31, lat: 52.07, dx: -74, dy: -4 },
      { name: 'Amersfoort', lon: 5.39, lat: 52.16, dx: 9, dy: -2 },
      { name: 'Groningen', lon: 6.56, lat: 53.22, dx: 10, dy: -2 },
      { name: 'Zwolle', lon: 6.09, lat: 52.51, dx: 9, dy: -2 },
      { name: 'Arnhem', lon: 5.91, lat: 51.98, dx: 9, dy: -2 },
      { name: 'Enschede', lon: 6.89, lat: 52.22, dx: -16, dy: 16 },
      { name: 'Eindhoven', lon: 5.47, lat: 51.44, dx: 9, dy: 4 },
      { name: 'Breda', lon: 4.77, lat: 51.59, dx: -44, dy: 4 },
      { name: 'Maastricht', lon: 5.69, lat: 50.85, dx: -74, dy: 2 }
    ].forEach((st) => {
      const [x, y] = proj(st.lon, st.lat);
      ctx.beginPath();
      ctx.arc(x, y, st.utrecht ? 7 : st.major ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = st.utrecht ? '#e85b22' : '#dc2626';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      drawMapLabel(ctx, st.name, x + st.dx, y + st.dy, {
        font: st.utrecht || st.major ? '700 13px "Open Sans", sans-serif' : '600 11.5px "Open Sans", sans-serif',
        color: st.utrecht ? '#9c2d09' : '#142421'
      });
    });

    // Water- & buurlandlabels
    ctx.save();
    ctx.font = 'italic 700 17px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#1e608a';
    ctx.textAlign = 'center';
    ctx.fillText('N O O R D Z E E', ...proj(3.05, 52.75));
    ctx.font = 'italic 600 12.5px "Playfair Display", Georgia, serif';
    ctx.fillText('Waddenzee', ...proj(5.55, 53.30));
    ctx.fillText('IJsselmeer', ...proj(5.28, 52.78));
    ctx.font = '700 15px "Open Sans", sans-serif';
    ctx.fillStyle = 'rgba(72, 84, 72, 0.65)';
    ctx.fillText('B E L G I Ë', ...proj(4.3, 50.95));
    ctx.fillText('D U I T S L A N D', ...proj(7.35, 51.85));
    ctx.restore();

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '25', '50', '75'], 'km');
    return c;
  }

  /** Niveau 3: Regionaal — Provincie Utrecht (1 : 500.000) */
  function buildNlLevel3Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');
    const bounds = { lonMin: 4.72, lonMax: 5.66, latMax: 52.32, latMin: 51.89 };
    const proj = makeProjector(bounds);

    // Grasland / polders
    ctx.fillStyle = '#dbeab4';
    ctx.fillRect(0, 0, CW, CH);

    // Utrechtse Heuvelrug (bosgroen diagonaal van noordwest naar zuidoost)
    ctx.save();
    ctx.fillStyle = '#a4ce7c';
    ctx.beginPath();
    [
      [5.18, 52.27], [5.33, 52.21], [5.48, 52.08], [5.62, 51.99],
      [5.54, 51.95], [5.36, 52.02], [5.22, 52.12], [5.14, 52.21]
    ].forEach(([lon, lat], i) => {
      const [x, y] = proj(lon, lat);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();

    // Het Gooi (bos & heide)
    const [gx, gy] = proj(5.19, 52.24);
    ctx.beginPath(); ctx.ellipse(gx, gy, 58, 36, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Water: Gooimeer, Loosdrechtse Plassen, Vinkeveense Plassen, Lek, Amsterdam-Rijnkanaal
    ctx.save();
    ctx.fillStyle = '#a3d5f0';
    ctx.strokeStyle = '#539ac2';
    ctx.lineWidth = 1.6;
    // Gooimeer / Eemmeer noordoost
    ctx.beginPath();
    [[5.14, 52.32], [5.48, 52.32], [5.42, 52.25], [5.25, 52.29], [5.14, 52.30]].forEach(([lo, la], i) => {
      const [x, y] = proj(lo, la);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Loosdrechtse & Vinkeveense Plassen
    [
      [5.06, 52.20, 38, 20],
      [4.95, 52.22, 26, 16]
    ].forEach(([lon, lat, rx, ry]) => {
      const [x, y] = proj(lon, lat);
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Lek / Nederrijn (zuid)
    ctx.strokeStyle = '#4799cc';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    [[4.72, 51.94], [4.90, 51.96], [5.10, 52.00], [5.24, 51.98], [5.38, 51.97], [5.66, 51.95]].forEach(([lo, la], i) => {
      const [x, y] = proj(lo, la);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Amsterdam-Rijnkanaal
    ctx.strokeStyle = '#3b8ec4';
    ctx.lineWidth = 4;
    ctx.beginPath();
    [[4.97, 52.32], [5.03, 52.16], [5.08, 52.09], [5.15, 52.01], [5.35, 51.96]].forEach(([lo, la], i) => {
      const [x, y] = proj(lo, la);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.restore();

    // Roze provinciegrens Utrecht
    ctx.save();
    ctx.strokeStyle = 'rgba(209, 98, 146, 0.72)';
    ctx.lineWidth = 3.5;
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    [
      [4.88, 52.27], [5.05, 52.24], [5.22, 52.24], [5.46, 52.23], [5.58, 52.10],
      [5.62, 51.98], [5.35, 51.96], [5.08, 51.98], [4.84, 51.97], [4.82, 52.12], [4.88, 52.27]
    ].forEach(([lo, la], i) => {
      const [x, y] = proj(lo, la);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    // Bebouwde kernen (roze vlekken voor grotere plaatsen)
    [
      [5.12, 52.09, 44, 34], // Utrecht
      [5.39, 52.16, 30, 22], // Amersfoort
      [5.17, 52.22, 24, 18], // Hilversum
      [5.24, 52.09, 22, 14], // Zeist
      [5.08, 52.03, 20, 14], // Nieuwegein
      [5.17, 52.03, 18, 12], // Houten
      [4.88, 52.08, 16, 12], // Woerden
      [5.30, 52.17, 16, 11]  // Soest
    ].forEach(([lon, lat, rx, ry]) => {
      const [x, y] = proj(lon, lat);
      ctx.fillStyle = '#efb3b3';
      ctx.strokeStyle = '#cf8585';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Autosnelwegen A2, A12, A27, A28 (geschikt voor autoroute!)
    [
      [[4.97, 52.32], [5.04, 52.15], [5.07, 52.06], [5.10, 51.97], [5.12, 51.89]], // A2
      [[4.72, 52.06], [4.95, 52.06], [5.10, 52.06], [5.30, 52.05], [5.66, 52.02]], // A12
      [[5.22, 52.32], [5.16, 52.14], [5.14, 52.06], [5.09, 51.97], [5.01, 51.89]], // A27
      [[5.15, 52.09], [5.28, 52.12], [5.40, 52.16], [5.58, 52.26]]                 // A28
    ].forEach((pts) => {
      drawRoadPolyline(ctx, pts.map(([lo, la]) => proj(lo, la)), 4.2, '#f7d55c', '#8a7632');
    });

    // Spoorwegen
    [
      [[4.98, 52.32], [5.11, 52.09], [5.38, 52.16], [5.64, 52.22]],
      [[4.75, 52.09], [5.11, 52.09], [5.24, 52.07], [5.62, 52.02]],
      [[5.11, 52.09], [5.17, 52.02], [5.25, 51.90]]
    ].forEach((pts) => {
      drawRailway(ctx, pts.map(([lo, la]) => proj(lo, la)), 2.6);
    });

    // Grote plaatsen + kleine plaatsen als stippen!
    [
      { name: 'Utrecht', lon: 5.12, lat: 52.09, major: true, dx: 0, dy: -22 },
      { name: 'Amersfoort', lon: 5.39, lat: 52.16, major: true, dx: 12, dy: 0 },
      { name: 'Hilversum', lon: 5.17, lat: 52.22, dx: 10, dy: 0 },
      { name: 'Zeist', lon: 5.24, lat: 52.09, dx: 10, dy: 2 },
      { name: 'Nieuwegein', lon: 5.08, lat: 52.03, dx: -76, dy: 3 },
      { name: 'Houten', lon: 5.17, lat: 52.03, dx: 10, dy: 3 },
      { name: 'Woerden', lon: 4.88, lat: 52.08, dx: -60, dy: 2 },
      { name: 'Maarssen', lon: 5.04, lat: 52.14, small: true, dx: -64, dy: -4 },
      { name: 'Bilthoven', lon: 5.20, lat: 52.13, small: true, dx: 8, dy: -4 },
      { name: 'Soest', lon: 5.30, lat: 52.17, small: true, dx: -40, dy: -8 },
      { name: 'Doorn', lon: 5.35, lat: 52.03, small: true, dx: 8, dy: 4 },
      { name: 'Vianen', lon: 5.09, lat: 51.99, small: true, dx: -48, dy: 8 },
      { name: 'Breukelen', lon: 5.00, lat: 52.17, small: true, dx: -68, dy: 0 },
      { name: 'Wijk bij Duurstede', lon: 5.34, lat: 51.97, small: true, dx: 8, dy: 4 }
    ].forEach((pl) => {
      const [x, y] = proj(pl.lon, pl.lat);
      ctx.beginPath();
      ctx.arc(x, y, pl.major ? 6 : pl.small ? 3.8 : 4.6, 0, Math.PI * 2);
      ctx.fillStyle = pl.major ? '#dc2626' : pl.small ? '#ffffff' : '#e0584c';
      ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = pl.small ? '#142421' : '#ffffff';
      ctx.stroke();
      drawMapLabel(ctx, pl.name, x + pl.dx, y + pl.dy, {
        font: pl.major ? '700 13.5px "Open Sans", sans-serif' : pl.small ? '600 11px "Open Sans", sans-serif' : '700 12px "Open Sans", sans-serif'
      });
    });

    // Snelweg-schildjes (A2, A12, A27, A28)
    [
      ['A2', 5.00, 52.23],
      ['A12', 4.82, 52.06],
      ['A27', 5.18, 52.26],
      ['A28', 5.32, 52.13]
    ].forEach(([nr, lon, lat]) => {
      const [x, y] = proj(lon, lat);
      ctx.save();
      ctx.fillStyle = '#c83424';
      ctx.beginPath(); ctx.roundRect(x - 14, y - 9, 28, 18, 4); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 10.5px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(nr, x, y + 0.5);
      ctx.restore();
    });

    ctx.save();
    ctx.font = 'italic 700 13px "Open Sans", sans-serif';
    ctx.fillStyle = '#2d5c28';
    ctx.translate(...proj(5.38, 52.08));
    ctx.rotate(0.55);
    ctx.fillText('Utrechtse Heuvelrug', -56, 0);
    ctx.restore();

    ctx.save();
    ctx.font = 'italic 600 11.5px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#1e5e87';
    ctx.fillText('Lek', ...proj(5.01, 51.99));
    ctx.fillText('Loosdrechtse Plassen', ...proj(4.99, 52.20));
    ctx.restore();

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '2', '4', '6', '8', '10'], 'km');
    return c;
  }

  /** Niveau 4: Lokaal (stad) — Utrecht Overzicht (1 : 100.000 — GEGENERALISEERD!) */
  function buildNlLevel4Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');

    // Groen buitengebied (grasland + parken)
    ctx.fillStyle = '#d3e7ad';
    ctx.fillRect(0, 0, CW, CH);

    // Bos bij De Bilt / Amelisweerd (oost)
    ctx.fillStyle = '#a4ce7c';
    ctx.beginPath(); ctx.roundRect(745, 220, 195, 235, 36); ctx.fill();
    ctx.beginPath(); ctx.roundRect(695, 50, 210, 145, 30); ctx.fill();

    // EGALE GEKLEURDE WIJKVLAKKEN (Generalisatie: geen losse gebouwen, geen straatnamen!)
    ctx.save();
    ctx.fillStyle = '#efb3b5';
    ctx.strokeStyle = '#d18d91';
    ctx.lineWidth = 1.4;
    const wijken = [
      { name: 'Overvecht', x: 355, y: 65, w: 225, h: 118 },
      { name: 'Zuilen', x: 255, y: 155, w: 125, h: 108 },
      { name: 'Tuinwijk', x: 430, y: 192, w: 145, h: 78 },
      { name: 'Wittevrouwen', x: 540, y: 242, w: 130, h: 112 },
      { name: 'Centrum', x: 398, y: 274, w: 148, h: 138 },
      { name: 'Lombok', x: 300, y: 286, w: 94, h: 98 },
      { name: 'Kanaleneiland', x: 272, y: 398, w: 122, h: 116 },
      { name: 'Hoograven', x: 422, y: 426, w: 132, h: 112 },
      { name: 'Lunetten', x: 562, y: 428, w: 118, h: 112 },
      { name: 'De Uithof', x: 705, y: 295, w: 138, h: 92 },
      { name: 'Leidsche Rijn', x: 42, y: 245, w: 155, h: 168 },
      { name: 'De Bilt', x: 758, y: 128, w: 150, h: 96 },
      { name: 'Maarssen', x: 48, y: 22, w: 145, h: 82 },
      { name: 'Nieuwegein', x: 185, y: 545, w: 190, h: 68 }
    ];
    wijken.forEach((wk) => {
      ctx.beginPath(); ctx.roundRect(wk.x, wk.y, wk.w, wk.h, 14); ctx.fill(); ctx.stroke();
    });

    // Industrieterrein Lage Weide & Oudenrijn (lichtpaars)
    ctx.fillStyle = '#c8c4df';
    ctx.strokeStyle = '#9791b8';
    [
      { name: 'Lage Weide', x: 130, y: 128, w: 112, h: 96 },
      { name: 'Oudenrijn', x: 118, y: 426, w: 108, h: 78 }
    ].forEach((ind) => {
      ctx.beginPath(); ctx.roundRect(ind.x, ind.y, ind.w, ind.h, 10); ctx.fill(); ctx.stroke();
    });
    ctx.restore();

    // Water: Amsterdam-Rijnkanaal, Merwedekanaal, Maarsseveense Plassen
    ctx.save();
    ctx.fillStyle = '#9fd3f0';
    ctx.strokeStyle = '#4e96c2';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(225, 16, 130, 56, 14); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#3f91c7';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(75, 0); ctx.lineTo(255, 255); ctx.lineTo(265, 510); ctx.lineTo(350, 620); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(392, 345); ctx.lineTo(418, 620); ctx.stroke();
    ctx.restore();

    // Ring Utrecht: A2 (west), A12 (zuid), A27 (oost), A28 (oost), N230 (noord)
    drawRoadPolyline(ctx, [[155, 0], [225, 295], [238, 620]], 7.5, '#f7d55c', '#8a7632');       // A2
    drawRoadPolyline(ctx, [[0, 495], [240, 520], [560, 540], [960, 515]], 7.5, '#f7d55c', '#8a7632'); // A12
    drawRoadPolyline(ctx, [[725, 0], [685, 285], [692, 540], [645, 620]], 7.5, '#f7d55c', '#8a7632'); // A27
    drawRoadPolyline(ctx, [[685, 295], [845, 275], [960, 255]], 7.0, '#f7d55c', '#8a7632');      // A28
    drawRoadPolyline(ctx, [[178, 128], [475, 58], [715, 76]], 5.5, '#ffffff', '#8f9894');        // N230 Noordelijke Randweg
    // Belangrijkste hoofdwegen (fiets- en doorgaande assen, geen smalle straten!)
    drawRoadPolyline(ctx, [[225, 295], [470, 325], [685, 295]], 4.5, '#ffffff', '#9aa39f');
    drawRoadPolyline(ctx, [[472, 165], [472, 540]], 4.5, '#ffffff', '#9aa39f');

    // Spoorwegen & Utrecht Centraal
    drawRailway(ctx, [[195, 0], [385, 240], [428, 345], [530, 535], [600, 620]], 3.6);
    drawRailway(ctx, [[428, 345], [620, 215], [860, 115]], 3.2);
    drawRailway(ctx, [[0, 315], [428, 345], [760, 465], [960, 540]], 3.2);

    // Utrecht Centraal blokje
    ctx.save();
    ctx.fillStyle = '#5c6664';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(410, 330, 36, 18, 4); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Wijklabels (GEEN straatnamen!)
    wijken.forEach((wk) => {
      drawMapLabel(ctx, wk.name, wk.x + wk.w / 2, wk.y + wk.h / 2, {
        font: wk.name === 'Centrum' ? '700 13px "Open Sans", sans-serif' : '600 11.5px "Open Sans", sans-serif',
        align: 'center',
        color: '#303f3b'
      });
    });
    drawMapLabel(ctx, 'Utrecht Centraal', 432, 319, { font: '700 11px "Open Sans", sans-serif', align: 'center' });
    drawMapLabel(ctx, 'Lage Weide', 186, 176, { font: '600 10.5px "Open Sans", sans-serif', align: 'center', color: '#454166' });
    drawMapLabel(ctx, 'Maarsseveense Plassen', 290, 44, { font: 'italic 600 10.5px "Open Sans", sans-serif', align: 'center', color: '#1e5e87' });

    // Snelweg-schildjes
    [
      ['A2', 202, 182],
      ['A12', 415, 534],
      ['A27', 690, 415],
      ['A28', 815, 278]
    ].forEach(([nr, x, y]) => {
      ctx.save();
      ctx.fillStyle = '#c83424';
      ctx.beginPath(); ctx.roundRect(x - 14, y - 9, 28, 18, 4); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 10.5px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(nr, x, y + 0.5);
      ctx.restore();
    });

    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '0,5', '1', '1,5', '2'], 'km');
    return c;
  }

  /** Niveau 5: Lokaal (centrum) — Utrecht Centrum (1 : 25.000 — MAXIMAAL DETAIL!) */
  function buildNlLevel5Canvas() {
    const c = document.createElement('canvas');
    c.width = CW; c.height = CH;
    const ctx = c.getContext('2d');

    // Straten-ondergrond licht zandwit
    ctx.fillStyle = '#f6f3eb';
    ctx.fillRect(0, 0, CW, CH);

    // 1. Parken (Griftpark, Park Lepelenburg, Wilhelminapark)
    [
      { name: 'Griftpark', x: 565, y: 18, w: 118, h: 72 },
      { name: 'Park Lepelenburg', x: 642, y: 292, w: 72, h: 118 },
      { name: 'Wilhelminapark', x: 842, y: 262, w: 102, h: 162 },
      { name: 'Zocherpark', x: 356, y: 165, w: 34, h: 120 }
    ].forEach((p) => {
      ctx.save();
      ctx.fillStyle = '#c4e2a6';
      ctx.strokeStyle = '#7ba863';
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 10); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7bb05c';
      for (let bx = p.x + 12; bx < p.x + p.w - 10; bx += 22) {
        for (let by = p.y + 14; by < p.y + p.h - 10; by += 22) {
          ctx.beginPath(); ctx.arc(bx + ((by * 5) % 6), by, 3, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.restore();
    });

    // 2. Grachten & Singels (Oudegracht, Nieuwegracht, Stadsbuitengracht, Merwedekanaal)
    ctx.save();
    ctx.strokeStyle = '#8cc9ea';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Stadsbuitengracht (Singel-ring om het oude centrum)
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(395, 118);
    ctx.quadraticCurveTo(515, 78, 635, 138);
    ctx.quadraticCurveTo(685, 255, 652, 415);
    ctx.quadraticCurveTo(595, 495, 515, 492);
    ctx.quadraticCurveTo(425, 488, 382, 395);
    ctx.quadraticCurveTo(352, 265, 395, 118);
    ctx.stroke();

    // Oudegracht (dwars door het centrum van noord naar zuid!)
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(458, 0); ctx.lineTo(476, 155); ctx.lineTo(506, 285); ctx.lineTo(536, 485); ctx.lineTo(512, 620);
    ctx.stroke();

    // Nieuwegracht (oostelijke binnensingel)
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(575, 195); ctx.lineTo(605, 315); ctx.lineTo(615, 465);
    ctx.stroke();

    // Merwedekanaal (zuidwest)
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(45, 365); ctx.lineTo(225, 620);
    ctx.stroke();

    // Dunner blauw randje langs grachten
    ctx.strokeStyle = '#539ac2';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(458, 0); ctx.lineTo(476, 155); ctx.lineTo(506, 285); ctx.lineTo(536, 485); ctx.lineTo(512, 620);
    ctx.stroke();
    ctx.restore();

    // 3. AFZONDERLIJKE GEBOUWEN & SMALLE STRATEN (duidelijk contrast met 1 : 100.000!)
    ctx.save();
    ctx.fillStyle = '#f2b7b7';
    ctx.strokeStyle = '#c97878';
    ctx.lineWidth = 1;

    const drawBuildingCluster = (x, y, w, h) => {
      const gap = 3;
      const w1 = w * 0.46;
      const h1 = h * 0.48;
      ctx.fillRect(x, y, w1, h1); ctx.strokeRect(x, y, w1, h1);
      ctx.fillRect(x + w1 + gap, y, w - w1 - gap, h * 0.42); ctx.strokeRect(x + w1 + gap, y, w - w1 - gap, h * 0.42);
      ctx.fillRect(x, y + h1 + gap, w * 0.56, h - h1 - gap); ctx.strokeRect(x, y + h1 + gap, w * 0.56, h - h1 - gap);
      ctx.fillRect(x + w * 0.56 + gap, y + h * 0.42 + gap, w * 0.44 - gap, h * 0.58 - gap);
      ctx.strokeRect(x + w * 0.56 + gap, y + h * 0.42 + gap, w * 0.44 - gap, h * 0.58 - gap);
    };

    // Binnenstad bouwblokjes (tussen Singel en Oudegracht/Nieuwegracht)
    [
      [410, 148, 52, 42], [492, 134, 58, 42], [560, 136, 56, 42],
      [412, 206, 56, 44], [516, 202, 48, 46],
      [418, 268, 66, 44], [526, 268, 58, 46],
      [430, 330, 62, 46], [534, 332, 58, 46],
      [442, 394, 66, 44], [542, 396, 56, 44],
      // Buitenwijken (Wittevrouwen, Oudwijk, Lombok, Sterrenwijk)
      [698, 92, 68, 46], [782, 92, 72, 46], [868, 92, 68, 46],
      [698, 152, 68, 44], [782, 152, 72, 44], [868, 152, 68, 44],
      [735, 212, 78, 40], [826, 212, 94, 40],
      [742, 442, 72, 48], [828, 442, 78, 48],
      [602, 514, 72, 48], [692, 514, 74, 48], [782, 514, 76, 48],
      [38, 118, 86, 48], [38, 182, 86, 48], [38, 246, 86, 48],
      [255, 512, 84, 50], [358, 522, 82, 50]
    ].forEach(([x, y, w, h]) => drawBuildingCluster(x, y, w, h));
    ctx.restore();

    // 4. Hoofdwegen & smalle straten
    drawRoadPolyline(ctx, [[0, 224], [380, 224], [520, 212], [670, 178], [960, 168]], 7.5, '#fff7d6', '#b89f5d'); // Vredenburg -> Biltstraat
    drawRoadPolyline(ctx, [[675, 272], [805, 198], [920, 128]], 7, '#fff7d6', '#b89f5d');                         // Maliebaan
    drawRoadPolyline(ctx, [[155, 315], [335, 565], [380, 620]], 7, '#fff7d6', '#b89f5d');                         // Croeselaan
    drawRoadPolyline(ctx, [[655, 290], [960, 255]], 5.5);                                                         // Nachtegaalstraat
    drawRoadPolyline(ctx, [[392, 318], [648, 318]], 5);                                                           // Lange Viestraat / Domplein
    drawRoadPolyline(ctx, [[404, 382], [642, 382]], 4.5);                                                         // Zadelstraat / Twijnstraat-as

    // 5. Spoorbundel & Stations (Utrecht Centraal & Vaartsche Rijn)
    drawRailway(ctx, [[95, 0], [218, 222], [358, 448], [528, 578], [675, 620]], 5);
    drawRailway(ctx, [[118, 0], [236, 215], [374, 440], [545, 568], [710, 620]], 4);
    drawRailway(ctx, [[752, 338], [786, 245], [898, 92], [935, 0]], 3); // Spoorwegmuseum-lijn

    // 6. Bijzondere gebouwen (rood — exact herkenbaar op 1 : 25.000!)
    [
      { name: 'Utrecht Centraal', x: 184, y: 205, w: 72, h: 32, lx: 220, ly: 194, station: true },
      { name: 'Vaartsche Rijn', x: 468, y: 525, w: 56, h: 16, lx: 534, ly: 534, station: true },
      { name: 'Jaarbeurs', x: 52, y: 294, w: 94, h: 86, lx: 98, ly: 336, center: true },
      { name: 'Beatrix Theater', x: 168, y: 266, w: 36, h: 24, lx: 120, ly: 262 },
      { name: 'TivoliVredenburg', x: 316, y: 178, w: 34, h: 22, lx: 356, ly: 188 },
      { name: 'Stadhuis', x: 486, y: 226, w: 22, h: 18, lx: 514, ly: 234 },
      { name: 'Domtoren & Domkerk', x: 540, y: 256, w: 26, h: 22, lx: 572, ly: 266 },
      { name: 'Spoorwegmuseum', x: 728, y: 342, w: 32, h: 42, lx: 766, ly: 364 }
    ].forEach((lm) => {
      ctx.save();
      ctx.fillStyle = lm.station ? '#5c6664' : '#dc3522';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(lm.x, lm.y, lm.w, lm.h, 3); ctx.fill(); ctx.stroke();
      ctx.restore();
      drawMapLabel(ctx, lm.name, lm.lx, lm.ly, {
        font: '700 11.5px "Open Sans", sans-serif',
        align: lm.station && !lm.lx ? 'center' : lm.center ? 'center' : 'left',
        color: lm.center ? '#ffffff' : '#142421',
        halo: lm.center ? 'rgba(130, 20, 12, 0.8)' : 'rgba(255,255,255,0.92)'
      });
    });

    // 7. Straatnamen, wijknamen, parknamen & grachtnamen (uniek voor 1 : 25.000!)
    drawMapLabel(ctx, 'Centrum', 518, 198, { font: '700 14px "Open Sans", sans-serif', align: 'center', color: '#2b3d38' });
    drawMapLabel(ctx, 'Wittevrouwen', 782, 62, { font: '700 12.5px "Open Sans", sans-serif', align: 'center', color: '#394c46' });
    drawMapLabel(ctx, 'Oudwijk', 878, 224, { font: '700 12.5px "Open Sans", sans-serif', align: 'center', color: '#394c46' });
    drawMapLabel(ctx, 'Lombok', 78, 152, { font: '700 12.5px "Open Sans", sans-serif', align: 'center', color: '#394c46' });

    ctx.save();
    ctx.font = 'italic 700 11.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#255222';
    ctx.textAlign = 'center';
    ctx.fillText('Griftpark', 624, 54);
    ctx.fillText('Park', 678, 344);
    ctx.fillText('Lepelenburg', 678, 360);
    ctx.fillText('Wilhelmina-', 892, 336);
    ctx.fillText('park', 892, 352);

    // Straatnamen
    drawMapLabel(ctx, 'Biltstraat', 756, 174, { font: '600 11px "Open Sans", sans-serif', color: '#2b3834' });
    drawMapLabel(ctx, 'Nachtegaalstraat', 745, 270, { font: '600 10.5px "Open Sans", sans-serif', color: '#2b3834' });
    ctx.save();
    ctx.translate(778, 212); ctx.rotate(-0.52);
    drawMapLabel(ctx, 'Maliebaan', 0, 0, { font: '700 11px "Open Sans", sans-serif', color: '#2b3834' });
    ctx.restore();
    ctx.save();
    ctx.translate(242, 434); ctx.rotate(0.95);
    drawMapLabel(ctx, 'Croeselaan', 0, 0, { font: '700 11px "Open Sans", sans-serif', color: '#2b3834' });
    ctx.restore();

    // Grachtnamen
    ctx.save();
    ctx.translate(520, 366); ctx.rotate(1.42);
    ctx.font = 'italic 700 11px "Open Sans", sans-serif';
    ctx.fillStyle = '#1b5a82';
    ctx.fillText('Oudegracht', 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(604, 342); ctx.rotate(1.42);
    ctx.font = 'italic 600 10.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#1b5a82';
    ctx.fillText('Nieuwegracht', 0, 0);
    ctx.restore();
    ctx.restore();

    // Schaalstok in METERS (0 - 200 - 400 - 600 m!)
    drawScaleBar(ctx, 20, CH - 24, 150, ['0', '200', '400', '600'], 'm');
    return c;
  }

  // ==========================================================================
  // 5. GEÜNIFICEERDE INTERACTIEVE CONTROLLER VOOR BEIDE REEKSEN
  // ==========================================================================
  function initScalesModule({ onStateChange }) {
    const btnSubAus = document.getElementById('btnSubAus');
    const btnSubNl = document.getElementById('btnSubNl');
    const btnCompareGen = document.getElementById('btnCompareGen');

    const singleStagePane = document.getElementById('scaleSinglePane');
    const compareGenPane = document.getElementById('scaleComparePane');
    const compareCanvasDetail = document.getElementById('compareCanvasDetail');
    const compareCanvasOverview = document.getElementById('compareCanvasOverview');

    const canvas = document.getElementById('scaleAnimCanvas');
    const ctx = canvas.getContext('2d');
    const slider = document.getElementById('scaleZoomSlider');
    const sliderEndLeft = document.getElementById('sliderEndLeft');
    const sliderEndRight = document.getElementById('sliderEndRight');
    const playBtn = document.getElementById('scalePlayPauseBtn');
    const playIcon = document.getElementById('scalePlayIcon');
    const playLabel = document.getElementById('scalePlayLabel');
    const dirBtn = document.getElementById('scaleDirectionBtn');
    const dirLabel = document.getElementById('scaleDirectionLabel');
    const zoomStatusTag = document.getElementById('scaleZoomStatusTag');
    const levelBadge = document.getElementById('scaleLevelBadge');
    const scaleBadge = document.getElementById('scaleScaleBadge');
    const photoInset = document.getElementById('scalePhotoInset');
    const photoImg = document.getElementById('scalePhotoImg');
    const photoCaption = document.getElementById('scalePhotoCaption');
    const kaderJumpBtn = document.getElementById('scaleKaderJumpBtn');
    const kaderJumpText = document.getElementById('scaleKaderJumpText');
    const hintToast = document.getElementById('scaleHintToast');
    const levelStopsWrap = document.getElementById('scaleLevelStops');

    const infoLevel = document.getElementById('scaleInfoLevel');
    const infoScale = document.getElementById('scaleInfoScale');
    const infoDetail = document.getElementById('scaleInfoDetail');
    const infoUse = document.getElementById('scaleInfoUse');

    const bron11Panel = document.getElementById('bron11Panel');
    const bron11Rows = document.querySelectorAll('#bron11List .bron11-row');
    const arrowLabelIn = document.getElementById('arrowLabelIn');
    const arrowLabelOut = document.getElementById('arrowLabelOut');

    // Pre-render beide volledige schaalniveau-reeksen eenmalig naar offscreen canvassen
    const canvasesBySeries = {
      australia: [
        drawWorldCanvas('oceanie'),
        buildAusLevel1Canvas(),
        buildAusLevel2Canvas(),
        buildAusLevel3Canvas(),
        buildAusLevel4Canvas()
      ],
      netherlands: [
        drawWorldCanvas('europa'),
        buildNlLevel1Canvas(),
        buildNlLevel2Canvas(),
        buildNlLevel3Canvas(),
        buildNlLevel4Canvas(),
        buildNlLevel5Canvas()
      ]
    };

    const levelsBySeries = {
      australia: AUS_LEVELS,
      netherlands: NL_LEVELS
    };

    // Teken de twee generalisatie-vergelijkings-canvassen (Utrecht 1:25.000 vs 1:100.000)
    function renderCompareCanvases() {
      if (compareCanvasDetail) {
        const dCtx = compareCanvasDetail.getContext('2d');
        dCtx.clearRect(0, 0, CW, CH);
        dCtx.drawImage(canvasesBySeries.netherlands[5], 0, 0, CW, CH);
      }
      if (compareCanvasOverview) {
        const oCtx = compareCanvasOverview.getContext('2d');
        oCtx.clearRect(0, 0, CW, CH);
        oCtx.drawImage(canvasesBySeries.netherlands[4], 0, 0, CW, CH);
        drawKaderBox(oCtx, NL_LEVELS[4].kaderRect, 'Kader → Utrecht Centrum (1 : 25.000)', true);
      }
    }
    renderCompareCanvases();

    // State per reeks zodat de leerling zijn zoompositie per reeks behoudt
    const state = {
      subView: 'australia', // 'australia' | 'netherlands'
      zoomBySeries: { australia: 0, netherlands: 200 }, // Nederland start handig bij Nationaal (1:3M) of kan terug naar 0 (Mondiaal)!
      playing: false,
      direction: 1,
      compareGen: false,
      hintKaderUntil: 0
    };

    let animTarget = null;
    let arrowPulseTimer = null;
    let toastTimer = null;

    function getLevels() {
      return levelsBySeries[state.subView];
    }

    function getCanvases() {
      return canvasesBySeries[state.subView];
    }

    function getMaxZoom() {
      return (getLevels().length - 1) * 100;
    }

    function getZoom() {
      return state.zoomBySeries[state.subView];
    }

    function setZoom(val) {
      state.zoomBySeries[state.subView] = Math.max(0, Math.min(getMaxZoom(), val));
    }

    function emitState() {
      if (typeof onStateChange === 'function') {
        onStateChange({
          subView: state.subView,
          ausLevelIdx: Math.round(state.zoomBySeries.australia / 100),
          nlLevelIdx: Math.round(state.zoomBySeries.netherlands / 100),
          compareGen: state.compareGen
        });
      }
    }

    function pulseDirectionArrow(dir) {
      arrowLabelIn.classList.toggle('pulse-active', dir > 0);
      arrowLabelOut.classList.toggle('pulse-active', dir < 0);
      clearTimeout(arrowPulseTimer);
      arrowPulseTimer = setTimeout(() => {
        arrowLabelIn.classList.remove('pulse-active');
        arrowLabelOut.classList.remove('pulse-active');
      }, 900);
    }

    function updatePlayButton() {
      playIcon.innerHTML = state.playing ? '&#10074;&#10074;' : '&#9654;';
      playLabel.textContent = state.playing ? 'Pauzeren' : 'Speel animatie';
    }

    function rebuildLevelStops() {
      const levels = getLevels();
      levelStopsWrap.style.gridTemplateColumns = `repeat(${levels.length}, 1fr)`;
      levelStopsWrap.innerHTML = levels
        .map((lv) => `
          <button type="button" class="level-stop" data-level="${lv.idx}">
            <span class="stop-name">${lv.shortName}</span>
            <small>${lv.stopSub}</small>
          </button>
        `)
        .join('');

      levelStopsWrap.querySelectorAll('.level-stop').forEach((btn) => {
        btn.addEventListener('click', () => {
          animateTo(Number(btn.dataset.level));
        });
      });

      slider.max = String(getMaxZoom());
      sliderEndLeft.innerHTML = `Uitzoomen<br /><small>Mondiaal</small>`;
      sliderEndRight.innerHTML = state.subView === 'australia'
        ? `Inzoomen<br /><small>Lokaal (Sydney)</small>`
        : `Inzoomen<br /><small>Lokaal (1:25.000)</small>`;
    }

    // -----------------------------------------------------------------------
    // VLOEIENDE KADER-IN-KADER RENDERER (IDENTIEK VOOR AUSTRALIË & NEDERLAND)
    // -----------------------------------------------------------------------
    function renderFrame(now = performance.now()) {
      const levels = getLevels();
      const canvases = getCanvases();
      const maxIdx = levels.length - 1;
      const z = Math.max(0, Math.min(maxIdx, getZoom() / 100));
      const k = Math.min(maxIdx - 1, Math.floor(z));
      const t = z - k;
      const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

      ctx.clearRect(0, 0, CW, CH);

      const curCanvas = canvases[k];
      const nextCanvas = canvases[k + 1];
      const kader = levels[k].kaderRect;

      if (t <= 0.001 || !kader) {
        ctx.drawImage(curCanvas, 0, 0, CW, CH);
        if (kader) {
          drawKaderBox(ctx, kader, levels[k].kaderLabel, now < state.hintKaderUntil);
        }
      } else {
        const kx = kader.x * CW;
        const ky = kader.y * CH;
        const kw = kader.w * CW;
        const kh = kader.h * CH;

        const sx = kx * easeT;
        const sy = ky * easeT;
        const sw = CW + (kw - CW) * easeT;
        const sh = CH + (kh - CH) * easeT;

        ctx.drawImage(curCanvas, sx, sy, sw, sh, 0, 0, CW, CH);

        const destKx = ((kx - sx) / sw) * CW;
        const destKy = ((ky - sy) / sh) * CH;
        const destKw = (kw / sw) * CW;
        const destKh = (kh / sh) * CH;

        const alphaNext = Math.min(1, Math.max(0, (easeT - 0.12) / 0.72));
        if (alphaNext > 0) {
          ctx.save();
          ctx.globalAlpha = alphaNext;
          ctx.drawImage(nextCanvas, 0, 0, CW, CH, destKx, destKy, destKw, destKh);
          ctx.restore();
        }

        if (easeT < 0.92) {
          ctx.save();
          ctx.globalAlpha = 1 - easeT * 0.85;
          ctx.strokeStyle = '#e85b22';
          ctx.lineWidth = 3;
          ctx.strokeRect(destKx, destKy, destKw, destKh);
          ctx.restore();
        }

        if (easeT > 0.82 && levels[k + 1].kaderRect) {
          ctx.save();
          ctx.globalAlpha = (easeT - 0.82) / 0.18;
          drawKaderBox(ctx, levels[k + 1].kaderRect, levels[k + 1].kaderLabel, false);
          ctx.restore();
        }
      }
    }

    function syncUI() {
      const levels = getLevels();
      const zVal = getZoom();
      const idx = Math.round(zVal / 100);
      const lv = levels[idx];
      const maxIdx = levels.length - 1;

      slider.value = String(Math.round(zVal));
      levelBadge.textContent = `${lv.shortName} · ${lv.place}`;
      scaleBadge.textContent = lv.scaleText;

      infoLevel.textContent = lv.bron11;
      infoScale.textContent = lv.scaleText;
      infoDetail.textContent = lv.detail;
      infoUse.textContent = lv.use;

      if (idx === 0) zoomStatusTag.textContent = 'Helemaal uitgezoomd · Groot overzicht, weinig detail';
      else if (idx === maxIdx) zoomStatusTag.textContent = 'Helemaal ingezoomd · Klein gebied, veel detail';
      else zoomStatusTag.textContent = `Tussenstap (${lv.shortName}) · Schuif verder om in/uit te zoomen`;

      levelStopsWrap.querySelectorAll('.level-stop').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.level) === idx);
      });

      if (lv.photo && Math.abs(zVal - idx * 100) < 35) {
        photoImg.src = lv.photo.src;
        photoImg.alt = lv.photo.caption;
        photoCaption.textContent = lv.photo.caption;
        photoInset.hidden = false;
      } else {
        photoInset.hidden = true;
      }

      if (lv.kaderLabel && Math.abs(zVal - idx * 100) < 28) {
        kaderJumpText.textContent = `Zoom in op kader (${levels[idx + 1].place}) →`;
        kaderJumpBtn.hidden = false;
      } else {
        kaderJumpBtn.hidden = true;
      }

      bron11Rows.forEach((row) => {
        row.classList.toggle('active', Number(row.dataset.scaleLevel) === lv.bron11Idx);
      });
    }

    // -----------------------------------------------------------------------
    // BESTURING & MODUS-WISSEL
    // -----------------------------------------------------------------------
    function setCompareMode(enabled) {
      state.compareGen = enabled;
      singleStagePane.hidden = enabled;
      compareGenPane.hidden = !enabled;
      btnCompareGen.setAttribute('aria-pressed', String(enabled));
      btnCompareGen.textContent = enabled ? 'Terug naar zoom-animatie' : 'Vergelijk 1:25.000 ↔ 1:100.000';
      if (enabled) {
        state.playing = false;
        updatePlayButton();
        bron11Rows.forEach((row) => row.classList.toggle('active', Number(row.dataset.scaleLevel) === 4));
      } else {
        syncUI();
        renderFrame();
      }
      emitState();
    }

    function setSubView(mode) {
      const changed = state.subView !== mode;
      state.subView = mode;
      state.playing = false;
      animTarget = null;
      updatePlayButton();

      const isAus = mode === 'australia';
      btnSubAus.classList.toggle('active', isAus);
      btnSubAus.setAttribute('aria-selected', String(isAus));
      btnSubNl.classList.toggle('active', !isAus);
      btnSubNl.setAttribute('aria-selected', String(!isAus));
      btnCompareGen.hidden = isAus;

      if (isAus && state.compareGen) {
        setCompareMode(false);
      }
      if (changed || levelStopsWrap.children.length !== getLevels().length) {
        rebuildLevelStops();
      }
      syncUI();
      renderFrame();
      emitState();
    }

    btnSubAus.addEventListener('click', () => setSubView('australia'));
    btnSubNl.addEventListener('click', () => setSubView('netherlands'));
    btnCompareGen.addEventListener('click', () => {
      if (state.subView !== 'netherlands') setSubView('netherlands');
      setCompareMode(!state.compareGen);
    });

    slider.addEventListener('input', () => {
      const prev = getZoom();
      state.playing = false;
      animTarget = null;
      updatePlayButton();
      setZoom(Number(slider.value));
      if (getZoom() !== prev) pulseDirectionArrow(getZoom() > prev ? 1 : -1);
      syncUI();
      renderFrame();
      emitState();
    });

    playBtn.addEventListener('click', () => {
      if (state.compareGen) setCompareMode(false);
      animTarget = null;
      const maxZ = getMaxZoom();
      if (!state.playing) {
        if (state.direction > 0 && getZoom() >= maxZ - 2) setZoom(0);
        if (state.direction < 0 && getZoom() <= 2) setZoom(maxZ);
      }
      state.playing = !state.playing;
      updatePlayButton();
    });

    dirBtn.addEventListener('click', () => {
      state.direction *= -1;
      dirLabel.innerHTML = state.direction > 0 ? 'Inzoomen &uarr;' : 'Uitzoomen &darr;';
      pulseDirectionArrow(state.direction);
    });

    function animateTo(targetLevelIdx, speed = 2.6) {
      if (state.compareGen) setCompareMode(false);
      state.playing = false;
      updatePlayButton();
      const targetVal = Math.max(0, Math.min(getMaxZoom(), targetLevelIdx * 100));
      pulseDirectionArrow(targetVal >= getZoom() ? 1 : -1);
      animTarget = { target: targetVal, speed };
    }

    function setLevelImmediate(series, levelIdx) {
      if (series) setSubView(series);
      if (state.compareGen) setCompareMode(false);
      state.playing = false;
      animTarget = null;
      updatePlayButton();
      setZoom(levelIdx * 100);
      syncUI();
      renderFrame();
      emitState();
    }

    function playAusSequence(fromLevel, toLevel) {
      setSubView('australia');
      state.playing = false;
      updatePlayButton();
      setZoom(fromLevel * 100);
      syncUI();
      renderFrame();
      state.direction = toLevel >= fromLevel ? 1 : -1;
      dirLabel.innerHTML = state.direction > 0 ? 'Inzoomen &uarr;' : 'Uitzoomen &darr;';
      pulseDirectionArrow(state.direction);
      animTarget = { target: toLevel * 100, speed: 1.55 };
    }

    kaderJumpBtn.addEventListener('click', () => {
      const nextIdx = Math.min(getLevels().length - 1, Math.round(getZoom() / 100) + 1);
      animateTo(nextIdx);
    });

    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const fx = (e.clientX - rect.left) / rect.width;
      const fy = (e.clientY - rect.top) / rect.height;
      const levels = getLevels();
      const idx = Math.round(getZoom() / 100);
      const kd = levels[idx]?.kaderRect;
      if (kd && fx >= kd.x && fx <= kd.x + kd.w && fy >= kd.y && fy <= kd.y + kd.h) {
        animateTo(Math.min(levels.length - 1, idx + 1));
      }
    });

    // Bron 11 klikbaar voor beide reeksen!
    bron11Rows.forEach((row) => {
      row.addEventListener('click', () => {
        const b11Lv = Number(row.dataset.scaleLevel);
        if (state.compareGen) setCompareMode(false);
        if (state.subView === 'australia') {
          animateTo(b11Lv);
        } else {
          // In Nederland-reeks: 0=Mondiaal, 1=Continentaal, 2=Nationaal, 3=Regionaal, 4=Lokaal(centrum 5)
          animateTo(b11Lv === 4 ? 5 : b11Lv);
        }
      });
    });

    function pulseHint(target, message = '') {
      bron11Panel.classList.remove('hint-glow');
      bron11Rows.forEach((r) => r.classList.remove('hint-pulse'));

      if (target === 'bron11') {
        bron11Panel.classList.add('hint-glow');
        bron11Rows.forEach((r) => r.classList.add('hint-pulse'));
        setTimeout(() => {
          bron11Panel.classList.remove('hint-glow');
          bron11Rows.forEach((r) => r.classList.remove('hint-pulse'));
        }, 4500);
      } else if (target === 'arrow-out') {
        bron11Panel.classList.add('hint-glow');
        arrowLabelOut.classList.add('pulse-active');
        setTimeout(() => {
          bron11Panel.classList.remove('hint-glow');
          arrowLabelOut.classList.remove('pulse-active');
        }, 4500);
      } else if (target === 'kader' || target === 'nl-kader' || target === 'aus-kader') {
        state.hintKaderUntil = performance.now() + 4500;
      }

      if (message) {
        hintToast.textContent = message;
        hintToast.hidden = false;
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => { hintToast.hidden = true; }, 5000);
      }
    }

    // -----------------------------------------------------------------------
    // 60 FPS ANIMATIELUS
    // -----------------------------------------------------------------------
    let lastTime = performance.now();
    function tick(now) {
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      let changed = false;
      const maxZ = getMaxZoom();

      if (state.playing) {
        const next = getZoom() + state.direction * dt * 48;
        setZoom(next);
        if (getZoom() >= maxZ || getZoom() <= 0) {
          state.playing = false;
          updatePlayButton();
        }
        changed = true;
      } else if (animTarget) {
        const cur = getZoom();
        const diff = animTarget.target - cur;
        const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 100 * animTarget.speed);
        setZoom(cur + step);
        if (Math.abs(animTarget.target - getZoom()) < 0.4) {
          setZoom(animTarget.target);
          animTarget = null;
        }
        changed = true;
      }

      if (changed) {
        syncUI();
        renderFrame(now);
        emitState();
      } else if (now < state.hintKaderUntil && !state.compareGen) {
        renderFrame(now);
      }
    }

    rebuildLevelStops();
    syncUI();
    renderFrame();
    requestAnimationFrame(tick);

    return {
      setSubView,
      animateAusTo: (levelIdx, speed) => {
        setSubView('australia');
        animateTo(levelIdx, speed);
      },
      setAusLevelImmediate: (levelIdx) => setLevelImmediate('australia', levelIdx),
      playAusSequence,
      setNlIndex: (nlLevelIdx) => {
        setSubView('netherlands');
        animateTo(nlLevelIdx);
      },
      setNlIndexImmediate: (nlLevelIdx) => setLevelImmediate('netherlands', nlLevelIdx),
      setNlCompare: (enabled) => {
        setSubView('netherlands');
        setCompareMode(enabled);
      },
      pulseHint,
      getState: () => ({
        subView: state.subView,
        ausLevelIdx: Math.round(state.zoomBySeries.australia / 100),
        nlLevelIdx: Math.round(state.zoomBySeries.netherlands / 100),
        compareGen: state.compareGen
      })
    };
  }

  return { initScalesModule, AUS_LEVELS, NL_LEVELS };
})();
