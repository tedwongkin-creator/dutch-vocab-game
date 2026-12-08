(function () {
  const STORAGE_KEY = 'lekker_nl_state_v1';
  const ALLOWED_SPEEDS = [0.5, 0.65, 0.8, 1.0];

  const DEFAULT_STATE = {
    lang: 'en', // 'en' | 'nl'
    accent: 'nl-NL', // 'nl-NL' | 'nl-BE'
    speechRate: 0.8, // 0.5 | 0.65 | 0.8 | 1.0
    muted: false,
    xp: 0,
    streak: {
      count: 0,
      lastDate: null,
    },
    stats: {
      totalReviewed: 0,
      totalCorrect: 0,
      sessionsCompleted: 0,
    },
    wordProgress: {},
    grammarProgress: {},
    grammarHistory: {},
    readingProgress: {},
    examBadges: {},
    installTipDismissed: false,
    customWords: [],
  };

  function getTodayKey() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function getYesterdayKey() {
    const dt = new Date();
    dt.setDate(dt.getDate() - 1);
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaults();
      const parsed = JSON.parse(raw);
      const merged = cloneDefaults();
      merged.lang = parsed.lang === 'nl' ? 'nl' : 'en';
      merged.accent = parsed.accent === 'nl-BE' ? 'nl-BE' : 'nl-NL';
      if (typeof parsed.speechRate === 'number' && ALLOWED_SPEEDS.includes(parsed.speechRate)) {
        merged.speechRate = parsed.speechRate;
      }
      merged.muted = Boolean(parsed.muted);
      merged.xp = Number(parsed.xp) || 0;
      if (parsed.streak && typeof parsed.streak === 'object') {
        merged.streak.count = Number(parsed.streak.count) || 0;
        merged.streak.lastDate = parsed.streak.lastDate || null;
      }
      if (parsed.stats && typeof parsed.stats === 'object') {
        merged.stats.totalReviewed = Number(parsed.stats.totalReviewed) || 0;
        merged.stats.totalCorrect = Number(parsed.stats.totalCorrect) || 0;
        merged.stats.sessionsCompleted = Number(parsed.stats.sessionsCompleted) || 0;
      }
      if (parsed.wordProgress && typeof parsed.wordProgress === 'object') {
        merged.wordProgress = parsed.wordProgress;
      }
      if (parsed.grammarProgress && typeof parsed.grammarProgress === 'object') {
        merged.grammarProgress = parsed.grammarProgress;
      }
      if (parsed.grammarHistory && typeof parsed.grammarHistory === 'object') {
        merged.grammarHistory = parsed.grammarHistory;
      }
      if (parsed.readingProgress && typeof parsed.readingProgress === 'object') {
        merged.readingProgress = parsed.readingProgress;
      }
      if (parsed.examBadges && typeof parsed.examBadges === 'object') {
        merged.examBadges = parsed.examBadges;
      }
      merged.installTipDismissed = Boolean(parsed.installTipDismissed);
      if (Array.isArray(parsed.customWords)) {
        merged.customWords = parsed.customWords;
      }
      return merged;
    } catch (e) {
      return cloneDefaults();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function touchStreak() {
    const today = getTodayKey();
    if (state.streak.lastDate === today) return;
    if (state.streak.lastDate === getYesterdayKey()) {
      state.streak.count += 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
  }

  function getActiveStreak() {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    if (state.streak.lastDate === today || state.streak.lastDate === yesterday) {
      return state.streak.count;
    }
    return 0;
  }

  const Storage = {
    getState() {
      return state;
    },

    getLang() {
      return state.lang;
    },

    setLang(lang) {
      state.lang = lang === 'nl' ? 'nl' : 'en';
      saveState();
      return state.lang;
    },

    getAccent() {
      return state.accent;
    },

    setAccent(accent) {
      state.accent = accent === 'nl-BE' ? 'nl-BE' : 'nl-NL';
      saveState();
    },

    getAllowedSpeeds() {
      return ALLOWED_SPEEDS.slice();
    },

    getSpeechRate() {
      return state.speechRate;
    },

    setSpeechRate(val) {
      const num = Number(val);
      state.speechRate = ALLOWED_SPEEDS.includes(num) ? num : 0.8;
      saveState();
      return state.speechRate;
    },

    isMuted() {
      return state.muted;
    },

    setMuted(val) {
      state.muted = Boolean(val);
      saveState();
    },

    getAllWords() {
      const builtIn = (window.VocabData && window.VocabData.WORDS) || [];
      return [...state.customWords, ...builtIn];
    },

    getCustomWords() {
      return state.customWords;
    },

    addCustomWord(wordObj) {
      const id = 'custom_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
      const entry = {
        id,
        nl: wordObj.nl.trim(),
        pron: (wordObj.pron || '').trim(),
        en: (wordObj.en || '').trim(),
        nlDef: (wordObj.nlDef || '').trim(),
        pos: wordObj.pos || 'noun-de',
        category: wordObj.category || 'custom',
        level: wordObj.level || 'A1',
        exampleNl: (wordObj.exampleNl || '').trim(),
        exampleEn: (wordObj.exampleEn || '').trim(),
        isCustom: true,
      };
      state.customWords.unshift(entry);
      saveState();
      return entry;
    },

    deleteCustomWord(id) {
      state.customWords = state.customWords.filter((w) => w.id !== id);
      delete state.wordProgress[id];
      saveState();
    },

    getWordProgress(id) {
      return (
        state.wordProgress[id] || {
          correct: 0,
          wrong: 0,
          mastered: false,
          needsReview: false,
          lastSeen: 0,
        }
      );
    },

    recordAnswer(wordId, isCorrect, xpEarned = 0) {
      touchStreak();
      const prev = this.getWordProgress(wordId);
      state.wordProgress[wordId] = {
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
        mastered: isCorrect ? prev.mastered || prev.correct + 1 >= 3 : false,
        needsReview: !isCorrect,
        lastSeen: Date.now(),
      };
      state.stats.totalReviewed += 1;
      if (isCorrect) state.stats.totalCorrect += 1;
      if (xpEarned > 0) state.xp += xpEarned;
      saveState();
    },

    setWordMastered(wordId, mastered) {
      touchStreak();
      const prev = this.getWordProgress(wordId);
      state.wordProgress[wordId] = {
        ...prev,
        mastered: Boolean(mastered),
        needsReview: mastered ? false : prev.needsReview,
        lastSeen: Date.now(),
      };
      saveState();
    },

    markNeedsReview(wordId) {
      touchStreak();
      const prev = this.getWordProgress(wordId);
      state.wordProgress[wordId] = {
        ...prev,
        mastered: false,
        needsReview: true,
        lastSeen: Date.now(),
      };
      saveState();
    },

    addXp(amount) {
      if (!amount || amount <= 0) return;
      touchStreak();
      state.xp += amount;
      saveState();
    },

    completeSession(bonusXp = 0) {
      touchStreak();
      state.stats.sessionsCompleted += 1;
      if (bonusXp > 0) state.xp += bonusXp;
      saveState();
    },

    getMasteredCount() {
      const allIds = new Set(this.getAllWords().map((w) => w.id));
      let count = 0;
      for (const [id, p] of Object.entries(state.wordProgress)) {
        if (allIds.has(id) && p.mastered) count += 1;
      }
      return count;
    },

    getMistakeWords() {
      return this.getAllWords().filter((w) => {
        const p = state.wordProgress[w.id];
        return p && p.needsReview;
      });
    },

    getGrammarProgress(unitId) {
      return (
        (state.grammarProgress && state.grammarProgress[unitId]) || {
          completed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordGrammarQuiz(unitId, scorePct, xpEarned = 0) {
      touchStreak();
      if (!state.grammarProgress) state.grammarProgress = {};
      const prev = this.getGrammarProgress(unitId);
      state.grammarProgress[unitId] = {
        completed: prev.completed || scorePct >= 60,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      if (xpEarned > 0) state.xp += xpEarned;
      state.stats.sessionsCompleted += 1;
      saveState();
    },

    getCompletedGrammarCount() {
      if (!state.grammarProgress) return 0;
      return Object.values(state.grammarProgress).filter((p) => p && p.completed).length;
    },

    getGrammarQuestionStat(qKey) {
      return (
        (state.grammarHistory && state.grammarHistory[qKey]) || {
          seen: 0,
          correct: 0,
          wrong: 0,
          lastSeen: 0,
        }
      );
    },

    recordGrammarQuestion(qKey, isCorrect) {
      if (!qKey) return;
      if (!state.grammarHistory) state.grammarHistory = {};
      const prev = this.getGrammarQuestionStat(qKey);
      state.grammarHistory[qKey] = {
        seen: (prev.seen || 0) + 1,
        correct: (prev.correct || 0) + (isCorrect ? 1 : 0),
        wrong: (prev.wrong || 0) + (isCorrect ? 0 : 1),
        lastSeen: Date.now(),
      };
      saveState();
    },

    getReadingProgress(passageId) {
      return (
        (state.readingProgress && state.readingProgress[passageId]) || {
          clozeBest: 0,
          clozeDone: false,
          quizBest: 0,
          quizDone: false,
        }
      );
    },

    recordReadingProgress(passageId, mode, scorePct, xpEarned = 0) {
      touchStreak();
      if (!state.readingProgress) state.readingProgress = {};
      const prev = this.getReadingProgress(passageId);
      const next = { ...prev };
      if (mode === 'cloze') {
        next.clozeBest = Math.max(prev.clozeBest || 0, scorePct);
        next.clozeDone = prev.clozeDone || scorePct >= 60;
      } else if (mode === 'quiz') {
        next.quizBest = Math.max(prev.quizBest || 0, scorePct);
        next.quizDone = prev.quizDone || scorePct >= 60;
      }
      state.readingProgress[passageId] = next;
      if (xpEarned > 0) state.xp += xpEarned;
      state.stats.sessionsCompleted += 1;
      saveState();
      return next;
    },

    getCompletedReadingCount() {
      if (!state.readingProgress) return 0;
      return Object.values(state.readingProgress).filter(
        (p) => p && (p.clozeDone || p.quizDone)
      ).length;
    },

    getExamProgress(level) {
      return (
        (state.examBadges && state.examBadges[level]) || {
          passed: false,
          bestScore: 0,
          attempts: 0,
        }
      );
    },

    recordLevelExam(level, scorePct, xpEarned = 0) {
      touchStreak();
      if (!state.examBadges) state.examBadges = {};
      const prev = this.getExamProgress(level);
      const passedNow = scorePct >= 80;
      state.examBadges[level] = {
        passed: prev.passed || passedNow,
        bestScore: Math.max(prev.bestScore || 0, scorePct),
        attempts: (prev.attempts || 0) + 1,
      };
      if (xpEarned > 0) state.xp += xpEarned;
      state.stats.sessionsCompleted += 1;
      saveState();
      return state.examBadges[level];
    },

    getLevelMilestones(level) {
      const allWords = this.getAllWords().filter((w) => w.level === level);
      let masteredWords = 0;
      for (const w of allWords) {
        const p = state.wordProgress[w.id];
        if (p && p.mastered) masteredWords += 1;
      }
      const wordGoal = Math.min(20, Math.max(10, Math.round(allWords.length * 0.5)));

      const levelUnits = ((window.GrammarData && window.GrammarData.UNITS) || []).filter(
        (u) => u.level === level
      );
      let completedGrammar = 0;
      for (const u of levelUnits) {
        const gp = state.grammarProgress && state.grammarProgress[u.id];
        if (gp && gp.completed) completedGrammar += 1;
      }
      const grammarGoal = Math.min(levelUnits.length, 2);
      const exam = this.getExamProgress(level);

      return {
        level,
        masteredWords,
        totalLevelWords: allWords.length,
        wordGoal,
        completedGrammar,
        totalLevelGrammar: levelUnits.length,
        grammarGoal,
        examPassed: exam.passed,
        examBest: exam.bestScore,
        examAttempts: exam.attempts,
        tasksReady: masteredWords >= wordGoal && completedGrammar >= grammarGoal,
      };
    },

    getHighestCertifiedLevel() {
      const order = ['B2', 'B1', 'A2', 'A1'];
      for (const lv of order) {
        if (this.getExamProgress(lv).passed) return lv;
      }
      return null;
    },

    isInstallTipDismissed() {
      return Boolean(state.installTipDismissed);
    },

    dismissInstallTip() {
      state.installTipDismissed = true;
      saveState();
    },

    getActiveStreak,
  };

  window.Storage = Storage;
})();
