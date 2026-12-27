/**
 * Client voor de open World Bank Open Data API v2 (World Development Indicators).
 * Licentie van de brongegevens: CC BY 4.0 (https://data.worldbank.org).
 *
 * - Geen API-sleutel nodig, ondersteunt CORS rechtstreeks vanuit de browser.
 * - Bevat paginering, 12s timeout, in-memory cache per (iso3, indicator)
 *   en een automatische offline fallback naar window.LANDEN_NL.FALLBACK_DATA.
 */
(function () {
  'use strict';

  const BASE_URL = 'https://api.worldbank.org/v2';
  const REQUEST_TIMEOUT_MS = 18000;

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

  const FEMALE_SHARE_CODE = 'SP.POP.TOTL.FE.ZS';

  function getHelper() {
    return window.LANDEN_NL;
  }

  async function fetchJsonWithTimeout(url) {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controller
      ? setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)
      : null;
    try {
      const response = await fetch(url, controller ? { signal: controller.signal } : undefined);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} bij ${url}`);
      }
      return await response.json();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function fetchJsonWithRetry(url, retries = 1) {
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        return await fetchJsonWithTimeout(url);
      } catch (err) {
        lastErr = err;
        if (attempt < retries) {
          await delay(450 * (attempt + 1));
        }
      }
    }
    throw lastErr;
  }

  async function fetchAllPages(pathWithQuery) {
    const sep = pathWithQuery.includes('?') ? '&' : '?';
    const first = await fetchJsonWithRetry(`${BASE_URL}${pathWithQuery}${sep}page=1`, 1);
    if (!Array.isArray(first) || first.length < 2 || !Array.isArray(first[1])) {
      throw new Error('Onverwacht World Bank responsformaat');
    }
    const meta = first[0] || {};
    const rows = first[1].slice();
    const totalPages = Math.min(Number(meta.pages) || 1, 10);

    if (totalPages > 1) {
      const rest = await Promise.all(
        Array.from({ length: totalPages - 1 }, (_, i) =>
          fetchJsonWithRetry(`${BASE_URL}${pathWithQuery}${sep}page=${i + 2}`, 1)
        )
      );
      rest.forEach((payload) => {
        if (Array.isArray(payload) && Array.isArray(payload[1])) {
          rows.push(...payload[1]);
        }
      });
    }

    return rows;
  }

  function buildFallbackSnapshot() {
    const helper = getHelper();
    const fallback = helper.FALLBACK_DATA;
    const byIso = new Map();

    Object.keys(fallback).forEach((iso3) => {
      const item = fallback[iso3];
      const metrics = {};
      INDICATOR_KEYS.forEach((key) => {
        metrics[key] = item.metrics[key]
          ? { value: item.metrics[key].value, year: item.metrics[key].year }
          : null;
      });

      const entry = {
        iso3,
        iso2: item.iso2 || '',
        nameNl: helper.resolveCountryNameNl(iso3, item.iso2, item.nameEn),
        nameEn: item.nameEn || iso3,
        regionId: item.regionId || 'NA',
        regionNl: helper.resolveRegionNl(item.regionId, ''),
        incomeId: '',
        metrics
      };
      byIso.set(iso3, entry);
    });

    const countries = sortCountries(Array.from(byIso.values()));
    return { live: false, syncedAt: null, countries, byIso };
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

  /**
   * Laadt de volledige lijst van ~217 landen + Wereld (totaal)
   * en voor elk land de meest recente waarde (mrnev=1) van alle 8 indicatoren.
   */
  async function loadWorldSnapshot() {
    const helper = getHelper();
    try {
      const countryRows = await fetchAllPages('/country?format=json&per_page=400');

      // Haal indicatoren in kleine batches van 3 op om throttling/502 zonder CORS-header te voorkomen
      const indicatorResults = [];
      let succeededIndicators = 0;
      const BATCH_SIZE = 3;
      for (let i = 0; i < INDICATOR_KEYS.length; i += BATCH_SIZE) {
        const batchKeys = INDICATOR_KEYS.slice(i, i + BATCH_SIZE);
        const batchRes = await Promise.allSettled(
          batchKeys.map((key) =>
            fetchAllPages(`/country/all/indicator/${INDICATORS[key].code}?format=json&mrnev=1&per_page=400`)
          )
        );
        batchRes.forEach((res, bi) => {
          if (res.status === 'fulfilled' && Array.isArray(res.value)) {
            indicatorResults.push(res.value);
            succeededIndicators += 1;
          } else {
            console.warn(`[WB_API] Indicator ${batchKeys[bi]} mislukt:`, res.reason);
            indicatorResults.push([]);
          }
        });
      }

      const popIdx = INDICATOR_KEYS.indexOf('pop');
      const popSucceeded = popIdx >= 0 && indicatorResults[popIdx].length > 0;
      if (!popSucceeded && succeededIndicators < 4) {
        throw new Error('Te weinig World Bank-indicatoren beschikbaar');
      }

      const byIso = new Map();

      // Altijd "Wereld (totaal)" als vergelijkingsreferentie toevoegen
      byIso.set('WLD', {
        iso3: 'WLD',
        iso2: '1W',
        nameNl: helper.resolveCountryNameNl('WLD', '1W', 'World'),
        nameEn: 'World',
        regionId: 'WLD',
        regionNl: helper.resolveRegionNl('WLD', 'Wereldwijd totaal'),
        incomeId: '',
        metrics: makeEmptyMetrics()
      });

      countryRows.forEach((c) => {
        if (!c || !c.id || !c.region || !c.region.id || c.region.id === 'NA') {
          return;
        }
        const iso3 = String(c.id).toUpperCase();
        const iso2 = String(c.iso2Code || '').toUpperCase();
        byIso.set(iso3, {
          iso3,
          iso2,
          nameNl: helper.resolveCountryNameNl(iso3, iso2, c.name),
          nameEn: c.name || iso3,
          regionId: c.region.id,
          regionNl: helper.resolveRegionNl(c.region.id, c.region.value),
          incomeId: c.incomeLevel ? c.incomeLevel.id : '',
          metrics: makeEmptyMetrics()
        });
      });

      let populatedCount = 0;

      INDICATOR_KEYS.forEach((key, idx) => {
        const rows = indicatorResults[idx];
        rows.forEach((row) => {
          if (!row || row.value === null || row.value === undefined) return;
          const iso3 = String(row.countryiso3code || (row.country && row.country.id) || '').toUpperCase();
          const entry = byIso.get(iso3);
          if (!entry) return;
          const numericValue = Number(row.value);
          const year = Number(row.date);
          if (!Number.isFinite(numericValue) || !Number.isFinite(year)) return;

          const existing = entry.metrics[key];
          if (!existing || year > existing.year) {
            entry.metrics[key] = { value: numericValue, year };
            populatedCount += 1;
          }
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

      if (populatedCount === 0) {
        throw new Error('Geen indicatorwaarden ontvangen van de World Bank API');
      }

      const countries = sortCountries(Array.from(byIso.values()));
      return { live: true, syncedAt: new Date(), countries, byIso };
    } catch (err) {
      console.warn('[WB_API] Live ophalen mislukt, schakel over naar offline fallback:', err);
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
   * Laadt historische tijdreeksen (1960–2026) voor één of meer landen en indicatoren.
   * Retourneert: { data: { [iso3]: { [indicatorCode]: Array<{year, value}> } }, live: boolean }
   */
  async function loadTimeSeries(isoCodes, indicatorCodes) {
    const uniqueIsos = Array.from(new Set(isoCodes.filter(Boolean).map((s) => s.toUpperCase())));
    const uniqueCodes = Array.from(new Set(indicatorCodes.filter(Boolean)));
    let usedFallback = false;

    const tasks = uniqueCodes.map(async (code) => {
      const missingIsos = uniqueIsos.filter((iso) => !seriesCache.has(cacheKey(iso, code)));
      if (missingIsos.length === 0) return;

      const joined = missingIsos.join(';');
      try {
        const rows = await fetchAllPages(
          `/country/${joined}/indicator/${code}?format=json&date=1960:2026&per_page=500`
        );

        const bucket = new Map();
        missingIsos.forEach((iso) => bucket.set(iso, []));

        rows.forEach((row) => {
          if (!row || row.value === null || row.value === undefined) return;
          const iso3 = String(row.countryiso3code || (row.country && row.country.id) || '').toUpperCase();
          if (!bucket.has(iso3)) return;
          const year = Number(row.date);
          const value = Number(row.value);
          if (!Number.isFinite(year) || !Number.isFinite(value)) return;
          bucket.get(iso3).push({ year, value });
        });

        missingIsos.forEach((iso) => {
          const sorted = (bucket.get(iso) || []).sort((a, b) => a.year - b.year);
          seriesCache.set(cacheKey(iso, code), sorted);
        });
      } catch (err) {
        console.warn(`[WB_API] Tijdreeks ${code} (${joined}) niet live beschikbaar:`, err);
        usedFallback = true;
        missingIsos.forEach((iso) => {
          const fb = getFallbackSeries(iso, code);
          if (fb.length > 0) {
            seriesCache.set(cacheKey(iso, code), fb);
          }
        });
      }
    });

    await Promise.all(tasks);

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

  /**
   * Haalt alle 17 vijfjaars-leeftijdsgroepen (mannen en vrouwen) op van 1960 t/m heden
   * in 2 parallelle batch-requests. Rekende waarden om naar % van de totale bevolking
   * op basis van SP.POP.TOTL.FE.ZS (fallback: 50% / 50%).
   */
  async function loadPyramidData(iso3) {
    const code = String(iso3 || '').toUpperCase();
    if (!code) return null;
    if (pyramidCache.has(code)) {
      return pyramidCache.get(code);
    }

    const maCodes = AGE_GROUPS.map((g) => `SP.POP.${g.key}.MA.5Y`);
    const feCodes = AGE_GROUPS.map((g) => `SP.POP.${g.key}.FE.5Y`);
    const batch1 = [...maCodes, FEMALE_SHARE_CODE].join(';');
    const batch2 = feCodes.join(';');

    try {
      const fetchWithRetry = async (path) => {
        try {
          return await fetchAllPages(path);
        } catch (_) {
          await new Promise((res) => setTimeout(res, 450));
          return await fetchAllPages(path);
        }
      };

      const rows1 = await fetchWithRetry(
        `/country/${code}/indicator/${batch1}?source=2&format=json&date=1960:2026&per_page=2000`
      );
      const rows2 = await fetchWithRetry(
        `/country/${code}/indicator/${batch2}?source=2&format=json&date=1960:2026&per_page=2000`
      );

      const rawByYear = new Map();

      function ingest(rows) {
        rows.forEach((row) => {
          if (!row || row.value === null || row.value === undefined) return;
          const yr = Number(row.date);
          const val = Number(row.value);
          const ind = row.indicator && row.indicator.id;
          if (!Number.isFinite(yr) || !Number.isFinite(val) || !ind) return;
          if (!rawByYear.has(yr)) {
            rawByYear.set(yr, { feShare: null, ma: {}, fe: {} });
          }
          const rec = rawByYear.get(yr);
          if (ind === FEMALE_SHARE_CODE) {
            rec.feShare = val / 100;
          } else if (ind.endsWith('.MA.5Y')) {
            const key = ind.slice(7, -6);
            rec.ma[key] = val;
          } else if (ind.endsWith('.FE.5Y')) {
            const key = ind.slice(7, -6);
            rec.fe[key] = val;
          }
        });
      }

      ingest(rows1);
      ingest(rows2);

      const byYear = {};
      const years = [];

      Array.from(rawByYear.keys())
        .sort((a, b) => a - b)
        .forEach((yr) => {
          const rec = rawByYear.get(yr);
          const feShare =
            rec.feShare !== null && rec.feShare > 0.1 && rec.feShare < 0.9 ? rec.feShare : 0.5;
          const maShare = 1 - feShare;

          let filledCount = 0;
          const groups = AGE_GROUPS.map((g) => {
            const mRaw = rec.ma[g.key];
            const fRaw = rec.fe[g.key];
            if (typeof mRaw === 'number' && typeof fRaw === 'number') {
              filledCount += 1;
              return {
                key: g.key,
                label: g.label,
                male: mRaw * maShare,
                female: fRaw * feShare
              };
            }
            return {
              key: g.key,
              label: g.label,
              male: 0,
              female: 0
            };
          });

          if (filledCount >= 15) {
            years.push(yr);
            byYear[yr] = groups;
          }
        });

      if (years.length === 0) {
        throw new Error(`Geen leeftijdsgroepen beschikbaar voor ${code}`);
      }

      const result = { iso3: code, years, byYear, live: true };
      pyramidCache.set(code, result);
      return result;
    } catch (err) {
      console.warn(`[WB_API] Bevolkingsdiagram ${code} niet live beschikbaar:`, err);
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
