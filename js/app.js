(function () {
  const appState = {
    view: 'home', // 'home' | 'play' | 'vocab'
    selectedCategory: 'all', // 'all' | categoryId | 'mistakes' | 'custom'
    selectedLevel: 'all', // 'all' | 'A1' | 'A2'
    quizDirection: 'nl-to-target', // 'nl-to-target' | 'target-to-nl' | 'listening'
    lastSessionConfig: null,
    lastSummary: null,
    resultsOpen: false,
    addModalOpen: false,
    vocabFilter: 'all', // 'all' | 'mastered' | 'mistakes' | 'custom'
    vocabCategory: 'all',
    vocabSearch: '',
  };

  let toastTimer = null;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  function showToast(message) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2600);
  }

  function getFilteredPool() {
    const all = window.Storage.getAllWords();
    let list = all;

    if (appState.selectedCategory === 'mistakes') {
      list = window.Storage.getMistakeWords();
    } else if (appState.selectedCategory === 'custom') {
      list = window.Storage.getCustomWords();
    } else if (appState.selectedCategory !== 'all') {
      list = all.filter((w) => w.category === appState.selectedCategory);
    }

    if (appState.selectedLevel !== 'all') {
      list = list.filter((w) => w.level === appState.selectedLevel);
    }
    return list;
  }

  // ==================== HEADER & GLOBAL UI ====================
  function renderHeader() {
    const t = window.I18n.t.bind(window.I18n);
    const lang = window.I18n.getLang();
    const accent = window.Storage.getAccent();
    const speechRate = window.Storage.getSpeechRate();
    const muted = window.Storage.isMuted();

    document.getElementById('brand-tagline').textContent = t('brandTagline');
    const navHome = document.getElementById('nav-home');
    const navGrammar = document.getElementById('nav-grammar');
    const navReading = document.getElementById('nav-reading');
    const navVocab = document.getElementById('nav-vocab');
    navHome.textContent = t('navPractice');
    navGrammar.textContent = t('navGrammar');
    if (navReading) navReading.textContent = t('navReading');
    navVocab.textContent = t('navVocab');
    const homeActive = appState.view === 'home' || appState.view === 'play';
    navHome.classList.toggle('is-active', homeActive);
    navGrammar.classList.toggle('is-active', appState.view === 'grammar');
    if (navReading) navReading.classList.toggle('is-active', appState.view === 'reading');
    navVocab.classList.toggle('is-active', appState.view === 'vocab');

    // Sync mobile bottom tab bar
    const mobileTabs = [
      ['mnav-home', 'navPracticeShort', homeActive],
      ['mnav-grammar', 'navGrammarShort', appState.view === 'grammar'],
      ['mnav-reading', 'navReadingShort', appState.view === 'reading'],
      ['mnav-vocab', 'navVocabShort', appState.view === 'vocab'],
    ];
    for (const [id, key, active] of mobileTabs) {
      const btn = document.getElementById(id);
      if (!btn) continue;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-current', active ? 'page' : 'false');
      const lbl = btn.querySelector('.mobile-tab-lbl');
      if (lbl) lbl.textContent = t(key);
    }

    // Audio controls
    const accentBtn = document.getElementById('btn-accent');
    accentBtn.textContent = accent === 'nl-BE' ? t('accentBe') : t('accentNl');
    accentBtn.title = t('accentTooltip');

    const speedSel = document.getElementById('select-speed');
    if (speedSel) {
      speedSel.title = t('speedTooltip');
      speedSel.setAttribute('aria-label', t('speedTooltip'));
      const speedOpts = [
        { val: 0.5, label: t('speed050') },
        { val: 0.65, label: t('speed065') },
        { val: 0.8, label: t('speed080') },
        { val: 1.0, label: t('speed100') },
      ];
      speedSel.innerHTML = speedOpts
        .map(
          (o) =>
            `<option value="${o.val}" ${
              Number(speechRate) === o.val ? 'selected' : ''
            }>${escapeHtml(o.label)}</option>`
        )
        .join('');
      speedSel.value = String(speechRate);
    }

    const muteBtn = document.getElementById('btn-mute');
    muteBtn.textContent = muted ? `🔇 ${t('soundOff')}` : `🔊 ${t('soundOn')}`;
    muteBtn.title = t('soundTooltip');
    muteBtn.classList.toggle('is-muted', muted);

    // Top-right Language Switch (繁中 / EN)
    const langSwitch = document.getElementById('lang-switch');
    langSwitch.setAttribute('aria-label', t('langSwitchAria'));
    langSwitch.dataset.lang = lang;
    const optEn = document.getElementById('lang-opt-en');
    const optNl = document.getElementById('lang-opt-nl');
    optEn.classList.toggle('is-active', lang === 'en');
    optNl.classList.toggle('is-active', lang === 'nl');
    optEn.setAttribute('aria-pressed', String(lang === 'en'));
    optNl.setAttribute('aria-pressed', String(lang === 'nl'));
  }

  // ==================== DASHBOARD VIEW ====================
  function renderHome() {
    const t = window.I18n.t.bind(window.I18n);
    const st = window.Storage.getState();
    const streak = window.Storage.getActiveStreak();
    const allWords = window.Storage.getAllWords();
    const masteredCount = window.Storage.getMasteredCount();
    const mistakes = window.Storage.getMistakeWords();
    const customWords = window.Storage.getCustomWords();
    const pool = getFilteredPool();

    const heroEl = document.getElementById('home-hero');
    heroEl.innerHTML = `
      <div class="hero-copy">
        <span class="hero-eyebrow">${escapeHtml(t('heroEyebrow'))}</span>
        <h1 class="hero-title">${escapeHtml(t('heroTitle'))}</h1>
        <p class="hero-subtitle">${escapeHtml(t('heroSubtitle'))}</p>
        ${
          mistakes.length > 0
            ? `<button class="btn btn-amber hero-cta" id="btn-quick-mistakes" type="button">
                🎯 ${escapeHtml(t('reviewMistakesNow', { count: mistakes.length }))}
              </button>`
            : ''
        }
      </div>
      <div class="hero-stats">
        <div class="stat-tile">
          <div class="stat-icon">🔥</div>
          <div class="stat-val">${streak} <span class="stat-unit">${escapeHtml(
      t('statStreakUnit')
    )}</span></div>
          <div class="stat-label">${escapeHtml(t('statStreak'))}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-icon">⭐</div>
          <div class="stat-val">${st.xp}</div>
          <div class="stat-label">${escapeHtml(t('statXp'))}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-icon">🎓</div>
          <div class="stat-val">${masteredCount}<span class="stat-unit">/${allWords.length}</span></div>
          <div class="stat-label">${escapeHtml(t('statMastered'))}</div>
        </div>
        <div class="stat-tile">
          <div class="stat-icon">📌</div>
          <div class="stat-val">${mistakes.length}</div>
          <div class="stat-label">${escapeHtml(t('statMistakes'))}</div>
        </div>
      </div>
    `;

    const quickMistakeBtn = document.getElementById('btn-quick-mistakes');
    if (quickMistakeBtn) {
      quickMistakeBtn.addEventListener('click', () => {
        startGame('quiz', mistakes, appState.quizDirection);
      });
    }

    renderInstallTip();

    // Step 1: Filters
    document.getElementById('step1-title').textContent = t('step1Title');
    document.getElementById('pool-count-badge').textContent = t('poolCount', {
      count: pool.length,
    });

    const cats = window.VocabData.CATEGORIES;
    const catChipsHtml = [
      `<button class="filter-chip ${appState.selectedCategory === 'all' ? 'is-active' : ''}" data-cat="all" type="button">🌍 ${escapeHtml(
        t('catAll')
      )}</button>`,
      ...cats.map(
        (c) => `
        <button class="filter-chip ${appState.selectedCategory === c.id ? 'is-active' : ''}" data-cat="${
          c.id
        }" type="button">
          ${c.icon} ${escapeHtml(window.I18n.getCategoryName(c.id))}
        </button>`
      ),
      `<button class="filter-chip filter-chip-special ${
        appState.selectedCategory === 'mistakes' ? 'is-active' : ''
      }" data-cat="mistakes" type="button">📌 ${escapeHtml(t('catMistakes'))} (${
        mistakes.length
      })</button>`,
      `<button class="filter-chip filter-chip-special ${
        appState.selectedCategory === 'custom' ? 'is-active' : ''
      }" data-cat="custom" type="button">✏️ ${escapeHtml(t('catCustom'))} (${
        customWords.length
      })</button>`,
    ].join('');

    const catWrap = document.getElementById('category-chips');
    catWrap.innerHTML = catChipsHtml;
    catWrap.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedCategory = btn.dataset.cat;
        renderHome();
      });
    });

    const levelWrap = document.getElementById('level-chips');
    levelWrap.innerHTML = ['all', 'A1', 'A2', 'B1', 'B2']
      .map((lv) => {
        const key = lv === 'all' ? 'levelAll' : `level${lv}`;
        return `<button class="level-pill ${
          appState.selectedLevel === lv ? 'is-active' : ''
        }" data-level="${lv}" type="button">${escapeHtml(t(key))}</button>`;
      })
      .join('');
    levelWrap.querySelectorAll('.level-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedLevel = btn.dataset.level;
        renderHome();
      });
    });

    // Step 2: Game mode cards
    document.getElementById('step2-title').textContent = t('step2Title');
    const modesEl = document.getElementById('mode-grid');
    modesEl.innerHTML = `
      <article class="mode-card mode-flash">
        <div class="mode-top">
          <span class="mode-emoji">🃏</span>
          <span class="mode-es-sub">${escapeHtml(t('modeFlashSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeFlashTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeFlashDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="flashcards" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-quiz">
        <div class="mode-top">
          <span class="mode-emoji">⚡</span>
          <span class="mode-es-sub">${escapeHtml(t('modeQuizSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeQuizTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeQuizDesc'))}</p>
        <div class="quiz-dir-pills" role="group">
          <button class="dir-pill ${
            appState.quizDirection === 'nl-to-target' ? 'is-active' : ''
          }" data-dir="nl-to-target" type="button">${escapeHtml(t('quizDirNlTarget'))}</button>
          <button class="dir-pill ${
            appState.quizDirection === 'target-to-nl' ? 'is-active' : ''
          }" data-dir="target-to-nl" type="button">${escapeHtml(t('quizDirTargetNl'))}</button>
          <button class="dir-pill ${
            appState.quizDirection === 'listening' ? 'is-active' : ''
          }" data-dir="listening" type="button">🎧 ${escapeHtml(t('quizDirListen'))}</button>
        </div>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="quiz" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-match">
        <div class="mode-top">
          <span class="mode-emoji">🧩</span>
          <span class="mode-es-sub">${escapeHtml(t('modeMatchSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeMatchTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeMatchDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="match" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>

      <article class="mode-card mode-type">
        <div class="mode-top">
          <span class="mode-emoji">⌨️</span>
          <span class="mode-es-sub">${escapeHtml(t('modeTypeSub'))}</span>
        </div>
        <h3 class="mode-title">${escapeHtml(t('modeTypeTitle'))}</h3>
        <p class="mode-desc">${escapeHtml(t('modeTypeDesc'))}</p>
        <div class="mode-footer">
          <button class="btn btn-primary btn-block" data-start-mode="type" type="button">
            ${escapeHtml(t('startBtn'))} →
          </button>
        </div>
      </article>
    `;

    modesEl.querySelectorAll('.dir-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.quizDirection = btn.dataset.dir;
        modesEl.querySelectorAll('.dir-pill').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.dir === appState.quizDirection)
        );
      });
    });

    modesEl.querySelectorAll('[data-start-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.startMode;
        startGame(mode, getFilteredPool(), appState.quizDirection);
      });
    });

    renderCefrRoadmap();
  }

  function isStandalonePwa() {
    try {
      return (
        window.matchMedia('(display-mode: standalone)').matches ||
        window.navigator.standalone === true
      );
    } catch (e) {
      return false;
    }
  }

  function renderInstallTip() {
    const banner = document.getElementById('install-tip-banner');
    if (!banner) return;
    if (isStandalonePwa() || (window.Storage.isInstallTipDismissed && window.Storage.isInstallTipDismissed())) {
      banner.classList.add('is-hidden');
      banner.innerHTML = '';
      return;
    }
    const t = window.I18n.t.bind(window.I18n);
    banner.classList.remove('is-hidden');
    banner.innerHTML = `
      <div class="install-tip-body">
        <div class="install-tip-title">${escapeHtml(t('installTipTitle'))}</div>
        <p class="install-tip-text">${escapeHtml(t('installTipText'))}</p>
      </div>
      <button type="button" class="btn btn-ghost btn-sm install-tip-close" id="btn-dismiss-install-tip">
        ✕ ${escapeHtml(t('installTipClose'))}
      </button>
    `;
    const closeBtn = document.getElementById('btn-dismiss-install-tip');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        if (window.Storage.dismissInstallTip) window.Storage.dismissInstallTip();
        banner.classList.add('is-hidden');
      });
    }
  }

  function renderCefrRoadmap() {
    const panel = document.getElementById('cefr-roadmap-panel');
    if (!panel) return;
    const t = window.I18n.t.bind(window.I18n);
    const highest = window.Storage.getHighestCertifiedLevel();
    const badgeIcons = { A1: '🥉', A2: '🥈', B1: '🥇', B2: '👑' };
    const levels = ['A1', 'A2', 'B1', 'B2'];

    const certChip = highest
      ? `<span class="pool-badge">${badgeIcons[highest]} ${escapeHtml(
          t('rutaCurrentCert', { level: highest })
        )}</span>`
      : `<span class="pool-badge">${escapeHtml(t('rutaNoCertYet'))}</span>`;

    const cardsHtml = levels
      .map((lv) => {
        const m = window.Storage.getLevelMilestones(lv);
        const wPct = Math.min(100, Math.round((m.masteredWords / Math.max(1, m.wordGoal)) * 100));
        const gPct = Math.min(
          100,
          Math.round((m.completedGrammar / Math.max(1, m.grammarGoal)) * 100)
        );
        const ePct = Math.min(100, m.examBest || 0);
        const wDone = m.masteredWords >= m.wordGoal;
        const gDone = m.completedGrammar >= m.grammarGoal;

        const statusBadge = m.examPassed
          ? `<span class="badge badge-mastered">${escapeHtml(t('rutaPassedBadge'))}</span>`
          : m.tasksReady
          ? `<span class="badge badge-level">${escapeHtml(t('rutaReadyTag'))}</span>`
          : m.examAttempts > 0
          ? `<span class="badge badge-pos">${escapeHtml(
              t('rutaBestScore', { score: m.examBest })
            )}</span>`
          : '';

        return `
          <article class="ruta-card ${m.examPassed ? 'is-certified' : ''}">
            <div class="ruta-card-top">
              <span class="ruta-level-title">${badgeIcons[lv]} ${escapeHtml(t(`level${lv}`))}</span>
              ${statusBadge}
            </div>

            <div class="ruta-tasks">
              <div class="ruta-task-item">
                <div class="ruta-task-row ${wDone ? 'is-done' : ''}">
                  <span>${wDone ? '✓' : '•'} ${escapeHtml(t('rutaTaskWords', { level: lv }))}</span>
                  <span>${m.masteredWords}/${m.wordGoal}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${wPct}%"></div></div>
              </div>

              <div class="ruta-task-item">
                <div class="ruta-task-row ${gDone ? 'is-done' : ''}">
                  <span>${gDone ? '✓' : '•'} ${escapeHtml(t('rutaTaskGrammar', { level: lv }))}</span>
                  <span>${m.completedGrammar}/${m.grammarGoal}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${gPct}%"></div></div>
              </div>

              <div class="ruta-task-item">
                <div class="ruta-task-row ${m.examPassed ? 'is-done' : ''}">
                  <span>${m.examPassed ? '✓' : '•'} ${escapeHtml(t('rutaTaskExam'))}</span>
                  <span>${m.examBest > 0 ? `${m.examBest}%` : '—'}</span>
                </div>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${ePct}%"></div></div>
              </div>
            </div>

            <div class="ruta-card-actions">
              <button class="btn ${
                m.examPassed ? 'btn-ghost' : 'btn-primary'
              } btn-sm btn-block" data-start-exam="${lv}" type="button">
                ${escapeHtml(
                  m.examPassed ? t('rutaRetakeExam', { level: lv }) : t('rutaTakeExam', { level: lv })
                )}
              </button>
              <button class="btn btn-ghost btn-sm btn-block" data-filter-level="${lv}" type="button">
                📚 ${escapeHtml(t('rutaPracticeLevel', { level: lv }))}
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    panel.innerHTML = `
      <div class="ruta-header">
        <div>
          <h2 class="panel-title">${escapeHtml(t('rutaTitle'))}</h2>
          <p class="ruta-sub">${escapeHtml(t('rutaSubtitle'))}</p>
        </div>
        ${certChip}
      </div>
      <div class="ruta-grid">${cardsHtml}</div>
    `;

    panel.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => startLevelExam(btn.dataset.startExam));
    });

    panel.querySelectorAll('[data-filter-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.selectedCategory = 'all';
        appState.selectedLevel = btn.dataset.filterLevel;
        renderHome();
        const step1 = document.getElementById('step1-title');
        if (step1) step1.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function startLevelExam(level) {
    const t = window.I18n.t.bind(window.I18n);
    appState.lastSessionConfig = {
      mode: 'level-exam',
      level,
    };
    appState.resultsOpen = false;
    document.getElementById('results-modal').classList.remove('is-open');

    setView('play');
    document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;

    window.GameEngine.start({
      mode: 'level-exam',
      level,
      allWords: window.Storage.getAllWords(),
      onComplete: (summary) => {
        appState.lastSummary = summary;
        appState.resultsOpen = true;
        renderResultsModal();
      },
    });
  }

  // ==================== START / PLAY VIEW ====================
  function startGame(mode, pool, direction = 'nl-to-target') {
    const t = window.I18n.t.bind(window.I18n);
    const minRequired = mode === 'match' ? 2 : 1;

    if (!pool || pool.length < minRequired) {
      showToast(t('poolTooSmall', { min: minRequired }));
      return;
    }

    appState.lastSessionConfig = {
      mode,
      poolIds: pool.map((w) => w.id),
      direction,
    };
    appState.resultsOpen = false;
    document.getElementById('results-modal').classList.remove('is-open');

    setView('play');
    document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;

    window.GameEngine.start({
      mode,
      pool,
      allWords: window.Storage.getAllWords(),
      direction,
      onComplete: (summary) => {
        appState.lastSummary = summary;
        appState.resultsOpen = true;
        renderResultsModal();
      },
    });
  }

  // ==================== RESULTS MODAL ====================
  function renderResultsModal() {
    const modal = document.getElementById('results-modal');
    const body = document.getElementById('results-modal-body');
    if (!appState.resultsOpen || !appState.lastSummary) {
      modal.classList.remove('is-open');
      return;
    }

    const s = appState.lastSummary;
    const t = window.I18n.t.bind(window.I18n);

    let title = t('resultTitleKeepGoing');
    let trophy = '💪';
    let examBannerHtml = '';

    if (s.mode === 'level-exam') {
      const badgeIcons = { A1: '🥉', A2: '🥈', B1: '🥇', B2: '👑' };
      if (s.examPassed) {
        trophy = badgeIcons[s.examLevel] || '🏆';
        title = t('examPassHeadline', { level: s.examLevel });
        examBannerHtml = `<div class="exam-result-banner is-pass">${escapeHtml(
          t('examPassNote', { level: s.examLevel })
        )}</div>`;
      } else {
        trophy = '💪';
        title = t('examFailHeadline', { level: s.examLevel });
        examBannerHtml = `<div class="exam-result-banner is-fail">${escapeHtml(
          t('examFailNote', { level: s.examLevel })
        )}</div>`;
      }
    } else if (s.accuracy >= 90) {
      title = t('resultTitleGreat');
      trophy = '🏆';
    } else if (s.accuracy >= 70) {
      title = t('resultTitleGood');
      trophy = '🌟';
    }

    let metricsHtml = '';
    if (s.mode === 'match') {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${formatDuration(s.elapsedSeconds)}</div>
          <div class="metric-label">${escapeHtml(t('resultTimeUsed'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">${s.mistakes}</div>
          <div class="metric-label">${escapeHtml(t('resultMistakesCount'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    } else if (s.mode === 'flashcards') {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${s.reviewedCount}</div>
          <div class="metric-label">${escapeHtml(t('resultReviewedCount'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">${s.masteredCount}</div>
          <div class="metric-label">${escapeHtml(t('resultMasteredNow'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    } else {
      metricsHtml = `
        <div class="result-metric">
          <div class="metric-val">${s.accuracy}%</div>
          <div class="metric-label">${escapeHtml(t('resultAccuracy'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">x${s.bestCombo}</div>
          <div class="metric-label">${escapeHtml(t('resultBestCombo'))}</div>
        </div>
        <div class="result-metric">
          <div class="metric-val">+${s.xpEarned}</div>
          <div class="metric-label">${escapeHtml(t('resultXpEarned'))}</div>
        </div>
      `;
    }

    const missedGrammar = s.missedGrammar || [];
    const totalMissedCount = (s.wrongWords ? s.wrongWords.length : 0) + missedGrammar.length;
    const pickGrmExplain = (q) =>
      window.I18n.getLang() === 'en' ? q.explain.en || q.explain.zh : q.explain.zh || q.explain.en;

    const wrongHtml =
      totalMissedCount > 0
        ? `
        <div class="result-wrong-box">
          <h4>${escapeHtml(t('resultWrongListTitle'))} (${totalMissedCount})</h4>
          <ul class="result-wrong-list">
            ${(s.wrongWords || [])
              .map(
                (w) => `
              <li>
                <div>
                  <strong>${escapeHtml(w.nl)}</strong>
                  <span class="wrong-meaning">${escapeHtml(window.I18n.getWordMeaning(w))}</span>
                </div>
                <button class="btn-mini-audio" data-speak-res="${escapeHtml(w.nl)}" type="button">🔊</button>
              </li>
            `
              )
              .join('')}
            ${missedGrammar
              .map(
                (q) => `
              <li>
                <div>
                  <strong>${escapeHtml(q.fullNl)}</strong>
                  <span class="wrong-meaning">${escapeHtml(pickGrmExplain(q))}</span>
                </div>
                <button class="btn-mini-audio" data-speak-res="${escapeHtml(q.fullNl)}" type="button">🔊</button>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>
      `
        : `<p class="result-perfect-note">✨ ${escapeHtml(t('resultAllPerfect'))}</p>`;

    body.innerHTML = `
      <div class="result-trophy">${trophy}</div>
      <h2 class="result-title">${escapeHtml(title)}</h2>
      ${examBannerHtml}
      <div class="result-metrics">${metricsHtml}</div>
      ${wrongHtml}
      <div class="result-actions">
        ${
          s.wrongWords && s.wrongWords.length > 0 && s.mode !== 'level-exam'
            ? `<button class="btn btn-amber" id="res-review-wrong" type="button">📌 ${escapeHtml(
                t('resultReviewWrong')
              )}</button>`
            : ''
        }
        <button class="btn btn-primary" id="res-play-again" type="button">↻ ${escapeHtml(
          s.mode === 'level-exam'
            ? t('rutaRetakeExam', { level: s.examLevel })
            : t('resultPlayAgain')
        )}</button>
        <button class="btn btn-ghost" id="res-back-home" type="button">${escapeHtml(
          t('resultBackHome')
        )}</button>
      </div>
    `;

    modal.classList.add('is-open');

    body.querySelectorAll('[data-speak-res]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.speakRes));
    });

    const reviewWrongBtn = document.getElementById('res-review-wrong');
    if (reviewWrongBtn) {
      reviewWrongBtn.addEventListener('click', () => {
        const nextMode = s.wrongWords.length < 2 && s.mode === 'match' ? 'quiz' : s.mode;
        startGame(nextMode, s.wrongWords, s.direction || appState.quizDirection);
      });
    }

    document.getElementById('res-play-again').addEventListener('click', () => {
      const cfg = appState.lastSessionConfig;
      if (cfg && cfg.mode === 'level-exam') {
        startLevelExam(cfg.level);
      } else if (cfg) {
        const allMap = new Map(window.Storage.getAllWords().map((w) => [w.id, w]));
        const pool = cfg.poolIds.map((id) => allMap.get(id)).filter(Boolean);
        startGame(cfg.mode, pool.length ? pool : getFilteredPool(), cfg.direction);
      }
    });

    document.getElementById('res-back-home').addEventListener('click', () => {
      appState.resultsOpen = false;
      modal.classList.remove('is-open');
      window.GameEngine.stop();
      setView('home');
    });
  }

  // ==================== VOCABULARY LIBRARY VIEW ====================
  function getFilteredVocabList() {
    const all = window.Storage.getAllWords();
    const q = appState.vocabSearch.trim().toLowerCase();

    return all.filter((w) => {
      const p = window.Storage.getWordProgress(w.id);
      if (appState.vocabFilter === 'mastered' && !p.mastered) return false;
      if (appState.vocabFilter === 'mistakes' && !p.needsReview) return false;
      if (appState.vocabFilter === 'custom' && !w.isCustom) return false;
      if (appState.vocabCategory !== 'all' && w.category !== appState.vocabCategory) return false;

      if (q) {
        const hay = [w.nl, w.nlDef, w.en, w.exampleNl, w.exampleEn, w.exampleEn]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVocab() {
    const t = window.I18n.t.bind(window.I18n);
    document.getElementById('vocab-title').textContent = t('vocabTitle');
    document.getElementById('vocab-subtitle').textContent = t('vocabSubtitle');
    document.getElementById('btn-open-add-word').textContent = t('vocabAddBtn');

    const searchInput = document.getElementById('vocab-search');
    searchInput.placeholder = t('vocabSearchPlaceholder');
    if (searchInput.value !== appState.vocabSearch) {
      searchInput.value = appState.vocabSearch;
    }

    const catSelect = document.getElementById('vocab-cat-select');
    const cats = window.VocabData.CATEGORIES;
    catSelect.innerHTML = [
      `<option value="all">${escapeHtml(t('vocabCategoryAll'))}</option>`,
      ...cats.map(
        (c) =>
          `<option value="${c.id}" ${appState.vocabCategory === c.id ? 'selected' : ''}>${
            c.icon
          } ${escapeHtml(window.I18n.getCategoryName(c.id))}</option>`
      ),
      `<option value="custom" ${appState.vocabCategory === 'custom' ? 'selected' : ''}>✏️ ${escapeHtml(
        t('catCustom')
      )}</option>`,
    ].join('');

    const tabsEl = document.getElementById('vocab-filter-tabs');
    const tabs = [
      { id: 'all', label: t('vocabFilterAll') },
      { id: 'mastered', label: t('vocabFilterMastered') },
      { id: 'mistakes', label: t('vocabFilterMistakes') },
      { id: 'custom', label: t('vocabFilterCustom') },
    ];
    tabsEl.innerHTML = tabs
      .map(
        (tb) =>
          `<button class="level-pill ${
            appState.vocabFilter === tb.id ? 'is-active' : ''
          }" data-vfilter="${tb.id}" type="button">${escapeHtml(tb.label)}</button>`
      )
      .join('');
    tabsEl.querySelectorAll('[data-vfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        appState.vocabFilter = btn.dataset.vfilter;
        renderVocab();
      });
    });

    const filtered = getFilteredVocabList();
    document.getElementById('vocab-count-label').textContent = t('vocabCountShown', {
      count: filtered.length,
    });
    const practiceBtn = document.getElementById('btn-practice-filtered');
    practiceBtn.textContent = `⚡ ${t('vocabPracticeFiltered')}`;
    practiceBtn.disabled = filtered.length === 0;

    const listEl = document.getElementById('vocab-list');
    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state">${escapeHtml(t('vocabEmpty'))}</div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((w) => {
        const p = window.Storage.getWordProgress(w.id);
        const meaning = window.I18n.getWordMeaning(w);
        const exTrans = window.I18n.getWordExampleTranslation(w);
        const posLabel = window.I18n.getPosLabel(w.pos);

        const interactiveEx =
          w.exampleNl && window.ExampleGlossary
            ? window.ExampleGlossary.renderInteractiveExample(w.exampleNl, w, {
                uid: `vb_${w.id}`,
              })
            : `<span class="example-nl">${escapeHtml(w.exampleNl)}</span>`;

        return `
          <div class="vocab-card ${p.mastered ? 'is-mastered' : ''} ${
          p.needsReview ? 'is-review' : ''
        }">
            <div class="vocab-card-head">
              <div class="vocab-nl-group">
                <button class="btn-mini-audio" data-speak-vocab="${escapeHtml(w.nl)}" type="button" title="${escapeHtml(
          t('listenTitle')
        )}">🔊</button>
                <span class="vocab-nl">${escapeHtml(w.nl)}</span>
              </div>
              <div class="vocab-badges">
                <span class="badge badge-pos">${escapeHtml(posLabel)}</span>
                <span class="badge badge-level">${escapeHtml(w.level)}</span>
                ${
                  w.isCustom
                    ? `<span class="badge badge-custom">${escapeHtml(t('vocabCustomTag'))}</span>`
                    : ''
                }
                ${
                  p.mastered
                    ? `<span class="badge badge-mastered">✓ ${escapeHtml(t('vocabMasteredTag'))}</span>`
                    : ''
                }
                ${
                  p.needsReview
                    ? `<span class="badge badge-review">📌 ${escapeHtml(t('vocabReviewTag'))}</span>`
                    : ''
                }
              </div>
            </div>

            <div class="vocab-meaning">${escapeHtml(meaning)}</div>
            ${w.pron ? `<div class="word-pron-pill">🗣️ ${escapeHtml(w.pron)}</div>` : ''}
            ${
              window.I18n.getWordWarning && window.I18n.getWordWarning(w)
                ? `<div class="word-warning-box">⚠️ ${escapeHtml(window.I18n.getWordWarning(w))}</div>`
                : ''
            }

            ${
              w.exampleNl
                ? `
              <div class="vocab-example">
                <div class="vocab-example-top">
                  <div class="vocab-example-body">${interactiveEx}</div>
                  <button class="btn-mini-audio" data-speak-vocab="${escapeHtml(
                    w.exampleNl
                  )}" type="button" title="${escapeHtml(t('listenTitle'))}">🔊</button>
                </div>
                ${exTrans ? `<span class="example-trans">${escapeHtml(exTrans)}</span>` : ''}
              </div>
            `
                : ''
            }

            <div class="vocab-card-actions">
              <button class="btn-text-action" data-toggle-master="${escapeHtml(w.id)}" type="button">
                ${escapeHtml(p.mastered ? t('vocabUnmarkMastered') : t('vocabMarkMastered'))}
              </button>
              ${
                w.isCustom
                  ? `<button class="btn-text-action is-danger" data-delete-custom="${escapeHtml(
                      w.id
                    )}" type="button">${escapeHtml(t('vocabDelete'))}</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    listEl.querySelectorAll('[data-speak-vocab]').forEach((btn) => {
      btn.addEventListener('click', () => window.AudioFX.speak(btn.dataset.speakVocab));
    });

    listEl.querySelectorAll('[data-toggle-master]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleMaster;
        const prev = window.Storage.getWordProgress(id);
        window.Storage.setWordMastered(id, !prev.mastered);
        renderVocab();
      });
    });

    listEl.querySelectorAll('[data-delete-custom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.Storage.deleteCustomWord(btn.dataset.deleteCustom);
        showToast(t('toastWordDeleted'));
        renderVocab();
      });
    });
  }

  // ==================== CUSTOM WORD MODAL ====================
  function renderAddWordModalLabels() {
    const t = window.I18n.t.bind(window.I18n);
    document.getElementById('modal-add-title').textContent = t('modalAddTitle');
    document.getElementById('lbl-nl').textContent = t('fieldNl');
    document.getElementById('input-nl').placeholder = t('fieldNlPh');
    document.getElementById('lbl-pron').textContent = t('fieldPron');
    document.getElementById('input-pron').placeholder = t('fieldPronPh');
    document.getElementById('lbl-en').textContent = t('fieldEn');
    document.getElementById('input-en').placeholder = t('fieldEnPh');
    document.getElementById('lbl-nldef').textContent = t('fieldNlDef');
    document.getElementById('input-nldef').placeholder = t('fieldNlDefPh');
    document.getElementById('lbl-pos').textContent = t('fieldPos');
    document.getElementById('lbl-level').textContent = t('fieldLevel');
    document.getElementById('lbl-ex-nl').textContent = t('fieldExampleNl');
    document.getElementById('input-ex-nl').placeholder = t('fieldExampleNlPh');
    document.getElementById('lbl-ex-en').textContent = t('fieldExampleEn');
    document.getElementById('input-ex-en').placeholder = t('fieldExampleEnPh');
    document.getElementById('btn-cancel-add').textContent = t('btnCancel');
    document.getElementById('btn-save-add').textContent = t('btnSaveWord');

    const posSel = document.getElementById('input-pos');
    const prevPos = posSel.value || 'noun-de';
    const posKeys = ['noun-de', 'noun-het', 'verb', 'sep-verb', 'adj', 'adv', 'phrase', 'false-friend'];
    posSel.innerHTML = posKeys
      .map(
        (k) =>
          `<option value="${k}" ${k === prevPos ? 'selected' : ''}>${escapeHtml(
            window.I18n.getPosLabel(k)
          )}</option>`
      )
      .join('');
  }

  function openAddModal() {
    appState.addModalOpen = true;
    renderAddWordModalLabels();
    document.getElementById('add-word-form').reset();
    document.getElementById('add-word-modal').classList.add('is-open');
    document.getElementById('input-nl').focus();
  }

  function closeAddModal() {
    appState.addModalOpen = false;
    document.getElementById('add-word-modal').classList.remove('is-open');
  }

  // ==================== VIEW SWITCHING & FULL RE-RENDER ====================
  function setView(viewName) {
    appState.view = viewName;
    document.getElementById('view-home').classList.toggle('is-hidden', viewName !== 'home');
    document.getElementById('view-play').classList.toggle('is-hidden', viewName !== 'play');
    document.getElementById('view-grammar').classList.toggle('is-hidden', viewName !== 'grammar');
    const readingView = document.getElementById('view-reading');
    if (readingView) readingView.classList.toggle('is-hidden', viewName !== 'reading');
    document.getElementById('view-vocab').classList.toggle('is-hidden', viewName !== 'vocab');

    renderHeader();
    if (viewName === 'home') {
      renderHome();
    } else if (viewName === 'grammar') {
      if (window.GrammarModule) window.GrammarModule.render();
    } else if (viewName === 'reading') {
      if (window.ReadingModule) window.ReadingModule.render();
    } else if (viewName === 'vocab') {
      renderVocab();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function rerenderEverythingForLanguage() {
    const t = window.I18n.t.bind(window.I18n);
    renderHeader();
    if (appState.view === 'home') {
      renderHome();
    } else if (appState.view === 'play') {
      document.getElementById('btn-back-home').textContent = `← ${t('backHome')}`;
      window.GameEngine.rerender();
    } else if (appState.view === 'grammar') {
      if (window.GrammarModule) window.GrammarModule.render();
    } else if (appState.view === 'reading') {
      if (window.ReadingModule) window.ReadingModule.render();
    } else if (appState.view === 'vocab') {
      renderVocab();
    }
    if (appState.resultsOpen) {
      renderResultsModal();
    }
    if (appState.addModalOpen) {
      renderAddWordModalLabels();
    }
  }

  function switchLanguage(targetLang) {
    const current = window.I18n.getLang();
    const next = targetLang || (current === 'en' ? 'nl' : 'en');
    if (next === current) return;
    window.I18n.setLang(next);
    rerenderEverythingForLanguage();
    showToast(window.I18n.t('toastLangSwitched'));
  }

  // ==================== INITIALIZATION ====================
  function bindEvents() {
    // Brand -> Home
    document.getElementById('brand-link').addEventListener('click', (e) => {
      e.preventDefault();
      window.GameEngine.stop();
      setView('home');
    });

    // Nav tabs
    document.getElementById('nav-home').addEventListener('click', () => {
      window.GameEngine.stop();
      setView('home');
    });

    document.getElementById('nav-grammar').addEventListener('click', () => {
      window.GameEngine.stop();
      setView('grammar');
    });

    const navReadingBtn = document.getElementById('nav-reading');
    if (navReadingBtn) {
      navReadingBtn.addEventListener('click', () => {
        window.GameEngine.stop();
        setView('reading');
      });
    }

    document.getElementById('nav-vocab').addEventListener('click', () => {
      window.GameEngine.stop();
      setView('vocab');
    });

    // Mobile bottom tab bar
    const mNavMap = [
      ['mnav-home', 'home'],
      ['mnav-grammar', 'grammar'],
      ['mnav-reading', 'reading'],
      ['mnav-vocab', 'vocab'],
    ];
    for (const [id, target] of mNavMap) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', () => {
          window.GameEngine.stop();
          setView(target);
        });
      }
    }

    // Top-right Language Switch (繁中 / EN)
    document.getElementById('lang-opt-en').addEventListener('click', () => switchLanguage('en'));
    document.getElementById('lang-opt-nl').addEventListener('click', () => switchLanguage('nl'));

    // Audio controls
    document.getElementById('btn-accent').addEventListener('click', () => {
      const next = window.Storage.getAccent() === 'nl-NL' ? 'nl-BE' : 'nl-NL';
      window.Storage.setAccent(next);
      renderHeader();
      window.AudioFX.speak('Goedendag!');
    });

    document.getElementById('select-speed').addEventListener('change', (e) => {
      const rate = window.Storage.setSpeechRate(Number(e.target.value));
      renderHeader();
      if (appState.view === 'play') {
        window.GameEngine.rerender();
      }
      showToast(window.I18n.t('toastSpeedChanged', { rate }));
    });

    document.getElementById('btn-mute').addEventListener('click', () => {
      window.Storage.setMuted(!window.Storage.isMuted());
      renderHeader();
    });

    // Play view back button
    document.getElementById('btn-back-home').addEventListener('click', () => {
      window.GameEngine.stop();
      setView('home');
    });

    // Vocab view controls
    document.getElementById('vocab-search').addEventListener('input', (e) => {
      appState.vocabSearch = e.target.value;
      renderVocab();
    });

    document.getElementById('vocab-cat-select').addEventListener('change', (e) => {
      appState.vocabCategory = e.target.value;
      renderVocab();
    });

    document.getElementById('btn-practice-filtered').addEventListener('click', () => {
      const list = getFilteredVocabList();
      if (list.length > 0) {
        startGame('quiz', list, appState.quizDirection);
      }
    });

    document.getElementById('btn-open-add-word').addEventListener('click', openAddModal);
    document.getElementById('btn-cancel-add').addEventListener('click', closeAddModal);
    document.getElementById('btn-close-add').addEventListener('click', closeAddModal);

    // Close modals on backdrop click
    document.getElementById('add-word-modal').addEventListener('click', (e) => {
      if (e.target.id === 'add-word-modal') closeAddModal();
    });

    // Custom word form submit
    document.getElementById('add-word-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const t = window.I18n.t.bind(window.I18n);
      const nl = document.getElementById('input-nl').value.trim();
      const pron = document.getElementById('input-pron').value.trim();
      const en = document.getElementById('input-en').value.trim();
      const nlDef = document.getElementById('input-nldef').value.trim();
      const pos = document.getElementById('input-pos').value;
      const level = document.getElementById('input-level').value;
      const exampleNl = document.getElementById('input-ex-nl').value.trim();
      const exampleEn = document.getElementById('input-ex-en').value.trim();

      if (!nl || (!en && !nlDef)) {
        showToast(t('formRequiredAlert'));
        return;
      }

      window.Storage.addCustomWord({
        nl,
        pron,
        en,
        nlDef,
        pos,
        level,
        category: 'custom',
        exampleNl,
        exampleEn,
      });

      closeAddModal();
      showToast(t('toastWordAdded', { word: nl }));
      if (appState.view === 'vocab') renderVocab();
      if (appState.view === 'home') renderHome();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (appState.addModalOpen) {
        if (e.key === 'Escape') closeAddModal();
        return;
      }
      if (appState.resultsOpen) return;
      if (appState.view === 'play') {
        window.GameEngine.handleKeydown(e);
      } else if (appState.view === 'grammar' && window.GrammarModule) {
        window.GrammarModule.handleKeydown(e);
      }
    });
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    const isSecure =
      window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1';
    if (!isSecure) return;

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {
        // Ignore registration errors silently
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    // Apply saved language immediately on boot
    window.I18n.setLang(window.Storage.getLang());
    if (window.ExampleGlossary) {
      window.ExampleGlossary.attachDelegatedHandlers(document.body);
    }
    bindEvents();
    renderAddWordModalLabels();
    setView('home');
    registerServiceWorker();
  });
})();
