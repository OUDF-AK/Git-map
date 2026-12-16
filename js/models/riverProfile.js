/**
 * Model 5: Rivierprofiel, Erosie & Sedimentatie
 * Twee weergaven: Lengtedoorsnede (Bron -> Monding) én Bovenaanzicht Meander (Buiten-/binnenbocht)
 * Plus waterstand-schuifknop (Laagwater -> Normaal -> Hoogwater)
 */
window.GEO_MODELS = window.GEO_MODELS || {};

window.GEO_MODELS['river-profile'] = {
  create: function (onCaptionChange) {
    const state = {
      t: 0,
      view: 'profile', // 'profile' | 'meander'
      waterLevel: 0.5, // 0..1 (0.2 laag, 0.5 normaal, 0.9 hoogwater)
      particles: []
    };

    // Sedimentdeeltjes: grind (zwaar), zand (middel), klei (licht)
    function initParticles() {
      state.particles = [];
      for (let i = 0; i < 60; i++) {
        const type = i < 16 ? 'grind' : i < 38 ? 'zand' : 'klei';
        state.particles.push({
          type,
          p: Math.random(),
          lane: (Math.random() - 0.5) * 0.72,
          size: type === 'grind' ? 4.8 : type === 'zand' ? 3.1 : 2.1
        });
      }
    }
    initParticles();

    function roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }

    function drawTag(ctx, x, y, text, boardMode, bg) {
      ctx.save();
      const fs = boardMode ? 14 : 12;
      ctx.font = `700 ${fs}px "Plus Jakarta Sans", sans-serif`;
      const w = ctx.measureText(text).width + 18;
      const h = fs + 10;
      ctx.fillStyle = bg || 'rgba(15, 33, 49, 0.86)';
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 1;
      roundRect(ctx, x - w / 2, y - h / 2, w, h, 8);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    }

    // Rivierbedding hoogte (genormaliseerd x: 0.06..0.94 -> y fractie van canvas)
    function bedY(nx) {
      const k = Math.max(0, Math.min(1, (nx - 0.06) / 0.84));
      // Exponentieel dalend lengteprofiel: steil in bovenloop, vlak in benedenloop
      return 0.78 - Math.pow(1 - k, 2.35) * 0.56;
    }

    function drawProfile(ctx, W, H, opts) {
      // Lucht
      const sky = ctx.createLinearGradient(0, 0, 0, H * 0.82);
      sky.addColorStop(0, '#8cc8e6');
      sky.addColorStop(1, '#eaf6fb');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Achtergrond-bergen bij bovenloop
      ctx.fillStyle = '#8fa4b3';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.55);
      ctx.lineTo(W * 0.10, H * 0.10);
      ctx.lineTo(W * 0.24, H * 0.34);
      ctx.lineTo(W * 0.34, H * 0.22);
      ctx.lineTo(W * 0.48, H * 0.58);
      ctx.lineTo(0, H * 0.65);
      ctx.closePath();
      ctx.fill();

      // Sneeuwtoppen
      ctx.fillStyle = '#f8fbff';
      ctx.beginPath();
      ctx.moveTo(W * 0.10, H * 0.10);
      ctx.lineTo(W * 0.06, H * 0.23);
      ctx.lineTo(W * 0.10, H * 0.19);
      ctx.lineTo(W * 0.145, H * 0.23);
      ctx.closePath();
      ctx.fill();

      // Zone-scheidingen (Bovenloop | Middenloop | Benedenloop)
      ctx.save();
      ctx.strokeStyle = 'rgba(20, 40, 56, 0.20)';
      ctx.setLineDash([6, 6]);
      ctx.lineWidth = 1.5;
      [0.34, 0.65].forEach((zx) => {
        ctx.beginPath();
        ctx.moveTo(W * zx, 18);
        ctx.lineTo(W * zx, H * 0.88);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.restore();

      // Rivierwater (dikker naarmate waterLevel hoger is)
      const depthPx = 10 + state.waterLevel * 18;
      ctx.save();
      ctx.beginPath();
      for (let i = 6; i <= 92; i++) {
        const nx = i / 100;
        const extraFlood = nx > 0.65 ? state.waterLevel * 12 : 0;
        const y = bedY(nx) * H - depthPx - extraFlood;
        if (i === 6) ctx.moveTo(nx * W, y);
        else ctx.lineTo(nx * W, y);
      }
      ctx.lineTo(W, H * 0.78 - depthPx * 0.9);
      ctx.lineTo(W, H);
      ctx.lineTo(W * 0.06, H);
      ctx.closePath();
      const waterGrad = ctx.createLinearGradient(0, H * 0.2, W, H * 0.85);
      waterGrad.addColorStop(0, '#3aa7e8');
      waterGrad.addColorStop(0.6, '#2382bd');
      waterGrad.addColorStop(1, '#12507d');
      ctx.fillStyle = waterGrad;
      ctx.fill();
      ctx.restore();

      // Ondergrond / Rivierbedding onder het water
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, H * 0.22);
      ctx.lineTo(W * 0.06, bedY(0.06) * H);
      for (let i = 6; i <= 90; i++) {
        const nx = i / 100;
        ctx.lineTo(nx * W, bedY(nx) * H);
      }
      ctx.lineTo(W * 0.93, H * 0.86);
      ctx.lineTo(W, H * 0.88);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      const soilGrad = ctx.createLinearGradient(0, H * 0.25, 0, H);
      soilGrad.addColorStop(0, '#7c6e5c');
      soilGrad.addColorStop(0.5, '#6b5e4c');
      soilGrad.addColorStop(1, '#3f3830');
      ctx.fillStyle = soilGrad;
      ctx.fill();
      ctx.restore();

      // Afgezette sedimentlagen op de bodem (grind -> zand -> klei)
      // Grind in boven-/middenloop
      ctx.fillStyle = '#9aa3ad';
      for (let i = 0; i < 18; i++) {
        const nx = 0.22 + (i / 18) * 0.24;
        ctx.beginPath();
        ctx.arc(nx * W, bedY(nx) * H - 1, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      // Zand in midden-/benedenloop
      ctx.fillStyle = '#e3c07d';
      for (let i = 0; i < 24; i++) {
        const nx = 0.45 + (i / 24) * 0.26;
        ctx.beginPath();
        ctx.arc(nx * W, bedY(nx) * H - 1, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
      // Klei/delta in benedenloop
      ctx.fillStyle = '#8b6f56';
      ctx.beginPath();
      ctx.ellipse(W * 0.82, bedY(0.82) * H + 1, W * 0.09, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Bewegende sedimentdeeltjes in de stroom (stroomsnelheid neemt af richting zee!)
      state.particles.forEach((pt) => {
        // Waar stopt het deeltje (sedimentatie)? Bij hoogwater komt het verder!
        const reach =
          pt.type === 'grind'
            ? 0.34 + state.waterLevel * 0.16
            : pt.type === 'zand'
            ? 0.62 + state.waterLevel * 0.16
            : 0.92;

        const nx = 0.08 + pt.p * (reach - 0.08);
        const yBed = bedY(nx) * H;
        const floatY = pt.type === 'grind' ? 4 : pt.type === 'zand' ? 9 : 14;
        const py = yBed - floatY - Math.abs(Math.sin(state.t * 4 + pt.p * 20)) * (pt.type === 'klei' ? 5 : 2);

        ctx.fillStyle = pt.type === 'grind' ? '#cfd8e0' : pt.type === 'zand' ? '#f6d58e' : '#b89474';
        ctx.beginPath();
        ctx.arc(nx * W, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      });

      // Labels
      if (opts.showLabels) {
        drawTag(ctx, W * 0.19, H * 0.13, 'Bovenloop — Sterke erosie (V-dal)', opts.boardMode, 'rgba(180, 62, 32, 0.9)');
        drawTag(ctx, W * 0.49, H * 0.13, 'Middenloop — Transport & meanders', opts.boardMode, 'rgba(27, 94, 138, 0.9)');
        drawTag(ctx, W * 0.81, H * 0.13, 'Benedenloop — Sedimentatie (Delta)', opts.boardMode, 'rgba(43, 110, 82, 0.9)');

        drawTag(ctx, W * 0.31, H * 0.89, 'Grind bezinkt eerst', opts.boardMode);
        drawTag(ctx, W * 0.58, H * 0.89, 'Zand bezinkt', opts.boardMode);
        drawTag(ctx, W * 0.85, H * 0.89, 'Klei & Monding (Zee)', opts.boardMode);

        if (state.waterLevel > 0.72) {
          drawTag(ctx, W * 0.78, H * 0.60, '⚠ Hoogwater: uiterwaarden overstromen', opts.boardMode, 'rgba(207, 86, 54, 0.95)');
        }
      }
    }

    // Bovenaanzicht van een meanderende rivier met buitenbocht (erosie) en binnenbocht (sedimentatie)
    function drawMeander(ctx, W, H, opts) {
      // Groene riviervlakte / uiterwaarden
      ctx.fillStyle = '#4e8752';
      ctx.fillRect(0, 0, W, H);

      // Winterdijken (buitenranden)
      ctx.fillStyle = '#3b6b3e';
      ctx.fillRect(0, 0, W, H * 0.10);
      ctx.fillRect(0, H * 0.90, W, H * 0.10);

      // Overstroomde uiterwaarden bij hoogwater!
      if (state.waterLevel > 0.68) {
        const alpha = (state.waterLevel - 0.68) * 1.9;
        ctx.fillStyle = `rgba(38, 132, 196, ${Math.min(0.65, alpha)})`;
        ctx.fillRect(0, H * 0.10, W, H * 0.80);
      }

      // Functie voor hartlijn van de meander (eerste bocht omhoog bij 0.36, tweede omlaag bij 0.82)
      const bendAt = (nx) => -Math.sin(nx * Math.PI * 2.15 - 0.3);
      const centerY = (nx) => H * 0.5 + bendAt(nx) * H * 0.25;
      const riverWidth = 54 + state.waterLevel * 28;

      // Zandbanken (sedimentatie) aan de binnenbochten
      ctx.save();
      ctx.fillStyle = '#e4c785';
      // Binnenbocht 1 (onderkant van bovenste bocht)
      ctx.beginPath();
      ctx.ellipse(W * 0.36, H * 0.42, W * 0.09, H * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      // Binnenbocht 2 (bovenkant van onderste bocht)
      ctx.beginPath();
      ctx.ellipse(W * 0.82, H * 0.58, W * 0.09, H * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Rivierbedding zelf
      ctx.save();
      ctx.strokeStyle = '#1f78b4';
      ctx.lineWidth = riverWidth;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = -5; i <= 105; i += 2) {
        const nx = i / 100;
        const x = nx * W;
        const y = centerY(nx);
        if (i === -5) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Snelle stroomdraad (ligt dicht tegen de buitenbocht!)
      ctx.strokeStyle = 'rgba(255, 214, 102, 0.85)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([12, 10]);
      ctx.lineDashOffset = -state.t * (55 + state.waterLevel * 50);
      ctx.beginPath();
      for (let i = -2; i <= 102; i += 2) {
        const nx = i / 100;
        const x = nx * W;
        const bend = bendAt(nx);
        const y = centerY(nx) + bend * (riverWidth * 0.28);
        if (i === -2) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Waterdeeltjes die door de meander stromen (sneller in buitenbocht, trager in binnenbocht)
      state.particles.forEach((pt) => {
        const nx = pt.p;
        const bend = bendAt(nx);
        const x = nx * W;
        const y = centerY(nx) + pt.lane * (riverWidth * 0.42);
        const isOuter = pt.lane * bend > 0.1;
        ctx.fillStyle = isOuter ? '#ffe169' : '#d8f3ff';
        ctx.beginPath();
        ctx.arc(x, y, isOuter ? 3.5 : 2.5, 0, Math.PI * 2);
        ctx.fill();
      });

      if (opts.showLabels) {
        drawTag(ctx, W * 0.36, H * 0.16, 'Buitenbocht: hoge snelheid → EROSIE', opts.boardMode, 'rgba(207, 86, 54, 0.94)');
        drawTag(ctx, W * 0.36, H * 0.47, 'Binnenbocht: traag → SEDIMENTATIE', opts.boardMode, 'rgba(176, 125, 28, 0.94)');
        drawTag(ctx, W * 0.80, H * 0.85, 'Buitenbocht → oever slijt af', opts.boardMode, 'rgba(207, 86, 54, 0.94)');
        drawTag(ctx, W * 0.14, H * 0.055, 'Winterdijk', opts.boardMode, 'rgba(20, 40, 56, 0.86)');
        if (state.waterLevel > 0.68) {
          drawTag(ctx, W * 0.64, H * 0.22, 'Uiterwaarden staan onder water (kleiafzetting)', opts.boardMode, 'rgba(27, 94, 138, 0.94)');
        }
      }
    }

    function getCaption() {
      const levelTxt =
        state.waterLevel > 0.72
          ? '<strong>Hoogwater:</strong> De afvoer is groot, het water stroomt sneller en de uiterwaarden lopen onder water.'
          : state.waterLevel < 0.3
          ? '<strong>Laagwater:</strong> De rivier voert weinig water af; sediment blijft sneller liggen.'
          : '<strong>Normale waterstand:</strong> Duidelijk verschil tussen erosie, transport en sedimentatie.';
      if (state.view === 'meander') {
        return `<strong>Meander (bovenaanzicht):</strong> De snelste stroomdraad (gele stippellijn) ligt in de <em>buitenbocht</em> (erosie). In de <em>binnenbocht</em> stroomt het water traag en ontstaat een zandbank (sedimentatie). ${levelTxt}`;
      }
      return `<strong>Rivierprofiel:</strong> In de steile <em>bovenloop</em> overheerst erosie, in de <em>middenloop</em> transport en in de vlakke <em>benedenloop</em> sedimentatie (eerst grind, dan zand, tenslotte klei). ${levelTxt}`;
    }

    return {
      renderModeControls: function (container) {
        container.innerHTML = `
          <div class="segmented" role="tablist" aria-label="Rivier weergave">
            <button type="button" class="${state.view === 'profile' ? 'active' : ''}" data-view="profile">Lengtedoorsnede (Bron → Zee)</button>
            <button type="button" class="${state.view === 'meander' ? 'active' : ''}" data-view="meander">Bovenaanzicht Meander</button>
          </div>
        `;
        container.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.view = btn.dataset.view;
            container.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            if (onCaptionChange) onCaptionChange(getCaption());
          });
        });
      },

      renderSubControls: function (container) {
        container.innerHTML = `
          <label class="control-item">
            <span>Waterstand / Afvoer:</span>
            <input type="range" id="rpWater" min="0.1" max="1.0" step="0.05" value="${state.waterLevel}" />
            <strong id="rpWaterVal">Normaal</strong>
          </label>
          <div class="control-item" style="gap:12px;">
            <span style="color:#9aa3ad;">● Grind</span>
            <span style="color:#d4a33b;">● Zand</span>
            <span style="color:#8b6f56;">● Klei</span>
          </div>
        `;
        const wEl = container.querySelector('#rpWater');
        const wVal = container.querySelector('#rpWaterVal');
        function updateLabel() {
          wVal.textContent = state.waterLevel > 0.72 ? 'Hoogwater' : state.waterLevel < 0.3 ? 'Laagwater' : 'Normaal';
        }
        updateLabel();
        wEl.addEventListener('input', () => {
          state.waterLevel = parseFloat(wEl.value);
          updateLabel();
          if (onCaptionChange) onCaptionChange(getCaption());
        });
      },

      update: function (dt) {
        state.t += dt;
        const speedMult = 0.65 + state.waterLevel * 0.85;
        state.particles.forEach((pt) => {
          // Hoe dichter bij zee (hoge p), hoe langzamer het water stroomt
          const slopeFactor = state.view === 'profile' ? Math.max(0.28, 1.35 - pt.p * 0.95) : 0.85;
          pt.p += dt * 0.16 * speedMult * slopeFactor;
          if (pt.p > 1) pt.p -= 1;
        });
      },

      draw: function (ctx, W, H, opts) {
        if (state.view === 'profile') {
          drawProfile(ctx, W, H, opts);
        } else {
          drawMeander(ctx, W, H, opts);
        }
      },

      reset: function () {
        state.t = 0;
        state.waterLevel = 0.5;
        if (onCaptionChange) onCaptionChange(getCaption());
      },

      getCaption: getCaption
    };
  }
};
