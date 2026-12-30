/* ==========================================================================
   ITCZ & Moesson — Realistische Aardbol- & Zuid-Azië Reliëf-textuurgenerator
   Gebruikt echte lokale DEM- en klimaatgrids (../assets/maps/) met vloeiende
   bilineaire interpolatie en een procedurele fallback voor offline/file:// gebruik.
   ========================================================================== */

window.ITCZ_TEXTURES = (function () {
  'use strict';

  // Deterministische 2D value noise voor subtiel micro-reliëf
  function hash2(x, y) {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function smoothNoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy);
    const b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1);
    const d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm(x, y, octaves) {
    let v = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < octaves; i++) {
      v += amp * smoothNoise(x * freq, y * freq);
      freq *= 2.03;
      amp *= 0.5;
    }
    return v;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function loadImageData(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const c = document.createElement('canvas');
          c.width = img.width;
          c.height = img.height;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const data = ctx.getImageData(0, 0, img.width, img.height).data;
          resolve({ width: img.width, height: img.height, data });
        } catch (err) {
          resolve(null);
        }
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function loadGeoDatasets() {
    const [dem, climate] = await Promise.all([
      loadImageData('assets/maps/world-dem-grid.png'),
      loadImageData('assets/maps/world-climate-grid.png')
    ]);
    return { dem, climate };
  }

  // Bilineaire DEM sample op (lon [-180..180], lat [-90..90])
  function sampleDemBilinear(dem, lon, lat) {
    if (!dem) return null;
    const w = dem.width;
    const h = dem.height;
    const fx = ((lon + 180) / 360) * w - 0.5;
    const fy = ((90 - lat) / 180) * h - 0.5;
    const x0 = ((Math.floor(fx) % w) + w) % w;
    const x1 = (x0 + 1) % w;
    const y0 = clamp(Math.floor(fy), 0, h - 1);
    const y1 = clamp(y0 + 1, 0, h - 1);
    const tx = fx - Math.floor(fx);
    const ty = clamp(fy - y0, 0, 1);

    function readElev(gx, gy) {
      const off = (gy * w + gx) * 4;
      return (dem.data[off] * 256 + dem.data[off + 1]) - 12000;
    }

    const e00 = readElev(x0, y0);
    const e10 = readElev(x1, y0);
    const e01 = readElev(x0, y1);
    const e11 = readElev(x1, y1);
    return lerp(lerp(e00, e10, tx), lerp(e01, e11, tx), ty);
  }

  // Climate + land-mask sample (met zachte landfractie voor scherpe kustlijnen)
  function sampleClimate(climate, lon, lat) {
    if (!climate) return null;
    const w = climate.width;
    const h = climate.height;
    const fx = ((lon + 180) / 360) * w - 0.5;
    const fy = ((90 - lat) / 180) * h - 0.5;
    const x0 = ((Math.floor(fx) % w) + w) % w;
    const x1 = (x0 + 1) % w;
    const y0 = clamp(Math.floor(fy), 0, h - 1);
    const y1 = clamp(y0 + 1, 0, h - 1);
    const tx = fx - Math.floor(fx);
    const ty = clamp(fy - y0, 0, 1);

    function readCell(gx, gy) {
      const off = (gy * w + gx) * 4;
      return {
        zone: climate.data[off],
        land: climate.data[off + 2] > 128 ? 1 : 0
      };
    }

    const c00 = readCell(x0, y0);
    const c10 = readCell(x1, y0);
    const c01 = readCell(x0, y1);
    const c11 = readCell(x1, y1);

    const landFrac = lerp(lerp(c00.land, c10.land, tx), lerp(c01.land, c11.land, tx), ty);
    const nx = ((Math.round(fx) % w) + w) % w;
    const ny = clamp(Math.round(fy), 0, h - 1);
    const nearest = readCell(nx, ny);
    // Kies dichtstbijzijnde landzone als landFrac > 0.35
    let zone = nearest.zone;
    if (zone === 0) {
      zone = c00.zone || c10.zone || c01.zone || c11.zone || 6;
    }
    return { landFrac, zone };
  }

  // Natuurlijke satelliet-kleur op basis van Köppen-zone + hoogte + subtiele ruis
  function getBiomeColorRGB(zone, elev, lat, nVal) {
    // Basis RGB per Köppen-zone (NASA Blue Marble / Natural Earth stijl)
    let r = 82, g = 114, b = 64;
    switch (zone) {
      case 1: // Tropisch regenwoud
        r = 34; g = 88; b = 46;
        break;
      case 2: // Savanne
        r = 96; g = 122; b = 62;
        break;
      case 3: // Woestijn
        r = 196; g = 172; b = 128;
        break;
      case 4: // Steppe
        r = 158; g = 148; b = 102;
        break;
      case 5: // Mediterraans
        r = 114; g = 126; b = 78;
        break;
      case 6: // Zeeklimaat / gematigd
        r = 72; g = 110; b = 64;
        break;
      case 7: // Landklimaat / taiga
        r = 56; g = 92; b = 62;
        break;
      case 8: // Toendra
        r = 122; g = 128; b = 112;
        break;
      case 9: // Pool / ijskap
        r = 232; g = 240; b = 246;
        break;
      case 10: // Hooggebergte
        r = 142; g = 128; b = 106;
        break;
      default:
        r = 84; g = 116; b = 72;
    }

    // Hoogte-invloed: droger rotsbruin en besneeuwde pieken in hooggebergten
    if (zone !== 9) {
      if (elev > 1600) {
        const tRock = clamp((elev - 1600) / 2200, 0, 1);
        r = lerp(r, 138, tRock * 0.72);
        g = lerp(g, 122, tRock * 0.72);
        b = lerp(b, 98,  tRock * 0.72);
      }
      const snowLine = Math.abs(lat) > 48 ? 2600 : 4550;
      if (elev > snowLine) {
        const tSnow = clamp((elev - snowLine) / 1100, 0, 1);
        r = lerp(r, 240, tSnow * 0.92);
        g = lerp(g, 245, tSnow * 0.92);
        b = lerp(b, 250, tSnow * 0.92);
      }
    }

    // Subtiele organische textuurvariatie
    const delta = (nVal - 0.5) * 20;
    return [
      clamp(r + delta, 0, 255),
      clamp(g + delta * 0.95, 0, 255),
      clamp(b + delta * 0.85, 0, 255)
    ];
  }

  function getOceanColorRGB(elev, nVal) {
    // Diepe rijke NASA-oceaan naar lichtere kustplaat
    const depth = clamp(-elev, 0, 6000);
    const tShallow = Math.pow(1 - clamp(depth / 3600, 0, 1), 2.2);
    const shelf = clamp(1 - depth / 380, 0, 1);
    let r = lerp(7, 20, tShallow) + shelf * 18;
    let g = lerp(24, 62, tShallow) + shelf * 42;
    let b = lerp(56, 112, tShallow) + shelf * 34;
    const d = (nVal - 0.5) * 6;
    return [clamp(r + d, 0, 255), clamp(g + d, 0, 255), clamp(b + d, 0, 255)];
  }

  // ========================================================================
  // 1. Realistische Aardbol-texturen (Fase 01 & Fase 03)
  // Gebruikt hoge-resolutie NASA Blue Marble (2048x1024) satellietbeelden,
  // normal-map, oceaan-specular en wolkenlaag, met zachte lokale fallback.
  // ========================================================================
  function loadExternalTexture(urls) {
    return new Promise((resolve) => {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      let idx = 0;
      function tryNext() {
        if (idx >= urls.length) {
          resolve(null);
          return;
        }
        const url = urls[idx++];
        loader.load(
          url,
          (tex) => {
            tex.anisotropy = 8;
            resolve(tex);
          },
          undefined,
          () => tryNext()
        );
      }
      tryNext();
    });
  }

  function createFallbackEarthTextures(datasets) {
    const W = 1440;
    const H = 720;

    const mapCanvas = document.createElement('canvas');
    mapCanvas.width = W;
    mapCanvas.height = H;
    const mapCtx = mapCanvas.getContext('2d');
    const mapImg = mapCtx.createImageData(W, H);

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = W;
    bumpCanvas.height = H;
    const bumpCtx = bumpCanvas.getContext('2d');
    const bumpImg = bumpCtx.createImageData(W, H);

    const roughCanvas = document.createElement('canvas');
    roughCanvas.width = W;
    roughCanvas.height = H;
    const roughCtx = roughCanvas.getContext('2d');
    const roughImg = roughCtx.createImageData(W, H);

    const hasReal = Boolean(datasets && datasets.dem && datasets.climate);

    for (let y = 0; y < H; y++) {
      const lat = 90 - ((y + 0.5) / H) * 180;
      for (let x = 0; x < W; x++) {
        const lon = ((x + 0.5) / W) * 360 - 180;
        const idx = (y * W + x) * 4;
        const nVal = fbm(x * 0.04, y * 0.04, 4);

        let elev = -3000;
        let landFrac = 0;
        let zone = 6;

        if (hasReal) {
          elev = sampleDemBilinear(datasets.dem, lon, lat);
          // Subtiele noise-jitter bij het samplen van de klimaatzone voorkomt blokkerige overgangen
          const jLon = lon + (nVal - 0.5) * 1.4;
          const jLat = clamp(lat + (fbm(x * 0.04 + 17, y * 0.04 + 9, 3) - 0.5) * 1.4, -89.5, 89.5);
          const cl = sampleClimate(datasets.climate, jLon, jLat);
          const clSharp = sampleClimate(datasets.climate, lon, lat);
          landFrac = clSharp.landFrac;
          zone = cl.zone;
        } else {
          const p = fbm((lon + 180) * 0.025, (90 - lat) * 0.025, 4);
          landFrac = p > 0.53 ? 1 : 0;
          elev = landFrac > 0.5 ? (p - 0.53) * 7500 : -(0.53 - p) * 6000;
          if (Math.abs(lat) > 70) zone = 9;
          else if (Math.abs(lat) < 12) zone = 1;
          else if (Math.abs(lat) < 30) zone = 3;
          else zone = 6;
        }

        const isLand = landFrac > 0.48 || (elev > 25 && landFrac > 0.25);

        let rgb;
        let bumpVal = 24;
        let roughVal = 92;

        if (isLand) {
          rgb = getBiomeColorRGB(zone, Math.max(0, elev), lat, nVal);
          if (hasReal) {
            const eW = sampleDemBilinear(datasets.dem, lon - 0.45, lat);
            const eN = sampleDemBilinear(datasets.dem, lon, clamp(lat + 0.45, -89.5, 89.5));
            const slope = clamp(((elev - eW) + (elev - eN)) / 1800, -0.35, 0.35);
            rgb[0] = clamp(rgb[0] * (0.90 + slope * 0.45), 0, 255);
            rgb[1] = clamp(rgb[1] * (0.90 + slope * 0.45), 0, 255);
            rgb[2] = clamp(rgb[2] * (0.90 + slope * 0.45), 0, 255);
          }
          bumpVal = clamp(40 + (Math.max(0, elev) / 6200) * 215, 40, 255);
          roughVal = zone === 9 ? 150 : 225;
        } else {
          rgb = getOceanColorRGB(Math.min(-10, elev), nVal);
          if (landFrac > 0.15) {
            const landRgb = getBiomeColorRGB(zone, 40, lat, nVal);
            const tEdge = clamp((landFrac - 0.15) / 0.35, 0, 1);
            rgb[0] = lerp(rgb[0], landRgb[0], tEdge * 0.55);
            rgb[1] = lerp(rgb[1], landRgb[1], tEdge * 0.55);
            rgb[2] = lerp(rgb[2], landRgb[2], tEdge * 0.55);
          }
        }

        mapImg.data[idx] = rgb[0];
        mapImg.data[idx + 1] = rgb[1];
        mapImg.data[idx + 2] = rgb[2];
        mapImg.data[idx + 3] = 255;

        bumpImg.data[idx] = bumpVal;
        bumpImg.data[idx + 1] = bumpVal;
        bumpImg.data[idx + 2] = bumpVal;
        bumpImg.data[idx + 3] = 255;

        roughImg.data[idx] = roughVal;
        roughImg.data[idx + 1] = roughVal;
        roughImg.data[idx + 2] = roughVal;
        roughImg.data[idx + 3] = 255;
      }
    }

    mapCtx.putImageData(mapImg, 0, 0);
    bumpCtx.putImageData(bumpImg, 0, 0);
    roughCtx.putImageData(roughImg, 0, 0);

    const mapTex = new THREE.CanvasTexture(mapCanvas);
    mapTex.anisotropy = 8;
    mapTex.encoding = THREE.sRGBEncoding;
    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    const roughTex = new THREE.CanvasTexture(roughCanvas);

    return { isSatellite: false, map: mapTex, bumpMap: bumpTex, roughnessMap: roughTex, cloudsMap: null };
  }

  async function createEarthTextures(datasets) {
    const cdnBases = [
      'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r147/examples/textures/planets/',
      'https://raw.githubusercontent.com/mrdoob/three.js/r147/examples/textures/planets/'
    ];

    const [satMap, normalMap, specMap, cloudsMap] = await Promise.all([
      loadExternalTexture(cdnBases.map((b) => b + 'earth_atmos_2048.jpg')),
      loadExternalTexture(cdnBases.map((b) => b + 'earth_normal_2048.jpg')),
      loadExternalTexture(cdnBases.map((b) => b + 'earth_specular_2048.jpg')),
      loadExternalTexture(cdnBases.map((b) => b + 'earth_clouds_1024.png'))
    ]);

    if (satMap) {
      satMap.encoding = THREE.sRGBEncoding;
      if (cloudsMap) cloudsMap.encoding = THREE.sRGBEncoding;
      return {
        isSatellite: true,
        map: satMap,
        normalMap: normalMap,
        specularMap: specMap,
        cloudsMap: cloudsMap
      };
    }

    return createFallbackEarthTextures(datasets);
  }

  // ========================================================================
  // 2. Zuid-Azië / India 3D Reliëf-kaart (Fase 04)
  // Bounding box: lon 60°E .. 100°E, lat 4°N .. 38°N
  // ========================================================================
  const INDIA_BOUNDS = {
    lonMin: 60,
    lonMax: 100,
    latMin: 4,
    latMax: 38
  };

  function lonLatToIndiaUV(lon, lat) {
    const u = (lon - INDIA_BOUNDS.lonMin) / (INDIA_BOUNDS.lonMax - INDIA_BOUNDS.lonMin);
    const v = (INDIA_BOUNDS.latMax - lat) / (INDIA_BOUNDS.latMax - INDIA_BOUNDS.latMin);
    return { u, v };
  }

  // Analytische fallback voor India als lokale DEM niet kan worden gelezen
  function fallbackIndiaSample(lon, lat) {
    // Eenvoudige driehoek van India + Sri Lanka + Himalaya
    const inMainland =
      lat > 23.5 ||
      (lat >= 8.0 &&
        lon >= 68.5 + (23.5 - lat) * 0.56 &&
        lon <= 89.0 - (23.5 - lat) * 0.62);
    const inSriLanka = Math.hypot((lon - 80.7) * 1.15, lat - 7.8) < 1.9;
    const inMyanmar = lon > 92 && lat > 11;
    const isLand = inMainland || inSriLanka || inMyanmar;

    if (!isLand) {
      return { elev: -2200, landFrac: 0, zone: 0 };
    }
    let elev = 220;
    // Himalaya & Tibet (boog in het noorden)
    const himArc = 28.5 + 4.8 * Math.exp(-Math.pow((lon - 78) / 14, 2)) - (lon - 75) * 0.14;
    if (lat > himArc - 1.5) {
      elev = 3200 + 2800 * clamp((lat - (himArc - 1.5)) / 4.5, 0, 1);
      // Hoge Himalaya-kam
      elev += 2200 * Math.exp(-Math.pow((lat - (himArc + 0.6)) / 1.15, 2));
    }
    // West-Ghats langs westkust van India
    const wgLon = 72.8 + (20.5 - lat) * 0.30;
    if (lat >= 8.5 && lat <= 21.0) {
      elev += 1450 * Math.exp(-Math.pow((lon - (wgLon + 0.6)) / 0.9, 2));
      // Hoogland van Dekan
      if (lon > wgLon + 1.0 && lon < 82) {
        elev += 620;
      }
    }
    let zone = 2;
    if (lon < 74.5 && lat > 23.5 && lat < 30.5) zone = 3; // Thar-woestijn
    else if (elev > 3000) zone = 10;
    else if (lon < wgLon + 1.4 && lat < 20) zone = 1;
    return { elev, landFrac: 1, zone };
  }

  function sampleIndiaGeo(datasets, lon, lat) {
    const hasReal = Boolean(datasets && datasets.dem && datasets.climate);
    if (!hasReal) return fallbackIndiaSample(lon, lat);
    const elev = sampleDemBilinear(datasets.dem, lon, lat);
    const cl = sampleClimate(datasets.climate, lon, lat);
    return { elev, landFrac: cl.landFrac, zone: cl.zone };
  }

  // Bouw een hoge-resolutie kleurtextuur voor het India 3D-reliëf (zomer & winter subtiele tint)
  function createIndiaTerrainTexture(datasets, mode) {
    const W = 1024;
    const H = 840;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const img = ctx.createImageData(W, H);

    for (let y = 0; y < H; y++) {
      const v = (y + 0.5) / H;
      const lat = lerp(INDIA_BOUNDS.latMax, INDIA_BOUNDS.latMin, v);
      for (let x = 0; x < W; x++) {
        const u = (x + 0.5) / W;
        const lon = lerp(INDIA_BOUNDS.lonMin, INDIA_BOUNDS.lonMax, u);
        const idx = (y * W + x) * 4;
        const nVal = fbm(u * 26, v * 26, 4);

        const s = sampleIndiaGeo(datasets, lon, lat);
        const isLand = s.landFrac > 0.46 || (s.elev > 20 && s.landFrac > 0.25);

        let rgb;
        if (isLand) {
          const elev = Math.max(0, s.elev);
          rgb = getBiomeColorRGB(s.zone, elev, lat, nVal);

          // Verfijnde satellietkleuring voor Zuid-Azië (zoals GeoStudio India reliëf)
          // Thar-woestijn: warm zandgeel
          const tharMask = Math.exp(-Math.pow((lon - 70.8) / 3.8, 2) - Math.pow((lat - 26.8) / 2.9, 2));
          rgb[0] = lerp(rgb[0], 208, tharMask * 0.58);
          rgb[1] = lerp(rgb[1], 188, tharMask * 0.58);
          rgb[2] = lerp(rgb[2], 138, tharMask * 0.58);

          // West-Ghats & kuststrook (loefzijde): rijk diepgroen
          const wgLon = 72.7 + (20.5 - lat) * 0.26;
          if (lat >= 8 && lat <= 21.5) {
            const wgBoost = mode === 'summer' ? 0.72 : 0.44;
            const wgMask = Math.exp(-Math.pow((lon - (wgLon + 0.55)) / 1.25, 2));
            rgb[0] = lerp(rgb[0], 24, wgMask * wgBoost);
            rgb[1] = lerp(rgb[1], 92, wgMask * wgBoost);
            rgb[2] = lerp(rgb[2], 36, wgMask * wgBoost);
          }

          // Assam / Himalaya-voet (stuwingsregen in zomer): weelderig donkergroen
          if (mode === 'summer') {
            const assamMask = Math.exp(-Math.pow((lon - 91.2) / 5.2, 2) - Math.pow((lat - 25.4) / 2.5, 2));
            rgb[0] = lerp(rgb[0], 28, assamMask * 0.52);
            rgb[1] = lerp(rgb[1], 98, assamMask * 0.52);
            rgb[2] = lerp(rgb[2], 42, assamMask * 0.52);

            // Hoogland van Dekan (lijzijde / regenschaduw): merkbaar droger okergeel
            const deccanMask = Math.exp(-Math.pow((lon - 77.9) / 2.7, 2) - Math.pow((lat - 16.0) / 3.9, 2));
            if (lon > wgLon + 1.35) {
              rgb[0] = lerp(rgb[0], 196, deccanMask * 0.56);
              rgb[1] = lerp(rgb[1], 164, deccanMask * 0.56);
              rgb[2] = lerp(rgb[2], 98, deccanMask * 0.56);
            }
          }

          // Gebakken reliëfschaduw (hillshade) zodat Himalaya, Tibet en West-Ghats diep spreken
          const sW = sampleIndiaGeo(datasets, lon - 0.35, lat);
          const sN = sampleIndiaGeo(datasets, lon, Math.min(INDIA_BOUNDS.latMax, lat + 0.35));
          const slopeShade = clamp(((elev - Math.max(0, sW.elev)) + (elev - Math.max(0, sN.elev))) / 1500, -0.32, 0.32);
          rgb[0] = clamp(rgb[0] * (0.94 + slopeShade * 0.65), 0, 255);
          rgb[1] = clamp(rgb[1] * (0.94 + slopeShade * 0.65), 0, 255);
          rgb[2] = clamp(rgb[2] * (0.94 + slopeShade * 0.65), 0, 255);

          // Himalaya-sneeuwkammen scherp wit op de echte hoogste pieken (> 4650m)
          if (elev > 4650) {
            const tPeak = clamp((elev - 4650) / 1450, 0, 1);
            const ridge = clamp((nVal - 0.35) * 2.3, 0, 1);
            const snowAmt = clamp(tPeak * 0.78 + tPeak * ridge * 0.42, 0, 0.96);
            rgb[0] = lerp(rgb[0], 244, snowAmt);
            rgb[1] = lerp(rgb[1], 248, snowAmt);
            rgb[2] = lerp(rgb[2], 252, snowAmt);
          }

          // Zomer iets groener op het subcontinent, winter iets droger/goudkleuriger
          if (mode === 'winter' && elev < 2200) {
            rgb[0] = clamp(rgb[0] * 1.05 + 6, 0, 255);
            rgb[1] = clamp(rgb[1] * 0.99 + 2, 0, 255);
            rgb[2] = clamp(rgb[2] * 0.86, 0, 255);
          } else if (mode === 'summer' && elev < 1600 && tharMask < 0.35) {
            rgb[0] = clamp(rgb[0] * 0.86, 0, 255);
            rgb[1] = clamp(rgb[1] * 1.04, 0, 255);
            rgb[2] = clamp(rgb[2] * 0.88, 0, 255);
          }
        } else {
          // Diepe rijke Indische Oceaan met subtiele bathymetrie
          rgb = getOceanColorRGB(Math.min(-15, s.elev), nVal);
          // Kustrand licht turkoois
          if (s.landFrac > 0.08) {
            const tCoast = clamp(s.landFrac / 0.46, 0, 1);
            rgb[0] = lerp(rgb[0], 48, tCoast * 0.45);
            rgb[1] = lerp(rgb[1], 112, tCoast * 0.45);
            rgb[2] = lerp(rgb[2], 145, tCoast * 0.45);
          }
        }

        img.data[idx] = rgb[0];
        img.data[idx + 1] = rgb[1];
        img.data[idx + 2] = rgb[2];
        img.data[idx + 3] = 255;
      }
    }

    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 8;
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  // Procedurele tegelbare micro-bump en roughness maps voor terreinreliëf
  function createMicroTerrainMaps() {
    const S = 256;
    const bCanvas = document.createElement('canvas');
    bCanvas.width = S;
    bCanvas.height = S;
    const bCtx = bCanvas.getContext('2d');
    const bImg = bCtx.createImageData(S, S);

    const rCanvas = document.createElement('canvas');
    rCanvas.width = S;
    rCanvas.height = S;
    const rCtx = rCanvas.getContext('2d');
    const rImg = rCtx.createImageData(S, S);

    for (let y = 0; y < S; y++) {
      const v = y / S;
      for (let x = 0; x < S; x++) {
        const u = x / S;
        // Periodieke benadering via sinus-coördinaten zodat de tegel naadloos herhaalt
        const nx = Math.cos(u * Math.PI * 2) * 2.2 + Math.sin(u * Math.PI * 2) * 0.6;
        const ny = Math.sin(v * Math.PI * 2) * 2.2 + Math.cos(v * Math.PI * 2) * 0.6;
        const fine = fbm(nx + 4.1, ny + 7.3, 4);
        const grain = hash2(x * 1.13, y * 1.37) * 0.22;
        const bumpV = clamp((fine * 0.82 + grain) * 255, 0, 255);
        const roughV = clamp(185 + fine * 52 + grain * 24, 180, 248);

        const idx = (y * S + x) * 4;
        bImg.data[idx] = bumpV;
        bImg.data[idx + 1] = bumpV;
        bImg.data[idx + 2] = bumpV;
        bImg.data[idx + 3] = 255;

        rImg.data[idx] = roughV;
        rImg.data[idx + 1] = roughV;
        rImg.data[idx + 2] = roughV;
        rImg.data[idx + 3] = 255;
      }
    }

    bCtx.putImageData(bImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const bumpMap = new THREE.CanvasTexture(bCanvas);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.anisotropy = 4;

    const roughnessMap = new THREE.CanvasTexture(rCanvas);
    roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
    roughnessMap.anisotropy = 4;

    return { bumpMap, roughnessMap };
  }

  // Gelaagde donkere aardkorst/museum-sokkel zijkant voor de Hadleycel-doorsnede
  function createCrustSideTexture() {
    const W = 512;
    const H = 128;
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#182226';
    ctx.fillRect(0, 0, W, H);

    // Licht gegolfde sediment- en aardkorstbanden bovenaan
    const strata = [
      { y: 12, h: 12, color: '#4f5d54', amp: 3.5, freq: 0.025 },
      { y: 24, h: 15, color: '#5d5649', amp: 4.0, freq: 0.018 },
      { y: 39, h: 18, color: '#394346', amp: 3.0, freq: 0.022 },
      { y: 57, h: 20, color: '#273337', amp: 2.5, freq: 0.015 },
      { y: 77, h: 22, color: '#1f2b2f', amp: 1.5, freq: 0.012 }
    ];

    strata.forEach((st, idx) => {
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 4) {
        const wave = Math.sin(x * st.freq + idx * 1.9) * st.amp + (fbm(x * 0.04 + idx * 5, idx * 2.3, 2) - 0.5) * 6;
        ctx.lineTo(x, st.y + wave);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = st.color;
      ctx.fill();
    });

    // Subtiele donkere sokkelband onderaan + dunne gouden/zand-accentlijn
    const grad = ctx.createLinearGradient(0, 68, 0, H);
    grad.addColorStop(0, 'rgba(24, 34, 38, 0.25)');
    grad.addColorStop(1, 'rgba(13, 20, 23, 0.96)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 68, W, H - 68);

    ctx.fillStyle = 'rgba(201, 178, 138, 0.35)';
    ctx.fillRect(0, H - 5, W, 2);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  }

  // Zachte tegelbare golf-bump texture voor oceaan & tropische rivier
  function createWaveBumpTexture() {
    const S = 256;
    const c = document.createElement('canvas');
    c.width = S;
    c.height = S;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(S, S);

    for (let y = 0; y < S; y++) {
      const v = (y / S) * Math.PI * 2;
      for (let x = 0; x < S; x++) {
        const u = (x / S) * Math.PI * 2;
        const w1 = Math.sin(u * 3 + Math.sin(v * 2) * 0.65);
        const w2 = Math.cos(v * 4 - u * 2) * 0.6;
        const w3 = Math.sin(u * 7 + v * 5) * 0.35;
        const val = clamp(128 + (w1 + w2 + w3) * 32, 0, 255);
        const idx = (y * S + x) * 4;
        img.data[idx] = val;
        img.data[idx + 1] = val;
        img.data[idx + 2] = val;
        img.data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Zachte afgeronde contactschaduw onder de museum-maquettes
  function createContactShadowTexture() {
    const S = 256;
    const c = document.createElement('canvas');
    c.width = S;
    c.height = S;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(S * 0.5, S * 0.5, S * 0.14, S * 0.5, S * 0.5, S * 0.5);
    g.addColorStop(0.0, 'rgba(12, 24, 22, 0.36)');
    g.addColorStop(0.58, 'rgba(12, 24, 22, 0.22)');
    g.addColorStop(1.0, 'rgba(12, 24, 22, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, S, S);
    return new THREE.CanvasTexture(c);
  }

  // Zachte radiale gloed voor zon / wolken / regen
  function createSoftCircleTexture(colorHex) {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, colorHex || 'rgba(255,255,255,1)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.45)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  return {
    INDIA_BOUNDS,
    fbm,
    clamp,
    lerp,
    loadGeoDatasets,
    createEarthTextures,
    sampleIndiaGeo,
    lonLatToIndiaUV,
    createIndiaTerrainTexture,
    createSoftCircleTexture,
    createMicroTerrainMaps,
    createCrustSideTexture,
    createWaveBumpTexture,
    createContactShadowTexture
  };
})();
