/**
 * Interactief inline SVG-bevolkingsdiagram (leeftijdsopbouw per 5-jaarsgroep)
 * voor "Landen cijfers vergelijken" (ak-oudf.nl).
 *
 * - Links: Mannen (bosgroen #1f4539)
 * - Rechts: Vrouwen (warm amber #c26a0a)
 * - Gelijke horizontale schaal (`maxBarPct`) wanneer twee landen naast elkaar staan
 * - Referentielijnen bij 15 en 65 jaar voor groene en grijze druk
 */
(function () {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COLORS = {
    male: '#1f4539',
    maleHover: '#16332a',
    female: '#c26a0a',
    femaleHover: '#9a5206',
    grid: 'rgba(22, 39, 34, 0.10)',
    axis: 'rgba(22, 39, 34, 0.28)',
    refLine: 'rgba(22, 39, 34, 0.42)',
    text: '#50635d',
    labelStrong: '#162521',
    rowHighlight: 'rgba(31, 69, 57, 0.08)'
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

  function fmtPct(val, decimals) {
    if (typeof val !== 'number' || !Number.isFinite(val)) return '—';
    return val.toLocaleString('nl-NL', {
      minimumFractionDigits: decimals === undefined ? 1 : decimals,
      maximumFractionDigits: decimals === undefined ? 1 : decimals
    });
  }

  /**
   * Berekent leeftijdsstructuur (0–14, 15–64, 65+), groene & grijze druk
   * en typeert de vorm als Piramidevorm, Granaatvorm of Urnvorm.
   */
  function analyzeStructure(groups) {
    if (!Array.isArray(groups) || groups.length < 17) {
      return {
        youngPct: 0,
        workingPct: 0,
        oldPct: 0,
        greenPressure: 0,
        greyPressure: 0,
        shape: 'Onbekend',
        shapeKey: 'granaat',
        summary: 'Onvoldoende leeftijdsgegevens beschikbaar om de vorm te bepalen.'
      };
    }

    let youngPct = 0;
    let workingPct = 0;
    let oldPct = 0;

    groups.forEach((g, idx) => {
      const total = (g.male || 0) + (g.female || 0);
      if (idx <= 2) youngPct += total; // 0–4, 5–9, 10–14
      else if (idx <= 12) workingPct += total; // 15–64
      else oldPct += total; // 65+
    });

    const safeWork = workingPct > 0 ? workingPct : 1;
    const greenPressure = (youngPct / safeWork) * 100;
    const greyPressure = (oldPct / safeWork) * 100;

    const baseWidth = ((groups[0].male + groups[0].female) + (groups[1].male + groups[1].female)) / 2;
    const midWidth = ((groups[6].male + groups[6].female) + (groups[7].male + groups[7].female)) / 2;

    let shape = 'Granaatvorm';
    let shapeKey = 'granaat';
    let summary =
      'Relatief evenwichtige opbouw met een brede werkende groep (15–64 jr) en afvlakkende groei. Past meestal bij fase 3 of 4.';

    if (youngPct >= 30 && baseWidth >= midWidth * 1.15) {
      shape = 'Piramidevorm';
      shapeKey = 'piramide';
      summary =
        'Brede basis met veel kinderen en jongeren en een smalle top. Wijst op een hoog geboortecijfer en sterke bevolkingsgroei (fase 1–2).';
    } else if (youngPct < 18 || (oldPct >= 17 && baseWidth < midWidth * 0.96)) {
      shape = 'Urnvorm';
      shapeKey = 'urn';
      summary =
        'Smalle basis en relatief brede bovenkant: weinig jonge aanwas en steeds meer ouderen. Kenmerkend voor vergrijzing (fase 4–5).';
    }

    return {
      youngPct,
      workingPct,
      oldPct,
      greenPressure,
      greyPressure,
      shape,
      shapeKey,
      summary
    };
  }

  function computeNiceMaxPct(rawMax) {
    if (!Number.isFinite(rawMax) || rawMax <= 0) return 6;
    if (rawMax <= 4) return 4;
    if (rawMax <= 5) return 5;
    if (rawMax <= 6) return 6;
    if (rawMax <= 8) return 8;
    if (rawMax <= 10) return 10;
    return Math.ceil(rawMax / 2) * 2;
  }

  /**
   * Rendert één interactief bevolkingsdiagram in een <svg viewBox="0 0 480 355">.
   */
  function renderPyramid(svg, options) {
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const { countryName, year, groups, maxBarPct, totalPop, onHoverGroup } = options;

    const W = 480;
    const H = 355;
    const pad = { top: 28, right: 20, bottom: 34, left: 20 };
    const axisLabelW = 48;
    const centerX = W / 2;
    const halfPlotW = (W - pad.left - pad.right - axisLabelW) / 2;
    const leftEdgeX = centerX - axisLabelW / 2 - halfPlotW;
    const rightEdgeX = centerX + axisLabelW / 2 + halfPlotW;
    const plotH = H - pad.top - pad.bottom;

    if (!Array.isArray(groups) || groups.length === 0) {
      svgEl(
        'text',
        {
          x: centerX,
          y: H / 2,
          'text-anchor': 'middle',
          fill: COLORS.text,
          'font-size': 13,
          'font-family': 'Atkinson Hyperlegible, sans-serif'
        },
        svg
      ).textContent = 'Geen leeftijdsopbouw beschikbaar voor dit jaar.';
      return;
    }

    const rowCount = groups.length;
    const rowH = plotH / rowCount;
    const barGap = 2.2;
    const barH = Math.max(4, rowH - barGap);

    const scaleMax = computeNiceMaxPct(maxBarPct);
    const step = scaleMax <= 5 ? 1 : 2;
    const ticks = [];
    for (let v = 0; v <= scaleMax + 0.001; v += step) {
      ticks.push(v);
    }

    const xLeft = (pct) => centerX - axisLabelW / 2 - (pct / scaleMax) * halfPlotW;
    const xRight = (pct) => centerX + axisLabelW / 2 + (pct / scaleMax) * halfPlotW;

    // 1. Kopjes Mannen / Leeftijd / Vrouwen
    svgEl(
      'text',
      {
        x: centerX - axisLabelW / 2 - halfPlotW / 2,
        y: 16,
        'text-anchor': 'middle',
        fill: COLORS.male,
        'font-size': 11.5,
        'font-weight': 700,
        'font-family': 'Atkinson Hyperlegible, sans-serif'
      },
      svg
    ).textContent = '← Mannen';

    svgEl(
      'text',
      {
        x: centerX,
        y: 16,
        'text-anchor': 'middle',
        fill: COLORS.text,
        'font-size': 10.5,
        'font-weight': 700,
        'font-family': 'IBM Plex Mono, monospace'
      },
      svg
    ).textContent = 'Leeftijd';

    svgEl(
      'text',
      {
        x: centerX + axisLabelW / 2 + halfPlotW / 2,
        y: 16,
        'text-anchor': 'middle',
        fill: COLORS.female,
        'font-size': 11.5,
        'font-weight': 700,
        'font-family': 'Atkinson Hyperlegible, sans-serif'
      },
      svg
    ).textContent = 'Vrouwen →';

    // 2. Verticale rasterlijnen & %-as onderaan
    const gridG = svgEl('g', { class: 'pyr-grid' }, svg);
    ticks.forEach((tick) => {
      const xl = xLeft(tick);
      const xr = xRight(tick);
      const isZero = tick === 0;

      svgEl(
        'line',
        {
          x1: xl.toFixed(1),
          x2: xl.toFixed(1),
          y1: pad.top,
          y2: pad.top + plotH,
          stroke: isZero ? COLORS.axis : COLORS.grid,
          'stroke-width': isZero ? 1.2 : 1
        },
        gridG
      );
      svgEl(
        'line',
        {
          x1: xr.toFixed(1),
          x2: xr.toFixed(1),
          y1: pad.top,
          y2: pad.top + plotH,
          stroke: isZero ? COLORS.axis : COLORS.grid,
          'stroke-width': isZero ? 1.2 : 1
        },
        gridG
      );

      if (tick > 0 || ticks.length <= 5) {
        const lblL = svgEl(
          'text',
          {
            x: xl.toFixed(1),
            y: H - 12,
            'text-anchor': 'middle',
            fill: COLORS.text,
            'font-size': 10.5,
            'font-family': 'IBM Plex Mono, monospace'
          },
          gridG
        );
        lblL.textContent = `${tick}%`;

        if (!isZero) {
          const lblR = svgEl(
            'text',
            {
              x: xr.toFixed(1),
              y: H - 12,
              'text-anchor': 'middle',
              fill: COLORS.text,
              'font-size': 10.5,
              'font-family': 'IBM Plex Mono, monospace'
            },
            gridG
          );
          lblR.textContent = `${tick}%`;
        }
      }
    });

    // 3. Scheidingslijnen bij 15 jr (boven index 2) en 65 jr (boven index 12)
    const refG = svgEl('g', { class: 'pyr-ref-lines', 'pointer-events': 'none' }, svg);
    [
      { boundaryIdx: 3, tag: '15 jr' },
      { boundaryIdx: 13, tag: '65 jr' }
    ].forEach((ref) => {
      const y = pad.top + (rowCount - ref.boundaryIdx) * rowH;
      svgEl(
        'line',
        {
          x1: leftEdgeX.toFixed(1),
          x2: rightEdgeX.toFixed(1),
          y1: y.toFixed(1),
          y2: y.toFixed(1),
          stroke: COLORS.refLine,
          'stroke-width': 1,
          'stroke-dasharray': '4 3'
        },
        refG
      );
      const t = svgEl(
        'text',
        {
          x: rightEdgeX.toFixed(1),
          y: (y - 3).toFixed(1),
          'text-anchor': 'end',
          fill: COLORS.text,
          'font-size': 9.5,
          'font-weight': 600,
          'font-family': 'IBM Plex Mono, monospace',
          stroke: '#fcfaf5',
          'stroke-width': 3,
          'paint-order': 'stroke'
        },
        refG
      );
      t.textContent = ref.tag;
    });

    // 4. Balken (0–4 onderaan -> 80+ bovenaan)
    const barsG = svgEl('g', { class: 'pyr-bars' }, svg);
    svg.setAttribute(
      'aria-label',
      `Bevolkingsdiagram van ${countryName} in ${year}, opgesplitst naar mannen links en vrouwen rechts.`
    );

    groups.forEach((g, idx) => {
      const yRowTop = pad.top + (rowCount - 1 - idx) * rowH;
      const yBar = yRowTop + barGap / 2;

      const rowGroup = svgEl('g', { class: 'pyr-row', tabindex: 0 }, barsG);

      const bgHit = svgEl(
        'rect',
        {
          x: leftEdgeX.toFixed(1),
          y: yRowTop.toFixed(1),
          width: (rightEdgeX - leftEdgeX).toFixed(1),
          height: rowH.toFixed(1),
          fill: 'transparent'
        },
        rowGroup
      );

      const mVal = Math.max(0, g.male || 0);
      const fVal = Math.max(0, g.female || 0);
      const mW = Math.min(halfPlotW, (mVal / scaleMax) * halfPlotW);
      const fW = Math.min(halfPlotW, (fVal / scaleMax) * halfPlotW);

      const mBar = svgEl(
        'rect',
        {
          x: (centerX - axisLabelW / 2 - mW).toFixed(1),
          y: yBar.toFixed(1),
          width: Math.max(0, mW).toFixed(1),
          height: barH.toFixed(1),
          rx: 2,
          fill: COLORS.male
        },
        rowGroup
      );

      const fBar = svgEl(
        'rect',
        {
          x: (centerX + axisLabelW / 2).toFixed(1),
          y: yBar.toFixed(1),
          width: Math.max(0, fW).toFixed(1),
          height: barH.toFixed(1),
          rx: 2,
          fill: COLORS.female
        },
        rowGroup
      );

      const ageText = svgEl(
        'text',
        {
          x: centerX,
          y: (yRowTop + rowH / 2 + 3.5).toFixed(1),
          'text-anchor': 'middle',
          fill: COLORS.labelStrong,
          'font-size': 10,
          'font-family': 'IBM Plex Mono, monospace'
        },
        rowGroup
      );
      ageText.textContent = g.label;

      const activate = () => {
        bgHit.setAttribute('fill', COLORS.rowHighlight);
        mBar.setAttribute('fill', COLORS.maleHover);
        fBar.setAttribute('fill', COLORS.femaleHover);
        ageText.setAttribute('font-weight', '700');
        if (typeof onHoverGroup === 'function') {
          onHoverGroup({
            label: g.label,
            male: mVal,
            female: fVal,
            total: mVal + fVal,
            totalPop: totalPop || null
          });
        }
      };

      const deactivate = () => {
        bgHit.setAttribute('fill', 'transparent');
        mBar.setAttribute('fill', COLORS.male);
        fBar.setAttribute('fill', COLORS.female);
        ageText.removeAttribute('font-weight');
        if (typeof onHoverGroup === 'function') {
          onHoverGroup(null);
        }
      };

      rowGroup.addEventListener('pointerenter', activate);
      rowGroup.addEventListener('pointerleave', deactivate);
      rowGroup.addEventListener('focus', activate);
      rowGroup.addEventListener('blur', deactivate);
    });
  }

  window.PopulationPyramid = {
    COLORS,
    fmtPct,
    analyzeStructure,
    computeNiceMaxPct,
    renderPyramid
  };
})();
