/**
 * ============================================================================
 * HOOFDCONTROLLER — Indeling van de aarde (3D) & Schaalniveaus
 * Verbindt Tab 1 (3D-wereldbol), Tab 2 (Schaalniveaus Australië & NL) en Quizpaneel
 * ============================================================================
 */
(function () {
  'use strict';

  let booted = false;

  function bootGeoModule() {
    if (booted) return;
    if (!window.THREE) return; // Wacht op CDN-fallback in index.html
    booted = true;

    const tabBtnGlobe = document.getElementById('tabBtnGlobe');
    const tabBtnScales = document.getElementById('tabBtnScales');
    const panelGlobe = document.getElementById('panelGlobe');
    const panelScales = document.getElementById('panelScales');

    const conceptsModal = document.getElementById('conceptsModal');
    const bron11Modal = document.getElementById('bron11Modal');

    let quiz = null;

    // 1. Initialiseer Deel 1: 3D-wereldbol
    const globe = window.GEO_GLOBE.initGlobeModule({
      onStateChange: () => {
        if (quiz) quiz.onGlobeStateChanged();
      },
      onHotspotClick: (hotspotId) => {
        if (quiz) quiz.onGlobeHotspotClicked(hotspotId);
      }
    });

    // 2. Initialiseer Deel 2: Schaalniveaus-animaties (Australië & Nederland)
    const scales = window.GEO_SCALES.initScalesModule({
      onStateChange: () => {
        if (quiz) quiz.onScalesStateChanged();
      }
    });

    // 3. Tabblad-schakelaar (1. Indeling van de aarde (3D) <-> 2. Schaalniveaus)
    function switchTab(tabName) {
      const isGlobe = tabName === 'globe';
      panelGlobe.hidden = !isGlobe;
      panelScales.hidden = isGlobe;

      tabBtnGlobe.classList.toggle('active', isGlobe);
      tabBtnGlobe.setAttribute('aria-selected', String(isGlobe));
      tabBtnScales.classList.toggle('active', !isGlobe);
      tabBtnScales.setAttribute('aria-selected', String(!isGlobe));

      if (isGlobe) {
        requestAnimationFrame(() => globe.resize());
      }
      if (quiz) quiz.setTab(tabName);
    }

    tabBtnGlobe.addEventListener('click', () => switchTab('globe'));
    tabBtnScales.addEventListener('click', () => switchTab('scales'));

    // 4. Initialiseer Deel 3: Direct gekoppeld Onderzoek & Quiz-paneel
    quiz = window.GEO_QUIZ.initQuizModule({ globe, scales, switchTab });

    // 5. Modals (Begrippenoverzicht & Originele Bron 11)
    document.getElementById('openConceptsBtn').addEventListener('click', () => {
      quiz.openConceptsModal();
    });
    document.getElementById('closeConceptsModal').addEventListener('click', () => {
      conceptsModal.hidden = true;
    });
    conceptsModal.addEventListener('click', (e) => {
      if (e.target === conceptsModal) conceptsModal.hidden = true;
    });

    document.getElementById('btnShowBron11Modal').addEventListener('click', () => {
      bron11Modal.hidden = false;
    });
    document.getElementById('closeBron11Modal').addEventListener('click', () => {
      bron11Modal.hidden = true;
    });
    bron11Modal.addEventListener('click', (e) => {
      if (e.target === bron11Modal) bron11Modal.hidden = true;
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        conceptsModal.hidden = true;
        bron11Modal.hidden = true;
      }
    });

    // 6. Directe URL-parameters / hash-ondersteuning (handig voor leslinks in Magister/Somtoday)
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ''));
    if (params.get('tab') === 'scales') {
      switchTab('scales');
      const sub = params.get('sub');
      if (sub === 'nl') {
        const nlLv = params.has('level') ? Number(params.get('level')) : Number(params.get('idx') || 2);
        scales.setNlIndexImmediate(nlLv);
      } else if (sub === 'compare') {
        scales.setNlCompare(true);
      } else if (params.has('level')) {
        scales.setAusLevelImmediate(Number(params.get('level')));
      }
    } else if (params.get('focus') === 'aus') {
      globe.setLayers({ equator: true, primeMeridian: true, tropics: true, hemispheres: true, hemisphereMode: 'quad' });
      globe.focusOn(-24, 134, 2.55);
      globe.openHotspot('australia', false);
    } else if (params.get('focus') === 'nl') {
      globe.setLayers({ equator: true, primeMeridian: true, meridian180: true, graticule: true });
      globe.focusOn(49, 3, 2.35);
      globe.openHotspot('netherlands', false);
    }
    if (params.get('modal') === 'concepts') {
      quiz.openConceptsModal();
    }
  }

  window.bootGeoModule = bootGeoModule;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootGeoModule);
  } else {
    bootGeoModule();
  }
})();
