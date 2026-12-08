(function () {
  const MESSAGES = {
    en: {
      appTitle: 'Lekker Nederlands! — Dutch A1–B2 Learning Game',
      brandTagline: 'Dutch A1–B2 Adventure',
      navPractice: 'Practice',
      navGrammar: 'Grammar A1–B2',
      navReading: 'Reading & Cloze',
      navVocab: 'Vocabulary & Mistakes',
      navPracticeShort: 'Play',
      navGrammarShort: 'Grammar',
      navReadingShort: 'Reading',
      navVocabShort: 'Vocab',
      installTipTitle: '📱 Offline Mobile Install Tip',
      installTipText:
        'To use on your phone offline: install via Safari (Share → "Add to Home Screen") or Chrome ("Install app" / "Add to Home screen"). Open it once to finish loading, then test in Airplane Mode—it works completely offline!',
      installTipClose: 'Got it',
      accentTooltip: 'Switch Dutch accent (Netherlands NL / Belgium Flemish BE)',
      accentNl: '🇳🇱 NL',
      accentBe: '🇧🇪 BE',
      speedTooltip: 'Choose Dutch speech speed',
      speed050: '🐢 0.5x Very Slow',
      speed065: '🐢 0.65x Slow',
      speed080: '🔊 0.8x Moderate',
      speed100: '⚡ 1.0x Normal',
      toastSpeedChanged: 'Speech speed set to {rate}x',
      soundOn: 'Sound On',
      soundOff: 'Muted',
      soundTooltip: 'Toggle sound effects',
      langSwitchAria: 'Switch interface language (English / Nederlands)',
      exampleTapWordHint: '💡 Tap any Dutch word in the sentence to see its meaning',
      showWordBreakdown: 'Word Breakdown',
      hideWordBreakdown: 'Hide Breakdown',
      baseFormLabel: 'Base form',

      // Hero & stats
      heroEyebrow: '5 minutes a day from A1 beginner to B2 fluency',
      heroTitle: 'Learn Real Dutch Through Play',
      heroSubtitle:
        'Master A1–B2 Dutch with de/het articles, separable verbs, Dutch–English false friends, 10 grammar lessons, graded reading, and CEFR exams.',
      statStreak: 'Day Streak',
      statStreakUnit: 'days',
      statXp: 'Total XP',
      statMastered: 'Mastered',
      statMistakes: 'To Review',
      reviewMistakesNow: 'Review Mistakes ({count})',

      // Filters
      step1Title: '1. Choose Topic & Difficulty',
      catAll: 'All Topics',
      catMistakes: 'Mistake Book',
      catCustom: 'Custom Words',
      levelAll: 'All Levels',
      levelA1: 'A1 Beginner',
      levelA2: 'A2 Elementary',
      levelB1: 'B1 Intermediate',
      levelB2: 'B2 Upper-Int.',
      poolCount: 'Word pool: {count} words',
      poolTooSmall:
        'Not enough words in this filter (need at least {min}). Try another topic or add custom words.',

      // Game mode cards
      step2Title: '2. Pick a Game Mode',
      startBtn: 'Start',
      modeFlashTitle: '3D Flashcards',
      modeFlashSub: 'Flitskaarten',
      modeFlashDesc:
        'Flip cards with de/het articles, pronunciation tips, false-friend alerts, NL/BE audio, and clickable example sentences.',
      modeQuizTitle: 'Lightning Quiz',
      modeQuizSub: 'Snelheidsquiz',
      modeQuizDesc:
        '4-choice challenge with combo streaks, instant feedback, and a Listening mode to sharpen your Dutch ear.',
      modeMatchTitle: 'Word Match',
      modeMatchSub: 'Koppelen',
      modeMatchDesc:
        'Pair Dutch words with their English meanings as quickly as you can with minimal mistakes.',
      modeTypeTitle: 'Spelling Challenge',
      modeTypeSub: 'Spellen',
      modeTypeDesc:
        'Type the Dutch word with a built-in accent toolbar (é ë ï ö ü) and smart de/het article reminders.',

      quizDirNlTarget: 'NL → EN',
      quizDirTargetNl: 'EN → NL',
      quizDirListen: 'Listening',

      // Game header
      backHome: 'Back Home',
      progressLabel: 'Progress {current} / {total}',
      comboBadge: 'Combo x{combo}',
      scoreLabel: 'Session XP',
      mistakesLabel: 'Mistakes',
      timeLabel: 'Time',
      pairsLeftLabel: 'Pairs Left',

      // Flashcards
      flashTapHint: 'Click card or press Space to flip',
      flashExampleLabel: 'Real Example',
      flashNeedReview: 'Still Learning',
      flashKnowIt: 'Got It! (+5 XP)',
      flashPrev: 'Previous',
      flashNext: 'Next',
      flashFinish: 'Finish Deck',
      listenBtn: 'Listen ({rate}x)',
      listenTitle: 'Play pronunciation',
      listenSlowBtn: 'Slower',
      shortcutFlash: 'Shortcuts: Space flip · R listen · ← / → navigate',

      // Quiz
      quizPromptNlToTarget: 'Choose the correct English meaning for this Dutch word',
      quizPromptTargetToNl: 'Choose the matching Dutch word or phrase',
      quizPromptListen: 'Listen carefully and select the matching meaning',
      quizListenBig: 'Play Audio',
      quizCorrectMsg: 'Goed zo! Correct! +{xp} XP',
      quizWrongMsg: 'Almost! The right answer is: {answer}',
      nextQuestion: 'Next Question',
      seeResults: 'See Results',
      shortcutQuiz: 'Shortcuts: Keys 1–4 answer · R replay audio · Enter next',

      // Matching
      matchInstruction: 'Select a Dutch word on the left and its matching English meaning on the right',
      matchLeftHeader: 'Nederlands (Dutch)',
      matchRightHeader: 'English Meaning',

      // Typing
      typePrompt: 'Type the matching Dutch word or expression',
      typePlaceholder: 'Type in Dutch...',
      typeSubmit: 'Check Answer',
      typeHintBtn: 'Hint',
      typeSkipBtn: 'Reveal',
      typeCorrectExact: 'Geweldig! Spot on! +{xp} XP',
      typeCorrectAccent: 'Correct! Watch the accent mark: {answer} · +{xp} XP',
      typeCorrectArticle: 'Correct! Full form with de/het: {answer} · +{xp} XP',
      typeWrong: 'Close! Correct spelling: {answer}',
      typeSkipped: 'Correct spelling: {answer}',
      typeAccentBarLabel: 'Diacritics:',
      shortcutType: 'Shortcuts: Enter check / continue · Click keys to insert',

      // Results Modal
      resultTitleGreat: 'Geweldig! Awesome job!',
      resultTitleGood: 'Goed gedaan! Well done!',
      resultTitleKeepGoing: 'Goed geprobeerd! Keep going!',
      resultAccuracy: 'Accuracy',
      resultXpEarned: 'XP Earned',
      resultBestCombo: 'Best Combo',
      resultTimeUsed: 'Time',
      resultMistakesCount: 'Mistakes',
      resultReviewedCount: 'Cards Viewed',
      resultMasteredNow: 'Mastered',
      resultWrongListTitle: 'Words to Review',
      resultAllPerfect: 'Flawless round! Zero mistakes made!',
      resultPlayAgain: 'Play Again',
      resultReviewWrong: 'Review Missed Words',
      resultBackHome: 'Back to Dashboard',

      // Vocabulary view
      vocabTitle: 'Vocabulary & Mistake Book',
      vocabSubtitle:
        'Browse A1–B2 Dutch words with de/het markers, NL/BE pronunciation, false-friend alerts, or add your own custom words.',
      vocabAddBtn: '+ Add Custom Word',
      vocabSearchPlaceholder: 'Search Dutch, English, or examples...',
      vocabFilterAll: 'All',
      vocabFilterMastered: 'Mastered',
      vocabFilterMistakes: 'Mistakes',
      vocabFilterCustom: 'Custom',
      vocabCategoryAll: 'All Categories',
      vocabEmpty: 'No words match your current filter.',
      vocabMasteredTag: 'Mastered',
      vocabReviewTag: 'Needs Review',
      vocabCustomTag: 'Custom',
      vocabMarkMastered: 'Mark Mastered',
      vocabUnmarkMastered: 'Unmark',
      vocabDelete: 'Delete',
      vocabCountShown: 'Showing {count} words',
      vocabPracticeFiltered: 'Quiz These Words',

      // Custom Word Modal
      modalAddTitle: 'Add Custom Dutch Word',
      fieldNl: 'Dutch Word or Phrase *',
      fieldNlPh: 'e.g. de bibliotheek or gezellig',
      fieldPron: 'Pronunciation Tip (optional)',
      fieldPronPh: 'e.g. khuh-ZEL-likh',
      fieldEn: 'English Meaning *',
      fieldEnPh: 'e.g. library / cozy',
      fieldNlDef: 'Dutch Definition (optional)',
      fieldNlDefPh: 'e.g. plek om boeken te lenen',
      fieldPos: 'Part of Speech',
      fieldLevel: 'Level',
      fieldExampleNl: 'Dutch Example (optional)',
      fieldExampleNlPh: 'e.g. Ik lees een boek in de bibliotheek.',
      fieldExampleEn: 'English Translation (optional)',
      fieldExampleEnPh: 'e.g. I read a book at the library.',
      btnCancel: 'Cancel',
      btnSaveWord: 'Save Word',
      formRequiredAlert: 'Please enter the Dutch word and at least one meaning.',
      toastWordAdded: 'Added custom word: {word}',
      toastWordDeleted: 'Deleted custom word',
      toastLangSwitched: 'Switched to English interface',

      // Grammar module
      grammarTitle: 'A1–B2 Dutch Grammar Guide',
      grammarSubtitle:
        'Clear 3-minute lessons conquering de/het, V2 word order, niet/geen, separable verbs, er, and B2 nuance—with 140 smart questions.',
      grammarCompletedStat: 'Completed {done} / {total} units',
      grammarUnitQuestions: '{count} questions',
      grammarBestScore: 'Best {score}%',
      grammarCompletedTag: 'Completed',
      grammarReadLesson: 'Read Lesson',
      grammarStartQuiz: 'Take Quiz',
      grammarBackList: 'Back to Grammar',
      grammarExamplesTitle: 'Real-Life Examples (Tap speaker to listen)',
      grammarTableHint: '💡 Tap any Dutch phrase in the table to hear it pronounced',
      grammarReadyQuizBtn: 'Start Unit Quiz ({count} questions) →',
      grammarQuizHeader: 'Grammar Quiz · Question {current} / {total}',
      grammarQuizPrompt: 'Choose the best answer to complete the blank',
      grammarCorrectFeedback: 'Goed zo! +{xp} XP',
      grammarWrongFeedback: 'Not quite! The correct answer is: {answer}',
      grammarExplainTitle: 'Grammar Note',
      grammarListenSentence: 'Listen to Full Sentence',
      grammarQuizDoneTitle: 'Unit Quiz Complete!',
      grammarQuizPassNote: 'Awesome! You passed this unit (60%+ marks it complete).',
      grammarQuizRetryNote: 'Score 60% or higher to complete this unit. Review the lesson and try again!',
      grammarRetakeQuiz: 'Retake Quiz',
      grammarReviewLesson: 'Review Lesson',
      grammarShortcutNote: 'Shortcuts: Keys 1–4 choose · R hear sentence · Enter submit / next',
      grammarBankCount: '{bank} in bank · {round} smart-picked/round',
      grammarSmartPoolNote: '🧠 Smart Anti-Repetition: prioritizes unseen & missed questions first',
      grammarTypeChoice: 'Fill in Blank',
      grammarTypeError: 'Spot the Error',
      grammarTypeOrder: 'Sentence Builder',
      grammarTypeType: 'Type Answer',
      grammarErrorPrompt: 'This Dutch sentence has a common grammar mistake. Choose the corrected version.',
      grammarErrorBuggyLabel: 'Sentence with error:',
      grammarOrderPrompt: 'Tap the word tiles in order to build the correct Dutch sentence.',
      grammarOrderTrayHint: 'Tap tiles below to place them here (tap placed tiles to remove)',
      grammarOrderClear: 'Clear',
      grammarOrderCheck: 'Check Order',
      grammarTypePrompt: 'Type the correct Dutch word(s) to complete the sentence.',
      grammarTypePlaceholder: 'Type your answer...',
      grammarTypeCheck: 'Check Answer',
      grammarTypeAccentNote: 'Correct! (Watch the accent: {answer}) +{xp} XP',

      // Reading & Cloze module
      readingTitle: 'A1–B2 Reading & Cloze Passages',
      readingSubtitle:
        '8 graded multi-paragraph Dutch articles with clickable words, sentence breakdowns, 8-blank cloze tests, and comprehension quizzes.',
      readingCompletedStat: 'Completed {done} / {total} passages',
      readingBackList: 'Back to Passages',
      readingReadTab: '📖 Read & Breakdown',
      readingClozeTab: '📝 Cloze Passage',
      readingQuizTab: '🔍 Comprehension',
      readingViewArticle: '📄 Article',
      readingViewLines: '☰ Line-by-Line',
      readingPlayAll: 'Listen All',
      readingPlayingNow: 'Reading {current}/{total}...',
      readingStopAudio: 'Stop Audio',
      readingShowTrans: 'Show Translation',
      readingHideTrans: 'Hide Translation',
      readingTapHint:
        '💡 Tap any Dutch word for its meaning, or click "🔍 Break down" beside any sentence for phrase chunks & grammar notes',
      readingTapHintArticle:
        '💡 Tap any Dutch word for its meaning, or click 🔍 after any sentence for its full breakdown card',
      readingBreakdownBtn: 'Break down',
      readingHideBreakdownBtn: 'Hide',
      readingBreakdownTitle: 'Phrase Breakdown (Tap any chunk to hear)',
      readingNoteLabel: 'Grammar / Culture Note',
      readingSentenceLabel: 'Sentence {num}',
      readingListenSentence: 'Listen to sentence',
      readingParaTransLabel: 'Paragraph {num}',
      readingMetaStats: '~{mins} min · {words} words',
      readingClozeInstruction:
        'Select the best Dutch word for each blank in the passage, then click "Check All Blanks".',
      readingClozeSelectPh: '— Choose —',
      readingClozeCheck: 'Check All Blanks',
      readingClozeReset: 'Try Again',
      readingClozeNeedAll: 'Please fill in all blanks before checking!',
      readingClozeResult: 'Cloze score: {correct} / {total} ({pct}%) · +{xp} XP',
      readingClozeExplainTitle: 'Blank-by-Blank Explanations',
      readingQuizInstruction:
        'Answer these {count} comprehension questions (main idea, detail, inference, tone & True/False) based on the article.',
      readingEvidenceLabel: 'Text evidence:',
      readingQuizScoreTitle: 'Comprehension Complete!',
      readingQuizSummary: 'Scored {correct} / {total} ({pct}%) · +{xp} XP',
      readingQuizRetry: 'Retake Comprehension',
      readingClozeBadge: 'Cloze {score}%',
      readingQuizBadge: 'Quiz {score}%',
      readingOpenBtn: 'Open Passage →',
      readingSentencesCount: '{count} sentences',
      readingClozeCount: '{count} blanks',
      readingQuizCount: '{count} questions',

      // CEFR Roadmap & Certification Exam
      rutaTitle: '🏆 CEFR Level-Up Roadmap (A1 → B2)',
      rutaSubtitle:
        'Practice any level freely, or prove your Dutch level through milestones and a 10-question mixed exam (80%+ to earn your badge)!',
      rutaCurrentCert: 'Certified: {level}',
      rutaNoCertYet: 'No Level Badge Yet',
      rutaTaskWords: 'Master {level} words',
      rutaTaskGrammar: 'Finish {level} grammar',
      rutaTaskExam: 'Level Exam (≥80%)',
      rutaTakeExam: '🎯 Take {level} Exam',
      rutaRetakeExam: '↻ Retake {level} Exam',
      rutaPracticeLevel: 'Practice {level}',
      rutaPassedBadge: '✓ Certified',
      rutaReadyTag: 'Milestones ready!',
      rutaBestScore: 'Best {score}%',
      examHudTitle: '🏆 {level} Level Certification Exam',
      examTypeVocab: 'Vocabulary',
      examTypeGrammar: 'Grammar',
      examPassHeadline: '🎉 Gefeliciteerd! You Passed the {level} Exam!',
      examPassNote: 'You unlocked the {level} Certified Badge! (+50 XP bonus awarded)',
      examFailHeadline: '💪 Almost Ready for {level} Certification!',
      examFailNote: 'Score 80% or higher to unlock the {level} badge. Review missed items below and try again!',

      // POS labels
      pos: {
        'noun-de': 'De-noun',
        'noun-het': 'Het-noun',
        verb: 'Verb',
        'sep-verb': 'Separable Verb',
        adj: 'Adjective',
        adv: 'Adverb',
        phrase: 'Phrase',
        'false-friend': 'False Friend ⚠️',
      },
    },

    nl: {
      appTitle: 'Lekker Nederlands! — Nederlands A1–B2 Leerplatform',
      brandTagline: 'Nederlands A1–B2 Oefenen',
      navPractice: 'Oefenen',
      navGrammar: 'Grammatica A1–B2',
      navReading: 'Lezen & Invullen',
      navVocab: 'Woordenlijst & Fouten',
      navPracticeShort: 'Oefenen',
      navGrammarShort: 'Grammatica',
      navReadingShort: 'Lezen',
      navVocabShort: 'Woorden',
      installTipTitle: '📱 Tip voor offline gebruik op je telefoon',
      installTipText:
        'Wil je deze app offline op je telefoon gebruiken? Installeer via Safari (Deel → "Zet op beginscherm") of Chrome ("App installeren"). Open één keer om te laden en test in vliegtuigmodus: alles werkt offline!',
      installTipClose: 'Begrepen',
      accentTooltip: 'Wissel Nederlands accent (Nederland NL / Vlaams BE)',
      accentNl: '🇳🇱 NL',
      accentBe: '🇧🇪 BE',
      speedTooltip: 'Kies spreeksnelheid',
      speed050: '🐢 0.5x Heel traag',
      speed065: '🐢 0.65x Traag',
      speed080: '🔊 0.8x Normaal-',
      speed100: '⚡ 1.0x Normaal',
      toastSpeedChanged: 'Spreeksnelheid ingesteld op {rate}x',
      soundOn: 'Geluid aan',
      soundOff: 'Gedempt',
      soundTooltip: 'Geluidseffecten aan/uit',
      langSwitchAria: 'Wissel interfacetaal (English / Nederlands)',
      exampleTapWordHint: '💡 Tik op een Nederlands woord voor de betekenis',
      showWordBreakdown: 'Woord voor woord',
      hideWordBreakdown: 'Verberg uitleg',
      baseFormLabel: 'Grondvorm',

      // Hero & stats
      heroEyebrow: '5 minuten per dag van A1-beginner naar B2-vloeiend',
      heroTitle: 'Leer echt Nederlands door te spelen',
      heroSubtitle:
        'Oefen A1–B2 Nederlands met de/het-lidwoorden, scheidbare werkwoorden, valse vrienden, 10 grammaticalessen, leesteksten en CEFR-examens.',
      statStreak: 'Dagreeks',
      statStreakUnit: 'dagen',
      statXp: 'Totaal XP',
      statMastered: 'Geleerd',
      statMistakes: 'Te herhalen',
      reviewMistakesNow: 'Herhaal fouten ({count})',

      // Filters
      step1Title: '1. Kies onderwerp en niveau',
      catAll: 'Alle onderwerpen',
      catMistakes: 'Foutenboek',
      catCustom: 'Eigen woorden',
      levelAll: 'Alle niveaus',
      levelA1: 'A1 Beginner',
      levelA2: 'A2 Basis',
      levelB1: 'B1 Gevorderd',
      levelB2: 'B2 Hoog-gevorderd',
      poolCount: 'Woordenbank: {count} woorden',
      poolTooSmall:
        'Niet genoeg woorden in dit filter (minimaal {min} nodig). Kies een ander onderwerp of voeg woorden toe.',

      // Game mode cards
      step2Title: '2. Kies een spelmodus',
      startBtn: 'Start',
      modeFlashTitle: '3D Flitskaarten',
      modeFlashSub: 'Flashcards',
      modeFlashDesc:
        'Draai kaarten met de/het, uitspraaktips, NL/BE-audio en klikbare voorbeeldzinnen.',
      modeQuizTitle: 'Snelheidsquiz',
      modeQuizSub: 'Lightning Quiz',
      modeQuizDesc:
        'Meerkeuzequiz met combobonussen, directe feedback en een luistermodus.',
      modeMatchTitle: 'Koppelen',
      modeMatchSub: 'Word Match',
      modeMatchDesc:
        'Koppel Nederlandse woorden zo snel mogelijk aan hun betekenis met zo min mogelijk fouten.',
      modeTypeTitle: 'Spellen',
      modeTypeSub: 'Spelling Challenge',
      modeTypeDesc:
        'Typ het Nederlandse woord met accentknoppen (é ë ï ö ü) en slimme de/het-tips.',

      quizDirNlTarget: 'NL → Uitleg',
      quizDirTargetNl: 'Uitleg → NL',
      quizDirListen: 'Luisteren',

      // Game header
      backHome: 'Terug naar start',
      progressLabel: 'Voortgang {current} / {total}',
      comboBadge: 'Combo x{combo}',
      scoreLabel: 'Sessie XP',
      mistakesLabel: 'Fouten',
      timeLabel: 'Tijd',
      pairsLeftLabel: 'Paren over',

      // Flashcards
      flashTapHint: 'Tik op de kaart of druk op Spatie om te draaien',
      flashExampleLabel: 'Voorbeeldzin',
      flashNeedReview: 'Nog oefenen',
      flashKnowIt: 'Ken ik! (+5 XP)',
      flashPrev: 'Vorige',
      flashNext: 'Volgende',
      flashFinish: 'Afronden',
      listenBtn: 'Luister ({rate}x)',
      listenTitle: 'Uitspraak afspelen',
      listenSlowBtn: 'Trager',
      shortcutFlash: 'Sneltoetsen: Spatie draaien · R luisteren · ← / → volgende',

      // Quiz
      quizPromptNlToTarget: 'Kies de juiste betekenis voor dit Nederlandse woord',
      quizPromptTargetToNl: 'Kies het bijpassende Nederlandse woord',
      quizPromptListen: 'Luister goed en kies de juiste betekenis',
      quizListenBig: 'Audio afspelen',
      quizCorrectMsg: 'Goed zo! +{xp} XP',
      quizWrongMsg: 'Bijna! Het juiste antwoord is: {answer}',
      nextQuestion: 'Volgende vraag',
      seeResults: 'Bekijk resultaat',
      shortcutQuiz: 'Sneltoetsen: Toetsen 1–4 antwoorden · R herhalen · Enter volgende',

      // Matching
      matchInstruction: 'Kies een Nederlands woord links en de bijpassende betekenis rechts',
      matchLeftHeader: 'Nederlands',
      matchRightHeader: 'Betekenis',

      // Typing
      typePrompt: 'Typ het bijpassende Nederlandse woord',
      typePlaceholder: 'Typ in het Nederlands...',
      typeSubmit: 'Controleer',
      typeHintBtn: 'Hint',
      typeSkipBtn: 'Toon antwoord',
      typeCorrectExact: 'Geweldig! Helemaal goed! +{xp} XP',
      typeCorrectAccent: 'Goed! Let op het accent: {answer} · +{xp} XP',
      typeCorrectArticle: 'Goed! Volledige vorm met de/het: {answer} · +{xp} XP',
      typeWrong: 'Bijna! Juiste spelling: {answer}',
      typeSkipped: 'Juiste spelling: {answer}',
      typeAccentBarLabel: 'Accenten:',
      shortcutType: 'Sneltoetsen: Enter controleren / volgende',

      // Results Modal
      resultTitleGreat: 'Geweldig! Topwerk!',
      resultTitleGood: 'Goed gedaan! Mooie vooruitgang!',
      resultTitleKeepGoing: 'Goed geprobeerd! Blijf oefenen!',
      resultAccuracy: 'Nauwkeurigheid',
      resultXpEarned: 'XP verdiend',
      resultBestCombo: 'Beste combo',
      resultTimeUsed: 'Tijd',
      resultMistakesCount: 'Fouten',
      resultReviewedCount: 'Kaarten bekeken',
      resultMasteredNow: 'Geleerd',
      resultWrongListTitle: 'Woorden om te herhalen',
      resultAllPerfect: 'Foutloze ronde! Alles in één keer goed!',
      resultPlayAgain: 'Nog een keer',
      resultReviewWrong: 'Oefen fouten',
      resultBackHome: 'Terug naar overzicht',

      // Vocabulary view
      vocabTitle: 'Woordenlijst & Foutenboek',
      vocabSubtitle:
        'Blader door A1–B2 woorden met de/het, NL/BE-uitspraak en voorbeeldzinnen, of voeg eigen woorden toe.',
      vocabAddBtn: '+ Woord toevoegen',
      vocabSearchPlaceholder: 'Zoek Nederlands, Engels of voorbeelden...',
      vocabFilterAll: 'Alles',
      vocabFilterMastered: 'Geleerd',
      vocabFilterMistakes: 'Fouten',
      vocabFilterCustom: 'Eigen',
      vocabCategoryAll: 'Alle categorieën',
      vocabEmpty: 'Geen woorden gevonden voor dit filter.',
      vocabMasteredTag: 'Geleerd',
      vocabReviewTag: 'Herhalen',
      vocabCustomTag: 'Eigen',
      vocabMarkMastered: 'Markeer geleerd',
      vocabUnmarkMastered: 'Ongedaan maken',
      vocabDelete: 'Verwijderen',
      vocabCountShown: '{count} woorden getoond',
      vocabPracticeFiltered: 'Oefen dit filter',

      // Custom Word Modal
      modalAddTitle: 'Eigen Nederlands woord toevoegen',
      fieldNl: 'Nederlands woord of uitdrukking *',
      fieldNlPh: 'bijv. de bibliotheek of gezellig',
      fieldPron: 'Uitspraaktip (optioneel)',
      fieldPronPh: 'bijv. khuh-ZEL-likh',
      fieldEn: 'Engelse betekenis *',
      fieldEnPh: 'bijv. library / cozy',
      fieldNlDef: 'Nederlandse uitleg (optioneel)',
      fieldNlDefPh: 'bijv. plek om boeken te lenen',
      fieldPos: 'Woordsoort',
      fieldLevel: 'Niveau',
      fieldExampleNl: 'Nederlandse voorbeeldzin (optioneel)',
      fieldExampleNlPh: 'bijv. Ik lees een boek in de bibliotheek.',
      fieldExampleEn: 'Engelse vertaling (optioneel)',
      fieldExampleEnPh: 'bijv. I read a book at the library.',
      btnCancel: 'Annuleren',
      btnSaveWord: 'Opslaan',
      formRequiredAlert: 'Vul het Nederlandse woord en minstens één betekenis in.',
      toastWordAdded: 'Eigen woord toegevoegd: {word}',
      toastWordDeleted: 'Woord verwijderd',
      toastLangSwitched: 'Nederlandse onderdompeling actief',

      // Grammar module
      grammarTitle: 'Grammatica A1–B2',
      grammarSubtitle:
        'Heldere lessen van 3 minuten over de/het, woordvolgorde, niet/geen, scheidbare werkwoorden, er en B2-nuances — met 140 slimme vragen.',
      grammarCompletedStat: '{done} / {total} lessen afgerond',
      grammarUnitQuestions: '{count} vragen',
      grammarBestScore: 'Beste {score}%',
      grammarCompletedTag: 'Afgerond',
      grammarReadLesson: 'Lees uitleg',
      grammarStartQuiz: 'Start quiz',
      grammarBackList: 'Terug naar grammatica',
      grammarExamplesTitle: 'Voorbeeldzinnen (tik op luidspreker)',
      grammarTableHint: '💡 Tik op een Nederlandse zin in de tabel om te luisteren',
      grammarReadyQuizBtn: 'Start quiz van deze les ({count} vragen) →',
      grammarQuizHeader: 'Grammaticaquiz · Vraag {current} / {total}',
      grammarQuizPrompt: 'Kies het beste antwoord om de zin aan te vullen',
      grammarCorrectFeedback: 'Goed zo! +{xp} XP',
      grammarWrongFeedback: 'Bijna! Het juiste antwoord is: {answer}',
      grammarExplainTitle: 'Grammatica-uitleg',
      grammarListenSentence: 'Luister naar hele zin',
      grammarQuizDoneTitle: 'Lesquiz afgerond!',
      grammarQuizPassNote: 'Top! Je bent geslaagd voor deze les (60%+ is voldoende).',
      grammarQuizRetryNote: 'Haal 60% of hoger om deze les af te ronden. Bekijk de uitleg nog eens!',
      grammarRetakeQuiz: 'Opnieuw proberen',
      grammarReviewLesson: 'Bekijk uitleg',
      grammarShortcutNote: 'Sneltoetsen: 1–4 kiezen · R luisteren · Enter volgende',
      grammarBankCount: '{bank} vragen · {round} slim gekozen/ronde',
      grammarSmartPoolNote: '🧠 Slimme variatie: nieuwe en eerder gemiste vragen komen eerst',
      grammarTypeChoice: 'Invullen',
      grammarTypeError: 'Zoek de fout',
      grammarTypeOrder: 'Zin bouwen',
      grammarTypeType: 'Zelf typen',
      grammarErrorPrompt: 'In deze zin zit een veelgemaakte fout. Kies de juiste versie.',
      grammarErrorBuggyLabel: 'Zin met fout:',
      grammarOrderPrompt: 'Tik de woorden in de juiste volgorde om een correcte zin te maken.',
      grammarOrderTrayHint: 'Tik hieronder op woorden (tik op een geplaatst woord om te verwijderen)',
      grammarOrderClear: 'Wissen',
      grammarOrderCheck: 'Controleer volgorde',
      grammarTypePrompt: 'Typ het juiste Nederlandse woord in het vak.',
      grammarTypePlaceholder: 'Typ je antwoord...',
      grammarTypeCheck: 'Controleer',
      grammarTypeAccentNote: 'Goed! (Let op het accent: {answer}) +{xp} XP',

      // Reading & Cloze module
      readingTitle: 'Lezen & Invulteksten (A1–B2)',
      readingSubtitle:
        '8 artikelen op niveau met alinea’s, tikbare woorden, zinsontleding, invuloefeningen met 8 vakjes en tekstbegrip.',
      readingCompletedStat: '{done} / {total} teksten afgerond',
      readingBackList: 'Terug naar teksten',
      readingReadTab: '📖 Lezen & Ontleden',
      readingClozeTab: '📝 Invultekst',
      readingQuizTab: '🔍 Tekstbegrip',
      readingViewArticle: '📄 Artikel',
      readingViewLines: '☰ Zin voor zin',
      readingPlayAll: 'Lees alles voor',
      readingPlayingNow: 'Leest voor {current}/{total}...',
      readingStopAudio: 'Stop audio',
      readingShowTrans: 'Toon vertaling',
      readingHideTrans: 'Verberg vertaling',
      readingTapHint:
        '💡 Tik op elk woord voor de vertaling, of klik op "🔍 Ontleed" naast een zin voor zinsdelen en grammaticatips',
      readingTapHintArticle:
        '💡 Tik op elk woord voor de betekenis, of klik op 🔍 na een zin voor zinsontleding en grammaticatips',
      readingBreakdownBtn: 'Ontleed',
      readingHideBreakdownBtn: 'Verberg',
      readingBreakdownTitle: 'Zinsdelen (tik op een deel om te luisteren)',
      readingNoteLabel: 'Grammatica- / Cultuurtip',
      readingSentenceLabel: 'Zin {num}',
      readingListenSentence: 'Luister naar zin',
      readingParaTransLabel: 'Alinea {num}',
      readingMetaStats: '~{mins} min · {words} woorden',
      readingClozeInstruction:
        'Kies het juiste woord voor elk vakje in de tekst en klik op "Alles nakijken".',
      readingClozeSelectPh: '— Kies —',
      readingClozeCheck: 'Alles nakijken',
      readingClozeReset: 'Opnieuw maken',
      readingClozeNeedAll: 'Vul eerst alle vakjes in!',
      readingClozeResult: 'Score invultekst: {correct} / {total} ({pct}%) · +{xp} XP',
      readingClozeExplainTitle: 'Uitleg per vakje',
      readingQuizInstruction:
        'Beantwoord deze {count} vragen over hoofdgedachte, details, nuance en Waar/Niet waar.',
      readingEvidenceLabel: 'Bewijs in tekst:',
      readingQuizScoreTitle: 'Tekstbegrip afgerond!',
      readingQuizSummary: 'Score: {correct} / {total} ({pct}%) · +{xp} XP',
      readingQuizRetry: 'Opnieuw maken',
      readingClozeBadge: 'Invul {score}%',
      readingQuizBadge: 'Quiz {score}%',
      readingOpenBtn: 'Open tekst →',
      readingSentencesCount: '{count} zinnen',
      readingClozeCount: '{count} vakjes',
      readingQuizCount: '{count} vragen',

      // CEFR Roadmap & Certification Exam
      rutaTitle: '🏆 CEFR Niveautraject (A1 → B2)',
      rutaSubtitle:
        'Oefen vrij op elk niveau of haal je niveaubadge met een gemengd examen van 10 vragen (80%+ om te slagen)!',
      rutaCurrentCert: 'Behaald: {level}',
      rutaNoCertYet: 'Nog geen badge',
      rutaTaskWords: 'Leer {level}-woorden',
      rutaTaskGrammar: 'Rond {level}-grammatica af',
      rutaTaskExam: 'Niveau-examen (≥80%)',
      rutaTakeExam: '🎯 Start {level}-examen',
      rutaRetakeExam: '↻ Herkans {level}-examen',
      rutaPracticeLevel: 'Oefen {level}',
      rutaPassedBadge: '✓ Behaald',
      rutaReadyTag: 'Klaar voor examen!',
      rutaBestScore: 'Beste {score}%',
      examHudTitle: '🏆 {level} Certificaatexamen',
      examTypeVocab: 'Woordenschat',
      examTypeGrammar: 'Grammatica',
      examPassHeadline: '🎉 Gefeliciteerd! Geslaagd voor {level}!',
      examPassNote: 'Je hebt de {level}-badge vrijgespeeld! (+50 XP bonus)',
      examFailHeadline: '💪 Bijna klaar voor het {level}-certificaat!',
      examFailNote: 'Haal 80% of meer voor de {level}-badge. Bekijk de fouten hieronder en probeer opnieuw!',

      // POS labels
      pos: {
        'noun-de': 'De-woord',
        'noun-het': 'Het-woord',
        verb: 'Werkwoord',
        'sep-verb': 'Scheidbaar ww.',
        adj: 'Bijvoeglijk nw.',
        adv: 'Bijwoord',
        phrase: 'Uitdrukking',
        'false-friend': 'Valse vriend ⚠️',
      },
    },
  };

  const I18n = {
    getLang() {
      return window.Storage ? window.Storage.getLang() : 'en';
    },

    setLang(lang) {
      const normalized = lang === 'nl' ? 'nl' : 'en';
      if (window.Storage) {
        window.Storage.setLang(normalized);
      }
      document.documentElement.lang = normalized;
      document.title = this.t('appTitle');
      return normalized;
    },

    t(key, vars = {}) {
      const lang = this.getLang();
      const dict = MESSAGES[lang] || MESSAGES.en;
      let str = dict[key];
      if (str === undefined) {
        str = MESSAGES.en[key] || key;
      }
      if (typeof str !== 'string') return str;
      return str.replace(/\{(\w+)\}/g, (_, k) =>
        vars[k] !== undefined ? String(vars[k]) : `{${k}}`
      );
    },

    getPosLabel(posKey) {
      const lang = this.getLang();
      const map = (MESSAGES[lang] && MESSAGES[lang].pos) || MESSAGES.en.pos;
      return map[posKey] || posKey;
    },

    getCategoryName(catId) {
      if (catId === 'all') return this.t('catAll');
      if (catId === 'mistakes') return this.t('catMistakes');
      if (catId === 'custom') return this.t('catCustom');
      const cats = (window.VocabData && window.VocabData.CATEGORIES) || [];
      const found = cats.find((c) => c.id === catId);
      if (!found) return catId;
      return this.getLang() === 'nl' ? found.nl : found.en;
    },

    getWordMeaning(word) {
      if (!word) return '';
      if (this.getLang() === 'nl') {
        return word.nlDef || word.en || '';
      }
      return word.en || word.nlDef || '';
    },

    getWordWarning(word) {
      if (!word || !word.warning) return '';
      return this.getLang() === 'nl'
        ? word.warning.nl || word.warning.en || ''
        : word.warning.en || word.warning.nl || '';
    },

    getWordExampleTranslation(word) {
      if (!word) return '';
      return word.exampleEn || '';
    },
  };

  window.I18n = I18n;
})();
