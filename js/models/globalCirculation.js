/**
 * Model 4: Mondiale Luchtcirculatie (Hadleycel, Passaten & Corioliseffect)
 * Interactief: seizoensverschuiving ITCZ + Corioliseffect aan/uit
 */
window.GEO_MODELS = window.GEO_MODELS || {};

window.GEO_MODELS['global-circulation'] = {
  create: function (onCaptionChange) {
    const state = {
      t: 0,
      season: 'equinox', // 'equinox' | 'june' | 'december'
      coriolis: true
    };

    function getItczOffsetDeg() {
      if (state.season === 'june') return 11; // Noordwaarts (zomer NH)
      if (state.season === 'december') return -11; // Zuidwaarts (zomer ZH)
      return 0;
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

    function drawBadge(ctx, x, y, text, bg, boardMode) {
      ctx.save();
      const fs = boardMode ? 14 : 11.5;
      ctx.font = `700 ${fs}px "Plus Jakarta Sans", sans-serif`;
      const w = ctx.measureText(text).width + 16;
      const h = fs + 9;
      ctx.fillStyle = bg;
      roundRect(ctx, x - w / 2, y - h / 2, w, h, 8);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y + 0.5);
      ctx.restore();
    }

    function drawWindArrow(ctx, x1, y1, x2, y2, curveX, color) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      const mx = (x1 + x2) / 2 + curveX;
      const my = (y1 + y2) / 2;

      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(mx, my, x2, y2);
      ctx.stroke();

      const ang = Math.atan2(y2 - my, x2 - mx);
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 8 * Math.cos(ang - 0.5), y2 - 8 * Math.sin(ang - 0.5));
      ctx.lineTo(x2 - 8 * Math.cos(ang + 0.5), y2 - 8 * Math.sin(ang + 0.5));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function getCaption() {
      const seasonTxt =
        state.season === 'june'
          ? 'In <strong>juni</strong> staat de zon hoog boven het noordelijk halfrond: de ITCZ en windgordels schuiven naar het noorden.'
          : state.season === 'december'
          ? 'In <strong>december</strong> staat de zon hoog boven het zuidelijk halfrond: de ITCZ en windgordels schuiven naar het zuiden.'
          : 'In <strong>maart &amp; september</strong> staat de zon loodrecht boven de evenaar (0°): de ITCZ ligt precies op de evenaar.';
      const corTxt = state.coriolis
        ? 'Met het <strong>corioliseffect</strong> buigen winden af naar rechts (NH) en links (ZH), waardoor NO-/ZO-passaten en westenwinden ontstaan.'
        : 'Zonder draaiing van de aarde (corioliseffect UIT) zou wind kaarsrecht van Hoog (30°) naar Laag (0° en 60°) waaien.';
      return `${seasonTxt} ${corTxt}`;
    }

    return {
      renderModeControls: function (container) {
        container.innerHTML = `
          <div class="segmented" role="tablist" aria-label="Seizoen">
            <button type="button" class="${state.season === 'equinox' ? 'active' : ''}" data-season="equinox">Lente / Herfst</button>
            <button type="button" class="${state.season === 'june' ? 'active' : ''}" data-season="june">Juni (Zomer NH)</button>
            <button type="button" class="${state.season === 'december' ? 'active' : ''}" data-season="december">December (Zomer ZH)</button>
          </div>
        `;
        container.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            state.season = btn.dataset.season;
            container.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            if (onCaptionChange) onCaptionChange(getCaption());
          });
        });
      },

      renderSubControls: function (container) {
        container.innerHTML = `
          <label class="toggle-label">
            <input type="checkbox" id="gcCoriolis" ${state.coriolis ? 'checked' : ''} />
            <span>Corioliseffect (draaiing van de aarde) actief</span>
          </label>
          <div class="control-item" style="gap:14px;">
            <span style="color:#ff7b54;">● Opstijgende warme lucht (L)</span>
            <span style="color:#5cc8ff;">● Dalende droge lucht (H)</span>
          </div>
        `;
        const cb = container.querySelector('#gcCoriolis');
        cb.addEventListener('change', () => {
          state.coriolis = cb.checked;
          if (onCaptionChange) onCaptionChange(getCaption());
        });
      },

      update: function (dt) {
        state.t += dt;
      },

      draw: function (ctx, W, H, opts) {
        // Ruimte-achtergrond
        const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 40, W * 0.5, H * 0.5, W * 0.65);
        bg.addColorStop(0, '#17344f');
        bg.addColorStop(1, '#0b1826');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const cx = W * 0.5;
        const cy = H * 0.51;
        const R = Math.min(W * 0.28, H * 0.41);
        const itczDeg = getItczOffsetDeg();

        // Helper: breedtegraad (-90..90) naar y op bol
        const latToY = (deg) => cy - Math.sin((deg * Math.PI) / 180) * R;
        const halfWidthAt = (deg) => Math.cos((deg * Math.PI) / 180) * R;

        // Aarde-bol met klimaatzones
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.clip();

        // Oceaanbasis
        const globeGrad = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.1, cx, cy, R);
        globeGrad.addColorStop(0, '#2a7db5');
        globeGrad.addColorStop(1, '#123e61');
        ctx.fillStyle = globeGrad;
        ctx.fillRect(cx - R, cy - R, R * 2, R * 2);

        // Klimaatzones op de bol (gestileerde gordels voor helder begrip)
        const bands = [
          { from: -90, to: -66, color: 'rgba(230, 244, 255, 0.72)' }, // Zuidpool
          { from: 66, to: 90, color: 'rgba(230, 244, 255, 0.72)' }, // Noordpool
          { from: 18 + itczDeg * 0.4, to: 36 + itczDeg * 0.4, color: 'rgba(222, 181, 108, 0.42)' }, // Woestijngordel NH
          { from: -36 + itczDeg * 0.4, to: -18 + itczDeg * 0.4, color: 'rgba(222, 181, 108, 0.42)' }, // Woestijngordel ZH
          { from: -10 + itczDeg, to: 10 + itczDeg, color: 'rgba(46, 158, 98, 0.48)' } // Tropisch regenwoud / ITCZ
        ];

        bands.forEach((b) => {
          const yTop = latToY(Math.min(90, b.to));
          const yBot = latToY(Math.max(-90, b.from));
          ctx.fillStyle = b.color;
          ctx.fillRect(cx - R, yTop, R * 2, yBot - yTop);
        });

        // Breedtegraden lijnen (0°, 30°, 60°)
        [-60, -30, 0, 30, 60].forEach((deg) => {
          const y = latToY(deg);
          ctx.strokeStyle = deg === 0 ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.22)';
          ctx.lineWidth = deg === 0 ? 1.8 : 1;
          ctx.setLineDash(deg === 0 ? [] : [5, 5]);
          ctx.beginPath();
          ctx.moveTo(cx - R, y);
          ctx.lineTo(cx + R, y);
          ctx.stroke();
          ctx.setLineDash([]);
        });

        // ITCZ bewegende band (lagedruk-gordel met wolken)
        const yItcz = latToY(itczDeg);
        ctx.strokeStyle = '#ff7b54';
        ctx.lineWidth = 3;
        ctx.setLineDash([8, 6]);
        ctx.lineDashOffset = -state.t * 18;
        ctx.beginPath();
        ctx.moveTo(cx - R, yItcz);
        ctx.lineTo(cx + R, yItcz);
        ctx.stroke();
        ctx.setLineDash([]);

        // Windpijlen op de aarde (Passaten & Westenwinden)
        const drift = (state.t * 0.35) % 1;
        function drawWindBelt(fromLat, toLat, deflectDir, color) {
          const cols = [-0.62, -0.22, 0.22, 0.62];
          cols.forEach((col, i) => {
            const latA = fromLat + (toLat - fromLat) * (0.12 + ((drift + i * 0.25) % 0.45));
            const latB = latA + (toLat - fromLat) * 0.36;
            const y1 = latToY(latA);
            const y2 = latToY(latB);
            const xBase = cx + col * halfWidthAt((latA + latB) / 2);
            const dx = state.coriolis ? deflectDir * 24 : 0;
            drawWindArrow(ctx, xBase - dx * 0.5, y1, xBase + dx * 0.5, y2, dx * 0.22, color);
          });
        }

        // NO-passaat (30° -> ITCZ, op NH naar rechts = naar west/links op scherm)
        drawWindBelt(30 + itczDeg * 0.4, itczDeg + 3, -1, '#ffd166');
        // ZO-passaat (-30° -> ITCZ, op ZH naar links = ook naar west/links op scherm!)
        drawWindBelt(-30 + itczDeg * 0.4, itczDeg - 3, -1, '#ffd166');
        // Westenwinden NH (30° -> 60°, naar rechts = oostwaarts/rechts op scherm)
        drawWindBelt(32 + itczDeg * 0.3, 58, 1, '#7ce0ff');
        // Westenwinden ZH (-32° -> -58°, naar links = oostwaarts/rechts op scherm)
        drawWindBelt(-32 + itczDeg * 0.3, -58, 1, '#7ce0ff');

        ctx.restore();

        // Rand van de aarde
        ctx.strokeStyle = 'rgba(130, 200, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();

        // ===================================================================
        // Circulatiecellen naast de aarde (Hadleycel, Ferrelcel, Polaire cel)
        // ===================================================================
        function drawCell(lat1, lat2, side, riseAtFirst, label) {
          const a1 = (-lat1 * Math.PI) / 180;
          const a2 = (-lat2 * Math.PI) / 180;
          const midA = (a1 + a2) / 2;
          const rOut = R + Math.min(54, W * 0.062);

          const x1 = cx + side * Math.cos(a1) * (R + 6);
          const y1 = cy + Math.sin(a1) * (R + 6);
          const x2 = cx + side * Math.cos(a2) * (R + 6);
          const y2 = cy + Math.sin(a2) * (R + 6);

          const ox1 = cx + side * Math.cos(a1) * rOut;
          const oy1 = cy + Math.sin(a1) * rOut;
          const ox2 = cx + side * Math.cos(a2) * rOut;
          const oy2 = cy + Math.sin(a2) * rOut;

          ctx.save();
          ctx.strokeStyle = 'rgba(255,255,255,0.42)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 6]);
          const dir = riseAtFirst ? -1 : 1;
          ctx.lineDashOffset = dir * side * state.t * 26;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(ox1, oy1);
          ctx.quadraticCurveTo(
            cx + side * Math.cos(midA) * (rOut + 14),
            cy + Math.sin(midA) * (rOut + 14),
            ox2,
            oy2
          );
          ctx.lineTo(x2, y2);
          ctx.closePath();
          ctx.stroke();
          ctx.setLineDash([]);

          // Kleuraccent voor stijgen (rood) en dalen (blauw)
          ctx.fillStyle = riseAtFirst ? '#ff7b54' : '#5cc8ff';
          ctx.beginPath();
          ctx.arc((x1 + ox1) / 2, (y1 + oy1) / 2, 4.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = riseAtFirst ? '#5cc8ff' : '#ff7b54';
          ctx.beginPath();
          ctx.arc((x2 + ox2) / 2, (y2 + oy2) / 2, 4.5, 0, Math.PI * 2);
          ctx.fill();

          if (opts.showLabels && label && side === 1) {
            const lx = cx + Math.cos(midA) * (rOut + 22) + 10;
            const ly = cy + Math.sin(midA) * (rOut + 18);
            ctx.fillStyle = 'rgba(255,255,255,0.92)';
            ctx.font = `700 ${opts.boardMode ? 13.5 : 11.5}px "Plus Jakarta Sans", sans-serif`;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'middle';
            ctx.fillText(label, lx, ly);
          }
          ctx.restore();
        }

        // Rechter- en linkerzijde van de bol: Hadley, Ferrel, Polair
        [1, -1].forEach((side) => {
          drawCell(itczDeg, 30 + itczDeg * 0.4, side, true, 'Hadleycel');
          drawCell(30 + itczDeg * 0.4, 60, side, false, 'Ferrelcel');
          drawCell(60, 86, side, true, 'Polaire cel');

          drawCell(itczDeg, -30 + itczDeg * 0.4, side, true, 'Hadleycel');
          drawCell(-30 + itczDeg * 0.4, -60, side, false, 'Ferrelcel');
          drawCell(-60, -86, side, true, '');
        });

        // Drukgebieden (L en H) en labels
        if (opts.showLabels) {
          const leftLabelX = cx - R - 78;
          drawBadge(ctx, cx, yItcz, 'L — ITCZ (Evenaar / Regenwoud)', 'rgba(207, 86, 54, 0.92)', opts.boardMode);
          drawBadge(ctx, cx, latToY(30 + itczDeg * 0.4), 'H — 30° NB (Woestijnen)', 'rgba(27, 94, 138, 0.92)', opts.boardMode);
          drawBadge(ctx, cx, latToY(-30 + itczDeg * 0.4), 'H — 30° ZB (Hogedruk)', 'rgba(27, 94, 138, 0.92)', opts.boardMode);
          drawBadge(ctx, cx, latToY(60), 'L — 60° NB (Westenwinden)', 'rgba(207, 86, 54, 0.88)', opts.boardMode);

          // Windnamen aan de linkerkant
          ctx.fillStyle = '#ffd166';
          ctx.font = `700 ${opts.boardMode ? 13.5 : 11.5}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'right';
          ctx.fillText('NO-passaat', Math.max(115, leftLabelX), latToY(16 + itczDeg * 0.6));
          ctx.fillText('ZO-passaat', Math.max(115, leftLabelX), latToY(-16 + itczDeg * 0.6));
          ctx.fillStyle = '#7ce0ff';
          ctx.fillText('Westenwinden (NL)', Math.max(125, leftLabelX), latToY(47));
        }

        // Zonlicht-indicator aan zijkant (toont seizoensverschuiving)
        const sunY = latToY(itczDeg);
        ctx.save();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(34, sunY, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 224, 102, 0.55)';
        ctx.lineWidth = 2;
        ctx.setLineDash([4, 5]);
        ctx.beginPath();
        ctx.moveTo(54, sunY);
        ctx.lineTo(cx - R - 10, sunY);
        ctx.stroke();
        ctx.setLineDash([]);
        if (opts.showLabels) {
          ctx.fillStyle = '#ffe066';
          ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillText('Zon loodrecht', 14, sunY + 30);
        }
        ctx.restore();
      },

      reset: function () {
        state.t = 0;
        state.season = 'equinox';
        state.coriolis = true;
        if (onCaptionChange) onCaptionChange(getCaption());
      },

      getCaption: getCaption
    };
  }
};
