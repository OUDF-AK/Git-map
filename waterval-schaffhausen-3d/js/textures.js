/* Procedural Geological & Water Canvas Textures for Rheinfall 3D */
window.RheinfallSim = window.RheinfallSim || {};

(function (RS) {
  function seededRand(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function roundedRectPath(ctx, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  // Laag A: Hard gesteente (terracotta / kalksteen met gelaagdheid & verticale breukjes)
  function createHardRockTexture() {
    const w = 512, h = 256;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rand = seededRand(104729);

    // Base warm terracotta-limestone gradient (herkenbaar als laag A uit het boek)
    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#C7856D');
    base.addColorStop(0.45, '#B9735B');
    base.addColorStop(1, '#A46049');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Horizontal sedimentary strata bands
    const bands = 14;
    for (let i = 0; i < bands; i++) {
      const y = (i / bands) * h;
      const bh = h / bands + (rand() - 0.5) * 8;
      const shade = rand() > 0.5 ? 'rgba(255,232,216,0.12)' : 'rgba(72,32,20,0.14)';
      ctx.fillStyle = shade;
      ctx.fillRect(0, y, w, Math.max(4, bh));

      // Crisp bedding plane line
      ctx.strokeStyle = 'rgba(66, 28, 18, 0.28)';
      ctx.lineWidth = 1.2 + rand() * 1.2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) {
        ctx.lineTo(x, y + Math.sin(x * 0.025 + i) * 2.2);
      }
      ctx.stroke();
    }

    // Subtle limestone block vertical joints
    ctx.strokeStyle = 'rgba(60, 26, 16, 0.22)';
    ctx.lineWidth = 1.3;
    for (let row = 0; row < 6; row++) {
      const y0 = (row / 6) * h;
      const y1 = ((row + 1) / 6) * h;
      const offset = (row % 2) * 38;
      for (let x = offset; x < w; x += 72 + Math.floor(rand() * 28)) {
        ctx.beginPath();
        ctx.moveTo(x, y0);
        ctx.lineTo(x + (rand() - 0.5) * 6, y1);
        ctx.stroke();
      }
    }

    // Fine mineral speckle
    for (let i = 0; i < 2400; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 0.8 + rand() * 1.6;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255,238,225,0.12)' : 'rgba(54,24,14,0.12)';
      ctx.fillRect(x, y, r, r);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.2, 1);
    tex.anisotropy = 4;
    return tex;
  }

  // Laag B: Zacht gesteente (warm oker zandsteen / mergel / grind, zachter gelaagd)
  function createSoftRockTexture() {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rand = seededRand(224737);

    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#D7B56E');
    base.addColorStop(0.5, '#C9A359');
    base.addColorStop(1, '#B38B43');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Wavy softer sedimentary layers
    for (let i = 0; i < 28; i++) {
      const y = (i / 28) * h;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(98, 68, 24, 0.22)' : 'rgba(255, 242, 206, 0.16)';
      ctx.lineWidth = 2 + rand() * 3;
      ctx.beginPath();
      ctx.moveTo(0, y);
      for (let x = 0; x <= w; x += 24) {
        const dy = Math.sin(x * 0.02 + i * 0.7) * 4.5 + Math.cos(x * 0.05 - i) * 1.5;
        ctx.lineTo(x, y + dy);
      }
      ctx.stroke();
    }

    // Small soft-rock gravel & sandy pores
    for (let i = 0; i < 4200; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const s = 1 + rand() * 2.2;
      ctx.fillStyle = rand() > 0.48 ? 'rgba(95, 65, 22, 0.13)' : 'rgba(255, 246, 220, 0.15)';
      ctx.beginPath();
      ctx.arc(x, y, s * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2.4, 1.5);
    tex.anisotropy = 4;
    return tex;
  }

  // Groene dalhelling / grasland (Zwitserse oevers)
  function createGrassTexture() {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rand = seededRand(88177);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#78AD4E');
    grad.addColorStop(0.5, '#689C43');
    grad.addColorStop(1, '#588C39');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Organic meadow patches
    for (let i = 0; i < 320; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const r = 10 + rand() * 34;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(155, 202, 92, 0.10)' : 'rgba(42, 78, 28, 0.10)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle grass blades texture
    for (let i = 0; i < 2800; i++) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.fillStyle = rand() > 0.5 ? 'rgba(182, 222, 118, 0.16)' : 'rgba(34, 66, 24, 0.14)';
      ctx.fillRect(x, y, 1.5, 4);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3, 3);
    tex.anisotropy = 4;
    return tex;
  }

  // Stromend rivierwater & schuimstrepen (scrollt over UVs)
  function createWaterTexture() {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rand = seededRand(514229);

    const base = ctx.createLinearGradient(0, 0, 0, h);
    base.addColorStop(0, '#44A8C7');
    base.addColorStop(0.5, '#3398BA');
    base.addColorStop(1, '#44A8C7');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Flowing streaks along X (U direction)
    for (let i = 0; i < 160; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const len = 45 + rand() * 110;
      const thick = 1.5 + rand() * 3.8;
      ctx.fillStyle = rand() > 0.35 ? 'rgba(225, 248, 255, 0.26)' : 'rgba(18, 92, 120, 0.18)';
      roundedRectPath(ctx, x, y, len, thick, 3);
      ctx.fill();
      if (x + len > w) {
        roundedRectPath(ctx, x - w, y, len, thick, 3);
        ctx.fill();
      }
    }

    // Fine foam sparkles
    for (let i = 0; i < 650; i++) {
      const x = rand() * w;
      const y = rand() * h;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.fillRect(x, y, 6 + rand() * 14, 1.5);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Waterval / stroomversnelling schuimtextuur (wit-turkoois vallend water)
  function createWaterfallTexture() {
    const w = 512, h = 512;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');
    const rand = seededRand(99371);

    const base = ctx.createLinearGradient(0, 0, w, 0);
    base.addColorStop(0, '#6BC8E0');
    base.addColorStop(0.45, '#B2E6F4');
    base.addColorStop(0.85, '#DCF5FC');
    base.addColorStop(1, '#F2FBFF');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);

    // Longitudinal plunging streaks along U (left-to-right)
    for (let i = 0; i < 240; i++) {
      const x = rand() * w;
      const y = rand() * h;
      const len = 60 + rand() * 150;
      const thick = 2 + rand() * 6;
      ctx.fillStyle = rand() > 0.25 ? 'rgba(255, 255, 255, 0.48)' : 'rgba(56, 152, 184, 0.24)';
      ctx.fillRect(x, y, len, thick);
      if (x + len > w) {
        ctx.fillRect(x - w, y, len, thick);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Zachte mist / spetterdeeltje sprite
  function createParticleTexture() {
    const size = 64;
    const c = makeCanvas(size, size);
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    grad.addColorStop(0.42, 'rgba(232, 249, 255, 0.58)');
    grad.addColorStop(1, 'rgba(220, 244, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }

  // 3D Geologische laag-letter badge ("A" of "B") direct op de doorsnede
  function createLayerLetterTexture(letter, subtitle, bgHex, borderHex) {
    const w = 256, h = 128;
    const c = makeCanvas(w, h);
    const ctx = c.getContext('2d');

    ctx.clearRect(0, 0, w, h);
    // Pill badge
    ctx.fillStyle = bgHex;
    ctx.strokeStyle = borderHex;
    ctx.lineWidth = 5;
    roundedRectPath(ctx, 10, 14, w - 20, h - 28, 20);
    ctx.fill();
    ctx.stroke();

    // Letter circle
    ctx.fillStyle = '#FAF9F5';
    ctx.beginPath();
    ctx.arc(58, h / 2, 30, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#122634';
    ctx.font = '700 40px "IBM Plex Sans", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 58, h / 2 + 2);

    ctx.fillStyle = '#FAF9F5';
    ctx.font = '600 23px "IBM Plex Sans", Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(subtitle, 102, h / 2 + 1);

    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return tex;
  }

  RS.Textures = {
    createHardRockTexture,
    createSoftRockTexture,
    createGrassTexture,
    createWaterTexture,
    createWaterfallTexture,
    createParticleTexture,
    createLayerLetterTexture
  };
})(window.RheinfallSim);
