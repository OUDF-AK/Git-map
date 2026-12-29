/* ==========================================================================
   js/processes.js — Educatieve 3D-visualisaties voor het Rijn-stroomgebied:
   1. Waterscheiding (amberkleurige 3D-kam rondom het hele stroomgebied)
   2. Zone-scheidingen (Bovenloop | Middenloop | Benedenloop) + randstroken
   3. Geanimeerde sediment- en waterstroomdeeltjes (500 stuks, volgen Ω-meander)
   4. Opstijgende nevel/waterdamp bij de waterval (Schaffhausen)
   5. Zijrivier-, meander-erosie-, doorbraak- & kanalisatiepijlen
   6. Live "Volg de Rijn" positiebaken gekoppeld aan de rivierschuif (0..1233 km)
   ========================================================================== */

(function (global) {
  'use strict';

  const N = global.RiverNoise;

  function createArrow3D(length, colorHex, opacity) {
    const grp = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      roughness: 0.42,
      metalness: 0.06,
      transparent: true,
      opacity: opacity,
      depthWrite: false
    });

    const shaftLen = length * 0.65;
    const headLen = length * 0.38;

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, shaftLen, 8),
      mat
    );
    shaft.rotation.z = -Math.PI / 2;
    shaft.position.x = -headLen * 0.45;
    grp.add(shaft);

    const head = new THREE.Mesh(
      new THREE.ConeGeometry(0.85, headLen, 10),
      mat
    );
    head.rotation.z = -Math.PI / 2;
    head.position.x = shaftLen * 0.5;
    grp.add(head);

    grp.userData.mat = mat;
    return grp;
  }

  function RhineProcesses(scene, terrain, textures) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.zonesGroup = new THREE.Group();
    this.group.add(this.zonesGroup);

    this.time = 0;
    this.zonesVisible = true;
    this.activeZone = 'all';
    this.activeHotspotId = null;

    this._buildZoneDividers();
    this._buildWatershedRidge();
    this._buildSedimentParticles();
    this._buildWaterfallMist();
    this._buildFlowArrows();
    this._buildJourneyBeacon();
  }

  RhineProcesses.prototype.setZonesVisible = function (flag) {
    this.zonesVisible = !!flag;
    this.zonesGroup.visible = this.zonesVisible;
  };

  RhineProcesses.prototype.setActiveZone = function (zoneKey) {
    this.activeZone = zoneKey || 'all';
    if (this.zoneStrips) {
      for (let key in this.zoneStrips) {
        if (!Object.prototype.hasOwnProperty.call(this.zoneStrips, key)) continue;
        const mat = this.zoneStrips[key].material;
        const isFocused = this.activeZone === 'all' || this.activeZone === key;
        mat.opacity = isFocused ? 0.92 : 0.28;
      }
    }
    this._updateWatershedOpacity();
  };

  RhineProcesses.prototype.setActiveHotspot = function (id) {
    this.activeHotspotId = id || null;
    this._updateWatershedOpacity();
  };

  RhineProcesses.prototype._updateWatershedOpacity = function () {
    if (!this.watershedMeshes) return;
    const strong = this.activeZone === 'all' || this.activeHotspotId === 'waterscheiding';
    const op = strong ? 0.88 : 0.36;
    for (let i = 0; i < this.watershedMeshes.length; i++) {
      this.watershedMeshes[i].material.opacity = op;
    }
  };

  RhineProcesses.prototype._buildWatershedRidge = function () {
    const b = this.terrain.bounds;
    const self = this;
    this.watershedMeshes = [];

    const ridgeMat = new THREE.MeshBasicMaterial({
      color: 0xd97706,
      transparent: true,
      opacity: 0.72
    });

    function addCrest(pts) {
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeom = new THREE.TubeGeometry(curve, 68, 0.48, 5, false);
      const mesh = new THREE.Mesh(tubeGeom, ridgeMat.clone());
      self.zonesGroup.add(mesh);
      self.watershedMeshes.push(mesh);
    }

    const xEnd = b.X_MIDDEN_END + 14;
    const steps = 54;
    const northPts = [];
    const southPts = [];

    for (let i = 0; i <= steps; i++) {
      const x = N.lerp(b.X_SOURCE, xEnd, i / steps);
      const zn = self.terrain.getWatershedZ(x, -1);
      const zs = self.terrain.getWatershedZ(x, +1);
      northPts.push(new THREE.Vector3(x, self.terrain.getElevationAt(x, zn, false) + 0.85, zn));
      southPts.push(new THREE.Vector3(x, self.terrain.getElevationAt(x, zs, false) + 0.85, zs));
    }

    addCrest(northPts);
    addCrest(southPts);

    const backPts = [];
    const zBackStart = self.terrain.getWatershedZ(b.X_SOURCE, -1);
    const zBackEnd = self.terrain.getWatershedZ(b.X_SOURCE, +1);
    for (let i = 0; i <= 28; i++) {
      const z = N.lerp(zBackStart, zBackEnd, i / 28);
      backPts.push(new THREE.Vector3(b.X_SOURCE - 1, self.terrain.getElevationAt(b.X_SOURCE - 1, z, false) + 0.9, z));
    }
    addCrest(backPts);
    this._updateWatershedOpacity();
  };

  RhineProcesses.prototype._buildZoneDividers = function () {
    const b = this.terrain.bounds;
    const self = this;

    function buildDividerLine(xPos) {
      const pts = [];
      const zStart = self.terrain.getWatershedZ(xPos, -1);
      const zEnd = self.terrain.getWatershedZ(xPos, +1);
      for (let i = 0; i <= 40; i++) {
        const z = N.lerp(zStart, zEnd, i / 40);
        const y = self.terrain.getElevationAt(xPos, z) + 0.65;
        pts.push(new THREE.Vector3(xPos, y, z));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const tubeGeom = new THREE.TubeGeometry(curve, 64, 0.38, 5, false);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xfaf9f5,
        transparent: true,
        opacity: 0.72
      });
      const mesh = new THREE.Mesh(tubeGeom, mat);
      self.zonesGroup.add(mesh);
    }

    buildDividerLine(b.X_BOVEN_END);
    buildDividerLine(b.X_MIDDEN_END);

    this.zoneStrips = {};
    const strips = [
      { key: 'bovenloop',   x0: b.X_MIN,        x1: b.X_BOVEN_END,  color: 0x2e6485 },
      { key: 'middenloop',  x0: b.X_BOVEN_END,  x1: b.X_MIDDEN_END, color: 0x214037 },
      { key: 'benedenloop', x0: b.X_MIDDEN_END, x1: b.X_MAX,        color: 0xb08f56 }
    ];

    for (let i = 0; i < strips.length; i++) {
      const st = strips[i];
      const w = st.x1 - st.x0 - 0.8;
      const geom = new THREE.BoxGeometry(w, 1.35, 0.55);
      const mat = new THREE.MeshBasicMaterial({
        color: st.color,
        transparent: true,
        opacity: 0.92
      });
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set((st.x0 + st.x1) * 0.5, b.BASE_Y - 1.7, b.Z_MAX + 2.35);
      this.zonesGroup.add(mesh);
      this.zoneStrips[st.key] = mesh;
    }
  };

  RhineProcesses.prototype._buildSedimentParticles = function () {
    const count = 500;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const meta = [];
    const rng = N.createRNG(55123);

    for (let i = 0; i < count; i++) {
      const r = rng();
      let mode = 'main';
      let branchIdx = 0;
      if (r > 0.70 && r <= 0.88) {
        mode = 'trib';
        branchIdx = Math.floor(rng() * this.terrain.tributaries.length);
      } else if (r > 0.88) {
        mode = 'delta';
        branchIdx = Math.floor(rng() * this.terrain.deltaBranches.length);
      }

      meta.push({
        mode: mode,
        branchIdx: branchIdx,
        u: rng(),
        lateral: (rng() - 0.5) * 1.45,
        speedScale: 0.8 + rng() * 0.45
      });
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(col, 3));

    const mat = new THREE.PointsMaterial({
      size: 2.35,
      map: this.textures.softParticle,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      sizeAttenuation: true
    });

    this.sedParticles = new THREE.Points(geom, mat);
    this.sedParticles.frustumCulled = false;
    this.sedMeta = meta;
    this.group.add(this.sedParticles);
  };

  /**
   * Opstijgende nevel / opspattend schuim bij het kolkgat van de waterval (Schaffhausen).
   */
  RhineProcesses.prototype._buildWaterfallMist = function () {
    const wf = this.terrain.waterfall;
    if (!wf) return;
    const count = 48;
    const pos = new Float32Array(count * 3);
    const meta = [];
    const rng = N.createRNG(31415);

    for (let i = 0; i < count; i++) {
      meta.push({
        phase: rng(),
        ox: (rng() - 0.5) * 3.8,
        oz: (rng() - 0.5) * 6.8,
        speed: 0.45 + rng() * 0.55
      });
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const mat = new THREE.PointsMaterial({
      size: 3.6,
      color: 0xf4fcff,
      map: this.textures.softParticle,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      sizeAttenuation: true
    });

    this.waterfallMist = new THREE.Points(geom, mat);
    this.waterfallMist.frustumCulled = false;
    this.mistMeta = meta;
    this.group.add(this.waterfallMist);
  };

  RhineProcesses.prototype._buildFlowArrows = function () {
    this.tribArrows = [];
    const tribs = this.terrain.tributaries;
    for (let t = 0; t < tribs.length; t++) {
      for (let k = 0; k < 2; k++) {
        const arrow = createArrow3D(6.5, 0x3b8fb3, 0.82);
        this.zonesGroup.add(arrow);
        this.tribArrows.push({
          mesh: arrow,
          trib: tribs[t],
          phase: k * 0.5 + t * 0.17
        });
      }
    }

    // Meander-erosiepijlen bij de twee vaste grote buitenbochten (Loreley x=-16 en Keulen x=+68)
    this.meanderErosionArrows = [
      { x: -16, side: +1, rotY: -Math.PI * 0.5, mesh: createArrow3D(8.0, 0xc96444, 0.88) },
      { x:  68, side: +1, rotY: -Math.PI * 0.5, mesh: createArrow3D(8.0, 0xc96444, 0.88) }
    ];
    for (let i = 0; i < this.meanderErosionArrows.length; i++) {
      const ma = this.meanderErosionArrows[i];
      const mz = this.terrain.getMainRiverZ(ma.x, false);
      const my = this.terrain.getRiverWaterY(ma.x, false) + 2.0;
      ma.mesh.position.set(ma.x, my, mz + ma.side * 3.8);
      ma.mesh.rotation.y = ma.rotY;
      this.zonesGroup.add(ma.mesh);
    }

    // Dynamische pijlen bij de Ω-meander (x = 26)
    const dm = this.terrain.dynamicMeander;
    this.meanderLoopArrows = [];
    this.meanderNeckArrows = [];
    this.meanderShortcutArrows = [];
    if (dm) {
      for (let k = 0; k < 3; k++) {
        const arr = createArrow3D(6.2, 0x1e6e94, 0.85);
        this.group.add(arr);
        this.meanderLoopArrows.push({ mesh: arr, phase: k / 3 });
      }
      // Rode erosiepijlen op de smalle meanderhals in fase 0
      const neckL = createArrow3D(6.5, 0xb91c1c, 0.85);
      neckL.position.set(dm.xL + 2.5, dm.waterY + 2.2, dm.zL - 6.0);
      neckL.rotation.y = 0; // duwt naar +X
      this.group.add(neckL);
      const neckR = createArrow3D(6.5, 0xb91c1c, 0.85);
      neckR.position.set(dm.xR - 2.5, dm.waterY + 2.2, dm.zR - 6.0);
      neckR.rotation.y = Math.PI; // duwt naar -X
      this.group.add(neckR);
      this.meanderNeckArrows.push(neckL, neckR);

      // Doorbraak-stroompijlen recht door de hals in fase 1 & 2
      for (let k = 0; k < 2; k++) {
        const arr = createArrow3D(6.5, 0x0f766e, 0.88);
        arr.visible = false;
        this.group.add(arr);
        this.meanderShortcutArrows.push({ mesh: arr, phase: k * 0.5 });
      }
    }

    // Snelle afvoerpijlen in de gekanaliseerde benedenloop (x = 98..220)
    this.canalArrows = [];
    for (let k = 0; k < 3; k++) {
      const arr = createArrow3D(8.0, 0xd96b27, 0.88);
      arr.visible = false;
      this.group.add(arr);
      this.canalArrows.push({ mesh: arr, phase: k / 3 });
    }
  };

  RhineProcesses.prototype._buildJourneyBeacon = function () {
    const grp = new THREE.Group();

    const ringGeom = new THREE.RingGeometry(2.0, 3.1, 24);
    ringGeom.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf6f4ee,
      transparent: true,
      opacity: 0.88,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.position.y = 0.55;
    grp.add(ring);

    const pinGeom = new THREE.SphereGeometry(1.45, 16, 12);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xc9b28a,
      emissive: 0x214037,
      emissiveIntensity: 0.45,
      roughness: 0.25
    });
    const pin = new THREE.Mesh(pinGeom, pinMat);
    pin.position.y = 3.2;
    grp.add(pin);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 2.8, 8),
      new THREE.MeshBasicMaterial({ color: 0xf6f4ee })
    );
    stem.position.y = 1.6;
    grp.add(stem);

    this.beaconRing = ring;
    this.beaconPin = pin;
    this.beaconGroup = grp;
    this.group.add(grp);
  };

  RhineProcesses.prototype.update = function (dt, riverProgress, showBeacon) {
    this.time += dt;
    const b = this.terrain.bounds;
    const dm = this.terrain.dynamicMeander;
    const mBlend = this.terrain.meanderBlend;
    const isCh = this.terrain.channelized;

    // 1. Sediment- en waterstroomdeeltjes
    const pos = this.sedParticles.geometry.attributes.position.array;
    const col = this.sedParticles.geometry.attributes.color.array;
    const meta = this.sedMeta;

    for (let i = 0; i < meta.length; i++) {
      const m = meta[i];

      if (m.mode === 'main') {
        const zoneSpeed = m.u < 0.26 ? 0.072 : (m.u < 0.70 ? 0.044 : (isCh ? 0.068 : 0.025));
        m.u = (((m.u + dt * zoneSpeed * m.speedScale) % 1.0) + 1.0) % 1.0;

        const maxX = isCh ? b.X_MAX - 6 : b.X_COAST + 22;
        const x = N.lerp(b.X_SOURCE + 1, maxX, m.u);
        const halfW = this.terrain.getMainRiverHalfWidth(Math.min(x, b.X_MOUTH));
        const spread = x > b.X_COAST + 2 ? (x - (b.X_COAST + 2)) * (isCh ? 0.32 : 0.75) : 0;

        let px = x;
        let pz = this.terrain.getMainRiverZ(Math.min(x, b.X_MOUTH)) + m.lateral * (halfW * 0.65 + spread);
        let py = this.terrain.getRiverWaterY(x) + 0.42;

        // Laat hoofdrivier-deeltjes in fase 0 door de Ω-lus stromen!
        if (!isCh && dm && mBlend < 0.75 && x > dm.xL && x < dm.xR) {
          const lu = (x - dm.xL) / (dm.xR - dm.xL);
          const idxF = lu * (dm.loopPts.length - 1);
          const i0 = N.clamp(Math.floor(idxF), 0, dm.loopPts.length - 2);
          const f = idxF - i0;
          px = N.lerp(dm.loopPts[i0].x, dm.loopPts[i0 + 1].x, f);
          pz = N.lerp(dm.loopPts[i0].z, dm.loopPts[i0 + 1].z, f) + m.lateral * 1.4;
          py = dm.waterY + 0.42;
        }

        pos[i * 3] = px;
        pos[i * 3 + 1] = py;
        pos[i * 3 + 2] = pz;

        if (x < b.X_BOVEN_END) {
          col[i * 3] = 0.88; col[i * 3 + 1] = 0.94; col[i * 3 + 2] = 0.98;
        } else if (x < b.X_MIDDEN_END) {
          col[i * 3] = 0.86; col[i * 3 + 1] = 0.78; col[i * 3 + 2] = 0.58;
        } else {
          col[i * 3] = 0.78; col[i * 3 + 1] = 0.66; col[i * 3 + 2] = 0.46;
        }
      } else if (m.mode === 'trib') {
        const trib = this.terrain.tributaries[m.branchIdx];
        m.u = (((m.u + dt * 0.14 * m.speedScale) % 1.0) + 1.0) % 1.0;
        const idxF = m.u * (trib.pts.length - 1);
        const i0 = N.clamp(Math.floor(idxF), 0, trib.pts.length - 1);
        const i1 = Math.min(trib.pts.length - 1, i0 + 1);
        const f = idxF - i0;
        pos[i * 3] = N.lerp(trib.pts[i0].x, trib.pts[i1].x, f);
        pos[i * 3 + 1] = N.lerp(trib.startY, trib.endY, Math.pow(m.u, 0.85)) + 0.4;
        pos[i * 3 + 2] = N.lerp(trib.pts[i0].z, trib.pts[i1].z, f) + m.lateral * 0.7;
        col[i * 3] = 0.75; col[i * 3 + 1] = 0.90; col[i * 3 + 2] = 0.96;
      } else if (isCh) {
        m.u = (((m.u + dt * 0.16 * m.speedScale) % 1.0) + 1.0) % 1.0;
        const x = N.lerp(b.X_MIDDEN_END + 4, b.X_MAX - 6, m.u);
        const spread = x > b.X_COAST + 4 ? (x - (b.X_COAST + 4)) * 0.35 : 0;
        pos[i * 3] = x;
        pos[i * 3 + 1] = this.terrain.getRiverWaterY(x, true) + 0.42;
        pos[i * 3 + 2] = this.terrain.getMainRiverZ(Math.min(x, b.X_MOUTH), true) + m.lateral * (1.8 + spread);
        col[i * 3] = 0.82; col[i * 3 + 1] = 0.68; col[i * 3 + 2] = 0.46;
      } else {
        const br = this.terrain.deltaBranches[m.branchIdx];
        m.u = (((m.u + dt * 0.08 * m.speedScale) % 1.0) + 1.0) % 1.0;
        const idxF = m.u * (br.pts.length - 1);
        const i0 = N.clamp(Math.floor(idxF), 0, br.pts.length - 1);
        const i1 = Math.min(br.pts.length - 1, i0 + 1);
        const f = idxF - i0;
        const x = N.lerp(br.pts[i0].x, br.pts[i1].x, f);
        pos[i * 3] = x;
        pos[i * 3 + 1] = this.terrain.getRiverWaterY(x) + 0.36;
        pos[i * 3 + 2] = N.lerp(br.pts[i0].z, br.pts[i1].z, f) + m.lateral * 1.1;
        col[i * 3] = 0.80; col[i * 3 + 1] = 0.69; col[i * 3 + 2] = 0.48;
      }
    }

    this.sedParticles.geometry.attributes.position.needsUpdate = true;
    this.sedParticles.geometry.attributes.color.needsUpdate = true;

    // 2. Waterval-nevel / opspattend schuim bij Schaffhausen
    if (this.waterfallMist && this.terrain.waterfall) {
      const wf = this.terrain.waterfall;
      const mPos = this.waterfallMist.geometry.attributes.position.array;
      for (let i = 0; i < this.mistMeta.length; i++) {
        const mm = this.mistMeta[i];
        mm.phase = (mm.phase + dt * mm.speed) % 1.0;
        const lift = mm.phase * 4.2;
        const driftX = mm.phase * 2.2;
        mPos[i * 3] = wf.poolX + mm.ox * 0.7 + driftX;
        mPos[i * 3 + 1] = wf.botY + 0.3 + lift;
        mPos[i * 3 + 2] = wf.z + mm.oz * (0.85 + mm.phase * 0.3);
      }
      this.waterfallMist.geometry.attributes.position.needsUpdate = true;
    }

    // 3. Zijrivier- & meanderpijlen
    if (this.zonesVisible) {
      for (let i = 0; i < this.tribArrows.length; i++) {
        const a = this.tribArrows[i];
        const u = (((a.phase + this.time * 0.14) % 1.0) + 1.0) % 1.0;
        const pts = a.trib.pts;
        const idxF = u * (pts.length - 1);
        const i0 = N.clamp(Math.floor(idxF), 0, pts.length - 1);
        const i1 = Math.min(pts.length - 1, i0 + 1);
        const f = idxF - i0;

        a.mesh.position.set(
          N.lerp(pts[i0].x, pts[i1].x, f),
          N.lerp(a.trib.startY, a.trib.endY, Math.pow(u, 0.85)) + 1.8,
          N.lerp(pts[i0].z, pts[i1].z, f)
        );
        a.mesh.rotation.y = Math.atan2(-(pts[i1].z - pts[i0].z), pts[i1].x - pts[i0].x);
        a.mesh.userData.mat.opacity = 0.85 * Math.sin(u * Math.PI);
      }

      const pulse = Math.sin(this.time * 3.2) * 0.85;
      const highlightMeander = this.activeZone === 'middenloop' || this.activeHotspotId === 'meander';
      for (let i = 0; i < this.meanderErosionArrows.length; i++) {
        const ma = this.meanderErosionArrows[i];
        const mz = this.terrain.getMainRiverZ(ma.x, false);
        ma.mesh.position.z = mz + ma.side * (3.8 + pulse);
        ma.mesh.userData.mat.opacity = highlightMeander ? 0.95 : 0.50;
      }
    }

    // Dynamische pijlen rond de Ω-meander (hals-erosie in fase 0, doorbraak in fase 1-2)
    if (dm && !isCh) {
      const showLoop = mBlend < 1.1;
      for (let i = 0; i < this.meanderLoopArrows.length; i++) {
        const la = this.meanderLoopArrows[i];
        la.mesh.visible = showLoop && this.zonesVisible;
        if (!la.mesh.visible) continue;
        const u = (((la.phase + this.time * 0.16) % 1.0) + 1.0) % 1.0;
        const idxF = u * (dm.loopPts.length - 1);
        const i0 = N.clamp(Math.floor(idxF), 0, dm.loopPts.length - 2);
        const f = idxF - i0;
        const p0 = dm.loopPts[i0];
        const p1 = dm.loopPts[i0 + 1];
        la.mesh.position.set(N.lerp(p0.x, p1.x, f), dm.waterY + 1.9, N.lerp(p0.z, p1.z, f));
        la.mesh.rotation.y = Math.atan2(-(p1.z - p0.z), p1.x - p0.x);
        la.mesh.userData.mat.opacity = 0.82 * Math.sin(u * Math.PI) * (1.0 - N.smoothstep(0.6, 1.1, mBlend));
      }

      const showNeck = mBlend < 0.85 && this.zonesVisible;
      const neckPulse = Math.sin(this.time * 3.8) * 1.1;
      if (this.meanderNeckArrows.length === 2) {
        this.meanderNeckArrows[0].visible = showNeck;
        this.meanderNeckArrows[1].visible = showNeck;
        if (showNeck) {
          this.meanderNeckArrows[0].position.x = dm.xL + 2.5 + neckPulse;
          this.meanderNeckArrows[1].position.x = dm.xR - 2.5 - neckPulse;
          const nOp = 0.88 * (1.0 - N.smoothstep(0.35, 0.85, mBlend));
          this.meanderNeckArrows[0].userData.mat.opacity = nOp;
          this.meanderNeckArrows[1].userData.mat.opacity = nOp;
        }
      }

      const showShortcut = mBlend > 0.45 && this.zonesVisible;
      for (let i = 0; i < this.meanderShortcutArrows.length; i++) {
        const sa = this.meanderShortcutArrows[i];
        sa.mesh.visible = showShortcut;
        if (!showShortcut) continue;
        const u = (((sa.phase + this.time * 0.25) % 1.0) + 1.0) % 1.0;
        const sx = N.lerp(dm.xL - 2, dm.xR + 2, u);
        sa.mesh.position.set(sx, dm.waterY + 1.95, this.terrain.getMainRiverZ(sx, false));
        sa.mesh.rotation.y = 0;
        sa.mesh.userData.mat.opacity = 0.88 * Math.sin(u * Math.PI) * N.smoothstep(0.45, 0.95, mBlend);
      }
    }

    // Snelle afvoerpijlen in gekanaliseerde benedenloop
    if (this.canalArrows) {
      const showCanal = isCh && this.zonesVisible;
      for (let i = 0; i < this.canalArrows.length; i++) {
        const ca = this.canalArrows[i];
        ca.mesh.visible = showCanal;
        if (!showCanal) continue;
        const u = (((ca.phase + this.time * 0.22) % 1.0) + 1.0) % 1.0;
        const x = N.lerp(98, 220, u);
        const y = this.terrain.getRiverWaterY(Math.min(x, b.X_MOUTH - 2), true) + 2.2;
        ca.mesh.position.set(x, y, 2.0);
        ca.mesh.rotation.y = 0;
        ca.mesh.userData.mat.opacity = 0.85 * Math.sin(u * Math.PI);
      }
    }

    // 4. "Volg de Rijn" positiebaken
    this.beaconGroup.visible = !!showBeacon;
    if (this.beaconGroup.visible) {
      const x = N.lerp(b.X_SOURCE, b.X_MOUTH, N.clamp(riverProgress, 0, 1));
      const z = this.terrain.getMainRiverZ(x);
      const y = this.terrain.getRiverWaterY(x);
      this.beaconGroup.position.set(x, y, z);
      const s = 1.0 + Math.sin(this.time * 4.0) * 0.14;
      this.beaconRing.scale.set(s, s, 1);
      this.beaconPin.position.y = 3.2 + Math.sin(this.time * 3.0) * 0.35;
    }
  };

  global.RhineProcesses = RhineProcesses;
})(window);
