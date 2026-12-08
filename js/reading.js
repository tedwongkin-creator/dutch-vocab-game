(function () {
  const rState = {
    subView: 'list',
    levelFilter: 'all',
    activePassageId: null,
    activeTab: 'read',
    showAllTrans: false,
    openBreakdowns: new Set(),
    cloze: null,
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

  function shuffleArr(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getPassages() {
    return (window.ReadingData && window.ReadingData.PASSAGES) || [];
  }

  function getPassageById(id) {
    return getPassages().find((p) => p.id === id) || null;
  }

  function getRoot() {
    return document.getElementById('reading-root');
  }

  function initClozeState(passage) {
    rState.cloze = {
      passageId: passage.id,
      shuffledOpts: passage.cloze.blanks.map((b) => shuffleArr(b.options)),
      selections: passage.cloze.blanks.map(() => ''),
      graded: false,
      correctCount: 0,
      pct: 0,
      xpEarned: 0,
    };
  }

  function initQuizState(passage) {
    rState.quiz = {
      passageId: passage.id,
      answers: passage.comprehension.map(() => null),
      finished: false,
      correctCount: 0,
      pct: 0,
      xpEarned: 0,
    };
  }

  function openPassage(passageId, tab = 'read') {
    const passage = getPassageById(passageId);
    if (!passage) return;
    rState.activePassageId = passage.id;
    rState.subView = 'detail';
    rState.activeTab = tab;
    rState.showAllTrans = false;
    rState.openBreakdowns = new Set();
    initClozeState(passage);
    initQuizState(passage);
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderList() {
    const root = getRoot();
    if (!root) return;
    const t = window.I18n.t.bind(window.I18n);
    const passages = getPassages();
    const doneCount = window.Storage.getCompletedReadingCount();
    const filtered =
      rState.levelFilter === 'all'
        ? passages
        : passages.filter((p) => p.level === rState.levelFilter);

    const levelBtnsHtml = ['all', 'A1', 'A2', 'B1', 'B2']
      .map((lv) => {
        const key = lv === 'all' ? 'levelAll' : `level${lv}`;
        return `<button class="level-pill ${
          rState.levelFilter === lv ? 'is-active' : ''
        }" data-rlevel="${lv}" type="button">${escapeHtml(t(key))}</button>`;
      })
      .join('');

    const cardsHtml = filtered
      .map((p, idx) => {
        const prog = window.Storage.getReadingProgress(p.id);
        const completed = prog.clozeDone || prog.quizDone;
        return `
          <article class="reading-card ${completed ? 'is-completed' : ''}">
            <div class="grammar-unit-top">
              <div class="grammar-unit-icon-wrap">
                <span class="grammar-unit-icon">${p.icon}</span>
                <span class="badge badge-level">${escapeHtml(p.level)}</span>
                ${
                  prog.clozeDone
                    ? `<span class="badge badge-mastered">📝 ${escapeHtml(
                        t('readingClozeBadge', { score: prog.clozeBest })
                      )}</span>`
                    : ''
                }
                ${
                  prog.quizDone
                    ? `<span class="badge badge-mastered">🔍 ${escapeHtml(
                        t('readingQuizBadge', { score: prog.quizBest })
                      )}</span>`
                    : ''
                }
              </div>
              <span class="grammar-unit-num">#${idx + 1}</span>
            </div>

            <div class="grammar-unit-nl">${escapeHtml(p.nlTitle)}</div>
            <h3 class="grammar-unit-title">${escapeHtml(pickText(p.title))}</h3>
            <p class="grammar-unit-summary">${escapeHtml(pickText(p.summary))}</p>

            <div class="reading-card-meta">
              <span>📖 ${escapeHtml(
                t('readingSentencesCount', { count: p.sentences.length })
              )}</span>
              <span>📝 ${escapeHtml(
                t('readingClozeCount', { count: p.cloze.blanks.length })
              )}</span>
              <span>🔍 ${escapeHtml(
                t('readingQuizCount', { count: p.comprehension.length })
              )}</span>
            </div>

            <div class="grammar-unit-actions">
              <button class="btn btn-primary btn-sm btn-block" data-open-passage="${escapeHtml(
                p.id
              )}" type="button">${escapeHtml(t('readingOpenBtn'))}</button>
            </div>
          </article>
        `;
      })
      .join('');

    root.innerHTML = `
      <div class="vocab-header">
        <div>
          <h1 class="vocab-title">${escapeHtml(t('readingTitle'))}</h1>
          <p class="vocab-subtitle">${escapeHtml(t('readingSubtitle'))}</p>
        </div>
        <span class="pool-badge">📖 ${escapeHtml(
          t('readingCompletedStat', { done: doneCount, total: passages.length })
        )}</span>
      </div>

      <div class="panel grammar-filter-bar">
        <div class="level-row">${levelBtnsHtml}</div>
      </div>

      <div class="grammar-grid">${cardsHtml}</div>
    `;

    root.querySelectorAll('[data-rlevel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rState.levelFilter = btn.dataset.rlevel;
        render();
      });
    });

    root.querySelectorAll('[data-open-passage]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPassage(btn.dataset.openPassage, 'read');
      });
    });
  }

  function renderReadTab(passage) {
    const t = window.I18n.t.bind(window.I18n);
    const fullText = passage.sentences.map((s) => s.text).join(' ');

    const sentencesHtml = passage.sentences
      .map((s, idx) => {
        const isOpen = rState.openBreakdowns.has(idx);
        const interactiveLine = window.ExampleGlossary
          ? window.ExampleGlossary.renderInteractiveExample(s.text, null, {
              uid: `rd_${passage.id}_${idx}`,
              compact: true,
            })
          : `<div class="ex-sentence-line">${escapeHtml(s.text)}</div>`;

        const chunksHtml = (s.chunks || [])
          .map(
            (ch) => `
            <button type="button" class="chunk-chip" data-rspeak="${escapeHtml(
              ch.src
            )}" title="${escapeHtml(t('listenTitle'))}">
              <span class="chunk-src">🔊 ${escapeHtml(ch.src)}</span>
              <span class="chunk-meaning">${escapeHtml(pickText(ch.meaning))}</span>
            </button>
          `
          )
          .join('');

        return `
          <div class="reading-sentence-block ${isOpen ? 'is-breakdown-open' : ''}">
            <div class="reading-sentence-row">
              <div class="reading-sentence-main">
                <span class="reading-sent-num">${idx + 1}</span>
                <div class="reading-sentence-body">${interactiveLine}</div>
              </div>
              <div class="reading-sentence-actions">
                <button type="button" class="btn-mini-audio" data-rspeak="${escapeHtml(
                  s.text
                )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                <button type="button" class="btn-breakdown-toggle ${
                  isOpen ? 'is-open' : ''
                }" data-toggle-bd="${idx}">
                  🔍 ${escapeHtml(
                    isOpen ? t('readingHideBreakdownBtn') : t('readingBreakdownBtn')
                  )}
                </button>
              </div>
            </div>

            ${
              rState.showAllTrans && !isOpen
                ? `<div class="reading-inline-trans">${escapeHtml(pickText(s.trans))}</div>`
                : ''
            }

            ${
              isOpen
                ? `
              <div class="sentence-breakdown-card pop-in">
                <div class="bd-translation">💬 ${escapeHtml(pickText(s.trans))}</div>
                <div class="bd-section-label">${escapeHtml(t('readingBreakdownTitle'))}</div>
                <div class="bd-chunks-grid">${chunksHtml}</div>
                <div class="bd-note">
                  <strong>📘 ${escapeHtml(t('readingNoteLabel'))}:</strong>
                  <span>${escapeHtml(pickText(s.note))}</span>
                </div>
              </div>
            `
                : ''
            }
          </div>
        `;
      })
      .join('');

    return `
      <div class="panel reading-panel">
        <div class="reading-toolbar">
          <div class="reading-toolbar-left">
            <button type="button" class="btn btn-primary btn-sm" id="btn-rd-play-all" data-full-text="${escapeHtml(
              fullText
            )}">🔊 ${escapeHtml(t('readingPlayAll'))}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="btn-rd-stop-audio">⏹ ${escapeHtml(
              t('readingStopAudio')
            )}</button>
          </div>
          <button type="button" class="btn btn-ghost btn-sm ${
            rState.showAllTrans ? 'is-active-soft' : ''
          }" id="btn-rd-toggle-trans">
            🌐 ${escapeHtml(
              rState.showAllTrans ? t('readingHideTrans') : t('readingShowTrans')
            )}
          </button>
        </div>

        <div class="reading-tap-hint">${escapeHtml(t('readingTapHint'))}</div>
        <div class="reading-sentences-list">${sentencesHtml}</div>
      </div>
    `;
  }

  function renderClozeTab(passage) {
    const t = window.I18n.t.bind(window.I18n);
    if (!rState.cloze || rState.cloze.passageId !== passage.id) {
      initClozeState(passage);
    }
    const cs = rState.cloze;
    const { parts, blanks } = passage.cloze;

    let passageHtml = '';
    for (let i = 0; i < parts.length; i++) {
      passageHtml += escapeHtml(parts[i]);
      if (i < blanks.length) {
        const b = blanks[i];
        const chosen = cs.selections[i] || '';
        const opts = cs.shuffledOpts[i] || b.options;
        const isCorrect = cs.graded && chosen === b.answer;
        const isWrong = cs.graded && chosen !== b.answer;
        const selCls = `cloze-select ${isCorrect ? 'is-correct' : ''} ${
          isWrong ? 'is-wrong' : ''
        }`;

        const optsHtml = [
          `<option value="">${escapeHtml(t('readingClozeSelectPh'))}</option>`,
          ...opts.map(
            (opt) =>
              `<option value="${escapeHtml(opt)}" ${
                chosen === opt ? 'selected' : ''
              }>${escapeHtml(opt)}</option>`
          ),
        ].join('');

        passageHtml += `
          <span class="cloze-blank-wrap">
            <span class="cloze-blank-num">${i + 1}</span>
            <select class="${selCls}" data-cloze-idx="${i}" ${cs.graded ? 'disabled' : ''}>
              ${optsHtml}
            </select>
            ${
              isWrong
                ? `<span class="cloze-correction">✓ ${escapeHtml(b.answer)}</span>`
                : ''
            }
          </span>
        `;
      }
    }

    let resultHtml = '';
    if (cs.graded) {
      const passed = cs.pct >= 60;
      const explainsHtml = blanks
        .map((b, i) => {
          const ok = cs.selections[i] === b.answer;
          return `
            <li class="cloze-exp-item ${ok ? 'is-ok' : 'is-bad'}">
              <span class="cloze-exp-badge">${ok ? '✓' : '✗'} #${i + 1}</span>
              <div>
                <strong>${escapeHtml(b.answer)}</strong>
                ${
                  !ok
                    ? `<span class="cloze-exp-yours"> (${escapeHtml(cs.selections[i])})</span>`
                    : ''
                }
                <div class="cloze-exp-text">${escapeHtml(pickText(b.explain))}</div>
              </div>
            </li>
          `;
        })
        .join('');

      resultHtml = `
        <div class="feedback-banner ${passed ? 'is-correct' : 'is-wrong'}" style="margin-top:18px;">
          <div class="feedback-top">
            <div class="feedback-msg">${passed ? '🎉' : '💡'} ${escapeHtml(
        t('readingClozeResult', {
          correct: cs.correctCount,
          total: blanks.length,
          pct: cs.pct,
          xp: cs.xpEarned,
        })
      )}</div>
            <button type="button" class="btn btn-amber btn-sm" id="btn-cloze-reset">↻ ${escapeHtml(
              t('readingClozeReset')
            )}</button>
          </div>
          <div class="grammar-explain-box">
            <div class="grammar-explain-tag" style="margin-bottom:8px;">📘 ${escapeHtml(
              t('readingClozeExplainTitle')
            )}</div>
            <ul class="cloze-explain-list">${explainsHtml}</ul>
          </div>
        </div>
      `;
    }

    return `
      <div class="panel reading-panel">
        <p class="reading-instruction">${escapeHtml(t('readingClozeInstruction'))}</p>
        <div class="cloze-passage-box">${passageHtml}</div>
        ${
          !cs.graded
            ? `<div class="cloze-actions">
                <button type="button" class="btn btn-primary" id="btn-cloze-check">✓ ${escapeHtml(
                  t('readingClozeCheck')
                )}</button>
              </div>`
            : ''
        }
        ${resultHtml}
      </div>
    `;
  }

  function renderQuizTab(passage) {
    const t = window.I18n.t.bind(window.I18n);
    if (!rState.quiz || rState.quiz.passageId !== passage.id) {
      initQuizState(passage);
    }
    const qs = rState.quiz;

    const cardsHtml = passage.comprehension
      .map((item, qIdx) => {
        const chosen = qs.answers[qIdx];
        const answered = chosen !== null;
        const isCorrect = answered && chosen === item.answer;

        const optsHtml = item.options
          .map((opt, oIdx) => {
            let cls = 'quiz-option quiz-option-wide';
            if (answered) {
              if (oIdx === item.answer) cls += ' is-correct';
              else if (oIdx === chosen) cls += ' is-wrong';
              else cls += ' is-dimmed';
            }
            return `
              <button type="button" class="${cls}" data-rquiz-q="${qIdx}" data-rquiz-o="${oIdx}" ${
              answered ? 'disabled' : ''
            }>
                <span class="option-key">${oIdx + 1}</span>
                <span class="option-text">${escapeHtml(pickText(opt))}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="reading-quiz-card">
            <div class="reading-quiz-qhead">
              <span class="reading-sent-num">${qIdx + 1}</span>
              <h3 class="reading-quiz-qtitle">${escapeHtml(pickText(item.prompt))}</h3>
            </div>
            <div class="quiz-options-grid">${optsHtml}</div>
            ${
              answered
                ? `
              <div class="reading-quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}">
                <div class="reading-evidence-row">
                  <span><strong>${isCorrect ? '✓' : '💡'} ${escapeHtml(
                    t('readingEvidenceLabel')
                  )}</strong> “${escapeHtml(item.evidence)}”</span>
                  <button type="button" class="btn-mini-audio" data-rspeak="${escapeHtml(
                    item.evidence
                  )}" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                </div>
                <div class="reading-quiz-explain">${escapeHtml(pickText(item.explain))}</div>
              </div>
            `
                : ''
            }
          </div>
        `;
      })
      .join('');

    const summaryHtml = qs.finished
      ? `
        <div class="feedback-banner ${qs.pct >= 60 ? 'is-correct' : 'is-wrong'}" style="margin-top:16px;">
          <div class="feedback-top">
            <div class="feedback-msg">🏆 ${escapeHtml(t('readingQuizScoreTitle'))} — ${escapeHtml(
        t('readingQuizSummary', {
          correct: qs.correctCount,
          total: passage.comprehension.length,
          pct: qs.pct,
          xp: qs.xpEarned,
        })
      )}</div>
            <button type="button" class="btn btn-amber btn-sm" id="btn-rquiz-retry">↻ ${escapeHtml(
              t('readingQuizRetry')
            )}</button>
          </div>
        </div>
      `
      : '';

    return `
      <div class="panel reading-panel">
        <p class="reading-instruction">${escapeHtml(t('readingQuizInstruction'))}</p>
        <div class="reading-quiz-list">${cardsHtml}</div>
        ${summaryHtml}
      </div>
    `;
  }

  function renderDetail() {
    const root = getRoot();
    const passage = getPassageById(rState.activePassageId);
    if (!root || !passage) {
      rState.subView = 'list';
      renderList();
      return;
    }

    const t = window.I18n.t.bind(window.I18n);
    const prog = window.Storage.getReadingProgress(passage.id);

    let tabBody = '';
    if (rState.activeTab === 'cloze') tabBody = renderClozeTab(passage);
    else if (rState.activeTab === 'quiz') tabBody = renderQuizTab(passage);
    else tabBody = renderReadTab(passage);

    root.innerHTML = `
      <div class="grammar-nav-bar">
        <button class="btn btn-ghost" id="btn-rd-back" type="button">← ${escapeHtml(
          t('readingBackList')
        )}</button>
        <div class="reading-prog-pills">
          ${
            prog.clozeDone
              ? `<span class="badge badge-mastered">📝 ${escapeHtml(
                  t('readingClozeBadge', { score: prog.clozeBest })
                )}</span>`
              : ''
          }
          ${
            prog.quizDone
              ? `<span class="badge badge-mastered">🔍 ${escapeHtml(
                  t('readingQuizBadge', { score: prog.quizBest })
                )}</span>`
              : ''
          }
        </div>
      </div>

      <div class="grammar-lesson-hero reading-hero">
        <div class="grammar-lesson-badges">
          <span class="grammar-hero-icon">${passage.icon}</span>
          <span class="badge badge-level">${escapeHtml(passage.level)}</span>
          <span class="grammar-hero-nl">${escapeHtml(passage.nlTitle)}</span>
        </div>
        <h1 class="grammar-lesson-title">${escapeHtml(pickText(passage.title))}</h1>
        <p class="grammar-lesson-summary">${escapeHtml(pickText(passage.summary))}</p>

        <div class="reading-mode-tabs" role="tablist">
          <button type="button" class="reading-tab-btn ${
            rState.activeTab === 'read' ? 'is-active' : ''
          }" data-rtab="read">${escapeHtml(t('readingReadTab'))}</button>
          <button type="button" class="reading-tab-btn ${
            rState.activeTab === 'cloze' ? 'is-active' : ''
          }" data-rtab="cloze">${escapeHtml(t('readingClozeTab'))}</button>
          <button type="button" class="reading-tab-btn ${
            rState.activeTab === 'quiz' ? 'is-active' : ''
          }" data-rtab="quiz">${escapeHtml(t('readingQuizTab'))}</button>
        </div>
      </div>

      ${tabBody}
    `;

    document.getElementById('btn-rd-back').addEventListener('click', () => {
      if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
      rState.subView = 'list';
      render();
    });

    root.querySelectorAll('[data-rtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        rState.activeTab = btn.dataset.rtab;
        renderDetail();
      });
    });

    root.querySelectorAll('[data-rspeak]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.rspeak));
    });

    const playAllBtn = document.getElementById('btn-rd-play-all');
    if (playAllBtn) {
      playAllBtn.addEventListener('click', () => window.AudioFX.speak(playAllBtn.dataset.fullText));
    }

    const stopBtn = document.getElementById('btn-rd-stop-audio');
    if (stopBtn) {
      stopBtn.addEventListener('click', () => {
        if (window.AudioFX && window.AudioFX.stopSpeech) window.AudioFX.stopSpeech();
      });
    }

    const transBtn = document.getElementById('btn-rd-toggle-trans');
    if (transBtn) {
      transBtn.addEventListener('click', () => {
        rState.showAllTrans = !rState.showAllTrans;
        renderDetail();
      });
    }

    root.querySelectorAll('[data-toggle-bd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.toggleBd);
        if (rState.openBreakdowns.has(idx)) rState.openBreakdowns.delete(idx);
        else rState.openBreakdowns.add(idx);
        renderDetail();
      });
    });

    root.querySelectorAll('[data-cloze-idx]').forEach((sel) => {
      sel.addEventListener('change', (e) => {
        const idx = Number(sel.dataset.clozeIdx);
        rState.cloze.selections[idx] = e.target.value;
      });
    });

    const checkClozeBtn = document.getElementById('btn-cloze-check');
    if (checkClozeBtn) {
      checkClozeBtn.addEventListener('click', () => {
        const cs = rState.cloze;
        const blanks = passage.cloze.blanks;
        if (cs.selections.some((s) => !s)) {
          const toast = document.getElementById('toast');
          if (toast) {
            toast.textContent = t('readingClozeNeedAll');
            toast.classList.add('is-visible');
            setTimeout(() => toast.classList.remove('is-visible'), 2400);
          }
          return;
        }
        let correct = 0;
        for (let i = 0; i < blanks.length; i++) {
          if (cs.selections[i] === blanks[i].answer) correct += 1;
        }
        const pct = Math.round((correct / blanks.length) * 100);
        const xp = correct * 8 + (pct >= 80 ? 15 : 5);
        cs.graded = true;
        cs.correctCount = correct;
        cs.pct = pct;
        cs.xpEarned = xp;
        window.Storage.recordReadingProgress(passage.id, 'cloze', pct, xp);
        if (pct >= 60) window.AudioFX.playWin();
        else window.AudioFX.playWrong();
        renderDetail();
      });
    }

    const resetClozeBtn = document.getElementById('btn-cloze-reset');
    if (resetClozeBtn) {
      resetClozeBtn.addEventListener('click', () => {
        initClozeState(passage);
        renderDetail();
      });
    }

    root.querySelectorAll('[data-rquiz-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qIdx = Number(btn.dataset.rquizQ);
        const oIdx = Number(btn.dataset.rquizO);
        const qs = rState.quiz;
        if (qs.answers[qIdx] !== null) return;
        qs.answers[qIdx] = oIdx;
        const ok = oIdx === passage.comprehension[qIdx].answer;
        if (ok) window.AudioFX.playCorrect(1);
        else window.AudioFX.playWrong();

        if (qs.answers.every((a) => a !== null) && !qs.finished) {
          let correct = 0;
          for (let i = 0; i < passage.comprehension.length; i++) {
            if (qs.answers[i] === passage.comprehension[i].answer) correct += 1;
          }
          const pct = Math.round((correct / passage.comprehension.length) * 100);
          const xp = correct * 10 + (pct >= 75 ? 15 : 5);
          qs.finished = true;
          qs.correctCount = correct;
          qs.pct = pct;
          qs.xpEarned = xp;
          window.Storage.recordReadingProgress(passage.id, 'quiz', pct, xp);
          if (pct >= 60) window.AudioFX.playWin();
        }
        renderDetail();
      });
    });

    const retryQuizBtn = document.getElementById('btn-rquiz-retry');
    if (retryQuizBtn) {
      retryQuizBtn.addEventListener('click', () => {
        initQuizState(passage);
        renderDetail();
      });
    }
  }

  function render() {
    if (rState.subView === 'detail') renderDetail();
    else renderList();
  }

  window.ReadingModule = {
    render,
    resetToList() {
      rState.subView = 'list';
      render();
    },
  };
})();
