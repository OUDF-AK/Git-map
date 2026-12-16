/**
 * Model 1: Platentektoniek & Aardbevingen
 * Modi: Convergent (subductie), Divergent (midoceanische rug), Transform (breuklijn)
 */
window.GEO_MODELS = window.GEO_MODELS || {};

window.GEO_MODELS['plate-tectonics'] = {
  create: function (onCaptionChange) {
    const state = {
      mode: 'convergent', // 'convergent' | 'divergent' | 'transform'
      t: 0,
      speed: 1.0,
      quakes: [],
      ashParticles: [],
      magmaBubbles: [],
      tension: 0.25,
      faultOffset: 0,
      lastQuakeTime: 0
    };

    function seedParticles() {
      state.ashParticles = [];
      for (let i = 0; i < 28; i++) {
        state.ashParticles.push({
          age: Math.random(),
          vx: 0.4 + Math.random() * 0.7,
          vy: -0.5 - Math.random() * 0.6,
          size: 4 + Math.random() * 10
        });
      }
      state.magmaBubbles = [];
      for (let i = 0; i < 18; i++) {
        state.magmaBubbles.push({
          p: Math.random(),
          offset: (Math.random() - 0.5) * 16
        });
      }
    }
    seedParticles();

    function triggerQuake(manual) {
      let x = 0.5;
      let y = 0.62;
      if (state.mode === 'convergent') {
        const depth = 0.2 + Math.random() * 0.7;
        x = 0.44 + depth * 0.16;
        y = 0.56 + depth * 0.22;
      } else if (state.mode === 'divergent') {
        x = 0.5 + (Math.random() - 0.5) * 0.05;
        y = 0.56 + Math.random() * 0.08;
      } else {
        x = 0.5 + (Math.random() - 0.5) * 0.06;
        y = 0.48 + Math.random() * 0.1;
        state.faultOffset = (state.faultOffset + 18) % 90;
        state.tension = 0.05;
      }
      state.quakes.push({ x, y, r: 0, maxR: manual ? 120 : 88, alpha: 1 });
    }

    function drawTag(ctx, x, y, text, boardMode, bgColor) {
      ctx.save();
      const fontSize = boardMode ? 15 : 12.5;
      ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      const padX = 10;
      const padY = 5;
      const m = ctx.measureText(text);
      const w = m.width + padX * 2;
      const h = fontSize + padY * 2;
      ctx.fillStyle = bgColor || 'rgba(15, 33, 49, 0.86)';
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1;
      roundRect(ctx, x - w / 2, y - h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    }

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawArrow(ctx, x1, y1, x2, y2, color, width) {
      const head = 10;
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = width || 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(angle - 0.45), y2 - head * Math.sin(angle - 0.45));
      ctx.lineTo(x2 - head * Math.cos(angle + 0.45), y2 - head * Math.sin(angle + 0.45));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawConvectionLoop(ctx, cx, cy, rx, ry, clockwise, phase) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 214, 102, 0.42)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 8]);
      ctx.lineDashOffset = clockwise ? -phase * 28 : phase * 28;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Kleine bewegende richtingspijl op de ellips
      const a = (clockwise ? phase * 0.9 : -phase * 0.9) % (Math.PI * 2);
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      const tx = clockwise ? -Math.sin(a) * rx : Math.sin(a) * rx;
      const ty = clockwise ? Math.cos(a) * ry : -Math.cos(a) * ry;
      const ang = Math.atan2(ty, tx);
      ctx.fillStyle = '#ffd166';
      ctx.beginPath();
      ctx.moveTo(px + Math.cos(ang) * 8, py + Math.sin(ang) * 8);
      ctx.lineTo(px + Math.cos(ang + 2.5) * 7, py + Math.sin(ang + 2.5) * 7);
      ctx.lineTo(px + Math.cos(ang - 2.5) * 7, py + Math.sin(ang - 2.5) * 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawConvergent(ctx, W, H, opts) {
      // Lucht
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.46);
      sky.addColorStop(0, '#9bd0ec');
      sky.addColorStop(1, '#e8f4fa');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H * 0.48);

      // Aardmantel / Asthenosfeer
      const mantle = ctx.createLinearGradient(0, H * 0.56, 0, H);
      mantle.addColorStop(0, '#b5381e');
      mantle.addColorStop(0.5, '#cf4d1f');
      mantle.addColorStop(1, '#e67e22');
      ctx.fillStyle = mantle;
      ctx.fillRect(0, H * 0.52, W, H * 0.48);

      // Convectiestromen in mantel
      drawConvectionLoop(ctx, W * 0.22, H * 0.82, W * 0.14, H * 0.1, true, state.t);
      drawConvectionLoop(ctx, W * 0.82, H * 0.82, W * 0.13, H * 0.1, false, state.t);

      // Oceaanwater (links)
      const sea = ctx.createLinearGradient(0, H * 0.42, 0, H * 0.58);
      sea.addColorStop(0, '#1f78b4');
      sea.addColorStop(1, '#0e4166');
      ctx.fillStyle = sea;
      ctx.beginPath();
      ctx.moveTo(0, H * 0.43);
      for (let x = 0; x <= W * 0.52; x += 20) {
        const wave = Math.sin(x * 0.05 + state.t * 3) * 2.5;
        ctx.lineTo(x, H * 0.43 + wave);
      }
      ctx.lineTo(W * 0.52, H * 0.62);
      ctx.lineTo(0, H * 0.56);
      ctx.closePath();
      ctx.fill();

      // Oceanische plaat (duikt onder bij subductie)
      ctx.save();
      ctx.fillStyle = '#2d3b47';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.53);
      ctx.lineTo(W * 0.39, H * 0.53);
      ctx.quadraticCurveTo(W * 0.48, H * 0.54, W * 0.55, H * 0.68);
      ctx.lineTo(W * 0.69, H * 0.96);
      ctx.lineTo(W * 0.61, H * 0.98);
      ctx.lineTo(W * 0.47, H * 0.7);
      ctx.quadraticCurveTo(W * 0.42, H * 0.61, W * 0.36, H * 0.61);
      ctx.lineTo(0, H * 0.61);
      ctx.closePath();
      ctx.fill();

      // Bewegende textuurstrepen op oceanische plaat
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 2;
      const shift = (state.t * 28) % 36;
      for (let x = shift; x < W * 0.38; x += 36) {
        ctx.beginPath();
        ctx.moveTo(x, H * 0.54);
        ctx.lineTo(x + 8, H * 0.60);
        ctx.stroke();
      }
      ctx.restore();

      // Continentale plaat (rechts, dikker & lichter) + gebergte + vulkaan
      ctx.save();
      ctx.fillStyle = '#8b735b';
      ctx.beginPath();
      ctx.moveTo(W * 0.46, H * 0.57); // Trog-rand
      ctx.lineTo(W * 0.51, H * 0.43); // Kust
      ctx.lineTo(W * 0.59, H * 0.40);
      ctx.lineTo(W * 0.68, H * 0.25); // Stratovulkaan top links
      ctx.lineTo(W * 0.70, H * 0.25); // Krater
      ctx.lineTo(W * 0.79, H * 0.39);
      ctx.lineTo(W * 0.87, H * 0.35);
      ctx.lineTo(W, H * 0.40);
      ctx.lineTo(W, H * 0.66);
      ctx.lineTo(W * 0.54, H * 0.66);
      ctx.closePath();
      ctx.fill();

      // Groene bovenlaag op continent
      ctx.strokeStyle = '#3f7d4c';
      ctx.lineWidth = 6;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(W * 0.51, H * 0.43);
      ctx.lineTo(W * 0.59, H * 0.40);
      ctx.lineTo(W * 0.64, H * 0.32);
      ctx.moveTo(W * 0.74, H * 0.32);
      ctx.lineTo(W * 0.79, H * 0.39);
      ctx.lineTo(W * 0.87, H * 0.35);
      ctx.lineTo(W, H * 0.40);
      ctx.stroke();
      ctx.restore();

      // Smeltend magma & magmakamer onder vulkaan
      const glow = 0.75 + Math.sin(state.t * 4) * 0.2;
      ctx.save();
      ctx.fillStyle = `rgba(255, 110, 26, ${glow})`;
      // Magmakanaal omhoog
      ctx.beginPath();
      ctx.moveTo(W * 0.60, H * 0.76);
      ctx.quadraticCurveTo(W * 0.69, H * 0.64, W * 0.69, H * 0.25);
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#ff6d1f';
      ctx.stroke();

      // Magmakamer
      ctx.beginPath();
      ctx.ellipse(W * 0.685, H * 0.62, W * 0.045, H * 0.045, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#ff5714';
      ctx.fill();

      // Opstijgende magmabollen
      state.magmaBubbles.forEach((b) => {
        const p = (b.p + state.t * 0.32) % 1;
        const bx = W * (0.61 + p * 0.08) + Math.sin(p * 10 + b.offset) * 3;
        const by = H * (0.76 - p * 0.50);
        ctx.beginPath();
        ctx.arc(bx, by, 3.5 + (1 - p) * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffd166';
        ctx.fill();
      });

      // Aswolk uit krater
      state.ashParticles.forEach((pt) => {
        const a = (pt.age + state.t * 0.26) % 1;
        const px = W * 0.69 + a * pt.vx * W * 0.16;
        const py = H * 0.24 + a * pt.vy * H * 0.24;
        ctx.beginPath();
        ctx.arc(px, py, pt.size * (0.6 + a * 1.6), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(90, 96, 104, ${(1 - a) * 0.62})`;
        ctx.fill();
      });
      ctx.restore();

      // Bewegingspijlen op de platen
      drawArrow(ctx, W * 0.14, H * 0.57, W * 0.28, H * 0.57, '#f8c471', 4);
      drawArrow(ctx, W * 0.90, H * 0.55, W * 0.78, H * 0.55, '#f8c471', 4);

      // Aardbevingsgolven (hypocentrum)
      drawQuakes(ctx, W, H, opts);

      if (opts.showLabels) {
        drawTag(ctx, W * 0.20, H * 0.48, 'Oceanische plaat (zwaar)', opts.boardMode);
        drawTag(ctx, W * 0.86, H * 0.49, 'Continentale plaat', opts.boardMode);
        drawTag(ctx, W * 0.46, H * 0.45, 'Trog', opts.boardMode, 'rgba(14, 65, 102, 0.92)');
        drawTag(ctx, W * 0.52, H * 0.79, 'Subductiezone', opts.boardMode, 'rgba(143, 35, 22, 0.92)');
        drawTag(ctx, W * 0.69, H * 0.16, 'Stratovulkaan', opts.boardMode, 'rgba(180, 62, 32, 0.92)');
        drawTag(ctx, W * 0.22, H * 0.92, 'Aardmantel (convectiestromen)', opts.boardMode);
      }
    }

    function drawDivergent(ctx, W, H, opts) {
      // Lucht
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.34);
      sky.addColorStop(0, '#89c4e1');
      sky.addColorStop(1, '#e1f2fa');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H * 0.36);

      // Oceaan
      const sea = ctx.createLinearGradient(0, H * 0.32, 0, H * 0.65);
      sea.addColorStop(0, '#227eb8');
      sea.addColorStop(1, '#0c3959');
      ctx.fillStyle = sea;
      ctx.fillRect(0, H * 0.32, W, H * 0.35);

      // Mantel
      const mantle = ctx.createLinearGradient(0, H * 0.6, 0, H);
      mantle.addColorStop(0, '#b5381e');
      mantle.addColorStop(1, '#e67e22');
      ctx.fillStyle = mantle;
      ctx.fillRect(0, H * 0.6, W, H * 0.4);

      // Convectiestromen die in het midden opstijgen en uit elkaar gaan
      drawConvectionLoop(ctx, W * 0.28, H * 0.83, W * 0.16, H * 0.11, false, state.t);
      drawConvectionLoop(ctx, W * 0.72, H * 0.83, W * 0.16, H * 0.11, true, state.t);

      // Linker en rechter oceanische plaat met midoceanische rug
      ctx.fillStyle = '#30404d';
      // Linker plaat
      ctx.beginPath();
      ctx.moveTo(0, H * 0.56);
      ctx.lineTo(W * 0.36, H * 0.56);
      ctx.lineTo(W * 0.47, H * 0.46);
      ctx.lineTo(W * 0.485, H * 0.52);
      ctx.lineTo(W * 0.485, H * 0.65);
      ctx.lineTo(0, H * 0.66);
      ctx.closePath();
      ctx.fill();

      // Rechter plaat
      ctx.beginPath();
      ctx.moveTo(W, H * 0.56);
      ctx.lineTo(W * 0.64, H * 0.56);
      ctx.lineTo(W * 0.53, H * 0.46);
      ctx.lineTo(W * 0.515, H * 0.52);
      ctx.lineTo(W * 0.515, H * 0.65);
      ctx.lineTo(W, H * 0.66);
      ctx.closePath();
      ctx.fill();

      // Symmetrische nieuwe zeebodem-banden die naar buiten bewegen (seafloor spreading)
      const bandShift = (state.t * 24) % 34;
      ctx.save();
      for (let d = bandShift; d < W * 0.44; d += 34) {
        const alpha = Math.max(0.08, 0.34 - (d / (W * 0.44)) * 0.26);
        ctx.fillStyle = `rgba(255, 196, 113, ${alpha})`;
        ctx.fillRect(W * 0.485 - d - 12, H * 0.565, 12, H * 0.085);
        ctx.fillRect(W * 0.515 + d, H * 0.565, 12, H * 0.085);
      }
      ctx.restore();

      // Opstijgend magma in de slenk (midden)
      const grad = ctx.createLinearGradient(0, H * 0.48, 0, H * 0.74);
      grad.addColorStop(0, '#ffd166');
      grad.addColorStop(0.5, '#ff5c1b');
      grad.addColorStop(1, '#c43118');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(W * 0.46, H * 0.72);
      ctx.lineTo(W * 0.485, H * 0.51);
      ctx.lineTo(W * 0.515, H * 0.51);
      ctx.lineTo(W * 0.54, H * 0.72);
      ctx.closePath();
      ctx.fill();

      // Opstijgende hete bellen in oceaan bij de rug
      state.magmaBubbles.forEach((b) => {
        const p = (b.p + state.t * 0.45) % 1;
        const bx = W * 0.5 + Math.sin(p * 8 + b.offset) * 10;
        const by = H * 0.51 - p * H * 0.16;
        ctx.beginPath();
        ctx.arc(bx, by, 2.5 + p * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 240, 200, ${(1 - p) * 0.65})`;
        ctx.fill();
      });

      // Bewegingspijlen uit elkaar
      drawArrow(ctx, W * 0.34, H * 0.60, W * 0.16, H * 0.60, '#f8c471', 4);
      drawArrow(ctx, W * 0.66, H * 0.60, W * 0.84, H * 0.60, '#f8c471', 4);

      drawQuakes(ctx, W, H, opts);

      if (opts.showLabels) {
        drawTag(ctx, W * 0.50, H * 0.39, 'Midoceanische rug', opts.boardMode, 'rgba(180, 62, 32, 0.92)');
        drawTag(ctx, W * 0.22, H * 0.50, 'Oceanische plaat beweegt weg', opts.boardMode);
        drawTag(ctx, W * 0.78, H * 0.50, 'Nieuwe oceanische korst', opts.boardMode);
        drawTag(ctx, W * 0.50, H * 0.74, 'Opstijgend magma', opts.boardMode, 'rgba(196, 49, 24, 0.94)');
      }
    }

    function drawTransform(ctx, W, H, opts) {
      // Achtergrond
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#cfe7f5');
      bg.addColorStop(0.32, '#eaf3f7');
      bg.addColorStop(0.33, '#172938');
      bg.addColorStop(1, '#0e1d29');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 3D-blokdiagram met twee schuivende platen
      const jitter = state.tension > 0.78 ? (Math.random() - 0.5) * 3 : 0;
      const off = (state.faultOffset % 60) * 0.65;

      // Linker plaat (beweegt naar achter/boven-rechts)
      ctx.save();
      ctx.translate(jitter * 0.5, -off * 0.25);
      // Bovenkant (landschap)
      ctx.fillStyle = '#6c9a5e';
      ctx.beginPath();
      ctx.moveTo(W * 0.08, H * 0.56);
      ctx.lineTo(W * 0.22, H * 0.28);
      ctx.lineTo(W * 0.52, H * 0.28);
      ctx.lineTo(W * 0.44, H * 0.56);
      ctx.closePath();
      ctx.fill();

      // Voorkant korst links
      ctx.fillStyle = '#7d6954';
      ctx.beginPath();
      ctx.moveTo(W * 0.08, H * 0.56);
      ctx.lineTo(W * 0.44, H * 0.56);
      ctx.lineTo(W * 0.44, H * 0.80);
      ctx.lineTo(W * 0.08, H * 0.80);
      ctx.closePath();
      ctx.fill();

      // Versprongen rivier deel links
      ctx.strokeStyle = '#2d8ac9';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.42);
      ctx.quadraticCurveTo(W * 0.30, H * 0.45, W * 0.47, H * 0.42);
      ctx.stroke();
      ctx.restore();

      // Rechter plaat (beweegt naar voren/onder-links)
      ctx.save();
      ctx.translate(-jitter * 0.5, off * 0.25);
      ctx.fillStyle = '#7aa869';
      ctx.beginPath();
      ctx.moveTo(W * 0.45, H * 0.56);
      ctx.lineTo(W * 0.53, H * 0.28);
      ctx.lineTo(W * 0.88, H * 0.28);
      ctx.lineTo(W * 0.92, H * 0.56);
      ctx.closePath();
      ctx.fill();

      // Voorkant korst rechts
      ctx.fillStyle = '#8d7860';
      ctx.beginPath();
      ctx.moveTo(W * 0.45, H * 0.56);
      ctx.lineTo(W * 0.92, H * 0.56);
      ctx.lineTo(W * 0.92, H * 0.80);
      ctx.lineTo(W * 0.45, H * 0.80);
      ctx.closePath();
      ctx.fill();

      // Versprongen rivier deel rechts
      ctx.strokeStyle = '#2d8ac9';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(W * 0.48, H * 0.44);
      ctx.quadraticCurveTo(W * 0.68, H * 0.40, W * 0.87, H * 0.44);
      ctx.stroke();
      ctx.restore();

      // Breuklijn (Transforme breuk)
      ctx.save();
      ctx.strokeStyle = state.tension > 0.72 ? '#ff5938' : '#2a1f1b';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(W * 0.525, H * 0.26);
      ctx.lineTo(W * 0.445, H * 0.56);
      ctx.lineTo(W * 0.445, H * 0.82);
      ctx.stroke();
      ctx.restore();

      // Bewegingspijlen langs de breuk
      drawArrow(ctx, W * 0.34, H * 0.50, W * 0.40, H * 0.33, '#f8c471', 4);
      drawArrow(ctx, W * 0.60, H * 0.34, W * 0.54, H * 0.51, '#f8c471', 4);

      // Spanningsmeter (HUD linksboven)
      ctx.save();
      const meterX = 24;
      const meterY = 22;
      const meterW = 195;
      const meterH = 54;
      ctx.fillStyle = 'rgba(15, 33, 49, 0.85)';
      roundRect(ctx, meterX, meterY, meterW, meterH, 10);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
      ctx.fillText('Spanning op de breuklijn', meterX + 12, meterY + 20);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      roundRect(ctx, meterX + 12, meterY + 30, meterW - 24, 12, 6);
      ctx.fill();
      ctx.fillStyle = state.tension > 0.75 ? '#ef476f' : '#ffd166';
      roundRect(ctx, meterX + 12, meterY + 30, (meterW - 24) * Math.min(1, state.tension), 12, 6);
      ctx.fill();
      ctx.restore();

      drawQuakes(ctx, W, H, opts);

      if (opts.showLabels) {
        drawTag(ctx, W * 0.50, H * 0.20, 'Transforme breuklijn (bijv. San Andreasbreuk)', opts.boardMode, 'rgba(180, 62, 32, 0.92)');
        drawTag(ctx, W * 0.26, H * 0.69, 'Aardplaat A', opts.boardMode);
        drawTag(ctx, W * 0.72, H * 0.69, 'Aardplaat B', opts.boardMode);
        drawTag(ctx, W * 0.76, H * 0.42, 'Versprongen rivier', opts.boardMode, 'rgba(27, 94, 138, 0.92)');
      }
    }

    function drawQuakes(ctx, W, H, opts) {
      state.quakes.forEach((q) => {
        const cx = q.x * W;
        const cy = q.y * H;
        ctx.save();
        for (let ring = 0; ring < 3; ring++) {
          const rr = q.r - ring * 16;
          if (rr > 0) {
            ctx.beginPath();
            ctx.arc(cx, cy, rr, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(255, 232, 102, ${Math.max(0, q.alpha - ring * 0.22)})`;
            ctx.lineWidth = 3;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 80, 60, ${q.alpha})`;
        ctx.fill();

        if (opts.showLabels && q.alpha > 0.45) {
          drawTag(ctx, cx, cy - 22, 'Hypocentrum (aardbeving)', opts.boardMode, 'rgba(207, 86, 54, 0.95)');
        }
        ctx.restore();
      });
    }

    function getCaption() {
      if (state.mode === 'convergent') {
        return '<strong>Convergente plaatgrens (subductie):</strong> De zware oceanische plaat duikt onder de continentale plaat. Op het raakvlak ontstaan diepe aardbevingen, een trog en stijgend magma dat een explosieve vulkaan voedt.';
      }
      if (state.mode === 'divergent') {
        return '<strong>Divergente plaatgrens:</strong> Twee platen bewegen uit elkaar door opstijgende convectiestromen. Magma vult de spleet op en stolt tot nieuwe oceanische aardkorst langs een midoceanische rug.';
      }
      return '<strong>Transforme plaatgrens:</strong> Twee aardplaten schuren horizontaal langs elkaar heen. De spanning bouwt op totdat het gesteente losschiet — er ontstaat een ondiepe, krachtige aardbeving maar vrijwel geen vulkanisme.';
    }

    return {
      renderModeControls: function (container) {
        container.innerHTML = `
          <div class="segmented" role="tablist" aria-label="Type plaatgrens">
            <button type="button" class="${state.mode === 'convergent' ? 'active' : ''}" data-mode="convergent">Convergent (Subductie)</button>
            <button type="button" class="${state.mode === 'divergent' ? 'active' : ''}" data-mode="divergent">Divergent (Uit elkaar)</button>
            <button type="button" class="${state.mode === 'transform' ? 'active' : ''}" data-mode="transform">Transform (Langs elkaar)</button>
          </div>
        `;
        container.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.mode = btn.dataset.mode;
            state.quakes = [];
            state.tension = 0.25;
            container.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            triggerQuake(false);
            if (onCaptionChange) onCaptionChange(getCaption());
          });
        });
      },

      renderSubControls: function (container) {
        container.innerHTML = `
          <label class="control-item">
            <span>Animatiesnelheid:</span>
            <input type="range" id="ptSpeed" min="0.4" max="2.4" step="0.1" value="${state.speed}" />
            <span id="ptSpeedVal">${state.speed.toFixed(1)}×</span>
          </label>
          <button type="button" class="btn btn-accent btn-sm" id="ptTriggerQuake">⚡ Wek aardbeving op</button>
        `;
        const speedEl = container.querySelector('#ptSpeed');
        const speedVal = container.querySelector('#ptSpeedVal');
        speedEl.addEventListener('input', () => {
          state.speed = parseFloat(speedEl.value);
          speedVal.textContent = `${state.speed.toFixed(1)}×`;
        });
        container.querySelector('#ptTriggerQuake').addEventListener('click', () => {
          triggerQuake(true);
        });
      },

      update: function (dt) {
        state.t += dt * state.speed;

        if (state.mode === 'transform') {
          state.tension += dt * 0.22 * state.speed;
          if (state.tension >= 1) {
            triggerQuake(false);
          }
        } else if (state.t - state.lastQuakeTime > 3.4) {
          state.lastQuakeTime = state.t;
          triggerQuake(false);
        }

        state.quakes.forEach((q) => {
          q.r += dt * 58 * state.speed;
          q.alpha = Math.max(0, 1 - q.r / q.maxR);
        });
        state.quakes = state.quakes.filter((q) => q.alpha > 0.02);
      },

      draw: function (ctx, W, H, opts) {
        if (state.mode === 'convergent') {
          drawConvergent(ctx, W, H, opts);
        } else if (state.mode === 'divergent') {
          drawDivergent(ctx, W, H, opts);
        } else {
          drawTransform(ctx, W, H, opts);
        }
      },

      reset: function () {
        state.t = 0;
        state.quakes = [];
        state.tension = 0.25;
        state.faultOffset = 0;
        state.lastQuakeTime = 0;
      },

      getCaption: getCaption
    };
  }
};
