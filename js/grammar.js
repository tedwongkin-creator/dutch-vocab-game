(function () {
  const ROUND_SIZE = 8;
  const ACCENT_CHARS = ['é', 'ë', 'ï', 'ö', 'ü', 'á', 'ó'];

  const gState = {
    subView: 'list',
    levelFilter: 'all',
    activeUnitId: null,
    quiz: null,
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pickText(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const lang = window.I18n ? window.I18n.getLang() : 'en';
    return lang === 'nl' ? obj.nl || obj.en || '' : obj.en || obj.nl || '';
  }

  function normalizeText(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ');
  }

  function stripAccents(str) {
    return normalizeText(str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getUnits() {
    return (window.GrammarData && window.GrammarData.UNITS) || [];
  }

  function getUnitById(id) {
    return getUnits().find((u) => u.id === id) || null;
  }

  function getUnitQuestions(unit) {
    if (!unit) return [];
    const base = (unit.questions || []).map((q, idx) => ({
      ...q,
      type: q.type || 'choice',
      qKey: `${unit.id}:b${idx}`,
    }));
    const extraRaw = (window.GrammarExtra && window.GrammarExtra[unit.id]) || [];
    const extra = extraRaw.map((q, idx) => ({
      ...q,
      type: q.type || 'choice',
      qKey: `${unit.id}:e${idx}`,
    }));
    return [...base, ...extra];
  }

  function prepareQuestionInstance(rawQ) {
    const q = { ...rawQ };
    if (q.type === 'choice' || q.type === 'error') {
      const pairs = (q.options || []).map((text, origIdx) => ({
        text,
        isCorrect: origIdx === q.answer,
      }));
      const shuffled = shuffleArr(pairs);
      q.options = shuffled.map((p) => p.text);
      q.answer = shuffled.findIndex((p) => p.isCorrect);
    } else if (q.type === 'order') {
      const indexed = (q.tiles || []).map((text, idx) => ({ id: idx, text }));
      let shuffled = shuffleArr(indexed);
      if (
        indexed.length > 1 &&
        shuffled.every((item, i) => item.text === indexed[i].text)
      ) {
        shuffled = shuffled.slice(1).concat(shuffled[0]);
      }
      q.shuffledTiles = shuffled;
    }
    return q;
  }

  function selectSmartQuestions(unit, count = ROUND_SIZE) {
    const pool = getUnitQuestions(unit);
    if (!pool.length) return [];
    const targetCount = Math.min(count, pool.length);

    const scored = pool.map((q) => {
      const stat =
        window.Storage && window.Storage.getGrammarQuestionStat
          ? window.Storage.getGrammarQuestionStat(q.qKey)
          : { seen: 0, correct: 0, wrong: 0, lastSeen: 0 };
      let priority = 3;
      if (stat.seen === 0) priority = 0;
      else if (stat.wrong > stat.correct) priority = 1;
      else if (stat.wrong > 0) priority = 2;
      return {
        q,
        priority,
        seen: stat.seen || 0,
        lastSeen: stat.lastSeen || 0,
        rand: Math.random(),
      };
    });

    scored.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      if (a.seen !== b.seen) return a.seen - b.seen;
      if (a.lastSeen !== b.lastSeen) return a.lastSeen - b.lastSeen;
      return a.rand - b.rand;
    });

    const chosen = [];
    const chosenKeys = new Set();
    for (const tp of ['error', 'order', 'type']) {
      const match = scored.find((s) => s.q.type === tp && !chosenKeys.has(s.q.qKey));
      if (match && chosen.length < targetCount) {
        chosen.push(match.q);
        chosenKeys.add(match.q.qKey);
      }
    }

    for (const s of scored) {
      if (chosen.length >= targetCount) break;
      if (!chosenKeys.has(s.q.qKey)) {
        chosen.push(s.q);
        chosenKeys.add(s.q.qKey);
      }
    }

    return shuffleArr(chosen).map(prepareQuestionInstance);
  }

  function getRoot() {
    return document.getElementById('grammar-root');
  }

  function getTypeBadgeLabel(type) {
    const t = window.I18n.t.bind(window.I18n);
    if (type === 'error') return `🛠️ ${t('grammarTypeError')}`;
    if (type === 'order') return `🧩 ${t('grammarTypeOrder')}`;
    if (type === 'type') return `⌨️ ${t('grammarTypeType')}`;
    return `📝 ${t('grammarTypeChoice')}`;
  }

  function renderList() {
    const root = getRoot();
    if (!root) return;
    const t = window.I18n.t.bind(window.I18n);
    const units = getUnits();
    const doneCount = window.Storage.getCompletedGrammarCount();
    const filtered =
      gState.levelFilter === 'all'
        ? units
        : units.filter((u) => u.level === gState.levelFilter);

    const levelBtnsHtml = ['all', 'A1', 'A2', 'B1', 'B2']
      .map((lv) => {
        const key = lv === 'all' ? 'levelAll' : `level${lv}`;
        return `<button class="level-pill ${
          gState.levelFilter === lv ? 'is-active' : ''
        }" data-glevel="${lv}" type="button">${escapeHtml(t(key))}</button>`;
      })
      .join('');

    const cardsHtml = filtered
      .map((u, idx) => {
        const prog = window.Storage.getGrammarProgress(u.id);
        const bankSize = getUnitQuestions(u).length;
        const roundSize = Math.min(ROUND_SIZE, bankSize);
        return `
          <article class="grammar-unit-card ${prog.completed ? 'is-completed' : ''}">
            <div class="grammar-unit-top">
              <div class="grammar-unit-icon-wrap">
                <span class="grammar-unit-icon">${u.icon}</span>
                <span class="badge badge-level">${escapeHtml(u.level)}</span>
                ${
                  prog.completed
                    ? `<span class="badge badge-mastered">✓ ${escapeHtml(
                        t('grammarCompletedTag')
                      )}</span>`
                    : ''
                }
              </div>
              <span class="grammar-unit-num">#${idx + 1}</span>
            </div>

            <div class="grammar-unit-nl">${escapeHtml(u.nlTitle)}</div>
            <h3 class="grammar-unit-title">${escapeHtml(pickText(u.title))}</h3>
            <p class="grammar-unit-summary">${escapeHtml(pickText(u.summary))}</p>

            <div class="grammar-unit-meta">
              <span>📝 ${escapeHtml(
                t('grammarBankCount', { bank: bankSize, round: roundSize })
              )}</span>
              ${
                prog.attempts > 0
                  ? `<span class="grammar-best-chip">🏅 ${escapeHtml(
                      t('grammarBestScore', { score: prog.bestScore })
                    )}</span>`
                  : ''
              }
            </div>

            <div class="grammar-unit-actions">
              <button class="btn btn-ghost btn-sm" data-open-lesson="${escapeHtml(
                u.id
              )}" type="button">📖 ${escapeHtml(t('grammarReadLesson'))}</button>
              <button class="btn btn-primary btn-sm" data-start-gquiz="${escapeHtml(
                u.id
              )}" type="button">⚡ ${escapeHtml(t('grammarStartQuiz'))}</button>
            </div>
          </article>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="vocab-header">
        <div>
          <h1 class="vocab-title">${escapeHtml(t('grammarTitle'))}</h1>
          <p class="vocab-subtitle">${escapeHtml(t('grammarSubtitle'))}</p>
        </div>
        <span class="pool-badge">🎓 ${escapeHtml(
          t('grammarCompletedStat', { done: doneCount, total: units.length })
        )}</span>
      </div>

      <div class="panel grammar-filter-bar">
        <div class="grammar-filter-row">
          <div class="level-row">${levelBtnsHtml}</div>
          <span class="grammar-smart-note">${escapeHtml(t('grammarSmartPoolNote'))}</span>
        </div>
      </div>

      <div class="grammar-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-glevel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gState.levelFilter = btn.dataset.glevel;
        render();
      });
    });

    root.querySelectorAll('[data-open-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gState.activeUnitId = btn.dataset.openLesson;
        gState.subView = 'lesson';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    root.querySelectorAll('[data-start-gquiz]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startQuiz(btn.dataset.startGquiz);
      });
    });
  }

  function renderTableCell(cell) {
    if (!cell) return '';
    if (typeof cell === 'string') return escapeHtml(cell);
    if (cell.nl && !cell.en) {
      return `<button type="button" class="grammar-speak-cell" data-gspeak="${escapeHtml(
        cell.nl
      )}" title="🔊">${escapeHtml(cell.nl)}</button>`;
    }
    return escapeHtml(pickText(cell));
  }

  function renderLesson() {
    const root = getRoot();
    const unit = getUnitById(gState.activeUnitId);
    if (!root || !unit) {
      gState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const prog = window.Storage.getGrammarProgress(unit.id);
    const bankSize = getUnitQuestions(unit).length;
    const roundSize = Math.min(ROUND_SIZE, bankSize);

    const sectionsHtml = unit.sections
      .map((sec, sIdx) => {
        const pointsHtml = (sec.points || [])
          .map((pt) => `<li>${escapeHtml(pickText(pt))}</li>`)
          .join('');

        let tableHtml = '';
        if (sec.table) {
          const ths = sec.table.headers
            .map((h) => `<th>${escapeHtml(pickText(h))}</th>`)
            .join('');
          const trs = sec.table.rows
            .map(
              (row) =>
                `<tr>${row.map((cell) => `<td>${renderTableCell(cell)}</td>`).join('')}</tr>`
            )
            .join('');
          tableHtml = `
            <div class="grammar-table-wrap">
              <table class="grammar-table">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
              <div class="grammar-table-hint">${escapeHtml(t('grammarTableHint'))}</div>
            </div>
          `;
        }

        let examplesHtml = '';
        if (sec.examples && sec.examples.length) {
          const exItems = sec.examples
            .map((ex, eIdx) => {
              const interactiveLine = window.ExampleGlossary
                ? window.ExampleGlossary.renderInteractiveExample(ex.nl, null, {
                    uid: `grm_${unit.id}_${sIdx}_${eIdx}`,
                  })
                : `<div class="example-nl">${escapeHtml(ex.nl)}</div>`;
              return `
                <div class="grammar-example-card">
                  <div class="grammar-example-row">
                    <button type="button" class="btn-mini-audio" data-gspeak="${escapeHtml(
                      ex.nl
                    )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                    <div class="grammar-example-content">
                      ${interactiveLine}
                      <div class="example-trans">${escapeHtml(ex.en)}</div>
                    </div>
                  </div>
                </div>
              `;
            })
            .join('');
          examplesHtml = `
            <div class="grammar-examples-block">
              <h4 class="grammar-subhead">${escapeHtml(t('grammarExamplesTitle'))}</h4>
              <div class="grammar-examples-list">${exItems}</div>
            </div>
          `;
        }

        return `
          <section class="panel grammar-lesson-section">
            <h2 class="panel-title">${escapeHtml(pickText(sec.heading))}</h2>
            <ul class="grammar-points">${pointsHtml}</ul>
            ${tableHtml}
            ${examplesHtml}
          </section>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-grm-back" type="button">← ${escapeHtml(
          t('grammarBackList')
        )}</button>
        <button class="btn btn-primary" id="btn-grm-top-quiz" type="button">⚡ ${escapeHtml(
          t('grammarStartQuiz')
        )}</button>
      </div>

      <div class="grammar-lesson-hero">
        <div class="grammar-lesson-badges">
          <span class="grammar-hero-icon">${unit.icon}</span>
          <span class="badge badge-level">${escapeHtml(unit.level)}</span>
          <span class="grammar-hero-nl">${escapeHtml(unit.nlTitle)}</span>
          ${
            prog.completed
              ? `<span class="badge badge-mastered">✓ ${escapeHtml(
                  t('grammarCompletedTag')
                )}</span>`
              : ''
          }
        </div>
        <h1 class="grammar-lesson-title">${escapeHtml(pickText(unit.title))}</h1>
        <p class="grammar-lesson-summary">${escapeHtml(pickText(unit.summary))}</p>
      </div>

      ${sectionsHtml}

      <div class="grammar-bottom-cta">
        <button class="btn btn-primary btn-lg" id="btn-grm-bottom-quiz" type="button">
          ⚡ ${escapeHtml(t('grammarReadyQuizBtn', { count: roundSize }))}
        </button>
      </div>
    `;

    document.getElementById('btn-grm-back').addEventListener('click', () => {
      gState.subView = 'list';
      render();
    });
    document.getElementById('btn-grm-top-quiz').addEventListener('click', () => {
      startQuiz(unit.id);
    });
    document.getElementById('btn-grm-bottom-quiz').addEventListener('click', () => {
      startQuiz(unit.id);
    });

    root.querySelectorAll('[data-gspeak]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.AudioFX.speak(btn.dataset.gspeak);
      });
    });
  }

  function startQuiz(unitId) {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const questions = selectSmartQuestions(unit, ROUND_SIZE);
    gState.activeUnitId = unit.id;
    gState.subView = 'quiz';
    gState.quiz = {
      unitId: unit.id,
      questions,
      index: 0,
      answered: false,
      isCorrect: false,
      accentWarn: false,
      selectedIdx: null,
      orderedIds: [],
      typedValue: '',
      correctCount: 0,
      combo: 0,
      bestCombo: 0,
      xpEarned: 0,
      lastXp: 0,
      missed: [],
    };
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function formatBlankSentence(promptNl, filledAnswer, isCorrect) {
    const safe = escapeHtml(promptNl);
    if (filledAnswer === null) {
      return safe.replace('___', '<span class="grammar-blank">______</span>');
    }
    const cls = isCorrect ? 'grammar-blank is-filled-ok' : 'grammar-blank is-filled-fix';
    return safe.replace('___', `<span class="${cls}">${escapeHtml(filledAnswer)}</span>`);
  }

  function getCanonicalAnswerText(q) {
    if (q.type === 'choice' || q.type === 'error') return q.options[q.answer];
    if (q.type === 'order') return (q.tiles || []).join(' ');
    if (q.type === 'type') return (q.accepted && q.accepted[0]) || q.fullNl;
    return q.fullNl;
  }

  function renderQuiz() {
    const root = getRoot();
    const qState = gState.quiz;
    const unit = qState ? getUnitById(qState.unitId) : null;
    if (!root || !unit || !qState.questions || !qState.questions.length) {
      gState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const total = qState.questions.length;
    const q = qState.questions[qState.index];
    const pct = Math.round(((qState.index + (qState.answered ? 1 : 0)) / total) * 100);
    const isCorrect = qState.answered && qState.isCorrect;
    const isLast = qState.index === total - 1;

    const comboHtml =
      qState.combo >= 2
        ? `<span class="hud-chip hud-chip-combo pop-in">🔥 ${escapeHtml(
            t('comboBadge', { combo: qState.combo })
          )}</span>`
        : '';

    let promptInstruction = t('grammarQuizPrompt');
    let questionBodyHtml = '';

    if (q.type === 'choice') {
      promptInstruction = t('grammarQuizPrompt');
      const optionsHtml = q.options
        .map((opt, idx) => {
          let cls = 'quiz-option';
          if (qState.answered) {
            if (idx === q.answer) cls += ' is-correct';
            else if (idx === qState.selectedIdx) cls += ' is-wrong';
            else cls += ' is-dimmed';
          }
          return `
            <button class="${cls}" data-gopt="${idx}" type="button" ${
            qState.answered ? 'disabled' : ''
          }>
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join('');

      questionBodyHtml = `
        <div class="grammar-sentence-prompt">${formatBlankSentence(
          q.promptNl,
          qState.answered ? q.options[q.answer] : null,
          isCorrect
        )}</div>
        <div class="grammar-hint-pill">💡 ${escapeHtml(pickText(q.hint))}</div>
        <div class="quiz-options-grid">${optionsHtml}</div>
      `;
    } else if (q.type === 'error') {
      promptInstruction = t('grammarErrorPrompt');
      const optionsHtml = q.options
        .map((opt, idx) => {
          let cls = 'quiz-option quiz-option-wide';
          if (qState.answered) {
            if (idx === q.answer) cls += ' is-correct';
            else if (idx === qState.selectedIdx) cls += ' is-wrong';
            else cls += ' is-dimmed';
          }
          return `
            <button class="${cls}" data-gopt="${idx}" type="button" ${
            qState.answered ? 'disabled' : ''
          }>
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join('');

      questionBodyHtml = `
        <div class="grammar-buggy-box">
          <span class="grammar-buggy-label">❌ ${escapeHtml(t('grammarErrorBuggyLabel'))}</span>
          <span class="grammar-buggy-text">${escapeHtml(q.buggyNl)}</span>
        </div>
        <div class="grammar-hint-pill">💡 ${escapeHtml(pickText(q.hint))}</div>
        <div class="quiz-options-grid quiz-options-single">${optionsHtml}</div>
      `;
    } else if (q.type === 'order') {
      promptInstruction = t('grammarOrderPrompt');
      const tileMap = new Map(q.shuffledTiles.map((it) => [it.id, it]));
      const usedSet = new Set(qState.orderedIds);

      const placedHtml = qState.orderedIds.length
        ? qState.orderedIds
            .map((id, pos) => {
              const tile = tileMap.get(id);
              return `<button type="button" class="order-tile is-placed" data-order-remove="${pos}" ${
                qState.answered ? 'disabled' : ''
              }>${escapeHtml(tile ? tile.text : '')}</button>`;
            })
            .join('')
        : `<span class="order-tray-placeholder">${escapeHtml(t('grammarOrderTrayHint'))}</span>`;

      const bankHtml = q.shuffledTiles
        .map((tile) => {
          const isUsed = usedSet.has(tile.id);
          return `<button type="button" class="order-tile ${
            isUsed ? 'is-used' : ''
          }" data-order-pick="${tile.id}" ${
            isUsed || qState.answered ? 'disabled' : ''
          }>${escapeHtml(tile.text)}</button>`;
        })
        .join('');

      const allPlaced = qState.orderedIds.length === q.shuffledTiles.length;
      const trayCls = qState.answered
        ? isCorrect
          ? 'order-tray is-correct'
          : 'order-tray is-wrong'
        : 'order-tray';

      questionBodyHtml = `
        <div class="grammar-hint-pill">💡 ${escapeHtml(pickText(q.hint))}</div>
        <div class="${trayCls}">${placedHtml}</div>
        <div class="order-bank">${bankHtml}</div>
        ${
          !qState.answered
            ? `<div class="order-actions">
                <button class="btn btn-ghost btn-sm" id="btn-order-clear" type="button" ${
                  qState.orderedIds.length === 0 ? 'disabled' : ''
                }>↺ ${escapeHtml(t('grammarOrderClear'))}</button>
                <button class="btn btn-primary" id="btn-order-check" type="button" ${
                  !allPlaced ? 'disabled' : ''
                }>✓ ${escapeHtml(t('grammarOrderCheck'))}</button>
              </div>`
            : ''
        }
      `;
    } else if (q.type === 'type') {
      promptInstruction = t('grammarTypePrompt');
      const accentBtns = ACCENT_CHARS.map(
        (ch) =>
          `<button type="button" class="accent-key" data-gaccent="${ch}" ${
            qState.answered ? 'disabled' : ''
          }>${ch}</button>`
      ).join('');

      questionBodyHtml = `
        <div class="grammar-sentence-prompt">${formatBlankSentence(
          q.promptNl,
          qState.answered ? getCanonicalAnswerText(q) : null,
          isCorrect
        )}</div>
        <div class="grammar-hint-pill">💡 ${escapeHtml(pickText(q.hint))}</div>
        <form id="grm-type-form" class="grm-type-form">
          <div class="grm-type-input-row">
            <input
              type="text"
              id="grm-type-input"
              class="type-input ${
                qState.answered ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
              }"
              value="${escapeHtml(qState.typedValue)}"
              placeholder="${escapeHtml(t('grammarTypePlaceholder'))}"
              autocomplete="off"
              autocorrect="off"
              autocapitalize="off"
              spellcheck="false"
              ${qState.answered ? 'disabled' : ''}
            />
            ${
              !qState.answered
                ? `<button type="submit" class="btn btn-primary">${escapeHtml(
                    t('grammarTypeCheck')
                  )}</button>`
                : ''
            }
          </div>
          ${
            !qState.answered
              ? `<div class="accent-bar">
                  <span class="accent-bar-label">${escapeHtml(t('typeAccentBarLabel'))}</span>
                  ${accentBtns}
                </div>`
              : ''
          }
        </form>
      `;
    }

    let feedbackHtml = '';
    if (qState.answered) {
      let msg = '';
      if (isCorrect && qState.accentWarn) {
        msg = t('grammarTypeAccentNote', {
          answer: getCanonicalAnswerText(q),
          xp: qState.lastXp || 12,
        });
      } else if (isCorrect) {
        msg = t('grammarCorrectFeedback', { xp: qState.lastXp || 12 });
      } else {
        msg = t('grammarWrongFeedback', { answer: getCanonicalAnswerText(q) });
      }

      const fullInteractive = window.ExampleGlossary
        ? window.ExampleGlossary.renderInteractiveExample(q.fullNl, null, {
            uid: `gq_${qState.index}`,
            compact: true,
          })
        : `<div class="grammar-full-sentence">${escapeHtml(q.fullNl)}</div>`;

      feedbackHtml = `
        <div class="feedback-banner ${isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="feedback-top">
            <div class="feedback-msg">${isCorrect ? '🎉' : '💡'} ${escapeHtml(msg)}</div>
            <button class="btn btn-primary" id="btn-gquiz-next" type="button">
              ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
            </button>
          </div>
          <div class="grammar-explain-box">
            <div class="grammar-explain-head">
              <span class="grammar-explain-tag">📘 ${escapeHtml(t('grammarExplainTitle'))}</span>
              <button class="btn-icon-pill btn-icon-subtle btn-xs" id="btn-gquiz-speak" type="button">
                🔊 ${escapeHtml(t('grammarListenSentence'))}
              </button>
            </div>
            <div class="grammar-full-sentence">${fullInteractive}</div>
            <div class="grammar-explain-text">${escapeHtml(pickText(q.explain))}</div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-gquiz-back-lesson" type="button">← ${escapeHtml(
          t('grammarReviewLesson')
        )}</button>
        <button class="btn btn-ghost" id="btn-gquiz-back-list" type="button">${escapeHtml(
          t('grammarBackList')
        )}</button>
      </div>

      <div class="game-hud">
        <div class="hud-row">
          <span class="hud-chip">${unit.icon} ${escapeHtml(pickText(unit.title))} · ${escapeHtml(
      t('grammarQuizHeader', { current: qState.index + 1, total })
    )}</span>
          <div class="hud-right-chips">
            ${comboHtml}
            <span class="hud-chip hud-chip-xp">⭐ ${qState.xpEarned} XP</span>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>

      <div class="game-arena">
        <div class="quiz-card">
          <div class="quiz-meta">
            <span class="badge badge-level">${escapeHtml(unit.level)}</span>
            <span class="badge badge-pos">${escapeHtml(unit.nlTitle)}</span>
            <span class="badge badge-qtype">${escapeHtml(getTypeBadgeLabel(q.type))}</span>
          </div>
          <p class="quiz-prompt">${escapeHtml(promptInstruction)}</p>
          ${questionBodyHtml}
          ${feedbackHtml}
          <p class="shortcut-note">${escapeHtml(t('grammarShortcutNote'))}</p>
        </div>
      </div>
    `;

    document.getElementById('btn-gquiz-back-lesson').addEventListener('click', () => {
      gState.subView = 'lesson';
      render();
    });
    document.getElementById('btn-gquiz-back-list').addEventListener('click', () => {
      gState.subView = 'list';
      render();
    });

    root.querySelectorAll('[data-gopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        submitQuizOption(Number(btn.dataset.gopt));
      });
    });

    root.querySelectorAll('[data-order-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (qState.answered) return;
        const id = Number(btn.dataset.orderPick);
        if (!qState.orderedIds.includes(id)) {
          qState.orderedIds.push(id);
          renderQuiz();
        }
      });
    });

    root.querySelectorAll('[data-order-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (qState.answered) return;
        const pos = Number(btn.dataset.orderRemove);
        qState.orderedIds.splice(pos, 1);
        renderQuiz();
      });
    });

    const clearOrderBtn = document.getElementById('btn-order-clear');
    if (clearOrderBtn) {
      clearOrderBtn.addEventListener('click', () => {
        qState.orderedIds = [];
        renderQuiz();
      });
    }

    const checkOrderBtn = document.getElementById('btn-order-check');
    if (checkOrderBtn) {
      checkOrderBtn.addEventListener('click', submitOrderAnswer);
    }

    const typeForm = document.getElementById('grm-type-form');
    const typeInput = document.getElementById('grm-type-input');
    if (typeInput && !qState.answered) {
      typeInput.addEventListener('input', (e) => {
        qState.typedValue = e.target.value;
      });
      setTimeout(() => {
        if (document.activeElement !== typeInput) typeInput.focus();
      }, 20);
    }
    if (typeForm) {
      typeForm.addEventListener('submit', (e) => {
        e.preventDefault();
        submitTypeAnswer();
      });
    }

    root.querySelectorAll('[data-gaccent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!typeInput || qState.answered) return;
        const ch = btn.dataset.gaccent;
        const start = typeInput.selectionStart || typeInput.value.length;
        const end = typeInput.selectionEnd || typeInput.value.length;
        const val = typeInput.value;
        typeInput.value = val.slice(0, start) + ch + val.slice(end);
        qState.typedValue = typeInput.value;
        typeInput.focus();
        typeInput.setSelectionRange(start + ch.length, start + ch.length);
      });
    });

    const nextBtn = document.getElementById('btn-gquiz-next');
    if (nextBtn) nextBtn.addEventListener('click', advanceQuiz);

    const speakBtn = document.getElementById('btn-gquiz-speak');
    if (speakBtn) speakBtn.addEventListener('click', () => window.AudioFX.speak(q.fullNl));
  }

  function finalizeQuestionOutcome(q, isCorrect, chosenText, accentWarn = false) {
    const qState = gState.quiz;
    qState.answered = true;
    qState.isCorrect = isCorrect;
    qState.accentWarn = accentWarn;

    if (window.Storage && window.Storage.recordGrammarQuestion) {
      window.Storage.recordGrammarQuestion(q.qKey, isCorrect);
    }

    if (isCorrect) {
      qState.combo += 1;
      qState.bestCombo = Math.max(qState.bestCombo, qState.combo);
      qState.correctCount += 1;
      const baseXp = q.type === 'choice' ? 12 : 15;
      const xp = baseXp + Math.min(qState.combo - 1, 5) * 2;
      qState.lastXp = xp;
      qState.xpEarned += xp;
      window.AudioFX.playCorrect(qState.combo);
    } else {
      qState.combo = 0;
      qState.lastXp = 0;
      qState.missed.push({ question: q, chosen: chosenText });
      window.AudioFX.playWrong();
    }

    window.AudioFX.speak(q.fullNl);
    renderQuiz();
  }

  function submitQuizOption(optIdx) {
    const qState = gState.quiz;
    if (!qState || qState.answered) return;
    const q = qState.questions[qState.index];
    if (q.type !== 'choice' && q.type !== 'error') return;
    qState.selectedIdx = optIdx;
    finalizeQuestionOutcome(q, optIdx === q.answer, q.options[optIdx], false);
  }

  function submitOrderAnswer() {
    const qState = gState.quiz;
    if (!qState || qState.answered) return;
    const q = qState.questions[qState.index];
    if (q.type !== 'order') return;
    if (qState.orderedIds.length !== q.shuffledTiles.length) return;
    const tileMap = new Map(q.shuffledTiles.map((it) => [it.id, it.text]));
    const built = qState.orderedIds.map((id) => tileMap.get(id)).join(' ');
    const target = (q.tiles || []).join(' ');
    finalizeQuestionOutcome(q, normalizeText(built) === normalizeText(target), built, false);
  }

  function submitTypeAnswer() {
    const qState = gState.quiz;
    if (!qState || qState.answered) return;
    const q = qState.questions[qState.index];
    if (q.type !== 'type') return;
    const raw = (qState.typedValue || '').trim();
    if (!raw) return;

    const accepted = (q.accepted || []).map((a) => normalizeText(a));
    const userNorm = normalizeText(raw);
    const exactMatch = accepted.includes(userNorm);
    const accentFreeMatch =
      !exactMatch && accepted.some((a) => stripAccents(a) === stripAccents(userNorm));
    finalizeQuestionOutcome(q, exactMatch || accentFreeMatch, raw, accentFreeMatch);
  }

  function advanceQuiz() {
    const qState = gState.quiz;
    if (!qState) return;
    const unit = getUnitById(qState.unitId);
    if (!unit) return;

    if (qState.index < qState.questions.length - 1) {
      qState.index += 1;
      qState.answered = false;
      qState.isCorrect = false;
      qState.accentWarn = false;
      qState.selectedIdx = null;
      qState.orderedIds = [];
      qState.typedValue = '';
      render();
    } else {
      const accuracy = Math.round((qState.correctCount / qState.questions.length) * 100);
      const bonusXp = accuracy >= 60 ? 20 : 10;
      qState.xpEarned += bonusXp;
      qState.accuracy = accuracy;
      window.Storage.recordGrammarQuiz(unit.id, accuracy, qState.xpEarned);
      window.AudioFX.playWin();
      gState.subView = 'result';
      render();
    }
  }

  function renderResult() {
    const root = getRoot();
    const qState = gState.quiz;
    const unit = qState ? getUnitById(qState.unitId) : null;
    if (!root || !unit) {
      gState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const passed = qState.accuracy >= 60;
    const trophy = qState.accuracy >= 90 ? '🏆' : passed ? '🌟' : '💪';

    const missedHtml =
      qState.missed.length > 0
        ? `
        <div class="result-wrong-box">
          <h4>${escapeHtml(t('resultWrongListTitle'))} (${qState.missed.length})</h4>
          <ul class="result-wrong-list">
            ${qState.missed
              .map(
                ({ question }) => `
              <li>
                <div>
                  <strong>${escapeHtml(question.fullNl)}</strong>
                  <span class="wrong-meaning">${escapeHtml(pickText(question.explain))}</span>
                </div>
                <button class="btn-mini-audio" data-gspeak="${escapeHtml(
                  question.fullNl
                )}" type="button">🔊</button>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `
        : `<p class="result-perfect-note">✨ ${escapeHtml(t('resultAllPerfect'))}</p>`;

    root.innerHTML = `
      <div class="game-arena">
        <div class="quiz-card modal-results">
          <div class="result-trophy">${trophy}</div>
          <h2 class="result-title">${escapeHtml(t('grammarQuizDoneTitle'))}</h2>
          <p class="vocab-subtitle" style="margin-bottom:18px;">
            ${unit.icon} ${escapeHtml(pickText(unit.title))} — ${escapeHtml(
      passed ? t('grammarQuizPassNote') : t('grammarQuizRetryNote')
    )}
          </p>

          <div class="result-metrics">
            <div class="result-metric">
              <div class="metric-val">${qState.accuracy}%</div>
              <div class="metric-label">${escapeHtml(t('resultAccuracy'))}</div>
            </div>
            <div class="result-metric">
              <div class="metric-val">x${qState.bestCombo}</div>
              <div class="metric-label">${escapeHtml(t('resultBestCombo'))}</div>
            </div>
            <div class="result-metric">
              <div class="metric-val">+${qState.xpEarned}</div>
              <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
            </div>
          </div>

          ${missedHtml}

          <div class="result-actions">
            <button class="btn btn-primary" id="btn-gres-retake" type="button">↻ ${escapeHtml(
              t('grammarRetakeQuiz')
            )}</button>
            <button class="btn btn-amber" id="btn-gres-lesson" type="button">📖 ${escapeHtml(
              t('grammarReviewLesson')
            )}</button>
            <button class="btn btn-ghost" id="btn-gres-list" type="button">${escapeHtml(
              t('grammarBackList')
            )}</button>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-gspeak]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.gspeak));
    });
    document.getElementById('btn-gres-retake').addEventListener('click', () => startQuiz(unit.id));
    document.getElementById('btn-gres-lesson').addEventListener('click', () => {
      gState.subView = 'lesson';
      render();
    });
    document.getElementById('btn-gres-list').addEventListener('click', () => {
      gState.subView = 'list';
      render();
    });
  }

  function render() {
    if (gState.subView === 'lesson') renderLesson();
    else if (gState.subView === 'quiz') renderQuiz();
    else if (gState.subView === 'result') renderResult();
    else renderList();
  }

  function handleKeydown(e) {
    if (gState.subView !== 'quiz' || !gState.quiz) return;
    const qState = gState.quiz;
    const q = qState.questions && qState.questions[qState.index];
    if (!q) return;

    const tag = e.target && e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
      if (qState.answered && e.key === 'Enter') {
        e.preventDefault();
        advanceQuiz();
      }
      return;
    }

    if (
      !qState.answered &&
      (q.type === 'choice' || q.type === 'error') &&
      ['1', '2', '3', '4'].includes(e.key)
    ) {
      const idx = Number(e.key) - 1;
      if (idx < q.options.length) {
        e.preventDefault();
        submitQuizOption(idx);
      }
    } else if (qState.answered && e.key === 'Enter') {
      e.preventDefault();
      advanceQuiz();
    } else if (qState.answered && e.key.toLowerCase() === 'r') {
      e.preventDefault();
      window.AudioFX.speak(q.fullNl);
    }
  }

  window.GrammarModule = {
    render,
    handleKeydown,
    getUnitQuestions,
    selectSmartQuestions,
    resetToList() {
      gState.subView = 'list';
      render();
    },
  };
})();
