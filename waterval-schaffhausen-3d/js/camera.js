/* Smooth 3D Orbit Camera Controller with Presets, Touch Support & Fly-To Transitions */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function createCameraController(camera, domElement) {
    const target = new THREE.Vector3(0, 7.2, 0);
    const desiredTarget = new THREE.Vector3(0, 7.2, 0);
    // Standaard standpunt: klassiek 3/4 blokdiagram (zoals in het aardrijkskundeboek!)
    const spherical = new THREE.Spherical(56, 1.12, 0.56);
    const desiredSpherical = new THREE.Spherical(56, 1.12, 0.56);

    let transition = null;
    let isDragging = false;
    let dragButton = 0;
    let lastX = 0;
    let lastY = 0;

    // Touch pinch state
    let lastPinchDist = null;

    const PRESETS = {
      diagram:    { pos: [25.5, 29.5, 45.0], target: [-3.5, 7.0, 0.0] },
      section:    { pos: [-2.0, 9.2,  48.0], target: [-3.0, 7.0, 0.0] },
      undercut:   { pos: [10.5, 9.0,  26.5], target: [-6.0, 6.2, 3.0] },
      top:        { pos: [-5.0, 54.0, 17.0], target: [-2.5, 7.0, 0.0] },
      rheinfall:  { pos: [33.0, 21.5, 30.0], target: [-1.0, 7.2, 0.0] }
    };

    function applyImmediate() {
      const offset = new THREE.Vector3().setFromSpherical(spherical);
      camera.position.copy(target).add(offset);
      camera.lookAt(target);
    }

    function flyTo(posArr, targetArr, durationSec) {
      transition = {
        elapsed: 0,
        duration: durationSec || 0.95,
        startPos: camera.position.clone(),
        startTarget: target.clone(),
        endPos: new THREE.Vector3(posArr[0], posArr[1], posArr[2]),
        endTarget: new THREE.Vector3(targetArr[0], targetArr[1], targetArr[2])
      };
    }

    function goToPreset(name, durationSec) {
      const p = PRESETS[name] || PRESETS.diagram;
      flyTo(p.pos, p.target, durationSec);
    }

    function zoomBy(factor) {
      transition = null;
      desiredSpherical.radius = clamp(desiredSpherical.radius * factor, 16, 115);
    }

    // Muisinteractie
    domElement.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      if (e.button !== 0 && e.button !== 2 && e.button !== 1) return;
      transition = null;
      isDragging = true;
      dragButton = e.shiftKey ? 2 : e.button;
      lastX = e.clientX;
      lastY = e.clientY;
      domElement.setPointerCapture(e.pointerId);
    });

    domElement.addEventListener('pointermove', (e) => {
      if (!isDragging || e.pointerType === 'touch') return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;

      if (dragButton === 0) {
        desiredSpherical.theta -= dx * 0.0068;
        desiredSpherical.phi = clamp(desiredSpherical.phi - dy * 0.0062, 0.18, Math.PI * 0.485);
      } else {
        // Pan in cameravlak
        const panScale = desiredSpherical.radius * 0.0014;
        const right = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 0);
        const up = new THREE.Vector3().setFromMatrixColumn(camera.matrix, 1);
        desiredTarget.addScaledVector(right, -dx * panScale);
        desiredTarget.addScaledVector(up, dy * panScale);
        desiredTarget.x = clamp(desiredTarget.x, -18, 18);
        desiredTarget.y = clamp(desiredTarget.y, 2, 16);
        desiredTarget.z = clamp(desiredTarget.z, -12, 12);
      }
    });

    domElement.addEventListener('pointerup', (e) => {
      if (isDragging) {
        isDragging = false;
        try { domElement.releasePointerCapture(e.pointerId); } catch (_) {}
      }
    });

    domElement.addEventListener('contextmenu', (e) => e.preventDefault());

    domElement.addEventListener('wheel', (e) => {
      e.preventDefault();
      transition = null;
      const factor = e.deltaY > 0 ? 1.09 : 0.91;
      desiredSpherical.radius = clamp(desiredSpherical.radius * factor, 16, 115);
    }, { passive: false });

    // Touch-ondersteuning (digibord / tablet / telefoon)
    domElement.addEventListener('touchstart', (e) => {
      transition = null;
      if (e.touches.length === 1) {
        isDragging = true;
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
        lastPinchDist = null;
      } else if (e.touches.length === 2) {
        isDragging = false;
        lastPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    domElement.addEventListener('touchmove', (e) => {
      if (e.touches.length === 1 && isDragging) {
        const dx = e.touches[0].clientX - lastX;
        const dy = e.touches[0].clientY - lastY;
        lastX = e.touches[0].clientX;
        lastY = e.touches[0].clientY;
        desiredSpherical.theta -= dx * 0.0072;
        desiredSpherical.phi = clamp(desiredSpherical.phi - dy * 0.0065, 0.18, Math.PI * 0.485);
      } else if (e.touches.length === 2 && lastPinchDist !== null) {
        const dist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = lastPinchDist / Math.max(10, dist);
        desiredSpherical.radius = clamp(desiredSpherical.radius * factor, 16, 115);
        lastPinchDist = dist;
      }
    }, { passive: true });

    domElement.addEventListener('touchend', () => {
      isDragging = false;
      lastPinchDist = null;
    }, { passive: true });

    // Zet startstandpunt
    goToPreset('diagram', 0.01);
    applyImmediate();

    function update(dt) {
      if (transition) {
        transition.elapsed += dt;
        const u = clamp(transition.elapsed / transition.duration, 0, 1);
        const ease = 1 - Math.pow(1 - u, 3);
        camera.position.lerpVectors(transition.startPos, transition.endPos, ease);
        target.lerpVectors(transition.startTarget, transition.endTarget, ease);
        desiredTarget.copy(target);
        const offset = camera.position.clone().sub(target);
        spherical.setFromVector3(offset);
        desiredSpherical.copy(spherical);
        camera.lookAt(target);
        if (u >= 1) transition = null;
        return;
      }

      const damp = 1 - Math.exp(-dt * 9.5);
      target.lerp(desiredTarget, damp);
      spherical.radius += (desiredSpherical.radius - spherical.radius) * damp;
      spherical.theta += (desiredSpherical.theta - spherical.theta) * damp;
      spherical.phi += (desiredSpherical.phi - spherical.phi) * damp;

      applyImmediate();
    }

    return {
      update,
      flyTo,
      goToPreset,
      zoomBy,
      PRESETS
    };
  }

  RS.Camera = { createCameraController };
})(window.RheinfallSim);
