/**
 * ============================================================================
 * DEEL 2: ANIMATIE SCHAALNIVEAUS (AUSTRALIË-REEKS) & KAARTSCHAAL (KAART A-D)
 * Gebaseerd op Bron 11 en de 4 Nederlandse voorbeeldkaarten (Utrecht/Nederland)
 * ============================================================================
 */

window.GEO_SCALES = (function () {
  'use strict';

  const AUS_LEVELS = [
  {
    idx: 0,
    id: 'mondiaal',
    bron11: 'Mondiaal (wereld)',
    shortName: 'Mondiaal',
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
    bron11: 'Continentaal (landen, werelddeel)',
    shortName: 'Continentaal',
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
    bron11: 'Nationaal (land)',
    shortName: 'Nationaal',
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
    bron11: 'Regionaal (streek, provincie, landsdeel)',
    shortName: 'Regionaal',
    place: 'De Outback (Centraal-Australië)',
    scaleText: 'ca. 1 : 4.000.000',
    detail: 'Een grote streek in beeld: woestijnnamen, droge rivierbeddingen, Uluru, Alice Springs en lange doorgaande snelwegen (Stuart Highway). Afzonderlijke straten en huizen zijn nog niet zichtbaar.',
    use: 'Een streek of landsdeel onderzoeken, zoals droogte in de Outback of een autoroute door het binnenland.',
    kaderLabel: '→ Lokaal: Sydney Centrum',
    // Locator-kader rechtsonder dat de sprong naar lokaal (Sydney) verbeeldt
    kaderRect: { x: 0.72, y: 0.64, w: 0.24, h: 0.26 },
    photo: { src: '../australie-kaart/img/alice-springs-uluru.jpg', caption: 'Outback · Uluru' }
  },
  {
    idx: 4,
    id: 'lokaal',
    bron11: 'Lokaal (plaats)',
    shortName: 'Lokaal',
    place: 'Sydney Centrum (CBD)',
    scaleText: '1 : 25.000',
    detail: 'Zeer veel detail (weinig generalisatie): afzonderlijke gebouwen (Opera House, Town Hall), parken, smalle straten, straatnamen, tramlijn en een schaalstok in meters!',
    use: 'Een wandelroute uitstippelen door het centrum of een nieuwe tramlijn in Sydney plannen.',
    kaderLabel: null,
    kaderRect: null,
    photo: { src: '../australie-kaart/img/sydney.jpg', caption: 'Sydney Harbour' }
  }
];

  const NL_MAPS = [
  {
    idx: 0,
    letter: 'D',
    title: 'Nederland',
    scale: '1 : 3.000.000',
    bron11Level: 2, // Nationaal
    bron11Label: 'Nationaal (land)',
    routeUse: 'Overzicht van een groot gebied · schaalstok in km (0–75 km)',
    desc: 'Heel Nederland staat op de kaart. Utrecht is nog maar een rode stip; dorpen, provinciegrenzen en dijken zijn door generalisatie verdwenen. Het zwarte kader 12 C wijst aan waar Kaart C (Provincie Utrecht) ligt.',
    img: 'assets/kaart-d-nederland.jpg',
    // Exact gemeten pixelpercentages van kader 12 C op kaart-d-nederland.jpg
    kader: { left: 39.1, top: 34.1, width: 16.1, height: 12.8, label: '→ 12 C · Provincie Utrecht' }
  },
  {
    idx: 1,
    letter: 'C',
    title: 'Provincie Utrecht',
    scale: '1 : 500.000',
    bron11Level: 3, // Regionaal
    bron11Label: 'Regionaal (provincie)',
    routeUse: 'Geschikt voor een autoroute · schaalstok in km (0–10 km)',
    desc: 'Vrijwel de hele provincie Utrecht is zichtbaar. Kleine plaatsen worden stippen en alleen hoofdwegen en autosnelwegen blijven over. Het zwarte kader 12 B laat zien waar Kaart B (Utrecht Overzicht) ligt.',
    img: 'assets/kaart-c-provincie-utrecht.jpg',
    // Exact gemeten pixelpercentages van kader 12 B op kaart-c-provincie-utrecht.jpg
    kader: { left: 39.8, top: 30.86, width: 19.3, height: 15.04, label: '→ 12 B · Utrecht Overzicht' }
  },
  {
    idx: 2,
    letter: 'B',
    title: 'Utrecht (Overzicht)',
    scale: '1 : 100.000',
    bron11Level: 4, // Lokaal (stedelijk)
    bron11Label: 'Lokaal / Stedelijk (stad)',
    routeUse: 'Geschikt voor een fietsroute · schaalstok in km (0–2,5 km)',
    desc: 'De kaart is gegeneraliseerd: afzonderlijke gebouwen zijn gekleurde wijkvlakken geworden en smalle straten en straatnamen zijn verdwenen. Het zwarte kader 12 A toont precies het gebied van Kaart A (Utrecht Centrum).',
    img: 'assets/kaart-b-utrecht-overzicht.jpg',
    // Exact gemeten pixelpercentages van kader 12 A op kaart-b-utrecht-overzicht.jpg
    kader: { left: 42.4, top: 38.1, width: 24.5, height: 18.6, label: '→ 12 A · Utrecht Centrum' }
  },
  {
    idx: 3,
    letter: 'A',
    title: 'Utrecht (Centrum)',
    scale: '1 : 25.000',
    bron11Level: 4, // Lokaal
    bron11Label: 'Lokaal (plaats / centrum)',
    routeUse: 'Geschikt voor een wandelroute · schaalstok in meters (0–600 m)',
    desc: 'Het centrum van Utrecht is in groot detail zichtbaar: afzonderlijke gebouwen (Domkerk, Jaarbeurs, Spoorwegmuseum), smalle straten, straatnamen en parken staan erop.',
    img: 'assets/kaart-a-utrecht-centrum.jpg',
    kader: null
  }
];

/* ============================================================================
   HULPFUNCTIES VOOR HET TEKENEN VAN DE 5 AUSTRALIË-SCHAALKAARTEN (OFFSCREEN)
   Elk niveau wordt éénmaal haarscherp op een offscreen canvas (960x620)
   getekend zodat de vloeiende kader-in-kader animatie op 60 fps draait!
   ============================================================================ */

const CW = 960;
const CH = 620;

function drawScaleBar(ctx, x, y, widthPx, labels, unit) {
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.strokeStyle = 'rgba(20, 36, 33, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x - 10, y - 22, widthPx + 52, 36, 7);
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
  // Lichte tint binnen kader
  ctx.fillStyle = highlight ? 'rgba(232, 91, 34, 0.20)' : 'rgba(232, 91, 34, 0.08)';
  ctx.fillRect(rx, ry, rw, rh);

  // Dubbele rand: wit + zwart/oranje kader (precies zoals Bron 12 A/B/C)
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = highlight ? 6 : 4.5;
  ctx.strokeRect(rx, ry, rw, rh);

  ctx.strokeStyle = highlight ? '#e85b22' : '#142421';
  ctx.lineWidth = highlight ? 3.2 : 2.4;
  ctx.strokeRect(rx, ry, rw, rh);

  // Label-badge op de bovenrand van het kader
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

/**
 * Niveau 0: MONDIAAL (Wereldkaart / Wereldbol-overzicht met kader om Oceanië)
 */
function buildLevel0Canvas() {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');

  // Oceaan-achtergrond
  const bg = ctx.createLinearGradient(0, 0, 0, CH);
  bg.addColorStop(0, '#c6e4f7');
  bg.addColorStop(0.5, '#a2d2ee');
  bg.addColorStop(1, '#c6e4f7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CW, CH);

  // Gradennet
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

  // Evenaar & Nulmeridiaan subtiel
  ctx.strokeStyle = 'rgba(232, 91, 34, 0.72)';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 5]);
  ctx.beginPath(); ctx.moveTo(0, CH * 0.5); ctx.lineTo(CW, CH * 0.5); ctx.stroke();
  ctx.strokeStyle = 'rgba(29, 111, 184, 0.65)';
  ctx.beginPath(); ctx.moveTo(CW * 0.5, 0); ctx.lineTo(CW * 0.5, CH); ctx.stroke();
  ctx.setLineDash([]);

  // Echte continenten uit GEO_WORLD_PATHS (1000x500 -> CW x CH)
  const paths = window.GEO_WORLD_PATHS;
  if (paths) {
    ctx.save();
    ctx.scale(CW / 1000, CH / 500);
    Object.entries(paths).forEach(([cont, list]) => {
      ctx.fillStyle = cont === 'oceanie' ? '#f2a16b' : cont === 'antarctica' ? '#edf4f7' : '#d2e2be';
      ctx.strokeStyle = cont === 'oceanie' ? '#a63e0f' : '#6c8574';
      ctx.lineWidth = cont === 'oceanie' ? 1.4 : 0.7;
      list.forEach((d) => {
        const p = new Path2D(d);
        ctx.fill(p);
        ctx.stroke(p);
      });
    });
    ctx.restore();
  }

  // Labels
  ctx.font = '700 14px "Open Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#234039';
  const labels = [
    ['Noord-Amerika', 0.21, 0.27],
    ['Zuid-Amerika', 0.31, 0.66],
    ['Europa', 0.55, 0.22],
    ['Afrika', 0.56, 0.52],
    ['Azië', 0.74, 0.27],
    ['Oceanië', 0.85, 0.70]
  ];
  labels.forEach(([txt, fx, fy]) => {
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.82)';
    ctx.strokeText(txt, fx * CW, fy * CH);
    ctx.fillText(txt, fx * CW, fy * CH);
  });

  // Evenaar label
  ctx.font = '700 11px "Open Sans", sans-serif';
  ctx.fillStyle = '#c84514';
  ctx.textAlign = 'left';
  ctx.fillText('Evenaar (0°)', 12, CH * 0.5 - 7);

  drawScaleBar(ctx, 20, CH - 24, 150, ['0', '2500', '5000'], 'km');
  return c;
}

/**
 * Projecteer WGS84 [lon, lat] naar canvas-coördinaten binnen een bounding box.
 */
function makeProjector(bounds) {
  return (lon, lat) => {
    const x = ((lon - bounds.lonMin) / (bounds.lonMax - bounds.lonMin)) * CW;
    const y = ((bounds.latMax - lat) / (bounds.latMax - bounds.latMin)) * CH;
    return [x, y];
  };
}

function drawWorldSubregion(ctx, bounds, ausFill, otherFill) {
  const proj = makeProjector(bounds);
  const paths = window.GEO_WORLD_PATHS;
  if (paths) {
    // GEO_WORLD_PATHS is 1000x500 equirectangular: lon = x/1000*360 - 180, lat = 90 - y/500*180
    const sx = (360 / (bounds.lonMax - bounds.lonMin)) * (CW / 1000);
    const sy = (180 / (bounds.latMax - bounds.latMin)) * (CH / 500);
    const tx = -((bounds.lonMin + 180) / 360) * 1000;
    const ty = -((90 - bounds.latMax) / 180) * 500;

    ctx.save();
    ctx.scale(sx, sy);
    ctx.translate(tx, ty);
    Object.entries(paths).forEach(([cont, list]) => {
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

  // Teken Australië altijd met hoge precisie uit AUS_THEMATIC_DATA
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

/**
 * Niveau 1: CONTINENTAAL (Oceanië — met kader om Australië)
 */
function buildLevel1Canvas() {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');

  const bounds = { lonMin: 98, lonMax: 184, latMax: 6, latMin: -52 };
  const proj = makeProjector(bounds);

  const bg = ctx.createLinearGradient(0, 0, CW, CH);
  bg.addColorStop(0, '#b5dcf4');
  bg.addColorStop(1, '#92c7e8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CW, CH);

  // Gradenlijnen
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

  // Evenaar & Steenbokskeerkring
  const [, eqY] = proj(120, 0);
  ctx.save();
  ctx.setLineDash([7, 5]);
  ctx.strokeStyle = 'rgba(232, 91, 34, 0.78)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, eqY); ctx.lineTo(CW, eqY); ctx.stroke();

  const [, capY] = proj(120, -23.5);
  ctx.strokeStyle = 'rgba(217, 130, 18, 0.85)';
  ctx.beginPath(); ctx.moveTo(0, capY); ctx.lineTo(CW, capY); ctx.stroke();
  ctx.restore();

  drawWorldSubregion(ctx, bounds, '#f2d3a2', '#d2e2be');

  // Oceaan- & landenlabels
  ctx.font = 'italic 600 15px "Playfair Display", Georgia, serif';
  ctx.fillStyle = '#25608a';
  ctx.textAlign = 'center';
  const seas = [
    ['INDISCHE OCEAAN', 108, -32],
    ['STILLE OCEAAN', 168, -14],
    ['KORAALZEE', 156, -18],
    ['TASMANZEE', 161, -38]
  ];
  seas.forEach(([t, lon, lat]) => {
    const [x, y] = proj(lon, lat);
    ctx.fillText(t, x, y);
  });

  ctx.font = '700 15px "Open Sans", sans-serif';
  ctx.fillStyle = '#1d332d';
  const places = [
    ['AUSTRALIË', 134, -25.5],
    ['Nieuw-Zeeland', 172, -41.5],
    ['Papoea-Nieuw-Guinea', 146, -6.5],
    ['Indonesië', 117, -4.0]
  ];
  places.forEach(([t, lon, lat]) => {
    const [x, y] = proj(lon, lat);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.86)';
    ctx.strokeText(t, x, y);
    ctx.fillText(t, x, y);
  });

  ctx.font = '700 11px "Open Sans", sans-serif';
  ctx.fillStyle = '#b45309';
  ctx.textAlign = 'left';
  ctx.fillText('Steenbokskeerkring (23,5° ZB)', 14, capY - 6);

  drawScaleBar(ctx, 20, CH - 24, 150, ['0', '1000', '2000'], 'km');
  return c;
}

/**
 * Niveau 2: NATIONAAL (Australië — landschap, steden, Steenbokskeerkring & kader Outback)
 */
function buildLevel2Canvas() {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');

  const bounds = { lonMin: 108.5, lonMax: 159.5, latMax: -8.0, latMin: -46.0 };
  const proj = makeProjector(bounds);

  const bg = ctx.createLinearGradient(0, 0, 0, CH);
  bg.addColorStop(0, '#bde1f5');
  bg.addColorStop(1, '#9acae8');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CW, CH);

  // Gradenraster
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

  // Buureilanden + Australië met Bosatlas-reliëfkleur (groene rand, droge Outback-kern)
  drawWorldSubregion(ctx, bounds, '#f2d9ae', '#d4e2c3');

  // Clip binnen Australië voor vegetatie-rand & gebergte
  const aus = window.AUS_THEMATIC_DATA?.AUS_COASTLINE;
  if (aus?.features) {
    ctx.save();
    ctx.beginPath();
    aus.features.forEach((f) => {
      f.geometry.coordinates.forEach((ring) => {
        ring.forEach(([lon, lat], i) => {
          const [x, y] = proj(lon, lat);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
      });
    });
    ctx.clip();

    // Groene kustranden (oost, noord, zuidwest)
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

    // Droge Outback kern-tint
    const [cx, cy] = proj(131.5, -25.5);
    const outbackGlow = ctx.createRadialGradient(cx, cy, 20, cx, cy, 250);
    outbackGlow.addColorStop(0, 'rgba(232, 147, 84, 0.56)');
    outbackGlow.addColorStop(1, 'rgba(232, 147, 84, 0)');
    ctx.fillStyle = outbackGlow;
    ctx.fillRect(0, 0, CW, CH);

    // Grote Scheidingsgebergte (oostelijke bergrug)
    const gdrPts = [[145.5, -16], [148.5, -22], [151.5, -28], [150.2, -33.5], [148.3, -36.5], [145.8, -37.6]];
    ctx.strokeStyle = 'rgba(155, 102, 58, 0.45)';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    gdrPts.forEach(([lon, lat], idx) => {
      const [x, y] = proj(lon, lat);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Deelstaatgrenzen (subtiele stippellijnen)
    ctx.strokeStyle = 'rgba(110, 84, 60, 0.52)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    const borders = [
      [[129, -14.8], [129, -31.7]],
      [[138, -16.6], [138, -26], [141, -26], [141, -38.1]],
      [[129, -26], [141, -26]],
      [[141, -29], [153.5, -28.2]],
      [[141, -34], [149.9, -37.5]]
    ];
    borders.forEach((seg) => {
      ctx.beginPath();
      seg.forEach(([lon, lat], idx) => {
        const [x, y] = proj(lon, lat);
        if (idx === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.stroke();
    });
    ctx.setLineDash([]);
    ctx.restore();
  }

  // Steenbokskeerkring (23,5° ZB) dwars door Australië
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

  // Grote steden als stippen (generalisatie op nationaal niveau)
  const cities = [
    { name: 'Canberra ★', lon: 149.1, lat: -35.3, capital: true, dx: -72, dy: 4 },
    { name: 'Sydney', lon: 151.2, lat: -33.87, major: true, dx: 10, dy: 4 },
    { name: 'Melbourne', lon: 144.96, lat: -37.81, major: true, dx: -12, dy: 18 },
    { name: 'Brisbane', lon: 153.0, lat: -27.47, dx: 10, dy: 4 },
    { name: 'Perth', lon: 115.86, lat: -31.95, dx: -44, dy: 4 },
    { name: 'Adelaide', lon: 138.6, lat: -34.93, dx: -60, dy: 14 },
    { name: 'Darwin', lon: 130.84, lat: -12.46, dx: -52, dy: -6 },
    { name: 'Alice Springs', lon: 133.88, lat: -23.7, dx: 9, dy: 13 }
  ];

  cities.forEach((ct) => {
    const [x, y] = proj(ct.lon, ct.lat);
    ctx.beginPath();
    ctx.arc(x, y, ct.capital || ct.major ? 5.5 : 4, 0, Math.PI * 2);
    ctx.fillStyle = ct.capital ? '#e85b22' : '#c02626';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();

    ctx.font = ct.capital || ct.major ? '700 12.5px "Open Sans", sans-serif' : '600 11.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#142421';
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.strokeText(ct.name, x + ct.dx, y + ct.dy);
    ctx.fillText(ct.name, x + ct.dx, y + ct.dy);
  });

  // Subtiele stip-cirkel bij Sydney om te laten zien waar de lokale kaart straks ligt
  const [sydX, sydY] = proj(151.2, -33.87);
  ctx.save();
  ctx.strokeStyle = '#0f5143';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([3, 3]);
  ctx.strokeRect(sydX - 11, sydY - 11, 22, 22);
  ctx.restore();

  // Label Outback
  ctx.font = '700 17px "Playfair Display", Georgia, serif';
  ctx.fillStyle = 'rgba(130, 56, 18, 0.84)';
  ctx.textAlign = 'center';
  const [obX, obY] = proj(132, -26.5);
  ctx.fillText('DE OUTBACK', obX, obY);

  drawScaleBar(ctx, 20, CH - 24, 150, ['0', '500', '1000'], 'km');
  return c;
}

/**
 * Niveau 3: REGIONAAL (De Outback — Centraal-Australië met woestijnen, Stuart Highway & Uluru)
 */
function buildLevel3Canvas() {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');

  const bounds = { lonMin: 121.0, lonMax: 141.5, latMax: -17.5, latMin: -31.5 };
  const proj = makeProjector(bounds);

  // Warm droog woestijn-/steppe-palet
  const bg = ctx.createLinearGradient(0, 0, CW, CH);
  bg.addColorStop(0, '#f3d7a8');
  bg.addColorStop(0.5, '#eebc82');
  bg.addColorStop(1, '#e6ae73');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, CW, CH);

  // Reliëf-vlekken voor zandwoestijnen en bergruggen
  const deserts = [
    { name: 'TANAMIWOESTIJN', lon: 130.5, lat: -20.2, rx: 140, ry: 55 },
    { name: 'GIBSONWOESTIJN', lon: 125.0, lat: -24.5, rx: 130, ry: 65 },
    { name: 'SIMPSONWOESTIJN', lon: 137.4, lat: -25.4, rx: 115, ry: 72 },
    { name: 'GROTE VICTORIAWOESTIJN', lon: 127.8, lat: -29.0, rx: 175, ry: 55 }
  ];
  deserts.forEach((d) => {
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

  // MacDonnell Ranges (gebergterug rond Alice Springs)
  ctx.save();
  ctx.strokeStyle = 'rgba(133, 76, 38, 0.52)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const [m1x, m1y] = proj(131.5, -23.6);
  const [m2x, m2y] = proj(135.4, -23.7);
  ctx.moveTo(m1x, m1y); ctx.lineTo(m2x, m2y);
  ctx.stroke();
  ctx.font = 'italic 600 11.5px "Open Sans", sans-serif';
  ctx.fillStyle = '#5c3419';
  ctx.fillText('MacDonnell Ranges', (m1x + m2x) / 2 - 42, m1y - 12);
  ctx.restore();

  // Zoutmeren (Lake Amadeus & Lake Eyre / Kati Thanda)
  const lakes = [
    { name: 'Amadeusmeer (zout)', lon: 130.9, lat: -24.8, rx: 46, ry: 12 },
    { name: 'Eyremeer (Kati Thanda)', lon: 137.3, lat: -28.5, rx: 48, ry: 34 }
  ];
  lakes.forEach((lk) => {
    const [x, y] = proj(lk.lon, lk.lat);
    ctx.save();
    ctx.fillStyle = '#bce0f2';
    ctx.strokeStyle = '#5b99ba';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.ellipse(x, y, lk.rx, lk.ry, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = 'italic 600 11px "Open Sans", sans-serif';
    ctx.fillStyle = '#1f5a7a';
    ctx.textAlign = 'center';
    ctx.fillText(lk.name, x, y + lk.ry + 14);
    ctx.restore();
  });

  // Deelstaatgrenzen (NT / WA / SA / QLD)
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

  // Steenbokskeerkring dwars door de Outback (vlak boven Alice Springs!)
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

  // Stuart Highway (belangrijkste doorgaande autoweg van noord naar zuid!)
  const stuartPts = [
    [133.5, -17.5], [134.19, -19.65], [133.88, -23.70], [133.20, -25.18],
    [133.25, -26.0], [134.75, -29.01], [135.8, -31.5]
  ];
  ctx.save();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 6;
  ctx.beginPath();
  stuartPts.forEach(([lon, lat], i) => {
    const [x, y] = proj(lon, lat);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  ctx.strokeStyle = '#e5a00d';
  ctx.lineWidth = 3.2;
  ctx.stroke();

  // Zijweg naar Uluru (Lasseter Highway)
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

  // Plaatsen & bezienswaardigheden (kleine plaatsen als stippen, net als op Kaart C!)
  const spots = [
    { name: 'Alice Springs', lon: 133.88, lat: -23.70, major: true },
    { name: 'Uluru (Ayers Rock)', lon: 131.03, lat: -25.34, landmark: true },
    { name: 'Tennant Creek', lon: 134.19, lat: -19.65 },
    { name: 'Coober Pedy', lon: 134.75, lat: -29.01 },
    { name: 'Yulara', lon: 130.98, lat: -25.24, small: true }
  ];
  spots.forEach((s) => {
    if (s.small) return;
    const [x, y] = proj(s.lon, s.lat);
    ctx.beginPath();
    ctx.arc(x, y, s.major ? 7 : s.landmark ? 6.5 : 4.5, 0, Math.PI * 2);
    ctx.fillStyle = s.landmark ? '#c2410c' : s.major ? '#dc2626' : '#ffffff';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = s.major || s.landmark ? '#ffffff' : '#142421';
    ctx.stroke();

    ctx.font = s.major || s.landmark ? '700 13.5px "Open Sans", sans-serif' : '600 12px "Open Sans", sans-serif';
    ctx.fillStyle = '#142421';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx.strokeText(s.name, x + 11, y + 4);
    ctx.fillText(s.name, x + 11, y + 4);
  });

  // Rechtsonder: nette inzetkaart "Sprong naar Lokaal: Sydney Centrum (oostkust)"
  const insetX = CW * 0.72;
  const insetY = CH * 0.64;
  const insetW = CW * 0.24;
  const insetH = CH * 0.26;
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.beginPath();
  ctx.roundRect(insetX, insetY, insetW, insetH, 8);
  ctx.fill();

  // Mini-preview van Sydney Harbour binnen de inzetkaart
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

/**
 * Niveau 4: LOKAAL (Sydney Centrum 1 : 25.000 — losse gebouwen, smalle straten, straatnamen!)
 * Geïnspireerd op Kaart A (Utrecht Centrum 1 : 25.000) zodat het contrast met uitzoomen
 * en het begrip generalisatie direct zichtbaar zijn.
 */
function buildLevel4Canvas() {
  const c = document.createElement('canvas');
  c.width = CW;
  c.height = CH;
  const ctx = c.getContext('2d');

  // Basis bebouwd gebied licht beige-wit (stratenachtergrond)
  ctx.fillStyle = '#f6f3eb';
  ctx.fillRect(0, 0, CW, CH);

  // 1. Water: Sydney Harbour (Port Jackson), Darling Harbour, Circular Quay, Farm Cove
  ctx.save();
  ctx.fillStyle = '#9ed2ef';
  ctx.strokeStyle = '#539ac2';
  ctx.lineWidth = 2;

  // Hoofdhaven bovenin
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(CW, 0);
  ctx.lineTo(CW, 240);
  // Woolloomooloo Bay
  ctx.lineTo(840, 240);
  ctx.lineTo(825, 315);
  ctx.lineTo(775, 315);
  ctx.lineTo(760, 225);
  // Mrs Macquaries Point -> Farm Cove
  ctx.lineTo(705, 198);
  ctx.lineTo(660, 268);
  ctx.lineTo(590, 265);
  // Bennelong Point (Opera House!)
  ctx.lineTo(575, 160);
  ctx.lineTo(540, 156);
  // Circular Quay
  ctx.lineTo(530, 248);
  ctx.lineTo(445, 250);
  // The Rocks / Dawes Point
  ctx.lineTo(430, 148);
  ctx.lineTo(355, 146);
  ctx.lineTo(300, 195);
  // Barangaroo & Darling Harbour (westzijde)
  ctx.lineTo(255, 235);
  ctx.lineTo(240, 560);
  ctx.lineTo(138, 560);
  ctx.lineTo(132, 235);
  ctx.lineTo(0, 215);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Veerboot-routes in de haven (stippellijn)
  ctx.strokeStyle = '#216999';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([5, 5]);
  ctx.beginPath(); ctx.moveTo(490, 246); ctx.quadraticCurveTo(500, 110, 680, 65); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(480, 246); ctx.quadraticCurveTo(440, 105, 210, 82); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 2. Parken (Bosatlas groen met subtiele stippen)
  const parks = [
    { name: 'Royal Botanic Garden', x: 585, y: 270, w: 175, h: 145 },
    { name: 'Hyde Park', x: 540, y: 425, w: 105, h: 165 },
    { name: 'The Domain', x: 675, y: 418, w: 120, h: 115 },
    { name: 'Wynyard Park', x: 376, y: 318, w: 46, h: 52 },
    { name: 'Barangaroo', x: 258, y: 225, w: 48, h: 115 }
  ];
  parks.forEach((p) => {
    ctx.save();
    ctx.fillStyle = '#c5e2a8';
    ctx.strokeStyle = '#7ba863';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(p.x, p.y, p.w, p.h, 8);
    ctx.fill();
    ctx.stroke();

    // Kleine groene boomstipjes
    ctx.fillStyle = '#7bb05c';
    for (let bx = p.x + 12; bx < p.x + p.w - 10; bx += 22) {
      for (let by = p.y + 14; by < p.y + p.h - 10; by += 22) {
        ctx.beginPath();
        ctx.arc(bx + ((by * 7) % 7), by, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  });

  // 3. Afzonderlijke bouwblokken & losse gebouwen (typisch 1 : 25.000 — Kaart A roze!)
  ctx.save();
  ctx.fillStyle = '#f2b7b7';
  ctx.strokeStyle = '#cc7d7d';
  ctx.lineWidth = 1;

  // Stratengrid in Sydney CBD (tussen Darling Harbour x=270 en Hyde Park x=535)
  const cols = [278, 326, 374, 428, 480];
  const rows = [265, 315, 368, 422, 476, 532];
  cols.forEach((bx, ci) => {
    rows.forEach((by, ri) => {
      if (ci === 2 && ri === 1) return; // Wynyard Park
      if (ci === 0 && ri < 2) return;   // Barangaroo
      const bw = 37;
      const bh = 40;
      // Teken 2 tot 4 afzonderlijke gebouwen per blok zodat leerlingen losse panden zien!
      ctx.fillRect(bx, by, bw * 0.48, bh * 0.52);
      ctx.strokeRect(bx, by, bw * 0.48, bh * 0.52);
      ctx.fillRect(bx + bw * 0.54, by, bw * 0.46, bh * 0.44);
      ctx.strokeRect(bx + bw * 0.54, by, bw * 0.46, bh * 0.44);
      ctx.fillRect(bx, by + bh * 0.58, bw * 0.58, bh * 0.42);
      ctx.strokeRect(bx, by + bh * 0.58, bw * 0.58, bh * 0.42);
      ctx.fillRect(bx + bw * 0.64, by + bh * 0.50, bw * 0.36, bh * 0.50);
      ctx.strokeRect(bx + bw * 0.64, by + bh * 0.50, bw * 0.36, bh * 0.50);
    });
  });

  // The Rocks & Pyrmont (west) & Woolloomooloo (oost)
  const extraBlocks = [
    [340, 175, 40, 26], [388, 175, 36, 32], [322, 212, 44, 34], [374, 214, 46, 28],
    [32, 250, 78, 46], [32, 310, 78, 52], [32, 378, 78, 56], [32, 452, 78, 60],
    [820, 335, 95, 42], [820, 392, 95, 48], [820, 456, 95, 52], [820, 522, 95, 56],
    [668, 548, 118, 44]
  ];
  extraBlocks.forEach(([x, y, w, h]) => {
    ctx.fillRect(x, y, w * 0.47, h);
    ctx.strokeRect(x, y, w * 0.47, h);
    ctx.fillRect(x + w * 0.53, y, w * 0.47, h);
    ctx.strokeRect(x + w * 0.53, y, w * 0.47, h);
  });
  ctx.restore();

  // 4. Smalle straten, hoofdwegen & Light Rail (tramlijn!)
  ctx.save();
  // Hoofdwegen (wit met grijze rand)
  const drawRoad = (pts, width, color = '#ffffff', border = '#a8a29e') => {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.strokeStyle = border; ctx.lineWidth = width + 2; ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };

  // George Street, Pitt Street, Elizabeth Street, Macquarie Street
  drawRoad([[420, 252], [420, 610]], 8, '#fff7d6', '#b89f5d');
  drawRoad([[472, 252], [472, 610]], 6.5);
  drawRoad([[528, 252], [528, 610]], 7, '#fff7d6', '#b89f5d');
  drawRoad([[574, 245], [574, 425]], 6.5);
  // Dwarsstraten: Bridge St, Martin Place, Market St, Park St
  drawRoad([[265, 307], [574, 307]], 6.5);
  drawRoad([[265, 360], [574, 360]], 6);
  drawRoad([[265, 414], [655, 414]], 7, '#fff7d6', '#b89f5d');
  drawRoad([[265, 468], [805, 468]], 7.5, '#fff7d6', '#b89f5d');
  drawRoad([[265, 524], [655, 524]], 6);

  // Sydney Harbour Bridge (grote brug over de haven!)
  drawRoad([[420, 0], [412, 165], [405, 255]], 13, '#fde08d', '#9a6b16');

  // Light Rail / Tramlijn door George Street naar Circular Quay
  ctx.strokeStyle = '#0f5143';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([7, 4]);
  ctx.beginPath();
  ctx.moveTo(492, 256);
  ctx.lineTo(420, 256);
  ctx.lineTo(420, 605);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // 5. Bijzondere gebouwen (opvallend rood, exact zoals Kaart A: Jaarbeurs/Stadhuis!)
  const landmarks = [
    { name: 'Sydney Opera House', x: 545, y: 162, w: 30, h: 32, lx: 586, ly: 174 },
    { name: 'Town Hall (Stadhuis)', x: 382, y: 478, w: 30, h: 24, lx: 300, ly: 492 },
    { name: 'Sydney Tower Eye', x: 444, y: 424, w: 20, h: 20, lx: 432, ly: 454 },
    { name: 'Art Gallery NSW', x: 702, y: 432, w: 34, h: 22, lx: 742, ly: 446 },
    { name: 'Station Circular Quay', x: 454, y: 245, w: 66, h: 14, lx: 486, ly: 238, station: true }
  ];
  landmarks.forEach((lm) => {
    ctx.save();
    ctx.fillStyle = lm.station ? '#5c6664' : '#dc3522';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(lm.x, lm.y, lm.w, lm.h, 3);
    ctx.fill();
    ctx.stroke();

    ctx.font = '700 11.5px "Open Sans", sans-serif';
    ctx.fillStyle = '#142421';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.textAlign = lm.station ? 'center' : 'left';
    ctx.strokeText(lm.name, lm.lx, lm.ly);
    ctx.fillText(lm.name, lm.lx, lm.ly);
    ctx.restore();
  });

  // 6. Straatnamen, parknamen & waternamen (uniek voor 1 : 25.000!)
  ctx.save();
  ctx.font = 'italic 700 16px "Playfair Display", Georgia, serif';
  ctx.fillStyle = '#1c5a82';
  ctx.textAlign = 'center';
  ctx.fillText('SYDNEY HARBOUR', 680, 96);
  ctx.font = 'italic 600 12.5px "Playfair Display", Georgia, serif';
  ctx.fillText('Darling', 190, 385);
  ctx.fillText('Harbour', 190, 402);

  // Harbour Bridge label
  ctx.font = '700 11.5px "Open Sans", sans-serif';
  ctx.fillStyle = '#5c3b08';
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 3;
  ctx.strokeText('Sydney Harbour Bridge', 322, 92);
  ctx.fillText('Sydney Harbour Bridge', 322, 92);

  // Parknamen
  ctx.font = 'italic 700 12px "Open Sans", sans-serif';
  ctx.fillStyle = '#255222';
  ctx.fillText('Royal Botanic', 672, 336);
  ctx.fillText('Garden', 672, 352);
  ctx.fillText('Hyde Park', 592, 512);

  // Straatnamen
  ctx.font = '600 10.5px "Open Sans", sans-serif';
  ctx.fillStyle = '#33413d';
  ctx.textAlign = 'left';
  ctx.fillText('Bridge Street', 310, 303);
  ctx.fillText('Park Street', 548, 464);

  // Verticale straatnaam George Street (met tram-icoontje)
  ctx.save();
  ctx.translate(416, 420);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '700 10.5px "Open Sans", sans-serif';
  ctx.fillStyle = '#0f5143';
  ctx.fillText('George Street (Tramlijn)', 0, 0);
  ctx.restore();

  ctx.save();
  ctx.translate(469, 398);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#33413d';
  ctx.fillText('Pitt Street', 0, 0);
  ctx.restore();
  ctx.restore();

  // Schaalstok in METERS (exact zoals Kaart A: 0 - 200 - 400 - 600 m!)
  drawScaleBar(ctx, 255, CH - 24, 150, ['0', '200', '400', '600'], 'm');
  return c;
}

/**
 * Initialiseert Deel 2 (Australië-animatie, NL Kaarten A t/m D & Bron 11).
 */
  function initScalesModule({ onStateChange }) {
  // Sub-views
  const btnSubAus = document.getElementById('btnSubAus');
  const btnSubNl = document.getElementById('btnSubNl');
  const subviewAus = document.getElementById('subviewAustralia');
  const subviewNl = document.getElementById('subviewNetherlands');

  // Australië-reeks elementen
  const ausCanvas = document.getElementById('ausScaleCanvas');
  const ausCtx = ausCanvas.getContext('2d');
  const ausSlider = document.getElementById('ausZoomSlider');
  const ausPlayBtn = document.getElementById('ausPlayPauseBtn');
  const ausPlayIcon = document.getElementById('ausPlayIcon');
  const ausPlayLabel = document.getElementById('ausPlayLabel');
  const ausDirBtn = document.getElementById('ausDirectionBtn');
  const ausDirLabel = document.getElementById('ausDirectionLabel');
  const ausZoomStatusTag = document.getElementById('ausZoomStatusTag');
  const ausLevelBadge = document.getElementById('ausLevelBadge');
  const ausScaleBadge = document.getElementById('ausScaleBadge');
  const ausPhotoInset = document.getElementById('ausPhotoInset');
  const ausPhotoImg = document.getElementById('ausPhotoImg');
  const ausPhotoCaption = document.getElementById('ausPhotoCaption');
  const ausKaderJumpBtn = document.getElementById('ausKaderJumpBtn');
  const ausKaderJumpText = document.getElementById('ausKaderJumpText');
  const ausHintToast = document.getElementById('ausHintToast');
  const ausStops = document.querySelectorAll('#ausLevelStops .level-stop');

  const ausInfoLevel = document.getElementById('ausInfoLevel');
  const ausInfoScale = document.getElementById('ausInfoScale');
  const ausInfoDetail = document.getElementById('ausInfoDetail');
  const ausInfoUse = document.getElementById('ausInfoUse');

  // NL Voorbeeldkaarten elementen
  const nlCardPills = document.querySelectorAll('#nlCardPills .nl-pill');
  const nlCompareBtn = document.getElementById('nlCompareABBtn');
  const nlSingleViewport = document.getElementById('nlSingleViewport');
  const nlCompareView = document.getElementById('nlCompareView');
  const nlImgBack = document.getElementById('nlImgBack');
  const nlImgFront = document.getElementById('nlImgFront');
  const nlKaderBox = document.getElementById('nlKaderBox');
  const nlKaderTag = document.getElementById('nlKaderTag');
  const nlSlider = document.getElementById('nlZoomSlider');
  const nlPlayBtn = document.getElementById('nlPlayPauseBtn');
  const nlPlayIcon = document.getElementById('nlPlayIcon');
  const nlPlayLabel = document.getElementById('nlPlayLabel');
  const nlInfoScale = document.getElementById('nlInfoScale');
  const nlInfoRoute = document.getElementById('nlInfoRoute');
  const nlInfoDesc = document.getElementById('nlInfoDesc');
  const nlHintToast = document.getElementById('nlHintToast');

  // Bron 11 elementen
  const bron11Panel = document.getElementById('bron11Panel');
  const bron11Rows = document.querySelectorAll('#bron11List .bron11-row');
  const arrowLabelIn = document.getElementById('arrowLabelIn');
  const arrowLabelOut = document.getElementById('arrowLabelOut');

  // Pre-render de 5 Australië-kaarten op offscreen canvassen
  const levelCanvases = [
    buildLevel0Canvas(),
    buildLevel1Canvas(),
    buildLevel2Canvas(),
    buildLevel3Canvas(),
    buildLevel4Canvas()
  ];

  // State
  const state = {
    subView: 'australia', // 'australia' | 'netherlands'
    ausZoom: 0,           // 0..400 (0=Mondiaal, 100=Continentaal, 200=Nationaal, 300=Regionaal, 400=Lokaal)
    ausPlaying: false,
    ausDirection: 1,      // +1 = inzoomen, -1 = uitzoomen
    nlZoom: 0,            // 0..300 (0=D, 100=C, 200=B, 300=A)
    nlPlaying: false,
    nlCompare: false,
    hintKaderUntil: 0
  };

  let ausAnimTarget = null;
  let nlAnimTarget = null;
  let arrowPulseTimer = null;
  let toastTimer = null;

  function emitState() {
    if (typeof onStateChange === 'function') {
      onStateChange({
        ...state,
        ausLevelIdx: Math.round(state.ausZoom / 100),
        nlIdx: Math.round(state.nlZoom / 100)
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

  // -------------------------------------------------------------------------
  // 1. RENDEREN VAN DE VLOEIENDE AUSTRALIË KADER-IN-KADER ANIMATIE
  // -------------------------------------------------------------------------
  function renderAusFrame(now = performance.now()) {
    const z = Math.max(0, Math.min(4, state.ausZoom / 100));
    const k = Math.min(3, Math.floor(z));
    const t = z - k; // 0..1 tussen niveau k en k+1
    const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    ausCtx.clearRect(0, 0, CW, CH);

    const curCanvas = levelCanvases[k];
    const nextCanvas = levelCanvases[k + 1];
    const kader = AUS_LEVELS[k].kaderRect;

    if (t <= 0.001 || !kader) {
      ausCtx.drawImage(curCanvas, 0, 0, CW, CH);
      if (kader) {
        const highlight = now < state.hintKaderUntil;
        drawKaderBox(ausCtx, kader, AUS_LEVELS[k].kaderLabel, highlight);
      }
    } else {
      // KADER-IN-KADER VLOEIENDE ZOOM:
      // Kaart k wordt ingezoomd zodat zijn kaderRect uitgroeit tot de volledige canvas!
      const kx = kader.x * CW;
      const ky = kader.y * CH;
      const kw = kader.w * CW;
      const kh = kader.h * CH;

      // Interpolate source crop van volledige kaart (0,0,CW,CH) naar kaderRect (kx,ky,kw,kh)
      const sx = kx * easeT;
      const sy = ky * easeT;
      const sw = CW + (kw - CW) * easeT;
      const sh = CH + (kh - CH) * easeT;

      ausCtx.drawImage(curCanvas, sx, sy, sw, sh, 0, 0, CW, CH);

      // Teken het meebewegende kader op het canvas zolang we in transitie zijn
      const destKx = ((kx - sx) / sw) * CW;
      const destKy = ((ky - sy) / sh) * CH;
      const destKw = (kw / sw) * CW;
      const destKh = (kh / sh) * CH;

      // Crossfade van het volgende ingezoomde niveau precies binnen het meebewegende kader!
      const alphaNext = Math.min(1, Math.max(0, (easeT - 0.12) / 0.72));
      if (alphaNext > 0) {
        ausCtx.save();
        ausCtx.globalAlpha = alphaNext;
        ausCtx.drawImage(nextCanvas, 0, 0, CW, CH, destKx, destKy, destKw, destKh);
        ausCtx.restore();
      }

      // Kader-rand subtiel uitfaden naarmate het hele beeld gevuld is
      if (easeT < 0.92) {
        ausCtx.save();
        ausCtx.globalAlpha = 1 - easeT * 0.85;
        ausCtx.strokeStyle = '#e85b22';
        ausCtx.lineWidth = 3;
        ausCtx.strokeRect(destKx, destKy, destKw, destKh);
        ausCtx.restore();
      }

      // Als we bijna op het volgende niveau zijn, teken alvast het volgende kader!
      if (easeT > 0.82 && AUS_LEVELS[k + 1].kaderRect) {
        ausCtx.save();
        ausCtx.globalAlpha = (easeT - 0.82) / 0.18;
        drawKaderBox(ausCtx, AUS_LEVELS[k + 1].kaderRect, AUS_LEVELS[k + 1].kaderLabel, false);
        ausCtx.restore();
      }
    }
  }

  function syncAusUI() {
    const idx = Math.round(state.ausZoom / 100);
    const lv = AUS_LEVELS[idx];

    ausSlider.value = Math.round(state.ausZoom);
    ausLevelBadge.textContent = `${lv.shortName} · ${lv.place}`;
    ausScaleBadge.textContent = lv.scaleText;

    ausInfoLevel.textContent = lv.bron11;
    ausInfoScale.textContent = lv.scaleText;
    ausInfoDetail.textContent = lv.detail;
    ausInfoUse.textContent = lv.use;

    // Richtings- en detail-indicator
    if (idx === 0) ausZoomStatusTag.textContent = 'Helemaal uitgezoomd · Groot overzicht, weinig detail';
    else if (idx === 4) ausZoomStatusTag.textContent = 'Helemaal ingezoomd · Klein gebied, veel detail';
    else ausZoomStatusTag.textContent = `Tussenstap (${lv.shortName}) · Schuif verder om in/uit te zoomen`;

    ausStops.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.level) === idx);
    });

    // Foto-inzet voor Outback & Sydney
    if (lv.photo && Math.abs(state.ausZoom - idx * 100) < 35) {
      ausPhotoImg.src = lv.photo.src;
      ausPhotoImg.alt = lv.photo.caption;
      ausPhotoCaption.textContent = lv.photo.caption;
      ausPhotoInset.hidden = false;
    } else {
      ausPhotoInset.hidden = true;
    }

    // Kader-springknop rechtsonder op de kaart
    if (lv.kaderLabel && Math.abs(state.ausZoom - idx * 100) < 28) {
      ausKaderJumpText.textContent = `Zoom in op kader (${AUS_LEVELS[idx + 1].place}) →`;
      ausKaderJumpBtn.hidden = false;
    } else {
      ausKaderJumpBtn.hidden = true;
    }

    if (state.subView === 'australia') {
      syncBron11Highlight(idx);
    }
  }

  // -------------------------------------------------------------------------
  // 2. RENDEREN VAN DE NEDERLANDSE VOORBEELDKAARTEN (KAART D -> C -> B -> A)
  // -------------------------------------------------------------------------
  function syncNlUI() {
    const z = Math.max(0, Math.min(3, state.nlZoom / 100));
    const idx = Math.round(z);
    const k = Math.min(2, Math.floor(z));
    const t = z - k;
    const easeT = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    nlSlider.value = Math.round(state.nlZoom);

    const mapCur = NL_MAPS[k];
    const mapNext = NL_MAPS[k + 1];
    const activeMap = NL_MAPS[idx];

    if (nlImgBack.dataset.src !== mapCur.img) {
      nlImgBack.src = mapCur.img;
      nlImgBack.dataset.src = mapCur.img;
    }
    if (nlImgFront.dataset.src !== mapNext.img) {
      nlImgFront.src = mapNext.img;
      nlImgFront.dataset.src = mapNext.img;
    }

    // Vloeiende zoom-into-kader transformatie op Kaart D -> C -> B -> A
    if (t <= 0.01) {
      nlImgBack.style.transformOrigin = '50% 50%';
      nlImgBack.style.transform = 'scale(1)';
      nlImgFront.style.opacity = '0';
      nlImgFront.style.transform = 'scale(1)';
    } else {
      const kd = mapCur.kader;
      const cx = kd ? kd.left + kd.width / 2 : 50;
      const cy = kd ? kd.top + kd.height / 2 : 45;
      const targetScale = kd ? Math.min(4.6, 100 / kd.width) : 3;
      const curScale = 1 + (targetScale - 1) * easeT;

      nlImgBack.style.transformOrigin = `${cx}% ${cy}%`;
      nlImgBack.style.transform = `scale(${curScale.toFixed(3)})`;

      const frontAlpha = Math.min(1, Math.max(0, (easeT - 0.18) / 0.72));
      const frontScale = 0.72 + 0.28 * easeT;
      nlImgFront.style.opacity = frontAlpha.toFixed(3);
      nlImgFront.style.transform = `scale(${frontScale.toFixed(3)})`;
    }

    // Klikbaar kader-in-kader (alleen tonen wanneer stil op D, C of B)
    if (t < 0.08 && mapCur.kader) {
      nlKaderBox.hidden = false;
      nlKaderBox.style.left = `${mapCur.kader.left}%`;
      nlKaderBox.style.top = `${mapCur.kader.top}%`;
      nlKaderBox.style.width = `${mapCur.kader.width}%`;
      nlKaderBox.style.height = `${mapCur.kader.height}%`;
      nlKaderTag.textContent = mapCur.kader.label;
    } else if (t > 0.92 && mapNext.kader) {
      nlKaderBox.hidden = false;
      nlKaderBox.style.left = `${mapNext.kader.left}%`;
      nlKaderBox.style.top = `${mapNext.kader.top}%`;
      nlKaderBox.style.width = `${mapNext.kader.width}%`;
      nlKaderBox.style.height = `${mapNext.kader.height}%`;
      nlKaderTag.textContent = mapNext.kader.label;
    } else {
      nlKaderBox.hidden = true;
    }

    nlCardPills.forEach((pill) => {
      pill.classList.toggle('active', Number(pill.dataset.nlIdx) === idx);
    });

    nlInfoScale.textContent = `Kaart ${activeMap.letter} · ${activeMap.scale} · ${activeMap.bron11Label}`;
    nlInfoRoute.textContent = activeMap.routeUse;
    nlInfoDesc.textContent = activeMap.desc;

    if (state.subView === 'netherlands') {
      syncBron11Highlight(activeMap.bron11Level);
    }
  }

  function syncBron11Highlight(levelIdx) {
    bron11Rows.forEach((row) => {
      row.classList.toggle('active', Number(row.dataset.scaleLevel) === levelIdx);
    });
  }

  // -------------------------------------------------------------------------
  // 3. GEBRUIKERSINTERACTIE & BESTURING
  // -------------------------------------------------------------------------
  function setSubView(mode) {
    state.subView = mode;
    const isAus = mode === 'australia';
    subviewAus.hidden = !isAus;
    subviewNl.hidden = isAus;
    btnSubAus.classList.toggle('active', isAus);
    btnSubAus.setAttribute('aria-selected', String(isAus));
    btnSubNl.classList.toggle('active', !isAus);
    btnSubNl.setAttribute('aria-selected', String(!isAus));

    if (isAus) {
      syncAusUI();
      renderAusFrame();
    } else {
      syncNlUI();
    }
    emitState();
  }

  btnSubAus.addEventListener('click', () => setSubView('australia'));
  btnSubNl.addEventListener('click', () => setSubView('netherlands'));

  // Australië slider
  ausSlider.addEventListener('input', () => {
    const prev = state.ausZoom;
    state.ausPlaying = false;
    ausAnimTarget = null;
    updateAusPlayButton();
    state.ausZoom = Number(ausSlider.value);
    if (state.ausZoom !== prev) pulseDirectionArrow(state.ausZoom > prev ? 1 : -1);
    syncAusUI();
    renderAusFrame();
    emitState();
  });

  // Australië Play/Pauze
  function updateAusPlayButton() {
    ausPlayIcon.innerHTML = state.ausPlaying ? '&#10074;&#10074;' : '&#9654;';
    ausPlayLabel.textContent = state.ausPlaying ? 'Pauzeren' : 'Speel animatie';
  }

  ausPlayBtn.addEventListener('click', () => {
    ausAnimTarget = null;
    if (!state.ausPlaying) {
      if (state.ausDirection > 0 && state.ausZoom >= 398) state.ausZoom = 0;
      if (state.ausDirection < 0 && state.ausZoom <= 2) state.ausZoom = 400;
    }
    state.ausPlaying = !state.ausPlaying;
    updateAusPlayButton();
  });

  ausDirBtn.addEventListener('click', () => {
    state.ausDirection *= -1;
    ausDirLabel.innerHTML = state.ausDirection > 0 ? 'Inzoomen &uarr;' : 'Uitzoomen &darr;';
    pulseDirectionArrow(state.ausDirection);
  });

  function animateAusTo(targetLevelIdx, speed = 2.6) {
    state.ausPlaying = false;
    updateAusPlayButton();
    const targetVal = Math.max(0, Math.min(400, targetLevelIdx * 100));
    pulseDirectionArrow(targetVal >= state.ausZoom ? 1 : -1);
    ausAnimTarget = { target: targetVal, speed };
  }

  // Speel een eenmalige sequentie (bijv. Sydney -> Wereldbol bij Vraag 7)
  function playAusSequence(fromLevel, toLevel) {
    setSubView('australia');
    state.ausPlaying = false;
    updateAusPlayButton();
    state.ausZoom = fromLevel * 100;
    syncAusUI();
    renderAusFrame();
    state.ausDirection = toLevel >= fromLevel ? 1 : -1;
    ausDirLabel.innerHTML = state.ausDirection > 0 ? 'Inzoomen &uarr;' : 'Uitzoomen &darr;';
    pulseDirectionArrow(state.ausDirection);
    ausAnimTarget = { target: toLevel * 100, speed: 1.55 };
  }

  ausStops.forEach((btn) => {
    btn.addEventListener('click', () => {
      animateAusTo(Number(btn.dataset.level));
    });
  });

  ausKaderJumpBtn.addEventListener('click', () => {
    const nextIdx = Math.min(4, Math.round(state.ausZoom / 100) + 1);
    animateAusTo(nextIdx);
  });

  // Klikken direct op het kader op het Australië-canvas zoomt in!
  ausCanvas.addEventListener('click', (e) => {
    const rect = ausCanvas.getBoundingClientRect();
    const fx = (e.clientX - rect.left) / rect.width;
    const fy = (e.clientY - rect.top) / rect.height;
    const idx = Math.round(state.ausZoom / 100);
    const kd = AUS_LEVELS[idx]?.kaderRect;
    if (kd && fx >= kd.x && fx <= kd.x + kd.w && fy >= kd.y && fy <= kd.y + kd.h) {
      animateAusTo(Math.min(4, idx + 1));
    }
  });

  // Nederlandse kaarten interactie
  function setNlCompare(enabled) {
    state.nlCompare = enabled;
    nlSingleViewport.hidden = enabled;
    nlCompareView.hidden = !enabled;
    nlCompareBtn.setAttribute('aria-pressed', String(enabled));
    nlCompareBtn.textContent = enabled ? 'Terug naar enkele kaart' : 'Vergelijk A ↔ B';
  }

  nlCompareBtn.addEventListener('click', () => setNlCompare(!state.nlCompare));

  function animateNlTo(targetIdx, speed = 2.6) {
    if (state.nlCompare) setNlCompare(false);
    state.nlPlaying = false;
    nlPlayIcon.innerHTML = '&#9654;';
    nlPlayLabel.textContent = 'Zoom D → A';
    const targetVal = Math.max(0, Math.min(300, targetIdx * 100));
    pulseDirectionArrow(targetVal >= state.nlZoom ? 1 : -1);
    nlAnimTarget = { target: targetVal, speed };
  }

  nlCardPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      animateNlTo(Number(pill.dataset.nlIdx));
    });
  });

  nlKaderBox.addEventListener('click', () => {
    const nextIdx = Math.min(3, Math.round(state.nlZoom / 100) + 1);
    animateNlTo(nextIdx, 2.0);
  });

  nlSlider.addEventListener('input', () => {
    const prev = state.nlZoom;
    if (state.nlCompare) setNlCompare(false);
    state.nlPlaying = false;
    nlAnimTarget = null;
    nlPlayIcon.innerHTML = '&#9654;';
    nlPlayLabel.textContent = 'Zoom D → A';
    state.nlZoom = Number(nlSlider.value);
    if (state.nlZoom !== prev) pulseDirectionArrow(state.nlZoom > prev ? 1 : -1);
    syncNlUI();
    emitState();
  });

  nlPlayBtn.addEventListener('click', () => {
    if (state.nlCompare) setNlCompare(false);
    nlAnimTarget = null;
    if (!state.nlPlaying && state.nlZoom >= 298) {
      state.nlZoom = 0;
    }
    state.nlPlaying = !state.nlPlaying;
    nlPlayIcon.innerHTML = state.nlPlaying ? '&#10074;&#10074;' : '&#9654;';
    nlPlayLabel.textContent = state.nlPlaying ? 'Pauzeren' : 'Zoom D → A';
  });

  // Bron 11 klikbaar!
  bron11Rows.forEach((row) => {
    row.addEventListener('click', () => {
      const lv = Number(row.dataset.scaleLevel);
      if (state.subView === 'australia') {
        animateAusTo(lv);
      } else {
        // Koppel Bron 11 aan NL kaarten (2=D, 3=C, 4=A)
        if (lv <= 2) animateNlTo(0);
        else if (lv === 3) animateNlTo(1);
        else animateNlTo(3);
      }
    });
  });

  // -------------------------------------------------------------------------
  // 4. HINTS & PROGRAMMATISCHE BESTURING
  // -------------------------------------------------------------------------
  function pulseHint(target, message = '') {
    bron11Panel.classList.remove('hint-glow');
    nlKaderBox.classList.remove('hint-pulse');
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
    } else if (target === 'nl-kader') {
      nlKaderBox.classList.add('hint-pulse');
      setTimeout(() => nlKaderBox.classList.remove('hint-pulse'), 4500);
    } else if (target === 'aus-kader') {
      state.hintKaderUntil = performance.now() + 4500;
    }

    if (message) {
      const toastEl = state.subView === 'australia' ? ausHintToast : nlHintToast;
      toastEl.textContent = message;
      toastEl.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        ausHintToast.hidden = true;
        nlHintToast.hidden = true;
      }, 5000);
    }
  }

  // -------------------------------------------------------------------------
  // 5. ANIMATIELUS (60 FPS VOOR VLOEIENDE ZOOM)
  // -------------------------------------------------------------------------
  let lastTime = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    let ausChanged = false;
    let nlChanged = false;

    // 1. Australië Play-modus
    if (state.ausPlaying) {
      state.ausZoom += state.ausDirection * dt * 46;
      if (state.ausZoom >= 400) {
        state.ausZoom = 400;
        state.ausPlaying = false;
        updateAusPlayButton();
      } else if (state.ausZoom <= 0) {
        state.ausZoom = 0;
        state.ausPlaying = false;
        updateAusPlayButton();
      }
      ausChanged = true;
    } else if (ausAnimTarget) {
      const diff = ausAnimTarget.target - state.ausZoom;
      const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 100 * ausAnimTarget.speed);
      state.ausZoom += step;
      if (Math.abs(ausAnimTarget.target - state.ausZoom) < 0.4) {
        state.ausZoom = ausAnimTarget.target;
        ausAnimTarget = null;
      }
      ausChanged = true;
    }

    // 2. NL Kaarten Play-modus
    if (state.nlPlaying) {
      state.nlZoom += dt * 48;
      if (state.nlZoom >= 300) {
        state.nlZoom = 300;
        state.nlPlaying = false;
        nlPlayIcon.innerHTML = '&#9654;';
        nlPlayLabel.textContent = 'Zoom D → A';
      }
      nlChanged = true;
    } else if (nlAnimTarget) {
      const diff = nlAnimTarget.target - state.nlZoom;
      const step = Math.sign(diff) * Math.min(Math.abs(diff), dt * 100 * nlAnimTarget.speed);
      state.nlZoom += step;
      if (Math.abs(nlAnimTarget.target - state.nlZoom) < 0.4) {
        state.nlZoom = nlAnimTarget.target;
        nlAnimTarget = null;
      }
      nlChanged = true;
    }

    if (ausChanged) {
      syncAusUI();
      renderAusFrame(now);
      emitState();
    } else if (now < state.hintKaderUntil && state.subView === 'australia') {
      renderAusFrame(now);
    }

    if (nlChanged) {
      syncNlUI();
      emitState();
    }
  }

  // Initiële render
  syncAusUI();
  renderAusFrame();
  syncNlUI();
  requestAnimationFrame(tick);

  return {
    setSubView,
    animateAusTo,
    setAusLevelImmediate: (levelIdx) => {
      setSubView('australia');
      state.ausPlaying = false;
      ausAnimTarget = null;
      state.ausZoom = Math.max(0, Math.min(400, levelIdx * 100));
      syncAusUI();
      renderAusFrame();
      emitState();
    },
    playAusSequence,
    setNlIndex: (idx) => {
      setSubView('netherlands');
      animateNlTo(idx);
    },
    setNlIndexImmediate: (idx) => {
      setSubView('netherlands');
      setNlCompare(false);
      state.nlPlaying = false;
      nlAnimTarget = null;
      state.nlZoom = Math.max(0, Math.min(300, idx * 100));
      syncNlUI();
      emitState();
    },
    setNlCompare: (enabled) => {
      setSubView('netherlands');
      setNlCompare(enabled);
    },
    pulseHint,
    getState: () => ({
      ...state,
      ausLevelIdx: Math.round(state.ausZoom / 100),
      nlIdx: Math.round(state.nlZoom / 100)
    })
  };
}

  return { initScalesModule, AUS_LEVELS, NL_MAPS };
})();
