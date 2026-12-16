/* 3D Scene Builder & Real-Time 3-Phase Waterfall Morphing Engine (Three.js r147) */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  const P = RS.Profile;

  // Bouw een waterdichte geëxtrudeerde 3D-mesh vanuit een 2D (x,y) polygoon over [zMin, zMax]
  // met stabiele wereld-UVs op voor- en achterkant zodat gesteentelagen nooit uitrekken.
  function buildExtrudedPolygonGeometry(poly, zMin, zMax, uvScaleX, uvScaleY) {
    const sx = uvScaleX || 0.08;
    const sy = uvScaleY || 0.14;
    const n = poly.length;
    if (n < 3) return new THREE.BufferGeometry();

    // Zorg voor consistente CCW-winding voor triangulatie
    let area = 0;
    for (let i = 0; i < n; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % n];
      area += a.x * b.y - b.x * a.y;
    }
    const pts = area < 0 ? poly.slice().reverse() : poly.slice();

    const contour = pts.map((p) => new THREE.Vector2(p.x, p.y));
    const faces = THREE.ShapeUtils.triangulateShape(contour, []);

    const positions = [];
    const normals = [];
    const uvs = [];

    function pushVert(x, y, z, nx, ny, nz, u, v) {
      positions.push(x, y, z);
      normals.push(nx, ny, nz);
      uvs.push(u, v);
    }

    // Voorkant (z = zMax, normaal +Z)
    for (let i = 0; i < faces.length; i++) {
      const f = faces[i];
      const a = pts[f[0]], b = pts[f[1]], c = pts[f[2]];
      pushVert(a.x, a.y, zMax, 0, 0, 1, a.x * sx, a.y * sy);
      pushVert(b.x, b.y, zMax, 0, 0, 1, b.x * sx, b.y * sy);
      pushVert(c.x, c.y, zMax, 0, 0, 1, c.x * sx, c.y * sy);
    }

    // Achterkant (z = zMin, normaal -Z, omgekeerde winding)
    for (let i = 0; i < faces.length; i++) {
      const f = faces[i];
      const a = pts[f[0]], b = pts[f[1]], c = pts[f[2]];
      pushVert(a.x, a.y, zMin, 0, 0, -1, a.x * sx, a.y * sy);
      pushVert(c.x, c.y, zMin, 0, 0, -1, c.x * sx, c.y * sy);
      pushVert(b.x, b.y, zMin, 0, 0, -1, b.x * sx, b.y * sy);
    }

    // Zijwanden rondom de polygoonrand (buitenwaartse normaal bij CCW polygoon: (dy, -dx, 0))
    let dist = 0;
    for (let i = 0; i < n; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % n];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy);
      if (len < 1e-5) continue;
      const nx = dy / len;
      const ny = -dx / len;

      const u0 = dist * sx;
      const u1 = (dist + len) * sx;
      const v0 = zMin * sx;
      const v1 = zMax * sx;

      // Quad (a@zMax, a@zMin, b@zMin, b@zMax) -> 2 driehoeken met normaal (nx, ny, 0)
      pushVert(a.x, a.y, zMax, nx, ny, 0, u0, v1);
      pushVert(a.x, a.y, zMin, nx, ny, 0, u0, v0);
      pushVert(b.x, b.y, zMin, nx, ny, 0, u1, v0);

      pushVert(a.x, a.y, zMax, nx, ny, 0, u0, v1);
      pushVert(b.x, b.y, zMin, nx, ny, 0, u1, v0);
      pushVert(b.x, b.y, zMax, nx, ny, 0, u1, v1);

      dist += len;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geom.computeBoundingSphere();
    return geom;
  }

  // Bouw een 3D-gras-/bodemblok met bovenkant yTopFn(x, z) en onderkant yBotFn(x, z)
  function buildTerrainSlabGeometry(xMin, xMax, zMin, zMax, segX, segZ, yTopFn, yBotFn) {
    const pos = [];
    const uv = [];
    const idx = [];

    // 1) Bovenoppervlak (grid)
    const cols = segX + 1;
    const rows = segZ + 1;
    for (let iz = 0; iz <= segZ; iz++) {
      const vz = iz / segZ;
      const z = P.lerp(zMin, zMax, vz);
      for (let ix = 0; ix <= segX; ix++) {
        const vx = ix / segX;
        const x = P.lerp(xMin, xMax, vx);
        const y = yTopFn(x, z);
        pos.push(x, y, z);
        uv.push((x + 20) * 0.08, (z + 10) * 0.08);
      }
    }
    for (let iz = 0; iz < segZ; iz++) {
      for (let ix = 0; ix < segX; ix++) {
        const a = iz * cols + ix;
        const b = a + 1;
        const c = a + cols;
        const d = c + 1;
        idx.push(a, c, b);
        idx.push(b, c, d);
      }
    }

    const topGeom = new THREE.BufferGeometry();
    topGeom.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    topGeom.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    topGeom.setIndex(idx);
    topGeom.computeVertexNormals();

    // 2) Zijwanden (sluiten netjes aan op onderliggende gesteentelaag)
    const sPos = [];
    const sUv = [];
    function addSideQuad(x0, y0t, y0b, z0, x1, y1t, y1b, z1) {
      sPos.push(x0, y0t, z0, x0, y0b, z0, x1, y1b, z1);
      sUv.push(0, 1, 0, 0, 1, 0);
      sPos.push(x0, y0t, z0, x1, y1b, z1, x1, y1t, z1);
      sUv.push(0, 1, 1, 0, 1, 1);
    }

    // Voorkant z = zMax (van links naar rechts)
    for (let ix = 0; ix < segX; ix++) {
      const x0 = P.lerp(xMin, xMax, ix / segX);
      const x1 = P.lerp(xMin, xMax, (ix + 1) / segX);
      addSideQuad(x0, yTopFn(x0, zMax), yBotFn(x0, zMax), zMax, x1, yTopFn(x1, zMax), yBotFn(x1, zMax), zMax);
    }
    // Achterkant z = zMin (van rechts naar links)
    for (let ix = segX; ix > 0; ix--) {
      const x0 = P.lerp(xMin, xMax, ix / segX);
      const x1 = P.lerp(xMin, xMax, (ix - 1) / segX);
      addSideQuad(x0, yTopFn(x0, zMin), yBotFn(x0, zMin), zMin, x1, yTopFn(x1, zMin), yBotFn(x1, zMin), zMin);
    }
    // Linkerkant x = xMin (van zMin naar zMax)
    for (let iz = 0; iz < segZ; iz++) {
      const z0 = P.lerp(zMin, zMax, iz / segZ);
      const z1 = P.lerp(zMin, zMax, (iz + 1) / segZ);
      addSideQuad(xMin, yTopFn(xMin, z0), yBotFn(xMin, z0), z0, xMin, yTopFn(xMin, z1), yBotFn(xMin, z1), z1);
    }
    // Rechterkant x = xMax (van zMax naar zMin)
    for (let iz = segZ; iz > 0; iz--) {
      const z0 = P.lerp(zMin, zMax, iz / segZ);
      const z1 = P.lerp(zMin, zMax, (iz - 1) / segZ);
      addSideQuad(xMax, yTopFn(xMax, z0), yBotFn(xMax, z0), z0, xMax, yTopFn(xMax, z1), yBotFn(xMax, z1), z1);
    }

    const sideGeom = new THREE.BufferGeometry();
    sideGeom.setAttribute('position', new THREE.Float32BufferAttribute(sPos, 3));
    sideGeom.setAttribute('uv', new THREE.Float32BufferAttribute(sUv, 2));
    sideGeom.computeVertexNormals();

    return { topGeom, sideGeom };
  }

  function createWaterfallScene(canvas) {
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#E8EEF2');
    scene.fog = new THREE.Fog('#E8EEF2', 95, 220);

    const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.5, 320);

    // Helder daglicht met subtiele geologische diepte
    const hemiLight = new THREE.HemisphereLight('#F4FAFF', '#8F8267', 0.85);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#FFF6E6', 1.15);
    sunLight.position.set(28, 46, 32);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 130;
    sunLight.shadow.camera.left = -32;
    sunLight.shadow.camera.right = 32;
    sunLight.shadow.camera.top = 28;
    sunLight.shadow.camera.bottom = -28;
    sunLight.shadow.bias = -0.0008;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight('#B7DDF2', 0.38);
    rimLight.position.set(-30, 18, -26);
    scene.add(rimLight);

    // Procedurele texturen
    const hardRockTex = RS.Textures.createHardRockTexture();
    const softRockTex = RS.Textures.createSoftRockTexture();
    const grassTex = RS.Textures.createGrassTexture();
    const riverTex = RS.Textures.createWaterTexture();
    const waterfallTex = RS.Textures.createWaterfallTexture();
    const particleTex = RS.Textures.createParticleTexture();

    riverTex.repeat.set(3.2, 1.2);
    waterfallTex.repeat.set(2.2, 1.4);

    // Materialen
    const hardRockMat = new THREE.MeshStandardMaterial({
      map: hardRockTex,
      roughness: 0.86,
      metalness: 0.04
    });

    const softRockMat = new THREE.MeshStandardMaterial({
      map: softRockTex,
      roughness: 0.92,
      metalness: 0.02
    });

    const grassMat = new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.88,
      metalness: 0.0
    });

    const soilMat = new THREE.MeshStandardMaterial({
      color: '#9C8A58',
      roughness: 0.94,
      metalness: 0.0
    });

    const upperRiverMat = new THREE.MeshStandardMaterial({
      map: riverTex,
      color: '#5CC4DF',
      roughness: 0.18,
      metalness: 0.08,
      transparent: true,
      opacity: 0.92,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });

    const waterfallMat = new THREE.MeshStandardMaterial({
      map: waterfallTex,
      color: '#DCF7FF',
      emissive: '#3D8BA6',
      emissiveIntensity: 0.18,
      roughness: 0.22,
      metalness: 0.05,
      transparent: true,
      opacity: 0.93,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });

    const poolVolumeMat = new THREE.MeshPhysicalMaterial({
      color: '#3BB0CC',
      roughness: 0.14,
      metalness: 0.02,
      transparent: true,
      opacity: 0.50,
      depthWrite: false,
      side: THREE.DoubleSide
    });

    const poolSurfaceMat = new THREE.MeshStandardMaterial({
      map: riverTex,
      color: '#34A6C0',
      roughness: 0.15,
      metalness: 0.10,
      transparent: true,
      opacity: 0.86
    });

    const rockDarkMat = new THREE.MeshStandardMaterial({
      color: '#766A5E',
      roughness: 0.9,
      metalness: 0.04
    });

    // Subtiele museum-sokkel onder het blokdiagram
    const plinthGroup = new THREE.Group();
    const plinthGeom = new THREE.BoxGeometry(41.2, 0.9, 21.2);
    const plinthMat = new THREE.MeshStandardMaterial({
      color: '#223644',
      roughness: 0.72,
      metalness: 0.12
    });
    const plinth = new THREE.Mesh(plinthGeom, plinthMat);
    plinth.position.set(0, -0.46, 0);
    plinth.receiveShadow = true;
    plinthGroup.add(plinth);

    const gridFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(240, 240),
      new THREE.MeshStandardMaterial({ color: '#DDE4E8', roughness: 0.95 })
    );
    gridFloor.rotation.x = -Math.PI / 2;
    gridFloor.position.y = -0.92;
    gridFloor.receiveShadow = true;
    plinthGroup.add(gridFloor);
    scene.add(plinthGroup);

    // Hoofdgroepen
    const modelRoot = new THREE.Group();
    scene.add(modelRoot);

    const layerAMesh = new THREE.Mesh(new THREE.BufferGeometry(), hardRockMat);
    layerAMesh.castShadow = true;
    layerAMesh.receiveShadow = true;
    modelRoot.add(layerAMesh);

    const layerBMesh = new THREE.Mesh(new THREE.BufferGeometry(), softRockMat);
    layerBMesh.castShadow = true;
    layerBMesh.receiveShadow = true;
    modelRoot.add(layerBMesh);

    const upperGrassMesh = new THREE.Mesh(new THREE.BufferGeometry(), grassMat);
    upperGrassMesh.castShadow = true;
    upperGrassMesh.receiveShadow = true;
    modelRoot.add(upperGrassMesh);

    const upperSoilMesh = new THREE.Mesh(new THREE.BufferGeometry(), soilMat);
    upperSoilMesh.castShadow = true;
    upperSoilMesh.receiveShadow = true;
    modelRoot.add(upperSoilMesh);

    // Fase 3: groene hellingstroken aan weerszijden van de stroomversnelling
    const rampBankBackGrass = new THREE.Mesh(new THREE.BufferGeometry(), grassMat);
    const rampBankBackSoil = new THREE.Mesh(new THREE.BufferGeometry(), soilMat);
    const rampBankFrontGrass = new THREE.Mesh(new THREE.BufferGeometry(), grassMat);
    const rampBankFrontSoil = new THREE.Mesh(new THREE.BufferGeometry(), soilMat);
    [rampBankBackGrass, rampBankBackSoil, rampBankFrontGrass, rampBankFrontSoil].forEach((m) => {
      m.castShadow = true;
      m.receiveShadow = true;
      modelRoot.add(m);
    });

    // Water-meshes
    const upperRiverMesh = new THREE.Mesh(new THREE.BufferGeometry(), upperRiverMat);
    upperRiverMesh.receiveShadow = true;
    modelRoot.add(upperRiverMesh);

    const waterfallMesh = new THREE.Mesh(new THREE.BufferGeometry(), waterfallMat);
    modelRoot.add(waterfallMesh);

    const poolVolumeMesh = new THREE.Mesh(new THREE.BufferGeometry(), poolVolumeMat);
    poolVolumeMesh.renderOrder = 3;
    modelRoot.add(poolVolumeMesh);

    const poolSurfaceMesh = new THREE.Mesh(new THREE.BufferGeometry(), poolSurfaceMat);
    poolSurfaceMesh.renderOrder = 4;
    modelRoot.add(poolSurfaceMesh);

    const lowerRiverPhase3Mesh = new THREE.Mesh(new THREE.BufferGeometry(), upperRiverMat);
    modelRoot.add(lowerRiverPhase3Mesh);

    // Schuimkussens onderaan de waterval
    const foamGroup = new THREE.Group();
    const foamMat = new THREE.MeshBasicMaterial({
      map: particleTex,
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    });
    const foamBlobs = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.CircleGeometry(1.0 + (i % 4) * 0.35, 16), foamMat.clone());
      m.rotation.x = -Math.PI / 2;
      m.userData = {
        zOff: ((i / 17) - 0.5) * (P.RIVER_HALF_W * 2.15),
        xOff: (Math.sin(i * 2.3) * 0.7),
        phase: i * 0.72,
        baseScale: 0.9 + (i % 3) * 0.35
      };
      foamGroup.add(m);
      foamBlobs.push(m);
    }
    modelRoot.add(foamGroup);

    // =========================================================================
    // FASE 1: Gestippelde breuklijn op Laag A (zoals in het boekdiagram!)
    // =========================================================================
    const fractureLineGroup = new THREE.Group();
    const fractureLineMat = new THREE.LineDashedMaterial({
      color: '#1A242D',
      dashSize: 0.55,
      gapSize: 0.38,
      linewidth: 2,
      transparent: true,
      opacity: 0.9
    });
    const fractureLineFront = new THREE.Line(new THREE.BufferGeometry(), fractureLineMat);
    const fractureLineTop = new THREE.Line(new THREE.BufferGeometry(), fractureLineMat);
    fractureLineGroup.add(fractureLineFront, fractureLineTop);
    modelRoot.add(fractureLineGroup);

    // =========================================================================
    // FASE 2: Ghost-omtrek van oorspronkelijke rand (Fase 1) -> toont terugschrijding!
    // =========================================================================
    const retreatGhostGroup = new THREE.Group();
    const ghostMat = new THREE.LineDashedMaterial({
      color: '#9B2C2C',
      dashSize: 0.65,
      gapSize: 0.45,
      transparent: true,
      opacity: 0.78
    });
    const ghostLine = new THREE.Line(new THREE.BufferGeometry(), ghostMat);
    retreatGhostGroup.add(ghostLine);

    // Subtiele pijl die richting terugschrijding (stroomopwaarts) wijst
    const retreatArrowMat = new THREE.MeshBasicMaterial({ color: '#9B2C2C', transparent: true, opacity: 0.85 });
    const retreatArrowShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.2, 8), retreatArrowMat);
    retreatArrowShaft.rotation.z = Math.PI / 2;
    const retreatArrowHead = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.85, 10), retreatArrowMat);
    retreatArrowHead.rotation.z = Math.PI / 2;
    retreatArrowHead.position.x = -1.9;
    const retreatArrow = new THREE.Group();
    retreatArrow.add(retreatArrowShaft, retreatArrowHead);
    retreatGhostGroup.add(retreatArrow);
    modelRoot.add(retreatGhostGroup);

    // =========================================================================
    // FASE 2: Vallend rotsblok van Laag A (met groen grasdak!) + puin in kolkgat
    // =========================================================================
    const fallingBlockGroup = new THREE.Group();
    const fallingRockBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 2.35, 1.95),
      hardRockMat
    );
    fallingRockBody.castShadow = true;
    const fallingRockTurf = new THREE.Mesh(
      new THREE.BoxGeometry(1.79, 0.36, 1.99),
      grassMat
    );
    fallingRockTurf.position.y = 1.32;
    fallingRockTurf.castShadow = true;
    fallingBlockGroup.add(fallingRockBody, fallingRockTurf);
    modelRoot.add(fallingBlockGroup);

    // Gezonken harde rotsblokken onderin het kolkgat (zichtbaar door het doorzichtige water!)
    const sunkenBouldersGroup = new THREE.Group();
    const sunkenBoulders = [];
    const boulderConfigs = [
      { dx: -0.4, dz: 6.4, sx: 1.55, sy: 1.15, sz: 1.3, rx: 0.4, ry: 0.8, rz: -0.35 },
      { dx: 1.8,  dz: 7.2, sx: 1.35, sy: 1.0,  sz: 1.2, rx: -0.3, ry: 1.4, rz: 0.5 },
      { dx: 3.4,  dz: 5.2, sx: 1.15, sy: 0.85, sz: 1.1, rx: 0.6, ry: 0.3, rz: 0.25 },
      { dx: 0.6,  dz: 2.0, sx: 1.45, sy: 1.05, sz: 1.3, rx: 0.2, ry: 2.1, rz: -0.4 },
      { dx: 2.3,  dz: -2.4, sx: 1.4, sy: 0.95, sz: 1.25, rx: -0.5, ry: 0.9, rz: 0.3 },
      { dx: 0.9,  dz: -5.8, sx: 1.25, sy: 0.9, sz: 1.1, rx: 0.35, ry: 1.8, rz: -0.2 }
    ];
    boulderConfigs.forEach((cfg, idx) => {
      const b = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.85, 0),
        new THREE.MeshStandardMaterial({
          map: hardRockTex,
          color: '#A56A57',
          roughness: 0.85
        })
      );
      b.scale.set(cfg.sx, cfg.sy, cfg.sz);
      b.rotation.set(cfg.rx, cfg.ry, cfg.rz);
      b.userData = { ...cfg, phase: idx * 1.15 };
      sunkenBouldersGroup.add(b);
      sunkenBoulders.push(b);
    });
    modelRoot.add(sunkenBouldersGroup);

    // =========================================================================
    // 3D-Badges "A" (Hard gesteente) & "B" (Zacht gesteente) op de voorzijde
    // =========================================================================
    const badgeGroup = new THREE.Group();
    const badgeATex = RS.Textures.createLayerLetterTexture('A', 'Hard', 'rgba(136,56,38,0.92)', '#FAF9F5');
    const badgeBTex = RS.Textures.createLayerLetterTexture('B', 'Zacht', 'rgba(148,104,34,0.92)', '#FAF9F5');
    const badgeAMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 2.2),
      new THREE.MeshBasicMaterial({ map: badgeATex, transparent: true, depthTest: true })
    );
    const badgeBMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 2.2),
      new THREE.MeshBasicMaterial({ map: badgeBTex, transparent: true, depthTest: true })
    );
    badgeGroup.add(badgeAMesh, badgeBMesh);
    modelRoot.add(badgeGroup);

    // =========================================================================
    // RHEINFALL-CONTEXT: Kalksteenrotsen (Rheinfallfelsen), bomen & volle 3D-oever + bootje
    // =========================================================================
    const propsGroup = new THREE.Group();
    modelRoot.add(propsGroup);

    // Rheinfallfelsen (iconische ruwe kalksteenrotsen in het midden van de waterval!)
    const felsenGroup = new THREE.Group();
    const felsen1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.92, 0), rockDarkMat);
    felsen1.scale.set(0.75, 1.55, 0.65);
    felsen1.rotation.set(0.2, 0.6, 0.15);
    felsen1.position.set(0, 0.55, -0.35);
    felsen1.castShadow = true;
    const felsenCap = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.55, 0),
      new THREE.MeshStandardMaterial({ color: '#3E7339', roughness: 0.9 })
    );
    felsenCap.scale.set(1.0, 0.72, 0.9);
    felsenCap.position.set(0, 1.85, -0.35);
    const felsen2 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), rockDarkMat);
    felsen2.scale.set(0.72, 1.25, 0.62);
    felsen2.rotation.set(-0.25, 1.1, 0.2);
    felsen2.position.set(0.35, 0.25, 1.15);
    felsen2.castShadow = true;
    felsenGroup.add(felsen1, felsenCap, felsen2);
    propsGroup.add(felsenGroup);

    // Gestileerde Zwitserse naald- en loofbomen langs de dalhelling
    const treesGroup = new THREE.Group();
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#5E432D', roughness: 0.95 });
    const pineMat1 = new THREE.MeshStandardMaterial({ color: '#2F5E34', roughness: 0.9 });
    const pineMat2 = new THREE.MeshStandardMaterial({ color: '#3E7340', roughness: 0.88 });

    function makeTree(scale, isBroadleaf) {
      const g = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 0.9, 6), trunkMat);
      trunk.position.y = 0.45;
      trunk.castShadow = true;
      g.add(trunk);
      if (isBroadleaf) {
        const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.72, 1), pineMat2);
        crown.position.y = 1.25;
        crown.castShadow = true;
        g.add(crown);
      } else {
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 7), pineMat1);
        c1.position.y = 1.25;
        c1.castShadow = true;
        const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.1, 7), pineMat2);
        c2.position.y = 1.95;
        c2.castShadow = true;
        g.add(c1, c2);
      }
      g.scale.setScalar(scale);
      return g;
    }

    const treeCoords = [
      { x: -17.5, z: -7.8, s: 1.15, b: false },
      { x: -14.8, z: -8.6, s: 0.95, b: true },
      { x: -12.0, z: -6.8, s: 1.1,  b: false },
      { x: -9.2,  z: -8.2, s: 1.25, b: false },
      { x: -6.5,  z: -7.4, s: 0.95, b: true },
      { x: -16.2, z: 7.4,  s: 1.05, b: false },
      { x: -11.5, z: 8.1,  s: 1.15, b: true },
      { x: -8.0,  z: 7.2,  s: 0.9,  b: false }
    ];
    const treeInstances = [];
    treeCoords.forEach((tc) => {
      const t = makeTree(tc.s, tc.b);
      t.userData = tc;
      treesGroup.add(t);
      treeInstances.push(t);
    });
    propsGroup.add(treesGroup);

    // Volledig 3D-landschap extra's (zichtbaar wanneer Doorsnede UIT staat: oevers + geel Rheinfall-bootje!)
    const fullLandscapeGroup = new THREE.Group();
    // Voorste rotsrand op de stroomafwaartse oever (zorgt dat het waterbekken omsloten is)
    const frontLowerBank = new THREE.Mesh(
      new THREE.BoxGeometry(40, 6.8, 4.8),
      new THREE.MeshStandardMaterial({ map: softRockTex, color: '#9D9378', roughness: 0.92 })
    );
    frontLowerBank.position.set(0, 3.4, P.Z_MAX + 2.4);
    const frontLowerGrass = new THREE.Mesh(
      new THREE.BoxGeometry(40.1, 0.55, 4.9),
      grassMat
    );
    frontLowerGrass.position.set(0, 6.9, P.Z_MAX + 2.4);
    fullLandscapeGroup.add(frontLowerBank, frontLowerGrass);

    // Extra bomen op de voorste oever in Volledig 3D-modus
    [
      { x: -15, z: 12.2, s: 1.1 }, { x: -9, z: 12.6, s: 1.25 },
      { x: -3, z: 12.1, s: 0.95 }, { x: 8, z: 12.5, s: 1.15 }, { x: 15, z: 12.2, s: 1.05 }
    ].forEach((bc, i) => {
      const tr = makeTree(bc.s, i % 2 === 1);
      tr.position.set(bc.x, 7.1, bc.z);
      fullLandscapeGroup.add(tr);
    });

    // Iconisch geel rondvaartbootje van de Rheinfall (zoals in Bron 12!)
    const boatGroup = new THREE.Group();
    const hull = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.42, 0.85),
      new THREE.MeshStandardMaterial({ color: '#F2BE22', roughness: 0.42, metalness: 0.1 })
    );
    const cabin = new THREE.Mesh(
      new THREE.BoxGeometry(1.4, 0.34, 0.68),
      new THREE.MeshStandardMaterial({ color: '#FFF6D6', roughness: 0.35 })
    );
    cabin.position.set(-0.1, 0.36, 0);
    const bow = new THREE.Mesh(
      new THREE.ConeGeometry(0.46, 0.75, 4),
      new THREE.MeshStandardMaterial({ color: '#E6AE14', roughness: 0.45 })
    );
    bow.rotation.z = Math.PI / 2;
    bow.rotation.x = Math.PI / 4;
    bow.position.set(-1.5, 0.0, 0);
    boatGroup.add(hull, cabin, bow);
    boatGroup.position.set(13.5, P.LOWER_WATER_Y + 0.18, 2.2);
    boatGroup.rotation.y = 0.25;
    fullLandscapeGroup.add(boatGroup);

    fullLandscapeGroup.visible = false; // Standaard: Geologische doorsnede (Blokdiagram)
    modelRoot.add(fullLandscapeGroup);

    // =========================================================================
    // DEELTJESSYSTEMEN: Waterval-mist/spetters + Onderwater-erosiewerveling
    // =========================================================================
    const MIST_COUNT = 260;
    const mistPos = new Float32Array(MIST_COUNT * 3);
    const mistData = [];
    for (let i = 0; i < MIST_COUNT; i++) {
      mistData.push({
        age: Math.random(),
        life: 0.9 + Math.random() * 1.1,
        vx: 0.8 + Math.random() * 2.2,
        vy: 1.4 + Math.random() * 2.8,
        vz: (Math.random() - 0.5) * 1.6,
        zSeed: (Math.random() - 0.5) * (P.RIVER_HALF_W * 2.0)
      });
    }
    const mistGeom = new THREE.BufferGeometry();
    mistGeom.setAttribute('position', new THREE.BufferAttribute(mistPos, 3));
    const mistMat = new THREE.PointsMaterial({
      map: particleTex,
      color: '#F2FBFF',
      size: 1.65,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const mistPoints = new THREE.Points(mistGeom, mistMat);
    mistPoints.renderOrder = 6;
    modelRoot.add(mistPoints);

    // Onderwater wervelende erosie-deeltjes (kolkgat + ondermijning)
    const VORTEX_COUNT = 120;
    const vortexPos = new Float32Array(VORTEX_COUNT * 3);
    const vortexData = [];
    for (let i = 0; i < VORTEX_COUNT; i++) {
      vortexData.push({
        angle: Math.random() * Math.PI * 2,
        speed: 1.4 + Math.random() * 1.6,
        radiusFrac: 0.35 + Math.random() * 0.62,
        z: (Math.random() - 0.5) * 16.5 // Spreid over breedte, inclusief dicht bij voorkant!
      });
    }
    const vortexGeom = new THREE.BufferGeometry();
    vortexGeom.setAttribute('position', new THREE.BufferAttribute(vortexPos, 3));
    const vortexMat = new THREE.PointsMaterial({
      map: particleTex,
      color: '#DDF7FF',
      size: 0.62,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    });
    const vortexPoints = new THREE.Points(vortexGeom, vortexMat);
    vortexPoints.renderOrder = 5;
    modelRoot.add(vortexPoints);

    // =========================================================================
    // DYNAMISCHE GEOMETRIE-UPDATE BIJ ELKE PHASE-T
    // =========================================================================
    let currentState = P.getState(0);
    let lastBuiltT = -999;
    let cutawayEnabled = true;
    let labelsEnabled = true;
    let flowFactor = 1.0; // Debiet / stroomsnelheid (0.5 .. 1.8)
    let animClock = 0;

    function disposeGeom(mesh) {
      if (mesh.geometry) mesh.geometry.dispose();
    }

    function rebuildGeometry(phaseT) {
      const state = P.getState(phaseT);
      currentState = state;
      lastBuiltT = phaseT;

      const xLip = state.xLip;
      const xBotA = state.xBotA;
      const s12 = state.s12;
      const s23 = state.s23;

      // 1) LAAG A (Hard gesteente)
      // In Fase 2 krijgt de overhangende rand subtiele breukkartels
      const jagAmp = s12 * (1 - s23) * 0.24;
      const polyA = [
        { x: P.X_MIN, y: P.yInterfaceAB(P.X_MIN) },
        { x: xBotA,   y: P.yInterfaceAB(xBotA) }
      ];
      // Steile of schuine voorkant van Laag A in 6 segmenten (voor natuurlijke breuklijn in Fase 2)
      const faceSegs = 6;
      for (let i = 1; i < faceSegs; i++) {
        const u = i / faceSegs;
        const bx = P.lerp(xBotA, xLip, u);
        const by = P.lerp(P.yInterfaceAB(xBotA), P.yTopA(xLip), u);
        const jag = Math.sin(u * Math.PI * 3.0) * jagAmp;
        polyA.push({ x: bx + jag, y: by });
      }
      polyA.push(
        { x: xLip, y: P.yTopA(xLip) },
        { x: P.X_MIN, y: P.yTopA(P.X_MIN) }
      );
      disposeGeom(layerAMesh);
      layerAMesh.geometry = buildExtrudedPolygonGeometry(polyA, P.Z_MIN, P.Z_MAX, 0.08, 0.20);

      // 2) LAAG B (Zacht gesteente met C-vormige ondermijning + kolkgat of Fase 3 helling)
      const curveB = P.sampleLayerBCurve(state, 46);
      const polyB = [
        { x: P.X_MIN, y: 0 },
        { x: P.X_MAX, y: 0 }
      ];
      for (let i = curveB.length - 1; i >= 0; i--) {
        polyB.push(curveB[i]);
      }
      polyB.push({ x: P.X_MIN, y: P.yInterfaceAB(P.X_MIN) });
      disposeGeom(layerBMesh);
      layerBMesh.geometry = buildExtrudedPolygonGeometry(polyB, P.Z_MIN, P.Z_MAX, 0.075, 0.14);

      // 3) BOVENSTROOMSE GRASHELLING + BODEMLAAG bovenop Laag A
      const upperSlab = buildTerrainSlabGeometry(
        P.X_MIN, xLip,
        P.Z_MIN, P.Z_MAX,
        24, 20,
        (x, z) => P.getUpperSurfaceY(x, z, state),
        (x) => P.yTopA(x) - 0.12
      );
      disposeGeom(upperGrassMesh);
      disposeGeom(upperSoilMesh);
      upperGrassMesh.geometry = upperSlab.topGeom;
      upperSoilMesh.geometry = upperSlab.sideGeom;

      // 4) FASE 3: Groene hellingstroken naast de stroomversnelling (groeien vloeiend mee met s23)
      const showRampBanks = s23 > 0.04;
      rampBankBackGrass.visible = showRampBanks;
      rampBankBackSoil.visible = showRampBanks;
      rampBankFrontGrass.visible = showRampBanks;
      rampBankFrontSoil.visible = showRampBanks;
      if (showRampBanks) {
        const yRampTop = (x, z) => P.getRampSurfaceY(x, z, state) - (1 - s23) * 1.4;
        const yRampBot = (x) => {
          // Sluit netjes aan op de onderliggende helling
          const k = P.clamp((x - xLip) / Math.max(1, state.rampEndX - xLip), 0, 1);
          const ease = 1 - Math.pow(1 - k, 1.48);
          return P.lerp(P.yTopA(xLip), 2.5, ease) - 0.35 - (1 - s23) * 1.4;
        };
        const backSlab = buildTerrainSlabGeometry(xLip, P.X_MAX, P.Z_MIN, -P.RIVER_HALF_W + 0.12, 22, 6, yRampTop, yRampBot);
        const frontSlab = buildTerrainSlabGeometry(xLip, P.X_MAX, P.RIVER_HALF_W - 0.12, P.Z_MAX, 22, 6, yRampTop, yRampBot);
        disposeGeom(rampBankBackGrass);
        disposeGeom(rampBankBackSoil);
        disposeGeom(rampBankFrontGrass);
        disposeGeom(rampBankFrontSoil);
        rampBankBackGrass.geometry = backSlab.topGeom;
        rampBankBackSoil.geometry = backSlab.sideGeom;
        rampBankFrontGrass.geometry = frontSlab.topGeom;
        rampBankFrontSoil.geometry = frontSlab.sideGeom;
      }

      // 5) BOVENSTROOMSE RIVIER (van X_MIN tot xLip)
      {
        const segX = 26, segZ = 8;
        const pos = [], uvs = [], idx = [];
        for (let iz = 0; iz <= segZ; iz++) {
          const vz = iz / segZ;
          const z = P.lerp(-P.RIVER_HALF_W * 0.96, P.RIVER_HALF_W * 0.96, vz);
          for (let ix = 0; ix <= segX; ix++) {
            const vx = ix / segX;
            const x = P.lerp(P.X_MIN, xLip + 0.12, vx);
            const y = P.yTopA(x) + P.getUpperChannelRise(x, state) - 0.04;
            pos.push(x, y, z);
            uvs.push(vx * 3.0, vz);
          }
        }
        const cols = segX + 1;
        for (let iz = 0; iz < segZ; iz++) {
          for (let ix = 0; ix < segX; ix++) {
            const a = iz * cols + ix;
            idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        disposeGeom(upperRiverMesh);
        upperRiverMesh.geometry = g;
      }

      // 6) WATERVAL-GORDIJN (Fase 1 & 2) -> STROOMVERSNELLING (Fase 3)
      {
        const segU = 28, segV = 10;
        const pos = [], uvs = [], idx = [];
        const halfW = P.RIVER_HALF_W * P.lerp(0.95, 1.04, s23);
        for (let iv = 0; iv <= segV; iv++) {
          const v = iv / segV;
          const z = P.lerp(-halfW, halfW, v);
          for (let iu = 0; iu <= segU; iu++) {
            const u = iu / segU;
            const pt = P.sampleWaterfallCenterline(u, state);
            // Subtiele 3D-bolling/golving in het watergordijn
            const ripple = Math.sin(v * Math.PI * 4 + u * 6) * 0.08 * (1 - s23 * 0.5);
            pos.push(pt.x + ripple, pt.y, z);
            uvs.push(u * 2.4, v);
          }
        }
        const cols = segU + 1;
        for (let iv = 0; iv < segV; iv++) {
          for (let iu = 0; iu < segU; iu++) {
            const a = iv * cols + iu;
            idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        disposeGeom(waterfallMesh);
        waterfallMesh.geometry = g;
      }

      // 7) KOLKGAT & STROOMAFWAARTS WATERBEKKEN (transparante doorsnede in Fase 1 & 2)
      const waterLevel = P.LOWER_WATER_Y;
      const showPool = s23 < 0.94;
      poolVolumeMesh.visible = showPool;
      poolSurfaceMesh.visible = showPool;
      if (showPool) {
        // Vind exact het deel van curveB dat onder waterLevel ligt
        const poolPoly = [];
        let firstWaterX = null;
        for (let i = 0; i < curveB.length; i++) {
          const p = curveB[i];
          if (p.y < waterLevel) {
            if (firstWaterX === null && i > 0) {
              const prev = curveB[i - 1];
              const frac = (waterLevel - prev.y) / (p.y - prev.y);
              firstWaterX = P.lerp(prev.x, p.x, frac);
              poolPoly.push({ x: firstWaterX, y: waterLevel });
            } else if (firstWaterX === null) {
              firstWaterX = p.x;
              poolPoly.push({ x: firstWaterX, y: waterLevel });
            }
            poolPoly.push({ x: p.x, y: p.y + 0.03 });
          }
        }
        if (poolPoly.length >= 3) {
          poolPoly.push({ x: P.X_MAX, y: waterLevel });
          disposeGeom(poolVolumeMesh);
          poolVolumeMesh.geometry = buildExtrudedPolygonGeometry(poolPoly, P.Z_MIN + 0.03, P.Z_MAX - 0.02, 0.08, 0.12);

          // Wateroppervlak bovenop het kolkgat
          const surfLen = Math.max(0.5, P.X_MAX - firstWaterX);
          const surfGeom = new THREE.PlaneGeometry(surfLen, (P.Z_MAX - P.Z_MIN) - 0.06, 20, 12);
          surfGeom.rotateX(-Math.PI / 2);
          surfGeom.translate(firstWaterX + surfLen * 0.5, waterLevel + 0.02, 0);
          disposeGeom(poolSurfaceMesh);
          poolSurfaceMesh.geometry = surfGeom;
        }
        poolVolumeMat.opacity = 0.52 * (1 - s23);
        poolSurfaceMat.opacity = 0.86 * (1 - s23);
      }

      // 8) FASE 3 STROOMAFWAARTSE RIVIERGEUL (tussen de groene hellingstroken)
      const showLowerPhase3 = s23 > 0.12;
      lowerRiverPhase3Mesh.visible = showLowerPhase3;
      if (showLowerPhase3) {
        const startX = state.rampEndX;
        const len = P.X_MAX - startX;
        const segX = 12, segZ = 6;
        const pos = [], uvs = [], idx = [];
        for (let iz = 0; iz <= segZ; iz++) {
          const vz = iz / segZ;
          const z = P.lerp(-P.RIVER_HALF_W * 1.02, P.RIVER_HALF_W * 1.02, vz);
          for (let ix = 0; ix <= segX; ix++) {
            const vx = ix / segX;
            const x = startX + vx * len;
            const y = P.getRampSurfaceY(x, 0, state) + 0.46;
            pos.push(x, y, z);
            uvs.push(vx * 1.8, vz);
          }
        }
        const cols = segX + 1;
        for (let iz = 0; iz < segZ; iz++) {
          for (let ix = 0; ix < segX; ix++) {
            const a = iz * cols + ix;
            idx.push(a, a + cols, a + 1, a + 1, a + cols, a + cols + 1);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
        g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
        g.setIndex(idx);
        g.computeVertexNormals();
        disposeGeom(lowerRiverPhase3Mesh);
        lowerRiverPhase3Mesh.geometry = g;
      }

      // 9) FASE 1 GESTIPPELDE BREUKLIJN (op de toekomstige afbreeklijn van Laag A)
      const fracVis = Math.max(0, 1 - phaseT * 1.45);
      fractureLineGroup.visible = fracVis > 0.04;
      if (fractureLineGroup.visible) {
        const fx = xLip - 2.35;
        const yBot = P.yInterfaceAB(fx);
        const yTop = P.yTopA(fx);
        const ySurf = P.getUpperSurfaceY(fx, P.Z_MAX, state) + 0.08;
        fractureLineFront.geometry.dispose();
        fractureLineFront.geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(fx, yBot, P.Z_MAX + 0.09),
          new THREE.Vector3(fx, yTop, P.Z_MAX + 0.09),
          new THREE.Vector3(fx, ySurf, P.Z_MAX + 0.09)
        ]);
        fractureLineFront.computeLineDistances();

        fractureLineTop.geometry.dispose();
        fractureLineTop.geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(fx, ySurf, P.Z_MAX + 0.09),
          new THREE.Vector3(fx, P.getUpperSurfaceY(fx, P.RIVER_HALF_W, state) + 0.14, P.RIVER_HALF_W),
          new THREE.Vector3(fx, P.getUpperSurfaceY(fx, -P.RIVER_HALF_W, state) + 0.14, -P.RIVER_HALF_W),
          new THREE.Vector3(fx, P.getUpperSurfaceY(fx, P.Z_MIN, state) + 0.08, P.Z_MIN)
        ]);
        fractureLineTop.computeLineDistances();
        fractureLineMat.opacity = 0.9 * fracVis;
      }

      // 10) FASE 2 TERUGSCHRIJDING-REFERENTIE (oorspronkelijke rand Fase 1 bij x = 2.8)
      const ghostVis = P.smoothstep((phaseT - 0.25) / 0.55) * (1 - P.smoothstep((phaseT - 1.25) / 0.55));
      retreatGhostGroup.visible = ghostVis > 0.05;
      if (retreatGhostGroup.visible) {
        const origX = 2.8;
        const y0 = P.yInterfaceAB(origX);
        const y1 = P.yTopA(origX);
        ghostLine.geometry.dispose();
        ghostLine.geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(xLip, y1 + 0.12, P.Z_MAX + 0.12),
          new THREE.Vector3(origX, y1 + 0.12, P.Z_MAX + 0.12),
          new THREE.Vector3(origX, y0, P.Z_MAX + 0.12),
          new THREE.Vector3(xLip, y0, P.Z_MAX + 0.12)
        ]);
        ghostLine.computeLineDistances();
        ghostMat.opacity = 0.8 * ghostVis;
        retreatArrow.position.set((xLip + origX) * 0.5 + 0.3, y1 + 1.35, P.Z_MAX - 0.5);
        retreatArrowMat.opacity = 0.88 * ghostVis;
      }

      // 11) GEZONKEN PUINBLOKKEN onderin het kolkgat (groeien mee in Fase 2, verdwijnen in Fase 3)
      const boulderScaleFactor = P.smoothstep((phaseT - 0.15) / 0.6) * (1 - P.smoothstep((phaseT - 1.15) / 0.5));
      sunkenBouldersGroup.visible = boulderScaleFactor > 0.05;
      if (sunkenBouldersGroup.visible) {
        sunkenBoulders.forEach((b) => {
          const cfg = b.userData;
          const bx = state.poolCenterX + cfg.dx;
          const by = state.poolMinY + 0.72;
          b.position.set(bx, by, cfg.dz);
          b.scale.set(cfg.sx * boulderScaleFactor, cfg.sy * boulderScaleFactor, cfg.sz * boulderScaleFactor);
        });
      }

      // 12) RHEINFALLFELSEN (kalksteenrotsen bij de watervalrand)
      const felsenScale = (1 - s23 * 0.72);
      felsenGroup.visible = felsenScale > 0.15;
      felsenGroup.position.set(xLip - 0.25, P.yTopA(xLip) - 0.35, 0);
      felsenGroup.scale.setScalar(felsenScale);

      // 13) BOMEN op de groene dalhelling (blijven altijd exact op het terrein staan)
      treeInstances.forEach((tr) => {
        const tc = tr.userData;
        const visible = tc.x < xLip - 1.4;
        tr.visible = visible;
        if (visible) {
          tr.position.set(tc.x, P.getUpperSurfaceY(tc.x, tc.z, state) - 0.06, tc.z);
        }
      });

      // 14) 3D-BADGES "A" en "B" op de linkerzijde van de voorste doorsnede (vrij van hotspots)
      const badgeX = -16.6;
      badgeAMesh.position.set(badgeX, P.yInterfaceAB(badgeX) + P.LAYER_A_THICKNESS * 0.5, P.Z_MAX + 0.08);
      badgeBMesh.position.set(badgeX, P.yInterfaceAB(badgeX) * 0.48, P.Z_MAX + 0.08);
      badgeGroup.visible = labelsEnabled && cutawayEnabled;
    }

    // Initialiseer geometrie op Fase 1
    rebuildGeometry(0);

    // =========================================================================
    // FRAME-ANIMATIE (Waterstroming, spetters, werveling, vallend blok Fase 2)
    // =========================================================================
    function update(dt, phaseT, isPlaying) {
      if (Math.abs(phaseT - lastBuiltT) > 0.0008) {
        rebuildGeometry(phaseT);
      }

      if (!isPlaying) return;

      const speed = flowFactor;
      animClock += dt * speed;
      const state = currentState;
      const s23 = state.s23;

      // Scroll rivier- en watervaltexturen
      riverTex.offset.x -= dt * 0.65 * speed;
      waterfallTex.offset.x -= dt * (1.85 - 0.45 * s23) * speed;

      // Schuimkussens bij de impactzone van de waterval
      const impactX = state.xLip + 1.85;
      foamGroup.visible = s23 < 0.85;
      if (foamGroup.visible) {
        const foamFade = 1 - s23;
        foamBlobs.forEach((blob) => {
          const ud = blob.userData;
          const pulse = 0.84 + 0.24 * Math.sin(animClock * 4.2 + ud.phase);
          blob.position.set(
            impactX + ud.xOff + Math.sin(animClock * 2.1 + ud.phase) * 0.22,
            P.LOWER_WATER_Y + 0.06,
            ud.zOff
          );
          blob.scale.setScalar(ud.baseScale * pulse * (0.75 + 0.35 * speed));
          blob.material.opacity = 0.72 * foamFade;
        });
      }

      // Waterval-mist / spetterdeeltjes
      const mistArr = mistGeom.attributes.position.array;
      for (let i = 0; i < MIST_COUNT; i++) {
        const d = mistData[i];
        d.age += dt * (0.65 + 0.45 * speed) / d.life;
        if (d.age >= 1) {
          d.age -= 1;
          d.zSeed = (Math.random() - 0.5) * (P.RIVER_HALF_W * 2.15);
        }
        const a = d.age;
        if (s23 < 0.7) {
          // Mistwolk die opstijgt vanaf de voet van de waterval
          const mx = impactX + d.vx * a * (1.2 + 0.4 * speed);
          const my = P.LOWER_WATER_Y + 0.2 + d.vy * a - 1.9 * a * a;
          const mz = d.zSeed + d.vz * a;
          mistArr[i * 3] = mx;
          mistArr[i * 3 + 1] = Math.max(P.LOWER_WATER_Y + 0.1, my);
          mistArr[i * 3 + 2] = mz;
        } else {
          // Fijne spetters over de stroomversnelling in Fase 3
          const pt = P.sampleWaterfallCenterline(a, state);
          mistArr[i * 3] = pt.x + (Math.sin(i * 1.7 + animClock * 3) * 0.3);
          mistArr[i * 3 + 1] = pt.y + 0.15 + Math.sin(a * Math.PI) * 0.45;
          mistArr[i * 3 + 2] = d.zSeed * 0.95;
        }
      }
      mistGeom.attributes.position.needsUpdate = true;
      mistMat.size = P.lerp(1.75, 0.95, s23) * (0.8 + 0.25 * speed);
      mistMat.opacity = P.lerp(0.62, 0.38, s23);

      // Onderwater wervelende erosie-deeltjes (kolkgat-werveling tegen Laag B!)
      vortexPoints.visible = s23 < 0.85;
      if (vortexPoints.visible) {
        const vArr = vortexGeom.attributes.position.array;
        const cx = state.poolCenterX - 0.35;
        const cy = (P.LOWER_WATER_Y + state.poolMinY) * 0.52;
        const rx = 2.6 + state.s12 * 1.25;
        const ry = Math.max(0.7, (P.LOWER_WATER_Y - state.poolMinY) * 0.42);
        for (let i = 0; i < VORTEX_COUNT; i++) {
          const vd = vortexData[i];
          vd.angle += dt * vd.speed * speed;
          // Draairichting: onderin terug naar links (richting zacht gesteente B!)
          const vx = cx + Math.cos(vd.angle) * rx * vd.radiusFrac;
          const vy = cy + Math.sin(vd.angle) * ry * vd.radiusFrac;
          vArr[i * 3] = vx;
          vArr[i * 3 + 1] = P.clamp(vy, state.poolMinY + 0.35, P.LOWER_WATER_Y - 0.18);
          vArr[i * 3 + 2] = vd.z;
        }
        vortexGeom.attributes.position.needsUpdate = true;
        vortexMat.opacity = 0.78 * (1 - s23);
      }

      // FASE 2: Cyclische animatie van een afbrokkelend stuk hard gesteente (Laag A)
      const fallWeight = P.smoothstep((phaseT - 0.35) / 0.4) * (1 - P.smoothstep((phaseT - 1.2) / 0.4));
      fallingBlockGroup.visible = fallWeight > 0.05;
      if (fallingBlockGroup.visible) {
        const cycle = (animClock * 0.28) % 1.0; // Elke ~3.6 sec een afbrokkelcyclus
        const startX = state.xLip + 0.55;
        const startY = P.yInterfaceAB(state.xLip) + P.LAYER_A_THICKNESS * 0.52;
        const startZ = 6.2; // Vooraan in beeld, precies zoals diagram 2!

        if (cycle < 0.24) {
          // Fase A: Scheurvorming & licht trillen aan de overhangende rand
          const k = cycle / 0.24;
          const shake = Math.sin(k * Math.PI * 10) * 0.06 * k;
          fallingBlockGroup.position.set(startX + k * 0.35 + shake, startY - k * 0.18, startZ);
          fallingBlockGroup.rotation.set(0.05 * k, 0.1, -0.18 * k);
          fallingBlockGroup.scale.setScalar(fallWeight);
        } else if (cycle < 0.62) {
          // Fase B: Vrije val & voorover kantelen richting kolkgat
          const k = (cycle - 0.24) / 0.38;
          const px = startX + 0.35 + k * 2.4;
          const py = startY - 0.18 - k * k * (startY - P.LOWER_WATER_Y + 0.3);
          fallingBlockGroup.position.set(px, py, startZ);
          fallingBlockGroup.rotation.set(0.15 + k * 0.7, 0.1 + k * 0.5, -0.18 - k * 1.45);
          fallingBlockGroup.scale.setScalar(fallWeight);
        } else if (cycle < 0.88) {
          // Fase C: Zinken in het kolkgat door het transparante water
          const k = (cycle - 0.62) / 0.26;
          const px = startX + 2.75 + k * 0.55;
          const py = P.lerp(P.LOWER_WATER_Y - 0.48, state.poolMinY + 1.05, P.smoothstep(k));
          fallingBlockGroup.position.set(px, py, startZ);
          fallingBlockGroup.rotation.set(0.85 + k * 0.25, 0.6 + k * 0.2, -1.63 - k * 0.35);
          fallingBlockGroup.scale.setScalar(fallWeight * (1 - k * 0.15));
        } else {
          // Fase D: Rustig wegvagen voordat het volgende blok losbreekt
          const k = (cycle - 0.88) / 0.12;
          fallingBlockGroup.position.set(startX + 3.3, state.poolMinY + 1.05, startZ);
          fallingBlockGroup.scale.setScalar(Math.max(0.001, fallWeight * (1 - k)));
        }
      }

      // Licht deinen van het gele Rheinfall-bootje (in Volledig 3D-modus)
      if (fullLandscapeGroup.visible) {
        boatGroup.position.y = P.LOWER_WATER_Y + 0.18 + Math.sin(animClock * 2.6) * 0.08;
        boatGroup.rotation.z = Math.sin(animClock * 2.1) * 0.05;
        boatGroup.rotation.x = Math.cos(animClock * 1.8) * 0.04;
      }

      // Subtiel trillen van de gezonken puinblokken door stroming
      if (sunkenBouldersGroup.visible) {
        sunkenBoulders.forEach((b) => {
          const ud = b.userData;
          b.rotation.z = ud.rz + Math.sin(animClock * 3.0 + ud.phase) * 0.06 * speed;
        });
      }
    }

    function setCutaway(enabled) {
      cutawayEnabled = !!enabled;
      fullLandscapeGroup.visible = !cutawayEnabled;
      badgeGroup.visible = labelsEnabled && cutawayEnabled;
    }

    function setLabelsVisible(enabled) {
      labelsEnabled = !!enabled;
      badgeGroup.visible = labelsEnabled && cutawayEnabled;
    }

    function setFlowFactor(val) {
      flowFactor = P.clamp(val, 0.45, 2.0);
    }

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function render() {
      renderer.render(scene, camera);
    }

    return {
      renderer,
      scene,
      camera,
      rebuildGeometry,
      update,
      render,
      resize,
      setCutaway,
      setLabelsVisible,
      setFlowFactor,
      getCurrentState: () => currentState
    };
  }

  RS.Scene3D = { createWaterfallScene };
})(window.RheinfallSim);
