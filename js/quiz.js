window.Anatoma = window.Anatoma || {};

(function () {
  const ALL_ATTRS = [
    { key: 'name', label: 'Muscle Name', short: 'Name', prompt: 'What is the name of the muscle indicated by the arrow?' },
    { key: 'origin', label: 'Origin', short: 'Origin', prompt: 'What is the origin of the indicated muscle?' },
    { key: 'insertion', label: 'Insertion', short: 'Insertion', prompt: 'Where does the indicated muscle insert?' },
    { key: 'innervation', label: 'Innervation', short: 'Innervation', prompt: 'Which nerve innervates the indicated muscle?' },
    { key: 'function', label: 'Function', short: 'Function', prompt: 'What is the primary function of the indicated muscle?' }
  ];

  const ATTR_BY_KEY = {};
  for (let i = 0; i < ALL_ATTRS.length; i++) {
    ATTR_BY_KEY[ALL_ATTRS[i].key] = ALL_ATTRS[i];
  }

  function normalizeText(s) {
    return String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ');
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Exported pure generator helper so automated tests can stress-test distractor deduplication & rotation
  function createQuizSession(config) {
    const A = window.Anatoma;
    const area = A.QUIZ_AREAS.find(function (a) { return a.id === config.areaId; }) || A.QUIZ_AREAS[0];
    const basePoolIds = (config.customMuscleIds && config.customMuscleIds.length)
      ? config.customMuscleIds.slice()
      : area.muscleIds.slice();
    const enabledAttrs = (config.attributes && config.attributes.length)
      ? config.attributes.slice()
      : ALL_ATTRS.map(function (a) { return a.key; });

    let remainingDeck = shuffle(basePoolIds);
    let lastMuscleId = null;
    let lastAttribute = null;
    const askedByMuscle = {};
    const stats = {
      correct: 0,
      wrong: 0,
      streak: 0,
      bestStreak: 0,
      byAttr: {},
      missedIds: []
    };
    for (let i = 0; i < ALL_ATTRS.length; i++) {
      stats.byAttr[ALL_ATTRS[i].key] = { right: 0, total: 0 };
    }

    function pickMuscle() {
      if (remainingDeck.length === 0) {
        remainingDeck = shuffle(basePoolIds);
      }
      let idx = 0;
      if (remainingDeck.length > 1 && remainingDeck[0] === lastMuscleId) {
        idx = 1;
      }
      const chosen = remainingDeck.splice(idx, 1)[0];
      lastMuscleId = chosen;
      return A.MUSCLE_BY_ID[chosen];
    }

    function pickAttribute(muscle) {
      const isNameFuncOnly = muscle.fieldsMode === 'name-function';
      const allowedAttrs = isNameFuncOnly
        ? enabledAttrs.filter(function (a) { return a === 'name' || a === 'function'; })
        : enabledAttrs;
      const effectivePool = allowedAttrs.length ? allowedAttrs : ['name', 'function'];

      if (effectivePool.length === 1) {
        lastAttribute = effectivePool[0];
        return lastAttribute;
      }
      if (!askedByMuscle[muscle.id]) askedByMuscle[muscle.id] = [];
      const asked = askedByMuscle[muscle.id];

      // 1. Exclude lastAttribute so consecutive questions always ask something different
      const nonRepeat = effectivePool.filter(function (a) { return a !== lastAttribute; });
      // 2. Prefer attributes not yet asked for this specific muscle
      const freshForMuscle = nonRepeat.filter(function (a) { return asked.indexOf(a) === -1; });
      const candidates = freshForMuscle.length ? freshForMuscle : (nonRepeat.length ? nonRepeat : effectivePool);
      const chosen = candidates[Math.floor(Math.random() * candidates.length)];

      asked.push(chosen);
      if (asked.length >= effectivePool.length) {
        askedByMuscle[muscle.id] = [chosen];
      }
      lastAttribute = chosen;
      return chosen;
    }

    function buildOptions(targetMuscle, attrKey) {
      const correctVal = targetMuscle[attrKey];
      const usedNorm = new Set([normalizeText(correctVal)]);
      const distractors = [];

      // Priority 1: unique wrong answers from the SAME quiz area
      const areaCandidates = shuffle(basePoolIds.map(function (id) { return A.MUSCLE_BY_ID[id]; }).filter(Boolean));
      for (let i = 0; i < areaCandidates.length && distractors.length < 3; i++) {
        const val = areaCandidates[i][attrKey];
        const norm = normalizeText(val);
        if (norm && !usedNorm.has(norm)) {
          usedNorm.add(norm);
          distractors.push(val);
        }
      }

      // Priority 2: cross-region fallback to guarantee 4 strictly unique choices
      if (distractors.length < 3) {
        const globalCandidates = shuffle(A.MUSCLES);
        for (let i = 0; i < globalCandidates.length && distractors.length < 3; i++) {
          const val = globalCandidates[i][attrKey];
          const norm = normalizeText(val);
          if (norm && !usedNorm.has(norm)) {
            usedNorm.add(norm);
            distractors.push(val);
          }
        }
      }

      const rawOptions = [{ text: correctVal, correct: true }].concat(
        distractors.map(function (txt) { return { text: txt, correct: false }; })
      );
      return shuffle(rawOptions);
    }

    function nextQuestion() {
      const muscle = pickMuscle();
      const attrKey = pickAttribute(muscle);
      const attrMeta = ATTR_BY_KEY[attrKey];
      return {
        muscle: muscle,
        attribute: attrKey,
        attrMeta: attrMeta,
        correctAnswer: muscle[attrKey],
        options: config.format === 'flashcard' ? [] : buildOptions(muscle, attrKey),
        questionNumber: stats.correct + stats.wrong + 1
      };
    }

    function recordAnswer(question, isCorrect) {
      if (isCorrect) {
        stats.correct += 1;
        stats.streak += 1;
        stats.bestStreak = Math.max(stats.bestStreak, stats.streak);
        stats.byAttr[question.attribute].right += 1;
      } else {
        stats.wrong += 1;
        stats.streak = 0;
        if (stats.missedIds.indexOf(question.muscle.id) === -1) {
          stats.missedIds.push(question.muscle.id);
        }
      }
      stats.byAttr[question.attribute].total += 1;
    }

    return {
      area: area,
      config: config,
      stats: stats,
      poolSize: basePoolIds.length,
      nextQuestion: nextQuestion,
      recordAnswer: recordAnswer
    };
  }

  function createQuizController(containerEl, callbacks) {
    const A = window.Anatoma;
    const cb = callbacks || {};

    let selectedAreaId = 'muscles-2-pdf';
    let selectedAttrs = ALL_ATTRS.map(function (a) { return a.key; });
    let selectedFormat = 'mc'; // 'mc' | 'flashcard'
    let selectedLength = 10;   // 10 | 20 | 0 (endless)

    let session = null;
    let currentQ = null;
    let answered = false;
    let hintRevealed = false;
    let cardFlipped = false;

    function renderSetup() {
      session = null;
      currentQ = null;
      if (cb.onQuizClear) cb.onQuizClear();

      const selectedArea = A.QUIZ_AREAS.find(function (a) { return a.id === selectedAreaId; });
      const isFaceOnlyArea = Boolean(selectedArea && selectedArea.nameFunctionOnly);

      containerEl.innerHTML =
        '<div class="quiz-setup">' +
          '<div class="quiz-setup-header">' +
            '<div class="welcome-eyebrow">Interactive Spotter Quiz</div>' +
            '<h2 class="welcome-title">Choose an area &amp; test yourself</h2>' +
            '<p class="welcome-text">An arrow points directly at a muscle and rotates between attributes every turn (Face &amp; Mastication muscles test Name &amp; Function only).</p>' +
          '</div>' +

          '<div class="quiz-field">' +
            '<div class="quiz-field-label">1. Study Area</div>' +
            '<div class="quiz-area-grid">' +
              A.QUIZ_AREAS.map(function (a) {
                return (
                  '<button type="button" class="quiz-area-btn' +
                    (a.id === selectedAreaId ? ' is-selected' : '') +
                    (a.featured ? ' is-featured' : '') +
                    '" data-area-id="' + esc(a.id) + '">' +
                    '<div class="qa-top">' +
                      '<span class="qa-label">' + esc(a.label) + '</span>' +
                      '<span class="qa-count">' + a.muscleIds.length + '</span>' +
                    '</div>' +
                    '<div class="qa-desc">' + esc(a.description) + '</div>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="quiz-field">' +
            '<div class="quiz-field-label">2. Question Types ' + (isFaceOnlyArea ? '(Tests Muscle Name & Function only)' : '(rotates automatically)') + '</div>' +
            '<div class="attr-chip-row">' +
              ALL_ATTRS.map(function (at) {
                const blockedByArea = isFaceOnlyArea && at.key !== 'name' && at.key !== 'function';
                const active = !blockedByArea && selectedAttrs.indexOf(at.key) !== -1;
                return (
                  '<button type="button" class="attr-chip' + (active ? ' is-active' : '') + (blockedByArea ? ' is-disabled' : '') + '" data-attr="' + esc(at.key) + '"' + (blockedByArea ? ' disabled' : '') + '>' +
                    esc(at.short) +
                  '</button>'
                );
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="quiz-options-row">' +
            '<div class="quiz-field">' +
              '<div class="quiz-field-label">3. Format</div>' +
              '<div class="seg-mini">' +
                '<button type="button" class="seg-mini-btn' + (selectedFormat === 'mc' ? ' is-active' : '') + '" data-format="mc">Multiple Choice</button>' +
                '<button type="button" class="seg-mini-btn' + (selectedFormat === 'flashcard' ? ' is-active' : '') + '" data-format="flashcard">Flashcard</button>' +
              '</div>' +
            '</div>' +
            '<div class="quiz-field">' +
              '<div class="quiz-field-label">4. Length</div>' +
              '<div class="seg-mini">' +
                '<button type="button" class="seg-mini-btn' + (selectedLength === 10 ? ' is-active' : '') + '" data-length="10">10</button>' +
                '<button type="button" class="seg-mini-btn' + (selectedLength === 20 ? ' is-active' : '') + '" data-length="20">20</button>' +
                '<button type="button" class="seg-mini-btn' + (selectedLength === 0 ? ' is-active' : '') + '" data-length="0">∞</button>' +
              '</div>' +
            '</div>' +
          '</div>' +

          '<button type="button" class="primary-cta-btn" id="start-quiz-btn">Start Quiz →</button>' +
        '</div>';

      const areaBtns = containerEl.querySelectorAll('.quiz-area-btn');
      for (let i = 0; i < areaBtns.length; i++) {
        areaBtns[i].addEventListener('click', function () {
          selectedAreaId = this.getAttribute('data-area-id');
          renderSetup();
        });
      }
      const attrBtns = containerEl.querySelectorAll('.attr-chip');
      for (let i = 0; i < attrBtns.length; i++) {
        attrBtns[i].addEventListener('click', function () {
          const k = this.getAttribute('data-attr');
          const pos = selectedAttrs.indexOf(k);
          if (pos !== -1) {
            if (selectedAttrs.length > 1) selectedAttrs.splice(pos, 1);
          } else {
            selectedAttrs.push(k);
          }
          renderSetup();
        });
      }
      const fmtBtns = containerEl.querySelectorAll('[data-format]');
      for (let i = 0; i < fmtBtns.length; i++) {
        fmtBtns[i].addEventListener('click', function () {
          selectedFormat = this.getAttribute('data-format');
          renderSetup();
        });
      }
      const lenBtns = containerEl.querySelectorAll('[data-length]');
      for (let i = 0; i < lenBtns.length; i++) {
        lenBtns[i].addEventListener('click', function () {
          selectedLength = parseInt(this.getAttribute('data-length'), 10);
          renderSetup();
        });
      }
      containerEl.querySelector('#start-quiz-btn').addEventListener('click', function () {
        startSession({
          areaId: selectedAreaId,
          attributes: selectedAttrs,
          format: selectedFormat,
          length: selectedLength
        });
      });
    }

    function startSession(config) {
      session = createQuizSession(config);
      advanceQuestion();
    }

    function advanceQuestion() {
      if (!session) return;
      const doneCount = session.stats.correct + session.stats.wrong;
      if (session.config.length > 0 && doneCount >= session.config.length) {
        renderSummary();
        return;
      }
      currentQ = session.nextQuestion();
      answered = false;
      hintRevealed = false;
      cardFlipped = false;

      if (cb.onQuizQuestion) {
        cb.onQuizQuestion(currentQ.muscle, 'pending');
      }
      renderQuestion();
    }

    function renderMiniReveal(muscle) {
      if (muscle.fieldsMode === 'name-function') {
        return (
          '<div class="quiz-reveal-card">' +
            '<div class="qr-title">' + esc(muscle.name) + ' <span class="qr-sub">(' + esc(muscle.compartment) + ')</span></div>' +
            '<div class="qr-grid">' +
              '<div><strong>Function:</strong> ' + esc(muscle.function) + '</div>' +
            '</div>' +
          '</div>'
        );
      }
      return (
        '<div class="quiz-reveal-card">' +
          '<div class="qr-title">' + esc(muscle.name) + ' <span class="qr-sub">(' + esc(muscle.compartment) + ')</span></div>' +
          '<div class="qr-grid">' +
            '<div><strong>Origin:</strong> ' + esc(muscle.origin) + '</div>' +
            '<div><strong>Insertion:</strong> ' + esc(muscle.insertion) + '</div>' +
            '<div><strong>Innervation:</strong> ' + esc(muscle.innervation) + '</div>' +
            '<div><strong>Function:</strong> ' + esc(muscle.function) + '</div>' +
          '</div>' +
          (muscle.clinicalNote ? '<div class="qr-note">' + esc(muscle.clinicalNote) + '</div>' : '') +
        '</div>'
      );
    }

    function renderQuestion(chosenIdx) {
      const q = currentQ;
      const s = session.stats;
      const lenLabel = session.config.length > 0 ? q.questionNumber + ' / ' + session.config.length : 'Q' + q.questionNumber;
      const depthBadge = q.muscle.layer !== 'superficial'
        ? '<span class="quiz-layer-pill">' + (q.muscle.layer === 'deep' ? 'Deep' : 'Intermediate') + ' Layer Exposed</span>'
        : '';

      const isCorrect = answered && chosenIdx !== undefined && q.options[chosenIdx] && q.options[chosenIdx].correct;
      let bodyHtml = '';

      if (session.config.format === 'mc') {
        bodyHtml =
          '<div class="mc-list">' +
            q.options.map(function (opt, idx) {
              let cls = 'mc-option';
              if (answered) {
                if (opt.correct) cls += ' is-correct';
                else if (idx === chosenIdx) cls += ' is-wrong';
                else cls += ' is-dim';
              }
              return (
                '<button type="button" class="' + cls + '" data-opt-idx="' + idx + '"' + (answered ? ' disabled' : '') + '>' +
                  '<span class="mc-key">' + (idx + 1) + '</span>' +
                  '<span class="mc-text">' + esc(opt.text) + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>';
      } else {
        bodyHtml = !cardFlipped
          ? '<button type="button" class="primary-cta-btn" id="flip-card-btn">Reveal Answer</button>'
          : '<div class="flashcard-answer">' +
              '<div class="fc-label">' + esc(q.attrMeta.label) + '</div>' +
              '<div class="fc-text">' + esc(q.correctAnswer) + '</div>' +
            '</div>' +
            (!answered
              ? '<div class="fc-grade-row">' +
                  '<button type="button" class="grade-btn grade-miss" id="grade-miss-btn">Missed It</button>' +
                  '<button type="button" class="grade-btn grade-hit" id="grade-hit-btn">Got It ✓</button>' +
                '</div>'
              : '');
      }

      const hintHtml = (!answered && q.attribute !== 'name')
        ? '<button type="button" class="hint-btn" id="hint-btn">' +
            (hintRevealed ? 'Muscle: ' + esc(q.muscle.name) : 'Hint: Reveal Muscle Name (H)') +
          '</button>'
        : '';

      const actionHtml = answered
        ? renderMiniReveal(q.muscle) +
          '<button type="button" class="primary-cta-btn" id="next-q-btn">' +
            (session.config.length > 0 && (s.correct + s.wrong) >= session.config.length ? 'View Summary →' : 'Next Question →') +
          '</button>'
        : '';

      containerEl.innerHTML =
        '<div class="quiz-active">' +
          '<div class="quiz-topbar">' +
            '<button type="button" class="back-link-btn" id="quit-quiz-btn">← End Quiz</button>' +
            '<div class="quiz-stats-inline">' +
              '<span>' + esc(lenLabel) + '</span>' +
              '<span class="stat-good">✓ ' + s.correct + '</span>' +
              '<span class="stat-streak">🔥 ' + s.streak + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="quiz-area-caption">' + esc(session.area.label) + ' ' + depthBadge + '</div>' +
          '<div class="quiz-prompt-card">' +
            '<div class="prompt-type-badge">' + esc(q.attrMeta.label.toUpperCase()) + '</div>' +
            '<h3 class="prompt-text">' + esc(q.attrMeta.prompt) + '</h3>' +
            hintHtml +
          '</div>' +
          bodyHtml +
          actionHtml +
        '</div>';

      containerEl.querySelector('#quit-quiz-btn').addEventListener('click', function () {
        if (s.correct + s.wrong > 0) renderSummary();
        else renderSetup();
      });

      const hintBtn = containerEl.querySelector('#hint-btn');
      if (hintBtn && !hintRevealed) {
        hintBtn.addEventListener('click', function () {
          hintRevealed = true;
          renderQuestion(chosenIdx);
        });
      }

      if (session.config.format === 'mc') {
        const optBtns = containerEl.querySelectorAll('.mc-option');
        for (let i = 0; i < optBtns.length; i++) {
          optBtns[i].addEventListener('click', function () {
            if (answered) return;
            submitMcAnswer(parseInt(this.getAttribute('data-opt-idx'), 10));
          });
        }
      } else {
        const flipBtn = containerEl.querySelector('#flip-card-btn');
        if (flipBtn) {
          flipBtn.addEventListener('click', function () {
            cardFlipped = true;
            renderQuestion();
          });
        }
        const missBtn = containerEl.querySelector('#grade-miss-btn');
        const hitBtn = containerEl.querySelector('#grade-hit-btn');
        if (missBtn) {
          missBtn.addEventListener('click', function () {
            answered = true;
            session.recordAnswer(currentQ, false);
            if (cb.onQuizAnswer) cb.onQuizAnswer(currentQ.muscle, false);
            renderQuestion();
          });
        }
        if (hitBtn) {
          hitBtn.addEventListener('click', function () {
            answered = true;
            session.recordAnswer(currentQ, true);
            if (cb.onQuizAnswer) cb.onQuizAnswer(currentQ.muscle, true);
            renderQuestion();
          });
        }
      }

      const nextBtn = containerEl.querySelector('#next-q-btn');
      if (nextBtn) {
        nextBtn.addEventListener('click', advanceQuestion);
      }

      if (answered && isCorrect && cb.onQuizFeedback) {
        cb.onQuizFeedback(true);
      }
    }

    function submitMcAnswer(idx) {
      if (!currentQ || answered || !currentQ.options[idx]) return;
      answered = true;
      const correct = Boolean(currentQ.options[idx].correct);
      session.recordAnswer(currentQ, correct);
      if (cb.onQuizAnswer) cb.onQuizAnswer(currentQ.muscle, correct);
      renderQuestion(idx);
    }

    function renderSummary() {
      const s = session.stats;
      const total = s.correct + s.wrong;
      const pct = total ? Math.round((s.correct / total) * 100) : 0;
      const missedList = s.missedIds.map(function (id) { return A.MUSCLE_BY_ID[id]; }).filter(Boolean);

      if (cb.onQuizClear) cb.onQuizClear();

      const breakdownHtml = ALL_ATTRS.map(function (at) {
        const st = s.byAttr[at.key];
        if (!st || st.total === 0) return '';
        const ap = Math.round((st.right / st.total) * 100);
        return (
          '<div class="breakdown-row">' +
            '<span class="br-label">' + esc(at.short) + '</span>' +
            '<div class="br-bar"><div class="br-fill" style="width:' + ap + '%"></div></div>' +
            '<span class="br-val">' + st.right + '/' + st.total + '</span>' +
          '</div>'
        );
      }).join('');

      containerEl.innerHTML =
        '<div class="quiz-summary">' +
          '<div class="welcome-eyebrow">Session Complete</div>' +
          '<div class="summary-score-ring">' +
            '<div class="summary-pct">' + pct + '%</div>' +
            '<div class="summary-frac">' + s.correct + ' / ' + total + ' correct</div>' +
          '</div>' +
          '<div class="summary-meta-row">' +
            '<span>Area: <strong>' + esc(session.area.label) + '</strong></span>' +
            '<span>Best Streak: <strong>🔥 ' + s.bestStreak + '</strong></span>' +
          '</div>' +
          '<div class="breakdown-card">' +
            '<div class="quiz-field-label">Accuracy by Question Type</div>' +
            breakdownHtml +
          '</div>' +
          (missedList.length
            ? '<div class="missed-card">' +
                '<div class="quiz-field-label">Missed Muscles (' + missedList.length + ')</div>' +
                '<div class="missed-chips">' +
                  missedList.map(function (m) {
                    return '<span class="missed-chip">' + esc(m.name) + '</span>';
                  }).join('') +
                '</div>' +
              '</div>' +
              '<button type="button" class="primary-cta-btn" id="retry-missed-btn">Retry Missed Muscles (' + missedList.length + ')</button>'
            : '<div class="perfect-banner">Perfect round — every muscle nailed!</div>') +
          '<button type="button" class="secondary-cta-btn" id="new-area-btn">Choose New Area</button>' +
        '</div>';

      const retryBtn = containerEl.querySelector('#retry-missed-btn');
      if (retryBtn) {
        retryBtn.addEventListener('click', function () {
          startSession({
            areaId: session.area.id,
            customMuscleIds: s.missedIds.slice(),
            attributes: session.config.attributes.slice(),
            format: session.config.format,
            length: s.missedIds.length
          });
        });
      }
      containerEl.querySelector('#new-area-btn').addEventListener('click', renderSetup);
    }

    function handleKeydown(e) {
      if (!session || !currentQ) return;
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;

      if (!answered && session.config.format === 'mc' && ['1', '2', '3', '4'].indexOf(e.key) !== -1) {
        e.preventDefault();
        submitMcAnswer(parseInt(e.key, 10) - 1);
      } else if (!answered && (e.key === 'h' || e.key === 'H') && currentQ.attribute !== 'name') {
        e.preventDefault();
        hintRevealed = true;
        renderQuestion();
      } else if (answered && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        advanceQuestion();
      }
    }

    return {
      renderSetup: renderSetup,
      handleKeydown: handleKeydown,
      isActive: function () { return Boolean(session && currentQ); }
    };
  }

  window.Anatoma.QUIZ = {
    ALL_ATTRS: ALL_ATTRS,
    normalizeText: normalizeText,
    createQuizSession: createQuizSession,
    createQuizController: createQuizController
  };
})();
