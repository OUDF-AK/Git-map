/* ==========================================================================
   ITCZ & Moesson 3D — GeoAtlas Hoofdapplicatie, Camera, Modals & 3D-Labels
   ========================================================================== */

(function () {
  'use strict';

  function initItczMoessonApp() {
    if (window.__itczAppInitialized) return;
    if (!window.THREE) return;
    window.__itczAppInitialized = true;

    const DATA = window.ITCZ_MOESSON_DATA;
    const TEX = window.ITCZ_TEXTURES;
    const SCENES = window.ITCZ_SCENES;

    // ======================================================================
    // DOM-referenties
    // ======================================================================
    const container = document.getElementById('webgl-container');
    const leaderSvg = document.getElementById('leader-svg');
    const hotspotsLayer = document.getElementById('hotspots-layer');
    const loadingOverlay = document.getElementById('loading-overlay');
    const itczMapStage = document.getElementById('itcz-map-stage');
    const cameraBar = document.getElementById('camera-bar');
    const controlsHint = document.getElementById('controls-hint');

    // Label uitleg-popover
    const labelPopover = document.getElementById('label-popover');
    const lpDot = document.getElementById('lp-dot');
    const lpTitle = document.getElementById('lp-title');
    const lpBody = document.getElementById('lp-body');
    const lpClose = document.getElementById('lp-close');
    const lpGlossaryBtn = document.getElementById('lp-glossary-btn');

    // Top bar
    const sectionPills = Array.from(document.querySelectorAll('#section-nav .sec-pill'));
    const btnOpenPractice = document.getElementById('btn-open-practice');
    const btnGlossary = document.getElementById('btn-glossary');
    const btnOpenSummary = document.getElementById('btn-open-summary');
    const btnToggleRotate = document.getElementById('btn-toggle-rotate');
    const btnToggleLabels = document.getElementById('btn-toggle-labels');

    // Linkerpaneel
    const infoPanel = document.getElementById('info-panel');
    const btnCollapsePanel = document.getElementById('btn-collapse-panel');
    const btnReopenPanel = document.getElementById('btn-reopen-panel');
    const phaseBadge = document.getElementById('phase-badge');
    const phaseTitle = document.getElementById('phase-title');
    const phaseSummary = document.getElementById('phase-summary');
    const phaseDetail = document.getElementById('phase-detail');
    const metricsGrid = document.getElementById('metrics-grid');
    const phasePoints = document.getElementById('phase-points');
    const phaseTerms = document.getElementById('phase-terms');
    const goalsList = document.getElementById('learning-goals-list');
    const btnPrevPhase = document.getElementById('btn-prev-phase');
    const btnNextPhase = document.getElementById('btn-next-phase');

    // Fase-specifieke bediening in het linkerpaneel
    const controlBoxes = {
      1: document.getElementById('control-phase-1'),
      2: document.getElementById('control-phase-2'),
      3: document.getElementById('control-phase-3'),
      4: document.getElementById('control-phase-4'),
      5: document.getElementById('control-phase-5')
    };

    // Fase 5 (2D ITCZ-kaart) DOM-referenties
    const mapSubtabs = Array.from(document.querySelectorAll('#control-phase-5 .map-subtab'));
    const mapSubpanelLayers = document.getElementById('map-subpanel-layers');
    const mapSubpanelQuiz = document.getElementById('map-subpanel-quiz');
    const mapLayerChecks = Array.from(document.querySelectorAll('#control-phase-5 input[data-map-layer]'));
    const mapPresetBtns = Array.from(document.querySelectorAll('#control-phase-5 .itcz-preset-btn'));
    const mapQuizBox = document.getElementById('map-quiz-box');
    const mapRegionBtns = Array.from(document.querySelectorAll('#itcz-map-stage .itcz-chip[data-map-region]'));
    const mapBasemapBtns = Array.from(document.querySelectorAll('#itcz-map-stage .itcz-chip[data-map-basemap]'));
    const mapBtnPlay = document.getElementById('map-btn-play');
    const mapMonthSlider = document.getElementById('map-month-slider');
    const mapMonthBtns = Array.from(document.querySelectorAll('#map-month-strip .itcz-month-btn'));
    const mapTimelineReadout = document.getElementById('map-timeline-readout');

    const tradesReadout = document.getElementById('trades-readout');
    const btnTradesOn = document.getElementById('btn-trades-on');
    const btnTradesOff = document.getElementById('btn-trades-off');

    const hadleySunReadout = document.getElementById('hadley-sun-readout');
    const hadleySunButtons = Array.from(document.querySelectorAll('#hadley-sun-buttons .seg-btn'));

    const monthSlider = document.getElementById('month-slider');
    const monthReadout = document.getElementById('month-readout');
    const monthTicks = Array.from(document.querySelectorAll('#month-ticks .tick-btn'));
    const btnPlayCycle = document.getElementById('btn-play-cycle');

    const seasonReadout = document.getElementById('season-readout');
    const btnSeasonSummer = document.getElementById('btn-season-summer');
    const btnSeasonWinter = document.getElementById('btn-season-winter');

    // Onderste camerabalk
    const camPresetBtns = Array.from(document.querySelectorAll('#camera-bar .cam-btn[data-cam-preset]'));
    const btnResetCam = document.getElementById('btn-reset-cam');
    const btnZoomIn = document.getElementById('btn-zoom-in');
    const btnZoomOut = document.getElementById('btn-zoom-out');

    // Begrippenlijst modal
    const glossaryModal = document.getElementById('glossary-modal');
    const glossaryClose = document.getElementById('glossary-close');
    const glossaryCount = document.getElementById('glossary-count');
    const glossarySearch = document.getElementById('glossary-search');
    const glossaryLevelBtns = Array.from(document.querySelectorAll('#glossary-level-filters .glossary-level-btn'));
    const glossaryFiltersWrap = document.getElementById('glossary-filters');
    const glossaryList = document.getElementById('glossary-list');

    // Samenvatting modal
    const summaryModal = document.getElementById('summary-modal');
    const summaryClose = document.getElementById('summary-close');
    const summaryZones = document.getElementById('summary-zones');
    const summaryText = document.getElementById('summary-text');
    const btnSummaryIndia = document.getElementById('btn-summary-india');
    const btnSummaryContinue = document.getElementById('btn-summary-continue');

    // Oefenen modal (Vragen + Regenschaduw-vergelijker)
    const practiceModal = document.getElementById('practice-modal');
    const practiceClose = document.getElementById('practice-close');
    const practiceTabs = Array.from(document.querySelectorAll('#practice-modal .practice-tab'));
    const practicePanelQuestions = document.getElementById('practice-panel-questions');
    const practicePanelRainshadow = document.getElementById('practice-panel-rainshadow');

    // ======================================================================
    // Three.js Renderer, Schaduwen, PMREM Sky Environment & Buitenlucht-Skybox
    // ======================================================================
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgDark = new THREE.Color(0x0b1722);   // Diepe sterrenhemel voor wereldbol
    const bgLight = new THREE.Color(0xe6edf2);  // Zachte horizonkleur voor lichte maquettefasen
    scene.background = bgDark.clone();
    let targetBg = bgDark.clone();

    // Procedurele PMREM Sky Environment voor realistische luchtreflecties op water & reliëf
    const pmremGen = new THREE.PMREMGenerator(renderer);
    pmremGen.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    const envDome = new THREE.Mesh(
      new THREE.SphereGeometry(20, 24, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        vertexShader: [
          'varying vec3 vWorldPos;',
          'void main() {',
          '  vWorldPos = position;',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}'
        ].join('\n'),
        fragmentShader: [
          'varying vec3 vWorldPos;',
          'void main() {',
          '  float h = normalize(vWorldPos).y;',
          '  vec3 ground = vec3(0.42, 0.44, 0.40);',
          '  vec3 horizon = vec3(0.95, 0.93, 0.88);',
          '  vec3 zenith = vec3(0.55, 0.75, 0.92);',
          '  vec3 col = h < 0.0 ? mix(horizon, ground, clamp(-h * 2.5, 0.0, 1.0)) : mix(horizon, zenith, pow(clamp(h, 0.0, 1.0), 0.7));',
          '  float sunGlow = pow(max(0.0, dot(normalize(vWorldPos), normalize(vec3(-0.5, 0.75, 0.45)))), 18.0);',
          '  col += vec3(1.0, 0.94, 0.78) * sunGlow * 0.65;',
          '  gl_FragColor = vec4(col, 1.0);',
          '}'
        ].join('\n')
      })
    );
    envScene.add(envDome);
    const skyEnvTex = pmremGen.fromScene(envScene, 0.04).texture;
    pmremGen.dispose();

    // Buitenlucht-skybox (zichtbaar in Fase 02 Hadleycel & Fase 04 India)
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(76, 32, 20),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        toneMapped: true,
        vertexShader: [
          'varying vec3 vDir;',
          'void main() {',
          '  vDir = normalize(position);',
          '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
          '}'
        ].join('\n'),
        fragmentShader: [
          'varying vec3 vDir;',
          'void main() {',
          '  float h = vDir.y;',
          '  vec3 topCol = vec3(0.66, 0.80, 0.90);',
          '  vec3 midCol = vec3(0.84, 0.90, 0.95);',
          '  vec3 horizonCol = vec3(0.95, 0.93, 0.89);',
          '  vec3 belowCol = vec3(0.87, 0.89, 0.91);',
          '  vec3 col = h >= 0.0',
          '    ? mix(horizonCol, mix(midCol, topCol, pow(clamp(h, 0.0, 1.0), 0.75)), smoothstep(0.0, 0.55, h))',
          '    : mix(horizonCol, belowCol, clamp(-h * 3.0, 0.0, 1.0));',
          '  gl_FragColor = vec4(col, 1.0);',
          '  #include <tonemapping_fragment>',
          '  #include <encodings_fragment>',
          '}'
        ].join('\n')
      })
    );
    skyDome.visible = false;
    scene.add(skyDome);

    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 140);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.42);
    const hemiLight = new THREE.HemisphereLight(0xdceeff, 0x3b4844, 0.44);
    const sunLight = new THREE.DirectionalLight(0xfff7e6, 1.48);
    sunLight.position.set(-7.5, 11.5, 7.5);
    sunLight.castShadow = false;
    sunLight.shadow.mapSize.set(2048, 2048);
    sunLight.shadow.bias = -0.0004;
    sunLight.shadow.normalBias = 0.032;
    sunLight.shadow.camera.left = -9.5;
    sunLight.shadow.camera.right = 9.5;
    sunLight.shadow.camera.top = 9.5;
    sunLight.shadow.camera.bottom = -9.5;
    sunLight.shadow.camera.near = 1.5;
    sunLight.shadow.camera.far = 34;
    const rimLight = new THREE.DirectionalLight(0x7cc4e8, 0.36);
    rimLight.position.set(7, 4, -6);
    scene.add(ambientLight, hemiLight, sunLight, rimLight);

    // ======================================================================
    // Soepele Orbit/Pan/Zoom Cameracontroller
    // (Doelpunten licht links van het object zodat het 3D-model rechts naast
    //  het linker uitlegpaneel gecentreerd staat!)
    // ======================================================================
    const camState = {
      radius: 3.55,
      theta: 2.18,
      phi: 1.32,
      target: new THREE.Vector3(0, 0, 0),
      goalRadius: 3.55,
      goalTheta: 2.18,
      goalPhi: 1.32,
      goalTarget: new THREE.Vector3(0, 0, 0),
      minRadius: 1.55,
      maxRadius: 22.0
    };

    const PHASE_CAMERAS = {
      1: { radius: 3.65, theta: 2.18, phi: 1.46, target: [0.22, -0.02, 0.30], minR: 1.55, maxR: 7.5 },
      2: { radius: 15.8, theta: 0.12, phi: 1.28, target: [-1.75, 1.25, 0.0],  minR: 6.5,  maxR: 22.0 },
      3: { radius: 3.45, theta: 2.66, phi: 1.32, target: [0.30, 0.02, 0.16],  minR: 1.55, maxR: 7.5 },
      4: { radius: 14.8, theta: -0.08, phi: 0.92, target: [-1.80, -0.15, 0.65], minR: 6.0, maxR: 22.0 }
    };

    function setCameraForPhase(phaseId, immediate) {
      const cfg = PHASE_CAMERAS[phaseId];
      if (!cfg) return;
      camState.minRadius = cfg.minR;
      camState.maxRadius = cfg.maxR;
      camState.goalRadius = cfg.radius;
      camState.goalTheta = cfg.theta;
      camState.goalPhi = cfg.phi;
      camState.goalTarget.set(cfg.target[0], cfg.target[1], cfg.target[2]);
      if (immediate) {
        camState.radius = cfg.radius;
        camState.theta = cfg.theta;
        camState.phi = cfg.phi;
        camState.target.copy(camState.goalTarget);
      }
    }

    function updateCamera(dt) {
      const k = Math.min(1, dt * 6.5);
      camState.radius += (camState.goalRadius - camState.radius) * k;
      let dTheta = camState.goalTheta - camState.theta;
      while (dTheta > Math.PI) dTheta -= Math.PI * 2;
      while (dTheta < -Math.PI) dTheta += Math.PI * 2;
      camState.theta += dTheta * k;
      camState.phi += (camState.goalPhi - camState.phi) * k;
      camState.target.lerp(camState.goalTarget, k);

      const sinPhi = Math.sin(camState.phi);
      camera.position.set(
        camState.target.x + camState.radius * sinPhi * Math.sin(camState.theta),
        camState.target.y + camState.radius * Math.cos(camState.phi),
        camState.target.z + camState.radius * sinPhi * Math.cos(camState.theta)
      );
      camera.lookAt(camState.target);
    }

    // Muis- en touchbediening
    let isDragging = false;
    let dragMode = 'orbit';
    let lastX = 0;
    let lastY = 0;
    let pinchStartDist = 0;
    let pinchStartRadius = 0;

    renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    renderer.domElement.addEventListener('pointerdown', (e) => {
      isDragging = true;
      dragMode = e.button === 2 || e.shiftKey ? 'pan' : 'orbit';
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    });

    renderer.domElement.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (dragMode === 'orbit') {
        camState.goalTheta -= dx * 0.0065;
        camState.goalPhi = TEX.clamp(camState.goalPhi - dy * 0.0065, 0.22, Math.PI - 0.28);
      } else {
        const panScale = camState.radius * 0.0014;
        const right = new THREE.Vector3();
        const up = new THREE.Vector3();
        camera.matrix.extractBasis(right, up, new THREE.Vector3());
        camState.goalTarget.addScaledVector(right, -dx * panScale);
        camState.goalTarget.addScaledVector(up, dy * panScale);
      }
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
      isDragging = false;
      try { renderer.domElement.releasePointerCapture(e.pointerId); } catch (_) {}
    });

    renderer.domElement.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.09 : 0.91;
      camState.goalRadius = TEX.clamp(camState.goalRadius * factor, camState.minRadius, camState.maxRadius);
    }, { passive: false });

    renderer.domElement.addEventListener('touchstart', (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        pinchStartDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        pinchStartRadius = camState.goalRadius;
      }
    }, { passive: true });

    renderer.domElement.addEventListener('touchmove', (e) => {
      if (e.touches.length === 2 && pinchStartDist > 0) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        camState.goalRadius = TEX.clamp(pinchStartRadius * (pinchStartDist / dist), camState.minRadius, camState.maxRadius);
      }
    }, { passive: true });

    // ======================================================================
    // Applicatiestatus
    // ======================================================================
    let activePhase = 1;
    let autoRotate = true;
    let showLabels = true;
    let isCyclePlaying = false;
    let isMapPlaying = false;
    let currentSeason = 'summer';
    let currentMonth = 6;
    let mapQuizIndex = 0;
    const mapQuizAnswers = {};
    let practiceIndex = 0;
    const practiceAnswers = {};
    let rainshadowGuess = null;
    let selectedLabelTerm = null;
    let activeHudEl = null;
    let phaseScenes = {};
    let hudElements = [];

    // Begrippenlijst-filterstatus
    let glossaryLevel = 'all';
    let glossaryPhaseFilter = 'all';

    // ======================================================================
    // Klikbare 3D-labels + 1,5 px SVG-aanwijslijnen + Uitleg-popover
    // ======================================================================
    function closeLabelPopover() {
      if (labelPopover) labelPopover.classList.add('hidden');
      if (activeHudEl) {
        activeHudEl.classList.remove('is-selected');
        activeHudEl = null;
      }
    }

    function openLabelPopover(def, el) {
      if (!labelPopover) return;
      if (activeHudEl && activeHudEl !== el) activeHudEl.classList.remove('is-selected');
      activeHudEl = el;
      if (el) el.classList.add('is-selected');

      lpTitle.textContent = def.text;
      lpBody.textContent = def.info || 'Klik op "Bekijk in begrippenlijst" voor meer uitleg over dit begrip.';
      lpDot.className = 'lp-dot dot-' + (def.dot || 'slate');
      selectedLabelTerm = def.term || null;
      lpGlossaryBtn.classList.toggle('hidden', !selectedLabelTerm);
      labelPopover.classList.remove('hidden');
    }

    function rebuildHudDom(phaseObj) {
      hotspotsLayer.innerHTML = '';
      if (leaderSvg) leaderSvg.innerHTML = '';
      hudElements = [];
      closeLabelPopover();
      if (!phaseObj || !phaseObj.hudDefs) return;

      phaseObj.hudDefs.forEach((def) => {
        const el = document.createElement('button');
        el.type = 'button';
        el.className = 'hotspot-marker marker-' + (def.dot || 'slate') + (def.actionPhase ? ' is-clickable' : '');
        el.textContent = def.text;
        el.addEventListener('click', (e) => {
          e.stopPropagation();
          if (def.actionPhase) {
            setPhase(def.actionPhase);
          } else {
            openLabelPopover(def, el);
          }
        });
        hotspotsLayer.appendChild(el);
        hudElements.push({ def, el });
      });
    }

    function updateHudPositions() {
      const phaseObj = phaseScenes[activePhase];
      if (!phaseObj) return;

      const w = window.innerWidth;
      const h = window.innerHeight;
      const worldPos = new THREE.Vector3();
      const proj = new THREE.Vector3();
      const camDir = new THREE.Vector3();
      const visibleItems = [];

      const panelCollapsed = infoPanel.classList.contains('collapsed');
      const panelWidth = window.innerWidth <= 1180 ? 326 : 362;
      const leftSafe = (!panelCollapsed && w > 780) ? panelWidth + 12 : 14;
      const topSafe = 86;
      const bottomSafe = h - 104;

      if (leaderSvg) {
        leaderSvg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      }

      for (let i = 0; i < hudElements.length; i++) {
        const { def, el } = hudElements[i];

        if (!showLabels && !def.actionPhase) {
          el.classList.add('is-hidden');
          continue;
        }
        if (phaseObj.isLabelAllowed && !phaseObj.isLabelAllowed(def)) {
          el.classList.add('is-hidden');
          continue;
        }

        worldPos.copy(def.anchor);

        if (def.globeBound && phaseObj.globeGroup) {
          worldPos.applyMatrix4(phaseObj.globeGroup.matrixWorld);
          camDir.copy(camera.position).normalize();
          if (worldPos.clone().normalize().dot(camDir) < 0.14) {
            el.classList.add('is-hidden');
            continue;
          }
        }

        if (def.shiftWithHadley && typeof phaseObj.getShiftX === 'function') {
          worldPos.x += phaseObj.getShiftX();
        }

        proj.copy(worldPos).project(camera);
        if (proj.z > 1) {
          el.classList.add('is-hidden');
          continue;
        }

        const ax = (proj.x * 0.5 + 0.5) * w;
        const ay = (-proj.y * 0.5 + 0.5) * h;

        if (ax < leftSafe - 80 || ax > w + 40 || ay < topSafe - 26 || ay > bottomSafe + 30) {
          el.classList.add('is-hidden');
          continue;
        }

        el.classList.remove('is-hidden');
        const lw = el.offsetWidth || 148;
        const lh = el.offsetHeight || 25;
        const halfW = lw * 0.5;
        let cx = ax;
        if (cx - halfW < leftSafe && cx + halfW > leftSafe - 90) {
          cx = leftSafe + halfW;
        }
        cx = TEX.clamp(cx, halfW + 12, w - halfW - 12);
        const cy = TEX.clamp(ay, topSafe, bottomSafe);
        visibleItems.push({ def, el, ax, ay, sx: cx, sy: cy, w: lw, h: lh });
      }

      // 2D-botsingsvermijding na clamping zodat labels nooit overlappen
      for (let pass = 0; pass < 5; pass++) {
        for (let i = 0; i < visibleItems.length; i++) {
          for (let j = i + 1; j < visibleItems.length; j++) {
            const a = visibleItems[i];
            const b = visibleItems[j];
            const dx = b.sx - a.sx;
            const dy = b.sy - a.sy;
            const minX = (a.w + b.w) * 0.5 + 8;
            const minY = (a.h + b.h) * 0.5 + 7;
            if (Math.abs(dx) < minX && Math.abs(dy) < minY) {
              const pushY = (minY - Math.abs(dy)) * 0.55;
              if (dy >= 0) {
                a.sy -= pushY;
                b.sy += pushY;
              } else {
                a.sy += pushY;
                b.sy -= pushY;
              }
              if (b.sy > bottomSafe) {
                const diff = b.sy - bottomSafe;
                b.sy = bottomSafe;
                a.sy -= diff;
              }
              if (a.sy > bottomSafe) {
                const diff = a.sy - bottomSafe;
                a.sy = bottomSafe;
                b.sy -= diff;
              }
              a.sy = TEX.clamp(a.sy, topSafe, bottomSafe);
              b.sy = TEX.clamp(b.sy, topSafe, bottomSafe);
            }
          }
        }
      }

      // Render labels en dunne 1,5 px SVG-aanwijslijnen met ankerstipjes
      const leaderParts = [];
      const isDarkScene = DATA.PHASES[activePhase] && DATA.PHASES[activePhase].theme === 'dark';
      const strokeColor = isDarkScene ? '#fcfaf5' : '#1f4539';
      const haloColor = isDarkScene ? 'rgba(11, 23, 34, 0.72)' : 'rgba(252, 250, 245, 0.88)';
      const dotColors = {
        red: '#dc2626',
        blue: '#0284c7',
        cyan: '#0891b2',
        amber: '#d97706',
        slate: '#4c615a'
      };

      for (let i = 0; i < visibleItems.length; i++) {
        const it = visibleItems[i];
        it.el.style.left = it.sx.toFixed(1) + 'px';
        it.el.style.top = it.sy.toFixed(1) + 'px';

        const dist = Math.hypot(it.sx - it.ax, it.sy - it.ay);
        if (leaderSvg && dist > 14 && !it.def.actionPhase) {
          const dCol = dotColors[it.def.dot] || '#1f4539';
          leaderParts.push(
            '<line x1="' + it.ax.toFixed(1) + '" y1="' + it.ay.toFixed(1) + '" x2="' + it.sx.toFixed(1) + '" y2="' + it.sy.toFixed(1) + '" stroke="' + haloColor + '" stroke-width="3.5" stroke-linecap="round" />' +
            '<line x1="' + it.ax.toFixed(1) + '" y1="' + it.ay.toFixed(1) + '" x2="' + it.sx.toFixed(1) + '" y2="' + it.sy.toFixed(1) + '" stroke="' + strokeColor + '" stroke-width="1.5" stroke-linecap="round" />' +
            '<circle cx="' + it.ax.toFixed(1) + '" cy="' + it.ay.toFixed(1) + '" r="3.4" fill="' + dCol + '" stroke="#fcfaf5" stroke-width="1.3" />'
          );
        }
      }
      if (leaderSvg) leaderSvg.innerHTML = leaderParts.join('');
    }

    // ======================================================================
    // Linkerpaneel & Metrics bijwerken
    // ======================================================================
    function renderMetrics(metrics) {
      metricsGrid.innerHTML = (metrics || [])
        .map(
          (m) =>
            '<div class="metric-card">' +
              '<div class="metric-label">' + m.label + '</div>' +
              '<div class="metric-value ' + (m.cls || '') + '">' + m.value + '</div>' +
            '</div>'
        )
        .join('');
    }

    function updatePanelContent() {
      const info = DATA.PHASES[activePhase];
      if (!info) return;

      phaseBadge.textContent = info.badge;

      let title = info.title;
      let summary = info.summary;
      let detail = info.detail;
      let metrics = info.metrics;
      let points = info.points;

      if (activePhase === 4) {
        const s = info[currentSeason];
        title = s.title;
        summary = s.summary;
        detail = s.detail;
        metrics = s.metrics;
        points = s.points;
      } else if (activePhase === 3) {
        const mIdx = Math.round(currentMonth) % 12;
        const mObj = DATA.MONTHS_NL[mIdx];
        const indiaLat = DATA.getItczLatForMonth(78, currentMonth);
        const latStr = indiaLat >= 0
          ? Math.round(indiaLat) + '° NB'
          : Math.abs(Math.round(indiaLat)) + '° ZB';
        const windLabel = indiaLat > 6 ? 'ZW-moesson (aanlandig)' : 'NO-moesson (aflandig)';
        metrics = [
          { label: 'MAAND', value: mObj.name, cls: 'warm' },
          { label: 'ITCZ BIJ INDIA', value: latStr, cls: 'accent' },
          { label: 'HEERSENDE WIND', value: windLabel, cls: 'success' },
          { label: 'SEIZOENSSTAND', value: mObj.tag, cls: '' }
        ];
      } else if (activePhase === 5) {
        const mIdx = Math.round(currentMonth) % 12;
        const mObj = DATA.MONTHS_NL[mIdx];
        const sunLat = DATA.getSunLatForMonth(currentMonth);
        const indiaLat = DATA.getItczLatForMonth(78, currentMonth);
        const africaLat = DATA.getItczLatForMonth(12, currentMonth);
        const fmtLat = (v) => Math.abs(v) < 0.4 ? '0°' : Math.round(Math.abs(v)) + '° ' + (v >= 0 ? 'NB' : 'ZB');
        metrics = [
          { label: 'MAAND', value: mObj.name, cls: 'warm' },
          { label: 'ZENITSTAND ZON', value: Math.abs(sunLat).toFixed(1).replace('.', ',') + '° ' + (sunLat >= 0 ? 'NB' : 'ZB'), cls: 'accent' },
          { label: 'ITCZ BIJ INDIA', value: fmtLat(indiaLat), cls: 'warm' },
          { label: 'ITCZ BIJ AFRIKA', value: fmtLat(africaLat), cls: 'success' }
        ];
      }

      phaseTitle.textContent = title;
      phaseSummary.textContent = summary;
      phaseDetail.textContent = detail;
      renderMetrics(metrics);

      phasePoints.innerHTML = (points || []).map((p) => '<li>' + p + '</li>').join('');
      phaseTerms.innerHTML = (info.terms || [])
        .map((t) => '<button type="button" class="term-chip" data-term="' + t + '">' + t + '</button>')
        .join('');
      goalsList.innerHTML = (info.goals || []).map((g) => '<li>' + g + '</li>').join('');

      // Klikbare begrippen-chips openen de Begrippenlijst direct op dat begrip
      phaseTerms.querySelectorAll('.term-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          openGlossary(chip.dataset.term);
        });
      });

      btnPrevPhase.disabled = activePhase <= 1;
      btnNextPhase.disabled = activePhase >= 5;
    }

    function updateCamPresetHighlight() {
      let activePreset = 'phase' + activePhase;
      if (activePhase === 4) {
        activePreset = currentSeason === 'winter' ? 'india-winter' : 'india-summer';
      }
      camPresetBtns.forEach((b) => {
        b.classList.toggle('active', b.dataset.camPreset === activePreset);
      });
    }

    function setMapPlaying(playing) {
      isMapPlaying = Boolean(playing);
      if (mapBtnPlay) {
        mapBtnPlay.classList.toggle('active', isMapPlaying);
        mapBtnPlay.innerHTML = isMapPlaying ? '&#10074;&#10074; Pauzeren' : '&#9654; Afspelen';
      }
    }

    function syncMapLayerControls() {
      if (!window.ITCZ_MAP) return;
      const st = window.ITCZ_MAP.getLayers();
      mapLayerChecks.forEach((chk) => {
        const k = chk.dataset.mapLayer;
        if (k in st) chk.checked = Boolean(st[k]);
      });
      const isAll = Object.keys(st).every((k) => st[k]);
      const isItczRain = st.itcz && st.rain && !st.wind && !st.pressure && st.graticule && st.sun && st.stations;
      const isPressWind = st.itcz && !st.rain && st.wind && st.pressure && st.graticule && !st.sun && !st.stations;
      mapPresetBtns.forEach((btn) => {
        const p = btn.dataset.layerPreset;
        btn.classList.toggle(
          'active',
          (p === 'all' && isAll) ||
          (p === 'itcz-rain' && isItczRain) ||
          (p === 'pressure-wind' && isPressWind)
        );
      });
    }

    function setActiveRegionBtn(regionId) {
      mapRegionBtns.forEach((b) => b.classList.toggle('active', b.dataset.mapRegion === regionId));
    }

    function setActiveBasemapBtn(mode) {
      mapBasemapBtns.forEach((b) => b.classList.toggle('active', b.dataset.mapBasemap === mode));
    }

    function setMapSubtab(tabId) {
      const isQuiz = tabId === 'quiz';
      mapSubtabs.forEach((b) => {
        const on = b.dataset.mapSubtab === tabId;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      if (mapSubpanelLayers) mapSubpanelLayers.classList.toggle('hidden', isQuiz);
      if (mapSubpanelQuiz) mapSubpanelQuiz.classList.toggle('hidden', !isQuiz);
      if (isQuiz) renderMapQuiz();
    }

    function renderMapQuiz() {
      if (!mapQuizBox || !DATA.MAP_QUIZ) return;
      const list = DATA.MAP_QUIZ;
      const q = list[mapQuizIndex];
      if (!q) return;

      const answered = mapQuizAnswers[q.id] !== undefined;
      const chosen = mapQuizAnswers[q.id];
      const isCorrect = answered && chosen === q.correctIndex;
      const correctCount = list.reduce((acc, item) => acc + (mapQuizAnswers[item.id] === item.correctIndex ? 1 : 0), 0);

      const optsHtml = q.options.map((opt, idx) => {
        let cls = 'mq-option';
        if (answered) {
          if (idx === q.correctIndex) cls += ' is-correct';
          else if (idx === chosen) cls += ' is-wrong';
        }
        return '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '"' + (answered ? ' disabled' : '') + '>' + opt + '</button>';
      }).join('');

      const feedbackHtml = answered
        ? '<div class="mq-feedback' + (isCorrect ? '' : ' is-wrong') + '">' +
            '<strong>' + (isCorrect ? '&#10003; ' : '&#9432; ') + '</strong>' +
            (isCorrect ? q.feedbackCorrect : q.feedbackWrong) +
          '</div>'
        : '';

      mapQuizBox.innerHTML =
        '<div class="mq-dots" role="group" aria-label="Spring naar opdracht">' +
          list.map((item, i) => {
            const ans = mapQuizAnswers[item.id];
            let cls = 'mq-dot';
            if (i === mapQuizIndex) cls += ' is-active';
            if (ans !== undefined) cls += ans === item.correctIndex ? ' is-correct' : ' is-wrong';
            return '<button type="button" class="' + cls + '" data-jump-q="' + i + '" aria-label="Opdracht ' + (i + 1) + '">' + (i + 1) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="mq-meta">' +
          '<span class="mq-step">' + (mapQuizIndex + 1) + '/' + list.length + ' &middot; ' + q.step + '</span>' +
          '<span class="mq-score">Goed: ' + correctCount + '/' + list.length + '</span>' +
        '</div>' +
        '<p class="mq-question">' + q.question + '</p>' +
        '<button type="button" id="mq-apply-hint" class="mq-hint-btn">&#9654; ' + q.hintLabel + '</button>' +
        '<div class="mq-options">' + optsHtml + '</div>' +
        feedbackHtml +
        (Object.keys(mapQuizAnswers).length === list.length
          ? '<div class="mq-summary">' +
              '<span>Alle opdrachten gemaakt: <strong>' + correctCount + ' van ' + list.length + '</strong> goed.</span>' +
              '<button type="button" id="mq-reset" class="mq-reset-btn">Opnieuw oefenen</button>' +
            '</div>'
          : '') +
        '<div class="mq-nav">' +
          '<button type="button" id="mq-prev" class="nav-step-btn mq-nav-btn"' + (mapQuizIndex <= 0 ? ' disabled' : '') + '>&larr; Vraag</button>' +
          '<button type="button" id="mq-next" class="nav-step-btn nav-step-primary mq-nav-btn"' + (mapQuizIndex >= list.length - 1 ? ' disabled' : '') + '>Vraag &rarr;</button>' +
        '</div>';

      mapQuizBox.querySelectorAll('.mq-dot').forEach((btn) => {
        btn.addEventListener('click', () => {
          mapQuizIndex = Number(btn.dataset.jumpQ);
          renderMapQuiz();
        });
      });

      const resetBtn = document.getElementById('mq-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          Object.keys(mapQuizAnswers).forEach((k) => delete mapQuizAnswers[k]);
          mapQuizIndex = 0;
          renderMapQuiz();
        });
      }

      const hintBtn = document.getElementById('mq-apply-hint');
      if (hintBtn) {
        hintBtn.addEventListener('click', () => {
          setMapPlaying(false);
          if (typeof q.hintMonth === 'number') setMonth(q.hintMonth);
          if (window.ITCZ_MAP) {
            if (q.hintRegion) {
              window.ITCZ_MAP.setRegion(q.hintRegion);
              setActiveRegionBtn(q.hintRegion);
            }
            if (q.hintLayers) {
              Object.keys(q.hintLayers).forEach((lk) => window.ITCZ_MAP.setLayer(lk, q.hintLayers[lk]));
              syncMapLayerControls();
            }
            window.ITCZ_MAP.selectStation(q.hintStation || null);
          }
        });
      }

      mapQuizBox.querySelectorAll('.mq-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          mapQuizAnswers[q.id] = Number(btn.dataset.optIdx);
          renderMapQuiz();
        });
      });

      const prevBtn = document.getElementById('mq-prev');
      const nextBtn = document.getElementById('mq-next');
      if (prevBtn) prevBtn.addEventListener('click', () => { mapQuizIndex = Math.max(0, mapQuizIndex - 1); renderMapQuiz(); });
      if (nextBtn) nextBtn.addEventListener('click', () => { mapQuizIndex = Math.min(list.length - 1, mapQuizIndex + 1); renderMapQuiz(); });
    }

    function setPhase(phaseId) {
      activePhase = Number(phaseId);
      const info = DATA.PHASES[activePhase];
      if (!info) return;

      const isMapPhase = activePhase === 5;
      const isLight = info.theme === 'light';
      targetBg.copy(isLight ? bgLight : bgDark);

      ambientLight.intensity = isLight ? 0.44 : 0.42;
      hemiLight.intensity = isLight ? 0.48 : 0.24;
      sunLight.intensity = isLight ? 1.48 : 1.56;
      sunLight.castShadow = isLight && !isMapPhase;
      skyDome.visible = isLight && !isMapPhase;
      scene.environment = (isLight && !isMapPhase) ? skyEnvTex : null;
      scene.fog = (isLight && !isMapPhase) ? new THREE.FogExp2(0xe8eef1, 0.0105) : null;

      if (activePhase === 3) {
        autoRotate = false;
        btnToggleRotate.classList.remove('active');
        btnToggleRotate.setAttribute('aria-pressed', 'false');
      } else if (activePhase === 1) {
        autoRotate = true;
        btnToggleRotate.classList.add('active');
        btnToggleRotate.setAttribute('aria-pressed', 'true');
      }

      // 3D viewport vs 2D ITCZ-kaart omschakelen
      container.classList.toggle('hidden', isMapPhase);
      if (leaderSvg) leaderSvg.classList.toggle('hidden', isMapPhase);
      hotspotsLayer.classList.toggle('hidden', isMapPhase);
      if (cameraBar) cameraBar.classList.toggle('hidden', isMapPhase);
      if (controlsHint) controlsHint.classList.toggle('hidden', isMapPhase);
      btnToggleRotate.classList.toggle('hidden', isMapPhase);
      if (itczMapStage) itczMapStage.classList.toggle('hidden', !isMapPhase);
      infoPanel.classList.toggle('is-map-phase', isMapPhase);
      if (isMapPhase) closeLabelPopover();

      if (!isMapPhase) {
        Object.keys(phaseScenes).forEach((k) => {
          phaseScenes[k].root.visible = Number(k) === activePhase;
        });
      }

      sectionPills.forEach((p) => {
        const on = Number(p.dataset.phase) === activePhase;
        p.classList.toggle('active', on);
        p.setAttribute('aria-pressed', String(on));
      });

      Object.keys(controlBoxes).forEach((k) => {
        if (controlBoxes[k]) {
          controlBoxes[k].classList.toggle('hidden', Number(k) !== activePhase);
        }
      });

      if (activePhase !== 3) {
        isCyclePlaying = false;
        btnPlayCycle.classList.remove('active');
        btnPlayCycle.innerHTML = '&#9654; Jaarcyclus afspelen';
      }
      if (!isMapPhase) {
        setMapPlaying(false);
      }

      if ((activePhase === 1 || activePhase === 3) && phaseScenes[activePhase] && phaseScenes[activePhase].globeGroup) {
        phaseScenes[activePhase].globeGroup.rotation.y = 0;
      }

      if (window.ITCZ_MAP) {
        window.ITCZ_MAP.setActive(isMapPhase);
        if (isMapPhase) {
          window.ITCZ_MAP.setMonth(currentMonth);
          window.ITCZ_MAP.setLabelsVisible(showLabels);
          syncMapLayerControls();
        }
      }

      if (!isMapPhase) {
        setCameraForPhase(activePhase, false);
        rebuildHudDom(phaseScenes[activePhase]);
      }
      updatePanelContent();
      updateCamPresetHighlight();
    }

    function setSeason(season) {
      currentSeason = season === 'winter' ? 'winter' : 'summer';
      btnSeasonSummer.classList.toggle('active', currentSeason === 'summer');
      btnSeasonWinter.classList.toggle('active', currentSeason === 'winter');
      seasonReadout.textContent = currentSeason === 'summer' ? 'Zomer (Juli)' : 'Winter (Januari)';

      if (phaseScenes[4]) {
        phaseScenes[4].setSeason(currentSeason);
      }
      if (activePhase === 4) {
        updatePanelContent();
        updateCamPresetHighlight();
      }
    }

    function setMonth(mVal) {
      currentMonth = ((mVal % 12) + 12) % 12;
      monthSlider.value = currentMonth.toFixed(2);
      const mIdx = Math.round(currentMonth) % 12;
      const mObj = DATA.MONTHS_NL[mIdx];
      const indiaLat = DATA.getItczLatForMonth(78, currentMonth);
      const latStr = indiaLat >= 0
        ? Math.round(indiaLat) + '° NB'
        : Math.abs(Math.round(indiaLat)) + '° ZB';
      monthReadout.textContent = mObj.name + ' · ' + latStr;

      monthTicks.forEach((t) => {
        const pm = Number(t.dataset.month);
        t.classList.toggle('active', Math.abs(mIdx - pm) <= 1 && !(mIdx === 11 && pm === 0));
      });

      if (phaseScenes[3]) {
        phaseScenes[3].setMonth(currentMonth);
      }
      if (mapMonthSlider) {
        mapMonthSlider.value = currentMonth.toFixed(2);
      }
      if (mapTimelineReadout) {
        mapTimelineReadout.textContent = mObj.name + ' · ' + latStr;
      }
      mapMonthBtns.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.mapMonth) === mIdx);
      });
      if (window.ITCZ_MAP) {
        window.ITCZ_MAP.setMonth(currentMonth);
      }
      if (activePhase === 3 || activePhase === 5) {
        updatePanelContent();
      }
    }

    // ======================================================================
    // Begrippenlijst Modal
    // ======================================================================
    function buildGlossaryFilters() {
      const filters = [
        { id: 'all', label: 'Alle onderdelen' },
        { id: '1', label: '01 Wereldbol' },
        { id: '2', label: '02 Hadleycel' },
        { id: '3', label: '03 ITCZ-verschuiving' },
        { id: '4', label: '04 Moesson India' },
        { id: '5', label: '05 ITCZ-kaart' }
      ];
      glossaryFiltersWrap.innerHTML = filters
        .map(
          (f) =>
            '<button type="button" class="glossary-filter-btn' +
            (f.id === glossaryPhaseFilter ? ' is-active' : '') +
            '" data-gphase="' + f.id + '">' + f.label + '</button>'
        )
        .join('');

      glossaryFiltersWrap.querySelectorAll('.glossary-filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          glossaryPhaseFilter = btn.dataset.gphase;
          glossaryFiltersWrap.querySelectorAll('.glossary-filter-btn').forEach((b) => {
            b.classList.toggle('is-active', b === btn);
          });
          renderGlossaryList();
        });
      });
    }

    function renderGlossaryList() {
      const q = (glossarySearch.value || '').trim().toLowerCase();
      const items = DATA.GLOSSARY.filter((item) => {
        if (glossaryLevel !== 'all' && item.level !== glossaryLevel) return false;
        if (glossaryPhaseFilter !== 'all' && String(item.phaseId) !== glossaryPhaseFilter) return false;
        if (q) {
          const hay = (item.term + ' ' + item.def + ' ' + item.extra).toLowerCase();
          if (hay.indexOf(q) === -1) return false;
        }
        return true;
      });

      glossaryCount.textContent = 'Begrippenlijst · ' + items.length + ' van ' + DATA.GLOSSARY.length + ' begrippen';

      if (items.length === 0) {
        glossaryList.innerHTML = '<div class="glossary-empty">Geen begrippen gevonden voor deze zoekopdracht of filter.</div>';
        return;
      }

      glossaryList.innerHTML = items
        .map(
          (it) =>
            '<article class="glossary-item">' +
              '<div class="glossary-item-head">' +
                '<h3 class="glossary-term">' + it.term + '</h3>' +
                '<div class="glossary-item-tags">' +
                  '<span class="glossary-level-tag level-' + it.level + '">' +
                    (it.level === 'onderbouw' ? 'Onderbouw' : 'Bovenbouw') +
                  '</span>' +
                  '<span class="glossary-sec-tag">' + it.phaseLabel + '</span>' +
                '</div>' +
              '</div>' +
              '<p class="glossary-def">' + it.def + '</p>' +
              '<p class="glossary-extra">' + it.extra + '</p>' +
              '<div class="glossary-item-foot">' +
                '<button type="button" class="glossary-jump-btn" data-jump-phase="' + it.phaseId + '">Bekijk in 3D &rarr;</button>' +
              '</div>' +
            '</article>'
        )
        .join('');

      glossaryList.querySelectorAll('.glossary-jump-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const pid = Number(btn.dataset.jumpPhase);
          glossaryModal.classList.add('hidden');
          setPhase(pid);
        });
      });
    }

    function openGlossary(initialQuery) {
      glossarySearch.value = initialQuery || '';
      glossaryLevel = 'all';
      glossaryPhaseFilter = 'all';
      glossaryLevelBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.level === 'all'));
      buildGlossaryFilters();
      renderGlossaryList();
      glossaryModal.classList.remove('hidden');
      if (!initialQuery) glossarySearch.focus();
    }

    // ======================================================================
    // Oefenen Modal (8 Vragen + Regenschaduw-vergelijker India)
    // ======================================================================
    function setPracticeTab(tabId) {
      const isRs = tabId === 'rainshadow';
      practiceTabs.forEach((b) => {
        const on = b.dataset.practiceTab === tabId;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
      if (practicePanelQuestions) practicePanelQuestions.classList.toggle('hidden', isRs);
      if (practicePanelRainshadow) practicePanelRainshadow.classList.toggle('hidden', !isRs);
      if (isRs) renderRainshadowTab();
      else renderPracticeQuestionsTab();
    }

    function applyJumpConfig(cfg) {
      if (!cfg) return;
      practiceModal.classList.add('hidden');
      if (cfg.season) setSeason(cfg.season);
      setPhase(cfg.phaseId || 1);
      if (typeof cfg.month === 'number') setMonth(cfg.month);
      if (cfg.phaseId === 5 && window.ITCZ_MAP) {
        if (cfg.region) {
          window.ITCZ_MAP.setRegion(cfg.region);
          setActiveRegionBtn(cfg.region);
        }
        window.ITCZ_MAP.selectStation(cfg.station || null);
      }
    }

    function renderPracticeQuestionsTab() {
      if (!practicePanelQuestions || !DATA.PRACTICE_QUESTIONS) return;
      const list = DATA.PRACTICE_QUESTIONS;
      const q = list[practiceIndex];
      if (!q) return;

      const answered = practiceAnswers[q.id] !== undefined;
      const chosen = practiceAnswers[q.id];
      const isCorrect = answered && chosen === q.correctIndex;
      const correctCount = list.reduce((acc, it) => acc + (practiceAnswers[it.id] === it.correctIndex ? 1 : 0), 0);
      const answeredCount = Object.keys(practiceAnswers).length;

      practicePanelQuestions.innerHTML =
        '<div class="pq-dots" role="group" aria-label="Spring naar vraag">' +
          list.map((it, i) => {
            const ans = practiceAnswers[it.id];
            let cls = 'pq-dot';
            if (i === practiceIndex) cls += ' is-active';
            if (ans !== undefined) cls += ans === it.correctIndex ? ' is-correct' : ' is-wrong';
            return '<button type="button" class="' + cls + '" data-pq-idx="' + i + '">' + (i + 1) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="pq-meta-bar">' +
          '<div class="pq-badges">' +
            '<span class="pq-badge">' + q.phaseLabel + '</span>' +
            '<span class="pq-badge badge-level">' + q.levelTag + '</span>' +
          '</div>' +
          '<span class="mq-score">Score: ' + correctCount + ' / ' + list.length + ' (' + answeredCount + ' beantwoord)</span>' +
        '</div>' +
        '<div class="pq-question-card">' +
          '<p class="pq-question-text">' + q.question + '</p>' +
          '<div class="pq-options">' +
            q.options.map((opt, idx) => {
              let cls = 'pq-option';
              if (answered) {
                if (idx === q.correctIndex) cls += ' is-correct';
                else if (idx === chosen) cls += ' is-wrong';
              }
              return '<button type="button" class="' + cls + '" data-pq-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' + opt + '</button>';
            }).join('') +
          '</div>' +
          (answered
            ? '<div class="pq-feedback' + (isCorrect ? '' : ' is-wrong') + '"><strong>' + (isCorrect ? '&#10003; ' : '&#9432; ') + '</strong>' + (isCorrect ? q.feedbackCorrect : q.feedbackWrong) + '</div>'
            : '') +
        '</div>' +
        '<div class="pq-actions">' +
          '<button type="button" id="pq-jump-btn" class="mq-hint-btn">&#9654; Bekijk in 3D / kaart &rarr;</button>' +
          '<div class="pq-nav-group">' +
            (answeredCount === list.length ? '<button type="button" id="pq-reset-btn" class="nav-step-btn pq-btn">Opnieuw</button>' : '') +
            '<button type="button" id="pq-prev-btn" class="nav-step-btn pq-btn"' + (practiceIndex <= 0 ? ' disabled' : '') + '>&larr; Vorige</button>' +
            '<button type="button" id="pq-next-btn" class="nav-step-btn nav-step-primary pq-btn"' + (practiceIndex >= list.length - 1 ? ' disabled' : '') + '>Volgende &rarr;</button>' +
          '</div>' +
        '</div>';

      practicePanelQuestions.querySelectorAll('.pq-dot').forEach((btn) => {
        btn.addEventListener('click', () => {
          practiceIndex = Number(btn.dataset.pqIdx);
          renderPracticeQuestionsTab();
        });
      });
      practicePanelQuestions.querySelectorAll('.pq-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          practiceAnswers[q.id] = Number(btn.dataset.pqOpt);
          renderPracticeQuestionsTab();
        });
      });
      const jumpBtn = document.getElementById('pq-jump-btn');
      if (jumpBtn) jumpBtn.addEventListener('click', () => applyJumpConfig(q.jumpConfig));
      const prevBtn = document.getElementById('pq-prev-btn');
      if (prevBtn) prevBtn.addEventListener('click', () => { practiceIndex = Math.max(0, practiceIndex - 1); renderPracticeQuestionsTab(); });
      const nextBtn = document.getElementById('pq-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', () => { practiceIndex = Math.min(list.length - 1, practiceIndex + 1); renderPracticeQuestionsTab(); });
      const resetBtn = document.getElementById('pq-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          Object.keys(practiceAnswers).forEach((k) => delete practiceAnswers[k]);
          practiceIndex = 0;
          renderPracticeQuestionsTab();
        });
      }
    }

    function renderRainshadowBarSvg(st, maxMm) {
      const bars = st.rainMm.map((v, i) => {
        const h = Math.max(2, (v / maxMm) * 96);
        const x = 30 + i * 24;
        const y = 108 - h;
        return (
          '<rect x="' + x + '" y="' + y.toFixed(1) + '" width="17" height="' + h.toFixed(1) + '" rx="2" fill="' + st.color + '" fill-opacity="' + (i >= 5 && i <= 8 ? '0.96' : '0.48') + '" />' +
          '<text x="' + (x + 8.5) + '" y="121" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="8.2" fill="#4c615a">' + DATA.MONTHS_NL[i].short.slice(0, 1) + '</text>'
        );
      }).join('');
      return (
        '<svg viewBox="0 0 326 128" width="100%" height="128" role="img" aria-label="Neerslaggrafiek van ' + st.name + ' (schaal 0 tot ' + maxMm + ' mm)">' +
          '<line x1="26" y1="12" x2="320" y2="12" stroke="rgba(22,37,33,0.10)" stroke-dasharray="3 3" />' +
          '<line x1="26" y1="60" x2="320" y2="60" stroke="rgba(22,37,33,0.10)" stroke-dasharray="3 3" />' +
          '<line x1="26" y1="108" x2="320" y2="108" stroke="rgba(22,37,33,0.28)" stroke-width="1" />' +
          '<text x="22" y="15" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="#4c615a">800</text>' +
          '<text x="22" y="63" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="#4c615a">400</text>' +
          '<text x="22" y="110" text-anchor="end" font-family="IBM Plex Mono, monospace" font-size="7.5" fill="#4c615a">0</text>' +
          bars +
        '</svg>'
      );
    }

    function renderRainshadowTab() {
      if (!practicePanelRainshadow || !DATA.RAINSHADOW_COMPARE) return;
      const rs = DATA.RAINSHADOW_COMPARE;
      const answered = rainshadowGuess !== null;
      const isCorrect = answered && rainshadowGuess === rs.correctIndex;

      let resultHtml = '';
      if (answered) {
        resultHtml =
          '<div class="pq-feedback' + (isCorrect ? '' : ' is-wrong') + '"><strong>' + (isCorrect ? '&#10003; ' : '&#9432; ') + '</strong>' + (isCorrect ? rs.feedbackCorrect : rs.feedbackWrong) + '</div>' +
          '<div class="rs-charts-grid">' +
            rs.stations.map((st) =>
              '<div class="rs-station-box">' +
                '<div class="rs-station-head"><h4>' + st.name + '</h4><span class="rs-annual">~' + st.annualMm.toLocaleString('nl-NL') + ' mm / jaar</span></div>' +
                '<span class="rs-role">' + st.role + ' · ' + st.coords + '</span>' +
                renderRainshadowBarSvg(st, rs.scaleMaxMm) +
              '</div>'
            ).join('') +
          '</div>' +
          '<div class="rs-diagram-box">' +
            '<span class="legend-title">DWARSDOORSNEDE WEST-GHATS (LOEFZIJDE &rarr; LIJZIJDE)</span>' +
            '<svg viewBox="0 0 600 112" width="100%" height="112" role="img" aria-label="Schematische dwarsdoorsnede van de West-Ghats met Mumbai en Pune">' +
              '<rect x="0" y="84" width="145" height="28" fill="#93c5fd" />' +
              '<path d="M140,84 L188,80 L255,34 L285,32 L315,56 L595,58 L595,112 L140,112 Z" fill="#c7b999" stroke="#5a4f3b" stroke-width="1.4" />' +
              '<path d="M140,84 L188,80 L255,34" fill="none" stroke="#1f6e4e" stroke-width="4" />' +
              '<path d="M22,64 Q120,60 242,26" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-dasharray="5 3" />' +
              '<path d="M298,28 Q380,46 505,48" fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="5 3" />' +
              '<ellipse cx="222" cy="30" rx="34" ry="11" fill="#e2e8f0" stroke="#64748b" stroke-width="1" />' +
              '<line x1="205" y1="41" x2="199" y2="66" stroke="#0284c7" stroke-width="1.8" />' +
              '<line x1="222" y1="41" x2="216" y2="62" stroke="#0284c7" stroke-width="1.8" />' +
              '<line x1="238" y1="41" x2="232" y2="54" stroke="#0284c7" stroke-width="1.8" />' +
              '<circle cx="158" cy="81" r="4.5" fill="#0369a1" stroke="#fcfaf5" stroke-width="1.2" />' +
              '<text x="174" y="102" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.5" font-weight="700" fill="#162521">Mumbai (14 m)</text>' +
              '<circle cx="370" cy="57" r="4.5" fill="#d97706" stroke="#fcfaf5" stroke-width="1.2" />' +
              '<text x="370" y="76" text-anchor="middle" font-family="Atkinson Hyperlegible, sans-serif" font-size="10.5" font-weight="700" fill="#162521">Pune (560 m · Regenschaduw)</text>' +
              '<text x="64" y="102" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9" fill="#0f3f63">Arabische Zee</text>' +
              '<text x="272" y="13" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="9.5" font-weight="600" fill="#162521">West-Ghats</text>' +
            '</svg>' +
            '<p class="rs-explain">' + rs.explanation + '</p>' +
            '<div class="pq-actions">' +
              '<button type="button" id="rs-jump-3d" class="mq-hint-btn">&#9654; Bekijk West-Ghats &amp; Dekan in 3D &rarr;</button>' +
              '<button type="button" id="rs-reset" class="nav-step-btn pq-btn">Voorspelling resetten</button>' +
            '</div>' +
          '</div>';
      }

      practicePanelRainshadow.innerHTML =
        '<div class="rs-predict-card">' +
          '<span class="section-badge" style="margin:0;">Eerst voorspellen, dan bekijken</span>' +
          '<p class="pq-question-text" style="font-size:16.5px;">' + rs.question + '</p>' +
          '<div class="pq-options">' +
            rs.options.map((opt, idx) => {
              let cls = 'pq-option';
              if (answered) {
                if (idx === rs.correctIndex) cls += ' is-correct';
                else if (idx === rainshadowGuess) cls += ' is-wrong';
              }
              return '<button type="button" class="' + cls + '" data-rs-opt="' + idx + '"' + (answered ? ' disabled' : '') + '>' + opt + '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        resultHtml;

      practicePanelRainshadow.querySelectorAll('.pq-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          rainshadowGuess = Number(btn.dataset.rsOpt);
          renderRainshadowTab();
        });
      });
      const jBtn = document.getElementById('rs-jump-3d');
      if (jBtn) jBtn.addEventListener('click', () => applyJumpConfig({ phaseId: 4, season: 'summer' }));
      const rBtn = document.getElementById('rs-reset');
      if (rBtn) rBtn.addEventListener('click', () => { rainshadowGuess = null; renderRainshadowTab(); });
    }

    // ======================================================================
    // Samenvatting Modal (Zomermoesson vs Wintermoesson)
    // ======================================================================
    function populateSummaryModal() {
      summaryZones.innerHTML = DATA.SUMMARY_COMPARE.map(
        (c) =>
          '<div class="zone-summary-card ' + c.cls + '">' +
            '<div class="zone-summary-head">' +
              '<h3>' + c.title + '</h3>' +
              '<span class="zone-summary-km">' + c.tag + '</span>' +
            '</div>' +
            '<div class="zone-summary-grid">' +
              c.items.map((it) => '<div><strong>' + it.k + ':</strong> ' + it.v + '</div>').join('') +
            '</div>' +
          '</div>'
      ).join('');
      summaryText.textContent = DATA.SUMMARY_TEXT;
    }

    // ======================================================================
    // UI Event Listeners
    // ======================================================================
    sectionPills.forEach((pill) => {
      pill.addEventListener('click', () => setPhase(Number(pill.dataset.phase)));
    });

    btnPrevPhase.addEventListener('click', () => {
      if (activePhase > 1) setPhase(activePhase - 1);
    });

    btnNextPhase.addEventListener('click', () => {
      if (activePhase < 5) setPhase(activePhase + 1);
    });

    btnCollapsePanel.addEventListener('click', () => {
      infoPanel.classList.add('collapsed');
      btnReopenPanel.classList.remove('hidden');
      if (itczMapStage) itczMapStage.classList.add('panel-collapsed');
    });

    btnReopenPanel.addEventListener('click', () => {
      infoPanel.classList.remove('collapsed');
      btnReopenPanel.classList.add('hidden');
      if (itczMapStage) itczMapStage.classList.remove('panel-collapsed');
    });

    // Top-bar knoppen
    if (btnOpenPractice) {
      btnOpenPractice.addEventListener('click', () => {
        setPracticeTab('questions');
        practiceModal.classList.remove('hidden');
      });
    }
    if (practiceClose) practiceClose.addEventListener('click', () => practiceModal.classList.add('hidden'));
    if (practiceModal) {
      practiceModal.addEventListener('click', (e) => {
        if (e.target === practiceModal) practiceModal.classList.add('hidden');
      });
    }
    practiceTabs.forEach((btn) => {
      btn.addEventListener('click', () => setPracticeTab(btn.dataset.practiceTab));
    });
    if (lpClose) lpClose.addEventListener('click', closeLabelPopover);
    if (lpGlossaryBtn) {
      lpGlossaryBtn.addEventListener('click', () => {
        const term = selectedLabelTerm || '';
        closeLabelPopover();
        openGlossary(term);
      });
    }
    btnGlossary.addEventListener('click', () => openGlossary(''));
    glossaryClose.addEventListener('click', () => glossaryModal.classList.add('hidden'));
    glossaryModal.addEventListener('click', (e) => {
      if (e.target === glossaryModal) glossaryModal.classList.add('hidden');
    });
    glossarySearch.addEventListener('input', renderGlossaryList);
    glossaryLevelBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        glossaryLevel = btn.dataset.level;
        glossaryLevelBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        renderGlossaryList();
      });
    });

    btnOpenSummary.addEventListener('click', () => summaryModal.classList.remove('hidden'));
    summaryClose.addEventListener('click', () => summaryModal.classList.add('hidden'));
    btnSummaryContinue.addEventListener('click', () => summaryModal.classList.add('hidden'));
    btnSummaryIndia.addEventListener('click', () => {
      summaryModal.classList.add('hidden');
      setPhase(4);
    });
    summaryModal.addEventListener('click', (e) => {
      if (e.target === summaryModal) summaryModal.classList.add('hidden');
    });

    btnToggleRotate.addEventListener('click', () => {
      autoRotate = !autoRotate;
      btnToggleRotate.classList.toggle('active', autoRotate);
      btnToggleRotate.setAttribute('aria-pressed', String(autoRotate));
    });

    btnToggleLabels.addEventListener('click', () => {
      showLabels = !showLabels;
      btnToggleLabels.classList.toggle('active', showLabels);
      btnToggleLabels.setAttribute('aria-pressed', String(showLabels));
      if (window.ITCZ_MAP) window.ITCZ_MAP.setLabelsVisible(showLabels);
    });

    // Fase 1 passaat-toggles
    btnTradesOn.addEventListener('click', () => {
      btnTradesOn.classList.add('active');
      btnTradesOff.classList.remove('active');
      tradesReadout.textContent = 'Zichtbaar';
      if (phaseScenes[1]) phaseScenes[1].setTradesVisible(true);
    });
    btnTradesOff.addEventListener('click', () => {
      btnTradesOff.classList.add('active');
      btnTradesOn.classList.remove('active');
      tradesReadout.textContent = 'Verborgen';
      if (phaseScenes[1]) phaseScenes[1].setTradesVisible(false);
    });

    // Fase 2 zonnestand
    hadleySunButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.hadleyMode;
        hadleySunButtons.forEach((b) => b.classList.toggle('active', b === btn));
        if (mode === 'jan') hadleySunReadout.textContent = '23,5° ZB (Jan)';
        else if (mode === 'jul') hadleySunReadout.textContent = '23,5° NB (Jul)';
        else hadleySunReadout.textContent = '0° (Evenaar)';
        if (phaseScenes[2]) phaseScenes[2].setSunMode(mode);
      });
    });

    // Fase 3 maandslider & jaarcyclus
    monthSlider.addEventListener('input', () => {
      isCyclePlaying = false;
      btnPlayCycle.classList.remove('active');
      btnPlayCycle.innerHTML = '&#9654; Jaarcyclus afspelen';
      setMonth(parseFloat(monthSlider.value));
    });

    monthTicks.forEach((tick) => {
      tick.addEventListener('click', () => {
        isCyclePlaying = false;
        btnPlayCycle.classList.remove('active');
        btnPlayCycle.innerHTML = '&#9654; Jaarcyclus afspelen';
        setMonth(Number(tick.dataset.month));
      });
    });

    btnPlayCycle.addEventListener('click', () => {
      isCyclePlaying = !isCyclePlaying;
      btnPlayCycle.classList.toggle('active', isCyclePlaying);
      btnPlayCycle.innerHTML = isCyclePlaying ? '&#10074;&#10074; Pauzeren' : '&#9654; Jaarcyclus afspelen';
    });

    // Fase 4 seizoensknoppen
    btnSeasonSummer.addEventListener('click', () => setSeason('summer'));
    btnSeasonWinter.addEventListener('click', () => setSeason('winter'));

    // Fase 5 (2D ITCZ-kaart) bediening
    mapSubtabs.forEach((btn) => {
      btn.addEventListener('click', () => setMapSubtab(btn.dataset.mapSubtab));
    });

    mapLayerChecks.forEach((chk) => {
      chk.addEventListener('change', () => {
        if (window.ITCZ_MAP) {
          window.ITCZ_MAP.setLayer(chk.dataset.mapLayer, chk.checked);
          syncMapLayerControls();
        }
      });
    });

    mapPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.ITCZ_MAP) {
          window.ITCZ_MAP.applyLayerPreset(btn.dataset.layerPreset);
          syncMapLayerControls();
        }
      });
    });

    mapRegionBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const reg = btn.dataset.mapRegion;
        setActiveRegionBtn(reg);
        if (window.ITCZ_MAP) window.ITCZ_MAP.setRegion(reg);
      });
    });

    mapBasemapBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.mapBasemap;
        setActiveBasemapBtn(mode);
        if (window.ITCZ_MAP) window.ITCZ_MAP.setBasemap(mode);
      });
    });

    if (mapBtnPlay) {
      mapBtnPlay.addEventListener('click', () => setMapPlaying(!isMapPlaying));
    }

    if (mapMonthSlider) {
      mapMonthSlider.addEventListener('input', () => {
        setMapPlaying(false);
        setMonth(parseFloat(mapMonthSlider.value));
      });
    }

    mapMonthBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        setMapPlaying(false);
        setMonth(Number(btn.dataset.mapMonth));
      });
    });

    // Onderste camerabalk
    camPresetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.camPreset;
        if (p === 'phase1') setPhase(1);
        else if (p === 'phase2') setPhase(2);
        else if (p === 'phase3') setPhase(3);
        else if (p === 'india-summer') {
          setSeason('summer');
          setPhase(4);
        } else if (p === 'india-winter') {
          setSeason('winter');
          setPhase(4);
        }
      });
    });

    btnResetCam.addEventListener('click', () => {
      setCameraForPhase(activePhase, false);
      if (phaseScenes[activePhase] && phaseScenes[activePhase].globeGroup) {
        phaseScenes[activePhase].globeGroup.rotation.y = 0;
      }
    });

    btnZoomIn.addEventListener('click', () => {
      camState.goalRadius = TEX.clamp(camState.goalRadius * 0.84, camState.minRadius, camState.maxRadius);
    });

    btnZoomOut.addEventListener('click', () => {
      camState.goalRadius = TEX.clamp(camState.goalRadius * 1.18, camState.minRadius, camState.maxRadius);
    });

    // Sneltoetsen (identiek aan de rest van GeoAtlas: 1-5, I, H, R, Spatie, Esc)
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
      if (e.key === '1') setPhase(1);
      else if (e.key === '2') setPhase(2);
      else if (e.key === '3') setPhase(3);
      else if (e.key === '4') setPhase(4);
      else if (e.key === '5') setPhase(5);
      else if (e.key === 'r' || e.key === 'R') {
        if (activePhase === 5 && window.ITCZ_MAP) {
          window.ITCZ_MAP.resetView();
          setActiveRegionBtn('world');
        } else {
          btnResetCam.click();
        }
      } else if (e.key === 'h' || e.key === 'H') btnToggleLabels.click();
      else if (e.key === 'i' || e.key === 'I') {
        if (infoPanel.classList.contains('collapsed')) btnReopenPanel.click();
        else btnCollapsePanel.click();
      } else if (e.key === 'Escape') {
        glossaryModal.classList.add('hidden');
        summaryModal.classList.add('hidden');
        if (practiceModal) practiceModal.classList.add('hidden');
        closeLabelPopover();
      } else if (e.key === ' ') {
        e.preventDefault();
        if (activePhase === 4) {
          setSeason(currentSeason === 'summer' ? 'winter' : 'summer');
        } else if (activePhase === 3) {
          btnPlayCycle.click();
        } else if (activePhase === 5 && mapBtnPlay) {
          mapBtnPlay.click();
        }
      }
    });

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // ======================================================================
    // Datasets laden & renderlus starten
    // ======================================================================
    populateSummaryModal();
    if (window.ITCZ_MAP) {
      window.ITCZ_MAP.init({
        onSelectMonth: (m) => {
          setMapPlaying(false);
          setMonth(m);
        },
        onRegionChange: (regId) => {
          setActiveRegionBtn(regId);
        }
      });
    }
    renderMapQuiz();

    TEX.loadGeoDatasets().then(async (datasets) => {
      const earthTextures = await TEX.createEarthTextures(datasets);

      phaseScenes[1] = SCENES.buildPhase1Scene(earthTextures);
      phaseScenes[2] = SCENES.buildPhase2Scene();
      phaseScenes[3] = SCENES.buildPhase3Scene(earthTextures);
      phaseScenes[4] = SCENES.buildPhase4Scene(datasets);

      Object.keys(phaseScenes).forEach((k) => {
        phaseScenes[k].root.visible = Number(k) === 1;
        scene.add(phaseScenes[k].root);
      });

      setCameraForPhase(1, true);
      setSeason('summer');
      setMonth(6);
      setPhase(1);

      loadingOverlay.classList.add('fade-out');
      setTimeout(() => {
        loadingOverlay.style.display = 'none';
      }, 460);

      const clock = new THREE.Clock();
      function animate() {
        requestAnimationFrame(animate);
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;

        scene.background.lerp(targetBg, Math.min(1, dt * 5.5));

        if (activePhase === 5) {
          if (isMapPlaying) {
            setMonth(currentMonth + dt * 1.15);
          }
          if (window.ITCZ_MAP) {
            window.ITCZ_MAP.tick(dt, elapsed);
          }
          return;
        }

        if (activePhase === 3 && isCyclePlaying) {
          setMonth(currentMonth + dt * 1.45);
        }

        const currentSceneObj = phaseScenes[activePhase];
        if (currentSceneObj && currentSceneObj.update) {
          currentSceneObj.update(dt, elapsed, autoRotate && !isDragging);
        }

        updateCamera(dt);
        renderer.render(scene, camera);
        updateHudPositions();
      }
      animate();
    });
  }

  window.initItczMoessonApp = initItczMoessonApp;
  if (!window.__waitForThree) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initItczMoessonApp);
    } else {
      initItczMoessonApp();
    }
  }
})();
