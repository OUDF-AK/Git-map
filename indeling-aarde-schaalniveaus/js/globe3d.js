/**
 * ============================================================================
 * DEEL 1: INTERACTIEVE 3D-WERELDBOL "INDELING VAN DE AARDE"
 * Three.js (r147 UMD) + vloeiende touch/muis orbit + natuurkundige CanvasTexture
 * Werkt zowel direct lokaal (file://) als op GitHub Pages (https://)!
 * ============================================================================
 */
window.GEO_GLOBE = (function () {
  'use strict';

  const EARTH_R = 1.0;

  /**
   * Geografische coördinaten (graden NB/ZB, OL/WL) -> 3D-vector exact
   * passend op Three.js SphereGeometry UV-mapping (equirectangular):
   *   lon = 0°   -> +X (Greenwich)
   *   lon = +90° -> -Z (Oostelijk halfrond)
   *   lon = -90° -> +Z (Westelijk halfrond)
   *   lat = +90° -> +Y (Noordpool)
   */
  function latLonToVec3(latDeg, lonDeg, radius = EARTH_R) {
    const lat = (latDeg * Math.PI) / 180;
    const lon = (lonDeg * Math.PI) / 180;
    const cosLat = Math.cos(lat);
    return new THREE.Vector3(
      radius * cosLat * Math.cos(lon),
      radius * Math.sin(lat),
      -radius * cosLat * Math.sin(lon)
    );
  }

  function normalizeLon(lon) {
    let v = ((lon + 180) % 360 + 360) % 360 - 180;
    if (v === -180) v = 180;
    return v;
  }

  const HOTSPOTS = {
    australia: {
      id: 'australia',
      label: 'Australië',
      badge: 'Land & Werelddeel',
      title: 'Australië',
      coords: 'ca. 25° ZB · 134° OL (Canberra: 36° ZB, 149° OL)',
      desc: 'Australië ligt helemaal ten zuiden van de evenaar en ver ten oosten van de nulmeridiaan. De Steenbokskeerkring loopt dwars door het warme, droge midden (de Outback).',
      chips: ['Zuidelijk halfrond', 'Oostelijk halfrond', 'Oceanië'],
      lat: -28.5,
      lon: 138.5,
      pinClass: 'pin-australia',
      cardTheme: 'theme-orange'
    },
    netherlands: {
      id: 'netherlands',
      label: 'Nederland',
      badge: 'Ter vergelijking',
      title: 'Nederland',
      coords: 'ca. 52° NB · 5° OL (Amsterdam)',
      desc: 'Nederland ligt op het Noordelijk halfrond (ten noorden van de evenaar) én nét op het Oostelijk halfrond: een klein stukje ten oosten (rechts) van de nulmeridiaan bij Londen.',
      chips: ['Noordelijk halfrond', 'Oostelijk halfrond', 'Europa'],
      lat: 52.1,
      lon: 5.3,
      pinClass: 'pin-netherlands',
      cardTheme: 'theme-blue'
    },
    equator: {
      id: 'equator',
      label: 'Evenaar (0°)',
      badge: 'Breedtecirkel · 0°',
      title: 'De Evenaar',
      coords: '0° breedte (parallel)',
      desc: 'De evenaar is de denkbeeldige lijn precies halverwege de Noordpool en de Zuidpool. Ten noorden ligt Noorderbreedte (NB) en ten zuiden ligt Zuiderbreedte (ZB).',
      chips: ['Noordelijk vs. Zuidelijk halfrond', 'Langste breedtecirkel'],
      lat: 0,
      lon: 82,
      dynamicLon: true,
      pinClass: 'pin-equator',
      cardTheme: 'theme-orange'
    },
    primeMeridian: {
      id: 'primeMeridian',
      label: 'Nulmeridiaan (0°)',
      badge: 'Lengtecirkel · 0°',
      title: 'De Nulmeridiaan (Greenwich)',
      coords: '0° lengte (van Noordpool naar Zuidpool)',
      desc: 'De nulmeridiaan loopt dwars door Greenwich bij Londen. Rechts (ten oosten) ligt het Oostelijk halfrond (OL) en links (ten westen) het Westelijk halfrond (WL).',
      chips: ['Oostelijk vs. Westelijk halfrond', 'Loopt langs Londen'],
      lat: 28,
      lon: 0,
      pinClass: 'pin-prime',
      cardTheme: 'theme-blue'
    },
    tropicCapricorn: {
      id: 'tropicCapricorn',
      label: 'Steenbokskeerkring',
      badge: 'Keerkring · 23,5° ZB',
      title: 'Steenbokskeerkring',
      coords: '23,5° Zuiderbreedte (ZB)',
      desc: 'Deze keerkring loopt dwars door het midden van Australië, vlak bij Alice Springs! Op 21 december staat de zon hier precies loodrecht boven het aardoppervlak.',
      chips: ['Dwars door Australië', 'Grens van de tropen'],
      lat: -23.5,
      lon: 118.0,
      pinClass: 'pin-tropic',
      cardTheme: 'theme-amber'
    }
  };

  /**
   * Scherpe 2048x1024 natuurkundige wereldtextuur (atlas-stijl) getekend uit echte Natural Earth
   * kustlijnen (GEO_WORLD_PATHS) + exacte Australië GeoJSON (AUS_THEMATIC_DATA).
   */
  function buildAtlasEarthTexture(oceanImg, reliefImg) {
    const W = 2048;
    const H = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const oceanGrad = ctx.createLinearGradient(0, 0, 0, H);
    oceanGrad.addColorStop(0.0, '#96c9e8');
    oceanGrad.addColorStop(0.18, '#66aad8');
    oceanGrad.addColorStop(0.5, '#539bcf');
    oceanGrad.addColorStop(0.82, '#66aad8');
    oceanGrad.addColorStop(1.0, '#b3daf0');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, W, H);

    // Op http(s) (GitHub Pages): echte Natural Earth / OSM oceaanbathymetrie compositen
    if (oceanImg && oceanImg.complete && oceanImg.naturalWidth > 0 && window.location.protocol !== 'file:') {
      try {
        ctx.save();
        ctx.globalAlpha = 0.42;
        ctx.drawImage(oceanImg, 0, 0, W, H);
        ctx.restore();
      } catch (_e) {}
    }

    const worldPaths = window.GEO_WORLD_PATHS;
    const sx = W / 1000;
    const sy = H / 500;
    const continentColors = {
      europa: '#bdd6a5',
      azie: '#c7daaa',
      afrika: '#dfd49d',
      'noord-amerika': '#c0d8a5',
      'zuid-amerika': '#bdd8a3',
      oceanie: '#e3c088',
      antarctica: '#eef5f8'
    };

    if (worldPaths) {
      ctx.save();
      ctx.scale(sx, sy);
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      Object.entries(worldPaths).forEach(([continent, paths]) => {
        ctx.fillStyle = continentColors[continent] || '#d5e2c4';
        ctx.strokeStyle = continent === 'antarctica' ? '#b7cbd6' : '#5e7667';
        ctx.lineWidth = 0.72;
        for (let i = 0; i < paths.length; i++) {
          const p2d = new Path2D(paths[i]);
          ctx.fill(p2d);
          ctx.stroke(p2d);
        }
      });
      ctx.restore();

      // Op http(s): echt Natural Earth / OSM bergreliëf (Andes, Himalaya, Alpen, Rockies) binnen landmasker!
      if (reliefImg && reliefImg.complete && reliefImg.naturalWidth > 0 && window.location.protocol !== 'file:') {
        try {
          ctx.save();
          ctx.beginPath();
          ctx.scale(sx, sy);
          const landMask = new Path2D();
          Object.entries(worldPaths).forEach(([continent, paths]) => {
            if (continent === 'antarctica') return;
            for (let i = 0; i < paths.length; i++) landMask.addPath(new Path2D(paths[i]));
          });
          ctx.clip(landMask);
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalAlpha = 0.72;
          ctx.drawImage(reliefImg, 0, 0, W, H);
          ctx.restore();
        } catch (_e) {}
      }
    }

    const lonToX = (lon) => ((lon + 180) / 360) * W;
    const latToY = (lat) => ((90 - lat) / 180) * H;

    // Opvallende markering voor Australië
    const ausGeo = window.AUS_THEMATIC_DATA && window.AUS_THEMATIC_DATA.AUS_COASTLINE;
    if (ausGeo && ausGeo.features) {
      ctx.save();
      ausGeo.features.forEach((feat) => {
        const rings = feat.geometry.coordinates;
        ctx.beginPath();
        rings.forEach((ring) => {
          ring.forEach(([lon, lat], idx) => {
            const x = lonToX(lon);
            const y = latToY(lat);
            if (idx === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          ctx.closePath();
        });

        const ausGrad = ctx.createRadialGradient(
          lonToX(134), latToY(-25), 14,
          lonToX(134), latToY(-25), 145
        );
        ausGrad.addColorStop(0, '#f48b47');
        ausGrad.addColorStop(0.62, '#e46c2b');
        ausGrad.addColorStop(1, '#c85519');

        ctx.fillStyle = ausGrad;
        ctx.fill();
        ctx.lineWidth = 3.6;
        ctx.strokeStyle = '#7d2606';
        ctx.stroke();
      });
      ctx.restore();
    }

    // Duidelijke markering voor Nederland (52.1° NB, 5.3° OL)
    {
      const nlX = lonToX(5.3);
      const nlY = latToY(52.1);
      ctx.save();
      ctx.beginPath();
      ctx.arc(nlX, nlY, 12, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(29, 111, 184, 0.36)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(nlX, nlY, 5.8, 0, Math.PI * 2);
      ctx.fillStyle = '#1d6fb8';
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#ffffff';
      ctx.stroke();
      ctx.restore();
    }

    // Continentnamen
    const continentLabels = [
      { name: 'NOORD-AMERIKA', lat: 46, lon: -102 },
      { name: 'ZUID-AMERIKA', lat: -14, lon: -58 },
      { name: 'EUROPA', lat: 54, lon: 22 },
      { name: 'AFRIKA', lat: 7, lon: 21 },
      { name: 'AZIË', lat: 44, lon: 92 },
      { name: 'OCEANIË', lat: -10, lon: 156 },
      { name: 'ANTARCTICA', lat: -78, lon: 15 }
    ];
    ctx.save();
    ctx.font = '700 21px "Open Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    continentLabels.forEach((lbl) => {
      const x = lonToX(lbl.lon);
      const y = latToY(lbl.lat);
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.strokeText(lbl.name, x, y);
      ctx.fillStyle = 'rgba(32, 58, 52, 0.78)';
      ctx.fillText(lbl.name, x, y);
    });
    ctx.restore();

    const tex = new THREE.CanvasTexture(canvas);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 8;
    return tex;
  }

  function createLatitudeTube(latDeg, radius, tubeRadius, color, lonStart = -180, lonEnd = 180, segments = 160) {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const lon = lonStart + ((lonEnd - lonStart) * i) / segments;
      points.push(latLonToVec3(latDeg, lon, radius));
    }
    const closed = Math.abs(lonEnd - lonStart) >= 359.9;
    const curve = new THREE.CatmullRomCurve3(points, closed);
    const geom = new THREE.TubeGeometry(curve, segments, tubeRadius, 10, closed);
    const mat = new THREE.MeshBasicMaterial({
      color
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.userData.baseColor = new THREE.Color(color);
    return mesh;
  }

  function createMeridianTube(lonDeg, radius, tubeRadius, color, segments = 100) {
    const points = [];
    for (let i = 0; i <= segments; i++) {
      const lat = -89.8 + (179.6 * i) / segments;
      points.push(latLonToVec3(lat, lonDeg, radius));
    }
    const curve = new THREE.CatmullRomCurve3(points, false);
    const geom = new THREE.TubeGeometry(curve, segments, tubeRadius, 10, false);
    const mat = new THREE.MeshBasicMaterial({
      color
    });
    const mesh = new THREE.Mesh(geom, mat);
    mesh.userData.baseColor = new THREE.Color(color);
    return mesh;
  }

  function createDashedMeridian(lonDeg, radius, color) {
    const points = [];
    for (let i = 0; i <= 120; i++) {
      const lat = -89.5 + (179.0 * i) / 120;
      points.push(latLonToVec3(lat, lonDeg, radius));
    }
    const geom = new THREE.BufferGeometry().setFromPoints(points);
    const mat = new THREE.LineDashedMaterial({
      color,
      dashSize: 0.055,
      gapSize: 0.035,
      transparent: true,
      opacity: 0.92
    });
    const line = new THREE.Line(geom, mat);
    line.computeLineDistances();
    return line;
  }

  function createSurfacePin(latDeg, lonDeg, colorHex) {
    const group = new THREE.Group();
    const dir = latLonToVec3(latDeg, lonDeg, 1).normalize();
    group.position.copy(dir.clone().multiplyScalar(EARTH_R + 0.004));
    group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0055, 0.003, 0.065, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    stem.position.y = 0.032;
    group.add(stem);

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 16, 16),
      new THREE.MeshStandardMaterial({
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.55,
        roughness: 0.25
      })
    );
    head.position.y = 0.068;
    group.add(head);

    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.024, 0.044, 28),
      new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.85,
        side: THREE.DoubleSide
      })
    );
    halo.rotation.x = -Math.PI / 2;
    halo.position.y = 0.004;
    group.add(halo);
    group.userData.halo = halo;
    return group;
  }

  function initGlobeModule({ onStateChange, onHotspotClick }) {
    const hostEl = document.getElementById('globeCanvasHost');
    const overlayEl = document.getElementById('globeOverlayLayer');
    const readoutEl = document.getElementById('globeViewReadout');
    const hintToastEl = document.getElementById('globeHintToast');

    const cardEl = document.getElementById('hotspotCard');
    const cardBadgeEl = document.getElementById('hotspotBadge');
    const cardTitleEl = document.getElementById('hotspotTitle');
    const cardCoordsEl = document.getElementById('hotspotCoords');
    const cardDescEl = document.getElementById('hotspotDesc');
    const cardMetaEl = document.getElementById('hotspotMeta');
    const cardCloseBtn = document.getElementById('hotspotCloseBtn');

    const toggleEquator = document.getElementById('toggleEquator');
    const togglePrimeMeridian = document.getElementById('togglePrimeMeridian');
    const toggleMeridian180 = document.getElementById('toggleMeridian180');
    const toggleHemispheres = document.getElementById('toggleHemispheres');
    const toggleTropics = document.getElementById('toggleTropics');
    const togglePolarCircles = document.getElementById('togglePolarCircles');
    const toggleGraticule = document.getElementById('toggleGraticule');
    const hemiModePills = document.querySelectorAll('#hemiModePills .mini-pill');

    const state = {
      equator: true,
      primeMeridian: false,
      meridian180: false,
      hemispheres: false,
      hemisphereMode: 'ns',
      tropics: false,
      polarCircles: false,
      graticule: false,
      clickedHotspots: new Set(),
      activeHotspot: null,
      viewedAustralia: false,
      viewedNetherlands: false,
      hintTarget: null,
      hintUntil: 0
    };

    function emitState() {
      if (typeof onStateChange === 'function') {
        onStateChange({
          ...state,
          clickedHotspots: new Set(state.clickedHotspots)
        });
      }
    }

    // 1. Scène, camera & renderer
    const scene = new THREE.Scene();
    const initialW = hostEl.clientWidth || 720;
    const initialH = hostEl.clientHeight || 500;
    const camera = new THREE.PerspectiveCamera(38, initialW / initialH, 0.1, 100);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initialW, initialH);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.NoToneMapping;
    hostEl.appendChild(renderer.domElement);

    // Gelijkmatige heldere schoolglobe-belichting met rijk contrast
    scene.add(new THREE.AmbientLight(0xffffff, 0.92));
    const keyLight = new THREE.DirectionalLight(0xfffdf8, 0.45);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xcbe5ff, 0.28);
    fillLight.position.set(-5, -3, -4);
    scene.add(fillLight);

    // Subtiele sterrenhemel
    const starCount = 650;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + Math.random() * 26;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    scene.add(new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xdbeafe, size: 0.085, transparent: true, opacity: 0.58 })
    ));

    // 2. Eigen vloeiende sferische orbit-besturing (muis + touch + pinch-zoom!)
    const orbit = {
      lat: 2,
      lon: 84,
      dist: 3.35,
      targetLat: 2,
      targetLon: 84,
      targetDist: 3.35
    };

    const pointers = new Map();
    let prevPinchDist = null;
    const dom = renderer.domElement;

    dom.addEventListener('pointerdown', (e) => {
      dom.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      prevPinchDist = null;
    });

    dom.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      const prev = pointers.get(e.pointerId);
      const dx = e.clientX - prev.x;
      const dy = e.clientY - prev.y;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1) {
        const speed = 0.24 * (orbit.dist / 3.0);
        orbit.targetLon -= dx * speed;
        orbit.targetLat = THREE.MathUtils.clamp(orbit.targetLat + dy * speed, -82, 82);
      } else if (pointers.size === 2) {
        const pts = Array.from(pointers.values());
        const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (prevPinchDist !== null) {
          orbit.targetDist = THREE.MathUtils.clamp(orbit.targetDist - (d - prevPinchDist) * 0.008, 1.62, 4.9);
        }
        prevPinchDist = d;
      }
    });

    function clearPointer(e) {
      pointers.delete(e.pointerId);
      if (pointers.size < 2) prevPinchDist = null;
    }
    dom.addEventListener('pointerup', clearPointer);
    dom.addEventListener('pointercancel', clearPointer);

    dom.addEventListener('wheel', (e) => {
      e.preventDefault();
      orbit.targetDist = THREE.MathUtils.clamp(orbit.targetDist + e.deltaY * 0.0022, 1.62, 4.9);
    }, { passive: false });

    function focusOn(latDeg, lonDeg, dist = 2.8) {
      // Kies altijd de kortste draairichting over de 360°-cirkel
      const currentNorm = normalizeLon(orbit.lon);
      let delta = normalizeLon(lonDeg - currentNorm);
      orbit.targetLon = orbit.lon + delta;
      orbit.targetLat = THREE.MathUtils.clamp(latDeg, -82, 82);
      orbit.targetDist = THREE.MathUtils.clamp(dist, 1.62, 4.9);
    }

    // 3. Aardbol + atmosfeer + aardas
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const earthMat = new THREE.MeshStandardMaterial({
      map: buildAtlasEarthTexture(null),
      roughness: 0.72,
      metalness: 0.04
    });
    globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R, 96, 64), earthMat));

    if (window.location.protocol !== 'file:') {
      const oceanImg = new Image();
      const reliefImg = new Image();
      const refreshTex = () => {
        const oldMap = earthMat.map;
        earthMat.map = buildAtlasEarthTexture(oceanImg, reliefImg);
        earthMat.needsUpdate = true;
        if (oldMap) oldMap.dispose();
      };
      oceanImg.onload = refreshTex;
      reliefImg.onload = refreshTex;
      oceanImg.src = '../wereldkaart/assets/maps/world-ocean-osm.png';
      reliefImg.src = '../wereldkaart/assets/maps/world-relief-osm.png';
    }

    const atmoMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vViewPos;
        void main() {
          float ndotv = clamp(dot(normalize(vNormal), normalize(vViewPos)), 0.0, 1.0);
          float rim = pow(1.0 - ndotv, 2.8);
          gl_FragColor = vec4(0.42, 0.76, 1.0, rim * 0.42);
        }
      `
    });
    globeGroup.add(new THREE.Mesh(new THREE.SphereGeometry(EARTH_R * 1.032, 64, 48), atmoMat));

    globeGroup.add(new THREE.Mesh(
      new THREE.CylinderGeometry(0.005, 0.005, 2.34, 12),
      new THREE.MeshBasicMaterial({ color: 0xbfe3ff, transparent: true, opacity: 0.55 })
    ));

    // 4. Lagen op de 3D-bol
    const equatorGroup = new THREE.Group();
    const equatorMesh = createLatitudeTube(0, EARTH_R + 0.009, 0.0088, 0xf25c24);
    equatorGroup.add(equatorMesh);
    globeGroup.add(equatorGroup);

    const primeGroup = new THREE.Group();
    const primeMesh = createMeridianTube(0, EARTH_R + 0.01, 0.0088, 0x2582f6);
    primeGroup.add(primeMesh);
    const greenwichDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.019, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0x93c5fd })
    );
    greenwichDot.position.copy(latLonToVec3(51.48, 0, EARTH_R + 0.012));
    primeGroup.add(greenwichDot);
    globeGroup.add(primeGroup);

    const meridian180Group = new THREE.Group();
    meridian180Group.add(createDashedMeridian(180, EARTH_R + 0.01, 0x7dd3fc));
    globeGroup.add(meridian180Group);

    // Halfronden (hoog contrast over zowel zee als land + subtiele diagonale arcering)
    const hemiGroup = new THREE.Group();
    const hemiNS = new THREE.Group();
    const hemiEW = new THREE.Group();
    const hemiQuad = new THREE.Group();

    function makeHemiTexture(baseRgba, stripeRgba, dir, repeatX, repeatY) {
      const size = 64;
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      const ctx = c.getContext('2d');
      ctx.fillStyle = baseRgba;
      ctx.fillRect(0, 0, size, size);
      ctx.strokeStyle = stripeRgba;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'square';
      ctx.beginPath();
      const step = 32;
      for (let i = -size; i <= size * 2; i += step) {
        if (dir >= 0) {
          ctx.moveTo(i, size);
          ctx.lineTo(i + size, 0);
        } else {
          ctx.moveTo(i, 0);
          ctx.lineTo(i + size, size);
        }
      }
      ctx.stroke();
      const tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = 4;
      return tex;
    }

    function makeShell(phiStart, phiLen, thetaStart, thetaLen, baseRgba, stripeRgba, dir) {
      const repeatX = Math.max(4, Math.round((phiLen / Math.PI) * 10));
      const repeatY = Math.max(4, Math.round((thetaLen / Math.PI) * 10));
      const tex = makeHemiTexture(baseRgba, stripeRgba, dir, repeatX, repeatY);
      return new THREE.Mesh(
        new THREE.SphereGeometry(EARTH_R + 0.0038, 64, 40, phiStart, phiLen, thetaStart, thetaLen),
        new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.FrontSide })
      );
    }

    function makeSeamLat(latDeg) {
      const m = createLatitudeTube(latDeg, EARTH_R + 0.0052, 0.0032, 0xffffff);
      m.material.transparent = true;
      m.material.opacity = 0.65;
      return m;
    }

    function makeSeamLon(lonDeg) {
      const m = createMeridianTube(lonDeg, EARTH_R + 0.0052, 0.0032, 0xffffff);
      m.material.transparent = true;
      m.material.opacity = 0.65;
      return m;
    }

    const HEMI_NORTH = ['rgba(250, 204, 21, 0.38)', 'rgba(255, 251, 204, 0.24)', 1];
    const HEMI_SOUTH = ['rgba(236, 72, 153, 0.40)', 'rgba(255, 224, 240, 0.24)', -1];
    const HEMI_WEST  = ['rgba(168, 85, 247, 0.42)', 'rgba(243, 232, 255, 0.24)', -1];
    const HEMI_EAST  = ['rgba(249, 115, 22, 0.42)', 'rgba(255, 237, 213, 0.24)', 1];

    hemiNS.add(
      makeShell(0, Math.PI * 2, 0, Math.PI / 2, ...HEMI_NORTH),
      makeShell(0, Math.PI * 2, Math.PI / 2, Math.PI / 2, ...HEMI_SOUTH),
      makeSeamLat(0)
    );
    hemiEW.add(
      makeShell(0, Math.PI, 0, Math.PI, ...HEMI_WEST),
      makeShell(Math.PI, Math.PI, 0, Math.PI, ...HEMI_EAST),
      makeSeamLon(0),
      makeSeamLon(180)
    );
    hemiQuad.add(
      makeShell(0, Math.PI, 0, Math.PI / 2, ...HEMI_WEST),
      makeShell(Math.PI, Math.PI, 0, Math.PI / 2, ...HEMI_NORTH),
      makeShell(0, Math.PI, Math.PI / 2, Math.PI / 2, ...HEMI_EAST),
      makeShell(Math.PI, Math.PI, Math.PI / 2, Math.PI / 2, ...HEMI_SOUTH),
      makeSeamLat(0),
      makeSeamLon(0),
      makeSeamLon(180)
    );
    hemiGroup.add(hemiNS, hemiEW, hemiQuad);
    globeGroup.add(hemiGroup);

    // Keerkringen & Poolcirkels
    const tropicsGroup = new THREE.Group();
    const cancerMesh = createLatitudeTube(23.5, EARTH_R + 0.0075, 0.0058, 0xeab308);
    const capricornMesh = createLatitudeTube(-23.5, EARTH_R + 0.0082, 0.0072, 0xf59e0b);
    const capricornAusHighlight = createLatitudeTube(-23.5, EARTH_R + 0.0115, 0.011, 0xfff08a, 113, 154, 48);
    tropicsGroup.add(cancerMesh, capricornMesh, capricornAusHighlight);
    globeGroup.add(tropicsGroup);

    const polarGroup = new THREE.Group();
    polarGroup.add(createLatitudeTube(66.5, EARTH_R + 0.007, 0.0048, 0x7dd3fc));
    polarGroup.add(createLatitudeTube(-66.5, EARTH_R + 0.007, 0.0048, 0x7dd3fc));
    globeGroup.add(polarGroup);

    // Gradennet
    const graticuleGroup = new THREE.Group();
    const gridLineMat = new THREE.LineBasicMaterial({ color: 0xe6f2ff, transparent: true, opacity: 0.42 });
    [-60, -30, 0, 30, 60].forEach((lat) => {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 4) pts.push(latLonToVec3(lat, lon, EARTH_R + 0.005));
      graticuleGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridLineMat));
    });
    for (let lon = -150; lon <= 180; lon += 30) {
      const pts = [];
      for (let lat = -88; lat <= 88; lat += 4) pts.push(latLonToVec3(lat, lon, EARTH_R + 0.005));
      graticuleGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gridLineMat));
    }
    const poleDotGeom = new THREE.SphereGeometry(0.017, 14, 14);
    const poleDotMat = new THREE.MeshBasicMaterial({ color: 0xe6f2ff });
    [90, -90].forEach((lat) => {
      const dot = new THREE.Mesh(poleDotGeom, poleDotMat);
      dot.position.copy(latLonToVec3(lat, 0, EARTH_R + 0.008));
      graticuleGroup.add(dot);
    });
    globeGroup.add(graticuleGroup);

    // 3D-pins Australië & Nederland
    const ausPin3D = createSurfacePin(-25.2, 134.0, 0xf25c24);
    const nlPin3D = createSurfacePin(52.1, 5.3, 0x2582f6);
    globeGroup.add(ausPin3D, nlPin3D);

    // 5. 2D-hotspots & labels
    const pinEls = {};
    Object.values(HOTSPOTS).forEach((hs) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `globe-pin ${hs.pinClass}`;
      btn.dataset.hotspotId = hs.id;
      btn.innerHTML = `<span class="globe-pin-dot"></span><span>${hs.label}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        openHotspot(hs.id, true);
      });
      overlayEl.appendChild(btn);
      pinEls[hs.id] = btn;
    });

    const floatSpecs = [
      { text: 'Noordelijk halfrond (NB)', lat: 36, lon: 30, dynamicLon: true, cls: 'globe-hemi-label hemi-north', group: 'hemi-ns' },
      { text: 'Zuidelijk halfrond (ZB)', lat: -36, lon: 30, dynamicLon: true, cls: 'globe-hemi-label hemi-south', group: 'hemi-ns' },
      { text: 'Oostelijk halfrond (OL)', lat: 14, lon: 75, cls: 'globe-hemi-label hemi-east', group: 'hemi-ew' },
      { text: 'Oostelijk halfrond (OL)', lat: -12, lon: 132, cls: 'globe-hemi-label hemi-east', group: 'hemi-ew' },
      { text: 'Westelijk halfrond (WL)', lat: 16, lon: -65, cls: 'globe-hemi-label hemi-west', group: 'hemi-ew' },
      { text: 'Zuidelijk + Oostelijk', lat: -40, lon: 118, cls: 'globe-hemi-label hemi-south', group: 'hemi-quad' },
      { text: 'Noordelijk + Oostelijk', lat: 35, lon: 70, cls: 'globe-hemi-label hemi-north', group: 'hemi-quad' },
      { text: 'Noordelijk + Westelijk', lat: 34, lon: -75, cls: 'globe-hemi-label hemi-west', group: 'hemi-quad' },
      { text: 'Zuidelijk + Westelijk', lat: -30, lon: -65, cls: 'globe-hemi-label hemi-east', group: 'hemi-quad' },
      { text: 'Kreeftskeerkring · 23,5° NB', lat: 23.5, lon: 25, dynamicLon: true, cls: 'globe-line-label', group: 'tropics' },
      { text: 'Noordpoolcirkel · 66,5° NB', lat: 66.5, lon: 25, dynamicLon: true, cls: 'globe-line-label', group: 'polar' },
      { text: 'Zuidpoolcirkel · 66,5° ZB', lat: -66.5, lon: 120, dynamicLon: true, cls: 'globe-line-label', group: 'polar' },
      { text: '180°-meridiaan', lat: 12, lon: 180, cls: 'globe-line-label', group: 'm180' },
      { text: '90° NB', lat: 90, lon: 0, isPole: true, cls: 'globe-grid-label globe-pole-label', group: 'grid' },
      { text: '90° ZB', lat: -90, lon: 0, isPole: true, cls: 'globe-grid-label globe-pole-label', group: 'grid' },
      { text: '60° NB', lat: 60, lon: 15, dynamicLon: true, cls: 'globe-grid-label', group: 'grid' },
      { text: '30° NB', lat: 30, lon: 15, dynamicLon: true, cls: 'globe-grid-label', group: 'grid' },
      { text: '30° ZB', lat: -30, lon: 15, dynamicLon: true, cls: 'globe-grid-label', group: 'grid' },
      { text: '60° ZB', lat: -60, lon: 15, dynamicLon: true, cls: 'globe-grid-label', group: 'grid' },
      { text: '0°', lat: -8, lon: 0, cls: 'globe-grid-label', group: 'grid' },
      { text: '60° OL', lat: -8, lon: 60, cls: 'globe-grid-label', group: 'grid' },
      { text: '120° OL', lat: -8, lon: 120, cls: 'globe-grid-label', group: 'grid' },
      { text: '150° OL', lat: -8, lon: 150, cls: 'globe-grid-label', group: 'grid' },
      { text: '60° WL', lat: -8, lon: -60, cls: 'globe-grid-label', group: 'grid' },
      { text: '120° WL', lat: -8, lon: -120, cls: 'globe-grid-label', group: 'grid' }
    ];

    const floatEls = floatSpecs.map((spec) => {
      const el = document.createElement('div');
      el.className = `globe-float-label ${spec.cls}`;
      el.textContent = spec.text;
      overlayEl.appendChild(el);
      return { spec, el };
    });

    function openHotspot(id, shouldFocus = false) {
      const hs = HOTSPOTS[id];
      if (!hs) return;
      state.activeHotspot = id;
      state.clickedHotspots.add(id);
      if (id === 'australia') state.viewedAustralia = true;
      if (id === 'netherlands') state.viewedNetherlands = true;

      cardEl.hidden = false;
      cardEl.className = `hotspot-card ${hs.cardTheme}`;
      cardBadgeEl.textContent = hs.badge;
      cardTitleEl.textContent = hs.title;
      cardCoordsEl.textContent = hs.coords;
      cardDescEl.textContent = hs.desc;
      cardMetaEl.innerHTML = hs.chips.map((c) => `<span class="hotspot-chip">${c}</span>`).join('');

      Object.entries(pinEls).forEach(([pid, el]) => {
        el.classList.toggle('active', pid === id);
      });

      if (shouldFocus && !hs.dynamicLon) {
        focusOn(hs.lat, hs.lon, id === 'netherlands' ? 2.55 : 2.75);
      }

      if (typeof onHotspotClick === 'function') onHotspotClick(id);
      emitState();
    }

    function closeHotspot() {
      state.activeHotspot = null;
      cardEl.hidden = true;
      Object.values(pinEls).forEach((el) => el.classList.remove('active'));
    }
    cardCloseBtn.addEventListener('click', closeHotspot);

    // 6. Toggles
    function applyLayerVisibility() {
      equatorGroup.visible = state.equator;
      primeGroup.visible = state.primeMeridian;
      meridian180Group.visible = state.meridian180;
      hemiGroup.visible = state.hemispheres;
      hemiNS.visible = state.hemispheres && state.hemisphereMode === 'ns';
      hemiEW.visible = state.hemispheres && state.hemisphereMode === 'ew';
      hemiQuad.visible = state.hemispheres && state.hemisphereMode === 'quad';
      tropicsGroup.visible = state.tropics;
      polarGroup.visible = state.polarCircles;
      graticuleGroup.visible = state.graticule;

      toggleEquator.checked = state.equator;
      togglePrimeMeridian.checked = state.primeMeridian;
      toggleMeridian180.checked = state.meridian180;
      toggleHemispheres.checked = state.hemispheres;
      toggleTropics.checked = state.tropics;
      togglePolarCircles.checked = state.polarCircles;
      toggleGraticule.checked = state.graticule;

      hemiModePills.forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.hemiMode === state.hemisphereMode);
      });
    }

    toggleEquator.addEventListener('change', () => { state.equator = toggleEquator.checked; applyLayerVisibility(); emitState(); });
    togglePrimeMeridian.addEventListener('change', () => { state.primeMeridian = togglePrimeMeridian.checked; applyLayerVisibility(); emitState(); });
    toggleMeridian180.addEventListener('change', () => {
      state.meridian180 = toggleMeridian180.checked;
      if (state.meridian180) state.primeMeridian = true;
      applyLayerVisibility();
      emitState();
    });
    toggleHemispheres.addEventListener('change', () => { state.hemispheres = toggleHemispheres.checked; applyLayerVisibility(); emitState(); });
    hemiModePills.forEach((pill) => {
      pill.addEventListener('click', () => {
        state.hemisphereMode = pill.dataset.hemiMode;
        state.hemispheres = true;
        applyLayerVisibility();
        emitState();
      });
    });
    toggleTropics.addEventListener('change', () => { state.tropics = toggleTropics.checked; applyLayerVisibility(); emitState(); });
    togglePolarCircles.addEventListener('change', () => { state.polarCircles = togglePolarCircles.checked; applyLayerVisibility(); emitState(); });
    toggleGraticule.addEventListener('change', () => { state.graticule = toggleGraticule.checked; applyLayerVisibility(); emitState(); });

    // Snelknoppen
    document.getElementById('btnFocusAustralia').addEventListener('click', () => {
      state.viewedAustralia = true;
      focusOn(-24, 134, 2.55);
      openHotspot('australia', false);
    });
    document.getElementById('btnFocusNetherlands').addEventListener('click', () => {
      state.viewedNetherlands = true;
      state.primeMeridian = true;
      applyLayerVisibility();
      focusOn(49, 3, 2.35);
      openHotspot('netherlands', false);
    });
    document.getElementById('btnResetGlobe').addEventListener('click', () => {
      closeHotspot();
      focusOn(2, 84, 3.35);
    });

    // Hints
    let hintToastTimer = null;
    function pulseHint(target, toastText = '') {
      state.hintTarget = target;
      state.hintUntil = performance.now() + 5500;
      document.querySelectorAll('.layer-toggle.hint-glow').forEach((el) => el.classList.remove('hint-glow'));
      Object.values(pinEls).forEach((el) => el.classList.remove('hint-pulse'));

      if (target === 'equator') {
        state.equator = true;
        document.getElementById('wrapToggleEquator')?.classList.add('hint-glow');
        pinEls.equator?.classList.add('hint-pulse');
      } else if (target === 'primeMeridian') {
        state.primeMeridian = true;
        document.getElementById('wrapTogglePrime')?.classList.add('hint-glow');
        pinEls.primeMeridian?.classList.add('hint-pulse');
      } else if (target === 'tropicCapricorn') {
        state.tropics = true;
        document.getElementById('wrapToggleTropics')?.classList.add('hint-glow');
        pinEls.tropicCapricorn?.classList.add('hint-pulse');
      } else if (target === 'australia') {
        pinEls.australia?.classList.add('hint-pulse');
      } else if (target === 'netherlands') {
        pinEls.netherlands?.classList.add('hint-pulse');
      }

      applyLayerVisibility();
      if (toastText) {
        hintToastEl.textContent = toastText;
        hintToastEl.hidden = false;
        clearTimeout(hintToastTimer);
        hintToastTimer = setTimeout(() => { hintToastEl.hidden = true; }, 5200);
      }
      emitState();
    }

    function setLayers(patch) {
      Object.assign(state, patch);
      applyLayerVisibility();
      emitState();
    }

    // 7. Projectie 3D -> 2D overlay
    const projVec = new THREE.Vector3();
    const camNorm = new THREE.Vector3();
    let lastReadoutUpdate = 0;

    function projectToOverlay(worldPos, width, height, minDot = 0.14) {
      camNorm.copy(camera.position).normalize();
      const facing = worldPos.clone().normalize().dot(camNorm);
      if (facing < minDot) return { visible: false };

      projVec.copy(worldPos).project(camera);
      if (projVec.z > 1) return { visible: false };

      const x = (projVec.x * 0.5 + 0.5) * width;
      const y = (-projVec.y * 0.5 + 0.5) * height;
      if (x < -40 || x > width + 40 || y < -30 || y > height + 30) return { visible: false };
      return { visible: true, x, y, facing };
    }

    function updateOverlay(now) {
      const w = hostEl.clientWidth;
      const h = hostEl.clientHeight;
      if (!w || !h) return;

      const centerLat = orbit.lat;
      const centerLon = normalizeLon(orbit.lon);

      if (!state.viewedAustralia) {
        const ausDir = latLonToVec3(-25, 134, 1).normalize();
        if (ausDir.dot(camera.position.clone().normalize()) > 0.72) {
          state.viewedAustralia = true;
          emitState();
        }
      }
      if (!state.viewedNetherlands) {
        const nlDir = latLonToVec3(52, 5, 1).normalize();
        if (nlDir.dot(camera.position.clone().normalize()) > 0.78) {
          state.viewedNetherlands = true;
          emitState();
        }
      }

      if (now - lastReadoutUpdate > 140) {
        lastReadoutUpdate = now;
        const ns = centerLat >= 0 ? 'NB' : 'ZB';
        const ew = centerLon >= 0 ? 'OL' : 'WL';
        const hNS = centerLat >= 0 ? 'Noordelijk' : 'Zuidelijk';
        const hEW = centerLon >= 0 ? 'Oostelijk' : 'Westelijk';
        readoutEl.textContent = `Midden beeld: ${Math.abs(Math.round(centerLat))}° ${ns}, ${Math.abs(Math.round(centerLon))}° ${ew} (${hNS} & ${hEW})`;
      }

      Object.values(HOTSPOTS).forEach((hs) => {
        const el = pinEls[hs.id];
        let show = true;
        if (hs.id === 'equator' && !state.equator) show = false;
        if (hs.id === 'primeMeridian' && !state.primeMeridian) show = false;
        if (hs.id === 'tropicCapricorn' && !state.tropics) show = false;
        if (!show) { el.style.display = 'none'; return; }

        const lon = hs.dynamicLon ? centerLon : hs.lon;
        const extraR = (hs.id === 'australia' || hs.id === 'netherlands') ? 0.085 : 0.025;
        const p = projectToOverlay(latLonToVec3(hs.lat, lon, EARTH_R + extraR), w, h, 0.16);
        if (!p.visible) {
          el.style.display = 'none';
        } else {
          el.style.display = 'inline-flex';
          el.style.left = `${p.x.toFixed(1)}px`;
          el.style.top = `${p.y.toFixed(1)}px`;
          el.style.opacity = Math.min(1, (p.facing - 0.12) * 3.5).toFixed(2);
        }
      });

      floatEls.forEach(({ spec, el }) => {
        let show = false;
        if (spec.group === 'hemi-ns') show = state.hemispheres && state.hemisphereMode === 'ns';
        else if (spec.group === 'hemi-ew') show = state.hemispheres && state.hemisphereMode === 'ew';
        else if (spec.group === 'hemi-quad') show = state.hemispheres && state.hemisphereMode === 'quad';
        else if (spec.group === 'tropics') show = state.tropics;
        else if (spec.group === 'polar') show = state.polarCircles;
        else if (spec.group === 'm180') show = state.meridian180;
        else if (spec.group === 'grid') show = state.graticule;
        if (!show) { el.style.display = 'none'; return; }

        const lon = spec.dynamicLon ? centerLon : spec.lon;
        const extraR = spec.isPole ? 0.045 : 0.022;
        const minDot = spec.isPole ? -0.06 : 0.22;
        const p = projectToOverlay(latLonToVec3(spec.lat, lon, EARTH_R + extraR), w, h, minDot);
        if (!p.visible) {
          el.style.display = 'none';
        } else {
          el.style.display = 'block';
          el.style.left = `${p.x.toFixed(1)}px`;
          const topY = spec.isPole ? THREE.MathUtils.clamp(p.y, 14, h - 14) : p.y;
          el.style.top = `${topY.toFixed(1)}px`;
          const alpha = spec.isPole
            ? Math.min(1, Math.max(0.78, (p.facing + 0.14) * 3.2))
            : Math.min(1, (p.facing - 0.18) * 3.2);
          el.style.opacity = alpha.toFixed(2);
        }
      });
    }

    function resize() {
      const w = hostEl.clientWidth;
      const h = hostEl.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(resize).observe(hostEl);
    }
    window.addEventListener('resize', resize);

    function animate(now) {
      requestAnimationFrame(animate);

      // Zachte damping naar doel-coördinaten
      orbit.lat += (orbit.targetLat - orbit.lat) * 0.11;
      orbit.lon += (orbit.targetLon - orbit.lon) * 0.11;
      orbit.dist += (orbit.targetDist - orbit.dist) * 0.11;

      camera.position.copy(latLonToVec3(orbit.lat, orbit.lon, orbit.dist));
      camera.lookAt(0, 0, 0);

      const pulse = 1 + 0.16 * Math.sin(now * 0.0045);
      ausPin3D.userData.halo.scale.set(pulse, pulse, 1);
      nlPin3D.userData.halo.scale.set(pulse, pulse, 1);

      const hintActive = now < state.hintUntil;
      const flashMix = hintActive ? (0.5 + 0.5 * Math.sin(now * 0.012)) : 0;
      const whiteCol = new THREE.Color(0xffffff);
      const applyRingPulse = (mesh, isTarget) => {
        if (isTarget && hintActive) {
          mesh.material.color.copy(mesh.userData.baseColor).lerp(whiteCol, flashMix * 0.78);
        } else {
          mesh.material.color.copy(mesh.userData.baseColor);
        }
      };
      applyRingPulse(equatorMesh, state.hintTarget === 'equator');
      applyRingPulse(primeMesh, state.hintTarget === 'primeMeridian');
      applyRingPulse(capricornMesh, state.hintTarget === 'tropicCapricorn');
      applyRingPulse(capricornAusHighlight, state.hintTarget === 'tropicCapricorn');

      if (!hintActive && state.hintTarget) {
        state.hintTarget = null;
        document.querySelectorAll('.layer-toggle.hint-glow').forEach((el) => el.classList.remove('hint-glow'));
        Object.values(pinEls).forEach((el) => el.classList.remove('hint-pulse'));
      }

      renderer.render(scene, camera);
      updateOverlay(now);
    }

    applyLayerVisibility();
    requestAnimationFrame(animate);

    return {
      focusOn,
      setLayers,
      openHotspot,
      closeHotspot,
      pulseHint,
      resize,
      getState: () => ({ ...state, clickedHotspots: new Set(state.clickedHotspots) })
    };
  }

  return { initGlobeModule, HOTSPOTS };
})();
