/* ==========================================================================
   js/terrain.js — 3D-reliëfmaquette van het stroomgebied van de Rijn (460 units):
   Zwitserse Alpen (Bovenloop, V-dal, puinwaaier, Bodensee, waterval bij Schaffhausen)
   -> Duits heuvelland (Middenloop, zijrivieren, ruime meanders, dynamische
   3D meander -> hoefijzermeer morph) -> Nederlands laagland (Benedenloop,
   splitsingen, oeverwallen, dijken, Rijn-Maasdelta, IJsselmeer -> Noordzee).
   Inclusief geologische dwarsdoorsnede-randen en dynamische seizoenssneeuwgrens.
   ========================================================================== */

(function (global) {
  'use strict';

  const N = global.RiverNoise;

  // Wereldafmetingen van de geologische maquette (verlengd voor duidelijke loopkenmerken)
  const X_MIN = -210;
  const X_MAX = 250;   // Breedte: 460 units
  const Z_MIN = -118;
  const Z_MAX = 118;   // Diepte: 236 units
  const CENTER_X = (X_MIN + X_MAX) * 0.5;
  const CENTER_Z = (Z_MIN + Z_MAX) * 0.5;
  const BASE_Y = -16;
  const SEA_Y = 0.0;

  // Zonegrenzen langs X (Alpen links -> Noordzee rechts)
  const X_SOURCE = -196;
  const X_WATERFALL = -95;   // Waterval bij Schaffhausen (harde kalklaag -> kolkgat)
  const X_BOVEN_END = -90;   // Einde bovenloop / overgang Alpen -> Voorland
  const X_MIDDEN_END = 92;   // Einde middenloop / overgang Duitsland -> Nederland (Lobith)
  const X_COAST = 206;       // Gemiddelde kustlijn Noordzee
  const X_MOUTH = 216;       // Monding in de Noordzee

  // Hoge resolutie voor scherp V-dal, watervaltrede, ruime Ω-meander en delta-eilanden
  const NX = 320;
  const NZ = 172;

  // Begrenzing van de dynamische 3D-meander-morph (middenloop, rond x = 26)
  const OX_BOX = { xMin: -2, xMax: 54, zMin: -64, zMax: 18 };

  function RhineTerrain(scene, textures) {
    this.scene = scene;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.bounds = {
      X_MIN: X_MIN,
      X_MAX: X_MAX,
      Z_MIN: Z_MIN,
      Z_MAX: Z_MAX,
      BASE_Y: BASE_Y,
      SEA_Y: SEA_Y,
      X_SOURCE: X_SOURCE,
      X_WATERFALL: X_WATERFALL,
      X_BOVEN_END: X_BOVEN_END,
      X_MIDDEN_END: X_MIDDEN_END,
      X_COAST: X_COAST,
      X_MOUTH: X_MOUTH
    };

    this.channelized = false;
    this.channelBlend = 0.0;
    this.meanderStage = 0.0;  // Doelfase: 0 (Meander) | 1 (Doorbraak) | 2 (Hoefijzermeer)
    this.meanderBlend = 0.0;  // Huidige geïnterpoleerde 3D-morph-waarde (0..2)
    this._currentMonthFloat = 5.0;

    // Vooraf berekende riviergeometrie-polylijnen (zijrivieren, waterval, Ω-meander, delta-armen)
    this._buildNetworkCurves();

    // Bouw hoofdterrein + geologische doorsnedewanden + grondplaat
    this._buildTerrainMesh();
    this._buildGeologicalSkirt();

    // Sla basis-kleurgegevens op voor snelle seizoens-updates (sneeuwgrens in Alpen)
    this.currentSnowLine = 38;
    this.updateSeason(5.0, true); // Start in late lente / vroege zomer (juni)
  }

  RhineTerrain.prototype.setChannelized = function (flag) {
    this.channelized = !!flag;
  };

  RhineTerrain.prototype.setMeanderStage = function (stage, immediate) {
    this.meanderStage = N.clamp(Number(stage) || 0, 0, 2);
    if (immediate) {
      this.meanderBlend = this.meanderStage;
      this._applyMeanderMorph();
    }
  };

  RhineTerrain.prototype.update = function (dt) {
    // 1. Kanalisatie-morph (benedenloop x >= 82)
    const chTarget = this.channelized ? 1.0 : 0.0;
    if (Math.abs(this.channelBlend - chTarget) >= 0.002) {
      this.channelBlend = N.lerp(this.channelBlend, chTarget, Math.min(1.0, dt * 6.5));
      if (Math.abs(this.channelBlend - chTarget) < 0.004) {
        this.channelBlend = chTarget;
      }
      this._applyChannelMorph();
    } else if (this.channelBlend !== chTarget) {
      this.channelBlend = chTarget;
      this._applyChannelMorph();
    }

    // 2. Dynamische Meander -> Hoefijzermeer morph (middenloop x in [-2..54])
    const mTarget = this.meanderStage;
    if (Math.abs(this.meanderBlend - mTarget) >= 0.003) {
      this.meanderBlend = N.lerp(this.meanderBlend, mTarget, Math.min(1.0, dt * 5.2));
      if (Math.abs(this.meanderBlend - mTarget) < 0.005) {
        this.meanderBlend = mTarget;
      }
      this._applyMeanderMorph();
    } else if (this.meanderBlend !== mTarget) {
      this.meanderBlend = mTarget;
      this._applyMeanderMorph();
    }
  };

  RhineTerrain.prototype._applyChannelMorph = function () {
    const pos = this._terrainGeom.attributes.position;
    const b = this.channelBlend;
    const natY = this._naturalY;
    const chY = this._channelY;
    for (let i = 0; i < pos.count; i++) {
      if (natY[i] !== chY[i]) {
        pos.setY(i, N.lerp(natY[i], chY[i], b));
      }
    }
    pos.needsUpdate = true;
    this._terrainGeom.computeVertexNormals();
    this._recolorTerrain(this.currentSnowLine);
  };

  RhineTerrain.prototype._applyMeanderMorph = function () {
    if (!this._oxIndices || !this._oxIndices.length) return;
    const pos = this._terrainGeom.attributes.position;
    const m = this.meanderBlend;
    const useSeg1 = m <= 1.0;
    const t = useSeg1 ? m : (m - 1.0);
    const ids = this._oxIndices;
    const yA = useSeg1 ? this._oxY0 : this._oxY1;
    const yB = useSeg1 ? this._oxY1 : this._oxY2;

    for (let k = 0; k < ids.length; k++) {
      const idx = ids[k];
      pos.setY(idx, N.lerp(yA[k], yB[k], t));
    }
    pos.needsUpdate = true;
    this._terrainGeom.computeVertexNormals();
    this._recolorOxbowSubset();
  };

  // =========================================================================
  // 1. Gesloten wiskundige definitie van hoofdrivier, zijrivieren & delta
  // =========================================================================

  /**
   * Middenlijn Z van de hoofdrivier (Rijn -> Waal) voor een gegeven X.
   * Let op: tussen x = 8..46 loopt de hoofdas langs de hals van de dynamische Ω-meander.
   */
  RhineTerrain.prototype.getMainRiverZ = function (x, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;

    // Bovenloop (-196 .. -90): bergkloof met soepele bochten door Bodensee (-116) & waterval (-95)
    const alpineBend =
      Math.sin((x + 196) * 0.068) * 6.5 * (1.0 - N.smoothstep(-132, -108, x)) -
      3.0 * (1.0 - N.smoothstep(-162, -124, x));

    // Middenloop (-90 .. +92): Rijnknie, Loreley (+Z), hals voor dynamische Ω-meander, Keulen (+Z)
    const midEnv = N.smoothstep(-90, -76, x) * (1.0 - N.smoothstep(80, 102, x));
    const meander1 = -18.0 * Math.exp(-Math.pow((x + 70) / 14.0, 2)); // Rijnknie bij Bazel (-Z)
    const meander2 = +32.0 * Math.exp(-Math.pow((x + 16) / 15.5, 2)); // Grote meander +Z (Loreley)
    const meander4 = +28.0 * Math.exp(-Math.pow((x - 68) / 13.5, 2)); // Grote meander +Z (Keulen)

    // Benedenloop (+92 .. +216): 2 ruime bochten in de Waal OF rechtgetrokken kanaal!
    const lowEnv = N.smoothstep(84, 108, x);
    const deltaFade = 1.0 - N.smoothstep(182, 212, x);
    const lowCurve = (2.0 + Math.sin((x - 92) * 0.056) * 14.0 * deltaFade + 2.5 * (1.0 - deltaFade)) * lowEnv;
    const natZ = alpineBend + (meander1 + meander2 + meander4) * midEnv + lowCurve;

    if (useCh && x > 86) {
      const straightT = N.smootherstep(86, 104, x);
      return N.lerp(natZ, 2.0, straightT);
    }
    return natZ;
  };

  /**
   * Afgeleide dZ/dX van de hoofdrivier (voor stromingsrichting en buiten-/binnenbocht).
   */
  RhineTerrain.prototype.getMainRiverSlopeZ = function (x) {
    const eps = 0.6;
    return (this.getMainRiverZ(x + eps) - this.getMainRiverZ(x - eps)) / (2 * eps);
  };

  /**
   * Kromming d2Z/dX2 van de hoofdrivier (positief/negatief duidt buiten- vs binnenbocht aan).
   */
  RhineTerrain.prototype.getMainRiverCurvature = function (x, forceChannelized) {
    const eps = 1.6;
    const z0 = this.getMainRiverZ(x - eps, forceChannelized);
    const z1 = this.getMainRiverZ(x, forceChannelized);
    const z2 = this.getMainRiverZ(x + eps, forceChannelized);
    return (z2 - 2 * z1 + z0) / (eps * eps);
  };

  /**
   * Hol lengteprofiel: wateroppervlak Y van de hoofdrivier op positie X.
   * Bevat een scherpe waterval-drempel (harde kalklaag) bij x = X_WATERFALL (-95).
   */
  RhineTerrain.prototype.getRiverWaterY = function (x, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;
    if (x >= X_MOUTH - 2) return SEA_Y;
    const u = N.clamp((x - X_SOURCE) / (X_MOUTH - 2 - X_SOURCE), 0, 1);
    const concave = 38.0 * Math.pow(1.0 - u, 3.0) + 0.55 * (1.0 - u);
    const alpineDrop = 1.5 * Math.exp(-Math.pow((x + 152) / 18, 2));
    // Waterval bij Schaffhausen: steile sprong van ca. 4,5–5 units omlaag in het kolkgat
    const wfLedge = 4.6 * (1.0 - N.smoothstep(-96.2, -93.8, x));
    let y = Math.max(SEA_Y, concave + alpineDrop + wfLedge);

    // In een gekanaliseerde, smalle ingedijkte rivier staat het waterpeil merkbaar hoger
    // boven het ingeklonken polderland!
    if (useCh && x > 88 && x < X_MOUTH - 2) {
      const surgeEnv = N.smoothstep(88, 106, x) * (1.0 - N.smoothstep(192, 214, x));
      y += surgeEnv * 0.85;
    }
    return y;
  };

  /**
   * Halve breedte van de hoofdrivier op positie X (smal in Alpen, breed in NL; versmald bij kanalisatie).
   */
  RhineTerrain.prototype.getMainRiverHalfWidth = function (x, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;
    if (x < X_BOVEN_END) {
      const t = N.smoothstep(X_SOURCE, X_BOVEN_END, x);
      return N.lerp(1.6, 3.1, t);
    }
    if (x < X_MIDDEN_END) {
      const t = N.smoothstep(X_BOVEN_END, X_MIDDEN_END, x);
      return N.lerp(3.1, 5.2, t);
    }
    if (useCh) {
      const t = N.smoothstep(X_MIDDEN_END, 108, x);
      return N.lerp(5.2, 4.0, t);
    }
    const t = N.smoothstep(X_MIDDEN_END, X_MOUTH, x);
    return N.lerp(5.2, 7.5, t);
  };

  /**
   * Positie van de noordelijke (-Z) en zuidelijke (+Z) waterscheidingskam op positie X.
   */
  RhineTerrain.prototype.getWatershedZ = function (x, side) {
    // side = -1 (noord/achter) of +1 (zuid/voor)
    const baseDist = 86.0 + Math.sin(x * 0.018 + side * 0.9) * 5.2 + Math.cos(x * 0.034 - side) * 2.4;
    // Iets breder in het Duitse middelgebergte, iets smaller bij de kust
    const basinShape = 1.0 + 0.08 * Math.exp(-Math.pow((x + 6) / 86, 2)) - 0.06 * N.smoothstep(104, 210, x);
    return side * baseDist * basinShape;
  };

  /**
   * Bouwt polylijnen voor zijrivieren (Achterrijn, Aare, Moezel, Main),
   * het Bodenmeer, de waterval bij Schaffhausen, de dynamische Ω-meander -> hoefijzermeer,
   * het IJsselmeer en de delta-vertakkingen in Nederland.
   */
  RhineTerrain.prototype._buildNetworkCurves = function () {
    const self = this;

    function sampleCubic(p0, p1, p2, p3, steps) {
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * mt * p0.x + 3 * mt * mt * t * p1.x + 3 * mt * t * t * p2.x + t * t * t * p3.x;
        const z = mt * mt * mt * p0.z + 3 * mt * mt * t * p1.z + 3 * mt * t * t * p2.z + t * t * t * p3.z;
        pts.push({ x: x, z: z });
      }
      return pts;
    }

    // 1. Achterrijn / Alpiene zijbeek (vanuit zuidwestelijke Alpentoppen -> bovenloop)
    const joinAchterX = -166;
    const achterPts = sampleCubic(
      { x: -194, z: 42 },
      { x: -183, z: 30 },
      { x: -174, z: 18 },
      { x: joinAchterX, z: self.getMainRiverZ(joinAchterX, false) },
      18
    );

    // 2. Aare / Noord-Alpiene zijbeek (vanuit noordelijke Alpentoppen -> voor Bodenmeer)
    const joinAareX = -134;
    const aarePts = sampleCubic(
      { x: -174, z: -58 },
      { x: -158, z: -44 },
      { x: -144, z: -26 },
      { x: joinAareX, z: self.getMainRiverZ(joinAareX, false) },
      20
    );

    // 3. Main (grote rechter zijrivier in de middenloop)
    const joinMainX = -56;
    const mainTribPts = sampleCubic(
      { x: -86, z: 80 },
      { x: -75, z: 58 },
      { x: -64, z: 32 },
      { x: joinMainX, z: self.getMainRiverZ(joinMainX, false) },
      24
    );

    // 4. Moezel (grote linker zijrivier in de middenloop)
    const joinMoezelX = -38;
    const moezelPts = sampleCubic(
      { x: -74, z: -82 },
      { x: -60, z: -60 },
      { x: -46, z: -38 },
      { x: joinMoezelX, z: self.getMainRiverZ(joinMoezelX, false) },
      24
    );

    this.tributaries = [
      {
        id: 'achterrijn',
        name: 'Achterrijn',
        pts: achterPts,
        startY: 49.0,
        endY: self.getRiverWaterY(joinAchterX, false),
        startW: 0.95,
        endW: 1.75,
        valleyW: 9.5
      },
      {
        id: 'aare',
        name: 'Aare',
        pts: aarePts,
        startY: 41.0,
        endY: self.getRiverWaterY(joinAareX, false),
        startW: 1.05,
        endW: 2.2,
        valleyW: 12.0
      },
      {
        id: 'main',
        name: 'Main',
        pts: mainTribPts,
        startY: 18.0,
        endY: self.getRiverWaterY(joinMainX, false),
        startW: 1.4,
        endW: 3.0,
        valleyW: 15.5
      },
      {
        id: 'moezel',
        name: 'Moezel',
        pts: moezelPts,
        startY: 16.5,
        endY: self.getRiverWaterY(joinMoezelX, false),
        startW: 1.4,
        endW: 2.95,
        valleyW: 15.0
      }
    ];

    // 5a. Bodenmeer (Bodensee) aan het einde van de Alpenrijn rond x = -116
    this.bodensee = {
      cx: -116.0,
      cz: self.getMainRiverZ(-116.0, false) - 4.0,
      rx: 15.2,
      rz: 9.6,
      waterY: self.getRiverWaterY(-116.0, false) + 0.08
    };

    // 5b. Waterval bij Schaffhausen (Rheinfall): harde kalksteen-drempel + kolkgat
    this.waterfall = {
      x: X_WATERFALL,
      z: self.getMainRiverZ(X_WATERFALL, false),
      topY: self.getRiverWaterY(-96.6, false),
      botY: self.getRiverWaterY(-93.4, false),
      poolX: -92.6
    };

    // 5c. Dynamische 3D Ω-meander -> hoefijzermeer (middenloop, gecentreerd op x = 26)
    const cx = 26.0;
    const xL = 11.0;
    const xR = 41.0;
    const zL = self.getMainRiverZ(xL, false);
    const zR = self.getMainRiverZ(xR, false);
    const loopSegA = sampleCubic({ x: xL, z: zL }, { x: 14.0, z: -14.0 }, { x: 5.5, z: -20.0 }, { x: 6.0, z: -30.0 }, 11);
    const loopSegB = sampleCubic({ x: 6.0, z: -30.0 }, { x: 6.5, z: -43.0 }, { x: 15.0, z: -50.0 }, { x: cx, z: -50.0 }, 11);
    const loopSegC = sampleCubic({ x: cx, z: -50.0 }, { x: 37.0, z: -50.0 }, { x: 45.5, z: -43.0 }, { x: 46.0, z: -30.0 }, 11);
    const loopSegD = sampleCubic({ x: 46.0, z: -30.0 }, { x: 46.5, z: -20.0 }, { x: 38.0, z: -14.0 }, { x: xR, z: zR }, 11);

    const loopPts = [];
    [loopSegA, loopSegB, loopSegC, loopSegD].forEach(function (seg, sIdx) {
      for (let i = sIdx === 0 ? 0 : 1; i < seg.length; i++) loopPts.push(seg[i]);
    });

    // Losgesneden hoefijzermeer-boog (zonder de twee dichtgeslibde uiteinden bij de hals)
    const oxbowArcPts = loopPts.slice(7, loopPts.length - 7);
    const midWaterY = self.getRiverWaterY(cx, false);

    this.dynamicMeander = {
      cx: cx,
      xL: xL,
      xR: xR,
      zL: zL,
      zR: zR,
      loopPts: loopPts,
      oxbowArcPts: oxbowArcPts,
      waterY: midWaterY,
      halfWidth: 4.5
    };

    // Compatibiliteitsreferentie voor bestaande hulpmethoden
    this.oxbow = {
      pts: oxbowArcPts,
      waterY: midWaterY - 0.12,
      halfWidth: 4.2
    };

    // 5d. IJsselmeer (afgeschermde binnenzee in de noordelijke delta, alleen in natuurlijke modus)
    this.ijsselmeer = {
      cx: 196.0,
      cz: -60.0,
      rx: 16.5,
      rz: 18.0,
      waterY: SEA_Y + 0.04
    };

    // 6. Delta-armen (Benedenloop in Nederland: meanderend stuk x=92..122, daarna splitsingen naar Noordzee)
    const split1X = 122;
    const split1Z = self.getMainRiverZ(split1X, false);
    const lekPts = sampleCubic(
      { x: split1X, z: split1Z },
      { x: 152, z: -16 },
      { x: 184, z: -26 },
      { x: 218, z: -24 },
      28
    );
    const ijsselPts = sampleCubic(
      { x: 148, z: -17 },
      { x: 168, z: -36 },
      { x: 182, z: -50 },
      { x: 196, z: -61 },
      20
    );
    const zuidArmX = 148;
    const zuidArmPts = sampleCubic(
      { x: zuidArmX, z: self.getMainRiverZ(zuidArmX, false) },
      { x: 174, z: 24 },
      { x: 196, z: 34 },
      { x: 218, z: 38 },
      22
    );
    const zeelandPts = sampleCubic(
      { x: 160, z: self.getMainRiverZ(160, false) },
      { x: 182, z: 40 },
      { x: 200, z: 50 },
      { x: 218, z: 56 },
      20
    );
    const midDeltaPts = sampleCubic(
      { x: 172, z: self.getMainRiverZ(172, false) },
      { x: 188, z: 2 },
      { x: 202, z: -6 },
      { x: 216, z: -8 },
      16
    );
    const southDelta2Pts = sampleCubic(
      { x: 180, z: self.getMainRiverZ(180, false) },
      { x: 194, z: 16 },
      { x: 206, z: 21 },
      { x: 216, z: 23 },
      14
    );

    this.deltaBranches = [
      { id: 'lek', name: 'Nederrijn / Lek', pts: lekPts, startW: 3.3, endW: 4.8 },
      { id: 'ijssel', name: 'IJssel-arm', pts: ijsselPts, startW: 2.2, endW: 3.5 },
      { id: 'zuid', name: 'Zuidelijke delta-arm', pts: zuidArmPts, startW: 2.9, endW: 4.6 },
      { id: 'zeeland', name: 'Zeeland / Haringvliet-arm', pts: zeelandPts, startW: 2.3, endW: 3.8 },
      { id: 'mid-delta', name: 'Midden-delta geul', pts: midDeltaPts, startW: 2.2, endW: 3.2 },
      { id: 'zuid-2', name: 'Waal-mondingsgeul', pts: southDelta2Pts, startW: 2.0, endW: 3.0 }
    ];
  };

  /**
   * Geeft de kustlijn X op positie Z (voor natuurlijke delta-lobben en kustboog).
   */
  RhineTerrain.prototype.getCoastlineX = function (z) {
    const deltaProtrusion = 14.0 * Math.exp(-Math.pow((z - 4) / 50.0, 2));
    const wave = Math.sin(z * 0.06) * 2.3 + Math.cos(z * 0.105 + 0.8) * 1.4;
    return X_COAST + deltaProtrusion + wave;
  };

  /**
   * Berekent exacte terreinhoogte en landschapskenmerken op elk (x, z) punt.
   */
  RhineTerrain.prototype.sampleSurface = function (x, z, forceChannelized, meanderStageOverride) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;
    const mStage = meanderStageOverride !== undefined ? meanderStageOverride : 0;
    const mainZ = this.getMainRiverZ(x, useCh);
    const riverY = this.getRiverWaterY(x, useCh);
    const halfW = this.getMainRiverHalfWidth(x, useCh);
    const distMain = Math.abs(z - mainZ);

    // 1. Macro-hoogteprofiel van Alpen (-X) -> Heuvelland (0) -> Nederlands laagland (+X)
    const alpineT = 1.0 - N.smootherstep(-198, -94, x);       // 1 in de Alpen, 0 bij waterval/voorland
    const hillT = N.smoothstep(-110, -68, x) * (1.0 - N.smootherstep(68, 108, x)); // 1 in middenloop
    const lowlandT = N.smootherstep(74, 110, x);               // 1 in Nederland

    // Waterscheidingskam aan noord- (-Z) en zuidzijde (+Z)
    const ridgeL = this.getWatershedZ(x, -1);
    const ridgeR = this.getWatershedZ(x, +1);
    const normZ = z < 0 ? z / ridgeL : z / ridgeR;

    let basinSlope = 0;
    if (normZ <= 1.0) {
      const up = Math.pow(N.clamp(normZ, 0, 1), 1.55);
      basinSlope = up * (alpineT * 24.5 + hillT * 19.5 + lowlandT * 1.6);
    } else {
      const over = N.clamp((normZ - 1.0) / 0.42, 0, 1);
      const ridgeH = alpineT * 24.5 + hillT * 19.5 + lowlandT * 1.6;
      basinSlope = ridgeH * (1.0 - 0.52 * N.smoothstep(0, 1, over));
    }

    // Extra hoge Alpiene achterwand (Gotthardmassief)
    const backWall = (1.0 - N.smoothstep(-206, -172, x)) * 18.0;

    // 2. Procedurele gebergte- en heuveltextuur
    const alpineRidge = N.ridge2D(x * 0.025 + 3.2, z * 0.025 - 1.7, 4);
    const alpineDetail = N.ridge2D(x * 0.068 - 5.1, z * 0.068 + 2.4, 3);
    const hillRoll = N.fbm2D(x * 0.021 + 1.4, z * 0.021 + 6.2, 4);
    const micro = N.fbm2D(x * 0.085, z * 0.085, 2);

    const mountainNoise =
      (alpineRidge * 26.5 + alpineDetail * 6.5) * alpineT * (0.45 + 0.55 * N.smoothstep(6, 38, distMain));
    const hillNoise =
      (hillRoll * 6.0 + micro * 1.1) * hillT * N.smoothstep(5, 22, distMain);
    const lowlandNoise = (hillRoll * 0.35 + micro * 0.12) * lowlandT;

    let y = riverY + 1.8 * (1.0 - lowlandT) + 1.15 * lowlandT + basinSlope + backWall + mountainNoise + hillNoise + lowlandNoise;

    // Puinwaaier (Alluvial fan) aan de voet van de Alpen rond x = -132
    const fanDx = (x + 132) / 14.5;
    const fanDz = (z - this.getMainRiverZ(-132, false)) / 18.0;
    const fanWeight = Math.exp(-(fanDx * fanDx + fanDz * fanDz));
    y += fanWeight * 2.3 * N.smoothstep(halfW + 1.2, halfW + 7.2, distMain);

    // 3. Dal- en rivierbedding insnijden voor de hoofdrivier
    const valleyHalfW = N.lerp(14.5, 42.0, N.smoothstep(-142, 12, x));
    const valleyFactor = 1.0 - N.smoothstep(halfW * 0.85, valleyHalfW, distMain);

    const vShape = Math.pow(N.clamp((distMain - halfW) / Math.max(1, valleyHalfW - halfW), 0, 1), 1.0);
    const flatFloorY = riverY + (alpineT * vShape * 16.5) + (1.0 - alpineT) * (0.95 + 1.45 * N.smoothstep(halfW + 1.5, valleyHalfW, distMain));

    if (distMain < valleyHalfW && x < X_MOUTH) {
      y = N.lerp(y, Math.min(y, flatFloorY), valleyFactor * (0.86 + 0.14 * lowlandT));
    }

    // Vlakke riviervlakte rond de dynamische Ω-meander (x in [-2..54], z in [-64..18])
    if (x >= OX_BOX.xMin && x <= OX_BOX.xMax && z >= OX_BOX.zMin && z <= OX_BOX.zMax) {
      const dm = this.dynamicMeander;
      const fx = N.smoothstep(OX_BOX.xMin, OX_BOX.xMin + 8, x) * (1.0 - N.smoothstep(OX_BOX.xMax - 8, OX_BOX.xMax, x));
      const fz = N.smoothstep(OX_BOX.zMin, OX_BOX.zMin + 8, z) * (1.0 - N.smoothstep(OX_BOX.zMax - 8, OX_BOX.zMax, z));
      const plainBlend = fx * fz;
      if (plainBlend > 0.01) {
        const plainY = dm.waterY + 1.05 + micro * 0.18;
        y = N.lerp(y, Math.min(y, plainY), plainBlend * 0.90);
      }
    }

    // Oeverwallen & winterdijken in de benedenloop (x = 86..200)
    let isLevee = 0;
    let isPointBar = 0;
    let isCutBank = 0;

    if (x > 86 && x < 200) {
      const leveeEnv = N.smoothstep(86, 104, x) * (1.0 - N.smoothstep(188, 204, x));
      const dikeBump = Math.exp(-Math.pow((distMain - (halfW + 6.0)) / 2.2, 2)) * 1.15 * leveeEnv;
      const oeverwalBump = Math.exp(-Math.pow((distMain - (halfW + 2.1)) / 2.4, 2)) * 0.45 * leveeEnv;
      const komDip = N.smoothstep(halfW + 9.2, halfW + 18.0, distMain) * (1.0 - N.smoothstep(28, 50, distMain)) * 0.55 * leveeEnv;
      y += dikeBump + oeverwalBump - komDip;
      isLevee = dikeBump / 1.15;
    }

    // Stootoever vs Glij-oever langs vaste meanders in middenloop & natuurlijke benedenloop
    if (x > -84 && x < (useCh ? 86 : 182) && !(x > 10 && x < 42 && z < 14)) {
      const curv = this.getMainRiverCurvature(x, useCh);
      const bendStrength = N.clamp(Math.abs(curv) * 18.0, 0, 1);
      const sideSign = z >= mainZ ? 1 : -1;
      const isOuter = (curv * sideSign) < 0;
      if (bendStrength > 0.10 && distMain > halfW * 0.6 && distMain < halfW + 7.2) {
        if (isOuter) {
          isCutBank = bendStrength * (1.0 - N.smoothstep(halfW + 0.6, halfW + 5.5, distMain));
          y += isCutBank * 1.65;
        } else {
          isPointBar = bendStrength * (1.0 - N.smoothstep(halfW * 0.65, halfW + 6.2, distMain));
          y = N.lerp(y, riverY + 0.25, isPointBar * 0.82);
        }
      }
    }

    // Hoofdgeul zelf uitgraven onder waterniveau
    // (In meanderStage 0 wordt de hals x in [13..39] NIET uitgegraven, want het water gaat door de Ω-lus!)
    let inChannel = 0;
    if (x >= X_SOURCE - 3 && x <= X_MOUTH + 4) {
      const sourceFade = N.smoothstep(X_SOURCE - 4, X_SOURCE + 4, x);
      const bankW = halfW + 1.8;
      if (distMain < bankW) {
        let neckMask = 1.0;
        if (mStage === 0) {
          // Zachte onderbreking over de hals van de Ω-meander (tussen x=11 en x=41)
          neckMask = 1.0 - N.smoothstep(10.5, 14.5, x) * (1.0 - N.smoothstep(37.5, 41.5, x));
        }
        const chT = (1.0 - N.smoothstep(halfW * 0.55, bankW, distMain)) * neckMask;
        const bedDepth = N.lerp(1.45, 2.4, N.smoothstep(-168, 165, x));
        const bedY = riverY - bedDepth;
        y = N.lerp(y, bedY, chT * sourceFade);
        inChannel = Math.max(inChannel, chT * sourceFade);
      }
    }

    // 3b. Waterval bij Schaffhausen: steile rotswand + diep kolkgat aan de voet
    if (this.waterfall && x > -104 && x < -82 && Math.abs(z - this.waterfall.z) < 16) {
      const wf = this.waterfall;
      const dz = Math.abs(z - wf.z);
      // Kalkstenen rotsdrempel direct stroomopwaarts van de valrand
      if (x >= -100 && x <= -94.6 && dz < 11.5) {
        const ledgeMask = (1.0 - N.smoothstep(5.2, 11.2, dz)) * N.smoothstep(-100, -97.2, x) * (1.0 - N.smoothstep(-95.6, -94.2, x));
        if (dz > halfW * 0.72) {
          y = N.lerp(y, wf.topY + 1.15, ledgeMask * 0.85);
        }
      }
      // Rond kolkgat (plunge pool) aan de voet van de waterval
      const pd = Math.hypot(x - wf.poolX, z - wf.z);
      if (pd < 7.6) {
        const poolT = 1.0 - N.smoothstep(2.6, 7.4, pd);
        y = N.lerp(y, wf.botY - 3.1, poolT);
        inChannel = Math.max(inChannel, poolT);
      }
    }

    // 4. Zijrivieren (Achterrijn, Aare, Main, Moezel) uitgraven in het terrein
    for (let i = 0; i < this.tributaries.length; i++) {
      const trib = this.tributaries[i];
      const res = N.distToPolyline2D(x, z, trib.pts);
      if (res.dist < trib.valleyW) {
        const tribWaterY = N.lerp(trib.startY, trib.endY, Math.pow(res.u, 0.85));
        const tribW = N.lerp(trib.startW, trib.endW, res.u);
        const startFade = N.smoothstep(0.0, 0.08, res.u);

        const vT = (1.0 - N.smoothstep(tribW, trib.valleyW, res.dist)) * startFade;
        const valleyFloor = tribWaterY + 1.2 + (res.dist / trib.valleyW) * 5.0;
        y = N.lerp(y, Math.min(y, valleyFloor), vT * 0.72);

        if (res.dist < tribW + 1.5) {
          const cT = (1.0 - N.smoothstep(tribW * 0.5, tribW + 1.5, res.dist)) * startFade;
          y = N.lerp(y, tribWaterY - 1.35, cT);
          inChannel = Math.max(inChannel, cT);
        }
      }
    }

    // 5. Dynamische 3D Ω-meander -> Hoefijzermeer (middenloop, x in [-2..54])
    let inOxbow = 0;
    if (this.dynamicMeander && x >= OX_BOX.xMin && x <= OX_BOX.xMax && z >= OX_BOX.zMin && z <= OX_BOX.zMax) {
      const dm = this.dynamicMeander;
      const hw = dm.halfWidth;
      const activePts = mStage >= 2 ? dm.oxbowArcPts : dm.loopPts;
      const mRes = N.distToPolyline2D(x, z, activePts);

      if (mStage === 0) {
        // Fase 1 (Meander): diepe Ω-lus met zandige binnenbocht (glij-oever) & steile buitenbocht (stootoever)
        if (mRes.dist < hw + 2.4) {
          const cT = 1.0 - N.smoothstep(hw * 0.54, hw + 2.2, mRes.dist);
          y = N.lerp(y, dm.waterY - 1.85, cT);
          inChannel = Math.max(inChannel, cT);
        }
        // Binnenbocht-zandbank als smalle sikkel langs de waterkant (glij-oever);
        // het midden van het eiland blijft groen grasland i.p.v. een witte schijf.
        const dIn = Math.hypot((x - dm.cx) / 14.5, (z + 25.0) / 14.0);
        if (dIn < 1.08 && inChannel < 0.35) {
          const edgeBand =
            N.smoothstep(hw * 0.55, hw + 1.2, mRes.dist) *
            (1.0 - N.smoothstep(hw + 2.2, hw + 5.6, mRes.dist));
          const innerMask = 1.0 - N.smoothstep(0.75, 1.08, dIn);
          const barT = edgeBand * innerMask;
          isPointBar = Math.max(isPointBar, barT * 0.90);
          y = N.lerp(y, dm.waterY + 0.28, barT * 0.62);
        }
        // Steile buitenbocht-rand (stootoever) aan de noord-/buitenzijde van de lus
        const dOut = Math.hypot((x - dm.cx) / 21.0, (z + 30.0) / 20.5);
        if (dOut > 0.95 && dOut < 1.38 && mRes.dist > hw * 0.65 && mRes.dist < hw + 5.8) {
          const cutT = 1.0 - N.smoothstep(hw + 0.8, hw + 5.4, mRes.dist);
          isCutBank = Math.max(isCutBank, cutT * 0.88);
          y += cutT * 1.15;
        }
      } else if (mStage === 1) {
        // Fase 2 (Doorbraak): zowel rechte doorbraakgeul als Ω-lus gevuld; ondiepe zanddrempels in beide mondingen
        if (mRes.dist < hw + 2.2) {
          const cT = 1.0 - N.smoothstep(hw * 0.52, hw + 2.0, mRes.dist);
          const sillL = Math.exp(-Math.pow((x - 11.5) / 3.8, 2) - Math.pow((z - (dm.zL - 6.0)) / 3.8, 2));
          const sillR = Math.exp(-Math.pow((x - 40.5) / 3.8, 2) - Math.pow((z - (dm.zR - 6.0)) / 3.8, 2));
          const sill = Math.max(sillL, sillR);
          const targetBed = N.lerp(dm.waterY - 1.55, dm.waterY - 0.15, sill * 0.85);
          y = N.lerp(y, targetBed, cT);
          inOxbow = Math.max(inOxbow, cT * 0.6);
          isPointBar = Math.max(isPointBar, sill * 0.85);
        }
      } else {
        // Fase 3 (Hoefijzermeer): losgesneden hoefijzermeer + dichtgeslibde zandproppen tussen rivier en meer
        if (mRes.dist < dm.halfWidth * 0.92 + 2.6) {
          const oT = 1.0 - N.smoothstep(dm.halfWidth * 0.48, dm.halfWidth * 0.92 + 2.2, mRes.dist);
          y = N.lerp(y, this.oxbow.waterY - 1.35, oT);
          inOxbow = oT;
        }
        const plugL = Math.exp(-Math.pow((x - 11.5) / 4.8, 2) - Math.pow((z - (dm.zL - 7.8)) / 5.2, 2));
        const plugR = Math.exp(-Math.pow((x - 40.5) / 4.8, 2) - Math.pow((z - (dm.zR - 7.8)) / 5.2, 2));
        const plug = Math.max(plugL, plugR);
        if (plug > 0.08 && inChannel < 0.25 && inOxbow < 0.25) {
          y = N.lerp(y, dm.waterY + 1.12, plug * 0.95);
          isPointBar = Math.max(isPointBar, plug * 0.62);
        }
      }
    }

    // 5b. Bodenmeer (Bodensee) uitgraven + vlakke groene oeverstrook rondom
    let inLake = 0;
    if (this.bodensee && x > -136 && x < -96 && Math.abs(z - this.bodensee.cz) < 17) {
      const lx = (x - this.bodensee.cx) / this.bodensee.rx;
      const lz = (z - this.bodensee.cz + Math.sin(lx * 2.2) * 1.4) / this.bodensee.rz;
      const r = Math.hypot(lx, lz);
      if (r < 1.38) {
        if (r < 1.0) {
          const depthT = 1.0 - N.smoothstep(0.58, 1.0, r);
          const bedY = this.bodensee.waterY - 2.7 * (0.42 + 0.58 * depthT);
          y = N.lerp(y, bedY, 1.0 - N.smoothstep(0.84, 1.0, r));
          inLake = Math.max(inLake, 1.0 - N.smoothstep(0.86, 1.0, r));
        } else {
          const shoreT = 1.0 - N.smoothstep(1.0, 1.38, r);
          y = N.lerp(y, Math.min(y, this.bodensee.waterY + 1.05), shoreT * 0.72);
        }
      }
    }

    // 6. Delta-armen & IJsselmeer in de benedenloop OF gekanaliseerde polders + hoge dijken + bodemdaling
    let isArtificialDike = 0;
    let isSubsidedPolder = 0;
    let isDitch = 0;

    if (!useCh) {
      for (let i = 0; i < this.deltaBranches.length; i++) {
        const br = this.deltaBranches[i];
        if (x < 114) continue;
        const res = N.distToPolyline2D(x, z, br.pts);
        const bw = N.lerp(br.startW, br.endW, res.u);
        if (res.dist < bw + 3.2) {
          const brWaterY = this.getRiverWaterY(res.cx, false);
          const bT = 1.0 - N.smoothstep(bw * 0.52, bw + 2.4, res.dist);
          y = N.lerp(y, brWaterY - 1.9, bT);
          inChannel = Math.max(inChannel, bT);
        }
      }

      // IJsselmeer-kom (natuurlijke binnenzee in het noorden van de delta)
      if (this.ijsselmeer && x > 174 && x < 216 && z < -40 && z > -84) {
        const lx = (x - this.ijsselmeer.cx) / this.ijsselmeer.rx;
        const lz = (z - this.ijsselmeer.cz) / this.ijsselmeer.rz;
        const r = Math.hypot(lx, lz);
        if (r < 1.15) {
          const lakeT = 1.0 - N.smoothstep(0.76, 1.08, r);
          y = N.lerp(y, SEA_Y - 2.2, lakeT);
          inLake = Math.max(inLake, lakeT);
        }
      }
    } else if (x > 88) {
      const chZone = N.smootherstep(88, 106, x);
      const coastLocal = this.getCoastlineX(z);
      const inlandMask = 1.0 - N.smoothstep(coastLocal - 6.5, coastLocal - 1.5, x);

      const tightDike = Math.exp(-Math.pow((distMain - (halfW + 2.2)) / 1.65, 2)) * chZone * inlandMask;
      const seaDike = Math.exp(-Math.pow((x - (coastLocal - 4.0)) / 1.9, 2)) * N.smoothstep(halfW + 2.0, halfW + 5.5, distMain) * chZone;

      const behindDike = N.smoothstep(halfW + 3.8, halfW + 7.2, distMain) * chZone * inlandMask * (1.0 - seaDike);
      if (behindDike > 0.01) {
        const polderFloor = 0.32 + Math.sin(x * 0.08) * 0.04;
        y = N.lerp(y, polderFloor, behindDike * 0.92);
        isSubsidedPolder = behindDike;

        const gx = Math.abs(((x - 86) % 14 + 14) % 14 - 7);
        const gz = Math.abs(((z + 64) % 16 + 16) % 16 - 8);
        if ((gx < 0.55 || gz < 0.55) && behindDike > 0.5) {
          y -= 0.18 * behindDike;
          isDitch = behindDike;
        }
      }

      const totalDike = Math.max(tightDike, seaDike);
      if (totalDike > 0.02) {
        const dikeCrest = Math.max(riverY + 1.35, 2.75);
        y = N.lerp(y, dikeCrest, totalDike);
        isArtificialDike = totalDike;
      }

      if (distMain < halfW + 1.1) {
        const cT = (1.0 - N.smoothstep(halfW * 0.65, halfW + 1.1, distMain)) * chZone;
        y = N.lerp(y, riverY - 2.6, cT);
        inChannel = Math.max(inChannel, cT);
      }
    }

    // 7. Overgang naar de Noordzee (kustlijn & ondiepe zeebodem met zandbanken)
    const coastX = this.getCoastlineX(z);
    const seaDist = x - coastX;
    let isCoastSand = 0;
    if (seaDist > -8.0) {
      const coastBlend = N.smoothstep(-6.0, 4.5, seaDist);
      const seaFloorY = -0.35 - Math.max(0, seaDist) * 0.24 - Math.max(0, seaDist) * Math.max(0, seaDist) * 0.0018;
      const deltaBar = (useCh ? 0.3 : 1.15) * Math.exp(-Math.pow((seaDist - 7.0) / 8.5, 2)) * Math.exp(-Math.pow(z / 42, 2));
      const targetSeaY = Math.max(-8.2, seaFloorY + deltaBar);
      y = N.lerp(y, targetSeaY, coastBlend);

      if (seaDist > -5.5 && seaDist < 5.0 && y > -0.6 && y < 2.4 && !isArtificialDike) {
        isCoastSand = 1.0 - Math.abs(seaDist) / 5.5;
      }
    }

    // Smalle duin-/afsluitdijkstrook tussen IJsselmeer en Noordzee (alleen natuurlijke modus)
    if (!useCh && x > 206 && x < 219 && z < -44 && z > -80) {
      const barrierEnv = Math.exp(-Math.pow((x - 211.5) / 2.8, 2)) * (1.0 - N.smoothstep(11, 17.5, Math.abs(z + 62.0)));
      if (barrierEnv > 0.05) {
        y = N.lerp(y, 1.4, barrierEnv * 0.88);
        isCoastSand = Math.max(isCoastSand, barrierEnv * 0.65);
        inLake = Math.max(0, inLake * (1.0 - barrierEnv));
      }
    }

    return {
      y: y,
      riverY: riverY,
      distMain: distMain,
      alpineT: alpineT,
      hillT: hillT,
      lowlandT: lowlandT,
      inChannel: inChannel,
      inOxbow: inOxbow,
      inLake: inLake,
      isPointBar: isPointBar,
      isCutBank: isCutBank,
      isLevee: isLevee,
      isArtificialDike: isArtificialDike,
      isSubsidedPolder: isSubsidedPolder,
      isDitch: isDitch,
      isCoastSand: isCoastSand,
      fanWeight: fanWeight,
      normZ: normZ,
      coastX: coastX
    };
  };

  /**
   * Snelle terreinhoogte-opvraging voor hotspots, vegetatie, deeltjes en camera.
   */
  RhineTerrain.prototype.getElevationAt = function (x, z, forceChannelized) {
    return this.sampleSurface(x, z, forceChannelized, Math.round(this.meanderBlend)).y;
  };

  // =========================================================================
  // 2. Bouw van de 3D-terreinmesh & vertex-kleuring (natuurlijk + gekanaliseerd + meander morph)
  // =========================================================================

  RhineTerrain.prototype._buildTerrainMesh = function () {
    const geom = new THREE.PlaneGeometry(X_MAX - X_MIN, Z_MAX - Z_MIN, NX, NZ);
    geom.rotateX(-Math.PI / 2);
    geom.translate(CENTER_X, 0, CENTER_Z);

    const pos = geom.attributes.position;
    const count = pos.count;
    const colors = new Float32Array(count * 3);
    const natMeta = new Array(count);
    const chMeta = new Array(count);
    const natY = new Float32Array(count);
    const chY = new Float32Array(count);

    // Snelle morph-snapshots voor de dynamische 3D Ω-meander (alleen binnen OX_BOX)
    const oxIndices = [];
    const oxY0 = [];
    const oxY1 = [];
    const oxY2 = [];
    const oxMeta0 = [];
    const oxMeta1 = [];
    const oxMeta2 = [];

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const sNat = this.sampleSurface(x, z, false, 0);
      natMeta[i] = sNat;
      natY[i] = sNat.y;

      if (x >= 82) {
        const sCh = this.sampleSurface(x, z, true, 0);
        chMeta[i] = sCh;
        chY[i] = sCh.y;
      } else {
        chMeta[i] = sNat;
        chY[i] = sNat.y;
      }

      if (x >= OX_BOX.xMin && x <= OX_BOX.xMax && z >= OX_BOX.zMin && z <= OX_BOX.zMax) {
        const s1 = this.sampleSurface(x, z, false, 1);
        const s2 = this.sampleSurface(x, z, false, 2);
        oxIndices.push(i);
        oxY0.push(sNat.y);
        oxY1.push(s1.y);
        oxY2.push(s2.y);
        oxMeta0.push(sNat);
        oxMeta1.push(s1);
        oxMeta2.push(s2);
      }

      pos.setY(i, sNat.y);
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    this._naturalMeta = natMeta;
    this._channelMeta = chMeta;
    this._naturalY = natY;
    this._channelY = chY;
    this._oxIndices = oxIndices;
    this._oxY0 = oxY0;
    this._oxY1 = oxY1;
    this._oxY2 = oxY2;
    this._oxMeta0 = oxMeta0;
    this._oxMeta1 = oxMeta1;
    this._oxMeta2 = oxMeta2;
    this._terrainGeom = geom;

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: this.textures.terrainDetail || null,
      roughness: 0.91,
      metalness: 0.02,
      bumpMap: this.textures.terrainBump,
      bumpScale: 0.42,
      flatShading: false
    });

    this.mesh = new THREE.Mesh(geom, mat);
    this.mesh.receiveShadow = true;
    this.mesh.castShadow = true;
    this.group.add(this.mesh);
  };

  /**
   * Kleurt het terrein op basis van hoogte, hellingshoek, rivierzone, kanalisatie, meanderfase én sneeuwgrens!
   */
  RhineTerrain.prototype.updateSeason = function (monthFloat, forceRecolor) {
    this._currentMonthFloat = monthFloat;
    const months = global.RHINE_DATA.MONTHS;
    const m = ((monthFloat % 12) + 12) % 12;
    const i0 = Math.floor(m);
    const i1 = (i0 + 1) % 12;
    const frac = m - i0;
    const snowLine = N.lerp(months[i0].snowLine, months[i1].snowLine, frac);

    if (!forceRecolor && Math.abs(snowLine - this.currentSnowLine) < 0.08 && this._coloredOnce) {
      return;
    }
    this.currentSnowLine = snowLine;
    this._coloredOnce = true;
    this._recolorTerrain(snowLine);
  };

  // Gedeeld palet zodat volledige herkleuring en snelle meander-herkleuring identiek ogen
  const PALETTE = {
    snow: new THREE.Color(0xf6f9fc),
    alpineRock: new THREE.Color(0x67584a),
    alpineDark: new THREE.Color(0x433b34),
    alpineGrass: new THREE.Color(0x456b38),
    hillForest: new THREE.Color(0x2c5531),
    hillMeadow: new THREE.Color(0x4f7a3d),
    lowlandGrass: new THREE.Color(0x49743d),
    komgrond: new THREE.Color(0x315633),
    sand: new THREE.Color(0xd6b676),
    gravel: new THREE.Color(0x888377),
    riverBed: new THREE.Color(0x465859),
    lakeBed: new THREE.Color(0x2c535e),
    seaBed: new THREE.Color(0x18435b),
    polderDry: new THREE.Color(0x868f50),
    polderCrop: new THREE.Color(0x65793e),
    polderSoil: new THREE.Color(0x816f50),
    dikeGrass: new THREE.Color(0x526e3f),
    ditch: new THREE.Color(0x295367),
    concrete: new THREE.Color(0x8a8e8f),
    tmp: new THREE.Color()
  };

  RhineTerrain.prototype._shadeVertexColor = function (x, y, z, ny, s, sCh, snowLine, chBlend, out) {
    const P = PALETTE;
    const nVar = N.noise2D(x * 0.055, z * 0.055) * 0.5 + 0.5;

    if (s.alpineT > 0.05) {
      out.copy(P.alpineGrass).lerp(P.hillForest, 1.0 - s.alpineT);
      const rockFactor = N.clamp(
        N.smoothstep(22, 36, y) * 0.85 + N.smoothstep(0.84, 0.58, ny) * 0.95,
        0,
        1
      );
      out.lerp(nVar > 0.5 ? P.alpineRock : P.alpineDark, rockFactor * s.alpineT);

      const localSnowLine = snowLine + (nVar - 0.5) * 6.0 + (1.0 - ny) * 9.5;
      const snowFactor = N.smoothstep(localSnowLine - 2.5, localSnowLine + 5.5, y) * N.smoothstep(0.45, 0.72, ny);
      if (snowFactor > 0.01) {
        out.lerp(P.snow, snowFactor * N.smoothstep(-96, -138, x));
      }
    } else {
      const meadowBlend = N.smoothstep(0.35, 0.75, nVar);
      out.copy(P.hillForest).lerp(P.hillMeadow, meadowBlend);
      if (s.lowlandT > 0.01) {
        const lowCol = P.lowlandGrass.clone().lerp(P.komgrond, N.smoothstep(0.25, 0.75, Math.sin(x * 0.14) * Math.cos(z * 0.12) * 0.5 + 0.5) * 0.45);
        out.lerp(lowCol, s.lowlandT);
      }
    }

    if (ny < 0.74 && x < 72) {
      out.lerp(P.alpineRock, N.smoothstep(0.74, 0.52, ny) * 0.65);
    }

    if (s.fanWeight > 0.25 && s.distMain < 14) {
      out.lerp(P.gravel, N.smoothstep(0.25, 0.75, s.fanWeight) * 0.68);
    }

    if (s.isPointBar > 0.08) {
      out.lerp(P.sand, N.clamp(s.isPointBar * 1.15, 0, 0.94));
    }

    if (s.isCutBank > 0.15) {
      out.lerp(P.gravel, N.clamp(s.isCutBank * 0.72, 0, 0.68));
    }

    if (s.isLevee > 0.18 && chBlend < 0.5) {
      out.lerp(P.hillMeadow, s.isLevee * 0.5);
    }

    if (chBlend > 0.01 && x >= 88) {
      if (sCh.isSubsidedPolder > 0.05) {
        const cellX = Math.floor((x - 86) / 14);
        const cellZ = Math.floor((z + 64) / 16);
        const parcelHash = N.hash2(cellX + 3, cellZ + 7);
        const parcelCol = parcelHash < 0.38 ? P.polderDry : (parcelHash < 0.74 ? P.polderCrop : P.polderSoil);
        out.lerp(parcelCol, sCh.isSubsidedPolder * chBlend * 0.88);
        if (sCh.isDitch > 0.1) {
          out.lerp(P.ditch, sCh.isDitch * chBlend * 0.85);
        }
      }
      if (sCh.isArtificialDike > 0.05) {
        const isRiverSide = sCh.distMain < 7.0;
        out.lerp(isRiverSide ? P.concrete : P.dikeGrass, sCh.isArtificialDike * chBlend * 0.92);
      }
    }

    if (s.isCoastSand > 0.05) {
      out.lerp(P.sand, N.clamp(s.isCoastSand * 0.95, 0, 0.92));
    }

    const channelMix = Math.max(s.inChannel, s.inOxbow);
    if (channelMix > 0.05) {
      const bedCol = x < -92 ? P.gravel : (chBlend > 0.5 && x > 88 ? P.concrete : (x > 162 ? P.sand : P.riverBed));
      out.lerp(bedCol, N.clamp(channelMix * 0.85, 0, 0.9));
    }

    if (s.inLake > 0.05) {
      out.lerp(P.lakeBed, N.clamp(s.inLake * 0.92, 0, 0.94));
    }

    if (y < SEA_Y - 0.15 && x > s.coastX - 4) {
      const seaT = N.smoothstep(SEA_Y - 0.15, -5.5, y);
      out.lerp(P.seaBed, seaT * 0.92);
    }
  };

  RhineTerrain.prototype._recolorOxbowSubset = function () {
    const pos = this._terrainGeom.attributes.position;
    const norm = this._terrainGeom.attributes.normal;
    const col = this._terrainGeom.attributes.color;
    const ids = this._oxIndices;
    const metaArr = this.meanderBlend < 0.55 ? this._oxMeta0 : (this.meanderBlend < 1.45 ? this._oxMeta1 : this._oxMeta2);
    const tmp = PALETTE.tmp;

    for (let k = 0; k < ids.length; k++) {
      const i = ids[k];
      const s = metaArr[k];
      this._shadeVertexColor(pos.getX(i), pos.getY(i), pos.getZ(i), norm.getY(i), s, s, this.currentSnowLine, 0, tmp);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    col.needsUpdate = true;
  };

  RhineTerrain.prototype._recolorTerrain = function (snowLine) {
    const pos = this._terrainGeom.attributes.position;
    const norm = this._terrainGeom.attributes.normal;
    const col = this._terrainGeom.attributes.color;
    const natMeta = this._naturalMeta;
    const chMeta = this._channelMeta;
    const chBlend = this.channelBlend;
    const count = pos.count;
    const tmp = PALETTE.tmp;

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = norm.getY(i);
      const s = chBlend > 0.5 && x >= 82 ? chMeta[i] : natMeta[i];
      this._shadeVertexColor(x, y, z, ny, s, chMeta[i], snowLine, chBlend, tmp);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }

    if (this._oxIndices && this._oxIndices.length) {
      this._recolorOxbowSubset();
    } else {
      col.needsUpdate = true;
    }
  };

  // =========================================================================
  // 3. Geologische dwarsdoorsnede-wanden & museale sokkel
  // =========================================================================

  RhineTerrain.prototype._buildGeologicalSkirt = function () {
    const skirtGroup = new THREE.Group();
    const layers = 14;

    const strataMat = new THREE.MeshStandardMaterial({
      map: this.textures.strata ? this.textures.strata.map : null,
      bumpMap: this.textures.strata ? this.textures.strata.bump : null,
      bumpScale: 0.62,
      roughness: 0.91,
      metalness: 0.02,
      side: THREE.DoubleSide
    });

    function createSideWall(samplePoints, uRange, flipWinding, normalDir) {
      const segs = samplePoints.length - 1;
      const positions = [];
      const uvs = [];
      const indices = [];

      for (let i = 0; i <= segs; i++) {
        const pt = samplePoints[i];
        const topY = pt.y;
        const uFrac = i / segs;
        const u = N.lerp(uRange[0], uRange[1], uFrac);

        for (let j = 0; j <= layers; j++) {
          const frac = j / layers;
          const vy = N.lerp(topY, BASE_Y, frac);
          const edgeMask = Math.sin(frac * Math.PI);
          const ledge =
            (Math.sin(frac * Math.PI * 5.0 + u * 8.0) * 0.22 +
             N.noise2D(u * 16.0, frac * 10.0) * 0.14) *
            edgeMask;

          positions.push(
            pt.x + normalDir.x * ledge,
            vy,
            pt.z + normalDir.z * ledge
          );
          uvs.push(u, 1.0 - frac);
        }
      }

      const stride = layers + 1;
      for (let i = 0; i < segs; i++) {
        for (let j = 0; j < layers; j++) {
          const a = i * stride + j;
          const b = (i + 1) * stride + j;
          const c = (i + 1) * stride + (j + 1);
          const d = i * stride + (j + 1);
          if (flipWinding) {
            indices.push(a, c, b, a, d, c);
          } else {
            indices.push(a, b, c, a, c, d);
          }
        }
      }

      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      geom.setIndex(indices);
      geom.computeVertexNormals();

      const mesh = new THREE.Mesh(geom, strataMat);
      mesh.receiveShadow = true;
      mesh.castShadow = true;
      skirtGroup.add(mesh);
    }

    const frontPts = [];
    const backPts = [];
    for (let ix = 0; ix <= NX; ix++) {
      const x = N.lerp(X_MIN, X_MAX, ix / NX);
      frontPts.push({ x: x, z: Z_MAX, y: this.getElevationAt(x, Z_MAX, false) });
      backPts.push({ x: x, z: Z_MIN, y: this.getElevationAt(x, Z_MIN, false) });
    }

    const leftPts = [];
    const rightPts = [];
    for (let iz = 0; iz <= NZ; iz++) {
      const z = N.lerp(Z_MIN, Z_MAX, iz / NZ);
      leftPts.push({ x: X_MIN, z: z, y: this.getElevationAt(X_MIN, z, false) });
      rightPts.push({ x: X_MAX, z: z, y: this.getElevationAt(X_MAX, z, false) });
    }

    createSideWall(frontPts, [0.0, 1.0], false, { x: 0, z: 1 });
    createSideWall(backPts, [0.0, 1.0], true, { x: 0, z: -1 });
    createSideWall(leftPts, [0.02, 0.24], false, { x: -1, z: 0 });
    createSideWall(rightPts, [0.80, 0.99], true, { x: 1, z: 0 });

    const blockW = X_MAX - X_MIN;
    const blockD = Z_MAX - Z_MIN;

    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x1e252b,
      roughness: 0.94,
      metalness: 0.02
    });
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(blockW + 0.8, 3.2, blockD + 0.8),
      plinthMat
    );
    plinth.position.set(CENTER_X, BASE_Y - 1.6, CENTER_Z);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    skirtGroup.add(plinth);

    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x5d5649,
      roughness: 0.78,
      metalness: 0.08
    });
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(blockW + 0.2, 0.28, blockD + 0.2),
      trimMat
    );
    trim.position.set(CENTER_X, BASE_Y + 0.04, CENTER_Z);
    skirtGroup.add(trim);

    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    const grad = sCtx.createRadialGradient(128, 128, 40, 128, 128, 126);
    grad.addColorStop(0, 'rgba(18, 38, 52, 0.22)');
    grad.addColorStop(0.7, 'rgba(18, 38, 52, 0.10)');
    grad.addColorStop(1, 'rgba(18, 38, 52, 0.0)');
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(blockW + 52, blockD + 52),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(CENTER_X, BASE_Y - 3.45, CENTER_Z);
    skirtGroup.add(shadowPlane);

    this.group.add(skirtGroup);
  };

  // Referentiepunten voor consistente km- & hoogtewaarden (sluit exact aan op Verval & Verhang-oefening)
  const PROFILE_STATIONS = [
    { km: 0,    elev: 2345 },
    { km: 100,  elev: 595  },
    { km: 380,  elev: 245  },
    { km: 780,  elev: 45   },
    { km: 900,  elev: 12   },
    { km: 1200, elev: 0    },
    { km: 1233, elev: 0    }
  ];

  function interpStationElev(km) {
    if (km <= PROFILE_STATIONS[0].km) return PROFILE_STATIONS[0].elev;
    for (let i = 0; i < PROFILE_STATIONS.length - 1; i++) {
      const a = PROFILE_STATIONS[i];
      const b = PROFILE_STATIONS[i + 1];
      if (km <= b.km) {
        const frac = (km - a.km) / (b.km - a.km);
        return Math.round(N.lerp(a.elev, b.elev, frac));
      }
    }
    return 0;
  }

  /**
   * Geeft realistische meetwaarden langs de Rijn op basis van genormaliseerde positie u (0 = Alpen .. 1 = Noordzee).
   */
  RhineTerrain.prototype.getMetricsAtProgress = function (u, monthFloat) {
    const t = N.clamp(u, 0, 1);
    const x = N.lerp(X_SOURCE, X_MOUTH, t);

    let km;
    if (x <= X_BOVEN_END) {
      km = Math.round(N.lerp(0, 380, (x - X_SOURCE) / (X_BOVEN_END - X_SOURCE)));
    } else if (x <= X_MIDDEN_END) {
      km = Math.round(N.lerp(380, 900, (x - X_BOVEN_END) / (X_MIDDEN_END - X_BOVEN_END)));
    } else {
      km = Math.round(N.lerp(900, 1233, (x - X_MIDDEN_END) / (X_MOUTH - X_MIDDEN_END)));
    }

    const elevM = interpStationElev(km);

    let slopeMPerKm;
    let zoneName;
    let speedMs;
    let processLabel;
    let sedimentLabel;

    if (x < X_BOVEN_END) {
      zoneName = 'Bovenloop (Alpen)';
      const zt = N.clamp((x - X_SOURCE) / (X_BOVEN_END - X_SOURCE), 0, 1);
      slopeMPerKm = N.lerp(17.5, 1.3, Math.pow(zt, 0.65));
      speedMs = N.lerp(3.4, 2.0, zt);
      processLabel = 'Diepte-erosie';
      sedimentLabel = 'Keien & grof grind';
    } else if (x < X_MIDDEN_END) {
      zoneName = 'Middenloop (Duitsland)';
      const zt = N.clamp((x - X_BOVEN_END) / (X_MIDDEN_END - X_BOVEN_END), 0, 1);
      slopeMPerKm = N.lerp(0.65, 0.25, zt);
      speedMs = N.lerp(1.9, 1.25, zt);
      processLabel = 'Erosie & sedimentatie';
      sedimentLabel = 'Grind & rivierzand';
    } else {
      const zt = N.clamp((x - X_MIDDEN_END) / (X_MOUTH - X_MIDDEN_END), 0, 1);
      if (this.channelized) {
        zoneName = 'Benedenloop (Gekanaliseerd)';
        slopeMPerKm = N.lerp(0.14, 0.08, zt);
        speedMs = N.lerp(1.95, 1.35, zt);
        processLabel = 'Snelle afvoer & erosie';
        sedimentLabel = 'Slib spoelt direct in zee';
      } else {
        zoneName = 'Benedenloop (Nederland)';
        slopeMPerKm = N.lerp(0.06, 0.02, zt);
        speedMs = N.lerp(1.1, 0.45, zt);
        processLabel = 'Sedimentatie (delta)';
        sedimentLabel = 'Fijn zand, klei & slib';
      }
    }

    const months = global.RHINE_DATA.MONTHS;
    const mf = ((monthFloat % 12) + 12) % 12;
    const i0 = Math.floor(mf);
    const i1 = (i0 + 1) % 12;
    const baseDischarge = N.lerp(months[i0].discharge, months[i1].discharge, mf - i0);
    const discharge = Math.round(baseDischarge * N.lerp(0.08, 1.0, Math.pow(km / 1233, 0.75)));

    return {
      x: x,
      z: this.getMainRiverZ(x),
      y: this.getRiverWaterY(x),
      km: km,
      elevM: elevM,
      slopeStr: slopeMPerKm >= 1.0 ? slopeMPerKm.toFixed(1).replace('.', ',') + ' m/km' : Math.round(slopeMPerKm * 100) + ' cm/km',
      speedStr: speedMs.toFixed(1).replace('.', ',') + ' m/s',
      zoneName: zoneName,
      processLabel: processLabel,
      sedimentLabel: sedimentLabel,
      discharge: discharge
    };
  };

  global.RhineTerrain = RhineTerrain;
})(window);
