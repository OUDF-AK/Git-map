/* ==========================================================================
   js/quiz.js — Formatieve oefenvragen voor Loop van de rivier (3D)
   Klas 2 havo/vwo · H2 Van de bergen naar de zee · ak-oudf.nl
   6 zelfgeschreven meerkeuzevragen (3 opties, Kennis → Inzicht → Toepassing)
   met opbouwende feedback en directe 'Bekijk in 3D →'-koppeling.
   ========================================================================== */

(function () {
  'use strict';

  const QUESTIONS = [
    {
      level: 'kennis',
      levelLabel: 'Kennis · Bovenloop',
      topic: 'V-dal & diepte-erosie',
      question: 'Waarom schuurt de Rijn in de Zwitserse Alpen een smal, steil V-dal uit?',
      options: [
        'Door het grote verhang stroomt het water heel snel en overheerst diepte-erosie.',
        'Door het vlakke terrein zet het water vooral zware kleilagen langs de oevers af.',
        'Door de lage temperatuur bevriest de hele rivier en breekt het dal vanzelf open.'
      ],
      correct: 0,
      feedbackCorrect:
        'Klopt! In de bovenloop is het verhang groot (hoogteverschil per kilometer). Daardoor stroomt het water snel en schuren meegesleurde keien en grind de bodem diep uit (diepte-erosie).',
      feedbackWrong: [
        '',
        'Klei bezinkt juist pas in de vlakke benedenloop (Nederland), waar de stroomsnelheid laag is. In de steile Alpen heeft het water veel kracht en schuurt het de bodem uit.',
        'Een U-dal ontstaat door een bewegende gletsjer, maar een smal V-dal wordt uitgeschuurd door snelstromend rivierwater met veel diepte-erosie.'
      ],
      viewLabel: 'Bovenloop (V-dal)',
      sectionIdx: 1,
      progress: 0.14,
      channelized: null,
      month: null
    },
    {
      level: 'kennis',
      levelLabel: 'Kennis · Stroomgebied',
      topic: 'Stroomgebied & zijrivieren',
      question: 'Wat wordt bedoeld met het stroomgebied van de Rijn?',
      options: [
        'Alleen het stuk rivier tussen Lobith en de monding in de Noordzee.',
        'Het hele gebied waaruit regen- en smeltwater via hoofdrivier en zijrivieren naar de Rijn stroomt.',
        'De smalle strook uiterwaarden tussen de zomerdijk en de winterdijk.'
      ],
      correct: 1,
      feedbackCorrect:
        'Precies! Een stroomgebied omvat het hele bekken — van de Alpen tot de Noordzee — inclusief alle beken en zijrivieren (zoals Aare, Main en Moezel) die water aanvoeren.',
      feedbackWrong: [
        'Dat is alleen de benedenloop in Nederland. Het stroomgebied is veel groter en loopt van Zwitserland via Duitsland naar de Noordzee.',
        '',
        'De uiterwaarden horen bij het rivierdal in de benedenloop en lopen onder bij hoogwater, maar vormen slechts een heel klein deel van het totale stroomgebied.'
      ],
      viewLabel: 'Overzicht stroomgebied',
      sectionIdx: 0,
      progress: 0.02,
      channelized: null,
      month: null
    },
    {
      level: 'inzicht',
      levelLabel: 'Inzicht · Middenloop',
      topic: 'Meanders & oevers',
      question: 'Aan welke kant van een meander (rivierbocht) slijt de oever het snelst af, en waarom?',
      options: [
        'Aan de binnenbocht (glij-oever), omdat daar veel zand blijft liggen.',
        'Aan beide kanten even snel, omdat de rivier daar helemaal recht stroomt.',
        'Aan de buitenbocht (stootoever), omdat het water daar het snelst stroomt.'
      ],
      correct: 2,
      feedbackCorrect:
        'Helemaal goed! De snelste stroomdraad wordt naar de buitenbocht geduwd (stootoever), waardoor erosie daar overheerst. In de luwe binnenbocht (glij-oever) stroomt het water trager en bezinkt juist zand.',
      feedbackWrong: [
        'In de binnenbocht (glij-oever) stroomt het water juist langzaam, waardoor sedimentatie (zandafzetting) ontstaat in plaats van erosie.',
        'In een bocht is de stroomsnelheid niet gelijk: door de bochtwerking drukt het snelste water tegen de buitenbocht aan.',
        ''
      ],
      viewLabel: 'Middenloop (meanders)',
      sectionIdx: 2,
      progress: 0.50,
      channelized: null,
      month: null
    },
    {
      level: 'inzicht',
      levelLabel: 'Inzicht · Lengteprofiel',
      topic: 'Korrelsortering & sedimentatie',
      question:
        'Waarom liggen er in de Alpen grote keien en grof grind op de rivierbodem, en in Nederland vooral fijn zand en klei?',
      options: [
        'Richting zee daalt het verhang en de stroomsnelheid, waardoor zwaar materiaal eerst bezinkt en fijn slib het verst meegaat.',
        'In Nederland bestaat het gebergte onder de rivier vooral uit heel zachte klei die vanzelf naar boven drijft.',
        'De rivier vervoert in de benedenloop sneller water, waardoor grote keien daar fijngemalen worden tot klei.'
      ],
      correct: 0,
      feedbackCorrect:
        'Uitstekend verband gelegd! Groot verhang → hoge stroomsnelheid → zwaar transport. Zodra de rivier richting zee vlakker en trager wordt, bezinken keien en grind eerst, daarna zand en pas helemaal in de delta klei en slib.',
      feedbackWrong: [
        '',
        'Die kleilagen in Nederland zijn juist door de rivier zelf afgezet (sedimentatie) nadat de stroomsnelheid sterk was afgenomen.',
        'In de vlakke benedenloop stroomt de rivier juist trager dan in de bergen. Keien komen daar helemaal niet aan omdat ze al eerder zijn blijven liggen.'
      ],
      viewLabel: 'Lengteprofiel & lagen',
      sectionIdx: 4,
      progress: 0.48,
      channelized: null,
      month: null
    },
    {
      level: 'toepassing',
      levelLabel: 'Toepassing · 3D-model',
      topic: 'Natuurlijke delta vs. Gekanaliseerd',
      question:
        'Schakel bij de benedenloop over op ‘Gekanaliseerd’. Welk gevolg heeft het rechttrekken en strak bedijken van de rivier bij veel neerslag?',
      options: [
        'Het water krijgt meer ruimte om in de uiterwaarden weg te zakken, waardoor het peil nauwelijks stijgt.',
        'De rivier wordt korter met een groter verhang en hogere stroomsnelheid, wat leidt tot een snellere piekafvoer.',
        'De rivier zet veel meer vruchtbare klei af in de polders, waardoor de bodemdaling stopt.'
      ],
      correct: 1,
      feedbackCorrect:
        'Goed toegepast! Door meanders weg te halen en dijken dicht op de geul te zetten, verdwijnt bergingsruimte en stroomt water sneller door. Het gevolg is een hogere piekafvoer tegen de dijken en grotere kans op hoogwaterproblemen.',
      feedbackWrong: [
        'Bij kanalisatie verdwijnen juist de brede uiterwaarden waar water tijdelijk kan worden opgevangen. Dat geeft meer hoogwaterdruk, niet minder.',
        '',
        'Omdat het water strak tussen dijken naar zee wordt gejaagd, spoelt vruchtbaar slib direct de Noordzee in. Door bemaling klinkt het land juist verder in (bodemdaling).'
      ],
      viewLabel: 'Gekanaliseerde benedenloop',
      sectionIdx: 3,
      progress: 0.86,
      channelized: true,
      month: null
    },
    {
      level: 'toepassing',
      levelLabel: 'Toepassing · Seizoensregime',
      topic: 'Gemengde rivier (januari vs. juni)',
      question:
        'Vergelijk in het 3D-model het regime in januari en juni. Waarom valt de Rijn zelden helemaal droog en is hij geschikt voor scheepvaart?',
      options: [
        'Er valt in elk seizoen evenveel sneeuw in Nederland, waardoor het waterpeil het hele jaar gelijk blijft.',
        'De Noordzee pompt elke maand extra zout water terug richting Zwitserland.',
        'De Rijn is een gemengde rivier: in de zomer voedt smeltwater uit de Alpen de stroom, in de winter regenwater uit het laagland.'
      ],
      correct: 2,
      feedbackCorrect:
        'Knap gezien! Die combinatie van gletsjer-/sneeuwsmelt (piek in voorjaar/zomer) en regenwater uit het heuvelland (piek in herfst/winter) zorgt voor een relatief gelijkmatige afvoer gedurende het jaar.',
      feedbackWrong: [
        'In Nederland valt in de zomer nauwelijks sneeuw en is de verdamping juist hoog. De zomerafvoer komt vooral uit smeltwater in de Alpen.',
        'Zeewater dringt alleen in het uiterste kustgebied iets binnen bij vloed en storm; dat verklaart niet de hoge waterstand stroomopwaarts in Duitsland en Zwitserland.',
        ''
      ],
      viewLabel: 'Regime (juni)',
      sectionIdx: 5,
      progress: 0.36,
      channelized: null,
      month: 5
    }
  ];

  const LETTERS = ['A', 'B', 'C'];

  const dom = {
    openBtn: document.getElementById('btn-open-quiz'),
    modal: document.getElementById('quiz-modal'),
    closeBtn: document.getElementById('quiz-close'),
    badge: document.getElementById('quiz-progress-badge'),
    bar: document.getElementById('quiz-progress-bar'),
    body: document.getElementById('quiz-body'),
    footer: document.getElementById('quiz-footer')
  };

  if (!dom.openBtn || !dom.modal || !dom.body || !dom.footer) return;

  const state = {
    idx: 0,
    answers: new Array(QUESTIONS.length).fill(null), // geselecteerde optie-index per vraag
    finished: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openModal() {
    dom.modal.classList.remove('hidden');
    render();
  }

  function closeModal() {
    dom.modal.classList.add('hidden');
  }

  function isOpen() {
    return !dom.modal.classList.contains('hidden');
  }

  function jumpTo3D(q) {
    closeModal();

    if (q.channelized === true) {
      const btnCh = document.getElementById('btn-mode-channelized');
      if (btnCh) btnCh.click();
    } else if (q.channelized === false) {
      const btnNat = document.getElementById('btn-mode-natural');
      if (btnNat) btnNat.click();
    }

    const secBtn = document.querySelector('#section-nav .sec-pill[data-section-idx="' + q.sectionIdx + '"]');
    if (secBtn) secBtn.click();

    if (typeof q.month === 'number') {
      const seasonSlider = document.getElementById('season-slider');
      if (seasonSlider) {
        seasonSlider.value = String(q.month);
        seasonSlider.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }

    if (typeof q.progress === 'number') {
      const riverSlider = document.getElementById('river-slider');
      if (riverSlider) {
        riverSlider.value = q.progress.toFixed(3);
        riverSlider.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }
  }

  function renderSummary() {
    const score = state.answers.reduce(function (acc, val, i) {
      return acc + (val === QUESTIONS[i].correct ? 1 : 0);
    }, 0);

    dom.badge.textContent = 'Oefenen · Resultaat';
    dom.bar.style.width = '100%';

    let msg = '';
    if (score === QUESTIONS.length) {
      msg = 'Fantastisch! Je hebt de hele loop van de rivier — van V-dal tot gemengde rivier en kanalisatie — helemaal doorzien.';
    } else if (score >= 4) {
      msg = 'Goed gedaan! Je snapt de belangrijkste verbanden al goed. Bekijk de gemiste onderdelen hieronder nog even in 3D om de puntjes op de i te zetten.';
    } else {
      msg = 'Mooie eerste ronde! Gebruik de ‘Bekijk in 3D’-knoppen en de uitleg bij elk onderdeel om te zien hoe verhang, stroomsnelheid en sediment samenhangen.';
    }

    const listHtml = QUESTIONS.map(function (q, i) {
      const ok = state.answers[i] === q.correct;
      return (
        '<div class="quiz-summary-item ' + (ok ? 'ok' : 'nok') + '">' +
          '<span><strong>' + (i + 1) + '.</strong> ' + escapeHtml(q.topic) + '</span>' +
          '<button type="button" class="quiz-jump-btn" data-jump-idx="' + i + '">' +
            (ok ? 'Goed · ' : 'Bekijk · ') + escapeHtml(q.viewLabel) + ' &rarr;' +
          '</button>' +
        '</div>'
      );
    }).join('');

    dom.body.innerHTML =
      '<div class="quiz-score-card">' +
        '<div class="quiz-score-big">' + score + ' / ' + QUESTIONS.length + '</div>' +
        '<p class="quiz-score-msg">' + escapeHtml(msg) + '</p>' +
        '<div class="quiz-summary-list">' + listHtml + '</div>' +
      '</div>';

    dom.body.querySelectorAll('[data-jump-idx]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const i = Number(btn.getAttribute('data-jump-idx'));
        jumpTo3D(QUESTIONS[i]);
      });
    });

    dom.footer.innerHTML =
      '<button type="button" id="quiz-retry-btn" class="nav-step-btn">Opnieuw oefenen</button>' +
      '<div class="quiz-footer-right">' +
        '<button type="button" id="quiz-done-btn" class="nav-step-btn nav-step-primary">Terug naar 3D-model</button>' +
      '</div>';

    document.getElementById('quiz-retry-btn').addEventListener('click', function () {
      state.idx = 0;
      state.answers.fill(null);
      state.finished = false;
      render();
    });
    document.getElementById('quiz-done-btn').addEventListener('click', closeModal);
  }

  function render() {
    if (state.finished) {
      renderSummary();
      return;
    }

    const q = QUESTIONS[state.idx];
    const chosen = state.answers[state.idx];
    const answered = chosen !== null;
    const isCorrect = answered && chosen === q.correct;

    dom.badge.textContent = 'Oefenen · Vraag ' + (state.idx + 1) + ' van ' + QUESTIONS.length;
    dom.bar.style.width = ((state.idx + 1) / QUESTIONS.length * 100).toFixed(1) + '%';

    const optionsHtml = q.options.map(function (opt, i) {
      let cls = 'quiz-option-btn';
      if (answered) {
        if (i === q.correct) cls += ' is-correct';
        else if (i === chosen) cls += ' is-wrong';
      }
      return (
        '<button type="button" class="' + cls + '" data-opt-idx="' + i + '"' + (answered ? ' disabled' : '') + '>' +
          '<span class="quiz-option-letter">' + LETTERS[i] + '</span>' +
          '<span>' + escapeHtml(opt) + '</span>' +
        '</button>'
      );
    }).join('');

    let feedbackHtml = '';
    if (answered) {
      const text = isCorrect ? q.feedbackCorrect : q.feedbackWrong[chosen];
      feedbackHtml =
        '<div class="quiz-feedback ' + (isCorrect ? 'is-correct' : 'is-wrong') + '" role="status">' +
          '<strong>' + (isCorrect ? 'Goed geredeneerd!' : 'Bijna — denk stap voor stap:') + '</strong>' +
          escapeHtml(text) +
        '</div>';
    }

    dom.body.innerHTML =
      '<div class="quiz-meta-row">' +
        '<span class="quiz-level-badge level-' + q.level + '">' + escapeHtml(q.levelLabel) + '</span>' +
        '<button type="button" class="quiz-jump-btn" id="quiz-view-3d-btn">Bekijk in 3D: ' + escapeHtml(q.viewLabel) + ' &rarr;</button>' +
      '</div>' +
      '<p class="quiz-question-text">' + escapeHtml(q.question) + '</p>' +
      '<div class="quiz-options">' + optionsHtml + '</div>' +
      feedbackHtml;

    dom.body.querySelectorAll('.quiz-option-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (state.answers[state.idx] !== null) return;
        state.answers[state.idx] = Number(btn.getAttribute('data-opt-idx'));
        render();
      });
    });

    const view3dBtn = document.getElementById('quiz-view-3d-btn');
    if (view3dBtn) {
      view3dBtn.addEventListener('click', function () {
        jumpTo3D(q);
      });
    }

    const isLast = state.idx === QUESTIONS.length - 1;
    dom.footer.innerHTML =
      '<button type="button" id="quiz-prev-btn" class="nav-step-btn"' + (state.idx === 0 ? ' disabled style="opacity:0.45;cursor:default;"' : '') + '>&larr; Vorige</button>' +
      '<div class="quiz-footer-right">' +
        '<button type="button" id="quiz-next-btn" class="nav-step-btn nav-step-primary"' + (!answered ? ' disabled style="opacity:0.55;cursor:default;"' : '') + '>' +
          (isLast ? 'Bekijk resultaat &rarr;' : 'Volgende &rarr;') +
        '</button>' +
      '</div>';

    const prevBtn = document.getElementById('quiz-prev-btn');
    if (prevBtn && state.idx > 0) {
      prevBtn.addEventListener('click', function () {
        state.idx--;
        render();
      });
    }

    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn && answered) {
      nextBtn.addEventListener('click', function () {
        if (isLast) {
          state.finished = true;
        } else {
          state.idx++;
        }
        render();
      });
    }
  }

  dom.openBtn.addEventListener('click', openModal);
  dom.closeBtn.addEventListener('click', closeModal);
  dom.modal.addEventListener('click', function (e) {
    if (e.target === dom.modal) closeModal();
  });

  // Voorkom dat 3D-sneltoetsen (bijv. Spatie, 1-6, H, Z, K) afgaan tijdens het oefenen
  window.addEventListener(
    'keydown',
    function (e) {
      if (!isOpen()) return;
      if (e.key === 'Escape') {
        closeModal();
        e.stopPropagation();
        return;
      }
      if (e.key !== 'Tab') {
        e.stopPropagation();
      }
    },
    true
  );
})();
