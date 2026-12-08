(function () {
  let audioCtx = null;
  let cachedVoices = [];
  let bestVoiceCache = {};
  let speechSessionId = 0;
  let activeUtterance = null;

  const ROBOTIC_VOICE_RE =
    /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|espeak)\b/i;

  const NATURAL_NAMED_RE =
    /\b(xander|claire|ellen|fenna|maarten|colette|arnaud|dena|frank|lotte|ruben|laura|anna|bart)\b/i;

  function isRoboticVoice(voice) {
    if (!voice || !voice.name) return false;
    return ROBOTIC_VOICE_RE.test(voice.name);
  }

  function getVoiceTier(voice) {
    if (!voice || !voice.name) return 'standard';
    if (isRoboticVoice(voice)) return 'robotic';
    const name = voice.name;
    if (/online\s*\(natural\)|neural|google\s+nederlands/i.test(name)) {
      return 'neural';
    }
    if (/premium|enhanced|siri|verbeterd/i.test(name)) {
      return 'enhanced';
    }
    if (NATURAL_NAMED_RE.test(name)) {
      return 'natural';
    }
    return 'standard';
  }

  function scoreVoice(voice, preferredAccent) {
    if (!voice || !voice.lang) return -9999;
    const lang = voice.lang.toLowerCase().replace('_', '-');
    if (!lang.startsWith('nl')) return -9999;

    const name = voice.name || '';
    const pref = (preferredAccent || 'nl-NL').toLowerCase();
    let score = 0;

    if (isRoboticVoice(voice)) {
      score -= 1000;
    }

    const tier = getVoiceTier(voice);
    if (tier === 'neural') score += 130;
    else if (tier === 'enhanced') score += 100;
    else if (tier === 'natural') score += 70;
    else if (tier === 'standard') score += 20;

    if (/compact/i.test(name)) {
      score -= 15;
    }

    if (lang === pref) {
      score += 35;
    } else if (pref === 'nl-nl' && lang === 'nl') {
      score += 24;
    } else {
      score += 12;
    }

    if (voice.localService === false && tier === 'neural') {
      score += 10;
    }

    return score;
  }

  function refreshVoices() {
    if (!('speechSynthesis' in window)) return;
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
      cachedVoices = voices;
      bestVoiceCache = {};
    }
  }

  if ('speechSynthesis' in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function pickDutchVoice(preferredAccent) {
    const accent = preferredAccent || (window.Storage ? window.Storage.getAccent() : 'nl-NL');

    if (!cachedVoices.length) {
      refreshVoices();
    }
    if (!cachedVoices.length) return null;

    if (bestVoiceCache[accent] !== undefined) {
      return bestVoiceCache[accent];
    }

    let bestVoice = null;
    let bestScore = -Infinity;
    for (const v of cachedVoices) {
      if (!v.lang || !v.lang.toLowerCase().replace('_', '-').startsWith('nl')) continue;
      const s = scoreVoice(v, accent);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }

    bestVoiceCache[accent] = bestVoice;
    return bestVoice;
  }

  function getAudioContext() {
    if (window.Storage && window.Storage.isMuted()) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration, type = 'sine', gainPeak = 0.12, delay = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  const AudioFX = {
    isRoboticVoice,
    getVoiceTier,
    scoreVoice,

    stopSpeech() {
      speechSessionId += 1;
      activeUtterance = null;
      try {
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
        }
      } catch (e) {}
    },

    speak(text, options = {}) {
      if (!text) return false;
      if (!('speechSynthesis' in window)) return false;
      const mySession = ++speechSessionId;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        activeUtterance = utter;
        const accent =
          options.accent || (window.Storage ? window.Storage.getAccent() : 'nl-NL');
        const baseRate = window.Storage ? window.Storage.getSpeechRate() : 0.8;
        let rate = typeof options.rate === 'number' ? options.rate : baseRate;
        if (options.slower || options.slow) {
          if (baseRate > 0.8) rate = 0.65;
          else if (baseRate > 0.65) rate = 0.55;
          else if (baseRate > 0.5) rate = 0.48;
          else rate = 0.42;
        }

        const voice = pickDutchVoice(accent);
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || accent;
        } else {
          utter.lang = accent;
        }

        utter.rate = Math.max(0.4, Math.min(1.2, rate));
        utter.pitch = 1.0;

        let ended = false;
        const handleDone = () => {
          if (ended) return;
          ended = true;
          if (activeUtterance === utter) activeUtterance = null;
          if (mySession !== speechSessionId) return;
          if (typeof options.onEnd === 'function') {
            try {
              options.onEnd();
            } catch (err) {}
          }
        };

        utter.onend = handleDone;
        utter.onerror = handleDone;

        window.speechSynthesis.speak(utter);
        return true;
      } catch (e) {
        activeUtterance = null;
        return false;
      }
    },

    playCorrect(combo = 1) {
      const boost = Math.min(combo - 1, 5) * 35;
      playTone(523.25 + boost, 0.13, 'triangle', 0.12, 0);
      playTone(659.25 + boost, 0.18, 'triangle', 0.12, 0.08);
    },

    playWrong() {
      playTone(230, 0.16, 'sawtooth', 0.07, 0);
      playTone(185, 0.22, 'sawtooth', 0.07, 0.1);
    },

    playMatch() {
      playTone(587.33, 0.11, 'sine', 0.11, 0);
      playTone(880, 0.16, 'sine', 0.11, 0.07);
    },

    playFlip() {
      playTone(390, 0.07, 'sine', 0.06, 0);
    },

    playWin() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        playTone(n, 0.22, 'triangle', 0.11, idx * 0.09);
      });
    },
  };

  window.AudioFX = AudioFX;
})();
