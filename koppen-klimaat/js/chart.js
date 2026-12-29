/* ==========================================================================
   INTERACTIEVE SVG-KLIMAATGRAFIEK — Eigen renderer voor ak-oudf.nl
   Geïnspireerd op de overzichtelijke De Bilt-opmaak:
   - Linker-y-as: neerslag in mm | Rechter-y-as: temperatuur in °C
   - Blauwe staafjes (neerslag) + vloeiende rode lijn (temperatuur)
   - Dynamisch uitgelijnde assen (met waarschuwing bij afwijkende schaal!)
   - Interactieve hover/tik-tooltip per maand + toetsenbordondersteuning
   - Drempellijnen (10 °C, 18 °C, −3 °C, 0 °C) & seizoensbanden (NH/ZH)
   - Optionele geannoteerde uitlegmodus (De Bilt)
   ========================================================================== */

(function () {
  'use strict';

  const MONTHS_SHORT = ['j', 'f', 'm', 'a', 'm', 'j', 'j', 'a', 's', 'o', 'n', 'd'];
  const MONTHS_FULL = [
    'januari', 'februari', 'maart', 'april', 'mei', 'juni',
    'juli', 'augustus', 'september', 'oktober', 'november', 'december'
  ];

  function fmtTemp(val) {
    const sign = val < 0 ? '−' : '';
    return sign + Math.abs(val).toFixed(1).replace('.', ',') + ' °C';
  }

  function fmtAxisTemp(val) {
    if (val === 0) return '0';
    return val < 0 ? '−' + Math.abs(val) : String(val);
  }

  function computeScales(station) {
    const maxP = Math.max(...station.precip);
    const minT = Math.min(...station.temp);
    const maxT = Math.max(...station.temp);

    // Choose number of grid intervals (always 5 for classic De Bilt alignment, 5 or 6 for extremes)
    let intervals = 5;
    let tMin = -20;
    let tMax = 30;
    let tStep = 10;

    if (minT < -30) {
      // Extreme polar plateau (e.g. Vostok: -67..-31.6)
      tMin = -70;
      tMax = -20;
      tStep = 10;
      intervals = 5;
      if (maxT > -20) {
        tMax = -10;
        intervals = 6;
      }
    } else if (minT < -20) {
      // Arctic tundra / cold polar (e.g. Utqiagvik: -24.4..5.4)
      tMin = -30;
      tMax = 20;
      tStep = 10;
      intervals = 5;
    } else if (maxT > 30) {
      // Hot desert / tropical (e.g. Phoenix: 13.2..35.2, Bangkok: 27.3..30.8)
      tMin = -10;
      tMax = 40;
      tStep = 10;
      intervals = 5;
      if (minT < -10) {
        tMin = -20;
        intervals = 6;
      }
    }

    // Ensure maxP fits nicely inside `intervals` clean steps of 50 (or 100)
    let pStep = 50;
    let pMax = pStep * intervals;
    if (maxP > pMax) {
      const neededStep = Math.ceil(maxP / intervals / 25) * 25;
      pStep = neededStep;
      if (pStep > 50 && pStep % 50 !== 0) {
        pStep = Math.ceil(pStep / 50) * 50;
      }
      pMax = pStep * intervals;
    }

    const customPrecipScale = pMax !== 250;
    const customTempScale = tMin !== -20 || tMax !== 30;

    return { intervals, pMin: 0, pMax, pStep, tMin, tMax, tStep, customPrecipScale, customTempScale };
  }

  // Smooth Catmull-Rom spline converted to SVG cubic Bézier path
  function buildSmoothPath(points) {
    if (points.length < 2) return '';
    let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0, i - 1)];
      const p1 = points[i];
      const p2 = points[i + 1];
      const p3 = points[Math.min(points.length - 1, i + 2)];

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;

      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  let uidCounter = 0;

  function render(container, station, options) {
    if (!container || !station) return;
    const opts = Object.assign({
      hideTitle: false,
      titleOverride: null,
      showHemisphereBadge: false,
      showElevationBadge: false,
      showScaleWarning: true,
      guides: [],         // ['10C', '18C', '-3C', '0C', 'seasons']
      annotated: false,   // De Bilt explainer mode with clickable arrows
      activeAnnotation: null,
      onAnnotationSelect: null,
      compact: false,
      interactive: true
    }, options || {});

    const uid = 'kc-' + (++uidCounter);
    const scales = computeScales(station);

    const isAnnotated = !!opts.annotated;
    const W = isAnnotated ? 768 : (opts.compact ? 470 : 540);
    const H = isAnnotated ? 446 : (opts.compact ? 305 : 350);

    const padLeft = isAnnotated ? 168 : (opts.compact ? 54 : 62);
    const padRight = isAnnotated ? 216 : (opts.compact ? 50 : 58);
    const padTop = isAnnotated ? 86 : (opts.compact ? 52 : 62);
    const padBottom = isAnnotated ? 104 : (opts.compact ? 44 : 50);

    const plotW = W - padLeft - padRight;
    const plotH = H - padTop - padBottom;
    const colW = plotW / 12;

    const yForP = (p) => padTop + plotH - ((p - scales.pMin) / (scales.pMax - scales.pMin)) * plotH;
    const yForT = (t) => padTop + plotH - ((t - scales.tMin) / (scales.tMax - scales.tMin)) * plotH;

    const displayTitle = opts.titleOverride !== null
      ? opts.titleOverride
      : (opts.hideTitle ? 'Onbekende plaats' : station.name);

    const guideSet = new Set(opts.guides || []);
    const activeAnn = opts.activeAnnotation;
    const dimClass = (part) => (isAnnotated && activeAnn && activeAnn !== part) ? ' kc-dim' : '';
    const hiClass = (part) => (isAnnotated && activeAnn === part) ? ' kc-hi' : '';

    // Build gridlines & axis labels
    let stripesSvg = '';
    let seasonSvg = '';
    const summerMonths = station.hemisphere === 'NH' ? new Set([5, 6, 7]) : new Set([11, 0, 1]);
    const winterMonths = station.hemisphere === 'NH' ? new Set([11, 0, 1]) : new Set([5, 6, 7]);

    for (let i = 0; i < 12; i++) {
      const x = padLeft + i * colW;
      const isAlt = i % 2 === 1;
      stripesSvg += `<rect x="${x.toFixed(1)}" y="${padTop}" width="${colW.toFixed(1)}" height="${plotH}" fill="${isAlt ? '#f2ede3' : '#ffffff'}" />`;

      if (guideSet.has('seasons')) {
        if (summerMonths.has(i)) {
          seasonSvg += `<rect x="${x.toFixed(1)}" y="${padTop}" width="${colW.toFixed(1)}" height="${plotH}" fill="#d97706" fill-opacity="0.10" />`;
          seasonSvg += `<rect x="${x.toFixed(1)}" y="${padTop + plotH + 1}" width="${colW.toFixed(1)}" height="5" fill="#d97706" />`;
        } else if (winterMonths.has(i)) {
          seasonSvg += `<rect x="${x.toFixed(1)}" y="${padTop}" width="${colW.toFixed(1)}" height="${plotH}" fill="#2b7da8" fill-opacity="0.09" />`;
          seasonSvg += `<rect x="${x.toFixed(1)}" y="${padTop + plotH + 1}" width="${colW.toFixed(1)}" height="5" fill="#2b7da8" />`;
        }
      }
    }

    let seasonLegendSvg = '';
    if (guideSet.has('seasons')) {
      const sLabel = station.hemisphere === 'NH' ? 'Zomer (jun–aug)' : 'Zomer (dec–feb)';
      const wLabel = station.hemisphere === 'NH' ? 'Winter (dec–feb)' : 'Winter (jun–aug)';
      const ly = padTop + plotH + (opts.compact ? 36 : 42);
      seasonLegendSvg = `
        <g class="kc-season-legend" font-size="${opts.compact ? 10 : 11}" font-weight="700">
          <rect x="${padLeft + 10}" y="${ly - 9}" width="11" height="11" rx="2" fill="#d97706" fill-opacity="0.35" stroke="#d97706" stroke-width="1"/>
          <text x="${padLeft + 26}" y="${ly}" fill="#8a3b08">${sLabel}</text>
          <rect x="${padLeft + plotW / 2 + 10}" y="${ly - 9}" width="11" height="11" rx="2" fill="#2b7da8" fill-opacity="0.28" stroke="#2b7da8" stroke-width="1"/>
          <text x="${padLeft + plotW / 2 + 26}" y="${ly}" fill="#1d5d7a">${wLabel}</text>
        </g>`;
    }

    let gridSvg = '';
    let axisLabelsSvg = '';
    for (let k = 0; k <= scales.intervals; k++) {
      const pVal = scales.pMin + k * scales.pStep;
      const tVal = scales.tMin + k * scales.tStep;
      const y = yForP(pVal);
      gridSvg += `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${padLeft + plotW}" y2="${y.toFixed(1)}" stroke="${k === 0 ? '#162521' : 'rgba(22,39,34,0.16)'}" stroke-width="${k === 0 ? 1.5 : 1}" />`;
      axisLabelsSvg += `<text class="kc-axis-mm${dimClass('mm')}${hiClass('mm')}" x="${padLeft - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="${opts.compact ? 11 : 12.5}" font-weight="${activeAnn === 'mm' ? 700 : 400}" fill="${activeAnn === 'mm' ? '#0f5c80' : '#354944'}">${pVal}</text>`;
      axisLabelsSvg += `<text class="kc-axis-c${dimClass('c')}${hiClass('c')}" x="${padLeft + plotW + 8}" y="${(y + 4).toFixed(1)}" text-anchor="start" font-size="${opts.compact ? 11 : 12.5}" font-weight="${activeAnn === 'c' ? 700 : 400}" fill="${activeAnn === 'c' ? '#b91c1c' : '#354944'}">${fmtAxisTemp(tVal)}</text>`;
    }

    // Precipitation bars
    let barsSvg = '';
    for (let i = 0; i < 12; i++) {
      const val = station.precip[i];
      const bx = padLeft + i * colW + colW * 0.14;
      const bw = colW * 0.72;
      const by = yForP(val);
      const bh = Math.max(0, padTop + plotH - by);
      const barH = val > 0 ? Math.max(2, bh) : 0;
      const barY = padTop + plotH - barH;
      if (barH > 0) {
        barsSvg += `<rect class="kc-bar" data-month="${i}" x="${bx.toFixed(1)}" y="${barY.toFixed(1)}" width="${bw.toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="#4fb9e8" stroke="#1f6180" stroke-width="1" />`;
      }
    }

    // Threshold guide lines (drawn behind temperature line)
    let guidesSvg = '';
    const guideDefs = [
      { key: '18C', val: 18, color: '#1b6b3a', label: '18 °C (grens A)' },
      { key: '10C', val: 10, color: '#d97706', label: '10 °C (grens E)' },
      { key: '0C',  val: 0,  color: '#475569', label: '0 °C (vorst)' },
      { key: '-3C', val: -3, color: '#2c7084', label: '−3 °C (C / D)' }
    ];
    const placedGuides = []; // { x, y, w, h }
    const badgeH = 18;
    const minYTop = padTop + 4;
    const maxYTop = padTop + plotH - badgeH - 4;
    const vOffsets = [-20, -9, 3]; // above line, centered on line, below line

    for (const g of guideDefs) {
      if (!guideSet.has(g.key)) continue;
      if (g.val < scales.tMin || g.val > scales.tMax) continue;
      const gy = yForT(g.val);
      const labelW = opts.compact ? 88 : 98;

      const slotDefs = [
        { name: 'left',   months: [0, 1, 2, 3],  x: padLeft + 14 },
        { name: 'center', months: [4, 5, 6, 7],  x: padLeft + (plotW - labelW) / 2 },
        { name: 'right',  months: [8, 9, 10, 11], x: padLeft + plotW - labelW - 14 }
      ];

      let best = null;
      for (const sl of slotDefs) {
        for (const vo of vOffsets) {
          const yTop = gy + vo;
          if (yTop < minYTop || yTop > maxYTop) continue;
          const yBot = yTop + badgeH;

          // Check rectangle overlap with already placed badges
          const collidesBadge = placedGuides.some((pg) =>
            !(sl.x + labelW + 4 <= pg.x || sl.x >= pg.x + pg.w + 4 || yBot + 3 <= pg.y || yTop >= pg.y + pg.h + 3)
          );

          // Check vertical overlap with precipitation bars in this slot's months
          let barOverlapPx = 0;
          let minTempDist = Infinity;
          for (const m of sl.months) {
            const barTop = yForP(station.precip[m]);
            const barBot = padTop + plotH;
            if (station.precip[m] > 0) {
              const ov = Math.min(yBot + 2, barBot) - Math.max(yTop - 2, barTop);
              if (ov > 0) barOverlapPx += ov;
            }
            const tY = yForT(station.temp[m]);
            const tDist = tY < yTop ? yTop - tY : (tY > yBot ? tY - yBot : 0);
            if (tDist < minTempDist) minTempDist = tDist;
          }

          // Check if the temperature curve passes directly through the badge
          const hitsTemp = minTempDist < 4;

          // Lower score = better placement
          const score =
            (collidesBadge ? 10000 : 0) +
            barOverlapPx * 18 +
            (hitsTemp ? 420 : 0) +
            Math.max(0, 12 - minTempDist) * 14 +
            (vo === -9 ? 0 : 6);

          if (!best || score < best.score) {
            best = { x: sl.x, yTop, score };
          }
        }
      }

      const chosen = best || {
        x: padLeft + 14,
        yTop: Math.max(minYTop, Math.min(maxYTop, gy - 9))
      };
      placedGuides.push({ x: chosen.x, y: chosen.yTop, w: labelW, h: badgeH });
      guidesSvg += `
        <g class="kc-guide">
          <line x1="${padLeft}" y1="${gy.toFixed(1)}" x2="${padLeft + plotW}" y2="${gy.toFixed(1)}" stroke="${g.color}" stroke-width="1.8" stroke-dasharray="6 4" />
          <rect x="${chosen.x.toFixed(1)}" y="${chosen.yTop.toFixed(1)}" width="${labelW}" height="${badgeH}" rx="9" fill="#fcfaf5" stroke="${g.color}" stroke-width="1.2" />
          <text x="${(chosen.x + labelW / 2).toFixed(1)}" y="${(chosen.yTop + 12.5).toFixed(1)}" text-anchor="middle" font-size="10" font-weight="700" fill="${g.color}">${g.label}</text>
        </g>`;
    }

    // Temperature smooth line + dots
    const tPoints = [];
    for (let i = 0; i < 12; i++) {
      tPoints.push({
        x: padLeft + i * colW + colW / 2,
        y: yForT(station.temp[i]),
        t: station.temp[i]
      });
    }
    const linePath = buildSmoothPath(tPoints);
    let dotsSvg = '';
    for (let i = 0; i < 12; i++) {
      const pt = tPoints[i];
      dotsSvg += `<circle class="kc-dot" data-month="${i}" cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.2" fill="#d62828" stroke="#ffffff" stroke-width="1.2" />`;
    }

    // Month labels
    let monthsSvg = '';
    for (let i = 0; i < 12; i++) {
      const mx = padLeft + i * colW + colW / 2;
      monthsSvg += `<text class="kc-month-label" data-month="${i}" x="${mx.toFixed(1)}" y="${padTop + plotH + (guideSet.has('seasons') ? 21 : 20)}" text-anchor="middle" font-size="${opts.compact ? 12 : 13.5}" font-weight="${activeAnn === 'months' ? 700 : 600}" fill="${activeAnn === 'months' ? '#1f4539' : '#263834'}">${MONTHS_SHORT[i]}</text>`;
    }

    // Interactive invisible hit columns
    let hitColsSvg = '';
    if (opts.interactive) {
      for (let i = 0; i < 12; i++) {
        const hx = padLeft + i * colW;
        const label = `${MONTHS_FULL[i]}: ${fmtTemp(station.temp[i])}, ${station.precip[i]} mm neerslag`;
        hitColsSvg += `<rect class="kc-hit-col" data-month="${i}" x="${hx.toFixed(1)}" y="${padTop}" width="${colW.toFixed(1)}" height="${plotH}" fill="transparent" tabindex="0" role="img" aria-label="${escapeHtml(label)}" />`;
      }
    }

    // Unit labels above axes
    const mmUnitY = padTop - 10;
    const unitsSvg = `
      <text class="${dimClass('mm')}${hiClass('mm')}" x="${padLeft - 4}" y="${mmUnitY}" text-anchor="end" font-size="${opts.compact ? 11.5 : 13}" font-weight="700" fill="${activeAnn === 'mm' ? '#0f5c80' : '#162521'}">mm</text>
      <text class="${dimClass('c')}${hiClass('c')}" x="${padLeft + plotW + 4}" y="${mmUnitY}" text-anchor="start" font-size="${opts.compact ? 11.5 : 13}" font-weight="700" fill="${activeAnn === 'c' ? '#b91c1c' : '#162521'}">°C</text>
    `;

    // Title centered above plot
    const titleY = isAnnotated ? 42 : (opts.compact ? 24 : 28);
    const titleSvg = `<text x="${padLeft + plotW / 2}" y="${titleY}" text-anchor="middle" font-family="Playfair Display, Georgia, serif" font-size="${opts.compact ? 17 : 21}" font-weight="700" fill="${opts.hideTitle ? '#485c56' : '#162521'}">${escapeHtml(displayTitle)}</text>`;

    // Annotated explainer arrows (De Bilt style)
    let annotationsSvg = '';
    if (isAnnotated) {
      const markerId = uid + '-arrow';
      const activeCol = (id) => (activeAnn === id ? '#1f4539' : '#334640');
      const activeWeight = (id) => (activeAnn === id ? '700' : '600');
      const activeBg = (id) => (activeAnn === id ? '#e5f0eb' : '#fcfaf5');
      const activeStroke = (id) => (activeAnn === id ? '#1f4539' : 'rgba(22,39,34,0.2)');

      annotationsSvg = `
        <defs>
          <marker id="${markerId}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1f4539" />
          </marker>
        </defs>

        <!-- 1. Neerslag in mm -->
        <g class="kc-ann" data-ann="mm" role="button" tabindex="0" aria-label="Neerslag in millimeters">
          <rect x="8" y="8" width="144" height="44" rx="10" fill="${activeBg('mm')}" stroke="${activeStroke('mm')}" stroke-width="${activeAnn === 'mm' ? 2 : 1}" />
          <text x="80" y="27" text-anchor="middle" font-size="12" font-weight="${activeWeight('mm')}" fill="${activeCol('mm')}">neerslag in</text>
          <text x="80" y="43" text-anchor="middle" font-size="12" font-weight="${activeWeight('mm')}" fill="${activeCol('mm')}">millimeters (mm)</text>
          <line x1="128" y1="52" x2="${padLeft - 18}" y2="${padTop - 22}" stroke="${activeAnn === 'mm' ? '#1f4539' : '#4a5f58'}" stroke-width="${activeAnn === 'mm' ? 2.2 : 1.5}" marker-end="url(#${markerId})" />
        </g>

        <!-- 2. Temperatuur in °C -->
        <g class="kc-ann" data-ann="c" role="button" tabindex="0" aria-label="Temperatuur in graden Celsius">
          <rect x="${padLeft + plotW + 46}" y="8" width="156" height="44" rx="10" fill="${activeBg('c')}" stroke="${activeStroke('c')}" stroke-width="${activeAnn === 'c' ? 2 : 1}" />
          <text x="${padLeft + plotW + 124}" y="27" text-anchor="middle" font-size="12" font-weight="${activeWeight('c')}" fill="${activeCol('c')}">temperatuur in</text>
          <text x="${padLeft + plotW + 124}" y="43" text-anchor="middle" font-size="12" font-weight="${activeWeight('c')}" fill="${activeCol('c')}">graden Celsius (°C)</text>
          <line x1="${padLeft + plotW + 58}" y1="52" x2="${padLeft + plotW + 20}" y2="${padTop - 20}" stroke="${activeAnn === 'c' ? '#1f4539' : '#4a5f58'}" stroke-width="${activeAnn === 'c' ? 2.2 : 1.5}" marker-end="url(#${markerId})" />
        </g>

        <!-- 3. Rode lijn -->
        <g class="kc-ann" data-ann="line" role="button" tabindex="0" aria-label="Rode lijn: temperatuur per maand">
          <rect x="${padLeft + plotW + 46}" y="${padTop + 96}" width="156" height="58" rx="10" fill="${activeBg('line')}" stroke="${activeStroke('line')}" stroke-width="${activeAnn === 'line' ? 2 : 1}" />
          <text x="${padLeft + plotW + 124}" y="${padTop + 115}" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">rode lijn:</text>
          <text x="${padLeft + plotW + 124}" y="${padTop + 131}" text-anchor="middle" font-size="11.5" font-weight="${activeWeight('line')}" fill="${activeCol('line')}">temperatuur</text>
          <text x="${padLeft + plotW + 124}" y="${padTop + 146}" text-anchor="middle" font-size="11.5" font-weight="${activeWeight('line')}" fill="${activeCol('line')}">per maand</text>
          <line x1="${padLeft + plotW + 46}" y1="${padTop + 125}" x2="${(tPoints[10].x + 6).toFixed(1)}" y2="${(tPoints[10].y + 1).toFixed(1)}" stroke="${activeAnn === 'line' ? '#b91c1c' : '#4a5f58'}" stroke-width="${activeAnn === 'line' ? 2.2 : 1.5}" marker-end="url(#${markerId})" />
        </g>

        <!-- 4. Blauwe staafjes -->
        <g class="kc-ann" data-ann="bars" role="button" tabindex="0" aria-label="Blauwe staafjes: neerslag per maand">
          <rect x="12" y="${H - 54}" width="186" height="46" rx="10" fill="${activeBg('bars')}" stroke="${activeStroke('bars')}" stroke-width="${activeAnn === 'bars' ? 2 : 1}" />
          <text x="105" y="${H - 34}" text-anchor="middle" font-size="12" font-weight="700" fill="#186082">blauwe staafjes:</text>
          <text x="105" y="${H - 18}" text-anchor="middle" font-size="11.5" font-weight="${activeWeight('bars')}" fill="${activeCol('bars')}">neerslag per maand</text>
          <line x1="186" y1="${H - 54}" x2="${(padLeft + 1.5 * colW).toFixed(1)}" y2="${(yForP(station.precip[1]) + 34).toFixed(1)}" stroke="${activeAnn === 'bars' ? '#186082' : '#4a5f58'}" stroke-width="${activeAnn === 'bars' ? 2.2 : 1.5}" marker-end="url(#${markerId})" />
        </g>

        <!-- 5. Letters van de maanden -->
        <g class="kc-ann" data-ann="months" role="button" tabindex="0" aria-label="Letters: afkortingen van de twaalf maanden">
          <rect x="${W - 308}" y="${H - 54}" width="266" height="46" rx="10" fill="${activeBg('months')}" stroke="${activeStroke('months')}" stroke-width="${activeAnn === 'months' ? 2 : 1}" />
          <text x="${W - 175}" y="${H - 34}" text-anchor="middle" font-size="12" font-weight="700" fill="${activeCol('months')}">letters:</text>
          <text x="${W - 175}" y="${H - 18}" text-anchor="middle" font-size="11.5" font-weight="${activeWeight('months')}" fill="${activeCol('months')}">afkortingen van de twaalf maanden</text>
          <line x1="${W - 274}" y1="${H - 54}" x2="${(padLeft + 8.5 * colW + 4).toFixed(1)}" y2="${padTop + plotH + 25}" stroke="${activeAnn === 'months' ? '#1f4539' : '#4a5f58'}" stroke-width="${activeAnn === 'months' ? 2.2 : 1.5}" marker-end="url(#${markerId})" />
        </g>
      `;
    }

    // Optional badges above/under chart (HTML wrapper)
    const badges = [];
    if (opts.showHemisphereBadge) {
      badges.push(`<span class="kc-badge kc-badge-hemi">${station.hemisphere === 'NH' ? 'Noordelijk Halfrond' : 'Zuidelijk Halfrond'}</span>`);
    }
    if (opts.showElevationBadge && station.elevation >= 1000) {
      badges.push(`<span class="kc-badge kc-badge-elev">Hoogte: ${station.elevation.toLocaleString('nl-NL')} m</span>`);
    } else if (opts.showElevationBadge && station.elevation < 1000) {
      badges.push(`<span class="kc-badge kc-badge-elev-low">Hoogte: ${station.elevation} m</span>`);
    }
    if (opts.showScaleWarning && scales.customPrecipScale) {
      badges.push(`<span class="kc-badge kc-badge-warn">Let op: neerslag-as tot ${scales.pMax} mm</span>`);
    }
    if (opts.showScaleWarning && scales.customTempScale) {
      badges.push(`<span class="kc-badge kc-badge-warn">Let op: temp-as ${fmtAxisTemp(scales.tMin)} tot ${fmtAxisTemp(scales.tMax)} °C</span>`);
    }

    const badgesHtml = badges.length
      ? `<div class="kc-badges">${badges.join('')}</div>`
      : '';

    const svgHtml = `
      <div class="kc-chart-wrap${isAnnotated ? ' kc-chart-annotated' : ''}">
        ${badgesHtml}
        <svg class="kc-svg" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Klimaatgrafiek van ${escapeHtml(displayTitle)}">
          ${titleSvg}
          ${unitsSvg}
          <g class="kc-plot">
            ${stripesSvg}
            ${seasonSvg}
            <g class="kc-highlight-col"></g>
            ${gridSvg}
            <g class="kc-bars-group${dimClass('bars')}${hiClass('bars')}">${barsSvg}</g>
            ${guidesSvg}
            <g class="kc-line-group${dimClass('line')}${hiClass('line')}">
              <path d="${linePath}" fill="none" stroke="#d62828" stroke-width="${opts.compact ? 2.6 : 3.2}" stroke-linecap="round" stroke-linejoin="round" />
              ${dotsSvg}
            </g>
            <!-- Outer axes frame -->
            <line class="${dimClass('mm')}${hiClass('mm')}" x1="${padLeft}" y1="${padTop}" x2="${padLeft}" y2="${padTop + plotH}" stroke="${activeAnn === 'mm' ? '#0f5c80' : '#162521'}" stroke-width="${activeAnn === 'mm' ? 3 : 2}" />
            <line class="${dimClass('c')}${hiClass('c')}" x1="${padLeft + plotW}" y1="${padTop}" x2="${padLeft + plotW}" y2="${padTop + plotH}" stroke="${activeAnn === 'c' ? '#b91c1c' : '#162521'}" stroke-width="${activeAnn === 'c' ? 3 : 2}" />
            <line x1="${padLeft}" y1="${padTop + plotH}" x2="${padLeft + plotW}" y2="${padTop + plotH}" stroke="#162521" stroke-width="2" />
            ${hitColsSvg}
          </g>
          ${axisLabelsSvg}
          <g class="kc-months-group${dimClass('months')}${hiClass('months')}">${monthsSvg}</g>
          ${seasonLegendSvg}
          ${annotationsSvg}
        </svg>
        <div class="kc-tooltip" hidden aria-live="polite"></div>
      </div>
    `;

    container.innerHTML = svgHtml;

    const svg = container.querySelector('.kc-svg');
    const tooltip = container.querySelector('.kc-tooltip');
    const highlightGroup = container.querySelector('.kc-highlight-col');

    // Interactive month hover/focus tooltip
    if (opts.interactive) {
      const showMonth = (mIdx) => {
        const hx = padLeft + mIdx * colW;
        highlightGroup.innerHTML = `<rect x="${hx.toFixed(1)}" y="${padTop}" width="${colW.toFixed(1)}" height="${plotH}" fill="#1f4539" fill-opacity="0.09" />`;
        svg.querySelectorAll('.kc-dot').forEach((d) => {
          d.setAttribute('r', Number(d.dataset.month) === mIdx ? '5.2' : '3.2');
        });
        svg.querySelectorAll('.kc-bar').forEach((b) => {
          if (Number(b.dataset.month) === mIdx) {
            b.setAttribute('fill', '#2da1d9');
          } else {
            b.setAttribute('fill', '#4fb9e8');
          }
        });
        const mo = MONTHS_FULL[mIdx];
        const moCap = mo.charAt(0).toUpperCase() + mo.slice(1);
        tooltip.innerHTML = `<strong>${moCap}</strong> · <span class="kc-tt-temp">${fmtTemp(station.temp[mIdx])}</span> · <span class="kc-tt-mm">${station.precip[mIdx]} mm</span>`;
        tooltip.hidden = false;

        // Position tooltip smoothly above the hovered column
        const pctX = ((hx + colW / 2) / W) * 100;
        const clampedX = Math.min(82, Math.max(18, pctX));
        tooltip.style.left = clampedX + '%';
        tooltip.style.top = (Math.max(2, (padTop / H) * 100 - 4)) + '%';
      };

      const hideMonth = () => {
        highlightGroup.innerHTML = '';
        svg.querySelectorAll('.kc-dot').forEach((d) => d.setAttribute('r', '3.2'));
        svg.querySelectorAll('.kc-bar').forEach((b) => b.setAttribute('fill', '#4fb9e8'));
        tooltip.hidden = true;
      };

      svg.querySelectorAll('.kc-hit-col').forEach((col) => {
        const mIdx = Number(col.dataset.month);
        col.addEventListener('pointerenter', () => showMonth(mIdx));
        col.addEventListener('pointerdown', () => showMonth(mIdx));
        col.addEventListener('focus', () => showMonth(mIdx));
        col.addEventListener('blur', hideMonth);
      });
      svg.addEventListener('pointerleave', hideMonth);
    }

    // Annotated click handlers
    if (isAnnotated && typeof opts.onAnnotationSelect === 'function') {
      svg.querySelectorAll('.kc-ann').forEach((g) => {
        const key = g.dataset.ann;
        const trigger = () => opts.onAnnotationSelect(key);
        g.addEventListener('click', trigger);
        g.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        });
      });
    }
  }

  window.KoppenChart = {
    render,
    computeScales
  };
})();
