/* ==========================================================================
   js/river.js — Stromende 3D-watergeometrie voor de Rijn (460 units),
   zijrivieren (Achterrijn, Aare, Main, Moezel), Bodenmeer, waterval bij
   Schaffhausen (kalksteen-overhang + vallend schuim + kolkgat), dynamische
   Ω-meander -> hoefijzermeer, delta-armen, IJsselmeer, brongletsjer & Noordzee.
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
    this._lastMeanderBlend = -1;

    // Gedeelde waterbump-textuur voor geanimeerde stroming
    this.flowBump = textures.waterBump.clone();
    this.flowBump.needsUpdate = true;
    this.flowBump.wrapS = THREE.RepeatWrapping;
    this.flowBump.wrapT = THREE.RepeatWrapping;
    this.flowBump.repeat.set(16, 2);

    this.seaBump = textures.waterBump.clone();
    this.seaBump.needsUpdate = true;
    this.seaBump.wrapS = THREE.RepeatWrapping;
    this.seaBump.wrapT = THREE.RepeatWrapping;
    this.seaBump.repeat.set(6, 8);

    // Aparte schuimtextuur voor de waterval bij Schaffhausen
    this.cascadeTex = this._createCascadeTexture();

    this._buildMainRiverRibbon();
    this._buildDynamicMeanderWater();
    this._buildTributaryRibbons();
    this._buildBodensee();
    this._buildWaterfall();
    this._buildDeltaRibbons();
    this._buildIjsselmeer();
    this._buildNorthSea();
    this._buildChannelizedSiltJet();
    this._buildSourceGlacier();

    this.setMeanderStage(0);
  }

  RhineWaterSystem.prototype._createCascadeTexture = function () {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0.0, '#d8f1fa');
    g.addColorStop(0.35, '#4da3c9');
    g.addColorStop(0.75, '#68b9db');
    g.addColorStop(1.0, '#eefaff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);

    // Verticale schuimstrepen
    for (let i = 0; i < 42; i++) {
      const x = (i / 42) * 128 + Math.sin(i * 3.1) * 2;
      const w = 1.5 + (i % 3) * 1.4;
      const y = (i * 29) % 128;
      const h = 24 + (i % 4) * 18;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.72)' : 'rgba(210,242,255,0.52)';
      ctx.fillRect(x, y, w, h);
      if (y + h > 128) ctx.fillRect(x, y - 128, w, h);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.5, 1.0);
    return tex;
  };

  RhineWaterSystem.prototype.setChannelized = function (flag) {
    this.channelized = !!flag;
    if (this.mainRiverUpMesh) this.mainRiverUpMesh.visible = !this.channelized;
    if (this.mainRiverDownMesh) this.mainRiverDownMesh.visible = !this.channelized;
    if (this.channelizedRiverMesh) this.channelizedRiverMesh.visible = this.channelized;
    if (this.deltaGroup) this.deltaGroup.visible = !this.channelized;
    if (this.channelSiltJet) this.channelSiltJet.visible = this.channelized;
    this.waterLevelBoost = -99; // Forceer directe waterstand-update
  };

  RhineWaterSystem.prototype.setMeanderStage = function (blend) {
    const b = N.clamp(Number(blend) || 0, 0, 2);
    if (Math.abs(b - this._lastMeanderBlend) < 0.002) return;
    this._lastMeanderBlend = b;

    // 1. Doorbraakgeul (shortcut) over de hals x=10..42: droog in fase 0, stroomt vol in fase 1 -> 2
    if (this.meanderShortcutMesh && this.meanderShortcutMat) {
      const scOp = N.smoothstep(0.18, 0.92, b);
      this.meanderShortcutMesh.visible = scOp > 0.02;
      this.meanderShortcutMat.opacity = 0.92 * scOp;
      const scLift = N.lerp(-0.55, 0.04, N.smoothstep(0.15, 0.85, b));
      this.meanderShortcutMesh.position.y = scLift;
    }

    // 2. Actieve stromende Ω-lus: vol in fase 0, vervaagt tussen fase 1 en 2
    if (this.meanderLoopMesh && this.meanderLoopMat) {
      const loopOp = 1.0 - N.smoothstep(1.05, 1.85, b);
      this.meanderLoopMesh.visible = loopOp > 0.02;
      this.meanderLoopMat.opacity = 0.92 * loopOp;
    }

    // 3. Stilstaand hoefijzermeer (losgesneden lus): verschijnt tussen fase 1 en 2
    if (this.oxbowMesh && this.oxbowMat) {
      const oxOp = N.smoothstep(1.05, 1.85, b);
      this.oxbowMesh.visible = oxOp > 0.02;
      this.oxbowMat.opacity = 0.90 * oxOp;
    }

    // 4. Twee zand-/slibproppen in de mondingen van de oude lus (groeien van fase 0.8 -> 2.0)
    if (this.meanderPlugsGroup) {
      const plugT = N.smoothstep(0.75, 1.9, b);
      this.meanderPlugsGroup.visible = plugT > 0.02;
      this.meanderPlugsGroup.scale.set(1, Math.max(0.05, plugT), 1);
    }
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

      const prev = samples[Math.max(0, i - 1)];
      const next = samples[Math.min(samples.length - 1, i + 1)];
      let tx = next.x - prev.x;
      let tz = next.z - prev.z;
      const tLen = Math.sqrt(tx * tx + tz * tz) || 1;
      tx /= tLen;
      tz /= tLen;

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
    const xStart = b.X_SOURCE;
    const xEnd = b.X_MOUTH;
    const dm = this.terrain.dynamicMeander;
    const xNeckL = dm ? dm.xL : 11.0;
    const xNeckR = dm ? dm.xR : 41.0;

    const cAlpine = new THREE.Color(0x3692ba);
    const cMid = new THREE.Color(0x1c668d);
    const cLow = new THREE.Color(0x1e607c);
    const cCanal = new THREE.Color(0x174f6b);

    function colorAt(x, useCh) {
      const u = N.clamp((x - xStart) / (xEnd - xStart), 0, 1);
      const col = new THREE.Color();
      if (u < 0.42) col.copy(cAlpine).lerp(cMid, u / 0.42);
      else col.copy(cMid).lerp(useCh ? cCanal : cLow, (u - 0.42) / 0.58);
      return col;
    }

    function createRangeSamples(xa, xb, steps, useCh) {
      const samples = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = N.lerp(xa, xb, u);
        const z = self.terrain.getMainRiverZ(x, useCh);
        const mouthSink = N.smoothstep(b.X_COAST, b.X_MOUTH, x) * 0.22;
        const y = self.terrain.getRiverWaterY(x, useCh) + 0.04 - mouthSink;
        const halfW = self.terrain.getMainRiverHalfWidth(x, useCh) + (useCh && x > b.X_MIDDEN_END ? 0.45 : 0.85);
        samples.push({ x: x, y: y, z: z, halfW: halfW, color: colorAt(x, useCh) });
      }
      return samples;
    }

    // Stroomopwaarts tot de linker ingang van de Ω-meander (met extra fijne stappen bij de waterval!)
    const upSamples = createRangeSamples(xStart, xNeckL + 0.6, 128, false);
    // Stroomafwaarts vanaf de rechter uitgang van de Ω-meander tot de Noordzee
    const downSamples = createRangeSamples(xNeckR - 0.6, xEnd, 118, false);
    // Gekanaliseerde volledige rivier (ononderbroken)
    const chSamples = createRangeSamples(xStart, xEnd, 240, true);

    this._downBaseY = new Float32Array(downSamples.length);
    this._downX = new Float32Array(downSamples.length);
    for (let i = 0; i < downSamples.length; i++) {
      this._downBaseY[i] = downSamples[i].y;
      this._downX[i] = downSamples[i].x;
    }
    this._chBaseY = new Float32Array(chSamples.length);
    this._chX = new Float32Array(chSamples.length);
    for (let i = 0; i < chSamples.length; i++) {
      this._chBaseY[i] = chSamples[i].y;
      this._chX[i] = chSamples[i].x;
    }

    this.riverMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.24,
      bumpMap: this.flowBump,
      bumpScale: 0.20,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide
    });

    this.mainRiverUpMesh = new THREE.Mesh(buildRibbonGeometry(upSamples), this.riverMat);
    this.mainRiverUpMesh.receiveShadow = true;
    this.group.add(this.mainRiverUpMesh);

    this.mainRiverDownMesh = new THREE.Mesh(buildRibbonGeometry(downSamples), this.riverMat);
    this.mainRiverDownMesh.receiveShadow = true;
    this.group.add(this.mainRiverDownMesh);

    this.channelizedRiverMesh = new THREE.Mesh(buildRibbonGeometry(chSamples), this.riverMat);
    this.channelizedRiverMesh.receiveShadow = true;
    this.channelizedRiverMesh.visible = false;
    this.group.add(this.channelizedRiverMesh);
  };

  /**
   * Dynamische 3D Ω-meander:
   *  - meanderLoopMesh: stromende lus (fase 0 & 1)
   *  - meanderShortcutMesh: doorbraakgeul over de hals (fase 1 & 2)
   *  - oxbowMesh: afgesneden stilstaand hoefijzermeer (fase 2)
   *  - meanderPlugsGroup: 2 zand-/slibproppen in de mondingen (fase 1 -> 2)
   */
  RhineWaterSystem.prototype._buildDynamicMeanderWater = function () {
    const dm = this.terrain.dynamicMeander;
    if (!dm) return;

    const cFlow = new THREE.Color(0x1c668d);
    const cStill = new THREE.Color(0x1e585f);

    // 1. Volle stromende Ω-lus (fase 0 -> 1)
    const loopSamples = [];
    for (let i = 0; i < dm.loopPts.length; i++) {
      const p = dm.loopPts[i];
      loopSamples.push({
        x: p.x,
        y: dm.waterY + 0.05,
        z: p.z,
        halfW: dm.halfWidth + 0.85,
        color: cFlow
      });
    }
    this.meanderLoopMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.24,
      bumpMap: this.flowBump,
      bumpScale: 0.20,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide
    });
    this.meanderLoopMesh = new THREE.Mesh(buildRibbonGeometry(loopSamples), this.meanderLoopMat);
    this.meanderLoopMesh.receiveShadow = true;
    this.group.add(this.meanderLoopMesh);

    // 2. Doorbraakgeul over de hals x = xL .. xR (fase 1 -> 2)
    const scSamples = [];
    for (let i = 0; i <= 24; i++) {
      const u = i / 24;
      const x = N.lerp(dm.xL - 0.6, dm.xR + 0.6, u);
      const z = this.terrain.getMainRiverZ(x, false);
      const y = this.terrain.getRiverWaterY(x, false);
      const hw = this.terrain.getMainRiverHalfWidth(x, false) + 0.85;
      scSamples.push({ x: x, y: y, z: z, halfW: hw, color: cFlow });
    }
    this.meanderShortcutMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.24,
      bumpMap: this.flowBump,
      bumpScale: 0.20,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide
    });
    this.meanderShortcutMesh = new THREE.Mesh(buildRibbonGeometry(scSamples), this.meanderShortcutMat);
    this.meanderShortcutMesh.receiveShadow = true;
    this.meanderShortcutMesh.visible = false;
    this.group.add(this.meanderShortcutMesh);

    // 3. Afgesneden stilstaand hoefijzermeer (fase 2)
    const oxSamples = [];
    for (let i = 0; i < dm.oxbowArcPts.length; i++) {
      const u = i / (dm.oxbowArcPts.length - 1);
      const taper = Math.sin(u * Math.PI);
      const hw = dm.halfWidth * (0.48 + 0.68 * taper);
      oxSamples.push({
        x: dm.oxbowArcPts[i].x,
        y: dm.waterY - 0.06,
        z: dm.oxbowArcPts[i].z,
        halfW: hw,
        color: cStill
      });
    }
    this.oxbowMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.14,
      metalness: 0.22,
      transparent: true,
      opacity: 0.0,
      side: THREE.DoubleSide
    });
    this.oxbowMesh = new THREE.Mesh(buildRibbonGeometry(oxSamples), this.oxbowMat);
    this.oxbowMesh.receiveShadow = true;
    this.oxbowMesh.visible = false;
    this.group.add(this.oxbowMesh);

    // 4. Twee warme zand-/slibproppen in de afgesloten uiteinden (fase 1 -> 2)
    this.meanderPlugsGroup = new THREE.Group();
    const plugMat = new THREE.MeshStandardMaterial({ color: 0xdfb96d, roughness: 0.92 });
    const plugGeom = new THREE.CylinderGeometry(3.8, 5.2, 1.35, 14);
    const leftPlug = new THREE.Mesh(plugGeom, plugMat);
    leftPlug.position.set(dm.xL + 0.4, dm.waterY + 0.35, dm.zL - 7.8);
    leftPlug.scale.set(1.05, 1, 1.15);
    leftPlug.receiveShadow = true;
    this.meanderPlugsGroup.add(leftPlug);

    const rightPlug = new THREE.Mesh(plugGeom, plugMat);
    rightPlug.position.set(dm.xR - 0.4, dm.waterY + 0.35, dm.zR - 7.8);
    rightPlug.scale.set(1.05, 1, 1.15);
    rightPlug.receiveShadow = true;
    this.meanderPlugsGroup.add(rightPlug);

    this.meanderPlugsGroup.visible = false;
    this.group.add(this.meanderPlugsGroup);
  };

  /**
   * 3D-waterval bij Schaffhausen (Rheinfall):
   * - Overhangende harde kalksteen-laag
   * - Donkere uitgesleten ondermijningsholte in het zachte zandsteen eronder
   * - Gebogen, verticaal stromend schuimgordijn
   * - Bruisende schuimring & afgevallen rotsblokken in het kolkgat
   */
  RhineWaterSystem.prototype._buildWaterfall = function () {
    const wf = this.terrain.waterfall;
    if (!wf) return;

    const grp = new THREE.Group();
    const drop = Math.max(3.6, wf.topY - wf.botY);

    const hardRockMat = new THREE.MeshStandardMaterial({
      color: 0xa8a194,
      roughness: 0.89,
      flatShading: true
    });
    const darkRockMat = new THREE.MeshStandardMaterial({
      color: 0x8c8579,
      roughness: 0.92,
      flatShading: true
    });
    const mossyRockMat = new THREE.MeshStandardMaterial({
      color: 0x5b6b50,
      roughness: 0.93,
      flatShading: true
    });
    const softRockMat = new THREE.MeshStandardMaterial({
      color: 0x7d6143,
      roughness: 0.95,
      flatShading: true
    });
    const wetCaveMat = new THREE.MeshStandardMaterial({
      color: 0x2d2621,
      roughness: 0.98,
      flatShading: true
    });

    const rockGeom = new THREE.DodecahedronGeometry(1.0, 0);
    const softGeom = new THREE.DodecahedronGeometry(1.0, 0);

    function addRock(geom, mat, px, py, pz, sx, sy, sz, rx, ry, rz, cast) {
      const m = new THREE.Mesh(geom, mat);
      m.position.set(px, py, pz);
      m.scale.set(sx, sy, sz);
      m.rotation.set(rx, ry, rz);
      m.castShadow = cast !== false;
      m.receiveShadow = true;
      grp.add(m);
      return m;
    }

    // 1. Natuurlijke getrapte kalksteen-rotsrichels & flanken (i.p.v. betonnen U-dam)
    const ledgeRocks = [
      { dx: -1.6, dy: -0.95, dz: -5.8, sx: 3.1, sy: 1.5, sz: 2.6, mat: hardRockMat },
      { dx: -1.8, dy: -0.85, dz: -3.4, sx: 2.8, sy: 1.2, sz: 2.0, mat: darkRockMat },
      { dx: -1.5, dy: -0.92, dz: -1.2, sx: 2.6, sy: 1.05, sz: 1.8, mat: hardRockMat },
      { dx: -1.4, dy: -0.90, dz: 1.1, sx: 2.7, sy: 1.1, sz: 1.9, mat: darkRockMat },
      { dx: -1.7, dy: -0.88, dz: 3.5, sx: 2.8, sy: 1.25, sz: 2.0, mat: hardRockMat },
      { dx: -1.5, dy: -0.98, dz: 5.9, sx: 3.2, sy: 1.55, sz: 2.5, mat: hardRockMat },
      // Middenrotsje net als de beroemde rots in de Rheinfall
      { dx: 0.7, dy: -0.45, dz: -0.3, sx: 1.15, sy: 1.55, sz: 0.95, mat: darkRockMat },
      // Bemosste oeverrotsen aan beide flanken
      { dx: -2.4, dy: 0.35, dz: -6.8, sx: 2.9, sy: 1.75, sz: 2.6, mat: mossyRockMat },
      { dx: -2.2, dy: 0.40, dz: 6.9, sx: 3.0, sy: 1.85, sz: 2.7, mat: mossyRockMat },
      { dx: 0.4, dy: -drop * 0.55, dz: -5.6, sx: 2.6, sy: 1.8, sz: 2.2, mat: mossyRockMat },
      { dx: 0.5, dy: -drop * 0.52, dz: 5.7, sx: 2.7, sy: 1.9, sz: 2.3, mat: mossyRockMat },
      { dx: 2.2, dy: -drop * 0.72, dz: -5.2, sx: 2.1, sy: 1.35, sz: 1.9, mat: darkRockMat },
      { dx: 2.4, dy: -drop * 0.70, dz: 5.1, sx: 2.2, sy: 1.4, sz: 2.0, mat: darkRockMat }
    ];
    for (let i = 0; i < ledgeRocks.length; i++) {
      const r = ledgeRocks[i];
      addRock(
        rockGeom,
        r.mat,
        wf.x + r.dx,
        wf.topY + r.dy,
        wf.z + r.dz,
        r.sx,
        r.sy,
        r.sz,
        i * 0.37,
        i * 1.13,
        (i % 3) * 0.22
      );
    }

    // 2. Terugliggende zachte zandsteen-laag & donkere natte ondermijningsholte
    const softClusters = [
      { dx: -2.8, dz: -3.2, sx: 2.6, sy: drop * 0.48, sz: 2.8 },
      { dx: -2.9, dz: 0.0, sx: 2.7, sy: drop * 0.52, sz: 3.1 },
      { dx: -2.7, dz: 3.2, sx: 2.6, sy: drop * 0.46, sz: 2.7 }
    ];
    for (let i = 0; i < softClusters.length; i++) {
      const s = softClusters[i];
      addRock(
        softGeom,
        softRockMat,
        wf.x + s.dx,
        wf.botY + drop * 0.30,
        wf.z + s.dz,
        s.sx,
        s.sy,
        s.sz,
        0.2 + i * 0.4,
        i * 0.9,
        0.15
      );
    }
    addRock(rockGeom, wetCaveMat, wf.x - 1.1, wf.botY + drop * 0.28, wf.z - 1.6, 1.5, drop * 0.32, 2.2, 0.1, 0.4, 0.0, false);
    addRock(rockGeom, wetCaveMat, wf.x - 1.1, wf.botY + drop * 0.28, wf.z + 1.6, 1.5, drop * 0.32, 2.2, 0.2, 1.2, 0.0, false);

    // 3. Gebogen waterval-gordijn (parabolische boog van rand tot kolkgat)
    const segU = 14;
    const segV = 12;
    const positions = [];
    const uvs = [];
    const indices = [];
    const sheetHalfW = 3.6;

    for (let iv = 0; iv <= segV; iv++) {
      const v = iv / segV;
      const wx = wf.x + 0.1 + Math.pow(v, 0.72) * 2.65;
      const wy = N.lerp(wf.topY + 0.08, wf.botY - 0.25, v * v * 0.68 + v * 0.32);
      for (let iu = 0; iu <= segU; iu++) {
        const u = iu / segU;
        const wz = wf.z + (u - 0.5) * sheetHalfW * 2.0;
        const ripple = Math.sin(u * Math.PI * 5.5) * 0.22 * v + Math.cos(u * Math.PI * 3.0) * 0.16;
        positions.push(wx + ripple, wy, wz);
        uvs.push(u, 1.0 - v);
      }
    }

    const stride = segU + 1;
    for (let iv = 0; iv < segV; iv++) {
      for (let iu = 0; iu < segU; iu++) {
        const a = iv * stride + iu;
        const b = a + 1;
        const c = a + stride;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
    }

    const sheetGeom = new THREE.BufferGeometry();
    sheetGeom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    sheetGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    sheetGeom.setIndex(indices);
    sheetGeom.computeVertexNormals();

    const sheetMat = new THREE.MeshStandardMaterial({
      map: this.cascadeTex,
      roughness: 0.18,
      metalness: 0.12,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide
    });
    this.waterfallSheet = new THREE.Mesh(sheetGeom, sheetMat);
    grp.add(this.waterfallSheet);

    // 4. Organische schuimkopjes op de valrand (i.p.v. een rechte witte balk)
    const crestFoamMat = new THREE.MeshBasicMaterial({
      color: 0xf4fcff,
      transparent: true,
      opacity: 0.86
    });
    const puffGeom = new THREE.IcosahedronGeometry(0.55, 0);
    for (let i = 0; i < 11; i++) {
      const f = i / 10;
      const puff = new THREE.Mesh(puffGeom, crestFoamMat);
      puff.position.set(
        wf.x + 0.15 + Math.sin(i * 1.9) * 0.18,
        wf.topY + 0.08 + (i % 2) * 0.06,
        wf.z + (f - 0.5) * sheetHalfW * 1.92
      );
      puff.scale.set(0.85 + (i % 3) * 0.25, 0.36, 1.05 + (i % 2) * 0.32);
      puff.rotation.set(i * 0.5, i * 1.1, 0);
      grp.add(puff);
    }

    // 5. Dubbele pulserende schuimring in het kolkgat
    const foamGeom = new THREE.RingGeometry(0.9, 4.3, 28);
    foamGeom.rotateX(-Math.PI / 2);
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xeefaff,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    });
    this.waterfallFoamRing = new THREE.Mesh(foamGeom, foamMat);
    this.waterfallFoamRing.position.set(wf.poolX + 0.15, wf.botY + 0.16, wf.z);
    grp.add(this.waterfallFoamRing);

    const outerFoamGeom = new THREE.RingGeometry(2.6, 5.2, 28);
    outerFoamGeom.rotateX(-Math.PI / 2);
    const outerFoamMat = new THREE.MeshBasicMaterial({
      color: 0xdff4fc,
      transparent: true,
      opacity: 0.38,
      depthWrite: false
    });
    this.waterfallFoamOuter = new THREE.Mesh(outerFoamGeom, outerFoamMat);
    this.waterfallFoamOuter.position.set(wf.poolX + 0.35, wf.botY + 0.13, wf.z);
    grp.add(this.waterfallFoamOuter);

    // 6. Zachte opstijgende nevelwolkjes (sprites) in het kolkgat
    this.waterfallMist = [];
    if (this.textures && this.textures.softParticle) {
      for (let i = 0; i < 6; i++) {
        const spMat = new THREE.SpriteMaterial({
          map: this.textures.softParticle,
          color: 0xf4fbff,
          transparent: true,
          opacity: 0.34,
          depthWrite: false
        });
        const sp = new THREE.Sprite(spMat);
        const baseZ = wf.z + ((i / 5) - 0.5) * 6.2;
        const baseY = wf.botY + 1.0 + (i % 3) * 0.6;
        sp.position.set(wf.poolX + 0.15 + (i % 2) * 0.65, baseY, baseZ);
        const baseScale = 3.2 + (i % 3) * 0.9;
        sp.scale.set(baseScale, baseScale * 0.8, 1);
        grp.add(sp);
        this.waterfallMist.push({
          sprite: sp,
          baseY: baseY,
          baseScale: baseScale,
          phase: i * 1.15
        });
      }
    }

    // 7. Afgevallen rotsblokken in het kolkgat (door instorting van de overhang!)
    const blockCoords = [
      { dx: -1.1, dz: -2.5, sc: 0.95 },
      { dx: -0.3, dz: 2.1, sc: 1.1 },
      { dx: 1.7, dz: -3.1, sc: 0.78 },
      { dx: 1.5, dz: 3.1, sc: 0.85 },
      { dx: -0.9, dz: 0.4, sc: 0.72 }
    ];
    for (let i = 0; i < blockCoords.length; i++) {
      const bc = blockCoords[i];
      addRock(
        rockGeom,
        i % 2 === 0 ? hardRockMat : darkRockMat,
        wf.poolX + bc.dx,
        wf.botY - 0.08,
        wf.z + bc.dz,
        bc.sc * 1.25,
        bc.sc * 0.72,
        bc.sc,
        i * 0.9,
        i * 1.4,
        0.3
      );
    }

    this.waterfallGroup = grp;
    this.group.add(grp);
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

  RhineWaterSystem.prototype._buildNorthSea = function () {
    const b = this.terrain.bounds;
    const seaMinX = b.X_COAST - 8;
    const seaMaxX = b.X_MAX;
    const seaW = seaMaxX - seaMinX;
    const seaD = b.Z_MAX - b.Z_MIN;

    const topGeom = new THREE.PlaneGeometry(seaW, seaD, 36, 48);
    topGeom.rotateX(-Math.PI / 2);

    const pos = topGeom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cShallow = new THREE.Color(0x337b91);
    const cDeep = new THREE.Color(0x103a57);
    const cSilt = new THREE.Color(0x748978);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const wx = pos.getX(i) + (seaMinX + seaMaxX) * 0.5;
      const wz = pos.getZ(i);
      const coastX = this.terrain.getCoastlineX(wz);
      const distOut = N.clamp((wx - coastX) / 28.0, 0, 1);
      tmp.copy(cShallow).lerp(cDeep, Math.pow(distOut, 0.72));

      const plume = Math.exp(-Math.pow((wx - (coastX + 6)) / 14, 2)) * Math.exp(-Math.pow(wz / 38, 2));
      tmp.lerp(cSilt, plume * 0.42);

      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    topGeom.setAttribute('color', new THREE.BufferAttribute(cols, 3));

    const seaMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.15,
      metalness: 0.24,
      bumpMap: this.seaBump,
      bumpScale: 0.14,
      transparent: true,
      opacity: 0.86
    });

    this.seaSurface = new THREE.Mesh(topGeom, seaMat);
    this.seaSurface.position.set((seaMinX + seaMaxX) * 0.5, b.SEA_Y + 0.02, 0);
    this.seaSurface.receiveShadow = true;
    this.group.add(this.seaSurface);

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

    const rightPts = [];
    for (let i = 0; i <= 40; i++) {
      rightPts.push({ x: b.X_MAX, z: N.lerp(b.Z_MIN, b.Z_MAX, i / 40) });
    }
    buildSeaWall(rightPts);

    const frontStart = Math.max(seaMinX, this.terrain.getCoastlineX(b.Z_MAX) - 2);
    const frontPts = [];
    for (let i = 0; i <= 20; i++) {
      frontPts.push({ x: N.lerp(frontStart, b.X_MAX, i / 20), z: b.Z_MAX });
    }
    buildSeaWall(frontPts);

    const backStart = Math.max(seaMinX, this.terrain.getCoastlineX(b.Z_MIN) - 2);
    const backPts = [];
    for (let i = 0; i <= 20; i++) {
      backPts.push({ x: N.lerp(backStart, b.X_MAX, i / 20), z: b.Z_MIN });
    }
    buildSeaWall(backPts);
  };

  RhineWaterSystem.prototype._buildChannelizedSiltJet = function () {
    const geom = new THREE.PlaneGeometry(30, 19, 12, 8);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cSilt = new THREE.Color(0x9a835e);
    const cSea = new THREE.Color(0x2d6880);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const u = (lx + 15) / 30;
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

    const cDeep = new THREE.Color(0x165e85);
    const cShallow = new THREE.Color(0x3795bb);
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
      roughness: 0.14,
      metalness: 0.24,
      bumpMap: this.flowBump,
      bumpScale: 0.08,
      transparent: true,
      opacity: 0.94,
      side: THREE.DoubleSide
    });

    this.bodenseeMesh = new THREE.Mesh(geom, mat);
    this.bodenseeMesh.position.set(lk.cx, lk.waterY, lk.cz);
    this.bodenseeMesh.receiveShadow = true;
    this.group.add(this.bodenseeMesh);
  };

  RhineWaterSystem.prototype._buildIjsselmeer = function () {
    const lk = this.terrain.ijsselmeer;
    if (!lk || !this.deltaGroup) return;
    const geom = new THREE.CircleGeometry(1, 36);
    geom.rotateX(-Math.PI / 2);
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cDeep = new THREE.Color(0x1e617d);
    const cShallow = new THREE.Color(0x317b96);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const r = Math.min(1, Math.hypot(lx, lz));
      const ang = Math.atan2(lz, lx);
      const coastWobble = r > 0.01 ? 1.0 + 0.12 * Math.sin(ang * 3.0) + 0.08 * Math.cos(ang * 5.0) : 1.0;
      pos.setX(i, lx * lk.rx * coastWobble);
      pos.setZ(i, lz * lk.rz * coastWobble);
      tmp.copy(cDeep).lerp(cShallow, Math.pow(r, 1.3));
      cols[i * 3] = tmp.r;
      cols[i * 3 + 1] = tmp.g;
      cols[i * 3 + 2] = tmp.b;
    }
    geom.setAttribute('color', new THREE.BufferAttribute(cols, 3));
    geom.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.16,
      metalness: 0.22,
      bumpMap: this.seaBump,
      bumpScale: 0.09,
      transparent: true,
      opacity: 0.90,
      side: THREE.DoubleSide
    });

    this.ijsselmeerMesh = new THREE.Mesh(geom, mat);
    this.ijsselmeerMesh.position.set(lk.cx, lk.waterY, lk.cz);
    this.ijsselmeerMesh.receiveShadow = true;
    this.deltaGroup.add(this.ijsselmeerMesh);
  };

  RhineWaterSystem.prototype._buildSourceGlacier = function () {
    const geom = new THREE.PlaneGeometry(36, 19, 28, 16);
    geom.rotateX(-Math.PI / 2);

    const cx = this.terrain.bounds.X_SOURCE + 12.0;
    const cz = this.terrain.getMainRiverZ(this.terrain.bounds.X_SOURCE + 6, false) - 4.5;
    const pos = geom.attributes.position;
    const cols = new Float32Array(pos.count * 3);
    const cIce = new THREE.Color(0x8cc9e6);
    const cFirn = new THREE.Color(0xf5faff);
    const tmp = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const lx = pos.getX(i);
      const lz = pos.getZ(i);
      const u = (lx + 18) / 36;
      const curveZ = Math.sin(u * Math.PI * 1.15) * 3.2;
      const halfSpan = N.lerp(8.0, 3.8, Math.pow(u, 1.15));
      const dLat = Math.abs(lz - curveZ) / halfSpan;
      const endFade = (1.0 - N.smoothstep(0.84, 1.0, u)) * N.smoothstep(0.0, 0.12, u);
      const body = Math.max(0, 1.0 - dLat * dLat) * endFade;

      const flowRidge = Math.sin((lz - curveZ) * 2.1) * 0.16;
      const crevasse = Math.sin(u * 42.0 + Math.cos(lz * 0.6) * 1.4) * 0.14;
      const thick = body * (2.6 + flowRidge + crevasse);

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

    // Synchroniseer dynamische 3D-meander met terrein-blend
    this.setMeanderStage(this.terrain.meanderBlend);

    // Animeer stroming langs de rivier (sneller in gekanaliseerde modus!)
    const flowRate = this.channelized ? 0.38 : 0.25;
    this.flowBump.offset.x -= dt * flowRate;
    this.seaBump.offset.x += dt * 0.035;
    this.seaBump.offset.y += dt * 0.02;

    // Animeer waterval-gordijn & pulserend kolkgatschuim
    if (this.cascadeTex) {
      this.cascadeTex.offset.y += dt * 1.65;
    }
    if (this.waterfallFoamRing) {
      const s = 1.0 + Math.sin(this.time * 4.5) * 0.08;
      this.waterfallFoamRing.scale.set(s, s, 1);
      this.waterfallFoamRing.rotation.z += dt * 0.4;
    }
    if (this.waterfallFoamOuter) {
      const so = 1.0 + Math.cos(this.time * 3.1) * 0.10;
      this.waterfallFoamOuter.scale.set(so, so, 1);
      this.waterfallFoamOuter.rotation.z -= dt * 0.25;
    }
    if (this.waterfallMist) {
      for (let i = 0; i < this.waterfallMist.length; i++) {
        const ms = this.waterfallMist[i];
        const wave = Math.sin(this.time * 1.45 + ms.phase);
        ms.sprite.position.y = ms.baseY + (wave * 0.5 + 0.5) * 1.15;
        const sc = ms.baseScale * (0.92 + 0.18 * (wave * 0.5 + 0.5));
        ms.sprite.scale.set(sc, sc * 0.82, 1);
        ms.sprite.material.opacity = 0.24 + 0.14 * (0.5 - wave * 0.5);
      }
    }

    // Seizoensafhankelijk waterpeil in de benedenloop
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
      const activeMesh = this.channelized ? this.channelizedRiverMesh : this.mainRiverDownMesh;
      const baseYArr = this.channelized ? this._chBaseY : this._downBaseY;
      const xArr = this.channelized ? this._chX : this._downX;
      const pos = activeMesh.geometry.attributes.position;
      const b = this.terrain.bounds;
      for (let i = 0; i < baseYArr.length; i++) {
        const lowWeight = N.smoothstep(b.X_MIDDEN_END - 24, b.X_MIDDEN_END + 10, xArr[i]) * (1.0 - N.smoothstep(b.X_COAST - 6, b.X_MOUTH, xArr[i]));
        const newY = baseYArr[i] + this.waterLevelBoost * lowWeight;
        pos.setY(i * 2, newY);
        pos.setY(i * 2 + 1, newY);
      }
      pos.needsUpdate = true;
    }

    if (this.seaSurface) {
      this.seaSurface.position.y = this.terrain.bounds.SEA_Y + 0.02 + Math.sin(this.time * 1.4) * 0.035;
    }
  };

  global.RhineWaterSystem = RhineWaterSystem;
})(window);
