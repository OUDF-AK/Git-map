/**
 * ============================================================================
 * DEEL 2: ANIMATIE SCHAALNIVEAUS & IN-/UITZOOMEN
 * Hoge-kwaliteit open-source basiskaarten (PDOK BRT / Kadaster, OpenStreetMap,
 * OpenTopoMap & Natural Earth) met exacte Web Mercator kader-in-kader zoom:
 *   1. Australië-reeks: Wereldbol -> Oceanië -> Australië -> De Outback -> Sydney
 *   2. Nederland-reeks: Wereldbol -> Europa -> Nederland -> Prov. Utrecht ->
 *      Utrecht Overzicht (1:100.000) -> Utrecht Centrum (1:25.000)
 * ============================================================================
 */

window.GEO_SCALES = (function () {
  'use strict';

  const CW = 1120;
  const CH = 724;

  // Web Mercator projectie (EPSG:3857) -> genormaliseerde [0..1] coördinaten
  function lonToU(lon) {
    return (lon + 180) / 360;
  }

  function latToV(lat) {
    const rad = (lat * Math.PI) / 180;
    return (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2;
  }

  function makeMercatorProjector(bounds) {
    return (lon, lat) => {
      const u = lonToU(lon);
      const v = latToV(lat);
      const x = ((u - bounds.uMin) / (bounds.uMax - bounds.uMin)) * CW;
      const y = ((v - bounds.vMin) / (bounds.vMax - bounds.vMin)) * CH;
      return [x, y];
    };
  }

  // Exacte Web Mercator kaartgrenzen van de 10 open-source basiskaarten
  const MAP_BOUNDS = {
    world:        { uMin: 0.0416667, uMax: 1.0416667, vMin: 0.1431781, vMax: 0.7896625, mPerPx: 34999.36 },
    ausOceanie:   { uMin: 0.7800347, uMax: 1.0144097, vMin: 0.4884876, vMax: 0.6398548, mPerPx: 7747.87 },
    ausAustralie: { uMin: 0.7902669, uMax: 0.9513997, vMin: 0.5290093, vMax: 0.6331353, mPerPx: 5090.67 },
    ausOutback:   { uMin: 0.8420334, uMax: 0.8957444, vMin: 0.5528652, vMax: 0.5875942, mPerPx: 1748.80 },
    ausSydney:    { uMin: 0.9199582, uMax: 0.9200918, vMin: 0.6000431, vMax: 0.6001294, mPerPx: 3.97 },
    nlEuropa:     { uMin: 0.4496528, uMax: 0.6059028, vMin: 0.2820825, vMax: 0.3830346, mPerPx: 3480.37 },
    nlNederland:  { uMin: 0.5052618, uMax: 0.5241827, vMin: 0.3235713, vMax: 0.3357936, mPerPx: 415.51 },
    nlProvUtr:    { uMin: 0.5125578, uMax: 0.5162199, vMin: 0.3286808, vMax: 0.3310460, mPerPx: 80.49 },
    nlUtrOverz:   { uMin: 0.5138161, uMax: 0.5146172, vMin: 0.3296497, vMax: 0.3301675, mPerPx: 17.61 },
    nlUtrCentrum: { uMin: 0.5141499, uMax: 0.5142834, vMin: 0.3298655, vMax: 0.3299518, mPerPx: 2.94 }
  };

  // ==========================================================================
  // 1. DATA: AUSTRALIË-REEKS (5 NIVEAUS) & NEDERLAND-REEKS (6 NIVEAUS)
  //    Alle kaderRects zijn wiskundig exact berekend uit EPSG:3857 grenzen!
  // ==========================================================================
  const AUS_LEVELS = [
    {
      idx: 0,
      id: 'mondiaal',
      scaleIdx: 0,
      scaleLabel: 'Mondiaal (wereld)',
      shortName: 'Mondiaal',
      stopSub: 'Wereldbol',
      place: 'Wereldkaart (Reliëf)',
      scaleText: 'ca. 1 : 120.000.000',
      mapSrc: 'assets/maps/world-mercator.jpg',
      bounds: MAP_BOUNDS.world,
      attribution: 'Kaart: Natural Earth / OpenTopoMap',
      detail: 'Sterk gegeneraliseerd: je ziet alleen continenten, oceanen, grote gebergten en woestijnen. Landen zijn klein en steden of wegen passen er niet op.',
      use: 'Wereldwijde patronen bekijken, zoals werelddelen, klimaatzones of de opwarming van de aarde.',
      kaderLabel: '→ Continentaal: Oceanië',
      kaderRect: { x: 0.73837, y: 0.53413, w: 0.23438, h: 0.23414 },
      photo: null
    },
    {
      idx: 1,
      id: 'continentaal',
      scaleIdx: 1,
      scaleLabel: 'Continentaal (landen, werelddeel)',
      shortName: 'Continentaal',
      stopSub: 'Oceanië',
      place: 'Oceanië',
      scaleText: 'ca. 1 : 35.000.000',
      mapSrc: 'assets/maps/aus-1-oceanie.jpg',
      bounds: MAP_BOUNDS.ausOceanie,
      attribution: 'Kaart: OpenTopoMap / © OpenStreetMap',
      detail: 'Je ziet een heel werelddeel met grote landen, eilandgroepen (Australië, Nieuw-Zeeland, Papoea-Nieuw-Guinea) en oceaanreliëf. Kleine plaatsen en wegen zijn nog weggelaten.',
      use: 'Overzicht krijgen van een werelddeel, bijvoorbeeld voor handel, afstanden of vliegroutes binnen Oceanië.',
      kaderLabel: '→ Nationaal: Australië',
      kaderRect: { x: 0.04366, y: 0.26770, w: 0.68750, h: 0.68790 },
      photo: null
    },
    {
      idx: 2,
      id: 'nationaal',
      scaleIdx: 2,
      scaleLabel: 'Nationaal (land)',
      shortName: 'Nationaal',
      stopSub: 'Australië',
      place: 'Australië',
      scaleText: 'ca. 1 : 18.000.000',
      mapSrc: 'assets/maps/aus-2-australie.jpg',
      bounds: MAP_BOUNDS.ausAustralie,
      attribution: 'Kaart: OpenTopoMap / © OpenStreetMap',
      detail: 'Heel Australië (inclusief Tasmanië) past op de kaart: het Grote Scheidingsgebergte, de droge Outback, de Steenbokskeerkring en grote steden als stippen. Dorpen en straten zijn weggelaten.',
      use: 'Een heel land overzien, zoals nationale wetgeving, bevolkingsspreiding of grote landschapsverschillen.',
      kaderLabel: '→ Regionaal: De Outback',
      kaderRect: { x: 0.32127, y: 0.22911, w: 0.33333, h: 0.33353 },
      photo: null
    },
    {
      idx: 3,
      id: 'regionaal',
      scaleIdx: 3,
      scaleLabel: 'Regionaal (streek, provincie, landsdeel)',
      shortName: 'Regionaal',
      stopSub: 'De Outback',
      place: 'De Outback (Centraal-Australië)',
      scaleText: 'ca. 1 : 4.000.000',
      mapSrc: 'assets/maps/aus-3-outback.jpg',
      bounds: MAP_BOUNDS.ausOutback,
      attribution: 'Kaart: OpenTopoMap / © OpenStreetMap',
      detail: 'Een grote streek in reliëf: de MacDonnell Ranges, droge zoutmeren (Amadeusmeer, Eyremeer), Uluru, Alice Springs en de lange Stuart Highway. Losse straten en huizen zijn nog onzichtbaar.',
      use: 'Een streek of landsdeel onderzoeken, zoals droogte in de Outback of een autoroute door het binnenland.',
      kaderLabel: '→ Lokaal: Sydney Centrum',
      kaderRect: { x: 0.725, y: 0.645, w: 0.245, h: 0.265 },
      photo: { src: '../australie-kaart/img/alice-springs-uluru.jpg', caption: 'Outback · Uluru' }
    },
    {
      idx: 4,
      id: 'lokaal',
      scaleIdx: 4,
      scaleLabel: 'Lokaal (plaats)',
      shortName: 'Lokaal',
      stopSub: 'Sydney Centrum',
      place: 'Sydney Centrum (CBD)',
      scaleText: '1 : 25.000',
      mapSrc: 'assets/maps/aus-4-sydney.png',
      bounds: MAP_BOUNDS.ausSydney,
      attribution: 'Kaart: © OpenStreetMap-bijdragers (ODbL)',
      detail: 'Zeer veel detail (weinig generalisatie): afzonderlijke gebouwen (Sydney Opera House, Circular Quay), parken (Royal Botanic Garden), smalle straten, straatnamen, veerboten en een schaalstok in meters!',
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
      scaleIdx: 0,
      scaleLabel: 'Mondiaal (wereld)',
      shortName: 'Mondiaal',
      stopSub: 'Wereldbol',
      place: 'Wereldkaart (Reliëf)',
      scaleText: 'ca. 1 : 120.000.000',
      mapSrc: 'assets/maps/world-mercator.jpg',
      bounds: MAP_BOUNDS.world,
      attribution: 'Kaart: Natural Earth / OpenTopoMap',
      detail: 'Sterk gegeneraliseerd: je ziet alle werelddelen, oceanen en grote gebergten. Europa is een klein deel op het Noordelijk halfrond; losse steden en wegen zijn onzichtbaar.',
      use: 'Wereldwijde patronen bekijken, zoals ligging van Europa, klimaatzones of mondiale handel.',
      kaderLabel: '→ Continentaal: Europa',
      kaderRect: { x: 0.40799, y: 0.21486, w: 0.15625, h: 0.15616 },
      photo: null
    },
    {
      idx: 1,
      id: 'continentaal',
      scaleIdx: 1,
      scaleLabel: 'Continentaal (landen, werelddeel)',
      shortName: 'Continentaal',
      stopSub: 'Europa',
      place: 'Europa',
      scaleText: 'ca. 1 : 25.000.000',
      mapSrc: 'assets/maps/nl-1-europa.jpg',
      bounds: MAP_BOUNDS.nlEuropa,
      attribution: 'Kaart: OpenTopoMap / © OpenStreetMap',
      detail: 'Je ziet het werelddeel Europa met gebergten (Alpen, Pyreneeën), zeeën en buurlanden. Nederland ligt laag aan de Noordzee; steden en wegen zijn nog weggelaten.',
      use: 'Overzicht krijgen van Europese landen, reliëf of internationale afstanden binnen Europa.',
      kaderLabel: '→ Nationaal: Nederland',
      kaderRect: { x: 0.35590, y: 0.41098, w: 0.12109, h: 0.12107 },
      photo: null
    },
    {
      idx: 2,
      id: 'nationaal',
      scaleIdx: 2,
      scaleLabel: 'Nationaal (land)',
      shortName: 'Nationaal',
      stopSub: 'Nederland · 1:3M',
      place: 'Nederland',
      scaleText: '1 : 3.000.000',
      mapSrc: 'assets/maps/nl-2-nederland.png',
      bounds: MAP_BOUNDS.nlNederland,
      attribution: 'Kaart: © Kadaster / PDOK (BRT)',
      detail: 'Heel Nederland staat op de kaart (Waddeneilanden, IJsselmeer, grote rivieren, snelwegen en grote steden). Kleine dorpen en smalle wegen zijn door generalisatie weggelaten.',
      use: 'Een goed overzicht krijgen van een groot gebied (heel Nederland) · schaalstok in km.',
      kaderLabel: '→ Regionaal: Prov. Utrecht',
      kaderRect: { x: 0.38561, y: 0.41805, w: 0.19355, h: 0.19352 },
      photo: null
    },
    {
      idx: 3,
      id: 'regionaal',
      scaleIdx: 3,
      scaleLabel: 'Regionaal (provincie)',
      shortName: 'Regionaal',
      stopSub: 'Prov. Utrecht · 1:500k',
      place: 'Provincie Utrecht',
      scaleText: '1 : 500.000',
      mapSrc: 'assets/maps/nl-3-provincie-utrecht.png',
      bounds: MAP_BOUNDS.nlProvUtr,
      attribution: 'Kaart: © Kadaster / PDOK (BRT)',
      detail: 'De regio rond Utrecht is goed zichtbaar (Utrechtse Heuvelrug, Lek, plassen, spoorwegen en autosnelwegen A2/A12/A27/A28). Kleine dorpen en losse straten zijn nog sterk vereenvoudigd.',
      use: 'Geschikt om een autoroute door de provincie uit te stippelen · schaalstok in km.',
      kaderLabel: '→ Lokaal (stad): Utrecht',
      kaderRect: { x: 0.34360, y: 0.40965, w: 0.21875, h: 0.21892 },
      photo: null
    },
    {
      idx: 4,
      id: 'lokaal-stad',
      scaleIdx: 4,
      scaleLabel: 'Lokaal / Stedelijk (stad)',
      shortName: 'Lokaal (stad)',
      stopSub: 'Utrecht · 1:100k',
      place: 'Utrecht (Overzicht)',
      scaleText: '1 : 100.000',
      mapSrc: 'assets/maps/nl-4-utrecht-overzicht.png',
      bounds: MAP_BOUNDS.nlUtrOverz,
      attribution: 'Kaart: © Kadaster / PDOK (BRT)',
      detail: 'Duidelijke generalisatie op de echte Kadaster-kaart: afzonderlijke gebouwen zijn samengevoegd tot egale gekleurde wijkvlakken; smalle straten en straatnamen zijn verdwenen.',
      use: 'Geschikt om een fietsroute door de stad en omgeving uit te stippelen · schaalstok in km.',
      kaderLabel: '→ Lokaal: Utrecht Centrum',
      kaderRect: { x: 0.41668, y: 0.41676, w: 0.16665, h: 0.16667 },
      photo: null
    },
    {
      idx: 5,
      id: 'lokaal-centrum',
      scaleIdx: 4,
      scaleLabel: 'Lokaal (plaats / centrum)',
      shortName: 'Lokaal (centrum)',
      stopSub: 'Centrum · 1:25k',
      place: 'Utrecht (Centrum)',
      scaleText: '1 : 25.000',
      mapSrc: 'assets/maps/nl-5-utrecht-centrum.png',
      bounds: MAP_BOUNDS.nlUtrCentrum,
      attribution: 'Kaart: © Kadaster / PDOK (BRT)',
      detail: 'Weinig generalisatie, maximaal detail: afzonderlijke gebouwen, grachten (Oudegracht, Singels), het spoor bij Utrecht Centraal, smalle straten en straatnamen zijn scherp zichtbaar.',
      use: 'Geschikt om een wandelroute door het centrum uit te stippelen · schaalstok in meters.',
      kaderLabel: null,
      kaderRect: null,
      photo: null
    }
  ];

  // ==========================================================================
  // 2. KAARTOVERLAY-HULPFUNCTIES (ECHTE GEODETISCHE SCHAALSTOK, LABELS, KADERS)
  // ==========================================================================
  function drawTrueScaleBar(ctx, x, y, mPerPx, totalMeters, segCount, unit) {
    const widthPx = Math.round(totalMeters / mPerPx);
    const labels = [];
    for (let i = 0; i <= segCount; i++) {
      const val = (totalMeters / segCount) * i;
      if (unit === 'km') {
        const km = val / 1000;
        labels.push(km % 1 === 0 ? String(km) : km.toFixed(1).replace('.', ','));
      } else {
        labels.push(String(Math.round(val)));
      }
    }

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = 'rgba(20, 36, 33, 0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x - 10, y - 24, widthPx + 56, 38, 7);
    ctx.fill();
    ctx.stroke();

    const segW = widthPx / segCount;
    for (let i = 0; i < segCount; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#142421' : '#ffffff';
      ctx.fillRect(x + i * segW, y, segW, 6.5);
      ctx.strokeStyle = '#142421';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(x + i * segW, y, segW, 6.5);
    }
    ctx.fillStyle = '#142421';
    ctx.font = '600 11.5px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    labels.forEach((lbl, idx) => {
      ctx.fillText(lbl, x + idx * segW, y - 7);
    });
    ctx.textAlign = 'left';
    ctx.fillText(unit, x + widthPx + 8, y + 6.5);
    ctx.restore();
  }

  function drawAttributionBadge(ctx, text) {
    if (!text) return;
    ctx.save();
    ctx.font = '600 11px "Open Sans", sans-serif';
    const tw = ctx.measureText(text).width;
    const x = CW - tw - 18;
    const y = CH - 22;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 10, tw + 12, 18, 4);
    ctx.fill();
    ctx.fillStyle = '#2d413c';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y - 1);
    ctx.restore();
  }

  function drawMapLabel(ctx, text, x, y, opts = {}) {
    ctx.save();
    ctx.font = opts.font || '700 13px "Open Sans", sans-serif';
    ctx.textAlign = opts.align || 'left';
    ctx.textBaseline = opts.baseline || 'middle';
    ctx.lineWidth = opts.haloWidth || 4;
    ctx.strokeStyle = opts.halo || 'rgba(255, 255, 255, 0.92)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = opts.color || '#142421';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawCityDot(ctx, x, y, name, opts = {}) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(x, y, opts.r || 5.2, 0, Math.PI * 2);
    ctx.fillStyle = opts.fill || '#dc2626';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();
    drawMapLabel(ctx, name, x + (opts.dx || 10), y + (opts.dy || 0), {
      font: opts.font || '700 12.5px "Open Sans", sans-serif',
      color: opts.color || '#142421'
    });
  }

  function drawKaderBox(ctx, rect, label, highlight = false) {
    if (!rect) return;
    const rx = rect.x * CW;
    const ry = rect.y * CH;
    const rw = rect.w * CW;
    const rh = rect.h * CH;

    ctx.save();
    ctx.fillStyle = highlight ? 'rgba(232, 91, 34, 0.22)' : 'rgba(232, 91, 34, 0.08)';
    ctx.fillRect(rx, ry, rw, rh);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.lineWidth = highlight ? 6.5 : 5;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.strokeStyle = highlight ? '#e85b22' : '#142421';
    ctx.lineWidth = highlight ? 3.4 : 2.6;
    ctx.strokeRect(rx, ry, rw, rh);

    ctx.font = '700 13px "Open Sans", sans-serif';
    const tw = ctx.measureText(label).width;
    const bx = Math.min(CW - tw - 24, Math.max(8, rx));
    const by = Math.max(48, ry - 28);

    ctx.fillStyle = highlight ? '#e85b22' : '#142421';
    ctx.beginPath();
    ctx.roundRect(bx, by, tw + 18, 24, 6);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + 9, by + 12);
    ctx.restore();
  }

  // ==========================================================================
  // 3. DIDACTISCHE OVERLAYS BOVENOP DE ECHTE OPEN-SOURCE KAARTEN
  //    (Evenaar, Nulmeridiaan, Steenbokskeerkring, NL-labels & schaalstok)
  // ==========================================================================
  function drawLevelOverlays(ctx, series, idx, imageCache) {
    const lv = series === 'australia' ? AUS_LEVELS[idx] : NL_LEVELS[idx];
    const proj = makeMercatorProjector(lv.bounds);

    // MONDIAAL (World Natural Earth / OpenTopoMap)
    if (idx === 0) {
      const [, eqY] = proj(0, 0);
      const [pmX] = proj(0, 0);
      ctx.save();
      ctx.setLineDash([8, 5]);
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = 'rgba(232, 91, 34, 0.92)';
      ctx.beginPath(); ctx.moveTo(0, eqY); ctx.lineTo(CW, eqY); ctx.stroke();
      ctx.strokeStyle = 'rgba(56, 152, 245, 0.88)';
      ctx.beginPath(); ctx.moveTo(pmX, 0); ctx.lineTo(pmX, CH); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      drawMapLabel(ctx, 'Evenaar (0°)', 14, eqY - 11, { font: '700 12px "Open Sans", sans-serif', color: '#fff3e8', halo: 'rgba(154, 42, 8, 0.92)' });
      drawMapLabel(ctx, '0°', pmX + 6, 74, { font: '700 11.5px "IBM Plex Mono", monospace', color: '#e0f2fe', halo: 'rgba(18, 72, 134, 0.9)' });

      [
        ['Noord-Amerika', -100, 46],
        ['Zuid-Amerika', -58, -15],
        ['Europa', 17, 53],
        ['Afrika', 20, 6],
        ['Azië', 90, 45],
        ['Oceanië', 136, -24]
      ].forEach(([txt, lon, lat]) => {
        const [x, y] = proj(lon, lat);
        drawMapLabel(ctx, txt, x, y, { font: '700 14.5px "Open Sans", sans-serif', align: 'center' });
      });

      drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 6000000, 3, 'km');
    }

    // AUSTRALIË-REEKS OVERLAYS
    if (series === 'australia') {
      if (idx === 1) {
        // Continentaal: Oceanië
        const [, capY] = proj(140, -23.5);
        const [, eqY] = proj(140, 0);
        ctx.save();
        ctx.setLineDash([8, 5]);
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = 'rgba(232, 91, 34, 0.85)';
        ctx.beginPath(); ctx.moveTo(0, eqY); ctx.lineTo(CW, eqY); ctx.stroke();
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.92)';
        ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawMapLabel(ctx, 'Steenbokskeerkring (23,5° ZB)', 16, capY - 10, { font: '700 12px "Open Sans", sans-serif', color: '#7c2d12' });
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 1500000, 3, 'km');
      } else if (idx === 2) {
        // Nationaal: Australië
        const [, capY] = proj(133, -23.5);
        ctx.save();
        ctx.setLineDash([9, 5]);
        ctx.strokeStyle = '#d95700';
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawMapLabel(ctx, 'Steenbokskeerkring (23,5° ZB)', 16, capY - 11, { font: '700 12px "Open Sans", sans-serif', color: '#7c2d12' });

        // Grote steden op exacte WGS84-coördinaten
        [
          { name: 'Canberra ★', lon: 149.13, lat: -35.28, fill: '#e85b22', r: 6.2, dx: -82, dy: 4 },
          { name: 'Sydney', lon: 151.21, lat: -33.87, r: 5.5, dx: 10, dy: 2 },
          { name: 'Melbourne', lon: 144.96, lat: -37.81, r: 5.2, dx: -76, dy: 6 },
          { name: 'Brisbane', lon: 153.02, lat: -27.47, r: 4.8, dx: 10, dy: 0 },
          { name: 'Perth', lon: 115.86, lat: -31.95, r: 4.8, dx: -48, dy: 0 },
          { name: 'Adelaide', lon: 138.60, lat: -34.93, r: 4.6, dx: -68, dy: 4 },
          { name: 'Darwin', lon: 130.84, lat: -12.46, r: 4.6, dx: -58, dy: -4 },
          { name: 'Alice Springs', lon: 133.88, lat: -23.70, r: 4.8, dx: 9, dy: 12 }
        ].forEach((c) => {
          const [x, y] = proj(c.lon, c.lat);
          drawCityDot(ctx, x, y, c.name, c);
        });

        // Mini-stippelkader om Sydney zodat leerlingen zien waar Lokaal ligt
        const [sx, sy] = proj(151.21, -33.87);
        ctx.save();
        ctx.strokeStyle = '#0f5143';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.strokeRect(sx - 12, sy - 12, 24, 24);
        ctx.restore();

        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 1000000, 2, 'km');
      } else if (idx === 3) {
        // Regionaal: De Outback (bovenop echt OpenTopoMap SRTM reliëf!)
        const [, capY] = proj(133, -23.5);
        ctx.save();
        ctx.setLineDash([9, 5]);
        ctx.strokeStyle = '#c2410c';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawMapLabel(ctx, 'Steenbokskeerkring · 23,5° ZB', 16, capY - 11, { font: '700 12.5px "Open Sans", sans-serif', color: '#7c2d12' });

        // Stuart Highway (A87) door Centraal-Australië
        const stuart = [
          [133.4, -18.0], [134.19, -19.65], [133.88, -23.70],
          [133.20, -25.18], [133.30, -26.0], [134.75, -29.01], [135.6, -30.8]
        ];
        ctx.save();
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.beginPath();
        stuart.forEach(([lo, la], i) => {
          const [x, y] = proj(lo, la);
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 5.5; ctx.stroke();
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3; ctx.stroke();

        // Lasseter Highway naar Uluru
        ctx.beginPath();
        ctx.moveTo(...proj(133.20, -25.18));
        ctx.lineTo(...proj(131.03, -25.34));
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.restore();

        drawMapLabel(ctx, 'Stuart Highway', ...proj(134.1, -21.5), { font: '700 12px "Open Sans", sans-serif', color: '#7c2d12' });
        drawMapLabel(ctx, 'TANAMIWOESTIJN', ...proj(129.8, -20.0), { font: '700 13px "Open Sans", sans-serif', align: 'center', color: '#7c3a14' });
        drawMapLabel(ctx, 'GIBSONWOESTIJN', ...proj(125.6, -24.8), { font: '700 13px "Open Sans", sans-serif', align: 'center', color: '#7c3a14' });
        drawMapLabel(ctx, 'SIMPSONWOESTIJN', ...proj(137.4, -25.2), { font: '700 13px "Open Sans", sans-serif', align: 'center', color: '#7c3a14' });
        drawMapLabel(ctx, 'MacDonnell Ranges', ...proj(132.7, -23.1), { font: 'italic 700 12px "Open Sans", sans-serif', align: 'center', color: '#4d2b12' });
        drawMapLabel(ctx, 'Eyremeer', ...proj(137.3, -28.6), { font: 'italic 700 12px "Open Sans", sans-serif', align: 'center', color: '#1b557a' });

        [
          { name: 'Alice Springs', lon: 133.88, lat: -23.70, fill: '#dc2626', r: 6.5, dx: 11, dy: 2 },
          { name: 'Uluru (Ayers Rock)', lon: 131.03, lat: -25.34, fill: '#c2410c', r: 6.2, dx: 11, dy: 3 },
          { name: 'Tennant Creek', lon: 134.19, lat: -19.65, fill: '#ffffff', r: 4.5, dx: 10, dy: 0 },
          { name: 'Coober Pedy', lon: 134.75, lat: -29.01, fill: '#ffffff', r: 4.5, dx: 10, dy: 0 }
        ].forEach((c) => {
          const [x, y] = proj(c.lon, c.lat);
          drawCityDot(ctx, x, y, c.name, c);
        });

        // Inzetkaart rechtsonder met échte OpenStreetMap-miniatuur van Sydney Centrum!
        const insetX = CW * 0.725, insetY = CH * 0.645, insetW = CW * 0.245, insetH = CH * 0.265;
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
        ctx.beginPath(); ctx.roundRect(insetX, insetY, insetW, insetH, 8); ctx.fill();
        const sydImg = imageCache['assets/maps/aus-4-sydney.png'];
        if (sydImg && sydImg.complete && sydImg.naturalWidth > 0) {
          ctx.drawImage(sydImg, insetX + 6, insetY + 26, insetW - 12, insetH - 52);
        }
        ctx.fillStyle = '#142421';
        ctx.font = '700 12px "Open Sans", sans-serif';
        ctx.fillText('Volgende stap (Lokaal):', insetX + 10, insetY + 17);
        ctx.fillStyle = '#0f5143';
        ctx.font = '700 11.5px "Open Sans", sans-serif';
        ctx.fillText('Sydney Centrum · 1 : 25.000', insetX + 10, insetY + insetH - 9);
        ctx.restore();

        drawTrueScaleBar(ctx, 275, CH - 28, lv.bounds.mPerPx, 400000, 2, 'km');
      } else if (idx === 4) {
        // Lokaal: Sydney Centrum (echte OpenStreetMap z=15!)
        const [opX, opY] = proj(151.2153, -33.8568);
        drawCityDot(ctx, opX, opY, 'Sydney Opera House', { fill: '#dc2626', r: 6, dx: 10, dy: 2 });
        const [brX, brY] = proj(151.2108, -33.8523);
        drawCityDot(ctx, brX, brY, 'Harbour Bridge', { fill: '#e85b22', r: 5.5, dx: -108, dy: -6 });
        drawTrueScaleBar(ctx, 275, CH - 28, lv.bounds.mPerPx, 600, 3, 'm');
      }
    }

    // NEDERLAND-REEKS OVERLAYS
    if (series === 'netherlands') {
      if (idx === 1) {
        // Continentaal: Europa (OpenTopoMap) + Nulmeridiaan
        const [x0] = proj(0, 51.5);
        ctx.save();
        ctx.strokeStyle = 'rgba(29, 111, 184, 0.9)';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([8, 5]);
        ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x0, CH); ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
        drawMapLabel(ctx, 'Nulmeridiaan (0°)', x0 + 8, 72, { font: '700 12px "Open Sans", sans-serif', color: '#0e4c8a' });
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 600000, 3, 'km');
      } else if (idx === 2) {
        // Nationaal: Nederland (PDOK BRT!)
        const [ux, uy] = proj(5.1214, 52.0907);
        ctx.save();
        ctx.beginPath(); ctx.arc(ux, uy, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#e85b22'; ctx.fill();
        ctx.lineWidth = 2; ctx.strokeStyle = '#ffffff'; ctx.stroke();
        ctx.restore();
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 75000, 3, 'km');
      } else if (idx === 3) {
        // Regionaal: Provincie Utrecht (PDOK BRT!)
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 15000, 3, 'km');
      } else if (idx === 4) {
        // Lokaal (stad): Utrecht Overzicht (PDOK BRT!)
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 3000, 3, 'km');
      } else if (idx === 5) {
        // Lokaal (centrum): Utrecht Centrum (PDOK BRT!) + herkenbare herkenningspunten
        [
          { name: 'Domtoren', lon: 5.1214, lat: 52.0907, fill: '#dc2626', r: 6, dx: 10, dy: 0 },
          { name: 'Utrecht Centraal', lon: 5.1102, lat: 52.0894, fill: '#0f5143', r: 5.8, dx: -116, dy: -12 },
          { name: 'Jaarbeurs', lon: 5.1055, lat: 52.0868, fill: '#e85b22', r: 5.5, dx: -74, dy: 12 },
          { name: 'Spoorwegmuseum', lon: 5.1312, lat: 52.0878, fill: '#dc2626', r: 5.5, dx: 10, dy: 2 }
        ].forEach((lm) => {
          const [x, y] = proj(lm.lon, lm.lat);
          drawCityDot(ctx, x, y, lm.name, lm);
        });
        drawTrueScaleBar(ctx, 22, CH - 28, lv.bounds.mPerPx, 600, 3, 'm');
      }
    }

    drawAttributionBadge(ctx, lv.attribution);
  }

  // ==========================================================================
  // 4. INTERACTIEVE CONTROLLER VOOR BEIDE SCHAALNIVEAU-REEKSEN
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

    const scaleIndPanel = document.getElementById('scaleIndPanel');
    const scaleIndRows = document.querySelectorAll('#scaleIndList .scale-ind-row');
    const arrowLabelIn = document.getElementById('arrowLabelIn');
    const arrowLabelOut = document.getElementById('arrowLabelOut');

    const levelsBySeries = { australia: AUS_LEVELS, netherlands: NL_LEVELS };

    // Offscreen canvassen per reeks (worden gevuld zodra de open-source afbeeldingen geladen zijn)
    const canvasesBySeries = {
      australia: AUS_LEVELS.map(() => {
        const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c;
      }),
      netherlands: NL_LEVELS.map(() => {
        const c = document.createElement('canvas'); c.width = CW; c.height = CH; return c;
      })
    };

    const imageCache = {};

    function rebuildOffscreenLevel(series, idx) {
      const lv = levelsBySeries[series][idx];
      const c = canvasesBySeries[series][idx];
      const cctx = c.getContext('2d');
      cctx.clearRect(0, 0, CW, CH);

      const img = imageCache[lv.mapSrc];
      if (img && img.complete && img.naturalWidth > 0) {
        cctx.drawImage(img, 0, 0, CW, CH);
      } else {
        // Zachte tijdelijke laad-achtergrond totdat het lokale beeld gereed is (~10 ms)
        cctx.fillStyle = '#c8e1f0';
        cctx.fillRect(0, 0, CW, CH);
      }
      drawLevelOverlays(cctx, series, idx, imageCache);
    }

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

    // Laad alle unieke open-source basiskaarten direct vooruit
    const uniqueSrcs = Array.from(new Set([
      ...AUS_LEVELS.map((l) => l.mapSrc),
      ...NL_LEVELS.map((l) => l.mapSrc)
    ]));

    uniqueSrcs.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        AUS_LEVELS.forEach((_, i) => rebuildOffscreenLevel('australia', i));
        NL_LEVELS.forEach((_, i) => rebuildOffscreenLevel('netherlands', i));
        renderCompareCanvases();
        renderFrame();
      };
      img.src = src;
      imageCache[src] = img;
    });

    // Direct eerste render
    AUS_LEVELS.forEach((_, i) => rebuildOffscreenLevel('australia', i));
    NL_LEVELS.forEach((_, i) => rebuildOffscreenLevel('netherlands', i));
    renderCompareCanvases();

    // State per reeks
    const state = {
      subView: 'australia',
      zoomBySeries: { australia: 0, netherlands: 200 },
      playing: false,
      direction: 1,
      compareGen: false,
      hintKaderUntil: 0
    };

    let animTarget = null;
    let arrowPulseTimer = null;
    let toastTimer = null;

    function getLevels() { return levelsBySeries[state.subView]; }
    function getCanvases() { return canvasesBySeries[state.subView]; }
    function getMaxZoom() { return (getLevels().length - 1) * 100; }
    function getZoom() { return state.zoomBySeries[state.subView]; }
    function setZoom(val) { state.zoomBySeries[state.subView] = Math.max(0, Math.min(getMaxZoom(), val)); }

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
        btn.addEventListener('click', () => animateTo(Number(btn.dataset.level)));
      });

      slider.max = String(getMaxZoom());
      sliderEndLeft.innerHTML = `Uitzoomen<br /><small>Mondiaal</small>`;
      sliderEndRight.innerHTML = state.subView === 'australia'
        ? `Inzoomen<br /><small>Lokaal (Sydney)</small>`
        : `Inzoomen<br /><small>Lokaal (1:25.000)</small>`;
    }

    // -----------------------------------------------------------------------
    // VLOEIENDE KADER-IN-KADER RENDERER (EXACTE WEB MERCATOR UITLIJNING!)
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

        const alphaNext = Math.min(1, Math.max(0, (easeT - 0.10) / 0.72));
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
          ctx.lineWidth = 3.2;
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

      infoLevel.textContent = lv.scaleLabel;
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

      scaleIndRows.forEach((row) => {
        row.classList.toggle('active', Number(row.dataset.scaleLevel) === lv.scaleIdx);
      });
    }

    function setCompareMode(enabled) {
      state.compareGen = enabled;
      singleStagePane.hidden = enabled;
      compareGenPane.hidden = !enabled;
      btnCompareGen.setAttribute('aria-pressed', String(enabled));
      btnCompareGen.textContent = enabled ? 'Terug naar zoom-animatie' : 'Vergelijk 1:25.000 ↔ 1:100.000';
      if (enabled) {
        state.playing = false;
        updatePlayButton();
        renderCompareCanvases();
        scaleIndRows.forEach((row) => row.classList.toggle('active', Number(row.dataset.scaleLevel) === 4));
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

      if (isAus && state.compareGen) setCompareMode(false);
      if (changed || levelStopsWrap.children.length !== getLevels().length) rebuildLevelStops();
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

    scaleIndRows.forEach((row) => {
      row.addEventListener('click', () => {
        const b11Lv = Number(row.dataset.scaleLevel);
        if (state.compareGen) setCompareMode(false);
        if (state.subView === 'australia') animateTo(b11Lv);
        else animateTo(b11Lv === 4 ? 5 : b11Lv);
      });
    });

    function pulseHint(target, message = '') {
      scaleIndPanel.classList.remove('hint-glow');
      scaleIndRows.forEach((r) => r.classList.remove('hint-pulse'));

      if (target === 'scales') {
        scaleIndPanel.classList.add('hint-glow');
        scaleIndRows.forEach((r) => r.classList.add('hint-pulse'));
        setTimeout(() => {
          scaleIndPanel.classList.remove('hint-glow');
          scaleIndRows.forEach((r) => r.classList.remove('hint-pulse'));
        }, 4500);
      } else if (target === 'arrow-out') {
        scaleIndPanel.classList.add('hint-glow');
        arrowLabelOut.classList.add('pulse-active');
        setTimeout(() => {
          scaleIndPanel.classList.remove('hint-glow');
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
