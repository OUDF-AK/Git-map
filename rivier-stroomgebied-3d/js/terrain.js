/* ==========================================================================
   js/terrain.js — 3D-reliëfmaquette van het stroomgebied van de Rijn:
   Zwitserse Alpen (Bovenloop, V-dal, puinwaaier) -> Duits heuvelland
   (Middenloop, zijrivieren, meanders, hoefijzermeer) -> Nederlands laagland
   (Benedenloop, splitsingen, oeverwallen, dijken, Rijn-Maasdelta -> Noordzee).
   Inclusief geologische dwarsdoorsnede-randen en dynamische seizoenssneeuwgrens.
   ========================================================================== */

(function (global) {
  'use strict';

  const N = global.RiverNoise;

  // Wereldafmetingen van de geologische maquette (uitgebreide midden- & benedenloop)
  const X_MIN = -165;
  const X_MAX = 195;
  const Z_MIN = -108;
  const Z_MAX = 108;
  const BASE_Y = -16;
  const SEA_Y = 0.0;

  // Zonegrenzen langs X (Alpen links -> Noordzee rechts)
  const X_SOURCE = -152;
  const X_BOVEN_END = -82;   // Einde bovenloop / overgang Alpen -> Voorland
  const X_MIDDEN_END = 56;   // Einde middenloop / overgang Duitsland -> Nederland (Lobith)
  const X_COAST = 154;       // Gemiddelde kustlijn Noordzee
  const X_MOUTH = 162;       // Monding in de Noordzee

  // Hoge resolutie voor scherp V-dal, 4 ruime meanders, hoefijzermeer en delta-eilanden
  const NX = 280;
  const NZ = 168;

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
      X_BOVEN_END: X_BOVEN_END,
      X_MIDDEN_END: X_MIDDEN_END,
      X_COAST: X_COAST,
      X_MOUTH: X_MOUTH
    };

    this.channelized = false;
    this.channelBlend = 0.0;
    this._currentMonthFloat = 5.0;

    // Vooraf berekende riviergeometrie-polylijnen (zijrivieren, hoefijzermeer, delta-armen)
    this._buildNetworkCurves();

    // Bouw hoofdterrein + geologische doorsnedewanden + grondplaat
    this._buildTerrainMesh();
    this._buildGeologicalSkirt();

    // Sla basis-kleurgegevens op voor snelle seizoens-updates (sneeuwgrens in Alpen)
    this.currentSnowLine = 36;
    this.updateSeason(5.0, true); // Start in late lente / vroege zomer (juni)
  }

  RhineTerrain.prototype.setChannelized = function (flag) {
    this.channelized = !!flag;
  };

  RhineTerrain.prototype.update = function (dt) {
    const target = this.channelized ? 1.0 : 0.0;
    if (Math.abs(this.channelBlend - target) < 0.002) {
      if (this.channelBlend !== target) {
        this.channelBlend = target;
        this._applyChannelMorph();
      }
      return;
    }
    this.channelBlend = N.lerp(this.channelBlend, target, Math.min(1.0, dt * 6.5));
    if (Math.abs(this.channelBlend - target) < 0.004) {
      this.channelBlend = target;
    }
    this._applyChannelMorph();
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

  // =========================================================================
  // 1. Gesloten wiskundige definitie van hoofdrivier, zijrivieren & delta
  // =========================================================================

  /**
   * Middenlijn Z van de hoofdrivier (Rijn -> Waal) voor een gegeven X.
   */
  RhineTerrain.prototype.getMainRiverZ = function (x, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;

    // Bovenloop (-152 .. -82): smalle bergkloof met scherpe bergbochten
    const alpineBend =
      Math.sin((x + 152) * 0.082) * 6.0 * (1.0 - N.smoothstep(-94, -76, x)) -
      3.0 * (1.0 - N.smoothstep(-125, -92, x));

    // Middenloop (-82 .. +56): 4 uitgesproken, brede S-meanders (met scherpere Rijnknie bij Bazel)!
    const midEnv = N.smoothstep(-88, -62, x) * (1.0 - N.smoothstep(46, 68, x));
    const meander1 = -18.5 * Math.exp(-Math.pow((x + 58) / 13.5, 2)); // Rijnknie / bocht richting -Z
    const meander2 = +28.5 * Math.exp(-Math.pow((x + 22) / 15.5, 2)); // Grote meander +Z (stootoever + brede glij-oever!)
    const meander3 = -27.5 * Math.exp(-Math.pow((x - 12) / 15.0, 2)); // Grote tegenbocht -Z bij hoefijzermeer
    const meander4 = +25.0 * Math.exp(-Math.pow((x - 40) / 13.5, 2)); // Vierde grote meander +Z voor Nederland

    // Benedenloop (+56 .. +162): brede slingerende Waal OF rechtgetrokken kanaal!
    const lowEnv = N.smoothstep(48, 72, x);
    const deltaFade = 1.0 - N.smoothstep(128, 158, x);
    const lowCurve = (2.0 + Math.sin((x - 56) * 0.072) * 12.5 * deltaFade + 2.5 * (1.0 - deltaFade)) * lowEnv;
    const natZ = alpineBend + (meander1 + meander2 + meander3 + meander4) * midEnv + lowCurve;

    if (useCh && x > 50) {
      const straightT = N.smootherstep(50, 68, x);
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
   */
  RhineTerrain.prototype.getRiverWaterY = function (x, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;
    if (x >= X_MOUTH - 2) return SEA_Y;
    const u = N.clamp((x - X_SOURCE) / (X_MOUTH - 2 - X_SOURCE), 0, 1);
    const concave = 41.5 * Math.pow(1.0 - u, 3.1) + 0.55 * (1.0 - u);
    const alpineDrop = 1.6 * Math.exp(-Math.pow((x + 114) / 16, 2));
    let y = Math.max(SEA_Y, concave + alpineDrop);

    // In een gekanaliseerde, smalle ingedijkte rivier staat het waterpeil merkbaar hoger
    // boven het ingeklonken polderland!
    if (useCh && x > 52 && x < X_MOUTH - 2) {
      const surgeEnv = N.smoothstep(52, 68, x) * (1.0 - N.smoothstep(140, 160, x));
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
      return N.lerp(1.5, 3.0, t);
    }
    if (x < X_MIDDEN_END) {
      const t = N.smoothstep(X_BOVEN_END, X_MIDDEN_END, x);
      return N.lerp(3.0, 5.0, t);
    }
    if (useCh) {
      const t = N.smoothstep(X_MIDDEN_END, 72, x);
      return N.lerp(5.0, 3.8, t);
    }
    const t = N.smoothstep(X_MIDDEN_END, X_MOUTH, x);
    return N.lerp(5.0, 7.2, t);
  };

  /**
   * Positie van de noordelijke (-Z) en zuidelijke (+Z) waterscheidingskam op positie X.
   */
  RhineTerrain.prototype.getWatershedZ = function (x, side) {
    // side = -1 (noord/links) of +1 (zuid/rechts)
    const baseDist = 78.0 + Math.sin(x * 0.022 + side * 0.9) * 5.2 + Math.cos(x * 0.041 - side) * 2.4;
    // Iets breder in het Duitse middelgebergte, iets smaller bij de kust
    const basinShape = 1.0 + 0.08 * Math.exp(-Math.pow((x + 12) / 68, 2)) - 0.06 * N.smoothstep(70, 158, x);
    return side * baseDist * basinShape;
  };

  /**
   * Bouwt polylijnen voor zijrivieren (Achterrijn, Moezel, Main),
   * het hoefijzermeer en de delta-vertakkingen in Nederland.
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
    const joinAchterX = -124;
    const achterPts = sampleCubic(
      { x: -150, z: 38 },
      { x: -140, z: 28 },
      { x: -131, z: 18 },
      { x: joinAchterX, z: self.getMainRiverZ(joinAchterX, false) },
      18
    );

    // 2. Aare / Noord-Alpiene zijbeek (vanuit noordelijke Alpentoppen -> overgang bovenloop)
    const joinAareX = -94;
    const aarePts = sampleCubic(
      { x: -134, z: -54 },
      { x: -118, z: -42 },
      { x: -104, z: -26 },
      { x: joinAareX, z: self.getMainRiverZ(joinAareX, false) },
      20
    );

    // 3. Moezel (grote linker zijrivier in de middenloop)
    const joinMoezelX = -36;
    const moezelPts = sampleCubic(
      { x: -76, z: -74 },
      { x: -60, z: -56 },
      { x: -46, z: -38 },
      { x: joinMoezelX, z: self.getMainRiverZ(joinMoezelX, false) },
      24
    );

    // 4. Main (grote rechter zijrivier in de middenloop)
    const joinMainX = -50;
    const mainTribPts = sampleCubic(
      { x: -74, z: 72 },
      { x: -64, z: 54 },
      { x: -56, z: 30 },
      { x: joinMainX, z: self.getMainRiverZ(joinMainX, false) },
      24
    );

    this.tributaries = [
      {
        id: 'achterrijn',
        name: 'Achterrijn',
        pts: achterPts,
        startY: 46.0,
        endY: self.getRiverWaterY(joinAchterX, false),
        startW: 0.9,
        endW: 1.65,
        valleyW: 9.0
      },
      {
        id: 'aare',
        name: 'Aare',
        pts: aarePts,
        startY: 38.0,
        endY: self.getRiverWaterY(joinAareX, false),
        startW: 1.0,
        endW: 2.1,
        valleyW: 11.5
      },
      {
        id: 'moezel',
        name: 'Moezel',
        pts: moezelPts,
        startY: 16.5,
        endY: self.getRiverWaterY(joinMoezelX, false),
        startW: 1.35,
        endW: 2.85,
        valleyW: 14.5
      },
      {
        id: 'main',
        name: 'Main',
        pts: mainTribPts,
        startY: 17.5,
        endY: self.getRiverWaterY(joinMainX, false),
        startW: 1.35,
        endW: 2.9,
        valleyW: 15.0
      }
    ];

    // 5. Hoefijzermeer (afgesneden oude meander ruim ten noorden van meander 3 bij x = 14, z = -47)
    const oxPts = [];
    const oxSteps = 24;
    for (let i = 0; i <= oxSteps; i++) {
      const a = N.lerp(-Math.PI * 0.86, Math.PI * 0.86, i / oxSteps);
      oxPts.push({
        x: 14.0 + Math.sin(a) * 11.5,
        z: -47.0 - Math.cos(a) * 10.5
      });
    }
    this.oxbow = {
      pts: oxPts,
      waterY: self.getRiverWaterY(14.0, false) - 0.12,
      halfWidth: 2.6
    };

    // 5b. Bodenmeer (Bodensee) aan de uitmonding van de Alpenrijn rond x = -82
    this.bodensee = {
      cx: -82.0,
      cz: self.getMainRiverZ(-82.0, false) - 4.0,
      rx: 12.0,
      rz: 7.5,
      waterY: self.getRiverWaterY(-82.0, false) + 0.08
    };

    // 5c. IJsselmeer (afgeschermde binnenzee in de noordelijke delta, alleen in natuurlijke modus)
    this.ijsselmeer = {
      cx: 144.0,
      cz: -56.0,
      rx: 13.5,
      rz: 14.0,
      waterY: SEA_Y + 0.04
    };

    // 6. Delta-armen (Benedenloop in Nederland: meanderend stuk x=56..82, daarna splitsingen naar de Noordzee)
    const split1X = 82;
    const split1Z = self.getMainRiverZ(split1X, false);
    // Noordelijke hoofdtak: Nederrijn / Lek
    const lekPts = sampleCubic(
      { x: split1X, z: split1Z },
      { x: 108, z: -14 },
      { x: 136, z: -24 },
      { x: 166, z: -22 },
      28
    );
    // Noord-noordelijke tak: IJssel mondt uit in het IJsselmeer
    const ijsselPts = sampleCubic(
      { x: 106, z: -15 },
      { x: 122, z: -32 },
      { x: 134, z: -46 },
      { x: 144, z: -55 },
      20
    );
    // Zuidelijke delta-arm (Maas-Waal vertakking)
    const zuidArmX = 108;
    const zuidArmPts = sampleCubic(
      { x: zuidArmX, z: self.getMainRiverZ(zuidArmX, false) },
      { x: 128, z: 22 },
      { x: 146, z: 32 },
      { x: 166, z: 36 },
      22
    );
    // Extra zuidelijke Zeeland/Zuid-Holland vertakking
    const zeelandPts = sampleCubic(
      { x: 118, z: self.getMainRiverZ(118, false) },
      { x: 136, z: 36 },
      { x: 152, z: 46 },
      { x: 166, z: 52 },
      20
    );
    // Midden-delta zijtakje tussen Waal en Lek
    const midDeltaPts = sampleCubic(
      { x: 124, z: self.getMainRiverZ(124, false) },
      { x: 138, z: 2 },
      { x: 150, z: -6 },
      { x: 164, z: -7 },
      16
    );
    // Extra kleine waaier-geul bij de Waalmonding
    const southDelta2Pts = sampleCubic(
      { x: 132, z: self.getMainRiverZ(132, false) },
      { x: 144, z: 15 },
      { x: 154, z: 19 },
      { x: 164, z: 21 },
      14
    );

    this.deltaBranches = [
      { id: 'lek', name: 'Nederrijn / Lek', pts: lekPts, startW: 3.1, endW: 4.5 },
      { id: 'ijssel', name: 'IJssel-arm', pts: ijsselPts, startW: 2.1, endW: 3.4 },
      { id: 'zuid', name: 'Zuidelijke delta-arm', pts: zuidArmPts, startW: 2.8, endW: 4.4 },
      { id: 'zeeland', name: 'Zeeland / Haringvliet-arm', pts: zeelandPts, startW: 2.2, endW: 3.6 },
      { id: 'mid-delta', name: 'Midden-delta geul', pts: midDeltaPts, startW: 2.1, endW: 3.0 },
      { id: 'zuid-2', name: 'Waal-mondingsgeul', pts: southDelta2Pts, startW: 1.9, endW: 2.8 }
    ];
  };

  /**
   * Geeft de kustlijn X op positie Z (voor mooie natuurlijke delta-lobben en kustboog).
   */
  RhineTerrain.prototype.getCoastlineX = function (z) {
    // Delta steekt als een brede waaier uit rond z = [-28 .. +44]
    const deltaProtrusion = 12.0 * Math.exp(-Math.pow((z - 4) / 46.0, 2));
    const wave = Math.sin(z * 0.065) * 2.2 + Math.cos(z * 0.11 + 0.8) * 1.4;
    return X_COAST + deltaProtrusion + wave;
  };

  /**
   * Berekent exacte terreinhoogte en landschapskenmerken op elk (x, z) punt.
   */
  RhineTerrain.prototype.sampleSurface = function (x, z, forceChannelized) {
    const useCh = forceChannelized !== undefined ? forceChannelized : this.channelized;
    const mainZ = this.getMainRiverZ(x, useCh);
    const riverY = this.getRiverWaterY(x, useCh);
    const halfW = this.getMainRiverHalfWidth(x, useCh);
    const distMain = Math.abs(z - mainZ);

    // 1. Macro-hoogteprofiel van Alpen (-X) -> Heuvelland (0) -> Nederlands laagland (+X)
    const alpineT = 1.0 - N.smootherstep(-158, -76, x);     // 1 in de Alpen, 0 in Duitsland
    const hillT = N.smoothstep(-94, -56, x) * (1.0 - N.smootherstep(38, 72, x)); // 1 in middenloop
    const lowlandT = N.smootherstep(44, 74, x);             // 1 in Nederland

    // Waterscheidingskam aan noord- (-Z) en zuidzijde (+Z)
    const ridgeL = this.getWatershedZ(x, -1);
    const ridgeR = this.getWatershedZ(x, +1);

    // Afstand tot dichtstbijzijnde waterscheidingsflank (voor komvormig stroomgebied)
    const normZ = z < 0 ? z / ridgeL : z / ridgeR; // 0 in midden, 1 op waterscheiding, >1 erbuiten

    // Basishelling richting de waterscheiding: hoog op de kam, dalend zowel naar binnen als naar buiten!
    let basinSlope = 0;
    if (normZ <= 1.0) {
      // Binnen het stroomgebied: vloeiende opbouw richting waterscheiding
      const up = Math.pow(N.clamp(normZ, 0, 1), 1.55);
      basinSlope = up * (alpineT * 24.0 + hillT * 19.5 + lowlandT * 1.6);
    } else {
      // Buiten de waterscheiding: daalt weer af naar aangrenzende stroomgebieden!
      const over = N.clamp((normZ - 1.0) / 0.42, 0, 1);
      const ridgeH = alpineT * 24.0 + hillT * 19.5 + lowlandT * 1.6;
      basinSlope = ridgeH * (1.0 - 0.52 * N.smoothstep(0, 1, over));
    }

    // Extra hoge Alpiene achterwand (Gotthardmassief)
    const backWall = (1.0 - N.smoothstep(-164, -132, x)) * 18.0;

    // 2. Procedurele gebergte- en heuveltextuur
    const alpineRidge = N.ridge2D(x * 0.028 + 3.2, z * 0.028 - 1.7, 4);
    const alpineDetail = N.ridge2D(x * 0.072 - 5.1, z * 0.072 + 2.4, 3);
    const hillRoll = N.fbm2D(x * 0.024 + 1.4, z * 0.024 + 6.2, 4);
    const micro = N.fbm2D(x * 0.09, z * 0.09, 2);

    // Bergtoppen in de Alpen (pieken tot ca. Y = 68-74)
    const mountainNoise =
      (alpineRidge * 26.0 + alpineDetail * 6.5) * alpineT * (0.45 + 0.55 * N.smoothstep(6, 36, distMain));
    // Glooiende beboste heuvels in het Duitse middelgebergte
    const hillNoise =
      (hillRoll * 6.2 + micro * 1.1) * hillT * N.smoothstep(5, 22, distMain);
    // Zeer vlak Nederlands polder- en rivierlandschap
    const lowlandNoise = (hillRoll * 0.35 + micro * 0.12) * lowlandT;

    // Basis landhoogte voor rivier-insnijding
    let y = riverY + 1.8 * (1.0 - lowlandT) + 1.15 * lowlandT + basinSlope + backWall + mountainNoise + hillNoise + lowlandNoise;

    // Puinwaaier (Alluvial fan) aan de voet van de Alpen rond x = -86, z = mainZ(-86)
    const fanDx = (x + 86) / 14.0;
    const fanDz = (z - this.getMainRiverZ(-86, false)) / 17.0;
    const fanWeight = Math.exp(-(fanDx * fanDx + fanDz * fanDz));
    y += fanWeight * 2.2 * N.smoothstep(halfW + 1.2, halfW + 7.0, distMain);

    // 3. Dal- en rivierbedding insnijden voor de hoofdrivier
    // V-dal in bovenloop -> brede riviervlakte in middenloop -> vlakke uiterwaarden + oeverwallen in benedenloop
    const valleyHalfW = N.lerp(13.5, 34.0, N.smoothstep(-115, 10, x));
    let valleyFactor = 1.0 - N.smoothstep(halfW * 0.85, valleyHalfW, distMain);

    // In de bovenloop: scherp V-profiel; in midden/benedenloop: vlakke dalbodem (uiterwaard)
    const vShape = Math.pow(N.clamp((distMain - halfW) / Math.max(1, valleyHalfW - halfW), 0, 1), 1.0);
    const flatFloorY = riverY + (alpineT * vShape * 16.5) + (1.0 - alpineT) * (0.95 + 1.45 * N.smoothstep(halfW + 1.5, valleyHalfW, distMain));

    if (distMain < valleyHalfW && x < X_MOUTH) {
      y = N.lerp(y, Math.min(y, flatFloorY), valleyFactor * (0.86 + 0.14 * lowlandT));
    }

    // Oeverwallen & winterdijken in de benedenloop (x = 52..148)
    let isLevee = 0;
    let isPointBar = 0;
    let isCutBank = 0;

    if (x > 52 && x < 148) {
      const leveeEnv = N.smoothstep(52, 68, x) * (1.0 - N.smoothstep(138, 152, x));
      // Subtiele oeverwal + winterdijk op ~10.5 units vanaf middenlijn (uiterwaard ertussen!)
      const dikeBump = Math.exp(-Math.pow((distMain - (halfW + 5.8)) / 2.2, 2)) * 1.15 * leveeEnv;
      const oeverwalBump = Math.exp(-Math.pow((distMain - (halfW + 2.0)) / 2.4, 2)) * 0.45 * leveeEnv;
      // Komgrond iets lager achter de dijk
      const komDip = N.smoothstep(halfW + 9.0, halfW + 17.5, distMain) * (1.0 - N.smoothstep(28, 48, distMain)) * 0.55 * leveeEnv;
      y += dikeBump + oeverwalBump - komDip;
      isLevee = dikeBump / 1.15;
    }

    // Stootoever (steile buitenbocht) vs Glij-oever (brede zandige binnenbocht) in middenloop ÉN natuurlijke benedenloop
    if (x > -72 && x < (useCh ? 52 : 128)) {
      const curv = this.getMainRiverCurvature(x, useCh);
      const bendStrength = N.clamp(Math.abs(curv) * 18.0, 0, 1);
      // Buitenbocht ligt aan de kant tegenover het teken van de kromming
      const sideSign = z >= mainZ ? 1 : -1;
      const isOuter = (curv * sideSign) < 0;
      if (bendStrength > 0.10 && distMain > halfW * 0.6 && distMain < halfW + 7.2) {
        if (isOuter) {
          // Steilere oeverwand aan de buitenbocht (stootoever)
          isCutBank = bendStrength * (1.0 - N.smoothstep(halfW + 0.6, halfW + 5.5, distMain));
          y += isCutBank * 1.65;
        } else {
          // Brede, flauwe zandbank (glij-oever) aan de binnenbocht
          isPointBar = bendStrength * (1.0 - N.smoothstep(halfW * 0.65, halfW + 6.2, distMain));
          y = N.lerp(y, riverY + 0.25, isPointBar * 0.82);
        }
      }
    }

    // Hoofdgeul zelf uitgraven onder waterniveau
    let inChannel = 0;
    if (x >= X_SOURCE - 3 && x <= X_MOUTH + 4) {
      const sourceFade = N.smoothstep(X_SOURCE - 4, X_SOURCE + 4, x);
      const bankW = halfW + 1.8;
      if (distMain < bankW) {
        const chT = 1.0 - N.smoothstep(halfW * 0.55, bankW, distMain);
        const bedDepth = N.lerp(1.4, 2.35, N.smoothstep(-130, 120, x));
        const bedY = riverY - bedDepth;
        y = N.lerp(y, bedY, chT * sourceFade);
        inChannel = Math.max(inChannel, chT * sourceFade);
      }
    }

    // 4. Zijrivieren (Achterrijn, Aare, Moezel, Main) uitgraven in het terrein
    for (let i = 0; i < this.tributaries.length; i++) {
      const trib = this.tributaries[i];
      const res = N.distToPolyline2D(x, z, trib.pts);
      if (res.dist < trib.valleyW) {
        const tribWaterY = N.lerp(trib.startY, trib.endY, Math.pow(res.u, 0.85));
        const tribW = N.lerp(trib.startW, trib.endW, res.u);
        const startFade = N.smoothstep(0.0, 0.08, res.u);

        // Zacht zijdal
        const vT = (1.0 - N.smoothstep(tribW, trib.valleyW, res.dist)) * startFade;
        const valleyFloor = tribWaterY + 1.2 + (res.dist / trib.valleyW) * 5.0;
        y = N.lerp(y, Math.min(y, valleyFloor), vT * 0.72);

        // Watergeul van de zijrivier
        if (res.dist < tribW + 1.5) {
          const cT = (1.0 - N.smoothstep(tribW * 0.5, tribW + 1.5, res.dist)) * startFade;
          y = N.lerp(y, tribWaterY - 1.35, cT);
          inChannel = Math.max(inChannel, cT);
        }
      }
    }

    // 5. Hoefijzermeer (afgesneden meander) uitgraven in de middenloop
    let inOxbow = 0;
    if (x > -6 && x < 34 && z < -28 && z > -66) {
      const oxRes = N.distToPolyline2D(x, z, this.oxbow.pts);
      if (oxRes.dist < this.oxbow.halfWidth + 2.8) {
        const oT = 1.0 - N.smoothstep(this.oxbow.halfWidth * 0.52, this.oxbow.halfWidth + 2.4, oxRes.dist);
        y = N.lerp(y, this.oxbow.waterY - 1.1, oT);
        inOxbow = oT;
      }
    }

    // 5b. Bodenmeer (Bodensee) uitgraven + vlakke groene oeverstrook rondom
    let inLake = 0;
    if (this.bodensee && x > -100 && x < -64 && Math.abs(z - this.bodensee.cz) < 16) {
      const lx = (x - this.bodensee.cx) / this.bodensee.rx;
      const lz = (z - this.bodensee.cz + Math.sin(lx * 2.2) * 1.4) / this.bodensee.rz;
      const r = Math.hypot(lx, lz);
      if (r < 1.38) {
        if (r < 1.0) {
          const depthT = 1.0 - N.smoothstep(0.58, 1.0, r);
          const bedY = this.bodensee.waterY - 2.6 * (0.42 + 0.58 * depthT);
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
        if (x < 74) continue;
        const res = N.distToPolyline2D(x, z, br.pts);
        const bw = N.lerp(br.startW, br.endW, res.u);
        if (res.dist < bw + 3.2) {
          const brWaterY = this.getRiverWaterY(res.cx, false);
          const bT = 1.0 - N.smoothstep(bw * 0.52, bw + 2.4, res.dist);
          y = N.lerp(y, brWaterY - 1.85, bT);
          inChannel = Math.max(inChannel, bT);
        }
      }

      // IJsselmeer-kom (natuurlijke binnenzee in het noorden van de delta)
      if (this.ijsselmeer && x > 124 && x < 162 && z < -36 && z > -76) {
        const lx = (x - this.ijsselmeer.cx) / this.ijsselmeer.rx;
        const lz = (z - this.ijsselmeer.cz) / this.ijsselmeer.rz;
        const r = Math.hypot(lx, lz);
        if (r < 1.15) {
          const lakeT = 1.0 - N.smoothstep(0.76, 1.08, r);
          y = N.lerp(y, SEA_Y - 2.2, lakeT);
          inLake = Math.max(inLake, lakeT);
        }
      }
    } else if (x > 52) {
      const chZone = N.smootherstep(52, 68, x);
      const coastLocal = this.getCoastlineX(z);
      const inlandMask = 1.0 - N.smoothstep(coastLocal - 6.5, coastLocal - 1.5, x);

      // Strakke, hoge kunstmatige rivierdijken direct langs de smalle vaargeul (geen uiterwaard!)
      const tightDike = Math.exp(-Math.pow((distMain - (halfW + 2.2)) / 1.65, 2)) * chZone * inlandMask;
      // Zeedijk langs de kust om de ingeklonken polders droog te houden
      const seaDike = Math.exp(-Math.pow((x - (coastLocal - 4.0)) / 1.9, 2)) * N.smoothstep(halfW + 2.0, halfW + 5.5, distMain) * chZone;

      // Bodemdaling (inklinking) achter de dijken: vlak, verlaagd polderland (y ~ 0.35, LAGER dan de rivier!)
      const behindDike = N.smoothstep(halfW + 3.8, halfW + 7.2, distMain) * chZone * inlandMask * (1.0 - seaDike);
      if (behindDike > 0.01) {
        const polderFloor = 0.32 + Math.sin(x * 0.08) * 0.04;
        y = N.lerp(y, polderFloor, behindDike * 0.92);
        isSubsidedPolder = behindDike;

        // Strakke rechte poldersloten (ontwatering)
        const gx = Math.abs(((x - 50) % 14 + 14) % 14 - 7);
        const gz = Math.abs(((z + 60) % 16 + 16) % 16 - 8);
        if ((gx < 0.55 || gz < 0.55) && behindDike > 0.5) {
          y -= 0.18 * behindDike;
          isDitch = behindDike;
        }
      }

      // Hoge dijken opbouwen boven het rivierpeil
      const totalDike = Math.max(tightDike, seaDike);
      if (totalDike > 0.02) {
        const dikeCrest = Math.max(riverY + 1.35, 2.75);
        y = N.lerp(y, dikeCrest, totalDike);
        isArtificialDike = totalDike;
      }

      // Dieper uitgebaggerde, rechte vaargeul in het midden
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
      // Ondiepe zandbanken voor de delta (minder in gekanaliseerde modus)
      const deltaBar = (useCh ? 0.3 : 1.15) * Math.exp(-Math.pow((seaDist - 7.0) / 8.5, 2)) * Math.exp(-Math.pow(z / 38, 2));
      const targetSeaY = Math.max(-8.2, seaFloorY + deltaBar);
      y = N.lerp(y, targetSeaY, coastBlend);

      // Kustzand / delta-stranden
      if (seaDist > -5.5 && seaDist < 5.0 && y > -0.6 && y < 2.4 && !isArtificialDike) {
        isCoastSand = 1.0 - Math.abs(seaDist) / 5.5;
      }
    }

    // Smalle duin-/afsluitdijkstrook tussen IJsselmeer en Noordzee (alleen natuurlijke modus)
    if (!useCh && x > 154 && x < 166 && z < -40 && z > -73) {
      const barrierEnv = Math.exp(-Math.pow((x - 159.5) / 2.6, 2)) * (1.0 - N.smoothstep(10, 16.5, Math.abs(z + 56.5)));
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
    return this.sampleSurface(x, z, forceChannelized).y;
  };

  // =========================================================================
  // 2. Bouw van de 3D-terreinmesh & vertex-kleuring (natuurlijk + gekanaliseerd)
  // =========================================================================

  RhineTerrain.prototype._buildTerrainMesh = function () {
    const geom = new THREE.PlaneGeometry(X_MAX - X_MIN, Z_MAX - Z_MIN, NX, NZ);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const count = pos.count;
    const colors = new Float32Array(count * 3);
    const natMeta = new Array(count);
    const chMeta = new Array(count);
    const natY = new Float32Array(count);
    const chY = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const sNat = this.sampleSurface(x, z, false);
      natMeta[i] = sNat;
      natY[i] = sNat.y;

      if (x >= 48) {
        const sCh = this.sampleSurface(x, z, true);
        chMeta[i] = sCh;
        chY[i] = sCh.y;
      } else {
        chMeta[i] = sNat;
        chY[i] = sNat.y;
      }

      pos.setY(i, sNat.y);
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();

    this._naturalMeta = natMeta;
    this._channelMeta = chMeta;
    this._naturalY = natY;
    this._channelY = chY;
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
   * Kleurt het terrein op basis van hoogte, hellingshoek, rivierzone, kanalisatie én seizoenssneeuwgrens!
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

  RhineTerrain.prototype._recolorTerrain = function (snowLine) {
    const pos = this._terrainGeom.attributes.position;
    const norm = this._terrainGeom.attributes.normal;
    const col = this._terrainGeom.attributes.color;
    const natMeta = this._naturalMeta;
    const chMeta = this._channelMeta;
    const chBlend = this.channelBlend;
    const count = pos.count;

    // Kleurenpalet (rijk, warm en contrastrijk panorama-reliëf)
    const cSnow = new THREE.Color(0xf6f9fc);
    const cAlpineRock = new THREE.Color(0x6f6052);
    const cAlpineDark = new THREE.Color(0x4b423b);
    const cAlpineGrass = new THREE.Color(0x4c6e3d);
    const cHillForest = new THREE.Color(0x315935);
    const cHillMeadow = new THREE.Color(0x567d43);
    const cLowlandGrass = new THREE.Color(0x4f7842);
    const cKomgrond = new THREE.Color(0x365b37);
    const cSand = new THREE.Color(0xd2b884);
    const cGravel = new THREE.Color(0x8e897d);
    const cRiverBed = new THREE.Color(0x4d5f60);
    const cLakeBed = new THREE.Color(0x355c66);
    const cSeaBed = new THREE.Color(0x1f4b63);
    // Gekanaliseerde polderkleuren (verdroogde landbouwpercelen, sloten, betonnen dijkvoet)
    const cPolderDry = new THREE.Color(0x8d9556);
    const cPolderCrop = new THREE.Color(0x6c8044);
    const cPolderSoil = new THREE.Color(0x877656);
    const cDikeGrass = new THREE.Color(0x5a7445);
    const cDitch = new THREE.Color(0x325b6e);
    const cConcrete = new THREE.Color(0x8e9191);
    const cTmp = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      const ny = norm.getY(i);
      const s = chBlend > 0.5 && x >= 48 ? chMeta[i] : natMeta[i];
      const sCh = chMeta[i];

      const nVar = N.noise2D(x * 0.06, z * 0.06) * 0.5 + 0.5;

      // Basis-landschapskleur per zone
      if (s.alpineT > 0.05) {
        cTmp.copy(cAlpineGrass).lerp(cHillForest, 1.0 - s.alpineT);
        const rockFactor = N.clamp(
          N.smoothstep(21, 34, y) * 0.85 + N.smoothstep(0.84, 0.58, ny) * 0.95,
          0,
          1
        );
        cTmp.lerp(nVar > 0.5 ? cAlpineRock : cAlpineDark, rockFactor * s.alpineT);

        const localSnowLine = snowLine + (nVar - 0.5) * 6.0 + (1.0 - ny) * 9.5;
        const snowFactor = N.smoothstep(localSnowLine - 2.5, localSnowLine + 5.5, y) * N.smoothstep(0.45, 0.72, ny);
        if (snowFactor > 0.01) {
          cTmp.lerp(cSnow, snowFactor * N.smoothstep(-70, -104, x));
        }
      } else {
        const meadowBlend = N.smoothstep(0.35, 0.75, nVar);
        cTmp.copy(cHillForest).lerp(cHillMeadow, meadowBlend);
        if (s.lowlandT > 0.01) {
          const lowCol = cLowlandGrass.clone().lerp(cKomgrond, N.smoothstep(0.25, 0.75, Math.sin(x * 0.14) * Math.cos(z * 0.12) * 0.5 + 0.5) * 0.45);
          cTmp.lerp(lowCol, s.lowlandT);
        }
      }

      if (ny < 0.74 && x < 36) {
        cTmp.lerp(cAlpineRock, N.smoothstep(0.74, 0.52, ny) * 0.65);
      }

      if (s.fanWeight > 0.25 && s.distMain < 14) {
        cTmp.lerp(cGravel, N.smoothstep(0.25, 0.75, s.fanWeight) * 0.68);
      }

      if (s.isPointBar > 0.08) {
        cTmp.lerp(cSand, N.clamp(s.isPointBar * 1.15, 0, 0.92));
      }

      if (s.isCutBank > 0.15) {
        cTmp.lerp(cGravel, N.clamp(s.isCutBank * 0.7, 0, 0.65));
      }

      if (s.isLevee > 0.18 && chBlend < 0.5) {
        cTmp.lerp(cHillMeadow, s.isLevee * 0.5);
      }

      // Gekanaliseerde polderkleuren: rechte, verdroogde landbouwpercelen + sloten + dijken!
      if (chBlend > 0.01 && x >= 52) {
        if (sCh.isSubsidedPolder > 0.05) {
          const cellX = Math.floor((x - 50) / 14);
          const cellZ = Math.floor((z + 60) / 16);
          const parcelHash = N.hash2(cellX + 3, cellZ + 7);
          const parcelCol = parcelHash < 0.38 ? cPolderDry : (parcelHash < 0.74 ? cPolderCrop : cPolderSoil);
          cTmp.lerp(parcelCol, sCh.isSubsidedPolder * chBlend * 0.88);
          if (sCh.isDitch > 0.1) {
            cTmp.lerp(cDitch, sCh.isDitch * chBlend * 0.85);
          }
        }
        if (sCh.isArtificialDike > 0.05) {
          // Strakke dijk met stenige oevervoet aan rivierzijde
          const isRiverSide = sCh.distMain < 6.8;
          cTmp.lerp(isRiverSide ? cConcrete : cDikeGrass, sCh.isArtificialDike * chBlend * 0.92);
        }
      }

      if (s.isCoastSand > 0.05) {
        cTmp.lerp(cSand, N.clamp(s.isCoastSand * 0.95, 0, 0.92));
      }

      const channelMix = Math.max(s.inChannel, s.inOxbow);
      if (channelMix > 0.05) {
        const bedCol = x < -74 ? cGravel : (chBlend > 0.5 && x > 52 ? cConcrete : (x > 112 ? cSand : cRiverBed));
        cTmp.lerp(bedCol, N.clamp(channelMix * 0.85, 0, 0.9));
      }

      if (s.inLake > 0.05) {
        cTmp.lerp(cLakeBed, N.clamp(s.inLake * 0.92, 0, 0.94));
      }

      if (y < SEA_Y - 0.15 && x > s.coastX - 4) {
        const seaT = N.smoothstep(SEA_Y - 0.15, -5.5, y);
        cTmp.lerp(cSeaBed, seaT * 0.92);
      }

      col.setXYZ(i, cTmp.r, cTmp.g, cTmp.b);
    }

    col.needsUpdate = true;
  };

  // =========================================================================
  // 3. Geologische dwarsdoorsnede-wanden & museale sokkel
  // =========================================================================

  RhineTerrain.prototype._buildGeologicalSkirt = function () {
    const skirtGroup = new THREE.Group();
    const layers = 14; // Fijne verticale onderverdeling voor rijke gesteentelagen + micro-reliëf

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
          const frac = j / layers; // 0 = oppervlak, 1 = basis
          const vy = N.lerp(topY, BASE_Y, frac);

          // Subtiele 3D-reliëf-verspringing per gesteentelaag (nooit aan boven- of onderrand)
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
          // CanvasTexture heeft flipY=true -> v=1 is bovenkant textuur (teelaarde), v=0 is moedergesteente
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

    // Verzamel randpunten exact van het terrein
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

    // Voor- en achterwand tonen het volledige lengteprofiel van Alpen (u=0) tot Noordzee (u=1)
    createSideWall(frontPts, [0.0, 1.0], false, { x: 0, z: 1 });
    createSideWall(backPts, [0.0, 1.0], true, { x: 0, z: -1 });
    // Linkerwand (Alpen): geplooide Alpiene gesteentebanden
    createSideWall(leftPts, [0.02, 0.24], false, { x: -1, z: 0 });
    // Rechterwand (Noordzee): vlakke kust- en riviersedimentlagen
    createSideWall(rightPts, [0.80, 0.99], true, { x: 1, z: 0 });

    // Solide donkere museale sokkel / grondplaat (GeoAtlas Museum Maquette)
    const blockW = X_MAX - X_MIN;
    const blockD = Z_MAX - Z_MIN;

    const plinthMat = new THREE.MeshStandardMaterial({
      color: 0x262d34,
      roughness: 0.86,
      metalness: 0.06
    });
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(blockW + 4.4, 3.4, blockD + 4.4),
      plinthMat
    );
    plinth.position.set(0, BASE_Y - 1.7, 0);
    plinth.receiveShadow = true;
    plinth.castShadow = true;
    skirtGroup.add(plinth);

    // Subtiele warme messing/zandkleurige sierlijst tussen gesteenteblok en sokkel
    const trimMat = new THREE.MeshStandardMaterial({
      color: 0x9b8259,
      roughness: 0.55,
      metalness: 0.18
    });
    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(blockW + 1.4, 0.42, blockD + 1.4),
      trimMat
    );
    trim.position.set(0, BASE_Y + 0.08, 0);
    skirtGroup.add(trim);

    // Zachte museum-contactschaduw onder de sokkel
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
    shadowPlane.position.y = BASE_Y - 3.45;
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

    // Stuksgewijs gekoppelde km-afstand zodat 3D-zonegrenzen exact overeenkomen met 380 km en 900 km
    let km;
    if (x <= X_BOVEN_END) {
      km = Math.round(N.lerp(0, 380, (x - X_SOURCE) / (X_BOVEN_END - X_SOURCE)));
    } else if (x <= X_MIDDEN_END) {
      km = Math.round(N.lerp(380, 900, (x - X_BOVEN_END) / (X_MIDDEN_END - X_BOVEN_END)));
    } else {
      km = Math.round(N.lerp(900, 1233, (x - X_MIDDEN_END) / (X_MOUTH - X_MIDDEN_END)));
    }

    // Hoogte in echte meters via de vaste meetstations van het hoogteprofiel
    const elevM = interpStationElev(km);

    // Verhang in m/km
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

    // Debiet afhankelijk van seizoen én afstand (groeit door zijrivieren!)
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
