/* ==========================================================================
   AK-OUDF.NL — Oefenen-module: Zoek & Klik, Oorzaak → Gevolg & Quiz
   ========================================================================== */

(function () {
  'use strict';

  var state = {
    activeSubtab: 'find',
    findIndex: 0,
    findDone: {},        // { taskId: true }
    findFeedback: null,  // { ok: bool, text: string }
    orderItems: [],      // shuffled copy of PRACTICE_CAUSE_EFFECT
    orderChecked: false,
    orderAllCorrect: false,
    dragSrcIndex: null,
    quizIndex: 0,
    quizAnswers: {},     // { qId: chosenIndex }
    getPhase: function () { return 0; },
    onJumpPhase: function () {},
    onUpdateScores: function () {}
  };

  function el(tag, attrs, text) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'className') node.className = attrs[k];
        else if (k === 'hidden') node.hidden = !!attrs[k];
        else if (k === 'disabled') node.disabled = !!attrs[k];
        else node.setAttribute(k, String(attrs[k]));
      });
    }
    if (text != null) node.textContent = text;
    return node;
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    // Zorg dat het niet toevallig al in exacte volgorde staat
    var isSorted = copy.every(function (it, idx) { return it.order === idx + 1; });
    if (isSorted && copy.length >= 2) {
      var t = copy[0]; copy[0] = copy[1]; copy[1] = t;
    }
    return copy;
  }

  function updateScoresUI() {
    var fcTotal = window.AggloData.PRACTICE_FIND_CLICK.length;
    var fcCount = Object.keys(state.findDone).length;
    var qTotal = window.AggloData.PRACTICE_QUIZ.length;
    var qCorrect = 0;
    window.AggloData.PRACTICE_QUIZ.forEach(function (q) {
      if (state.quizAnswers[q.id] === q.correctIndex) qCorrect += 1;
    });

    var sf = document.getElementById('scoreFind');
    var sq = document.getElementById('scoreQuiz');
    if (sf) sf.textContent = fcCount + '/' + fcTotal;
    if (sq) sq.textContent = qCorrect + '/' + qTotal;
  }

  /* ======================================================================
     1. ZOEK & KLIK (5 opdrachten)
     ====================================================================== */
  function renderFindPane() {
    var host = document.getElementById('practiceFindPane');
    if (!host) return;
    while (host.firstChild) host.removeChild(host.firstChild);

    var tasks = window.AggloData.PRACTICE_FIND_CLICK;
    var task = tasks[state.findIndex];
    var doneCount = Object.keys(state.findDone).length;
    var curPhase = state.getPhase();
    var phaseOk = task.requiredPhases.indexOf(curPhase) !== -1;

    var card = el('div', { className: 'practice-card' });

    // Voortgang
    var pr = el('div', { className: 'progress-row' });
    pr.appendChild(el('span', { className: 'task-kicker' }, 'Opdracht ' + (state.findIndex + 1) + ' van ' + tasks.length));
    var track = el('div', { className: 'progress-track' });
    var fill = el('div', { className: 'progress-fill' });
    fill.style.width = Math.round((doneCount / tasks.length) * 100) + '%';
    track.appendChild(fill);
    pr.appendChild(track);
    card.appendChild(pr);

    card.appendChild(el('h3', { className: 'task-title' }, task.title));
    card.appendChild(el('p', { className: 'task-prompt' }, task.prompt));

    // Fase-controle
    var phaseNote = el('div', { className: 'phase-check-note ' + (phaseOk ? 'is-ok' : 'is-warn') });
    var reqText = task.requiredPhases.length === 1
      ? 'Fase ' + (task.requiredPhases[0] + 1)
      : 'Fase ' + (task.requiredPhases[0] + 1) + ' of ' + (task.requiredPhases[1] + 1);
    phaseNote.appendChild(
      el('span', null, phaseOk
        ? 'Juiste fase actief (Fase ' + (curPhase + 1) + '). Klik op de kaart!'
        : 'Je staat in Fase ' + (curPhase + 1) + '. Nodig: ' + reqText + '.')
    );
    if (!phaseOk) {
      var jumpBtn = el('button', { type: 'button', className: 'btn-amber-soft btn-sm' }, 'Zet op ' + (task.requiredPhases[0] + 1));
      jumpBtn.addEventListener('click', function () {
        state.onJumpPhase(task.requiredPhases[0]);
        renderFindPane();
      });
      phaseNote.appendChild(jumpBtn);
    }
    card.appendChild(phaseNote);

    if (state.findFeedback) {
      var fb = el('div', { className: 'feedback-box ' + (state.findFeedback.ok ? 'good' : 'bad') });
      fb.appendChild(el('strong', null, state.findFeedback.ok ? 'Goed! ' : 'Nog niet juist. '));
      fb.appendChild(document.createTextNode(state.findFeedback.text));
      card.appendChild(fb);
    }

    // Navigatie
    var nav = el('div', { className: 'btn-row' });
    var prevBtn = el('button', { type: 'button', className: 'btn-ghost btn-sm', disabled: state.findIndex === 0 }, '← Vorige');
    prevBtn.addEventListener('click', function () {
      if (state.findIndex > 0) {
        state.findIndex -= 1;
        state.findFeedback = null;
        if (window.AggloCanvas) window.AggloCanvas.clearFeedback();
        renderFindPane();
      }
    });

    var nextLabel = state.findIndex < tasks.length - 1 ? 'Volgende →' : 'Opnieuw starten';
    var nextBtn = el('button', { type: 'button', className: 'btn-primary btn-sm' }, nextLabel);
    nextBtn.addEventListener('click', function () {
      if (state.findIndex < tasks.length - 1) {
        state.findIndex += 1;
      } else {
        state.findIndex = 0;
        state.findDone = {};
        updateScoresUI();
      }
      state.findFeedback = null;
      if (window.AggloCanvas) window.AggloCanvas.clearFeedback();
      renderFindPane();
    });

    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    card.appendChild(nav);

    if (doneCount === tasks.length) {
      var sum = el('div', { className: 'score-summary' });
      sum.appendChild(el('h3', null, 'Alle 5 plekken gevonden!'));
      sum.appendChild(el('p', null, 'Je ziet nu scherp het verschil tussen CBD, suburbs, de vastgegroeide agglomeratie, edge cities en het stadsgewest.'));
      card.appendChild(sum);
    }

    host.appendChild(card);
  }

  function handleCanvasHotspot(zone, nx, ny) {
    if (state.activeSubtab !== 'find') return;
    var tasks = window.AggloData.PRACTICE_FIND_CLICK;
    var task = tasks[state.findIndex];
    var curPhase = state.getPhase();

    if (task.requiredPhases.indexOf(curPhase) === -1) {
      state.findFeedback = { ok: false, text: task.hintWrongPhase };
      if (window.AggloCanvas) window.AggloCanvas.showClickFeedback(nx, ny, false);
      renderFindPane();
      return;
    }

    var isCorrect = zone === task.targetZone;
    if (isCorrect) {
      state.findDone[task.id] = true;
      state.findFeedback = { ok: true, text: task.okText };
      updateScoresUI();
    } else {
      state.findFeedback = { ok: false, text: task.wrongText };
    }
    if (window.AggloCanvas) window.AggloCanvas.showClickFeedback(nx, ny, isCorrect);
    renderFindPane();
  }

  /* ======================================================================
     2. OORZAAK → GEVOLG (5 kaartjes ordenen)
     ====================================================================== */
  function moveOrderItem(fromIdx, toIdx) {
    if (toIdx < 0 || toIdx >= state.orderItems.length || fromIdx === toIdx) return;
    var item = state.orderItems.splice(fromIdx, 1)[0];
    state.orderItems.splice(toIdx, 0, item);
    state.orderChecked = false;
    state.orderAllCorrect = false;
    renderOrderPane();
  }

  function renderOrderPane() {
    var host = document.getElementById('practiceOrderPane');
    if (!host) return;
    while (host.firstChild) host.removeChild(host.firstChild);

    if (state.orderItems.length === 0) {
      state.orderItems = shuffle(window.AggloData.PRACTICE_CAUSE_EFFECT);
    }

    var card = el('div', { className: 'practice-card' });
    card.appendChild(el('span', { className: 'task-kicker' }, 'Procesketen ordenen'));
    card.appendChild(el('h3', { className: 'task-title' }, 'Van oorzaak naar gevolg'));
    card.appendChild(el('p', { className: 'task-prompt' }, 'Sleep de 5 kaartjes in de logische volgorde van het ontstaan van een agglomeratie, of gebruik de pijltjesknoppen.'));

    var list = el('ol', { className: 'order-list' });
    state.orderItems.forEach(function (item, idx) {
      var isRight = state.orderChecked && item.order === idx + 1;
      var cls = 'order-item';
      if (state.orderChecked) cls += isRight ? ' is-correct' : ' is-wrong';

      var li = el('li', {
        className: cls,
        draggable: 'true',
        'data-index': String(idx)
      });

      li.addEventListener('dragstart', function (ev) {
        state.dragSrcIndex = idx;
        li.classList.add('is-dragging');
        if (ev.dataTransfer) {
          ev.dataTransfer.effectAllowed = 'move';
          ev.dataTransfer.setData('text/plain', String(idx));
        }
      });
      li.addEventListener('dragend', function () {
        li.classList.remove('is-dragging');
        state.dragSrcIndex = null;
      });
      li.addEventListener('dragover', function (ev) {
        ev.preventDefault();
        li.classList.add('is-over');
      });
      li.addEventListener('dragleave', function () {
        li.classList.remove('is-over');
      });
      li.addEventListener('drop', function (ev) {
        ev.preventDefault();
        li.classList.remove('is-over');
        if (state.dragSrcIndex != null && state.dragSrcIndex !== idx) {
          moveOrderItem(state.dragSrcIndex, idx);
        }
      });

      li.appendChild(el('span', { className: 'order-pos' }, String(idx + 1)));

      var copy = el('div', { className: 'order-copy' });
      copy.appendChild(el('strong', null, item.title));
      copy.appendChild(document.createTextNode(item.text));
      li.appendChild(copy);

      var moves = el('div', { className: 'order-moves' });
      var upBtn = el('button', { type: 'button', className: 'move-btn', disabled: idx === 0, 'aria-label': 'Verplaats omhoog' }, '↑');
      upBtn.addEventListener('click', function () { moveOrderItem(idx, idx - 1); });
      var dnBtn = el('button', { type: 'button', className: 'move-btn', disabled: idx === state.orderItems.length - 1, 'aria-label': 'Verplaats omlaag' }, '↓');
      dnBtn.addEventListener('click', function () { moveOrderItem(idx, idx + 1); });
      moves.appendChild(upBtn);
      moves.appendChild(dnBtn);
      li.appendChild(moves);

      list.appendChild(li);
    });
    card.appendChild(list);

    if (state.orderChecked) {
      var correctCount = 0;
      state.orderItems.forEach(function (it, idx) {
        if (it.order === idx + 1) correctCount += 1;
      });
      var allOk = correctCount === state.orderItems.length;
      var fb = el('div', { className: 'feedback-box ' + (allOk ? 'good' : 'bad') });
      if (allOk) {
        fb.appendChild(el('strong', null, 'Volgorde helemaal goed! '));
        fb.appendChild(document.createTextNode('Let op dat stap 2 geen losse oorzaak is: autobezit, interstates en woonwensen werkten samen en veroorzaakten een keten van ruimtelijke gevolgen.'));
      } else {
        fb.appendChild(el('strong', null, correctCount + ' van de 5 staan op de juiste plek. '));
        fb.appendChild(document.createTextNode('Kijk nog eens naar de rode kaartjes: eerst de samenloop van oorzaken, dan de uitwaaiering (suburbanisatie), daarna pas het vastgroeien (agglomeratie) en tot slot de nieuwe knooppunten en pendelring.'));
      }
      card.appendChild(fb);
    }

    var btns = el('div', { className: 'btn-row' });
    var checkBtn = el('button', { type: 'button', className: 'btn-primary btn-sm' }, 'Controleer volgorde');
    checkBtn.addEventListener('click', function () {
      state.orderChecked = true;
      renderOrderPane();
    });
    var shuffleBtn = el('button', { type: 'button', className: 'btn-ghost btn-sm' }, 'Hussel opnieuw');
    shuffleBtn.addEventListener('click', function () {
      state.orderItems = shuffle(window.AggloData.PRACTICE_CAUSE_EFFECT);
      state.orderChecked = false;
      renderOrderPane();
    });
    btns.appendChild(checkBtn);
    btns.appendChild(shuffleBtn);
    card.appendChild(btns);

    host.appendChild(card);
  }

  /* ======================================================================
     3. QUIZ (6 vragen: 2 Kennis, 2 Inzicht, 2 Toepassing; 3 opties)
     ====================================================================== */
  function renderQuizPane() {
    var host = document.getElementById('practiceQuizPane');
    if (!host) return;
    while (host.firstChild) host.removeChild(host.firstChild);

    var qs = window.AggloData.PRACTICE_QUIZ;
    var q = qs[state.quizIndex];
    var chosen = state.quizAnswers[q.id];
    var hasAnswered = chosen !== undefined;
    var answeredCount = Object.keys(state.quizAnswers).length;
    var letters = ['A', 'B', 'C'];

    var card = el('div', { className: 'practice-card' });

    var pr = el('div', { className: 'progress-row' });
    pr.appendChild(el('span', { className: 'task-kicker' }, q.level + ' · Vraag ' + (state.quizIndex + 1) + '/' + qs.length));
    var track = el('div', { className: 'progress-track' });
    var fill = el('div', { className: 'progress-fill' });
    fill.style.width = Math.round((answeredCount / qs.length) * 100) + '%';
    track.appendChild(fill);
    pr.appendChild(track);
    card.appendChild(pr);

    card.appendChild(el('h3', { className: 'task-title' }, q.question));

    var optsWrap = el('div', { className: 'quiz-options' });
    q.options.forEach(function (optText, idx) {
      var cls = 'quiz-option';
      if (hasAnswered) {
        if (idx === q.correctIndex && chosen === idx) cls += ' selected-correct';
        else if (idx === chosen && chosen !== q.correctIndex) cls += ' selected-wrong';
        else if (idx === q.correctIndex) cls += ' reveal-correct';
      }
      var btn = el('button', { type: 'button', className: cls, disabled: hasAnswered });
      btn.appendChild(el('span', { className: 'opt-letter' }, letters[idx]));
      btn.appendChild(el('span', null, optText));
      btn.addEventListener('click', function () {
        if (state.quizAnswers[q.id] !== undefined) return;
        state.quizAnswers[q.id] = idx;
        updateScoresUI();
        renderQuizPane();
      });
      optsWrap.appendChild(btn);
    });
    card.appendChild(optsWrap);

    if (hasAnswered) {
      var ok = chosen === q.correctIndex;
      var fb = el('div', { className: 'feedback-box ' + (ok ? 'good' : 'bad') });
      fb.appendChild(el('strong', null, ok ? 'Goed antwoord! ' : 'Nog niet juist. '));
      fb.appendChild(document.createTextNode(ok ? q.feedbackGood : q.feedbackBad));
      if (!ok) {
        var solo = el('div', { className: 'solo-box' });
        solo.textContent = q.soloUpgrade;
        fb.appendChild(solo);
      }
      card.appendChild(fb);
    }

    var nav = el('div', { className: 'btn-row' });
    var prevBtn = el('button', { type: 'button', className: 'btn-ghost btn-sm', disabled: state.quizIndex === 0 }, '← Vorige');
    prevBtn.addEventListener('click', function () {
      if (state.quizIndex > 0) {
        state.quizIndex -= 1;
        renderQuizPane();
      }
    });

    var nextBtn = el('button', { type: 'button', className: 'btn-primary btn-sm' }, state.quizIndex < qs.length - 1 ? 'Volgende vraag →' : 'Bekijk eindscore');
    nextBtn.disabled = !hasAnswered;
    nextBtn.addEventListener('click', function () {
      if (state.quizIndex < qs.length - 1) {
        state.quizIndex += 1;
        renderQuizPane();
      } else {
        renderQuizSummary(host, qs);
      }
    });
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    card.appendChild(nav);

    host.appendChild(card);
  }

  function renderQuizSummary(host, qs) {
    while (host.firstChild) host.removeChild(host.firstChild);
    var score = 0;
    qs.forEach(function (q) {
      if (state.quizAnswers[q.id] === q.correctIndex) score += 1;
    });
    var card = el('div', { className: 'practice-card' });
    var box = el('div', { className: 'score-summary' });
    box.appendChild(el('h3', null, 'Eindscore: ' + score + ' / ' + qs.length));
    var msg = score >= 5
      ? 'Sterk werk! Je beheerst het verschil tussen gemeentegrens, agglomeratie, stadsgewest en megalopolis.'
      : score >= 3
        ? 'Goed op weg! Bekijk vooral nog de feedback bij de vragen die je miste en oefen een keer met Zoek & Klik.'
        : 'Begin met de Groei-animatie van Fase 1 naar 4 en let op het verschil tussen fysiek vastgegroeid (agglomeratie) en pendel (stadsgewest).';
    box.appendChild(el('p', null, msg));
    var restartBtn = el('button', { type: 'button', className: 'btn-primary btn-sm' }, 'Quiz opnieuw maken');
    restartBtn.addEventListener('click', function () {
      state.quizAnswers = {};
      state.quizIndex = 0;
      updateScoresUI();
      renderQuizPane();
    });
    box.appendChild(restartBtn);
    card.appendChild(box);
    host.appendChild(card);
  }

  window.AggloPractice = {
    init: function (opts) {
      state.getPhase = opts.getPhase || state.getPhase;
      state.onJumpPhase = opts.onJumpPhase || state.onJumpPhase;
      updateScoresUI();
      renderFindPane();
      renderOrderPane();
      renderQuizPane();
    },
    setSubtab: function (name) {
      state.activeSubtab = name;
      if (name === 'find') renderFindPane();
      else if (name === 'order') renderOrderPane();
      else if (name === 'quiz') renderQuizPane();
    },
    onPhaseChange: function () {
      if (state.activeSubtab === 'find') renderFindPane();
    },
    handleHotspotClick: handleCanvasHotspot
  };
})();
