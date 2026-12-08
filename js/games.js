(function () {
  const ACCENT_KEYS = ['é', 'ë', 'ï', 'ö', 'ü', 'á', 'ó'];

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripAccents(str) {
    return str
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[¿¡?!.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function normalizeExact(str) {
    return str
      .replace(/[¿¡?!.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  function stripLeadingArticle(str) {
    return str.replace(/^(de|het|een)\s+/i, '').trim();
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function pickDistractors(targetWord, allWords, count = 3) {
    const sameCat = shuffle(
      allWords.filter(
        (w) =>
          w.id !== targetWord.id &&
          w.category === targetWord.category &&
          w.nl !== targetWord.nl &&
          w.en !== targetWord.en
      )
    );
    const others = shuffle(
      allWords.filter(
        (w) =>
          w.id !== targetWord.id &&
          w.category !== targetWord.category &&
          w.nl !== targetWord.nl &&
          w.en !== targetWord.en
      )
    );
    const picked = [];
    const seenNl = new Set([targetWord.nl.toLowerCase()]);
    for (const candidate of [...sameCat, ...others]) {
      if (picked.length >= count) break;
      const key = candidate.nl.toLowerCase();
      if (!seenNl.has(key)) {
        seenNl.add(key);
        picked.push(candidate);
      }
    }
    return picked;
  }

  let session = null;
  let matchTimerInterval = null;
  let onCompleteCallback = null;

  function clearTimers() {
    if (matchTimerInterval) {
      clearInterval(matchTimerInterval);
      matchTimerInterval = null;
    }
  }

  function getContainer() {
    return document.getElementById('game-arena');
  }

  function getHudContainer() {
    return document.getElementById('game-hud');
  }

  function buildHintMask(nlWord, revealLevel) {
    // Always show spaces and punctuation; reveal progressively more letters
    const chars = Array.from(nlWord);
    const letterIndices = [];
    chars.forEach((ch, idx) => {
      if (/[a-zA-ZéëïöüáóÉËÏÖÜÁÓ]/.test(ch)) {
        letterIndices.push(idx);
      }
    });
    const toReveal = Math.min(
      letterIndices.length,
      Math.max(1, Math.ceil((letterIndices.length * revealLevel) / 3))
    );
    const revealedSet = new Set();
    // Always reveal first letter, then evenly spaced letters
    for (let i = 0; i < toReveal; i++) {
      const pos = Math.floor((i * letterIndices.length) / toReveal);
      revealedSet.add(letterIndices[pos]);
    }
    return chars
      .map((ch, idx) => {
        if (!/[a-zA-ZéëïöüáóÉËÏÖÜÁÓ]/.test(ch)) return ch;
        return revealedSet.has(idx) ? ch : '_';
      })
      .join(' ');
  }

  // ==================== HUD RENDERING ====================
  function renderHud() {
    const hud = getHudContainer();
    if (!hud || !session) return;
    const t = window.I18n.t.bind(window.I18n);

    if (session.mode === 'flashcards') {
      const current = session.index + 1;
      const total = session.words.length;
      const pct = Math.round((current / total) * 100);
      hud.innerHTML = `
        <div class="hud-row">
          <span class="hud-chip">${escapeHtml(t('modeFlashTitle'))} · ${escapeHtml(
        t('progressLabel', { current, total })
      )}</span>
          <span class="hud-chip hud-chip-xp">⭐ ${session.xpEarned} XP</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    } else if (session.mode === 'quiz' || session.mode === 'type' || session.mode === 'level-exam') {
      const current = Math.min(session.index + 1, session.questions.length);
      const total = session.questions.length;
      const pct = Math.round(((session.index + (session.answered ? 1 : 0)) / total) * 100);
      const headerLabel =
        session.mode === 'level-exam'
          ? t('examHudTitle', { level: session.examLevel })
          : t(session.mode === 'quiz' ? 'modeQuizTitle' : 'modeTypeTitle');
      const comboHtml =
        session.combo >= 2
          ? `<span class="hud-chip hud-chip-combo pop-in">🔥 ${escapeHtml(
              t('comboBadge', { combo: session.combo })
            )}</span>`
          : '';
      hud.innerHTML = `
        <div class="hud-row">
          <span class="hud-chip">${escapeHtml(headerLabel)} · ${escapeHtml(
        t('progressLabel', { current, total })
      )}</span>
          <div class="hud-right-chips">
            ${comboHtml}
            <span class="hud-chip hud-chip-xp">⭐ ${session.xpEarned} XP</span>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    } else if (session.mode === 'match') {
      const pairsLeft = session.totalPairs - session.matchedIds.size;
      const pct = Math.round((session.matchedIds.size / session.totalPairs) * 100);
      hud.innerHTML = `
        <div class="hud-row">
          <span class="hud-chip">${escapeHtml(t('modeMatchTitle'))} · ${escapeHtml(
        t('pairsLeftLabel')
      )}: <strong>${pairsLeft}</strong></span>
          <div class="hud-right-chips">
            <span class="hud-chip" id="match-timer-chip">⏱ ${formatDuration(
              session.elapsedSeconds
            )}</span>
            <span class="hud-chip">${escapeHtml(t('mistakesLabel'))}: <strong>${
        session.mistakes
      }</strong></span>
          </div>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      `;
    }
  }

  // ==================== FLASHCARDS MODE ====================
  function renderFlashcards() {
    const container = getContainer();
    const t = window.I18n.t.bind(window.I18n);
    const rate = window.Storage.getSpeechRate();
    const word = session.words[session.index];
    const meaning = window.I18n.getWordMeaning(word);
    const exTrans = window.I18n.getWordExampleTranslation(word);
    const posLabel = window.I18n.getPosLabel(word.pos);
    const isLast = session.index === session.words.length - 1;
    const status = session.decisions[word.id]; // 'mastered' | 'review' | undefined
    const interactiveExHtml =
      word.exampleNl && window.ExampleGlossary
        ? window.ExampleGlossary.renderInteractiveExample(word.exampleNl, word, {
            uid: `fc_${word.id}_${session.index}`,
          })
        : `<div class="example-nl">${escapeHtml(word.exampleNl)}</div>`;

    container.innerHTML = `
      <div class="flashcard-stage">
        <div class="flashcard-scene">
          <div class="flashcard ${session.flipped ? 'is-flipped' : ''}" id="flashcard-el" tabindex="0" role="button">
            <div class="flashcard-face flashcard-front">
              <div class="card-badges">
                <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
                <span class="badge badge-level">${escapeHtml(word.level)}</span>
                ${
                  status === 'mastered'
                    ? `<span class="badge badge-mastered">✓ ${escapeHtml(t('vocabMasteredTag'))}</span>`
                    : status === 'review'
                    ? `<span class="badge badge-review">↻ ${escapeHtml(t('vocabReviewTag'))}</span>`
                    : ''
                }
              </div>
              <div class="flashcard-word">${escapeHtml(word.nl)}</div>
              ${word.pron ? `<div class="word-pron-pill">🗣️ ${escapeHtml(word.pron)}</div>` : ''}
              <div class="flashcard-audio-row">
                <button class="btn-icon-pill" id="fc-speak-btn" type="button">
                  🔊 ${escapeHtml(t('listenBtn', { rate }))}
                </button>
                <button class="btn-icon-pill btn-icon-subtle" id="fc-speak-slow-btn" type="button">
                  🐢 ${escapeHtml(t('listenSlowBtn'))}
                </button>
              </div>
              <div class="flashcard-hint">${escapeHtml(t('flashTapHint'))}</div>
            </div>

            <div class="flashcard-face flashcard-back">
              <div class="card-badges">
                <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
                <span class="badge badge-level">${escapeHtml(word.level)}</span>
              </div>
              <div class="flashcard-back-nl">${escapeHtml(word.nl)}</div>
              <div class="flashcard-meaning">${escapeHtml(meaning)}</div>
              ${
                window.I18n.getWordWarning && window.I18n.getWordWarning(word)
                  ? `<div class="word-warning-box">⚠️ ${escapeHtml(window.I18n.getWordWarning(word))}</div>`
                  : ''
              }
              ${
                word.exampleNl
                  ? `
                <div class="flashcard-example">
                  <div class="example-header">
                    <span>${escapeHtml(t('flashExampleLabel'))}</span>
                    <button class="btn-mini-audio" id="fc-speak-ex-btn" type="button" title="${escapeHtml(
                      t('listenTitle')
                    )}">🔊</button>
                  </div>
                  ${interactiveExHtml}
                  ${exTrans ? `<div class="example-trans">${escapeHtml(exTrans)}</div>` : ''}
                </div>
              `
                  : ''
              }
            </div>
          </div>
        </div>

        <div class="flashcard-actions">
          <button class="btn btn-outline-danger" id="fc-review-btn" type="button">
            ↻ ${escapeHtml(t('flashNeedReview'))}
          </button>
          <button class="btn btn-success" id="fc-know-btn" type="button">
            ✓ ${escapeHtml(t('flashKnowIt'))}
          </button>
        </div>

        <div class="flashcard-nav">
          <button class="btn btn-ghost" id="fc-prev-btn" type="button" ${
            session.index === 0 ? 'disabled' : ''
          }>← ${escapeHtml(t('flashPrev'))}</button>
          <button class="btn btn-primary" id="fc-next-btn" type="button">
            ${escapeHtml(isLast ? t('flashFinish') : t('flashNext'))} →
          </button>
        </div>

        <p class="shortcut-note">${escapeHtml(t('shortcutFlash'))}</p>
      </div>
    `;

    const cardEl = document.getElementById('flashcard-el');
    cardEl.addEventListener('click', (e) => {
      if (e.target.closest('button, .interactive-example')) return;
      toggleFlip();
    });

    document.getElementById('fc-speak-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      window.AudioFX.speak(word.nl);
    });

    document.getElementById('fc-speak-slow-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      window.AudioFX.speak(word.nl, { slower: true });
    });

    const exBtn = document.getElementById('fc-speak-ex-btn');
    if (exBtn) {
      exBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.AudioFX.speak(word.exampleNl);
      });
    }

    document.getElementById('fc-review-btn').addEventListener('click', () => {
      session.decisions[word.id] = 'review';
      window.Storage.markNeedsReview(word.id);
      if (!session.wrongWords.some((w) => w.id === word.id)) {
        session.wrongWords.push(word);
      }
      window.AudioFX.playFlip();
      advanceFlashcard();
    });

    document.getElementById('fc-know-btn').addEventListener('click', () => {
      const alreadyMastered = session.decisions[word.id] === 'mastered';
      session.decisions[word.id] = 'mastered';
      session.wrongWords = session.wrongWords.filter((w) => w.id !== word.id);
      window.Storage.setWordMastered(word.id, true);
      if (!alreadyMastered) {
        session.xpEarned += 5;
        session.masteredCount += 1;
        window.Storage.addXp(5);
      }
      window.AudioFX.playCorrect(1);
      advanceFlashcard();
    });

    document.getElementById('fc-prev-btn').addEventListener('click', () => {
      if (session.index > 0) {
        session.index -= 1;
        session.flipped = false;
        render();
      }
    });

    document.getElementById('fc-next-btn').addEventListener('click', () => {
      advanceFlashcard();
    });
  }

  function toggleFlip() {
    if (!session || session.mode !== 'flashcards') return;
    session.flipped = !session.flipped;
    window.AudioFX.playFlip();
    const el = document.getElementById('flashcard-el');
    if (el) el.classList.toggle('is-flipped', session.flipped);
  }

  function advanceFlashcard() {
    if (session.index < session.words.length - 1) {
      session.index += 1;
      session.flipped = false;
      render();
    } else {
      finishSession();
    }
  }

  // ==================== QUIZ MODE ====================
  function renderQuiz() {
    const container = getContainer();
    const t = window.I18n.t.bind(window.I18n);
    const rate = window.Storage.getSpeechRate();
    const q = session.questions[session.index];
    const word = q.target;
    const dir = session.direction; // 'nl-to-target' | 'target-to-nl' | 'listening'
    const posLabel = window.I18n.getPosLabel(word.pos);

    let promptLabel = t('quizPromptNlToTarget');
    if (dir === 'target-to-nl') promptLabel = t('quizPromptTargetToNl');
    if (dir === 'listening') promptLabel = t('quizPromptListen');

    let questionBodyHtml = '';
    if (dir === 'nl-to-target') {
      questionBodyHtml = `
        <div class="quiz-main-word">${escapeHtml(word.nl)}</div>
        <div class="quiz-audio-controls">
          <button class="btn-icon-pill" id="quiz-speak-btn" type="button">🔊 ${escapeHtml(
            t('listenBtn', { rate })
          )}</button>
          <button class="btn-icon-pill btn-icon-subtle" id="quiz-speak-slow-btn" type="button">🐢 ${escapeHtml(
            t('listenSlowBtn')
          )}</button>
        </div>
      `;
    } else if (dir === 'target-to-nl') {
      questionBodyHtml = `
        <div class="quiz-main-word quiz-main-meaning">${escapeHtml(
          window.I18n.getWordMeaning(word)
        )}</div>
      `;
    } else {
      questionBodyHtml = `
        <div class="quiz-listen-hero">
          <button class="btn-listen-big" id="quiz-speak-btn" type="button">
            <span class="listen-wave">🔊</span>
            <span>${escapeHtml(t('quizListenBig'))} (${rate}x)</span>
          </button>
          <button class="btn-icon-pill btn-icon-subtle" id="quiz-speak-slow-btn" type="button">🐢 ${escapeHtml(
            t('listenSlowBtn')
          )}</button>
          ${
            session.answered
              ? `<div class="quiz-listen-reveal">${escapeHtml(word.nl)}</div>`
              : ''
          }
        </div>
      `;
    }

    const optionsHtml = q.options
      .map((optWord, idx) => {
        const label =
          dir === 'target-to-nl' ? optWord.es : window.I18n.getWordMeaning(optWord);
        let cls = 'quiz-option';
        if (session.answered) {
          if (optWord.id === word.id) {
            cls += ' is-correct';
          } else if (session.selectedOptionId === optWord.id) {
            cls += ' is-wrong';
          } else {
            cls += ' is-dimmed';
          }
        }
        return `
          <button class="${cls}" data-opt-id="${escapeHtml(optWord.id)}" data-idx="${idx}" type="button" ${
          session.answered ? 'disabled' : ''
        }>
            <span class="option-key">${idx + 1}</span>
            <span class="option-text">${escapeHtml(label)}</span>
          </button>
        `;
      })
      .join('');

    let feedbackHtml = '';
    if (session.answered && session.feedback) {
      const fb = session.feedback;
      const correctDisplay =
        dir === 'target-to-nl'
          ? word.nl
          : `${word.nl} — ${window.I18n.getWordMeaning(word)}`;
      const msg = fb.isCorrect
        ? t('quizCorrectMsg', { xp: fb.xp })
        : t('quizWrongMsg', { answer: correctDisplay });
      const exTrans = window.I18n.getWordExampleTranslation(word);
      const isLast = session.index === session.questions.length - 1;

      const interactiveQuizEx =
        word.exampleNl && window.ExampleGlossary
          ? window.ExampleGlossary.renderInteractiveExample(word.exampleNl, word, {
              uid: `qz_${word.id}_${session.index}`,
            })
          : `<div class="example-nl">${escapeHtml(word.exampleNl)}</div>`;

      feedbackHtml = `
        <div class="feedback-banner ${fb.isCorrect ? 'is-correct' : 'is-wrong'}">
          <div class="feedback-top">
            <div class="feedback-msg">${fb.isCorrect ? '🎉' : '💡'} ${escapeHtml(msg)}</div>
            <button class="btn btn-primary" id="quiz-next-btn" type="button">
              ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
            </button>
          </div>
          ${
            word.exampleNl
              ? `
            <div class="feedback-example">
              <button class="btn-mini-audio" id="quiz-speak-ex-btn" type="button" title="${escapeHtml(
                t('listenTitle')
              )}">🔊</button>
              <div class="feedback-example-body">
                ${interactiveQuizEx}
                ${exTrans ? `<div class="example-trans">${escapeHtml(exTrans)}</div>` : ''}
              </div>
            </div>
          `
              : ''
          }
        </div>
      `;
    }

    container.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
          <span class="badge badge-level">${escapeHtml(word.level)}</span>
        </div>
        <p class="quiz-prompt">${escapeHtml(promptLabel)}</p>
        ${questionBodyHtml}
        <div class="quiz-options-grid">
          ${optionsHtml}
        </div>
        ${feedbackHtml}
        <p class="shortcut-note">${escapeHtml(t('shortcutQuiz'))}</p>
      </div>
    `;

    const speakBtn = document.getElementById('quiz-speak-btn');
    if (speakBtn) {
      speakBtn.addEventListener('click', () => window.AudioFX.speak(word.nl));
    }
    const slowBtn = document.getElementById('quiz-speak-slow-btn');
    if (slowBtn) {
      slowBtn.addEventListener('click', () => window.AudioFX.speak(word.nl, { slower: true }));
    }
    const exBtn = document.getElementById('quiz-speak-ex-btn');
    if (exBtn) {
      exBtn.addEventListener('click', () => window.AudioFX.speak(word.exampleNl));
    }

    container.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        submitQuizOption(btn.dataset.optId);
      });
    });

    const nextBtn = document.getElementById('quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', advanceQuiz);
    }
  }

  function submitQuizOption(optId) {
    if (!session || session.mode !== 'quiz' || session.answered) return;
    const q = session.questions[session.index];
    const word = q.target;
    const isCorrect = optId === word.id;

    session.answered = true;
    session.selectedOptionId = optId;

    let xp = 0;
    if (isCorrect) {
      session.combo += 1;
      session.bestCombo = Math.max(session.bestCombo, session.combo);
      session.correctCount += 1;
      xp = 10 + Math.min(session.combo - 1, 5) * 2;
      session.xpEarned += xp;
      window.AudioFX.playCorrect(session.combo);
    } else {
      session.combo = 0;
      if (!session.wrongWords.some((w) => w.id === word.id)) {
        session.wrongWords.push(word);
      }
      window.AudioFX.playWrong();
    }

    window.Storage.recordAnswer(word.id, isCorrect, xp);
    session.feedback = { isCorrect, xp };

    // Speak Spanish word on target-to-nl so learner hears pronunciation
    if (session.direction === 'target-to-nl') {
      window.AudioFX.speak(word.nl);
    }

    render();
  }

  function advanceQuiz() {
    if (!session || session.mode !== 'quiz') return;
    if (session.index < session.questions.length - 1) {
      session.index += 1;
      session.answered = false;
      session.selectedOptionId = null;
      session.feedback = null;
      render();
      if (session.direction === 'listening') {
        const q = session.questions[session.index];
        setTimeout(() => window.AudioFX.speak(q.target.nl), 180);
      }
    } else {
      finishSession();
    }
  }

  // ==================== MATCHING MODE ====================
  function renderMatch() {
    const container = getContainer();
    const t = window.I18n.t.bind(window.I18n);

    const leftTiles = session.leftOrder
      .map((word) => {
        const matched = session.matchedIds.has(word.id);
        const selected = session.selectedLeftId === word.id;
        const wrong = session.wrongFlashLeft === word.id;
        return `
          <button
            class="match-tile ${matched ? 'is-matched' : ''} ${selected ? 'is-selected' : ''} ${
          wrong ? 'is-wrong-flash' : ''
        }"
            data-side="left"
            data-word-id="${escapeHtml(word.id)}"
            type="button"
            ${matched ? 'disabled' : ''}
          >
            <span class="match-tile-text">${escapeHtml(word.nl)}</span>
            <span class="match-audio-tag" data-speak="${escapeHtml(word.nl)}" title="${escapeHtml(
          t('listenTitle')
        )}">🔊</span>
          </button>
        `;
      })
      .join('');

    const rightTiles = session.rightOrder
      .map((word) => {
        const matched = session.matchedIds.has(word.id);
        const selected = session.selectedRightId === word.id;
        const wrong = session.wrongFlashRight === word.id;
        return `
          <button
            class="match-tile match-tile-target ${matched ? 'is-matched' : ''} ${
          selected ? 'is-selected' : ''
        } ${wrong ? 'is-wrong-flash' : ''}"
            data-side="right"
            data-word-id="${escapeHtml(word.id)}"
            type="button"
            ${matched ? 'disabled' : ''}
          >
            <span class="match-tile-text">${escapeHtml(window.I18n.getWordMeaning(word))}</span>
          </button>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="match-board-wrap">
        <p class="match-instruction">${escapeHtml(t('matchInstruction'))}</p>
        <div class="match-columns">
          <div class="match-col">
            <div class="match-col-header">${escapeHtml(t('matchLeftHeader'))}</div>
            <div class="match-col-list">${leftTiles}</div>
          </div>
          <div class="match-col">
            <div class="match-col-header">${escapeHtml(t('matchRightHeader'))}</div>
            <div class="match-col-list">${rightTiles}</div>
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('.match-tile').forEach((tile) => {
      tile.addEventListener('click', (e) => {
        const audioTag = e.target.closest('.match-audio-tag');
        if (audioTag) {
          e.stopPropagation();
          window.AudioFX.speak(audioTag.dataset.speak);
          return;
        }
        handleMatchClick(tile.dataset.side, tile.dataset.wordId);
      });
    });
  }

  function handleMatchClick(side, wordId) {
    if (!session || session.mode !== 'match' || session.matchedIds.has(wordId)) return;

    if (side === 'left') {
      const w = session.wordMap[wordId];
      if (w) window.AudioFX.speak(w.nl);
      session.selectedLeftId = session.selectedLeftId === wordId ? null : wordId;
    } else {
      session.selectedRightId = session.selectedRightId === wordId ? null : wordId;
    }

    if (session.selectedLeftId && session.selectedRightId) {
      const leftId = session.selectedLeftId;
      const rightId = session.selectedRightId;

      if (leftId === rightId) {
        session.matchedIds.add(leftId);
        session.selectedLeftId = null;
        session.selectedRightId = null;
        session.xpEarned += 10;
        window.Storage.recordAnswer(leftId, true, 10);
        window.AudioFX.playMatch();
        render();

        if (session.matchedIds.size === session.totalPairs) {
          clearTimers();
          setTimeout(() => finishSession(), 420);
        }
      } else {
        session.mistakes += 1;
        session.wrongFlashLeft = leftId;
        session.wrongFlashRight = rightId;
        session.selectedLeftId = null;
        session.selectedRightId = null;
        const leftWord = session.wordMap[leftId];
        if (leftWord && !session.wrongWords.some((w) => w.id === leftWord.id)) {
          session.wrongWords.push(leftWord);
        }
        window.Storage.recordAnswer(leftId, false, 0);
        window.AudioFX.playWrong();
        render();

        setTimeout(() => {
          if (session && session.mode === 'match') {
            session.wrongFlashLeft = null;
            session.wrongFlashRight = null;
            render();
          }
        }, 420);
      }
    } else {
      render();
    }
  }

  // ==================== TYPING / SPELLING MODE ====================
  function renderTyping() {
    const container = getContainer();
    const t = window.I18n.t.bind(window.I18n);
    const rate = window.Storage.getSpeechRate();
    const word = session.questions[session.index];
    const meaning = window.I18n.getWordMeaning(word);
    const posLabel = window.I18n.getPosLabel(word.pos);
    const exTrans = window.I18n.getWordExampleTranslation(word);

    const hintHtml =
      session.hintLevel > 0
        ? `<div class="type-hint-box">${escapeHtml(buildHintMask(word.nl, session.hintLevel))}</div>`
        : '';

    const accentButtonsHtml = ACCENT_KEYS.map(
      (ch) =>
        `<button class="accent-key" type="button" data-char="${ch}" ${
          session.answered ? 'disabled' : ''
        }>${ch}</button>`
    ).join('');

    let feedbackHtml = '';
    if (session.answered && session.feedback) {
      const fb = session.feedback;
      let cls = 'is-wrong';
      let icon = '💡';
      let msg = '';

      if (fb.status === 'exact') {
        cls = 'is-correct';
        icon = '🎉';
        msg = t('typeCorrectExact', { xp: fb.xp });
      } else if (fb.status === 'accent') {
        cls = 'is-warn';
        icon = '✨';
        msg = t('typeCorrectAccent', { answer: word.nl, xp: fb.xp });
      } else if (fb.status === 'article') {
        cls = 'is-correct';
        icon = '👍';
        msg = t('typeCorrectArticle', { answer: word.nl, xp: fb.xp });
      } else if (fb.status === 'skipped') {
        cls = 'is-wrong';
        icon = '👀';
        msg = t('typeSkipped', { answer: word.nl });
      } else {
        cls = 'is-wrong';
        icon = '💡';
        msg = t('typeWrong', { answer: word.nl });
      }

      const isLast = session.index === session.questions.length - 1;
      const interactiveTypeEx =
        word.exampleNl && window.ExampleGlossary
          ? window.ExampleGlossary.renderInteractiveExample(word.exampleNl, word, {
              uid: `tp_${word.id}_${session.index}`,
            })
          : `<div class="example-nl">${escapeHtml(word.exampleNl)}</div>`;

      feedbackHtml = `
        <div class="feedback-banner ${cls}">
          <div class="feedback-top">
            <div class="feedback-msg">${icon} ${escapeHtml(msg)}</div>
            <button class="btn btn-primary" id="type-next-btn" type="button">
              ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
            </button>
          </div>
          ${
            word.exampleNl
              ? `
            <div class="feedback-example">
              <button class="btn-mini-audio" id="type-speak-ex-btn" type="button" title="${escapeHtml(
                t('listenTitle')
              )}">🔊</button>
              <div class="feedback-example-body">
                ${interactiveTypeEx}
                ${exTrans ? `<div class="example-trans">${escapeHtml(exTrans)}</div>` : ''}
              </div>
            </div>
          `
              : ''
          }
        </div>
      `;
    }

    container.innerHTML = `
      <div class="type-card">
        <div class="quiz-meta">
          <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
          <span class="badge badge-level">${escapeHtml(word.level)}</span>
        </div>
        <p class="quiz-prompt">${escapeHtml(t('typePrompt'))}</p>
        <div class="type-meaning">${escapeHtml(meaning)}</div>
        <div class="quiz-audio-controls">
          <button class="btn-icon-pill" id="type-speak-btn" type="button">🔊 ${escapeHtml(
            t('listenBtn', { rate })
          )}</button>
          <button class="btn-icon-pill btn-icon-subtle" id="type-speak-slow-btn" type="button">🐢 ${escapeHtml(
            t('listenSlowBtn')
          )}</button>
        </div>

        ${hintHtml}

        <form class="type-form" id="type-form" autocomplete="off">
          <input
            type="text"
            id="type-input"
            class="type-input"
            placeholder="${escapeHtml(t('typePlaceholder'))}"
            value="${escapeHtml(session.draftInput || '')}"
            autocapitalize="none"
            autocomplete="off"
            spellcheck="false"
            ${session.answered ? 'disabled' : ''}
          />
          <button class="btn btn-primary" type="submit" ${session.answered ? 'disabled' : ''}>
            ${escapeHtml(t('typeSubmit'))}
          </button>
        </form>

        <div class="accent-toolbar">
          <span class="accent-label">${escapeHtml(t('typeAccentBarLabel'))}</span>
          <div class="accent-keys">${accentButtonsHtml}</div>
        </div>

        ${
          !session.answered
            ? `
          <div class="type-secondary-actions">
            <button class="btn btn-ghost" id="type-hint-btn" type="button" ${
              session.hintLevel >= 3 ? 'disabled' : ''
            }>💡 ${escapeHtml(t('typeHintBtn'))}</button>
            <button class="btn btn-ghost" id="type-skip-btn" type="button">👀 ${escapeHtml(
              t('typeSkipBtn')
            )}</button>
          </div>
        `
            : ''
        }

        ${feedbackHtml}
        <p class="shortcut-note">${escapeHtml(t('shortcutType'))}</p>
      </div>
    `;

    const inputEl = document.getElementById('type-input');
    if (inputEl && !session.answered) {
      inputEl.focus();
      const len = inputEl.value.length;
      inputEl.setSelectionRange(len, len);
      inputEl.addEventListener('input', () => {
        session.draftInput = inputEl.value;
      });
    }

    document.getElementById('type-speak-btn').addEventListener('click', () => {
      window.AudioFX.speak(word.nl);
    });
    document.getElementById('type-speak-slow-btn').addEventListener('click', () => {
      window.AudioFX.speak(word.nl, { slower: true });
    });
    const exBtn = document.getElementById('type-speak-ex-btn');
    if (exBtn) {
      exBtn.addEventListener('click', () => window.AudioFX.speak(word.exampleNl));
    }

    document.getElementById('type-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (!session.answered) {
        submitTyping(inputEl ? inputEl.value : '');
      }
    });

    container.querySelectorAll('.accent-key').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!inputEl || session.answered) return;
        const ch = btn.dataset.char;
        const start = inputEl.selectionStart || inputEl.value.length;
        const end = inputEl.selectionEnd || inputEl.value.length;
        const val = inputEl.value;
        inputEl.value = val.slice(0, start) + ch + val.slice(end);
        session.draftInput = inputEl.value;
        inputEl.focus();
        inputEl.setSelectionRange(start + ch.length, start + ch.length);
      });
    });

    const hintBtn = document.getElementById('type-hint-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        session.hintLevel = Math.min(3, session.hintLevel + 1);
        render();
      });
    }

    const skipBtn = document.getElementById('type-skip-btn');
    if (skipBtn) {
      skipBtn.addEventListener('click', () => {
        submitTyping('', true);
      });
    }

    const nextBtn = document.getElementById('type-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', advanceTyping);
    }
  }

  function submitTyping(rawValue, skipped = false) {
    if (!session || session.mode !== 'type' || session.answered) return;
    const word = session.questions[session.index];
    session.draftInput = rawValue;

    const userExact = normalizeExact(rawValue);
    const targetExact = normalizeExact(word.nl);
    const targetNoArtExact = normalizeExact(stripLeadingArticle(word.nl));

    const userNoAccent = stripAccents(rawValue);
    const targetNoAccent = stripAccents(word.nl);
    const targetNoArtNoAccent = stripAccents(stripLeadingArticle(word.nl));

    let status = 'wrong';
    let isCorrect = false;
    let xp = 0;

    if (skipped || !userExact) {
      status = skipped ? 'skipped' : 'wrong';
      isCorrect = false;
    } else if (userExact === targetExact) {
      status = 'exact';
      isCorrect = true;
    } else if (targetNoArtExact && userExact === targetNoArtExact) {
      status = 'article';
      isCorrect = true;
    } else if (
      userNoAccent === targetNoAccent ||
      (targetNoArtNoAccent && userNoAccent === targetNoArtNoAccent)
    ) {
      status = 'accent';
      isCorrect = true;
    }

    session.answered = true;
    if (isCorrect) {
      session.combo += 1;
      session.bestCombo = Math.max(session.bestCombo, session.combo);
      session.correctCount += 1;
      const base = status === 'exact' ? 15 : 12;
      const penalty = session.hintLevel > 0 ? 3 : 0;
      xp = Math.max(5, base - penalty + Math.min(session.combo - 1, 5) * 2);
      session.xpEarned += xp;
      window.AudioFX.playCorrect(session.combo);
    } else {
      session.combo = 0;
      if (!session.wrongWords.some((w) => w.id === word.id)) {
        session.wrongWords.push(word);
      }
      window.AudioFX.playWrong();
    }

    window.Storage.recordAnswer(word.id, isCorrect, xp);
    session.feedback = { status, xp };
    window.AudioFX.speak(word.nl);
    render();
  }

  function advanceTyping() {
    if (!session || session.mode !== 'type') return;
    if (session.index < session.questions.length - 1) {
      session.index += 1;
      session.answered = false;
      session.draftInput = '';
      session.hintLevel = 0;
      session.feedback = null;
      render();
    } else {
      finishSession();
    }
  }

  // ==================== LEVEL CERTIFICATION EXAM MODE ====================
  function pickLocalized(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    const lang = window.I18n ? window.I18n.getLang() : 'en';
    return lang === 'nl' ? obj.nl || obj.en || '' : obj.en || obj.nl || '';
  }

  function renderLevelExam() {
    const container = getContainer();
    const t = window.I18n.t.bind(window.I18n);
    const rate = window.Storage.getSpeechRate();
    const item = session.questions[session.index];
    const isLast = session.index === session.questions.length - 1;

    if (item.kind === 'vocab') {
      const word = item.target;
      const posLabel = window.I18n.getPosLabel(word.pos);
      const optionsHtml = item.options
        .map((optWord, idx) => {
          let cls = 'quiz-option';
          if (session.answered) {
            if (optWord.id === word.id) cls += ' is-correct';
            else if (session.selectedIdx === idx) cls += ' is-wrong';
            else cls += ' is-dimmed';
          }
          return `
            <button class="${cls}" data-exam-opt="${idx}" type="button" ${
            session.answered ? 'disabled' : ''
          }>
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(window.I18n.getWordMeaning(optWord))}</span>
            </button>
          `;
        })
        .join('');

      let feedbackHtml = '';
      if (session.answered && session.feedback) {
        const fb = session.feedback;
        const msg = fb.isCorrect
          ? t('quizCorrectMsg', { xp: fb.xp })
          : t('quizWrongMsg', {
              answer: `${word.nl} — ${window.I18n.getWordMeaning(word)}`,
            });
        const exTrans = window.I18n.getWordExampleTranslation(word);
        const interactiveEx =
          word.exampleNl && window.ExampleGlossary
            ? window.ExampleGlossary.renderInteractiveExample(word.exampleNl, word, {
                uid: `exm_v_${word.id}_${session.index}`,
              })
            : `<div class="example-nl">${escapeHtml(word.exampleNl)}</div>`;
        feedbackHtml = `
          <div class="feedback-banner ${fb.isCorrect ? 'is-correct' : 'is-wrong'}">
            <div class="feedback-top">
              <div class="feedback-msg">${fb.isCorrect ? '🎉' : '💡'} ${escapeHtml(msg)}</div>
              <button class="btn btn-primary" id="exam-next-btn" type="button">
                ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
              </button>
            </div>
            ${
              word.exampleNl
                ? `
              <div class="feedback-example">
                <button class="btn-mini-audio" id="exam-speak-ex-btn" type="button" title="${escapeHtml(
                  t('listenTitle')
                )}">🔊</button>
                <div class="feedback-example-body">
                  ${interactiveEx}
                  ${exTrans ? `<div class="example-trans">${escapeHtml(exTrans)}</div>` : ''}
                </div>
              </div>
            `
                : ''
            }
          </div>
        `;
      }

      container.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-meta">
            <span class="badge badge-level">${escapeHtml(session.examLevel)}</span>
            <span class="badge badge-pos">📝 ${escapeHtml(t('examTypeVocab'))}</span>
            <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
          </div>
          <p class="quiz-prompt">${escapeHtml(t('quizPromptNlToTarget'))}</p>
          <div class="quiz-main-word">${escapeHtml(word.nl)}</div>
          <div class="quiz-audio-controls">
            <button class="btn-icon-pill" id="exam-speak-btn" type="button">🔊 ${escapeHtml(
              t('listenBtn', { rate })
            )}</button>
            <button class="btn-icon-pill btn-icon-subtle" id="exam-speak-slow-btn" type="button">🐢 ${escapeHtml(
              t('listenSlowBtn')
            )}</button>
          </div>
          <div class="quiz-options-grid">${optionsHtml}</div>
          ${feedbackHtml}
          <p class="shortcut-note">${escapeHtml(t('shortcutQuiz'))}</p>
        </div>
      `;

      document.getElementById('exam-speak-btn').addEventListener('click', () => {
        window.AudioFX.speak(word.nl);
      });
      document.getElementById('exam-speak-slow-btn').addEventListener('click', () => {
        window.AudioFX.speak(word.nl, { slower: true });
      });
      const exBtn = document.getElementById('exam-speak-ex-btn');
      if (exBtn) exBtn.addEventListener('click', () => window.AudioFX.speak(word.exampleNl));
    } else {
      // Grammar question inside Level Exam
      const q = item.question;
      const isCorrect = session.answered && session.selectedIdx === q.answer;
      const blankHtml = session.answered
        ? escapeHtml(q.promptNl).replace(
            '___',
            `<span class="grammar-blank ${
              isCorrect ? 'is-filled-ok' : 'is-filled-fix'
            }">${escapeHtml(q.options[q.answer])}</span>`
          )
        : escapeHtml(q.promptNl).replace('___', '<span class="grammar-blank">______</span>');

      const optionsHtml = q.options
        .map((opt, idx) => {
          let cls = 'quiz-option';
          if (session.answered) {
            if (idx === q.answer) cls += ' is-correct';
            else if (session.selectedIdx === idx) cls += ' is-wrong';
            else cls += ' is-dimmed';
          }
          return `
            <button class="${cls}" data-exam-opt="${idx}" type="button" ${
            session.answered ? 'disabled' : ''
          }>
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt)}</span>
            </button>
          `;
        })
        .join('');

      let feedbackHtml = '';
      if (session.answered && session.feedback) {
        const fb = session.feedback;
        const msg = fb.isCorrect
          ? t('grammarCorrectFeedback', { xp: fb.xp })
          : t('grammarWrongFeedback', { answer: q.options[q.answer] });
        feedbackHtml = `
          <div class="feedback-banner ${fb.isCorrect ? 'is-correct' : 'is-wrong'}">
            <div class="feedback-top">
              <div class="feedback-msg">${fb.isCorrect ? '🎉' : '💡'} ${escapeHtml(msg)}</div>
              <button class="btn btn-primary" id="exam-next-btn" type="button">
                ${escapeHtml(isLast ? t('seeResults') : t('nextQuestion'))} →
              </button>
            </div>
            <div class="grammar-explain-box">
              <div class="grammar-explain-head">
                <span class="grammar-explain-tag">📘 ${escapeHtml(t('grammarExplainTitle'))}</span>
                <button class="btn-icon-pill btn-icon-subtle btn-xs" id="exam-speak-full-btn" type="button">
                  🔊 ${escapeHtml(t('grammarListenSentence'))}
                </button>
              </div>
              <div class="grammar-full-sentence">${escapeHtml(q.fullNl)}</div>
              <div class="grammar-explain-text">${escapeHtml(pickLocalized(q.explain))}</div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="quiz-card">
          <div class="quiz-meta">
            <span class="badge badge-level">${escapeHtml(session.examLevel)}</span>
            <span class="badge badge-pos">📘 ${escapeHtml(t('examTypeGrammar'))}</span>
            <span class="badge badge-pos">${escapeHtml(item.unit.nlTitle)}</span>
          </div>
          <p class="quiz-prompt">${escapeHtml(t('grammarQuizPrompt'))}</p>
          <div class="grammar-sentence-prompt">${blankHtml}</div>
          <div class="grammar-hint-pill">💡 ${escapeHtml(pickLocalized(q.hint))}</div>
          <div class="quiz-options-grid">${optionsHtml}</div>
          ${feedbackHtml}
          <p class="shortcut-note">${escapeHtml(t('grammarShortcutNote'))}</p>
        </div>
      `;

      const fullBtn = document.getElementById('exam-speak-full-btn');
      if (fullBtn) fullBtn.addEventListener('click', () => window.AudioFX.speak(q.fullNl));
    }

    container.querySelectorAll('[data-exam-opt]').forEach((btn) => {
      btn.addEventListener('click', () => submitExamOption(Number(btn.dataset.examOpt)));
    });
    const nextBtn = document.getElementById('exam-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', advanceExam);
  }

  function submitExamOption(optIdx) {
    if (!session || session.mode !== 'level-exam' || session.answered) return;
    const item = session.questions[session.index];
    session.answered = true;
    session.selectedIdx = optIdx;

    let isCorrect = false;
    if (item.kind === 'vocab') {
      const chosen = item.options[optIdx];
      isCorrect = Boolean(chosen && chosen.id === item.target.id);
    } else {
      isCorrect = optIdx === item.question.answer;
    }

    let xp = 0;
    if (isCorrect) {
      session.combo += 1;
      session.bestCombo = Math.max(session.bestCombo, session.combo);
      session.correctCount += 1;
      xp = 12 + Math.min(session.combo - 1, 5) * 2;
      session.xpEarned += xp;
      window.AudioFX.playCorrect(session.combo);
    } else {
      session.combo = 0;
      if (item.kind === 'vocab') {
        if (!session.wrongWords.some((w) => w.id === item.target.id)) {
          session.wrongWords.push(item.target);
        }
      } else {
        session.missedGrammar.push(item.question);
      }
      window.AudioFX.playWrong();
    }

    if (item.kind === 'vocab') {
      window.Storage.recordAnswer(item.target.id, isCorrect, xp);
    } else {
      window.AudioFX.speak(item.question.fullNl);
      if (xp > 0) window.Storage.addXp(xp);
    }

    session.feedback = { isCorrect, xp };
    render();
  }

  function advanceExam() {
    if (!session || session.mode !== 'level-exam') return;
    if (session.index < session.questions.length - 1) {
      session.index += 1;
      session.answered = false;
      session.selectedIdx = null;
      session.feedback = null;
      render();
    } else {
      finishSession();
    }
  }

  // ==================== SHARED LIFECYCLE ====================
  function render() {
    if (!session) return;
    renderHud();
    if (session.mode === 'flashcards') renderFlashcards();
    else if (session.mode === 'quiz') renderQuiz();
    else if (session.mode === 'match') renderMatch();
    else if (session.mode === 'type') renderTyping();
    else if (session.mode === 'level-exam') renderLevelExam();
  }

  function finishSession() {
    clearTimers();
    if (!session) return;

    let accuracy = 100;
    if (session.mode === 'quiz' || session.mode === 'type' || session.mode === 'level-exam') {
      accuracy = Math.round((session.correctCount / session.questions.length) * 100);
    } else if (session.mode === 'match') {
      const totalAttempts = session.totalPairs + session.mistakes;
      accuracy = Math.round((session.totalPairs / Math.max(1, totalAttempts)) * 100);
    } else if (session.mode === 'flashcards') {
      const reviewed = session.words.length;
      const missed = session.wrongWords.length;
      accuracy = Math.round(((reviewed - missed) / Math.max(1, reviewed)) * 100);
    }

    let examPassed = false;
    if (session.mode === 'level-exam') {
      examPassed = accuracy >= 80;
      const bonusXp = examPassed ? 50 : 15;
      session.xpEarned += bonusXp;
      window.Storage.recordLevelExam(session.examLevel, accuracy, bonusXp);
    } else {
      const bonusXp = 15;
      session.xpEarned += bonusXp;
      window.Storage.completeSession(bonusXp);
    }
    window.AudioFX.playWin();

    const summary = {
      mode: session.mode,
      direction: session.direction,
      examLevel: session.examLevel || null,
      examPassed,
      xpEarned: session.xpEarned,
      accuracy,
      bestCombo: session.bestCombo || 0,
      elapsedSeconds: session.elapsedSeconds || 0,
      mistakes: session.mistakes || 0,
      reviewedCount: session.words ? session.words.length : 0,
      masteredCount: session.masteredCount || 0,
      wrongWords: session.wrongWords || [],
      missedGrammar: session.missedGrammar || [],
    };

    if (typeof onCompleteCallback === 'function') {
      onCompleteCallback(summary);
    }
  }

  const GameEngine = {
    start(options) {
      clearTimers();
      const { mode, pool, allWords, direction = 'nl-to-target', level = 'A1', onComplete } = options;
      onCompleteCallback = onComplete;

      if (mode === 'flashcards') {
        const deck = shuffle(pool).slice(0, Math.min(pool.length, 15));
        session = {
          mode: 'flashcards',
          words: deck,
          index: 0,
          flipped: false,
          decisions: {},
          xpEarned: 0,
          masteredCount: 0,
          wrongWords: [],
        };
      } else if (mode === 'quiz') {
        const targets = shuffle(pool).slice(0, Math.min(pool.length, 10));
        const questions = targets.map((target) => {
          const distractors = pickDistractors(target, allWords, 3);
          return {
            target,
            options: shuffle([target, ...distractors]),
          };
        });
        session = {
          mode: 'quiz',
          direction,
          questions,
          index: 0,
          answered: false,
          selectedOptionId: null,
          feedback: null,
          combo: 0,
          bestCombo: 0,
          correctCount: 0,
          xpEarned: 0,
          wrongWords: [],
        };
        if (direction === 'listening' && questions[0]) {
          setTimeout(() => window.AudioFX.speak(questions[0].target.nl), 260);
        }
      } else if (mode === 'match') {
        const pairCount = Math.min(pool.length, 6);
        const chosen = shuffle(pool).slice(0, pairCount);
        const wordMap = {};
        chosen.forEach((w) => {
          wordMap[w.id] = w;
        });
        session = {
          mode: 'match',
          words: chosen,
          wordMap,
          leftOrder: shuffle(chosen),
          rightOrder: shuffle(chosen),
          totalPairs: pairCount,
          matchedIds: new Set(),
          selectedLeftId: null,
          selectedRightId: null,
          wrongFlashLeft: null,
          wrongFlashRight: null,
          mistakes: 0,
          elapsedSeconds: 0,
          xpEarned: 0,
          wrongWords: [],
        };
        matchTimerInterval = setInterval(() => {
          if (!session || session.mode !== 'match') return;
          session.elapsedSeconds += 1;
          const chip = document.getElementById('match-timer-chip');
          if (chip) {
            chip.textContent = `⏱ ${formatDuration(session.elapsedSeconds)}`;
          }
        }, 1000);
      } else if (mode === 'type') {
        const questions = shuffle(pool).slice(0, Math.min(pool.length, 8));
        session = {
          mode: 'type',
          questions,
          index: 0,
          answered: false,
          draftInput: '',
          hintLevel: 0,
          feedback: null,
          combo: 0,
          bestCombo: 0,
          correctCount: 0,
          xpEarned: 0,
          wrongWords: [],
        };
      } else if (mode === 'level-exam') {
        const levelWords = shuffle(allWords.filter((w) => w.level === level)).slice(0, 5);
        const vocabItems = levelWords.map((target) => ({
          kind: 'vocab',
          target,
          options: shuffle([target, ...pickDistractors(target, allWords, 3)]),
        }));
        const levelUnits = ((window.GrammarData && window.GrammarData.UNITS) || []).filter(
          (u) => u.level === level
        );
        const allLevelGrammar = [];
        for (const u of levelUnits) {
          for (const q of u.questions) {
            allLevelGrammar.push({ kind: 'grammar', unit: u, question: q });
          }
        }
        const grammarItems = shuffle(allLevelGrammar).slice(0, 5);
        const mixed = shuffle([...vocabItems, ...grammarItems]);
        session = {
          mode: 'level-exam',
          examLevel: level,
          questions: mixed,
          index: 0,
          answered: false,
          selectedIdx: null,
          feedback: null,
          combo: 0,
          bestCombo: 0,
          correctCount: 0,
          xpEarned: 0,
          wrongWords: [],
          missedGrammar: [],
        };
      }

      render();
    },

    stop() {
      clearTimers();
      session = null;
    },

    isActive() {
      return Boolean(session);
    },

    rerender() {
      if (session) {
        render();
      }
    },

    handleKeydown(e) {
      if (!session) return;
      const tag = e.target && e.target.tagName;
      const isInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (session.mode === 'flashcards' && !isInput) {
        if (e.code === 'Space') {
          e.preventDefault();
          toggleFlip();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          advanceFlashcard();
        } else if (e.key === 'ArrowLeft' && session.index > 0) {
          e.preventDefault();
          session.index -= 1;
          session.flipped = false;
          render();
        } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          const w = session.words[session.index];
          if (w) window.AudioFX.speak(w.nl);
        }
      } else if (session.mode === 'quiz' && !isInput) {
        if (!session.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          const q = session.questions[session.index];
          if (q && q.options[idx]) {
            e.preventDefault();
            submitQuizOption(q.options[idx].id);
          }
        } else if (session.answered && e.key === 'Enter') {
          e.preventDefault();
          advanceQuiz();
        } else if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          const q = session.questions[session.index];
          if (q) window.AudioFX.speak(q.target.nl);
        }
      } else if (session.mode === 'type') {
        if (session.answered && e.key === 'Enter') {
          e.preventDefault();
          advanceTyping();
        } else if (!isInput && e.key.toLowerCase() === 'r') {
          e.preventDefault();
          const w = session.questions[session.index];
          if (w) window.AudioFX.speak(w.nl);
        }
      } else if (session.mode === 'level-exam' && !isInput) {
        const item = session.questions[session.index];
        if (!session.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          e.preventDefault();
          submitExamOption(idx);
        } else if (session.answered && e.key === 'Enter') {
          e.preventDefault();
          advanceExam();
        } else if (e.key.toLowerCase() === 'r' && item) {
          e.preventDefault();
          if (item.kind === 'vocab') window.AudioFX.speak(item.target.nl);
          else if (session.answered) window.AudioFX.speak(item.question.fullNl);
        }
      }
    },
  };

  window.GameEngine = GameEngine;
})();
