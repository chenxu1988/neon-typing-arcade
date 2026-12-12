(function (global) {
    'use strict';

    const NOTE_FREQ = {
        C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.00, A2: 110.00, B2: 123.47,
        C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
        C4: 261.63, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99,
        G4: 392.00, Gs4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
        C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, Fs5: 739.99,
        G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50
    };

    class ChiptuneSequencer {
        constructor(tracks = {}, defaultTrack = null) {
            this.tracks = tracks;
            this.currentTrack = defaultTrack || Object.keys(tracks)[0] || null;
            this.isPlaying = false;
            this.step = 0;
            this.timerId = null;
            this.ctx = null;
            this.masterGain = null;
            this.ducked = false;
        }

        setContext(ctx) {
            this.ctx = ctx;
            if (ctx && typeof ctx.createGain === 'function') {
                this.masterGain = ctx.createGain();
                this.masterGain.gain.setValueAtTime(this.ducked ? 0.25 : 1.0, ctx.currentTime);
                this.masterGain.connect(ctx.destination);
            }
        }

        setDucking(isDucked) {
            this.ducked = Boolean(isDucked);
            if (this.ctx && this.masterGain) {
                const now = this.ctx.currentTime;
                const target = this.ducked ? 0.25 : 1.0;
                this.masterGain.gain.cancelScheduledValues(now);
                this.masterGain.gain.setTargetAtTime(target, now, 0.08);
            }
        }

        setTracks(tracks, defaultTrack = null) {
            this.tracks = tracks || {};
            this.currentTrack = defaultTrack || Object.keys(this.tracks)[0] || null;
        }

        setTrack(trackName) {
            if (!this.tracks[trackName]) return;
            if (this.currentTrack === trackName) return;
            this.currentTrack = trackName;
            this.step = 0;
            if (this.isPlaying) {
                this.restartLoop();
            }
        }

        start() {
            if (this.isPlaying || !this.ctx || !this.currentTrack || !this.tracks[this.currentTrack]) return;
            this.isPlaying = true;
            this.step = 0;
            this.restartLoop();
        }

        stop() {
            this.isPlaying = false;
            if (this.timerId) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
        }

        restartLoop() {
            if (this.timerId) {
                clearInterval(this.timerId);
                this.timerId = null;
            }
            const track = this.tracks[this.currentTrack];
            if (!track) return;
            const stepMs = (60 / (track.bpm || 132) / 2) * 1000;
            this.playStep();
            this.timerId = setInterval(() => this.playStep(), stepMs);
        }

        playTone(freq, duration, type, volume) {
            if (!this.ctx || !freq) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type || 'square';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
            osc.connect(gain);
            gain.connect(this.masterGain || this.ctx.destination);
            osc.start(now);
            osc.stop(now + duration);
        }

        playDrum(isKick) {
            if (!this.ctx) return;
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            if (isKick) {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(135, now);
                osc.frequency.exponentialRampToValueAtTime(38, now + 0.09);
                gain.gain.setValueAtTime(0.08, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
                osc.connect(gain);
                gain.connect(this.masterGain || this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.09);
            } else {
                osc.type = 'square';
                osc.frequency.setValueAtTime(980, now);
                gain.gain.setValueAtTime(0.012, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.025);
                osc.connect(gain);
                gain.connect(this.masterGain || this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.025);
            }
        }

        playStep() {
            if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
            const track = this.tracks[this.currentTrack];
            if (!track || !track.lead || track.lead.length === 0) return;

            const idx = this.step % track.lead.length;
            const stepSec = 60 / (track.bpm || 132) / 2;

            const leadNote = track.lead[idx];
            const bassNote = track.bass ? track.bass[idx % track.bass.length] : null;

            if (leadNote && NOTE_FREQ[leadNote]) {
                this.playTone(NOTE_FREQ[leadNote], stepSec * 0.85, track.leadWave || 'square', track.leadVol || 0.032);
            }
            if (bassNote && NOTE_FREQ[bassNote]) {
                this.playTone(NOTE_FREQ[bassNote], stepSec * 0.9, track.bassWave || 'triangle', track.bassVol || 0.055);
            }

            if (track.drums !== false) {
                if (idx % 4 === 0) this.playDrum(true);
                else if (idx % 2 === 1) this.playDrum(false);
            }

            this.step++;
        }
    }

    const PREFERRED_NATURAL_RE = /\b(aria|jenny|ana|ava|emma|andrew|guy|brian|michelle|sonia|libby)\b/i;
    const ROBOTIC_VOICE_RE = /\b(david|zira|mark|hazel|george|susan|espeak|festival|compact)\b/i;

    let cachedVoices = [];

    function refreshVoices() {
        if (!('speechSynthesis' in global) || typeof global.speechSynthesis.getVoices !== 'function') {
            cachedVoices = [];
            return cachedVoices;
        }
        try {
            const list = global.speechSynthesis.getVoices() || [];
            if (list.length > 0) {
                cachedVoices = list.slice();
            }
        } catch {
            // Ignore synthesis errors
        }
        return cachedVoices;
    }

    if ('speechSynthesis' in global) {
        refreshVoices();
        if (typeof global.speechSynthesis.addEventListener === 'function') {
            global.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
        } else if ('onvoiceschanged' in global.speechSynthesis) {
            global.speechSynthesis.onvoiceschanged = refreshVoices;
        }
    }

    function scoreVoice(voice, targetLang = 'en-US') {
        if (!voice) return -999;
        const name = String(voice.name || '');
        const lang = String(voice.lang || '').toLowerCase();
        const target = String(targetLang || 'en-US').toLowerCase();
        const targetBase = target.split('-')[0];

        if (targetBase && !lang.startsWith(targetBase)) return -500;

        let score = 0;
        if (lang === target) score += 40;
        else if (lang.startsWith('en-us')) score += 32;
        else if (lang.startsWith('en-')) score += 16;

        if (/\bnatural\b/i.test(name)) {
            score += 120;
            if (PREFERRED_NATURAL_RE.test(name)) score += 18;
        } else if (/\b(premium|enhanced|siri)\b/i.test(name)) {
            score += 95;
        } else if (/google us english/i.test(name)) {
            score += 80;
        } else if (/^google /i.test(name)) {
            score += 70;
        } else if (/\b(samantha|alex|karen|daniel|moira|tessa|nicky|aaron)\b/i.test(name)) {
            score += 55;
        }

        if (/online/i.test(name) && /\bnatural\b/i.test(name)) {
            score += 10;
        }

        if (ROBOTIC_VOICE_RE.test(name) && !/\b(natural|premium|enhanced)\b/i.test(name)) {
            score -= 40;
        }

        if (voice.default) score += 2;
        return score;
    }

    function isNaturalVoice(voice) {
        if (!voice) return false;
        const name = String(voice.name || '');
        return /\b(natural|premium|enhanced|siri)\b/i.test(name) || /^google /i.test(name);
    }

    function getVoices(lang = 'en-US') {
        const list = refreshVoices();
        const targetBase = String(lang || 'en-US').toLowerCase().split('-')[0];
        return list
            .filter((v) => !targetBase || String(v.lang || '').toLowerCase().startsWith(targetBase))
            .map((v) => ({
                voice: v,
                name: v.name || '',
                voiceURI: v.voiceURI || v.name || '',
                lang: v.lang || '',
                localService: Boolean(v.localService),
                isNatural: isNaturalVoice(v),
                score: scoreVoice(v, lang)
            }))
            .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    }

    function getPreferredVoiceURI() {
        try {
            if (global.ArcadeProfile && typeof global.ArcadeProfile.getGameData === 'function') {
                const prefs = global.ArcadeProfile.getGameData('audioPrefs', null);
                if (prefs && typeof prefs.voiceURI === 'string') return prefs.voiceURI;
            }
        } catch {
            // Ignore storage errors
        }
        return '';
    }

    function setPreferredVoiceURI(voiceURI) {
        const cleanURI = typeof voiceURI === 'string' ? voiceURI.trim() : '';
        try {
            if (global.ArcadeProfile && typeof global.ArcadeProfile.getGameData === 'function' && typeof global.ArcadeProfile.setGameData === 'function') {
                const existing = global.ArcadeProfile.getGameData('audioPrefs', null);
                const next = (existing && typeof existing === 'object') ? { ...existing } : {};
                next.voiceURI = cleanURI;
                global.ArcadeProfile.setGameData('audioPrefs', next);
            }
        } catch {
            // Ignore storage errors
        }
        return cleanURI;
    }

    function pickBestVoice(lang = 'en-US', preferredURI = null) {
        const ranked = getVoices(lang);
        if (ranked.length === 0) return null;
        const targetURI = typeof preferredURI === 'string' ? preferredURI : getPreferredVoiceURI();
        if (targetURI) {
            const match = ranked.find((item) => item.voiceURI === targetURI || item.name === targetURI);
            if (match) return match.voice;
        }
        return ranked[0].voice;
    }

    function normalizeSpeechText(text) {
        return String(text || '')
            .replace(/_{2,}/g, ' blank ')
            .replace(/\s*×\s*/g, ' times ')
            .replace(/\s*÷\s*/g, ' divided by ')
            .replace(/\s*−\s*/g, ' minus ')
            .replace(/\s*≤\s*/g, ' less than or equal to ')
            .replace(/\s*≥\s*/g, ' greater than or equal to ')
            .replace(/\s*≠\s*/g, ' not equal to ')
            .replace(/\s*=\s*/g, ' equals ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function speakText(text, options = {}) {
        const {
            enabled = true,
            force = false,
            lang = 'en-US',
            rate = 0.96,
            pitch = 1.0,
            volume = 1.0,
            voiceURI = null,
            onStart = null,
            onEnd = null
        } = options;
        const spoken = normalizeSpeechText(text);
        if ((!enabled && !force) || !('speechSynthesis' in global) || !spoken) {
            if (typeof onEnd === 'function') onEnd();
            return;
        }
        try {
            if (global.speechSynthesis.speaking || global.speechSynthesis.pending) {
                global.speechSynthesis.cancel();
            }
            if (global.speechSynthesis.paused) {
                global.speechSynthesis.resume();
            }
            const utter = new SpeechSynthesisUtterance(spoken);
            const selectedVoice = pickBestVoice(lang, voiceURI);
            if (selectedVoice) {
                utter.voice = selectedVoice;
                utter.lang = selectedVoice.lang || lang;
            } else {
                utter.lang = lang;
            }
            utter.rate = rate;
            utter.pitch = pitch;
            utter.volume = volume;
            let ended = false;
            const finish = () => {
                if (ended) return;
                ended = true;
                if (typeof onEnd === 'function') onEnd();
            };
            utter.onstart = () => { if (typeof onStart === 'function') onStart(); };
            utter.onend = finish;
            utter.onerror = finish;
            if (typeof onStart === 'function') onStart();
            global.speechSynthesis.speak(utter);
        } catch {
            if (typeof onEnd === 'function') onEnd();
        }
    }

    function stopSpeech() {
        if ('speechSynthesis' in global) {
            try {
                global.speechSynthesis.cancel();
            } catch {
                // Ignore
            }
        }
    }

    class BaseSoundManager {
        constructor(tracks = {}, defaultTrack = null) {
            this.ctx = null;
            this.soundEnabled = true;
            this.bgmEnabled = true;
            this.voiceEnabled = true;
            this._startSfxUntil = 0;
            this._pendingSpeakTimer = null;
            this.bgmController = new ChiptuneSequencer(tracks, defaultTrack);
            this.loadAudioPrefs();
            if (typeof setTimeout === 'function') {
                setTimeout(() => this.syncAudioButtons(), 0);
            }
        }

        loadAudioPrefs() {
            try {
                if (global.ArcadeProfile && typeof global.ArcadeProfile.getGameData === 'function') {
                    const prefs = global.ArcadeProfile.getGameData('audioPrefs', null);
                    if (prefs && typeof prefs === 'object') {
                        if (typeof prefs.soundEnabled === 'boolean') this.soundEnabled = prefs.soundEnabled;
                        if (typeof prefs.bgmEnabled === 'boolean') this.bgmEnabled = prefs.bgmEnabled;
                        if (typeof prefs.voiceEnabled === 'boolean') this.voiceEnabled = prefs.voiceEnabled;
                    }
                }
            } catch {
                // Ignore storage errors
            }
        }

        saveAudioPrefs() {
            try {
                if (global.ArcadeProfile && typeof global.ArcadeProfile.setGameData === 'function') {
                    const existing = typeof global.ArcadeProfile.getGameData === 'function'
                        ? global.ArcadeProfile.getGameData('audioPrefs', null)
                        : null;
                    const base = (existing && typeof existing === 'object') ? existing : {};
                    global.ArcadeProfile.setGameData('audioPrefs', {
                        ...base,
                        soundEnabled: Boolean(this.soundEnabled),
                        bgmEnabled: Boolean(this.bgmEnabled),
                        voiceEnabled: Boolean(this.voiceEnabled)
                    });
                }
            } catch {
                // Ignore storage errors
            }
        }

        syncAudioButtons() {
            if (!global.document) return;
            const soundBtn = global.document.getElementById('sound-toggle');
            if (soundBtn) {
                soundBtn.innerText = this.soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off';
                soundBtn.classList.toggle('active', this.soundEnabled);
            }
            const bgmBtn = global.document.getElementById('bgm-toggle');
            if (bgmBtn) {
                bgmBtn.innerText = this.bgmEnabled ? '🎵 Music: On' : '🎵 Music: Off';
                bgmBtn.classList.toggle('active', this.bgmEnabled);
            }
            const voiceBtn = global.document.getElementById('voice-toggle');
            if (voiceBtn) {
                voiceBtn.innerText = this.voiceEnabled ? '🗣️ Voice: On' : '🔇 Voice: Off';
                voiceBtn.classList.toggle('active', this.voiceEnabled);
            }
        }

        init() {
            if (!this.ctx) {
                const AudioCtx = global.AudioContext || global.webkitAudioContext;
                if (AudioCtx) {
                    this.ctx = new AudioCtx();
                    this.bgmController.setContext(this.ctx);
                }
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume().catch(() => {});
            }
        }

        playTone(freq, duration = 0.12, type = 'sine', volume = 0.08, endFreq = null) {
            if (!this.soundEnabled) return;
            this.init();
            if (!this.ctx) return;

            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, now);
            if (endFreq !== null) {
                osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), now + duration);
            }
            gain.gain.setValueAtTime(volume, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
            osc.connect(gain);
            gain.connect(this.masterGain || this.ctx.destination);
            osc.start(now);
            osc.stop(now + duration);
        }

        playFanfare(notes = [523.25, 659.25, 783.99], stepDelay = 0.085) {
            if (!this.soundEnabled) return;
            this.init();
            if (!this.ctx) return;

            const t = this.ctx.currentTime;
            notes.forEach((freq, idx) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, t + idx * stepDelay);
                gain.gain.setValueAtTime(0.08, t + idx * stepDelay);
                gain.gain.exponentialRampToValueAtTime(0.001, t + idx * stepDelay + 0.2);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(t + idx * stepDelay);
                osc.stop(t + idx * stepDelay + 0.2);
            });
        }

        playClick() {
            this.playTone(720 + Math.random() * 240, 0.05, 'triangle', 0.08, 120);
        }

        playError() {
            this.playTone(130, 0.14, 'sawtooth', 0.1, 65);
        }

        playSuccess() {
            this.playFanfare([523.25, 659.25, 783.99], 0.08);
        }

        playAction(kind) {
            if (!this.soundEnabled) return;
            this.init();
            if (!this.ctx) return;

            const ttsDuck = (global.speechSynthesis && global.speechSynthesis.speaking) ? 0.65 : 1;
            const v = (base) => Math.min(0.09, base * ttsDuck);

            switch (kind) {
                case 'summon':
                    this.playTone(440, 0.11, 'triangle', v(0.07), 880);
                    break;
                case 'clash':
                    this.playTone(220, 0.14, 'sawtooth', v(0.07), 90);
                    this.playTone(1100, 0.09, 'triangle', v(0.05), 320);
                    break;
                case 'castle_hit':
                    this.playTone(115, 0.16, 'triangle', v(0.09), 48);
                    break;
                case 'laser':
                    this.playTone(920, 0.10, 'sawtooth', v(0.06), 280);
                    break;
                case 'plane_laser':
                    this.playTone(780, 0.07, 'square', v(0.05), 260);
                    break;
                case 'slice':
                    this.playTone(620, 0.08, 'triangle', v(0.07), 1120);
                    break;
                case 'coin':
                    this.playTone(1318.5, 0.07, 'sine', v(0.07), 1760);
                    break;
                case 'plank':
                    this.playTone(280, 0.10, 'triangle', v(0.07), 170);
                    break;
                case 'rover_ping':
                    this.playTone(980, 0.11, 'sine', v(0.07), 1320);
                    break;
                case 'dino_step':
                    this.playTone(190, 0.06, 'triangle', v(0.05), 120);
                    break;
                case 'dino_jump':
                    this.playTone(320, 0.12, 'sine', v(0.07), 640);
                    break;
                default:
                    this.playClick();
            }
        }

        playGameStart(theme = 'chime') {
            if (!this.soundEnabled) return;
            this.init();
            if (!this.ctx) return;

            this._startSfxUntil = Date.now() + 700;
            const t = this.ctx.currentTime;
            const scheduleNote = (freq, startOffset, dur, type, vol, endFreq = null) => {
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, t + startOffset);
                if (endFreq !== null) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(1, endFreq), t + startOffset + dur);
                }
                gain.gain.setValueAtTime(0.001, t + startOffset);
                gain.gain.linearRampToValueAtTime(vol, t + startOffset + 0.025);
                gain.gain.exponentialRampToValueAtTime(0.001, t + startOffset + dur);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(t + startOffset);
                osc.stop(t + startOffset + dur + 0.02);
            };

            switch (theme) {
                case 'horn':
                    scheduleNote(174.61, 0, 0.24, 'sawtooth', 0.11, 220);
                    scheduleNote(261.63, 0.18, 0.45, 'sawtooth', 0.12, 261.63);
                    scheduleNote(130.81, 0.18, 0.45, 'triangle', 0.10, 130.81);
                    break;
                case 'launch':
                    scheduleNote(120, 0, 0.38, 'sawtooth', 0.09, 640);
                    scheduleNote(880, 0.22, 0.16, 'sine', 0.08, 1320);
                    break;
                case 'roar':
                    scheduleNote(150, 0, 0.42, 'sawtooth', 0.14, 58);
                    scheduleNote(75, 0.04, 0.38, 'triangle', 0.12, 42);
                    break;
                case 'powerup':
                    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => scheduleNote(f, i * 0.06, 0.14, 'square', 0.06));
                    break;
                case 'quest':
                    [587.33, 739.99, 880, 1174.66].forEach((f, i) => scheduleNote(f, i * 0.07, 0.18, 'triangle', 0.09));
                    break;
                case 'bell':
                    scheduleNote(987.77, 0, 0.18, 'sine', 0.11);
                    scheduleNote(1318.51, 0.09, 0.30, 'sine', 0.11);
                    break;
                case 'sonar':
                    scheduleNote(880, 0, 0.14, 'sine', 0.09);
                    scheduleNote(1318.51, 0.16, 0.24, 'sine', 0.09);
                    break;
                case 'chime':
                default:
                    scheduleNote(1318.51, 0, 0.14, 'triangle', 0.10);
                    scheduleNote(1975.53, 0.08, 0.28, 'sine', 0.10);
                    break;
            }
        }

        speak(text, force = false, extraOptions = {}) {
            if (this._pendingSpeakTimer) {
                clearTimeout(this._pendingSpeakTimer);
                this._pendingSpeakTimer = null;
            }
            const opts = {
                ...extraOptions,
                enabled: this.voiceEnabled,
                force,
                onStart: () => {
                    if (this.bgmController) this.bgmController.setDucking(true);
                    if (typeof extraOptions.onStart === 'function') extraOptions.onStart();
                },
                onEnd: () => {
                    if (this.bgmController) this.bgmController.setDucking(false);
                    if (typeof extraOptions.onEnd === 'function') extraOptions.onEnd();
                }
            };
            const delay = !force ? Math.max(0, this._startSfxUntil - Date.now()) : 0;
            if (delay > 0) {
                this._pendingSpeakTimer = setTimeout(() => {
                    this._pendingSpeakTimer = null;
                    speakText(text, opts);
                }, delay);
            } else {
                speakText(text, opts);
            }
        }

        stopSpeech() {
            if (this._pendingSpeakTimer) {
                clearTimeout(this._pendingSpeakTimer);
                this._pendingSpeakTimer = null;
            }
            if (this.bgmController) this.bgmController.setDucking(false);
            stopSpeech();
        }
    }

    global.ArcadeAudio = {
        NOTE_FREQ,
        ChiptuneSequencer,
        BaseSoundManager,
        speakText,
        stopSpeech,
        getVoices,
        pickBestVoice,
        getPreferredVoiceURI,
        setPreferredVoiceURI,
        normalizeSpeechText
    };
})(window);
