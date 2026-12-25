/* ==========================================================================
   js/river.js — Stromende 3D-watergeometrie voor de Rijn, zijrivieren
   (Achterrijn, Aare, Moezel, Main), hoefijzermeer, delta-armen, Alpiene
   brongletsjer en de doorschijnende Noordzee met zijaanzicht.
   ========================================================================== */

(function (global) {
  'use strict';

  const N = global.RiverNoise;

  function RhineWaterSystem(scene, terrain, textures) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.time = 0;
    this.waterLevelBoost = 0;
    this.channelized = false;

    // Gedeelde waterbump-textuur voor geanimeerde stroming
    this.flowBump = textures.waterBump.clone();
    this.flowBump.needsUpdate = true;
    this.flowBump.wrapS = THREE.RepeatWrapping;
    this.flowBump.wrapT = THREE.RepeatWrapping;
    this.flowBump.repeat.set(14, 2);

    this.seaBump = textures.waterBump.clone();
    this.seaBump.needsUpdate = true;
    this.seaBump.wrapS = THREE.RepeatWrapping;
    this.seaBump.wrapT = THREE.RepeatWrapping;
    this.seaBump.repeat.set(6, 8);

    this._buildMainRiverRibbon();
    this._buildTributaryRibbons();
    this._buildOxbowLake();
    this._buildBodensee();
    this._buildDeltaRibbons();
    this._buildIjsselmeer();
    this._buildNorthSea();
    this._buildChannelizedSiltJet();
    this._buildSourceGlacier();
  }

  RhineWaterSystem.prototype.setChannelized = function (flag) {
    this.channelized = !!flag;
    if (this.mainRiverMesh) this.mainRiverMesh.visible = !this.channelized;
    if (this.channelizedRiverMesh) this.channelizedRiverMesh.visible = this.channelized;
    if (this.deltaGroup) this.deltaGroup.visible = !this.channelized;
    if (this.channelSiltJet) this.channelSiltJet.visible = this.channelized;
    this.waterLevelBoost = -99; // Forceer directe waterstand-update
  };

  /**
   * Bouwt een vloeiend 3D-waterlint langs een reeks 3D-punten met breedte en kleur.
   */
  function buildRibbonGeometry(samples) {
    const positions = [];
    const normals = [];
    const uvs = [];
    const colors = [];
    const indices = [];

    let distAccum = 0;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (i > 0) {
        const dx = s.x - samples[i - 1].x;
        const dz = s.z - samples[i - 1].z;
        distAccum += Math.sqrt(dx * dx + dz * dz);
      }

      // Bereken raaklijn (tangent)
      const prev = samples[Math.max(0, i - 1)];
      const next = samples[Math.min(samples.length - 1, i + 1)];
      let tx = next.x - prev.x;
      let tz = next.z - prev.z;
      const tLen = Math.sqrt(tx * tx + tz * tz) || 1;
      tx /= tLen;
      tz /= tLen;

      // Loodrechte vector in XZ-vlak
      const nx = -tz;
      const nz = tx;

      const w = s.halfW;
      positions.push(s.x + nx * w, s.y, s.z + nz * w);
      positions.push(s.x - nx * w, s.y, s.z - nz * w);

      normals.push(0, 1, 0, 0, 1, 0);
      uvs.push(distAccum * 0.055, 0, distAccum * 0.055, 1);

      const c = s.color;
      colors.push(c.r, c.g, c.b, c.r, c.g, c.b);

      if (i < samples.length - 1) {
        const a = i * 2;
        const b = a + 1;
        const cIdx = a + 2;
        const d = a + 3;
        indices.push(a, cIdx, b, b, cIdx, d);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geom.setIndex(indices);
    return geom;
  }

  RhineWaterSystem.prototype._buildMainRiverRibbon = function () {
    const self = this;
    const b = this.terrain.bounds;
    const steps = 220;
    const xStart = b.X_SOURCE;
    const xEnd = b.X_MOUTH;

    const cAlpine = new THREE.Color(0x4ea2c4);  // Fris glaciaal smeltwater in Alpen
    const cMid = new THREE.Color(0x297499);     // Diep Rijnblauw in Duitsland
    const cLow = new THREE.Color(0x2a6d82);     // Iets slibrijker rivierblauw in NL
    const cCanal = new THREE.Color(0x205d7a);   // Dieper, sneller stromend kanaalwater

    function createMainSamples(useCh) {
      const samples = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = N.lerp(xStart, xEnd, u);
        const z = self.terrain.getMainRiverZ(x, useCh);
        const mouthSink = N.smoothstep(b.X_COAST, b.X_MOUTH, x) * 0.22;
        const y = self.terrain.getRiverWaterY(x, useCh) + 0.04 - mouthSink;
        const halfW = self.terrain.getMainRiverHalfWidth(x, useCh) + (useCh && x > b.X_MIDDEN_END ? 0.45 : 0.85);

        const col = new THREE.Color();
        if (u < 0.42) {
          col.copy(cAlpine).lerp(cMid, u / 0.42);
        } else {
          col.copy(cMid).lerp(useCh ? cCanal : cLow, (u - 0.42) / 0.58);
        }
        samples.push({ x: x, y: y, z: z, halfW: halfW, color: col });
      }
      return samples;
    }

    const natSamples = createMainSamples(false);
    const chSamples = createMainSamples(true);

    this._mainBaseY = new Float32Array(natSamples.length);
    this._chBaseY = new Float32Array(chSamples.length);
    this._mainX = new Float32Array(natSamples.length);
    for (let i = 0; i < natSamples.length; i++) {
      this._mainBaseY[i] = natSamples[i].y;
      this._chBaseY[i] = chSamples[i].y;
      this._mainX[i] = natSamples[i].x;
    }

    this.riverMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.22,
      metalness: 0.14,
      bumpMap: this.flowBump,
      bumpScale: 0.18,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide
    });

    this.mainRiverMesh = new THREE.Mesh(buildRibbonGeometry(natSamples), this.riverMat);
    this.mainRiverMesh.receiveShadow = true;
    this.group.add(this.mainRiverMesh);

    this.channelizedRiverMesh = new THREE.Mesh(buildRibbonGeometry(chSamples), this.riverMat);
    this.channelizedRiverMesh.receiveShadow = true;
    this.channelizedRiverMesh.visible = false;
    this.group.add(this.channelizedRiverMesh);
  };

  RhineWaterSystem.prototype._buildTributaryRibbons = function () {
    const tribs = this.terrain.tributaries;
    const cAlpine = new THREE.Color(0x5bb0cf);
    const cHill = new THREE.Color(0x337f9f);

    for (let t = 0; t < tribs.length; t++) {
      const trib = tribs[t];
      const samples = [];
      const count = trib.pts.length;
      const isAlpine = trib.id === 'achterrijn' || trib.id === 'aare';

      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const pt = trib.pts[i];
        const y = N.lerp(trib.startY, trib.endY, Math.pow(u, 0.85)) + 0.03;
        const halfW = N.lerp(trib.startW, trib.endW, u) + 0.55;
        const col = isAlpine ? cAlpine.clone().lerp(cHill, u * 0.5) : cHill.clone();
        samples.push({ x: pt.x, y: y, z: pt.z, halfW: halfW, color: col });
      }

      const geom = buildRibbonGeometry(samples);
      const mesh = new THREE.Mesh(geom, this.riverMat);
      mesh.receiveShadow = true;
      this.group.add(mesh);
    }
  };

  RhineWaterSystem.prototype._buildOxbowLake = function () {
    const ox = this.terrain.oxbow;
    const samples = [];
    const cStill = new THREE.Color(0x296876); // Stilstaand, iets dieper groenblauw water

    for (let i = 0; i < ox.pts.length; i++) {
      const u = i / (ox.pts.length - 1);
      // Iets smaller aan de dichtgeslibde uiteinden
      const taper = Math.sin(u * Math.PI);
      const halfW = ox.halfWidth * (0.45 + 0.75 * taper);
      samples.push({
        x: ox.pts[i].x,
        y: ox.waterY + 0.05,
        z: ox.pts[i].z,
        halfW: halfW,
        color: cStill
      });
    }

    const geom = buildRibbonGeometry(samples);
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.18,
      transparent: true,
      opacity: 0.90,
      side: THREE.DoubleSide
    });
    this.oxbowMesh = new THREE.Mesh(geom, mat);
    this.oxbowMesh.receiveShadow = true;
    this.group.add(this.oxbowMesh);
  };

  RhineWaterSystem.prototype._buildDeltaRibbons = function () {
    const branches = this.terrain.deltaBranches;
    const cDelta = new THREE.Color(0x2d7187);

    this.deltaGroup = new THREE.Group();
    this.group.add(this.deltaGroup);
    this.deltaMeshes = [];
    for (let b = 0; b < branches.length; b++) {
      const br = branches[b];
      const samples = [];
      const count = br.pts.length;

      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const pt = br.pts[i];
        const coastX = this.terrain.getCoastlineX(pt.z);
        // Laat delta-geulen netjes onder het zeeniveau duiken bij de kustlijn (geen harde strook in zee)
        const mouthSink = N.smoothstep(coastX - 4.0, coastX + 2.5, pt.x) * 0.35;
        const y = this.terrain.getRiverWaterY(pt.x, false) + 0.04 - mouthSink;
        const halfW = N.lerp(br.startW, br.endW, u) + 0.65;
        samples.push({ x: pt.x, y: y, z: pt.z, halfW: halfW, color: cDelta });
      }

      const geom = buildRibbonGeometry(samples);
      const mesh = new THREE.Mesh(geom, this.riverMat);
      mesh.receiveShadow = true;
      this.deltaGroup.add(mesh);
      this.deltaMeshes.push(mesh);
    }
  };

  /**
   * Bouwt de Noordzee als realistisch doorschijnend watervolume met zijkanten
   * (museum-maquette stijl) én een zachte sedimentpluim bij de riviermonding.
   */
  RhineWaterSystem.prototype._buildNorthSea = function () {
    const b = this.terrain.bounds;
    const seaMinX = b.X_COAST - 8;
    const seaMaxX = b.X_MAX;
    const seaW = seaMaxX - seaMinX;
    const seaD = b.Z_MAX - b.Z_MIN;

    // 1. Wateroppervlak Noordzee
    const topGeom = new THREE.PlaneGeometry(seaW, seaD, 36, 48);
    topGeom.rotateX(-Math.PI / 2);

    const pos = topGeom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cShallow = new THREE.Color(0x458b99);
    const cDeep = new THREE.Color(0x16445f);
    const cSilt = new THREE.Color(0x7c8e7c);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + (seaMinX + seaMaxX) * 0.5;
      const wz = pos.getZ(i);
      const coastX = this.terrain.getCoastlineX(wz);
      const distOut = N.clamp((wx - coastX) / 28.0, 0, 1);
      tmp.copy(cShallow).lerp(cDeep, Math.pow(distOut, 0.72));

      // Subtiele slibpluim direct voor de Rijn-Maasdelta
      const plume = Math.exp(-Math.pow((wx - (coastX + 6)) / 14, 2)) * Math.exp(-Math.pow(wz / 34, 2));
      tmp.lerp(cSilt, plume * 0.42);

      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    topGeom.setAttribute('color', new THREE.BufferAttribute(cols, 3));

    const seaMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.18,
      metalness: 0.16,
      bumpMap: this.seaBump,
      bumpScale: 0.14,
      transparent: true,
      opacity: 0.84
    });

    this.seaSurface = new THREE.Mesh(topGeom, seaMat);
    this.seaSurface.position.set((seaMinX + seaMaxX) * 0.5, b.SEA_Y + 0.02, 0);
    this.seaSurface.receiveShadow = true;
    this.group.add(this.seaSurface);

    // 2. Glazen doorsnede-zijkanten van de Noordzee (rechts, voor, achter)
    const sideMat = new THREE.MeshStandardMaterial({
      color: 0x1a4f6d,
      roughness: 0.22,
      metalness: 0.1,
      transparent: true,
      opacity: 0.66,
      side: THREE.DoubleSide
    });

    const self = this;
    function buildSeaWall(pts) {
      const positions = [];
      const indices = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const bedY = Math.min(b.SEA_Y, self.terrain.getElevationAt(p.x, p.z));
        positions.push(p.x, b.SEA_Y + 0.02, p.z);
        positions.push(p.x, bedY, p.z);
        if (i < pts.length - 1) {
          const k = i * 2;
          indices.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, sideMat);
      self.group.add(m);
    }

    // Rechter zeewand (+X = X_MAX)
    const rightPts = [];
    for (let i = 0; i <= 40; i++) {
      rightPts.push({ x: b.X_MAX, z: N.lerp(b.Z_MIN, b.Z_MAX, i / 40) });
    }
    buildSeaWall(rightPts);

    // Voorste zeewand (+Z = Z_MAX, vanaf kustlijn tot X_MAX)
    const frontStart = Math.max(seaMinX, this.terrain.getCoastlineX(b.Z_MAX) - 2);
    const frontPts = [];
    for (let i = 0; i <= 20; i++) {
      frontPts.push({ x: N.lerp(frontStart, b.X_MAX, i / 20), z: b.Z_MAX });
    }
    buildSeaWall(frontPts);

    // Achterste zeewand (-Z = Z_MIN, vanaf kustlijn tot X_MAX)
    const backStart = Math.max(seaMinX, this.terrain.getCoastlineX(b.Z_MIN) - 2);
    const backPts = [];
    for (let i = 0; i <= 20; i++) {
      backPts.push({ x: N.lerp(backStart, b.X_MAX, i / 20), z: b.Z_MIN });
    }
    buildSeaWall(backPts);
  };

  /**
   * Geconcentreerde slibpluim die bij een gekanaliseerde monding rechtstreeks de Noordzee in schiet.
   */
  RhineWaterSystem.prototype._buildChannelizedSiltJet = function () {
    const geom = new THREE.PlaneGeometry(28, 18, 12, 8);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cSilt = new THREE.Color(0x9a835e);
    const cSea = new THREE.Color(0x2d6880);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i); // -14 .. +14
      const lz = pos.getZ(i); // -9 .. +9
      const u = (lx + 14) / 28;
      const spread = 2.8 + u * 6.5;
      const fade = Math.exp(-Math.pow(lz / spread, 2)) * (1.0 - u * 0.85);
      tmp.copy(cSea).lerp(cSilt, fade);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    geom.setAttribute('color', new THREE.BufferAttribute(cols, 3));

    const mat = new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.56,
      depthWrite: false
    });
    this.channelSiltJet = new THREE.Mesh(geom, mat);
    this.channelSiltJet.position.set(this.terrain.bounds.X_COAST + 19, this.terrain.bounds.SEA_Y + 0.08, 2.0);
    this.channelSiltJet.visible = false;
    this.group.add(this.channelSiltJet);
  };

  /**
   * Bodenmeer (Bodensee): groot Alpiens meer waar de jonge Rijn vertraagt en grind laat bezinken.
   */
  RhineWaterSystem.prototype._buildBodensee = function () {
    const lk = this.terrain.bodensee;
    if (!lk) return;
    const radialSegs = 28;
    const ringSegs = 6;
    const positions = [0, 0, 0];
    const normals = [0, 1, 0];
    const uvs = [0.5, 0.5];
    const colors = [];
    const indices = [];

    const cDeep = new THREE.Color(0x1f6e94);
    const cShallow = new THREE.Color(0x46a2c2);
    colors.push(cDeep.r, cDeep.g, cDeep.b);

    const tmp = new THREE.Color();
    for (let ir = 1; ir <= ringSegs; ir++) {
      const rf = ir / ringSegs;
      for (let ia = 0; ia < radialSegs; ia++) {
        const ang = (ia / radialSegs) * Math.PI * 2;
        const lx = Math.cos(ang) * rf;
        const lz = Math.sin(ang) * rf;
        const wx = lx * lk.rx;
        const wz = lz * lk.rz - Math.sin(lx * 2.2) * 1.4 * rf;
        positions.push(wx, 0, wz);
        normals.push(0, 1, 0);
        uvs.push(0.5 + lx * 0.5, 0.5 + lz * 0.5);
        tmp.copy(cDeep).lerp(cShallow, Math.pow(rf, 1.35));
        colors.push(tmp.r, tmp.g, tmp.b);
      }
    }

    for (let ia = 0; ia < radialSegs; ia++) {
      const next = (ia + 1) % radialSegs;
      indices.push(0, 1 + next, 1 + ia);
    }
    for (let ir = 1; ir < ringSegs; ir++) {
      const r0 = 1 + (ir - 1) * radialSegs;
      const r1 = 1 + ir * radialSegs;
      for (let ia = 0; ia < radialSegs; ia++) {
        const next = (ia + 1) % radialSegs;
        indices.push(r0 + ia, r0 + next, r1 + next, r0 + ia, r1 + next, r1 + ia);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geom.setIndex(indices);

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.18,
      bumpMap: this.flowBump,
      bumpScale: 0.08,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide
    });

    this.bodenseeMesh = new THREE.Mesh(geom, mat);
    this.bodenseeMesh.position.set(lk.cx, lk.waterY, lk.cz);
    this.bodenseeMesh.receiveShadow = true;
    this.group.add(this.bodenseeMesh);
  };

  /**
   * IJsselmeer: rustige noordelijke binnenzee in de natuurlijke delta (verbergt bij Gekanaliseerd).
   */
  RhineWaterSystem.prototype._buildIjsselmeer = function () {
    const lk = this.terrain.ijsselmeer;
    if (!lk || !this.deltaGroup) return;
    const geom = new THREE.CircleGeometry(1, 32);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cDeep = new THREE.Color(0x266d87);
    const cShallow = new THREE.Color(0x3b869e);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const r = Math.min(1, Math.hypot(lx, lz));
      pos.setX(i, lx * lk.rx);
      pos.setZ(i, lz * lk.rz);
      tmp.copy(cDeep).lerp(cShallow, Math.pow(r, 1.3));
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    geom.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geom.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.19,
      metalness: 0.15,
      bumpMap: this.seaBump,
      bumpScale: 0.09,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide
    });

    this.ijsselmeerMesh = new THREE.Mesh(geom, mat);
    this.ijsselmeerMesh.position.set(lk.cx, lk.waterY, lk.cz);
    this.ijsselmeerMesh.receiveShadow = true;
    this.deltaGroup.add(this.ijsselmeerMesh);
  };

  /**
   * Alpiene brongletsjertong die vanaf de hoge Alpentoppen richting de jonge Alpenrijn kronkelt.
   */
  RhineWaterSystem.prototype._buildSourceGlacier = function () {
    const geom = new THREE.PlaneGeometry(34, 18, 28, 16);
    geom.rotateX(-Math.PI / 2);

    const cx = this.terrain.bounds.X_SOURCE + 10.5;
    const cz = this.terrain.getMainRiverZ(this.terrain.bounds.X_SOURCE + 6, false) - 4.5;
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cIce = new THREE.Color(0x8cc9e6);
    const cFirn = new THREE.Color(0xf5faff);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i); // -17 .. +17
      const lz = pos.getZ(i); // -9 .. +9
      const u = (lx + 17) / 34; // 0 = hoog in de bergen, 1 = gletsjertong onderaan
      const curveZ = Math.sin(u * Math.PI * 1.15) * 3.2;
      const halfSpan = N.lerp(7.6, 3.6, Math.pow(u, 1.15));
      const dLat = Math.abs(lz - curveZ) / halfSpan;
      const endFade = (1.0 - N.smoothstep(0.84, 1.0, u)) * N.smoothstep(0.0, 0.12, u);
      const body = Math.max(0, 1.0 - dLat * dLat) * endFade;

      // Subtiele lengterichels & dwarse gletsjerspleten
      const flowRidge = Math.sin((lz - curveZ) * 2.1) * 0.16;
      const crevasse = Math.sin(u * 42.0 + Math.cos(lz * 0.6) * 1.4) * 0.14;
      const thick = body * (2.55 + flowRidge + crevasse);

      const wx = cx + lx;
      const wz = cz + lz;
      const groundY = this.terrain.getElevationAt(wx, wz, false);
      pos.setY(i, groundY + thick - 0.18);

      const whiteMix = N.clamp(
        N.smoothstep(0.35, 1.85, thick) * (1.0 - u * 0.48) + (crevasse > 0 ? 0.18 : -0.18),
        0,
        1
      );
      tmp.copy(cIce).lerp(cFirn, whiteMix);
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geom.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.30,
      metalness: 0.08,
      transparent: true,
      opacity: 0.94
    });

    this.glacierMesh = new THREE.Mesh(geom, mat);
    this.glacierMesh.position.set(cx, 0, cz);
    this.glacierMesh.castShadow = true;
    this.glacierMesh.receiveShadow = true;
    this.group.add(this.glacierMesh);
  };

  RhineWaterSystem.prototype.update = function (dt, monthFloat) {
    this.time += dt;

    // Animeer stroming langs de rivier (sneller in gekanaliseerde modus!)
    const flowRate = this.channelized ? 0.36 : 0.24;
    this.flowBump.offset.x -= dt * flowRate;
    this.seaBump.offset.x += dt * 0.035;
    this.seaBump.offset.y += dt * 0.02;

    // Seizoensafhankelijk waterpeil (in gekanaliseerde rivier grotere piekstand tegen de dijken!)
    const months = global.RHINE_DATA.MONTHS;
    const mf = ((monthFloat % 12) + 12) % 12;
    const i0 = Math.floor(mf);
    const i1 = (i0 + 1) % 12;
    const wl = N.lerp(months[i0].waterLevel, months[i1].waterLevel, mf - i0);
    const amp = this.channelized ? 0.95 : 0.55;
    const targetBoost = (wl - 0.45) * amp;

    if (Math.abs(targetBoost - this.waterLevelBoost) > 0.002) {
      this.waterLevelBoost = this.waterLevelBoost < -10
        ? targetBoost
        : N.lerp(this.waterLevelBoost, targetBoost, Math.min(1, dt * 6));
      const activeMesh = this.channelized ? this.channelizedRiverMesh : this.mainRiverMesh;
      const baseYArr = this.channelized ? this._chBaseY : this._mainBaseY;
      const pos = activeMesh.geometry.attributes.position;
      const b = this.terrain.bounds;
      for (let i = 0; i < baseYArr.length; i++) {
        const lowWeight = N.smoothstep(b.X_BOVEN_END, b.X_MIDDEN_END + 8, this._mainX[i]) * (1.0 - N.smoothstep(b.X_COAST - 6, b.X_MOUTH, this._mainX[i]));
        const newY = baseYArr[i] + this.waterLevelBoost * lowWeight;
        pos.setY(i * 2, newY);
        pos.setY(i * 2 + 1, newY);
      }
      pos.needsUpdate = true;
    }

    // Subtiele zeegolving op Noordzee-oppervlak
    if (this.seaSurface) {
      this.seaSurface.position.y = this.terrain.bounds.SEA_Y + 0.02 + Math.sin(this.time * 1.4) * 0.035;
    }
  };

  global.RhineWaterSystem = RhineWaterSystem;
})(window);
