/**
 * Client voor de lokaal gebundelde World Bank Open Data v2 dataset (World Development Indicators).
 * Licentie van de brongegevens: CC BY 4.0 (https://data.worldbank.org).
 *
 * - Laadt ~217 landen + Wereld (totaal) rechtstreeks uit ./data/*.json (same-origin, geen CORS-fouten).
 * - Bevat in-memory cache per bundel, per (iso3, indicator) en per bevolkingsdiagram.
 * - Valt alleen bij ontbrekende lokale bundel (bijv. via file://) terug op window.LANDEN_NL.FALLBACK_DATA.
 */
(function () {
  'use strict';

  const DATA_URLS = {
    snapshot: './data/wb-snapshot.json?v=2',
    series: './data/wb-series.json?v=2',
    pyramids: './data/wb-pyramids.json?v=2'
  };

  const INDICATORS = {
    pop: {
      code: 'SP.POP.TOTL',
      label: 'Bevolking',
      shortLabel: 'Bevolking',
      unit: ''
    },
    growth: {
      code: 'SP.POP.GROW',
      label: 'Groei per jaar',
      shortLabel: 'Groei/jr',
      unit: '%'
    },
    birth: {
      code: 'SP.DYN.CBRT.IN',
      label: 'Geboortecijfer',
      shortLabel: 'Geboorte',
      unit: '‰'
    },
    death: {
      code: 'SP.DYN.CDRT.IN',
      label: 'Sterftecijfer',
      shortLabel: 'Sterfte',
      unit: '‰'
    },
    life: {
      code: 'SP.DYN.LE00.IN',
      label: 'Levensverwachting',
      shortLabel: 'Levensverw.',
      unit: 'jaar'
    },
    fertility: {
      code: 'SP.DYN.TFRT.IN',
      label: 'Vruchtbaarheid',
      shortLabel: 'Vruchtb.',
      unit: 'kind/vr'
    },
    urban: {
      code: 'SP.URB.TOTL.IN.ZS',
      label: 'Verstedelijking',
      shortLabel: 'Stedelijk',
      unit: '%'
    },
    density: {
      code: 'EN.POP.DNST',
      label: 'Bevolkingsdichtheid',
      shortLabel: 'Dichtheid',
      unit: '/km²'
    }
  };

  const INDICATOR_KEYS = Object.keys(INDICATORS);
  const seriesCache = new Map();
  const pyramidCache = new Map();

  let snapshotBundlePromise = null;
  let seriesBundlePromise = null;
  let pyramidsBundlePromise = null;

  // 17 vijfjaars-leeftijdsgroepen (UN World Population Prospects via World Bank WDI)
  const AGE_GROUPS = [
    { key: '0004', label: '0–4' },
    { key: '0509', label: '5–9' },
    { key: '1014', label: '10–14' },
    { key: '1519', label: '15–19' },
    { key: '2024', label: '20–24' },
    { key: '2529', label: '25–29' },
    { key: '3034', label: '30–34' },
    { key: '3539', label: '35–39' },
    { key: '4044', label: '40–44' },
    { key: '4549', label: '45–49' },
    { key: '5054', label: '50–54' },
    { key: '5559', label: '55–59' },
    { key: '6064', label: '60–64' },
    { key: '6569', label: '65–69' },
    { key: '7074', label: '70–74' },
    { key: '7579', label: '75–79' },
    { key: '80UP', label: '80+' }
  ];

  function getHelper() {
    return window.LANDEN_NL;
  }

  async function fetchLocalJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} bij ${url}`);
    }
    return response.json();
  }

  function loadSnapshotBundle() {
    if (!snapshotBundlePromise) {
      snapshotBundlePromise = fetchLocalJson(DATA_URLS.snapshot).catch((err) => {
        snapshotBundlePromise = null;
        throw err;
      });
    }
    return snapshotBundlePromise;
  }

  function loadSeriesBundle() {
    if (!seriesBundlePromise) {
      seriesBundlePromise = fetchLocalJson(DATA_URLS.series).catch((err) => {
        seriesBundlePromise = null;
        throw err;
      });
    }
    return seriesBundlePromise;
  }

  function loadPyramidsBundle() {
    if (!pyramidsBundlePromise) {
      pyramidsBundlePromise = fetchLocalJson(DATA_URLS.pyramids).catch((err) => {
        pyramidsBundlePromise = null;
        throw err;
      });
    }
    return pyramidsBundlePromise;
  }

  function sortCountries(list) {
    return list.sort((a, b) => {
      if (a.iso3 === 'WLD') return -1;
      if (b.iso3 === 'WLD') return 1;
      return a.nameNl.localeCompare(b.nameNl, 'nl');
    });
  }

  function makeEmptyMetrics() {
    const metrics = {};
    INDICATOR_KEYS.forEach((k) => {
      metrics[k] = null;
    });
    return metrics;
  }

  function buildFallbackSnapshot() {
    const helper = getHelper();
    const fallback = helper.FALLBACK_DATA;
    const byIso = new Map();

    Object.keys(fallback).forEach((iso3) => {
      const item = fallback[iso3];
      const metrics = makeEmptyMetrics();
      INDICATOR_KEYS.forEach((key) => {
        if (item.metrics[key]) {
          metrics[key] = { value: item.metrics[key].value, year: item.metrics[key].year };
        }
      });

      byIso.set(iso3, {
        iso3,
        iso2: item.iso2 || '',
        nameNl: helper.resolveCountryNameNl(iso3, item.iso2, item.nameEn),
        nameEn: item.nameEn || iso3,
        regionId: item.regionId || 'NA',
        regionNl: helper.resolveRegionNl(item.regionId, ''),
        incomeId: '',
        metrics
      });
    });

    const countries = sortCountries(Array.from(byIso.values()));
    return {
      live: false,
      staticBundle: false,
      syncedAt: null,
      datasetYear: null,
      generatedAt: null,
      countries,
      byIso
    };
  }

  /**
   * Laadt de volledige gebundelde lijst van ~217 landen + Wereld (totaal)
   * en voor elk land de meest recente waarde van alle 8 indicatoren.
   */
  async function loadWorldSnapshot() {
    const helper = getHelper();
    try {
      const payload = await loadSnapshotBundle();
      if (!payload || !Array.isArray(payload.countries) || payload.countries.length === 0) {
        throw new Error('Ongeldige lokale snapshot-bundel');
      }

      const byIso = new Map();

      payload.countries.forEach((c) => {
        if (!c || !c.iso3) return;
        const iso3 = String(c.iso3).toUpperCase();
        const iso2 = String(c.iso2 || '').toUpperCase();
        const regionId = c.regionId || (iso3 === 'WLD' ? 'WLD' : 'NA');
        const metrics = makeEmptyMetrics();
        const rawM = c.m || {};

        INDICATOR_KEYS.forEach((key) => {
          const pair = rawM[key];
          if (Array.isArray(pair) && pair.length >= 2) {
            const val = Number(pair[0]);
            const yr = Number(pair[1]);
            if (Number.isFinite(val) && Number.isFinite(yr)) {
              metrics[key] = { value: val, year: yr };
            }
          }
        });

        byIso.set(iso3, {
          iso3,
          iso2,
          nameNl: helper.resolveCountryNameNl(iso3, iso2, c.nameEn),
          nameEn: c.nameEn || iso3,
          regionId,
          regionNl: helper.resolveRegionNl(regionId, iso3 === 'WLD' ? 'Wereldwijd totaal' : ''),
          incomeId: c.incomeId || '',
          metrics
        });
      });

      // Vul eventueel ontbrekende indicatoren voor de 11 kernlanden aan uit FALLBACK_DATA
      const fallback = helper.FALLBACK_DATA || {};
      Object.keys(fallback).forEach((iso3) => {
        const entry = byIso.get(iso3);
        const fbItem = fallback[iso3];
        if (!entry || !fbItem || !fbItem.metrics) return;
        INDICATOR_KEYS.forEach((key) => {
          if (!entry.metrics[key] && fbItem.metrics[key]) {
            entry.metrics[key] = { value: fbItem.metrics[key].value, year: fbItem.metrics[key].year };
          }
        });
      });

      const countries = sortCountries(Array.from(byIso.values()));
      const genDate = payload.generatedAt ? new Date(`${payload.generatedAt}T12:00:00Z`) : null;
      return {
        live: true,
        staticBundle: true,
        syncedAt: genDate,
        datasetYear: payload.latestYear || 2024,
        generatedAt: payload.generatedAt || null,
        countries,
        byIso
      };
    } catch (err) {
      console.warn('[WB_API] Lokale snapshot-bundel niet beschikbaar, schakel over naar offline fallback:', err);
      return buildFallbackSnapshot();
    }
  }

  function cacheKey(iso3, indicatorCode) {
    return `${iso3}:${indicatorCode}`;
  }

  function getFallbackSeries(iso3, indicatorCode) {
    const helper = getHelper();
    const item = helper.FALLBACK_DATA && helper.FALLBACK_DATA[iso3];
    if (item && item.series && Array.isArray(item.series[indicatorCode])) {
      return item.series[indicatorCode];
    }
    return [];
  }

  /**
   * Laadt jaarlijkse tijdreeksen (1960–heden) uit de lokale bundel ./data/wb-series.json.
   * Retourneert: { data: { [iso3]: { [indicatorCode]: Array<{year, value}> } }, live: boolean }
   */
  async function loadTimeSeries(isoCodes, indicatorCodes) {
    const uniqueIsos = Array.from(new Set(isoCodes.filter(Boolean).map((s) => s.toUpperCase())));
    const uniqueCodes = Array.from(new Set(indicatorCodes.filter(Boolean)));
    let usedFallback = false;

    const needsBundle = uniqueIsos.some((iso) =>
      uniqueCodes.some((code) => !seriesCache.has(cacheKey(iso, code)))
    );

    if (needsBundle) {
      try {
        const bundle = await loadSeriesBundle();
        const minYear = Number(bundle && bundle.minYear) || 1960;
        const allData = (bundle && bundle.data) || {};

        uniqueIsos.forEach((iso) => {
          const isoObj = allData[iso] || {};
          uniqueCodes.forEach((code) => {
            const key = cacheKey(iso, code);
            if (seriesCache.has(key)) return;
            const rawArr = isoObj[code];
            const pts = [];
            if (Array.isArray(rawArr)) {
              for (let i = 0; i < rawArr.length; i += 1) {
                const v = rawArr[i];
                if (v === null || v === undefined) continue;
                const num = Number(v);
                if (!Number.isFinite(num)) continue;
                pts.push({ year: minYear + i, value: num });
              }
            }
            if (pts.length > 0) {
              seriesCache.set(key, pts);
            } else {
              const fb = getFallbackSeries(iso, code);
              if (fb.length > 0) {
                seriesCache.set(key, fb);
                usedFallback = true;
              } else {
                seriesCache.set(key, []);
              }
            }
          });
        });
      } catch (err) {
        console.warn('[WB_API] Lokale tijdreeksbundel niet beschikbaar:', err);
        usedFallback = true;
      }
    }

    const data = {};
    uniqueIsos.forEach((iso) => {
      data[iso] = {};
      uniqueCodes.forEach((code) => {
        data[iso][code] = seriesCache.get(cacheKey(iso, code)) || getFallbackSeries(iso, code);
      });
    });

    return { data, live: !usedFallback };
  }

  function getFallbackPyramid(iso3) {
    const helper = getHelper();
    const raw = helper && helper.FALLBACK_PYRAMIDS && helper.FALLBACK_PYRAMIDS[iso3];
    if (!raw) return null;
    const years = Object.keys(raw)
      .map(Number)
      .filter(Number.isFinite)
      .sort((a, b) => a - b);
    const byYear = {};
    years.forEach((yr) => {
      const tuple = raw[yr];
      byYear[yr] = AGE_GROUPS.map((g, idx) => ({
        key: g.key,
        label: g.label,
        male: tuple.m[idx],
        female: tuple.f[idx]
      }));
    });
    return { iso3, years, byYear, live: false };
  }

  function buildInterpolatedPyramid(iso3, rawCountry) {
    const benchYears = Object.keys(rawCountry)
      .map(Number)
      .filter(Number.isFinite)
      .sort((a, b) => a - b);

    if (benchYears.length === 0) return null;

    const firstYr = benchYears[0];
    const lastYr = benchYears[benchYears.length - 1];
    const years = [];
    const byYear = {};

    let bIdx = 0;
    for (let yr = firstYr; yr <= lastYr; yr += 1) {
      while (bIdx < benchYears.length - 2 && benchYears[bIdx + 1] < yr) {
        bIdx += 1;
      }
      const y0 = benchYears[bIdx];
      const y1 = benchYears[Math.min(benchYears.length - 1, bIdx + 1)];
      const exact = rawCountry[String(yr)];

      let groups;
      if (exact && Array.isArray(exact) && exact.length === 2) {
        const mArr = exact[0];
        const fArr = exact[1];
        groups = AGE_GROUPS.map((g, i) => ({
          key: g.key,
          label: g.label,
          male: Number(mArr[i]) || 0,
          female: Number(fArr[i]) || 0
        }));
      } else {
        const t0 = rawCountry[String(y0)];
        const t1 = rawCountry[String(y1)];
        const span = y1 - y0;
        const frac = span > 0 ? Math.max(0, Math.min(1, (yr - y0) / span)) : 0;
        groups = AGE_GROUPS.map((g, i) => {
          const m0 = Number(t0 && t0[0] && t0[0][i]) || 0;
          const m1 = Number(t1 && t1[0] && t1[0][i]) || m0;
          const f0 = Number(t0 && t0[1] && t0[1][i]) || 0;
          const f1 = Number(t1 && t1[1] && t1[1][i]) || f0;
          return {
            key: g.key,
            label: g.label,
            male: Math.round((m0 + (m1 - m0) * frac) * 100) / 100,
            female: Math.round((f0 + (f1 - f0) * frac) * 100) / 100
          };
        });
      }

      years.push(yr);
      byYear[yr] = groups;
    }

    return { iso3, years, byYear, live: true };
  }

  /**
   * Laadt de leeftijdsopbouw (17 vijfjaarsgroepen, mannen en vrouwen) uit ./data/wb-pyramids.json
   * en interpoleert vloeiend tussen de 5-jaars ijkpunten (1960 t/m laatste beschikbare jaar).
   */
  async function loadPyramidData(iso3) {
    const code = String(iso3 || '').toUpperCase();
    if (!code) return null;
    if (pyramidCache.has(code)) {
      return pyramidCache.get(code);
    }

    try {
      const bundle = await loadPyramidsBundle();
      const rawCountry = bundle && bundle.data && bundle.data[code];
      if (!rawCountry) {
        throw new Error(`Geen gebundelde leeftijdsopbouw beschikbaar voor ${code}`);
      }
      const result = buildInterpolatedPyramid(code, rawCountry);
      if (!result) {
        throw new Error(`Lege leeftijdsopbouw voor ${code}`);
      }
      pyramidCache.set(code, result);
      return result;
    } catch (err) {
      console.warn(`[WB_API] Gebundeld bevolkingsdiagram ${code} niet beschikbaar:`, err);
      const fb = getFallbackPyramid(code);
      if (fb) return fb;
      return { iso3: code, years: [], byYear: {}, live: false };
    }
  }

  window.WB_API = {
    INDICATORS,
    INDICATOR_KEYS,
    AGE_GROUPS,
    loadWorldSnapshot,
    loadTimeSeries,
    loadPyramidData
  };
})();
