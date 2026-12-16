/**
 * Model 2: Demografisch Transitiemodel (Fasen 1 t/m 5)
 * Interactieve tijdlijn met geboortecijfer, sterftecijfer, totale bevolking en voorbeeldlanden
 */
window.GEO_MODELS = window.GEO_MODELS || {};

window.GEO_MODELS['demographic-transition'] = {
  create: function (onCaptionChange) {
    const state = {
      progress: 0.34, // 0..1 langs de 5 fasen
      speed: 0.055,
      sliderEl: null,
      lastPhase: 2
    };

    const PHASES = [
      {
        num: 1,
        name: 'Fase 1: Pre-industrieel',
        start: 0.0,
        end: 0.18,
        examples: 'Vroeger wereldwijd (nu vrijwel geen hele landen meer)',
        desc: 'Zowel het geboortecijfer als het sterftecijfer zijn hoog (~38‰) en schommelen. De bevolking groeit nauwelijks.'
      },
      {
        num: 2,
        name: 'Fase 2: Vroege transitie',
        start: 0.18,
        end: 0.42,
        examples: 'Bijv. Niger, Tsjaad, Oeganda',
        desc: 'Betere voeding, hygiëne en medische zorg laten het sterftecijfer snel dalen. Het geboortecijfer blijft hoog → explosieve bevolkingsgroei!'
      },
      {
        num: 3,
        name: 'Fase 3: Late transitie',
        start: 0.42,
        end: 0.68,
        examples: 'Bijv. India, Mexico, Marokko',
        desc: 'Door verstedelijking, beter onderwijs en anticonceptie daalt het geboortecijfer sterk. De bevolking groeit nog, maar steeds trager.'
      },
      {
        num: 4,
        name: 'Fase 4: Laag evenwicht',
        start: 0.68,
        end: 0.86,
        examples: 'Bijv. Nederland, Frankrijk, VS',
        desc: 'Zowel het geboortecijfer als het sterftecijfer zijn laag (~10‰). De totale bevolking is groot en blijft redelijk stabiel.'
      },
      {
        num: 5,
        name: 'Fase 5: Vergrijzing & krimp',
        start: 0.86,
        end: 1.0,
        examples: 'Bijv. Japan, Italië, Duitsland',
        desc: 'Door sterke vergrijzing ligt het sterftecijfer iets hoger dan het zeer lage geboortecijfer → sterfteoverschot en natuurlijke bevolkingskrimp.'
      }
    ];

    function clamp(v, a, b) {
      return Math.max(a, Math.min(b, v));
    }

    function smoothstep(edge0, edge1, x) {
      const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
      return t * t * (3 - 2 * t);
    }

    // Realistische curven in promille (0..45)
    function birthRate(p) {
      if (p < 0.18) {
        return 38 + Math.sin(p * 65) * 1.6;
      }
      const drop = smoothstep(0.36, 0.72, p) * 26.5;
      const lateDrop = smoothstep(0.78, 0.98, p) * 4.2;
      return 38.2 - drop - lateDrop;
    }

    function deathRate(p) {
      if (p < 0.16) {
        return 36.5 + Math.cos(p * 72) * 2.2;
      }
      const drop = smoothstep(0.16, 0.48, p) * 27.5;
      const agingRise = smoothstep(0.75, 1.0, p) * 3.8;
      return 36.8 - drop + agingRise;
    }

    // Totale bevolking (geschaalde index 0..100 voor mooie S-curve)
    function totalPopulation(p) {
      const rise = smoothstep(0.14, 0.84, p) * 76;
      const shrink = smoothstep(0.86, 1.0, p) * 7;
      return 12 + rise - shrink;
    }

    function getPhase(p) {
      for (let i = 0; i < PHASES.length; i++) {
        if (p <= PHASES[i].end || i === PHASES.length - 1) return PHASES[i];
      }
      return PHASES[0];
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

    function getCaption() {
      const ph = getPhase(state.progress);
      const b = birthRate(state.progress);
      const d = deathRate(state.progress);
      const diff = b - d;
      const sign = diff >= 0 ? '+' : '';
      return `<strong>${ph.name}:</strong> ${ph.desc} <em>(${ph.examples} — natuurlijke groei: ${sign}${diff.toFixed(1)}‰)</em>`;
    }

    return {
      renderModeControls: function (container) {
        container.innerHTML = `
          <div class="segmented" role="tablist" aria-label="Spring naar fase">
            ${PHASES.map(
              (ph) =>
                `<button type="button" data-phase="${ph.num}" class="${
                  getPhase(state.progress).num === ph.num ? 'active' : ''
                }">Fase ${ph.num}</button>`
            ).join('')}
          </div>
        `;
        container.querySelectorAll('button').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = parseInt(btn.dataset.phase, 10) - 1;
            const ph = PHASES[idx];
            state.progress = (ph.start + ph.end) / 2;
            if (state.sliderEl) state.sliderEl.value = state.progress.toFixed(3);
            container.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            if (onCaptionChange) onCaptionChange(getCaption());
          });
        });
        state.modeContainer = container;
      },

      renderSubControls: function (container) {
        container.innerHTML = `
          <label class="control-item" style="flex:1; min-width:240px;">
            <span>Tijdlijn (sleep door de fasen):</span>
            <input type="range" id="dtmSlider" min="0.01" max="0.99" step="0.005" value="${state.progress}" style="width:220px;" />
          </label>
          <div class="control-item" style="gap:16px;">
            <span style="color:#e76f51;">● Geboortecijfer</span>
            <span style="color:#38a3d1;">● Sterftecijfer</span>
            <span style="color:#2ec4b6;">● Totale bevolking</span>
          </div>
        `;
        state.sliderEl = container.querySelector('#dtmSlider');
        state.sliderEl.addEventListener('input', () => {
          state.progress = parseFloat(state.sliderEl.value);
          const curPhase = getPhase(state.progress).num;
          state.lastPhase = curPhase;
          if (state.modeContainer) {
            state.modeContainer.querySelectorAll('button').forEach((b) => {
              b.classList.toggle('active', parseInt(b.dataset.phase, 10) === curPhase);
            });
          }
          if (onCaptionChange) onCaptionChange(getCaption());
        });
      },

      update: function (dt) {
        state.progress += dt * state.speed;
        if (state.progress > 1) state.progress = 0.01;
        if (state.sliderEl) state.sliderEl.value = state.progress.toFixed(3);

        const curPhase = getPhase(state.progress).num;
        if (curPhase !== state.lastPhase) {
          state.lastPhase = curPhase;
          if (state.modeContainer) {
            state.modeContainer.querySelectorAll('button').forEach((b) => {
              b.classList.toggle('active', parseInt(b.dataset.phase, 10) === curPhase);
            });
          }
          if (onCaptionChange) onCaptionChange(getCaption());
        }
      },

      draw: function (ctx, W, H, opts) {
        // Donkere moderne grafiek-achtergrond (hoog contrast op digibord)
        ctx.fillStyle = '#0f2131';
        ctx.fillRect(0, 0, W, H);

        const padL = opts.boardMode ? 76 : 64;
        const padR = 28;
        const padT = 32;
        const padB = opts.boardMode ? 62 : 52;
        const plotW = W - padL - padR;
        const plotH = H - padT - padB;

        const xOf = (p) => padL + p * plotW;
        const yOfRate = (r) => padT + plotH - (r / 46) * plotH;
        const yOfPop = (pop) => padT + plotH - (pop / 100) * plotH;

        const activePhase = getPhase(state.progress);

        // Fase-banden achtergrond
        PHASES.forEach((ph, idx) => {
          const x1 = xOf(ph.start);
          const x2 = xOf(ph.end);
          ctx.fillStyle =
            ph.num === activePhase.num
              ? 'rgba(255, 255, 255, 0.08)'
              : idx % 2 === 0
              ? 'rgba(255, 255, 255, 0.025)'
              : 'rgba(255, 255, 255, 0.005)';
          ctx.fillRect(x1, padT, x2 - x1, plotH);

          // Verticale scheidingslijn
          if (idx > 0) {
            ctx.strokeStyle = 'rgba(255,255,255,0.14)';
            ctx.setLineDash([5, 6]);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(x1, padT);
            ctx.lineTo(x1, padT + plotH);
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Fase kopjes onderaan
          ctx.fillStyle = ph.num === activePhase.num ? '#f8c471' : 'rgba(255,255,255,0.62)';
          ctx.font = `700 ${opts.boardMode ? 15 : 13}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillText(`Fase ${ph.num}`, (x1 + x2) / 2, padT + plotH + 26);
        });

        // Horizontale rasterlijnen (promille)
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.font = `600 ${opts.boardMode ? 13 : 11.5}px "Plus Jakarta Sans", sans-serif`;
        for (let r = 0; r <= 40; r += 10) {
          const y = yOfRate(r);
          ctx.strokeStyle = 'rgba(255,255,255,0.08)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(padL + plotW, y);
          ctx.stroke();
          ctx.fillStyle = 'rgba(255,255,255,0.62)';
          ctx.fillText(`${r}‰`, padL - 10, y);
        }

        // As-label links
        ctx.save();
        ctx.translate(20, padT + plotH / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
        ctx.fillText('Aantal per 1.000 inwoners (‰)', 0, 0);
        ctx.restore();

        // Ingevuld gebied tussen geboorte- en sterftecijfer (tot huidige cursor)
        const steps = 160;
        const maxI = Math.max(1, Math.floor(state.progress * steps));
        for (let i = 0; i < maxI; i++) {
          const p1 = i / steps;
          const p2 = (i + 1) / steps;
          const b1 = birthRate(p1);
          const d1 = deathRate(p1);
          const b2 = birthRate(p2);
          const d2 = deathRate(p2);
          ctx.fillStyle = b1 >= d1 ? 'rgba(46, 196, 182, 0.22)' : 'rgba(239, 71, 111, 0.28)';
          ctx.beginPath();
          ctx.moveTo(xOf(p1), yOfRate(b1));
          ctx.lineTo(xOf(p2), yOfRate(b2));
          ctx.lineTo(xOf(p2), yOfRate(d2));
          ctx.lineTo(xOf(p1), yOfRate(d1));
          ctx.closePath();
          ctx.fill();
        }

        // Volledige achtergrond-lijnen (vaag) zodat leerlingen het hele verloop al zien
        function strokeCurve(fn, yFn, color, width, maxP) {
          ctx.save();
          ctx.strokeStyle = color;
          ctx.lineWidth = width;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          ctx.beginPath();
          const count = Math.max(2, Math.floor(steps * maxP));
          for (let i = 0; i <= count; i++) {
            const p = (i / steps);
            const x = xOf(p);
            const y = yFn(fn(p));
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.restore();
        }

        strokeCurve(birthRate, yOfRate, 'rgba(231, 111, 81, 0.26)', 2.5, 1);
        strokeCurve(deathRate, yOfRate, 'rgba(56, 163, 209, 0.26)', 2.5, 1);
        strokeCurve(totalPopulation, yOfPop, 'rgba(46, 196, 182, 0.22)', 2.5, 1);

        // Actieve lijnen tot aan cursor
        strokeCurve(totalPopulation, yOfPop, '#2ec4b6', 3.5, state.progress);
        strokeCurve(deathRate, yOfRate, '#38a3d1', 4, state.progress);
        strokeCurve(birthRate, yOfRate, '#e76f51', 4, state.progress);

        // Verticale cursorlijn
        const cx = xOf(state.progress);
        ctx.strokeStyle = 'rgba(248, 196, 113, 0.85)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, padT);
        ctx.lineTo(cx, padT + plotH);
        ctx.stroke();

        // Actieve punten op cursor
        const curB = birthRate(state.progress);
        const curD = deathRate(state.progress);
        const curPop = totalPopulation(state.progress);
        [
          { y: yOfRate(curB), c: '#e76f51' },
          { y: yOfRate(curD), c: '#38a3d1' },
          { y: yOfPop(curPop), c: '#2ec4b6' }
        ].forEach((pt) => {
          ctx.beginPath();
          ctx.arc(cx, pt.y, 6, 0, Math.PI * 2);
          ctx.fillStyle = pt.c;
          ctx.fill();
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        });

        // Labels op de grafiek (aan/uit via quiz-modus)
        if (opts.showLabels) {
          ctx.font = `700 ${opts.boardMode ? 14 : 12}px "Plus Jakarta Sans", sans-serif`;
          ctx.textAlign = 'center';

          ctx.fillStyle = '#8ef0e4';
          ctx.fillText('Geboorteoverschot', xOf(0.42), yOfRate(22));
          ctx.fillText('(snelle groei)', xOf(0.42), yOfRate(19));

          ctx.fillStyle = '#ff9cb4';
          ctx.fillText('Krimp', xOf(0.93), yOfRate(17));

          // Lijnlabels
          ctx.textAlign = 'left';
          ctx.fillStyle = '#f4977f';
          ctx.fillText('Geboortecijfer', xOf(0.03), yOfRate(42.5));
          ctx.fillStyle = '#7bd3f7';
          ctx.fillText('Sterftecijfer', xOf(0.24), yOfRate(14.5));
          ctx.fillStyle = '#6fe6da';
          ctx.fillText('Totale bevolking', xOf(0.68), yOfPop(89));
        }

        // Live meetpaneel rechtsboven (of linksboven wanneer cursor rechts staat)
        const cardW = opts.boardMode ? 265 : 230;
        const cardH = opts.boardMode ? 124 : 108;
        const cardX = state.progress > 0.62 ? padL + 16 : padL + plotW - cardW - 16;
        const cardY = padT + 14;
        ctx.save();
        ctx.fillStyle = 'rgba(13, 28, 42, 0.90)';
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1.2;
        roundRect(ctx, cardX, cardY, cardW, cardH, 12);
        ctx.fill();
        ctx.stroke();

        const diff = curB - curD;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#f8c471';
        ctx.font = `700 ${opts.boardMode ? 15 : 13}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(activePhase.name, cardX + 14, cardY + 12);

        ctx.font = `600 ${opts.boardMode ? 13.5 : 12}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = '#f4977f';
        ctx.fillText(`Geboortecijfer: ${curB.toFixed(1)}‰`, cardX + 14, cardY + 38);
        ctx.fillStyle = '#7bd3f7';
        ctx.fillText(`Sterftecijfer: ${curD.toFixed(1)}‰`, cardX + 14, cardY + 58);
        ctx.fillStyle = diff >= 0 ? '#6fe6da' : '#ff8ca8';
        ctx.fillText(
          `Natuurlijke groei: ${diff >= 0 ? '+' : ''}${diff.toFixed(1)}‰`,
          cardX + 14,
          cardY + 78
        );
        ctx.restore();
      },

      reset: function () {
        state.progress = 0.02;
        if (state.sliderEl) state.sliderEl.value = '0.02';
        if (onCaptionChange) onCaptionChange(getCaption());
      },

      getCaption: getCaption
    };
  }
};
