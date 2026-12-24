/**
 * Interactieve inline SVG-tijdreeksgrafiek (zonder externe libraries)
 * voor "Landen cijfers vergelijken" (ak-oudf.nl).
 *
 * Ondersteunt:
 * - Lijnvergelijking voor 1 of 2 landen (bosgroen #1f4539 & warm amber #c26a0a)
 * - DTM-modus (geboorte- vs. sterftecijfer) met subtiele vulling voor
 *   geboorteoverschot / sterfteoverschot en optioneel een vergelijkingsland
 * - Hover, touch, klik-om-vast-te-pinnen en toetsenbordnavigatie (← / → / Esc)
 */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COLORS = {
    primary: '#1f4539',
    compare: '#c26a0a',
    birth: '#1f4539',
    death: '#b45309',
    surplusFill: 'rgba(31, 69, 57, 0.14)',
    deficitFill: 'rgba(180, 83, 9, 0.16)',
    grid: 'rgba(22, 39, 34, 0.10)',
    axisText: '#556862',
    guide: '#162521'
  };

  function svgEl(tag, attrs, parent) {
    const el = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        if (attrs[k] !== undefined && attrs[k] !== null) {
          el.setAttribute(k, String(attrs[k]));
        }
      });
    }
    if (parent) parent.appendChild(el);
    return el;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtNum(val, decimals) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    return val.toLocaleString('nl-NL', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatCompactPop(val) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    const abs = Math.abs(val);
    if (abs >= 1e9) return `${fmtNum(val / 1e9, 2)} mld`;
    if (abs >= 1e6) return `${fmtNum(val / 1e6, abs >= 100e6 ? 0 : 1)} mln`;
    if (abs >= 1e4) return `${fmtNum(val / 1e3, 0)} duiz.`;
    return Math.round(val).toLocaleString('nl-NL');
  }

  function formatMetric(key, val) {
    if (val === null || val === undefined || !Number.isFinite(val)) return '—';
    switch (key) {
      case 'pop':
        return formatCompactPop(val);
      case 'growth': {
        const prefix = val > 0 ? '+' : '';
        return `${prefix}${fmtNum(val, 2)}%`;
      }
      case 'birth':
      case 'death':
        return `${fmtNum(val, 1)} ‰`;
      case 'life':
        return `${fmtNum(val, 1)} jaar`;
      case 'fertility':
        return `${fmtNum(val, 2)} kind/vr`;
      case 'urban':
        return `${fmtNum(val, 1)}%`;
      case 'density':
        return `${val >= 100 ? fmtNum(val, 0) : fmtNum(val, 1)} /km²`;
      default:
        return fmtNum(val, 1);
    }
  }

  function formatAxisTick(key, val) {
    if (key === 'pop') {
      if (val === 0) return '0';
      if (val >= 1e9) return `${fmtNum(val / 1e9, val % 1e9 === 0 ? 0 : 1)} mld`;
      if (val >= 1e6) return `${fmtNum(val / 1e6, val >= 10e6 ? 0 : 1)} mln`;
      if (val >= 1e3) return `${fmtNum(val / 1e3, 0)}k`;
      return String(Math.round(val));
    }
    if (key === 'vital') return `${fmtNum(val, 0)} ‰`;
    if (key === 'life') return `${fmtNum(val, 0)} jr`;
    if (key === 'urban') return `${fmtNum(val, 0)}%`;
    return fmtNum(val, 1);
  }

  function niceStep(range, tickCount) {
    if (range <= 0) return 1;
    const rough = range / tickCount;
    const pow10 = Math.pow(10, Math.floor(Math.log10(rough)));
    const frac = rough / pow10;
    let nice;
    if (frac <= 1) nice = 1;
    else if (frac <= 2) nice = 2;
    else if (frac <= 2.5) nice = 2.5;
    else if (frac <= 5) nice = 5;
    else nice = 10;
    return nice * pow10;
  }

  function computeYDomain(mode, values) {
    const clean = values.filter((v) => typeof v === 'number' && Number.isFinite(v));
    if (clean.length === 0) {
      return { min: 0, max: 100, ticks: [0, 25, 50, 75, 100] };
    }
    const rawMin = Math.min(...clean);
    const rawMax = Math.max(...clean);

    let min = 0;
    let max = rawMax;

    if (mode === 'life') {
      // Houd een duidelijke, eerlijke marge aan zodat verschillen tussen landen goed leesbaar zijn
      min = Math.max(0, Math.floor((rawMin - 4) / 10) * 10);
      max = Math.min(100, Math.ceil((rawMax + 4) / 5) * 5);
      if (max - min < 15) {
        min = Math.max(0, max - 20);
      }
    } else if (mode === 'urban') {
      min = 0;
      max = Math.max(20, Math.min(100, Math.ceil((rawMax * 1.08) / 20) * 20));
    } else if (mode === 'vital') {
      min = 0;
      max = Math.max(15, Math.ceil((rawMax * 1.12) / 5) * 5);
    } else {
      min = 0;
      const step = niceStep(rawMax * 1.1, 4);
      max = Math.ceil((rawMax * 1.08) / step) * step;
    }

    const step = mode === 'urban' && max === 100 ? 25 : niceStep(max - min, 4);
    const niceMax = Math.ceil((max - min) / step) * step + min;
    const ticks = [];
    for (let v = min; v <= niceMax + step * 0.001; v += step) {
      ticks.push(Math.round(v * 1000) / 1000);
    }
    const topTick = ticks[ticks.length - 1];
    return { min, max: topTick > min ? topTick : niceMax, ticks };
  }

  function buildLinePath(points, xScale, yScale) {
    if (!points || points.length === 0) return '';
    let d = '';
    points.forEach((pt, idx) => {
      const x = xScale(pt.year).toFixed(1);
      const y = yScale(pt.value).toFixed(1);
      d += idx === 0 ? `M ${x} ${y}` : ` L ${x} ${y}`;
    });
    return d;
  }

  /**
   * Bouwt twee aparte SVG-vlakpaden tussen geboorte- en sterftecijfer:
   * - surplus: geboorte >= sterfte (groene tint)
   * - deficit: sterfte > geboorte (warme amber/terracotta tint)
   */
  function buildDtmAreas(birthPts, deathPts, xScale, yScale) {
    const birthMap = new Map(birthPts.map((p) => [p.year, p.value]));
    const deathMap = new Map(deathPts.map((p) => [p.year, p.value]));
    const years = Array.from(birthMap.keys())
      .filter((y) => deathMap.has(y))
      .sort((a, b) => a - b);

    const surplusSegs = [];
    const deficitSegs = [];

    for (let i = 0; i < years.length - 1; i++) {
      const y0 = years[i];
      const y1 = years[i + 1];
      const b0 = birthMap.get(y0);
      const d0 = deathMap.get(y0);
      const b1 = birthMap.get(y1);
      const d1 = deathMap.get(y1);
      const diff0 = b0 - d0;
      const diff1 = b1 - d1;

      const x0 = xScale(y0);
      const x1 = xScale(y1);
      const yb0 = yScale(b0);
      const yd0 = yScale(d0);
      const yb1 = yScale(b1);
      const yd1 = yScale(d1);

      if ((diff0 >= 0 && diff1 >= 0) || (diff0 <= 0 && diff1 <= 0)) {
        const poly = `M ${x0.toFixed(1)} ${yb0.toFixed(1)} L ${x1.toFixed(1)} ${yb1.toFixed(1)} L ${x1.toFixed(1)} ${yd1.toFixed(1)} L ${x0.toFixed(1)} ${yd0.toFixed(1)} Z`;
        if (diff0 + diff1 >= 0) surplusSegs.push(poly);
        else deficitSegs.push(poly);
      } else {
        // Kruispunt lineair interpoleren zodat kleur exact op snijpunt wisselt
        const t = diff0 / (diff0 - diff1);
        const xm = x0 + (x1 - x0) * t;
        const valm = b0 + (b1 - b0) * t;
        const ym = yScale(valm);

        const tri0 = `M ${x0.toFixed(1)} ${yb0.toFixed(1)} L ${xm.toFixed(1)} ${ym.toFixed(1)} L ${x0.toFixed(1)} ${yd0.toFixed(1)} Z`;
        const tri1 = `M ${xm.toFixed(1)} ${ym.toFixed(1)} L ${x1.toFixed(1)} ${yb1.toFixed(1)} L ${x1.toFixed(1)} ${yd1.toFixed(1)} Z`;
        if (diff0 >= 0) {
          surplusSegs.push(tri0);
          deficitSegs.push(tri1);
        } else {
          deficitSegs.push(tri0);
          surplusSegs.push(tri1);
        }
      }
    }

    return {
      surplusPath: surplusSegs.join(' '),
      deficitPath: deficitSegs.join(' ')
    };
  }

  /**
   * Rendert de volledige interactieve SVG-grafiek + legenda + afleesbalk.
   */
  function renderChart(container, config, hooks) {
    const svg = container.querySelector('#popChartSvg');
    const legendEl = container.querySelector('#chartLegend');
    const readoutContent = container.querySelector('#chartReadoutContent');
    const unpinBtn = container.querySelector('#btnChartUnpin');
    if (!svg || !legendEl || !readoutContent || !unpinBtn) return;

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const { mode, seriesList, yAxisNote } = config;
    const allPoints = seriesList.flatMap((s) => s.points || []);
    const yearsSet = new Set(allPoints.map((p) => p.year));
    const years = Array.from(yearsSet).sort((a, b) => a - b);

    // Legenda opbouwen
    legendEl.innerHTML = seriesList
      .map((s) => {
        const dashClass = s.dashed ? ' legend-swatch-dashed' : '';
        return `
          <span class="legend-item">
            <span class="legend-swatch${dashClass}" style="--swatch-color:${escapeHtml(s.color)}"></span>
            <span>${escapeHtml(s.label)}</span>
          </span>
        `;
      })
      .join('');

    if (years.length === 0) {
      svgEl(
        'text',
        {
          x: 340,
          y: 165,
          'text-anchor': 'middle',
          fill: COLORS.axisText,
          'font-size': 14,
          'font-family': 'Atkinson Hyperlegible, Open Sans, sans-serif'
        },
        svg
      ).textContent = 'Geen historische cijfers beschikbaar voor deze selectie.';
      readoutContent.innerHTML =
        '<span class="readout-muted">Geen meetpunten beschikbaar voor deze grafiek.</span>';
      unpinBtn.hidden = true;
      return;
    }

    const W = 680;
    const H = 330;
    const pad = { top: 44, right: 20, bottom: 36, left: 68 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const minYear = Math.min(1960, years[0]);
    const maxYear = Math.max(years[years.length - 1], minYear + 1);
    const domain = computeYDomain(
      mode,
      allPoints.map((p) => p.value)
    );

    const xScale = (year) => pad.left + ((year - minYear) / (maxYear - minYear)) * plotW;
    const yScale = (val) =>
      pad.top + plotH - ((val - domain.min) / (domain.max - domain.min)) * plotH;

    // 1. Horizontaal raster + Y-as labels
    const gridGroup = svgEl('g', { class: 'chart-grid' }, svg);
    domain.ticks.forEach((tick) => {
      const y = yScale(tick);
      svgEl(
        'line',
        {
          x1: pad.left,
          x2: W - pad.right,
          y1: y.toFixed(1),
          y2: y.toFixed(1),
          stroke: tick === domain.min ? 'rgba(22, 39, 34, 0.24)' : COLORS.grid,
          'stroke-width': tick === domain.min ? 1.2 : 1
        },
        gridGroup
      );

      const label = svgEl(
        'text',
        {
          x: pad.left - 10,
          y: (y + 4).toFixed(1),
          'text-anchor': 'end',
          fill: COLORS.axisText,
          'font-size': 11.5,
          'font-family': 'IBM Plex Mono, monospace'
        },
        gridGroup
      );
      label.textContent = formatAxisTick(mode, tick);
    });

    if (yAxisNote) {
      const note = svgEl(
        'text',
        {
          x: pad.left,
          y: 16,
          fill: COLORS.axisText,
          'font-size': 10.5,
          'font-family': 'IBM Plex Mono, monospace'
        },
        gridGroup
      );
      note.textContent = yAxisNote;
    }

    // 2. X-as decenniumlabels
    const firstDecade = Math.ceil(minYear / 10) * 10;
    for (let yr = firstDecade; yr <= maxYear; yr += 10) {
      const x = xScale(yr);
      svgEl(
        'line',
        {
          x1: x.toFixed(1),
          x2: x.toFixed(1),
          y1: pad.top + plotH,
          y2: pad.top + plotH + 5,
          stroke: 'rgba(22, 39, 34, 0.28)',
          'stroke-width': 1
        },
        gridGroup
      );
      const t = svgEl(
        'text',
        {
          x: x.toFixed(1),
          y: H - 12,
          'text-anchor': 'middle',
          fill: COLORS.axisText,
          'font-size': 11.5,
          'font-family': 'IBM Plex Mono, monospace'
        },
        gridGroup
      );
      t.textContent = String(yr);
    }

    // 3. DTM-vulling (tussen geboorte- en sterftecijfer van hoofdland)
    if (mode === 'vital') {
      const birthSeries = seriesList.find((s) => s.id === 'primary-birth');
      const deathSeries = seriesList.find((s) => s.id === 'primary-death');
      if (birthSeries && deathSeries) {
        const { surplusPath, deficitPath } = buildDtmAreas(
          birthSeries.points,
          deathSeries.points,
          xScale,
          yScale
        );
        if (surplusPath) {
          svgEl('path', { d: surplusPath, fill: COLORS.surplusFill, 'pointer-events': 'none' }, svg);
        }
        if (deficitPath) {
          svgEl('path', { d: deficitPath, fill: COLORS.deficitFill, 'pointer-events': 'none' }, svg);
        }
      }
    }

    // 4. Lijnen
    const linesGroup = svgEl('g', { class: 'chart-lines', 'pointer-events': 'none' }, svg);
    const pointMaps = seriesList.map((s) => new Map(s.points.map((p) => [p.year, p.value])));

    seriesList.forEach((s) => {
      const d = buildLinePath(s.points, xScale, yScale);
      if (!d) return;
      svgEl(
        'path',
        {
          d,
          fill: 'none',
          stroke: s.color,
          'stroke-width': s.dashed ? 2 : 2.6,
          'stroke-linejoin': 'round',
          'stroke-linecap': 'round',
          'stroke-dasharray': s.dashed ? '6 4' : null
        },
        linesGroup
      );

      // Eindpunt-markering
      const last = s.points[s.points.length - 1];
      if (last) {
        svgEl(
          'circle',
          {
            cx: xScale(last.year).toFixed(1),
            cy: yScale(last.value).toFixed(1),
            r: s.dashed ? 3 : 3.6,
            fill: s.color,
            stroke: '#ffffff',
            'stroke-width': 1.5
          },
          linesGroup
        );
      }
    });

    // 5. Interactieve overlay (hulplijn, jaarpill, actieve punten)
    const overlayGroup = svgEl('g', { class: 'chart-overlay', 'pointer-events': 'none' }, svg);
    const guideLine = svgEl(
      'line',
      {
        y1: pad.top,
        y2: pad.top + plotH,
        stroke: COLORS.guide,
        'stroke-width': 1.2,
        'stroke-opacity': 0.72
      },
      overlayGroup
    );
    const yearPillRect = svgEl(
      'rect',
      {
        y: pad.top - 22,
        width: 48,
        height: 19,
        rx: 5,
        fill: COLORS.primary
      },
      overlayGroup
    );
    const yearPillText = svgEl(
      'text',
      {
        y: pad.top - 9,
        'text-anchor': 'middle',
        fill: '#ffffff',
        'font-size': 11,
        'font-weight': 600,
        'font-family': 'IBM Plex Mono, monospace'
      },
      overlayGroup
    );

    const activeDots = seriesList.map((s) =>
      svgEl(
        'circle',
        {
          r: 5,
          fill: s.color,
          stroke: '#ffffff',
          'stroke-width': 2
        },
        overlayGroup
      )
    );

    function findNearestYear(clientX) {
      const rect = svg.getBoundingClientRect();
      if (!rect.width) return years[years.length - 1];
      const svgX = ((clientX - rect.left) / rect.width) * W;
      const targetYear = minYear + ((svgX - pad.left) / plotW) * (maxYear - minYear);
      let best = years[0];
      let bestDist = Math.abs(years[0] - targetYear);
      for (let i = 1; i < years.length; i++) {
        const d = Math.abs(years[i] - targetYear);
        if (d < bestDist) {
          bestDist = d;
          best = years[i];
        }
      }
      return best;
    }

    function updateReadout(year, isPinned) {
      const activeYear = year !== null && yearsSet.has(year) ? year : years[years.length - 1];
      const x = xScale(activeYear);

      guideLine.setAttribute('x1', x.toFixed(1));
      guideLine.setAttribute('x2', x.toFixed(1));
      guideLine.setAttribute('stroke-dasharray', isPinned ? 'none' : '3 3');

      const pillX = Math.max(pad.left, Math.min(W - pad.right - 48, x - 24));
      yearPillRect.setAttribute('x', pillX.toFixed(1));
      yearPillRect.setAttribute('fill', isPinned ? COLORS.primary : '#485c56');
      yearPillText.setAttribute('x', (pillX + 24).toFixed(1));
      yearPillText.textContent = String(activeYear);

      const parts = [];
      seriesList.forEach((s, idx) => {
        const val = pointMaps[idx].get(activeYear);
        if (val !== undefined) {
          activeDots[idx].setAttribute('cx', x.toFixed(1));
          activeDots[idx].setAttribute('cy', yScale(val).toFixed(1));
          activeDots[idx].setAttribute('opacity', '1');
          parts.push(`
            <span class="readout-item">
              <span class="readout-dot" style="background:${escapeHtml(s.color)}"></span>
              <span class="readout-name">${escapeHtml(s.shortLabel)}:</span>
              <strong class="readout-val">${escapeHtml(formatMetric(s.formatKey, val))}</strong>
            </span>
          `);
        } else {
          activeDots[idx].setAttribute('opacity', '0');
        }
      });

      const prefix = isPinned ? 'Vastgepind' : 'Laatst / aanwijzen';
      readoutContent.innerHTML = `
        <span class="readout-year${isPinned ? ' is-pinned' : ''}" title="${prefix}">${activeYear}</span>
        <span class="readout-values">${parts.join('')}</span>
      `;
      unpinBtn.hidden = !isPinned;
    }

    // 6. Onzichtbare interactielaag
    const hitRect = svgEl(
      'rect',
      {
        x: pad.left,
        y: pad.top,
        width: plotW,
        height: plotH,
        fill: 'transparent',
        style: 'cursor: crosshair; touch-action: pan-y;'
      },
      svg
    );

    const initialPinned =
      hooks.getPinnedYear() !== null && yearsSet.has(hooks.getPinnedYear())
        ? hooks.getPinnedYear()
        : null;
    updateReadout(initialPinned !== null ? initialPinned : years[years.length - 1], initialPinned !== null);

    hitRect.addEventListener('pointermove', (e) => {
      if (hooks.getPinnedYear() !== null) return;
      const yr = findNearestYear(e.clientX);
      updateReadout(yr, false);
    });

    hitRect.addEventListener('pointerleave', () => {
      if (hooks.getPinnedYear() !== null) return;
      updateReadout(years[years.length - 1], false);
    });

    hitRect.addEventListener('click', (e) => {
      const yr = findNearestYear(e.clientX);
      if (hooks.getPinnedYear() === yr) {
        hooks.setPinnedYear(null);
        updateReadout(years[years.length - 1], false);
      } else {
        hooks.setPinnedYear(yr);
        updateReadout(yr, true);
      }
    });

    // Toetsenbordnavigatie op de SVG-container
    svg.onkeydown = (e) => {
      const current =
        hooks.getPinnedYear() !== null && yearsSet.has(hooks.getPinnedYear())
          ? hooks.getPinnedYear()
          : years[years.length - 1];
      const idx = years.indexOf(current);
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const nextYr = years[Math.max(0, idx - 1)];
        hooks.setPinnedYear(nextYr);
        updateReadout(nextYr, true);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextYr = years[Math.min(years.length - 1, idx + 1)];
        hooks.setPinnedYear(nextYr);
        updateReadout(nextYr, true);
      } else if (e.key === 'Escape') {
        hooks.setPinnedYear(null);
        updateReadout(years[years.length - 1], false);
      }
    };

    unpinBtn.onclick = () => {
      hooks.setPinnedYear(null);
      updateReadout(years[years.length - 1], false);
    };
  }

  window.DemographyChart = {
    COLORS,
    formatCompactPop,
    formatMetric,
    renderChart
  };
})();
