/* 3D-to-2D Projected Interactive Hotspots & Popup Card Manager */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  function createHotspotManager(camera, onSelect) {
    const layer = document.getElementById('hotspots-layer');
    const popupEl = document.getElementById('hotspot-popup');
    const popupTitle = document.getElementById('popup-title');
    const popupText = document.getElementById('popup-text');
    const popupDetails = document.getElementById('popup-details');
    const popupPhotoWrap = document.getElementById('popup-photo-wrap');
    const popupPhotoBtn = document.getElementById('popup-photo-btn');
    const popupPhotoImg = document.getElementById('popup-photo-img');
    const popupPhotoCaption = document.getElementById('popup-photo-caption');
    const popupClose = document.getElementById('popup-close');

    let items = [];
    let visible = true;
    let activeId = null;
    let currentPhoto = null;
    const proj = new THREE.Vector3();

    function closePopup() {
      activeId = null;
      currentPhoto = null;
      popupEl.classList.add('hidden');
      if (popupPhotoWrap) popupPhotoWrap.classList.add('hidden');
      items.forEach((it) => it.el.classList.remove('selected'));
    }

    popupClose.addEventListener('click', closePopup);

    if (popupPhotoBtn) {
      popupPhotoBtn.addEventListener('click', () => {
        if (currentPhoto && RS.openPhotoLightbox) {
          RS.openPhotoLightbox(currentPhoto);
        }
      });
    }

    function openItem(it) {
      activeId = it.id;
      currentPhoto = it.photo || null;
      popupTitle.textContent = it.label;
      popupText.textContent = it.popup;
      popupDetails.textContent = it.details || '';

      if (popupPhotoWrap && popupPhotoImg && popupPhotoCaption) {
        if (it.photo) {
          popupPhotoImg.src = it.photo.src;
          popupPhotoImg.alt = it.photo.alt || it.label;
          popupPhotoCaption.textContent = it.photo.title || '';
          popupPhotoWrap.classList.remove('hidden');
        } else {
          popupPhotoWrap.classList.add('hidden');
        }
      }

      popupEl.classList.remove('hidden');
      items.forEach((x) => x.el.classList.toggle('selected', x.id === it.id));
      if (onSelect) onSelect(it);
    }

    function setHotspots(defs) {
      layer.innerHTML = '';
      items = [];
      closePopup();

      defs.forEach((def) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'hotspot-marker';
        btn.innerHTML = `<span class="hotspot-pulse"></span><span>${def.label}</span>`;
        const item = { ...def, el: btn };
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeId === item.id) {
            closePopup();
          } else {
            openItem(item);
          }
        });
        layer.appendChild(btn);
        items.push(item);
      });
    }

    function setVisible(v) {
      visible = !!v;
      layer.classList.toggle('hidden', !visible);
      if (!visible) closePopup();
    }

    function update(state) {
      if (!visible || items.length === 0) return;
      const w = window.innerWidth;
      const h = window.innerHeight;

      items.forEach((it) => {
        const worldPos = it.getPos(state);
        proj.copy(worldPos).project(camera);
        const inFront = proj.z > -1 && proj.z < 1;
        const sx = (proj.x * 0.5 + 0.5) * w;
        const sy = (-proj.y * 0.5 + 0.5) * h;
        const onScreen = inFront && sx > 20 && sx < w - 20 && sy > 58 && sy < h - 54;

        if (!onScreen) {
          it.el.style.opacity = '0';
          it.el.style.pointerEvents = 'none';
        } else {
          it.el.style.opacity = '1';
          it.el.style.pointerEvents = 'auto';
          it.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
      });
    }

    return {
      setHotspots,
      setVisible,
      closePopup,
      update
    };
  }

  RS.Hotspots = { createHotspotManager };
})(window.RheinfallSim);
