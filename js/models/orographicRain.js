/**
 * Model 3: Stuwingsregen & Waterkringloop
 * Interactief: berghoogte (m), windsnelheid en weergave (Stuwingsregen / Waterkringloop)
 */
window.GEO_MODELS = window.GEO_MODELS || {};

window.GEO_MODELS['orographic-rain'] = {
  create: function (onCaptionChange) {
    const state = {
      t: 0,
      mountainHeight: 2400, // meter (800..3600)
      windSpeed: 1.0,
      viewMode: 'stuwingsregen', // 'stuwingsregen' | 'kringloop'
      parcels: [],
      raindrops: [],
      vapors: []
    };

    function initParticles() {
      state.parcels = [];
      for (let i = 0; i < 14; i++) {
        state.parcels.push({ p: i / 14, offset: (Math.random() - 0.5) * 18 });
      }
      state.raindrops = [];
      for (let i = 0; i < 65; i++) {
        state.raindrops.push({
          x: Math.random(),
          y: Math.random(),
          speed: 0.7 + Math.random() * 0.6
        });
      }
      state.vapors = [];
      for (let i = 0; i < 16; i++) {
        state.vapors.push({
          x: 0.04 + Math.random() * 0.22,
          p: Math.random()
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
      const fs = boardMode ? 14.5 : 12;
      ctx.font = `700 ${fs}px "Plus Jakarta Sans", sans-serif`;
      const m = ctx.measureText(text);
      const w = m.width + 18;
      const h = fs + 10;
      ctx.fillStyle = bg || 'rgba(15, 33, 49, 0.85)';
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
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

    // Hoogteprofiel van het landschap (genormaliseerd x: 0..1 -> y in canvas-fractie)
    function terrainY(nx) {
      const peakFrac = 0.20 + ((state.mountainHeight - 800) / 2800) * 0.34; // 0.20..0.54 hoogte
      const base = 0.78;
      if (nx < 0.28) return base + 0.02; // Zee
      if (nx < 0.33) {
        const k = (nx - 0.28) / 0.05;
        return base + 0.02 - k * 0.04;
      }
      // Berg (Gauss-achtige helling met top bij 0.56)
      const peakX = 0.56;
      const sigma = nx < peakX ? 0.13 : 0.125;
      const dist = (nx - peakX) / sigma;
      const m = Math.exp(-0.5 * dist * dist) * peakFrac;
      return base - 0.02 - m;
    }

    // Temperatuur op zee = 22°C; afkoeling ~0.65°C per 100m bij vochtige stijging, opwarming ~0.95°C per 100m bij droge daling (föhn-effect)
    function getTemps() {
      const seaTemp = 22;
      const peakTemp = seaTemp - (state.mountainHeight / 100) * 0.65;
      const leeTemp = peakTemp + (state.mountainHeight / 100) * 0.9;
      return {
        sea: seaTemp,
        peak: peakTemp,
        lee: Math.min(34, leeTemp)
      };
    }

    function getCaption() {
      const temps = getTemps();
      const intensity = state.mountainHeight > 2200 ? 'zware stuwingsregen' : state.mountainHeight > 1400 ? 'matige stuwingsregen' : 'lichte regen';
      if (state.viewMode === 'kringloop') {
        return `<strong>Waterkringloop:</strong> Zeewater verdampt door de zon, condenseert tegen de berg (${state.mountainHeight} m), valt als neerslag en stroomt via rivieren en grondwater weer terug naar zee.`;
      }
      return `<strong>Stuwingsregen (berghoogte ${state.mountainHeight} m):</strong> Aanlandige lucht (${temps.sea.toFixed(0)} °C) stijgt aan de loefzijde en koelt af tot ${temps.peak.toFixed(1)} °C → ${intensity}. Aan de lijzijde daalt droge lucht en warmt op tot ${temps.lee.toFixed(1)} °C (regenschaduw).`;
    }

    return {
      renderModeControls: function (container) {
        container.innerHTML = `
          <div class="segmented" role="tablist" aria-label="Focus weergave">
            <button type="button" class="${state.viewMode === 'stuwingsregen' ? 'active' : ''}" data-view="stuwingsregen">Stuwingsregen &amp; Temperatuur</button>
            <button type="button" class="${state.viewMode === 'kringloop' ? 'active' : ''}" data-view="kringloop">Volledige waterkringloop</button>
          </div>
        `;
        container.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.viewMode = btn.dataset.view;
            container.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            if (onCaptionChange) onCaptionChange(getCaption());
          });
        });
      },

      renderSubControls: function (container) {
        container.innerHTML = `
          <label class="control-item">
            <span>Berghoogte:</span>
            <input type="range" id="oroHeight" min="800" max="3600" step="100" value="${state.mountainHeight}" />
            <strong id="oroHeightVal">${state.mountainHeight} m</strong>
          </label>
          <label class="control-item">
            <span>Aanlandige wind:</span>
            <input type="range" id="oroWind" min="0.5" max="2.0" step="0.1" value="${state.windSpeed}" />
            <span id="oroWindVal">${state.windSpeed.toFixed(1)}×</span>
          </label>
        `;
        const hEl = container.querySelector('#oroHeight');
        const hVal = container.querySelector('#oroHeightVal');
        hEl.addEventListener('input', () => {
          state.mountainHeight = parseInt(hEl.value, 10);
          hVal.textContent = `${state.mountainHeight} m`;
          if (onCaptionChange) onCaptionChange(getCaption());
        });

        const wEl = container.querySelector('#oroWind');
        const wVal = container.querySelector('#oroWindVal');
        wEl.addEventListener('input', () => {
          state.windSpeed = parseFloat(wEl.value);
          wVal.textContent = `${state.windSpeed.toFixed(1)}×`;
        });
      },

      update: function (dt) {
        state.t += dt * state.windSpeed;
      },

      draw: function (ctx, W, H, opts) {
        const temps = getTemps();
        const peakY = terrainY(0.56) * H;
        const heightRatio = (state.mountainHeight - 800) / 2800; // 0..1

        // Lucht: links vochtig blauw, rechts warm/droog
        const sky = ctx.createLinearGradient(0, 0, W, 0);
        sky.addColorStop(0, '#6bb6dd');
        sky.addColorStop(0.52, '#88c5e3');
        sky.addColorStop(0.66, '#d8e7e6');
        sky.addColorStop(1, '#f4dfb8');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, W, H);

        // Zon (linksboven om verdamping te tonen)
        ctx.save();
        const sunX = W * 0.12;
        const sunY = H * 0.16;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 64);
        sunGlow.addColorStop(0, '#fff4b8');
        sunGlow.addColorStop(0.45, '#ffd166');
        sunGlow.addColorStop(1, 'rgba(255, 209, 102, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Zee (links)
        const seaGrad = ctx.createLinearGradient(0, H * 0.78, 0, H);
        seaGrad.addColorStop(0, '#1d82bf');
        seaGrad.addColorStop(1, '#0d4269');
        ctx.fillStyle = seaGrad;
        ctx.fillRect(0, H * 0.79, W * 0.34, H * 0.21);

        // Golfjes op zee
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= W * 0.31; x += 12) {
          const wy = H * 0.79 + Math.sin(x * 0.08 + state.t * 3.5) * 2.5;
          if (x === 0) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
        ctx.stroke();

        // Opstijgende waterdamp boven zee (verdamping)
        state.vapors.forEach((v) => {
          const p = (v.p + state.t * 0.24) % 1;
          const vx = v.x * W + Math.sin(p * 8 + v.x * 20) * 6;
          const vy = H * 0.78 - p * H * 0.24;
          ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - p) * 0.7})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(vx, vy + 10);
          ctx.quadraticCurveTo(vx - 5, vy + 4, vx + 3, vy - 4);
          ctx.stroke();
        });

        // Regen & sneeuw aan loefzijde (achter berg/wolken)
        const rainCount = Math.floor(20 + heightRatio * 45);
        for (let i = 0; i < rainCount; i++) {
          const r = state.raindrops[i];
          const rx = W * (0.33 + r.x * 0.23);
          const groundY = terrainY(rx / W) * H;
          const cloudBaseY = Math.min(peakY + 48, H * 0.45);
          const span = Math.max(25, groundY - cloudBaseY);
          const ry = cloudBaseY + (((r.y + state.t * 0.65 * r.speed) % 1) * span);
          const isSnow = state.mountainHeight > 2600 && rx > W * 0.49;

          if (isSnow) {
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.beginPath();
            ctx.arc(rx, ry, 2.3, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.strokeStyle = 'rgba(28, 108, 178, 0.78)';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(rx, ry);
            ctx.lineTo(rx + 4, ry + 11);
            ctx.stroke();
          }
        }

        // Gebergte & ondergrond
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(W * 0.29, H);
        ctx.lineTo(W * 0.29, terrainY(0.29) * H);
        for (let i = 30; i <= 100; i++) {
          const nx = i / 100;
          ctx.lineTo(nx * W, terrainY(nx) * H);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        const rockGrad = ctx.createLinearGradient(0, peakY, 0, H);
        rockGrad.addColorStop(0, '#6a747d');
        rockGrad.addColorStop(0.55, '#7c6f60');
        rockGrad.addColorStop(1, '#4c433a');
        ctx.fillStyle = rockGrad;
        ctx.fill();

        // Groene begroeiing aan natte loefzijde
        ctx.strokeStyle = '#2d7d46';
        ctx.lineWidth = 9;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 31; i <= 54; i++) {
          const nx = i / 100;
          const y = terrainY(nx) * H + 3;
          if (i === 31) ctx.moveTo(nx * W, y);
          else ctx.lineTo(nx * W, y);
        }
        ctx.stroke();

        // Droge zand/steppe-kleur aan lijzijde (regenschaduw)
        ctx.strokeStyle = '#cfa45d';
        ctx.lineWidth = 9;
        ctx.beginPath();
        for (let i = 58; i <= 100; i++) {
          const nx = i / 100;
          const y = terrainY(nx) * H + 3;
          if (i === 58) ctx.moveTo(nx * W, y);
          else ctx.lineTo(nx * W, y);
        }
        ctx.stroke();

        // Sneeuwkap op hoge bergtoppen (> 2300 m)
        if (state.mountainHeight >= 2300) {
          ctx.fillStyle = 'rgba(250, 252, 255, 0.92)';
          ctx.beginPath();
          const leftNx = 0.51;
          const rightNx = 0.61;
          ctx.moveTo(leftNx * W, terrainY(leftNx) * H);
          for (let i = 51; i <= 61; i++) {
            ctx.lineTo((i / 100) * W, terrainY(i / 100) * H);
          }
          ctx.lineTo(W * 0.585, terrainY(rightNx) * H + 10);
          ctx.lineTo(W * 0.56, terrainY(0.56) * H + 26);
          ctx.lineTo(W * 0.535, terrainY(leftNx) * H + 12);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Grondwater & rivier terug naar zee (vooral benadrukt in waterkringloop-modus)
        if (state.viewMode === 'kringloop') {
          ctx.save();
          ctx.strokeStyle = '#38b6ff';
          ctx.lineWidth = 5;
          ctx.setLineDash([10, 8]);
          ctx.lineDashOffset = state.t * 45;
          ctx.beginPath();
          ctx.moveTo(W * 0.48, H * 0.85);
          ctx.quadraticCurveTo(W * 0.39, H * 0.90, W * 0.27, H * 0.88);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.restore();
        }

        // Condensatiewolken aan de loefzijde
        ctx.save();
        const cloudY = Math.min(peakY + 12, H * 0.42);
        const cloudCount = 5;
        for (let i = 0; i < cloudCount; i++) {
          const cx = W * (0.36 + i * 0.045) + Math.sin(state.t + i) * 4;
          const cy = cloudY + (4 - i) * 7 - heightRatio * 14;
          const r = 24 + i * 5 + heightRatio * 8;
          ctx.fillStyle = i > 1 ? 'rgba(130, 148, 166, 0.88)' : 'rgba(235, 244, 250, 0.92)';
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Bewegende luchtpakketjes (kleur verandert van warm/vochtig naar koud en dan warm/droog!)
        state.parcels.forEach((pc) => {
          const nx = (pc.p + state.t * 0.085) % 1;
          const ty = terrainY(nx) * H;
          const y = ty - 42 - (nx > 0.3 && nx < 0.62 ? 22 : 6) + pc.offset * 0.5;
          const x = nx * W;

          let color = '#2b9ce0'; // Vochtig
          if (nx > 0.40 && nx < 0.60) color = '#4d6de3'; // Koud & condenserend
          if (nx >= 0.60) color = '#e07a38'; // Droog & opwarmend (lijzijde)

          // Korte bewegingspijl
          const nx2 = Math.min(0.99, nx + 0.032);
          const y2 = terrainY(nx2) * H - 42 - (nx2 > 0.3 && nx2 < 0.62 ? 22 : 6) + pc.offset * 0.5;
          const x2 = nx2 * W;
          const ang = Math.atan2(y2 - y, x2 - x);

          ctx.save();
          ctx.strokeStyle = color;
          ctx.fillStyle = color;
          ctx.lineWidth = 3.2;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(x2, y2);
          ctx.lineTo(x2 - 8 * Math.cos(ang - 0.5), y2 - 8 * Math.sin(ang - 0.5));
          ctx.lineTo(x2 - 8 * Math.cos(ang + 0.5), y2 - 8 * Math.sin(ang + 0.5));
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        });

        // Labels & temperatuurbadges
        if (opts.showLabels) {
          drawTag(ctx, W * 0.14, H * 0.88, `Zee — Verdamping (${temps.sea.toFixed(0)} °C)`, opts.boardMode, 'rgba(13, 66, 105, 0.9)');
          drawTag(ctx, W * 0.42, H * 0.25, 'Condensatie & stuwingsregen', opts.boardMode, 'rgba(35, 86, 138, 0.92)');
          drawTag(ctx, W * 0.43, H * 0.72, 'Loefzijde (nat)', opts.boardMode, 'rgba(43, 110, 82, 0.92)');
          drawTag(
            ctx,
            W * 0.56,
            Math.max(26, peakY - 34),
            `Top ${state.mountainHeight} m (${temps.peak.toFixed(1)} °C)`,
            opts.boardMode,
            'rgba(28, 45, 62, 0.92)'
          );
          drawTag(
            ctx,
            W * 0.80,
            H * 0.71,
            `Lijzijde / Regenschaduw (${temps.lee.toFixed(1)} °C)`,
            opts.boardMode,
            'rgba(184, 100, 34, 0.92)'
          );

          if (state.viewMode === 'kringloop') {
            drawTag(ctx, W * 0.39, H * 0.94, 'Grondwater & rivier terug naar zee', opts.boardMode, 'rgba(20, 92, 136, 0.92)');
          }
        }
      },

      reset: function () {
        state.t = 0;
        state.mountainHeight = 2400;
        state.windSpeed = 1.0;
        if (onCaptionChange) onCaptionChange(getCaption());
      },

      getCaption: getCaption
    };
  }
};
