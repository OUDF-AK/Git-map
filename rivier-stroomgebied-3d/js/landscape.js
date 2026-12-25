/* ==========================================================================
   js/landscape.js — 3D-landschapsdetails langs het hele stroomgebied:
   - Alpiene naaldbomen & Duitse heuvelbossen (InstancedMesh)
   - Loofbomen langs rivierdal, hoefijzermeer en oeverwallen
   - Grove keien & grindblokken in het V-dal en op de puinwaaier
   - Nederlandse molens, dijkhuizen & riviervrachtschepen in de benedenloop
   - Zachte wolken boven de Zwitserse Alpen
   ========================================================================== */

(function (global) {
  'use strict';

  const N = global.RiverNoise;

  function RhineLandscape(scene, terrain, textures) {
    this.scene = scene;
    this.terrain = terrain;
    this.textures = textures;
    this.group = new THREE.Group();
    this.scene.add(this.group);

    this.time = 0;
    this.channelized = false;
    this.boats = [];
    this.channelBoats = [];
    this.windmillBlades = [];
    this.clouds = [];

    this.naturalLowlandGroup = new THREE.Group();
    this.group.add(this.naturalLowlandGroup);

    this.channelizedGroup = new THREE.Group();
    this.channelizedGroup.visible = false;
    this.group.add(this.channelizedGroup);

    this._buildForests();
    this._buildAlpineBoulders();
    this._buildHumanGeography();
    this._buildChannelizedWorks();
    this._buildRiverBarges();
    this._buildBodenseeBoat();
    this._buildAlpineClouds();
  }

  RhineLandscape.prototype.setChannelized = function (flag) {
    this.channelized = !!flag;
    this.naturalLowlandGroup.visible = !this.channelized;
    this.channelizedGroup.visible = this.channelized;
  };

  RhineLandscape.prototype._buildForests = function () {
    const rng = N.createRNG(42077);
    const coniferTransforms = [];
    const broadleafMidTransforms = [];
    const broadleafLowTransforms = [];
    const dummy = new THREE.Object3D();

    // Plaats bomen op realistische locaties (scheid benedenloop zodat kanalisatie die kan verbergen)
    let attempts = 0;
    while ((coniferTransforms.length < 400 || (broadleafMidTransforms.length + broadleafLowTransforms.length) < 240) && attempts < 6000) {
      attempts++;
      const x = N.lerp(-148, 144, rng());
      const z = N.lerp(-96, 96, rng());
      const s = this.terrain.sampleSurface(x, z, false);

      // Niet in rivier, hoefijzermeer, Bodensee, IJsselmeer, zandbank of zee
      if (s.inChannel > 0.08 || s.inOxbow > 0.08 || s.inLake > 0.05 || s.isPointBar > 0.15 || s.isCoastSand > 0.1) continue;
      if (s.y < 0.7 || s.y > 30.5) continue;
      if (x > s.coastX - 6) continue;

      const yDx = this.terrain.getElevationAt(x + 1.5, z, false);
      const yDz = this.terrain.getElevationAt(x, z + 1.5, false);
      const slope = Math.sqrt(Math.pow((yDx - s.y) / 1.5, 2) + Math.pow((yDz - s.y) / 1.5, 2));
      if (slope > 0.85) continue;

      const isConifer = x < 40 && (x < -56 || rng() < 0.65);
      if (isConifer && coniferTransforms.length < 400) {
        const sc = 0.65 + rng() * 0.65;
        dummy.position.set(x, s.y - 0.1, z);
        dummy.rotation.set(0, rng() * Math.PI * 2, 0);
        dummy.scale.set(sc, sc * (0.9 + rng() * 0.35), sc);
        dummy.updateMatrix();
        coniferTransforms.push(dummy.matrix.clone());
      } else if (!isConifer && x > -55 && (broadleafMidTransforms.length + broadleafLowTransforms.length) < 240) {
        if (x > 82 && rng() > 0.38) continue;
        const sc = 0.65 + rng() * 0.55;
        dummy.position.set(x, s.y - 0.08, z);
        dummy.rotation.set(0, rng() * Math.PI * 2, 0);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        if (x > 54) {
          broadleafLowTransforms.push(dummy.matrix.clone());
        } else {
          broadleafMidTransforms.push(dummy.matrix.clone());
        }
      }
    }

    // 1. Naaldbomen (kegelvormig donkergroen sparrenbos)
    const pineCrownGeom = new THREE.ConeGeometry(1.15, 3.6, 6);
    pineCrownGeom.translate(0, 2.3, 0);
    const pineMat = new THREE.MeshStandardMaterial({
      color: 0x2a4f34,
      roughness: 0.92,
      flatShading: true
    });
    const pineTrunkGeom = new THREE.CylinderGeometry(0.16, 0.22, 1.1, 5);
    pineTrunkGeom.translate(0, 0.55, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, roughness: 0.95 });

    const pineCrowns = new THREE.InstancedMesh(pineCrownGeom, pineMat, coniferTransforms.length);
    const pineTrunks = new THREE.InstancedMesh(pineTrunkGeom, trunkMat, coniferTransforms.length);
    const colTone = new THREE.Color();
    for (let i = 0; i < coniferTransforms.length; i++) {
      pineCrowns.setMatrixAt(i, coniferTransforms[i]);
      pineTrunks.setMatrixAt(i, coniferTransforms[i]);
      const shade = 0.84 + rng() * 0.32;
      colTone.setRGB(0.17 * shade, 0.32 * shade, 0.21 * shade);
      pineCrowns.setColorAt(i, colTone);
    }
    pineCrowns.castShadow = true;
    pineCrowns.receiveShadow = true;
    this.group.add(pineCrowns);
    this.group.add(pineTrunks);

    // 2. Loofbomen (rondere lichtgroene kruinen — middenloop altijd zichtbaar, benedenloop alleen in natuurlijke modus)
    const leafGeom = new THREE.IcosahedronGeometry(1.25, 0);
    leafGeom.translate(0, 2.1, 0);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x4b743f,
      roughness: 0.88,
      flatShading: true
    });

    function addBroadleafBatch(transforms, targetGroup) {
      if (!transforms.length) return;
      const crowns = new THREE.InstancedMesh(leafGeom, leafMat, transforms.length);
      const trunks = new THREE.InstancedMesh(pineTrunkGeom, trunkMat, transforms.length);
      for (let i = 0; i < transforms.length; i++) {
        crowns.setMatrixAt(i, transforms[i]);
        trunks.setMatrixAt(i, transforms[i]);
        const shade = 0.86 + rng() * 0.28;
        colTone.setRGB(0.30 * shade, 0.47 * shade, 0.25 * shade);
        crowns.setColorAt(i, colTone);
      }
      crowns.castShadow = true;
      crowns.receiveShadow = true;
      targetGroup.add(crowns);
      targetGroup.add(trunks);
    }

    addBroadleafBatch(broadleafMidTransforms, this.group);
    addBroadleafBatch(broadleafLowTransforms, this.naturalLowlandGroup);
  };

  /**
   * Grove keien en rotsblokken in het V-dal (bovenloop) en op de puinwaaier.
   */
  RhineLandscape.prototype._buildAlpineBoulders = function () {
    const rng = N.createRNG(88123);
    const mats = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < 85; i++) {
      // Cluster in het steile V-dal en op de puinwaaier (x = -144 .. -74)
      const x = N.lerp(-144, -74, rng());
      const rz = this.terrain.getMainRiverZ(x, false);
      const side = rng() > 0.5 ? 1 : -1;
      const spread = x > -96 ? 2.5 + rng() * 11.5 : 1.8 + rng() * 6.5;
      const z = rz + side * spread;
      const y = this.terrain.getElevationAt(x, z, false);

      const sc = (x < -98 ? 0.55 : 0.38) + rng() * 0.55;
      dummy.position.set(x, y - 0.12, z);
      dummy.rotation.set(rng() * 3, rng() * 3, rng() * 3);
      dummy.scale.set(sc * 1.25, sc * 0.72, sc);
      dummy.updateMatrix();
      mats.push(dummy.matrix.clone());
    }

    const geom = new THREE.DodecahedronGeometry(1.0, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0x7e7d78,
      roughness: 0.94,
      flatShading: true
    });
    const inst = new THREE.InstancedMesh(geom, mat, mats.length);
    for (let i = 0; i < mats.length; i++) {
      inst.setMatrixAt(i, mats[i]);
    }
    inst.castShadow = true;
    inst.receiveShadow = true;
    this.group.add(inst);
  };

  /**
   * Subtiele menselijke landschapselementen op maquetteschaal:
   * - Duitse burcht op een steile rotsbocht in de middenloop (Loreley-stijl)
   * - Kleine Nederlandse molens & boerderijen achter de winterdijk in de benedenloop
   */
  RhineLandscape.prototype._buildHumanGeography = function () {
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe4dccb, roughness: 0.85 });
    const roofMat = new THREE.MeshStandardMaterial({ color: 0x9b4d38, roughness: 0.82 });
    const darkRoofMat = new THREE.MeshStandardMaterial({ color: 0x454c54, roughness: 0.82 });
    const sailMat = new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.7, side: THREE.DoubleSide });

    // 1. Middeleeuwse Rijnburcht op de heuvel bij grote meander 2 (Loreley-stijl)
    const castleX = -28;
    const castleZ = this.terrain.getMainRiverZ(castleX, false) + 14.5;
    const castleY = this.terrain.getElevationAt(castleX, castleZ, false);
    const castle = new THREE.Group();
    castle.position.set(castleX, castleY - 0.2, castleZ);

    const keep = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 2.2), wallMat);
    keep.position.y = 1.4;
    keep.castShadow = true;
    castle.add(keep);

    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 4.2, 8), wallMat);
    tower.position.set(1.2, 2.1, -0.6);
    tower.castShadow = true;
    castle.add(tower);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 8), darkRoofMat);
    spire.position.set(1.2, 5.0, -0.6);
    castle.add(spire);
    this.group.add(castle);

    // 2. Nederlandse poldermolens in de ruime benedenloop (achter de winterdijken)
    const millSpots = [
      { x: 96, z: 32 },
      { x: 120, z: -34 },
      { x: 112, z: 44 },
      { x: 134, z: -26 }
    ];

    for (let i = 0; i < millSpots.length; i++) {
      const sp = millSpots[i];
      const y = this.terrain.getElevationAt(sp.x, sp.z);
      if (y < 0.4) continue;

      const mill = new THREE.Group();
      mill.position.set(sp.x, y - 0.1, sp.z);
      mill.rotation.y = 0.5 + i * 0.7;

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.92, 3.0, 8), wallMat);
      body.position.y = 1.5;
      body.castShadow = true;
      mill.add(body);

      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.68, 0.9, 8), darkRoofMat);
      cap.position.y = 3.4;
      mill.add(cap);

      const hub = new THREE.Group();
      hub.position.set(0, 2.85, 0.68);
      for (let b = 0; b < 4; b++) {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.1, 0.06), sailMat);
        blade.position.y = 1.05;
        const arm = new THREE.Group();
        arm.rotation.z = (b * Math.PI) / 2;
        arm.add(blade);
        hub.add(arm);
      }
      mill.add(hub);
      this.windmillBlades.push(hub);
      this.naturalLowlandGroup.add(mill);
    }

    // 3. Rijnsteden met warme terracotta-rode daken (InstancedMesh) + Dom van Keulen!
    const self = this;
    const cityClusters = [
      { name: 'Bazel',     x: -62, z: self.terrain.getMainRiverZ(-62, false) + 10.5, count: 14, spread: 7.5, lowland: false },
      { name: 'Mainz',     x: -47, z: self.terrain.getMainRiverZ(-47, false) + 12.0, count: 13, spread: 7.5, lowland: false },
      { name: 'Koblenz',   x: -34, z: self.terrain.getMainRiverZ(-34, false) - 12.0, count: 12, spread: 7.0, lowland: false },
      { name: 'Keulen',    x:  22, z: self.terrain.getMainRiverZ(22, false)  + 13.5, count: 18, spread: 9.5, lowland: false },
      { name: 'Ruhr',      x:  44, z: self.terrain.getMainRiverZ(44, false)  - 13.5, count: 14, spread: 8.5, lowland: false },
      { name: 'Arnhem',    x:  84, z: self.terrain.getMainRiverZ(84, false)  + 11.5, count: 12, spread: 7.5, lowland: true  },
      { name: 'Rotterdam', x: 138, z: self.terrain.getMainRiverZ(138, false) + 10.5, count: 16, spread: 9.0, lowland: true  }
    ];

    const rng = N.createRNG(9031);
    const midWalls = [];
    const midRoofs = [];
    const lowWalls = [];
    const lowRoofs = [];
    const dummy = new THREE.Object3D();

    for (let c = 0; c < cityClusters.length; c++) {
      const cl = cityClusters[c];
      let placed = 0;
      let tries = 0;
      while (placed < cl.count && tries < cl.count * 12) {
        tries++;
        const hx = cl.x + (rng() - 0.5) * cl.spread * 2.0;
        const hz = cl.z + (rng() - 0.5) * cl.spread * 1.7;
        if (hx < -150 || hx > 156 || hz < -92 || hz > 92) continue;
        const s = this.terrain.sampleSurface(hx, hz, false);
        if (s.inChannel > 0.05 || s.inOxbow > 0.05 || s.inLake > 0.05 || s.y < 0.6) continue;
        if (hx > s.coastX - 4) continue;

        const w = 1.05 + rng() * 0.95;
        const d = 0.85 + rng() * 0.65;
        const bh = 0.95 + rng() * 0.85;
        const rotY = rng() * Math.PI;

        dummy.position.set(hx, s.y + bh * 0.5 - 0.06, hz);
        dummy.rotation.set(0, rotY, 0);
        dummy.scale.set(w, bh, d);
        dummy.updateMatrix();
        const wallMatx = dummy.matrix.clone();

        const roofR = Math.max(w, d) * 0.82;
        const roofH = 0.72 + rng() * 0.25;
        dummy.position.set(hx, s.y + bh + roofH * 0.5 - 0.08, hz);
        dummy.rotation.set(0, rotY + Math.PI / 4, 0);
        dummy.scale.set(roofR, roofH, roofR);
        dummy.updateMatrix();
        const roofMatx = dummy.matrix.clone();

        if (cl.lowland) {
          lowWalls.push(wallMatx);
          lowRoofs.push(roofMatx);
        } else {
          midWalls.push(wallMatx);
          midRoofs.push(roofMatx);
        }
        placed++;
      }
    }

    const cityWallGeom = new THREE.BoxGeometry(1, 1, 1);
    const cityWallMat = new THREE.MeshStandardMaterial({ color: 0xf0e7d6, roughness: 0.84 });
    const cityRoofGeom = new THREE.ConeGeometry(1, 1, 4);
    // Wit basismateriaal zodat setColorAt de terracotta-tinten niet te donker vermenigvuldigt!
    const cityRoofMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.78 });
    const roofShades = [0xc8432b, 0xb83a24, 0xd45238, 0xa83825, 0xcf4a30];
    const tmpCol = new THREE.Color();

    function addCityBatch(walls, roofs, targetGroup) {
      if (!walls.length) return;
      const wInst = new THREE.InstancedMesh(cityWallGeom, cityWallMat, walls.length);
      const rInst = new THREE.InstancedMesh(cityRoofGeom, cityRoofMat, roofs.length);
      for (let i = 0; i < walls.length; i++) {
        wInst.setMatrixAt(i, walls[i]);
        rInst.setMatrixAt(i, roofs[i]);
        tmpCol.setHex(roofShades[i % roofShades.length]);
        rInst.setColorAt(i, tmpCol);
      }
      if (rInst.instanceColor) rInst.instanceColor.needsUpdate = true;
      wInst.castShadow = true;
      wInst.receiveShadow = true;
      rInst.castShadow = true;
      targetGroup.add(wInst);
      targetGroup.add(rInst);
    }

    addCityBatch(midWalls, midRoofs, this.group);
    addCityBatch(lowWalls, lowRoofs, this.naturalLowlandGroup);

    // Subtiel herkenningspunt: Dom van Keulen (dubbele spits) bij het stadscluster Keulen
    const domX = 22;
    const domZ = this.terrain.getMainRiverZ(domX, false) + 12.5;
    const domS = this.terrain.sampleSurface(domX, domZ, false);
    if (domS.y >= 0.6 && domS.inChannel < 0.05) {
      const cathedral = new THREE.Group();
      cathedral.position.set(domX, domS.y - 0.1, domZ);
      const stoneMat = new THREE.MeshStandardMaterial({ color: 0xcfc7b8, roughness: 0.85 });
      const nave = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.9, 3.6), stoneMat);
      nave.position.y = 0.95;
      nave.castShadow = true;
      cathedral.add(nave);
      for (let side = -1; side <= 1; side += 2) {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(0.65, 3.4, 0.65), stoneMat);
        tower.position.set(side * 0.55, 1.7, 1.55);
        tower.castShadow = true;
        cathedral.add(tower);
        const spire = new THREE.Mesh(new THREE.ConeGeometry(0.45, 2.2, 6), darkRoofMat);
        spire.position.set(side * 0.55, 4.5, 1.55);
        cathedral.add(spire);
      }
      this.group.add(cathedral);
    }
  };

  /**
   * Bouwt alle zichtbare elementen van een GEKANALISEERDE benedenloop:
   * - Betonnen kademuren & stenige kribben (normalisatie) langs de rechte vaargeul
   * - Stuw- & sluizencomplex met brugdek
   * - Intensieve bebouwing, havenloodsen & glastuinbouwkassen op het ingeklonken polderland
   * - Hoogwater-waarschuwingsstroken langs de smalle dijken bij piekafvoer
   */
  RhineLandscape.prototype._buildChannelizedWorks = function () {
    const grp = this.channelizedGroup;
    const concreteMat = new THREE.MeshStandardMaterial({ color: 0x8f9396, roughness: 0.86 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x6f7375, roughness: 0.92 });
    const steelMat = new THREE.MeshStandardMaterial({ color: 0x3b4954, roughness: 0.55, metalness: 0.35 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0xd9e6ea, roughness: 0.25, metalness: 0.2 });
    const brickMat = new THREE.MeshStandardMaterial({ color: 0x9b523d, roughness: 0.84 });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xe3dcd0, roughness: 0.84 });
    const roofSlateMat = new THREE.MeshStandardMaterial({ color: 0x454e56, roughness: 0.82 });

    const canalZ = 2.0;

    // 1. Strakke betonnen kademuren langs beide oevers van de gekanaliseerde Rijn (x = 62 .. 158)
    for (let side = -1; side <= 1; side += 2) {
      const quayZ = canalZ + side * 4.45;
      const quayGeom = new THREE.BoxGeometry(96, 2.4, 0.9);
      const quay = new THREE.Mesh(quayGeom, concreteMat);
      quay.position.set(110, 1.35, quayZ);
      quay.castShadow = true;
      quay.receiveShadow = true;
      grp.add(quay);

      // Verlengde havenhoofden / pieren bij de rechte monding in de Noordzee (Nieuwe Waterweg-stijl)
      const pier = new THREE.Mesh(new THREE.BoxGeometry(10, 1.5, 1.2), stoneMat);
      pier.position.set(163, 0.45, quayZ);
      pier.castShadow = true;
      grp.add(pier);
    }

    // 2. Kribben (groynes) langs beide oevers die het water in het midden versmallen voor diepgang
    const groyneXs = [68, 78, 88, 98, 112, 122, 132, 142, 150];
    for (let i = 0; i < groyneXs.length; i++) {
      const gx = groyneXs[i];
      const wy = this.terrain.getRiverWaterY(gx, true);
      for (let side = -1; side <= 1; side += 2) {
        const groyne = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.75, 1.95), stoneMat);
        groyne.position.set(gx, wy - 0.05, canalZ + side * 3.35);
        groyne.castShadow = true;
        grp.add(groyne);
      }
    }

    // 3. Stuw- & sluizencomplex bij x = 104
    const weirX = 104;
    const weirY = this.terrain.getRiverWaterY(weirX, true);
    const weirGroup = new THREE.Group();
    weirGroup.position.set(weirX, weirY, canalZ);

    // 3 betonnen pijlers + stalen stuwschuiven + brugdek
    const pierZs = [-3.9, 0.0, 3.9];
    for (let p = 0; p < pierZs.length; p++) {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.6, 0.9), concreteMat);
      pillar.position.set(0, 1.1, pierZs[p]);
      pillar.castShadow = true;
      weirGroup.add(pillar);
    }
    const gate = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.2, 7.4), steelMat);
    gate.position.set(0.2, 0.55, 0);
    weirGroup.add(gate);

    const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.4, 10.2), concreteMat);
    bridge.position.set(0, 2.95, 0);
    bridge.castShadow = true;
    weirGroup.add(bridge);
    grp.add(weirGroup);

    // 4. Hoogwater-risicomarkering langs de smalle dijkkruin (licht op bij hoog water in winter/voorjaar!)
    this.floodRiskMat = new THREE.MeshBasicMaterial({
      color: 0xd96b27,
      transparent: true,
      opacity: 0.15
    });
    for (let side = -1; side <= 1; side += 2) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(92, 0.22, 0.55), this.floodRiskMat);
      strip.position.set(109, 2.85, canalZ + side * 5.6);
      grp.add(strip);
    }

    // 5. Kassencomplexen (glastuinbouw) & strakke industrie/havenbebouwing op het ingeklonken polderland
    const greenhouses = [
      { x: 84, z: -24, w: 10.5, d: 6.5 },
      { x: 108, z: -26, w: 11.0, d: 7.0 },
      { x: 94, z: 26, w: 9.5, d: 6.5 },
      { x: 126, z: 28, w: 10.0, d: 6.5 }
    ];
    for (let i = 0; i < greenhouses.length; i++) {
      const gh = greenhouses[i];
      const gy = this.terrain.getElevationAt(gh.x, gh.z, true);
      const box = new THREE.Mesh(new THREE.BoxGeometry(gh.w, 1.1, gh.d), glassMat);
      box.position.set(gh.x, gy + 0.55, gh.z);
      box.castShadow = true;
      grp.add(box);
    }

    // Strakke haven- en stadsblokken vlak achter de gekanaliseerde dijken (kwetsbaar achter de dijk!)
    const urbanBlocks = [
      { x: 78, z: 16, w: 5.0, h: 1.8, d: 3.4, mat: brickMat },
      { x: 98, z: -15, w: 6.2, h: 2.0, d: 3.8, mat: wallMat },
      { x: 118, z: -17, w: 6.5, h: 2.2, d: 4.0, mat: concreteMat },
      { x: 132, z: -22, w: 6.0, h: 1.9, d: 3.8, mat: wallMat },
      { x: 124, z: 16, w: 7.2, h: 2.4, d: 4.2, mat: wallMat },
      { x: 142, z: 17, w: 6.2, h: 2.0, d: 3.6, mat: brickMat },
      { x: 144, z: -16, w: 5.8, h: 1.8, d: 3.6, mat: concreteMat }
    ];
    for (let i = 0; i < urbanBlocks.length; i++) {
      const ub = urbanBlocks[i];
      const uy = this.terrain.getElevationAt(ub.x, ub.z, true);
      const bMesh = new THREE.Mesh(new THREE.BoxGeometry(ub.w, ub.h, ub.d), ub.mat);
      bMesh.position.set(ub.x, uy + ub.h * 0.5, ub.z);
      bMesh.castShadow = true;
      grp.add(bMesh);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(ub.w + 0.2, 0.25, ub.d + 0.2), roofSlateMat);
      roof.position.set(ub.x, uy + ub.h + 0.12, ub.z);
      grp.add(roof);
    }

    // 6. Twee extra grote vrachtschepen op het gekanaliseerde traject (drukke binnenvaart!)
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x1d3140, roughness: 0.65 });
    const contMat = new THREE.MeshStandardMaterial({ color: 0xc25e3c, roughness: 0.75 });
    const cabMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7 });

    const extraConfigs = [
      { u: 0.76, dir: 1, speed: 0.015, offset: -1.1 },
      { u: 0.88, dir: -1, speed: 0.013, offset: 1.1 }
    ];
    for (let i = 0; i < extraConfigs.length; i++) {
      const cfg = extraConfigs[i];
      const bg = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.48, 0.95), hullMat);
      hull.position.y = 0.2;
      bg.add(hull);
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.45, 0.72), contMat);
      cargo.position.set(0.2, 0.58, 0);
      bg.add(cargo);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.65, 0.7), cabMat);
      cab.position.set(-1.1, 0.68, 0);
      bg.add(cab);
      grp.add(bg);
      this.channelBoats.push({ mesh: bg, u: cfg.u, dir: cfg.dir, speed: cfg.speed, offset: cfg.offset });
    }
  };

  /**
   * Kleine binnenvaartschepen die rustig over de bevaarbare midden- en benedenloop varen!
   */
  RhineLandscape.prototype._buildRiverBarges = function () {
    const hullMat = new THREE.MeshStandardMaterial({ color: 0x263844, roughness: 0.7 });
    const cargoMat = new THREE.MeshStandardMaterial({ color: 0xb56b45, roughness: 0.8 });
    const cabinMat = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.7 });

    const configs = [
      { u: 0.28, dir: 1, speed: 0.009, offset: 0.9 },
      { u: 0.52, dir: -1, speed: 0.008, offset: -1.0 },
      { u: 0.78, dir: 1, speed: 0.009, offset: 1.1 }
    ];

    for (let i = 0; i < configs.length; i++) {
      const cfg = configs[i];
      const grp = new THREE.Group();

      const hull = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.42, 0.78), hullMat);
      hull.position.y = 0.16;
      grp.add(hull);

      const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 0.58), cargoMat);
      cargo.position.set(0.15, 0.46, 0);
      grp.add(cargo);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.58), cabinMat);
      cabin.position.set(-0.85, 0.58, 0);
      grp.add(cabin);

      this.group.add(grp);
      this.boats.push({
        mesh: grp,
        u: cfg.u,
        dir: cfg.dir,
        speed: cfg.speed,
        offset: cfg.offset
      });
    }
  };

  /**
   * Rondvaartboot op het Bodenmeer (Bodensee).
   */
  RhineLandscape.prototype._buildBodenseeBoat = function () {
    const lk = this.terrain.bodensee;
    if (!lk) return;
    const grp = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.42, 0.95),
      new THREE.MeshStandardMaterial({ color: 0xf7f5ef, roughness: 0.45 })
    );
    hull.position.y = 0.2;
    grp.add(hull);
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 0.14, 0.98),
      new THREE.MeshStandardMaterial({ color: 0x1e4e6e, roughness: 0.5 })
    );
    stripe.position.y = 0.18;
    grp.add(stripe);
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.38, 0.72),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 })
    );
    deck.position.set(0.15, 0.56, 0);
    grp.add(deck);
    this.bodenseeBoat = grp;
    this.group.add(grp);
  };

  /**
   * Zachte witte wolken hoog boven de Zwitserse Alpen (symboliseren ook neerslag/voeding).
   */
  RhineLandscape.prototype._buildAlpineClouds = function () {
    const mat = new THREE.SpriteMaterial({
      map: this.textures.cloud,
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      depthWrite: false
    });

    const positions = [
      { x: -146, y: 74, z: -28, sc: 26 },
      { x: -124, y: 70, z: 24, sc: 22 },
      { x: -152, y: 78, z: 12, sc: 24 },
      { x: -104, y: 66, z: -40, sc: 20 }
    ];

    for (let i = 0; i < positions.length; i++) {
      const p = positions[i];
      const sp = new THREE.Sprite(mat.clone());
      sp.position.set(p.x, p.y, p.z);
      sp.scale.set(p.sc * 1.5, p.sc * 0.78, 1);
      this.group.add(sp);
      this.clouds.push({ sprite: sp, baseX: p.x, baseZ: p.z, phase: i * 1.7 });
    }
  };

  RhineLandscape.prototype.update = function (dt, monthFloat) {
    this.time += dt;

    // Draai Nederlandse windmolens rustig rond
    for (let i = 0; i < this.windmillBlades.length; i++) {
      this.windmillBlades[i].rotation.z -= dt * (1.2 + i * 0.15);
    }

    // Laat binnenvaartschepen varen (sneller en drukker bij kanalisatie!)
    const allBoats = this.channelized ? this.boats.concat(this.channelBoats) : this.boats;
    for (let i = 0; i < allBoats.length; i++) {
      const b = allBoats[i];
      const boost = this.channelized ? 1.35 : 1.0;
      b.u += dt * b.speed * boost * b.dir;
      if (b.u > 0.96) { b.u = 0.22; }
      if (b.u < 0.22) { b.u = 0.95; }

      const x = N.lerp(-64, 156, b.u);
      const z = this.terrain.getMainRiverZ(x) + b.offset;
      const y = this.terrain.getRiverWaterY(x) + 0.08;
      const slope = this.terrain.getMainRiverSlopeZ(x);
      const angle = Math.atan2(-slope, 1.0) + (b.dir < 0 ? Math.PI : 0);

      b.mesh.position.set(x, y, z);
      b.mesh.rotation.y = angle;
    }

    // Hoogwater-waarschuwing op de gekanaliseerde dijken reageert op seizoensafvoer!
    if (this.floodRiskMat && this.channelized && typeof monthFloat === 'number') {
      const months = global.RHINE_DATA.MONTHS;
      const mf = ((monthFloat % 12) + 12) % 12;
      const i0 = Math.floor(mf);
      const i1 = (i0 + 1) % 12;
      const wl = N.lerp(months[i0].waterLevel, months[i1].waterLevel, mf - i0);
      const risk = N.smoothstep(0.42, 0.85, wl);
      this.floodRiskMat.opacity = 0.14 + risk * (0.55 + Math.sin(this.time * 4.0) * 0.2);
    }

    // Rondvaartboot vaart rustig in een lus over het Bodenmeer
    if (this.bodenseeBoat && this.terrain.bodensee) {
      const lk = this.terrain.bodensee;
      const a = this.time * 0.22;
      const bx = lk.cx + Math.cos(a) * lk.rx * 0.56;
      const bz = lk.cz + Math.sin(a) * lk.rz * 0.46;
      const dx = -Math.sin(a) * lk.rx * 0.56;
      const dz = Math.cos(a) * lk.rz * 0.46;
      this.bodenseeBoat.position.set(bx, lk.waterY + 0.06, bz);
      this.bodenseeBoat.rotation.y = Math.atan2(-dz, dx);
    }

    // Zachte wolkbeweging boven de Alpen
    for (let i = 0; i < this.clouds.length; i++) {
      const c = this.clouds[i];
      c.sprite.position.x = c.baseX + Math.sin(this.time * 0.12 + c.phase) * 5.0;
      c.sprite.position.z = c.baseZ + Math.cos(this.time * 0.09 + c.phase) * 3.5;
    }
  };

  global.RhineLandscape = RhineLandscape;
})(window);
