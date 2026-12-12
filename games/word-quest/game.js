// Word Quest — LAUSD Grade 3+ ELA Scaffold & Question Bank (T3.4)
const QUEST_TRACKS = {
    main: {
        src: '../../assets/audio/bgm-word.mp3',
        volume: 0.26,
        bpm: 128,
        leadWave: 'triangle',
        lead: [
            'G4', null, 'B4', 'D5', 'E5', null, 'D5', 'B4',
            'C5', null, 'E5', 'G5', 'Fs5', null, 'D5', null,
            'G4', null, 'B4', 'D5', 'G5', null, 'E5', 'C5',
            'D5', 'C5', 'B4', 'A4', 'G4', null, null, null
        ],
        bass: [
            'G2', 'G3', 'D3', 'G3', 'E2', 'E3', 'B2', 'E3',
            'C3', 'G3', 'C3', 'G3', 'D3', 'A3', 'D3', null,
            'G2', 'G3', 'D3', 'G3', 'C3', 'G3', 'C3', 'E3',
            'D3', 'A3', 'D3', 'Fs4', 'G2', null, null, null
        ]
    }
};

class QuestSoundManager extends window.ArcadeAudio.BaseSoundManager {
    constructor() {
        super(QUEST_TRACKS, 'main');
    }

    toggleSound() {
        this.init();
        this.soundEnabled = !this.soundEnabled;
        const btn = document.getElementById('sound-toggle');
        btn.innerText = this.soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off';
        btn.classList.toggle('active', this.soundEnabled);
        this.saveAudioPrefs();
        btn.blur();
    }

    toggleBGM() {
        this.init();
        this.bgmEnabled = !this.bgmEnabled;
        const btn = document.getElementById('bgm-toggle');
        if (this.bgmEnabled) {
            btn.innerText = '🎵 Music: On';
            btn.classList.add('active');
            if (!gamePaused) this.bgmController.start();
        } else {
            btn.innerText = '🎵 Music: Off';
            btn.classList.remove('active');
            this.bgmController.stop();
        }
        this.saveAudioPrefs();
        btn.blur();
    }

    toggleVoice() {
        this.voiceEnabled = !this.voiceEnabled;
        const btn = document.getElementById('voice-toggle');
        btn.innerText = this.voiceEnabled ? '🗣️ Voice: On' : '🔇 Voice: Off';
        btn.classList.toggle('active', this.voiceEnabled);
        if (!this.voiceEnabled) this.stopSpeech();
        this.saveAudioPrefs();
        btn.blur();
    }
}

const sounds = new QuestSoundManager();
sounds.armAutoStart(() => !gamePaused);

// Question bank loaded from db/word-quest-bank.js
const QUEST_BANK = window.ArcadeDB.wordQuestBank;

let totalPlanks = 10;

let gameActive = false;
let gamePaused = false;
let score = 0;
let builtPlanks = 0;
let relics = 0;
let streak = 0;
let totalAttempts = 0;
let wrongAttempts = 0;
let questQueue = [];
let currentQuestion = null;
let currentQuestionLocked = false;
let awaitingNext = false;
let pausedAwaitingNext = false;
let shieldActive = false;
let fiftyFiftyUsedThisQ = false;
let missedKeys = new Set();
const practiceMissedMode = Boolean(window.ArcadeProfile && window.ArcadeProfile.getPracticeParam && window.ArcadeProfile.getPracticeParam());

const startScreen = document.getElementById('start-screen');
const pauseScreen = document.getElementById('pause-screen');
const endScreen = document.getElementById('end-screen');
const endTitle = document.getElementById('end-title');
const endSubtitle = document.getElementById('end-subtitle');
const modeSelect = document.getElementById('mode-select');
const gradeSelect = document.getElementById('grade-select');
const bridgeTrack = document.getElementById('bridge-track');
const explorer = document.getElementById('explorer');
const qCategory = document.getElementById('q-category');
const qPrompt = document.getElementById('q-prompt');
const qChoices = document.getElementById('q-choices');
const qFeedback = document.getElementById('q-feedback');
const relic5050Btn = document.getElementById('relic-5050-btn');
const relicShieldBtn = document.getElementById('relic-shield-btn');

function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function buildQuestQueue(mode, grade) {
    const g = Number(grade);
    let prioritized = [];
    if (practiceMissedMode && window.ArcadeProfile && window.ArcadeProfile.getMissedItems) {
        const missedEntries = window.ArcadeProfile.getMissedItems('word_quest');
        const missedSet = new Set(
            missedEntries.map(e => String((e && (e.key || e.item)) || '').split(' — ')[0].trim().toLowerCase()).filter(Boolean)
        );
        if (missedSet.size > 0) {
            prioritized = shuffleArray(QUEST_BANK.filter(q => q.key && missedSet.has(String(q.key).trim().toLowerCase())));
        }
    }
    const seenPrompts = new Set(prioritized.map(q => q.prompt));
    const strict = QUEST_BANK.filter(q => (mode === 'mixed' || q.mode === mode) && q.grade === g && !seenPrompts.has(q.prompt));
    const pool = [...prioritized, ...shuffleArray(strict)];
    const limit = Math.min(10, pool.length);
    totalPlanks = limit;
    return pool.slice(0, limit).map(q => ({ ...q, retried: false }));
}

function renderBridge() {
    bridgeTrack.innerHTML = '';
    bridgeTrack.style.gridTemplateColumns = `repeat(${totalPlanks}, 1fr)`;
    for (let i = 0; i < totalPlanks; i++) {
        const plank = document.createElement('div');
        plank.className = `bridge-plank${i < builtPlanks ? ' built' : ''}`;
        bridgeTrack.appendChild(plank);
    }
    const pct = totalPlanks > 0 ? (builtPlanks / totalPlanks) * 82 : 0;
    explorer.style.left = `calc(${pct}% + 20px)`;
}

function updateQuestHUD() {
    document.getElementById('score-val').innerText = score;
    document.getElementById('step-val').innerText = `${builtPlanks}/${totalPlanks}`;
    const acc = totalAttempts === 0 ? 100 : Math.max(0, Math.round(((totalAttempts - wrongAttempts) / totalAttempts) * 100));
    document.getElementById('acc-val').innerText = `${acc}%`;
    document.getElementById('relic-val').innerText = relics;
    updateRelicButtons();
}

function updateRelicButtons() {
    const canAct = gameActive && !gamePaused && !currentQuestionLocked && Boolean(currentQuestion);
    if (relic5050Btn) {
        relic5050Btn.disabled = !canAct || relics < 1 || fiftyFiftyUsedThisQ;
    }
    if (relicShieldBtn) {
        relicShieldBtn.disabled = !canAct || relics < 1 || shieldActive;
        relicShieldBtn.classList.toggle('active', shieldActive);
        relicShieldBtn.innerText = shieldActive ? '🛡️ Shield Active!' : '🛡️ Bridge Shield (1 Relic)';
    }
}

function useFiftyFifty() {
    if (!gameActive || gamePaused || currentQuestionLocked || !currentQuestion || relics < 1 || fiftyFiftyUsedThisQ) return;
    const wrongBtns = Array.from(qChoices.querySelectorAll('.choice-btn'))
        .filter(b => !b.disabled && b.dataset.choice !== currentQuestion.answer);
    if (wrongBtns.length < 2) return;
    relics--;
    fiftyFiftyUsedThisQ = true;
    shuffleArray(wrongBtns).slice(0, 2).forEach(b => {
        b.disabled = true;
        b.style.opacity = '0.28';
        b.style.textDecoration = 'line-through';
    });
    if (sounds.playAction) sounds.playAction('plank');
    else sounds.playClick();
    updateQuestHUD();
    if (relic5050Btn) relic5050Btn.blur();
}

function useBridgeShield() {
    if (!gameActive || gamePaused || currentQuestionLocked || !currentQuestion || relics < 1 || shieldActive) return;
    relics--;
    shieldActive = true;
    if (sounds.playAction) sounds.playAction('plank');
    else sounds.playClick();
    updateQuestHUD();
    if (relicShieldBtn) relicShieldBtn.blur();
}

function updatePracticeBanner() {
    if (!practiceMissedMode || !startScreen) return;
    let banner = document.getElementById('practice-missed-banner');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'practice-missed-banner';
        banner.style.cssText = 'margin:6px 0 10px;padding:7px 14px;border-radius:10px;border:1px solid rgba(255,235,59,0.55);background:rgba(255,235,59,0.12);color:#ffeb3b;font-weight:700;font-size:0.9rem;';
        const anchor = document.getElementById('quest-best-banner');
        if (anchor && anchor.parentNode) {
            anchor.parentNode.insertBefore(banner, anchor);
        } else {
            startScreen.appendChild(banner);
        }
    }
    const count = (window.ArcadeProfile && window.ArcadeProfile.getMissedItems)
        ? window.ArcadeProfile.getMissedItems('word_quest').length
        : 0;
    banner.innerText = count > 0
        ? `🎯 Practice Missed Items (${count} to review)`
        : '🎯 Practice Missed Items (All caught up!)';
}

function updateQuestBanner() {
    const profile = window.ArcadeProfile ? window.ArcadeProfile.loadProfile() : { games: {} };
    const stats = profile.games.word_quest || { bestScore: 0, bestAcc: 0 };
    document.getElementById('quest-best-banner').innerText = `BEST: ${stats.bestScore} PTS | ${stats.bestAcc}% ACC`;
    updatePracticeBanner();
}

function loadNextQuestion() {
    if (!gameActive || gamePaused) return;
    if (builtPlanks >= totalPlanks || questQueue.length === 0) {
        finishQuest();
        return;
    }

    currentQuestion = questQueue.shift();
    currentQuestionLocked = false;
    fiftyFiftyUsedThisQ = false;
    awaitingNext = false;
    pausedAwaitingNext = false;
    qCategory.innerText = currentQuestion.retried ? `${currentQuestion.category} (RETRY)` : currentQuestion.category;
    qPrompt.innerText = currentQuestion.prompt;
    qFeedback.innerText = '';
    qChoices.innerHTML = '';

    const shuffledChoices = shuffleArray(currentQuestion.choices);
    shuffledChoices.forEach((choice, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'choice-btn';
        btn.dataset.choice = choice;
        btn.innerText = `${idx + 1}. ${choice}`;
        btn.addEventListener('click', () => handleChoice(btn, choice));
        qChoices.appendChild(btn);
    });

    updateRelicButtons();
    sounds.speak(currentQuestion.prompt);
}

function handleChoice(btn, choice) {
    if (!gameActive || gamePaused || currentQuestionLocked || !currentQuestion) return;
    currentQuestionLocked = true;
    totalAttempts++;

    const buttons = qChoices.querySelectorAll('.choice-btn');
    buttons.forEach(b => { b.disabled = true; });

    if (choice === currentQuestion.answer) {
        btn.classList.add('correct');
        if (sounds.playAction) sounds.playAction('plank');
        sounds.playSuccess();
        if (window.ArcadeProfile && window.ArcadeProfile.clearMissedItem) {
            window.ArcadeProfile.clearMissedItem('word_quest', currentQuestion.key);
        }
        builtPlanks++;
        streak++;
        let earned = currentQuestion.retried ? 50 : 100;
        let relicNote = '';
        if (streak > 0 && streak % 3 === 0) {
            relics++;
            earned += 50;
            relicNote = ' 🏺 +1 RELIC (+50)!';
        }
        score += earned;
        awaitingNext = false;
        qFeedback.innerText = `✅ Correct! ${currentQuestion.explain}${relicNote}`;
        renderBridge();
        updateQuestHUD();
        clearTimeout(nextQuestionTimer);
        scheduleNextQuestion(1100);
    } else {
        btn.classList.add('wrong');
        buttons.forEach(b => {
            if (b.dataset.choice === currentQuestion.answer) b.classList.add('correct');
        });
        sounds.playError();
        wrongAttempts++;
        let shieldSaved = false;
        if (shieldActive) {
            shieldActive = false;
            shieldSaved = true;
        } else {
            streak = 0;
        }
        missedKeys.add(`${currentQuestion.key} — ${currentQuestion.answer}`);
        qFeedback.innerHTML = '';
        const msgSpan = document.createElement('span');
        msgSpan.textContent = shieldSaved
            ? `🛡️ Bridge Shield protected your streak! ${currentQuestion.explain}`
            : `❌ ${currentQuestion.explain}`;
        const nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'next-explain-btn';
        nextBtn.textContent = 'Next Question → [Space]';
        nextBtn.style.cssText = 'display:inline-block;margin-left:12px;padding:6px 14px;border-radius:8px;border:1px solid #00f0ff;background:rgba(0,240,255,0.15);color:#fff;font-weight:700;font-size:0.85rem;cursor:pointer;vertical-align:middle;';
        nextBtn.addEventListener('click', advanceFromExplanation);
        qFeedback.appendChild(msgSpan);
        qFeedback.appendChild(nextBtn);
        updateQuestHUD();

        // Spaced-repetition retry: re-insert 2 questions later if not already retried
        if (!currentQuestion.retried) {
            const insertAt = Math.min(2, questQueue.length);
            questQueue.splice(insertAt, 0, { ...currentQuestion, retried: true });
        }
        awaitingNext = true;
        scheduleNextQuestion(5000);
    }
}

function applyExplorerAvatar() {
    const baseImg = '<img src="../../assets/quest-explorer.png" style="width:46px;height:46px;object-fit:contain;filter:drop-shadow(0 3px 6px rgba(0,0,0,0.5));" alt="Explorer">';
    if (!window.ArcadeProfile) {
        explorer.innerHTML = baseImg;
        return;
    }
    const badgeMap = { exp_wizard: '🧙', exp_knight: '🛡️' };
    const eq = window.ArcadeProfile.loadProfile().equipped.explorer;
    const badge = badgeMap[eq]
        ? `<span style="position:absolute;top:-6px;right:-6px;font-size:1rem;line-height:1;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.7));" title="${eq === 'exp_wizard' ? 'Word Wizard' : 'Grammar Knight'}">${badgeMap[eq]}</span>`
        : '';
    explorer.innerHTML = `<span style="position:relative;display:inline-flex;align-items:center;justify-content:center;">${baseImg}${badge}</span>`;
}

let nextQuestionTimer = null;
let pendingNextQuestion = false;
let pendingNextQuestionRemainingMs = 0;
let pendingNextQuestionStartedAt = 0;

function clearNextQuestionTimer() {
    if (nextQuestionTimer) {
        clearTimeout(nextQuestionTimer);
        nextQuestionTimer = null;
    }
    awaitingNext = false;
    pausedAwaitingNext = false;
    pendingNextQuestion = false;
    pendingNextQuestionRemainingMs = 0;
    pendingNextQuestionStartedAt = 0;
}

function advanceFromExplanation() {
    if (!gameActive || gamePaused || !awaitingNext) return;
    clearNextQuestionTimer();
    loadNextQuestion();
}

function scheduleNextQuestion(delayMs) {
    if (nextQuestionTimer) {
        clearTimeout(nextQuestionTimer);
        nextQuestionTimer = null;
    }
    pendingNextQuestion = true;
    pendingNextQuestionRemainingMs = delayMs;
    pendingNextQuestionStartedAt = Date.now();
    nextQuestionTimer = setTimeout(() => {
        nextQuestionTimer = null;
        if (!gameActive || gamePaused) return;
        awaitingNext = false;
        pausedAwaitingNext = false;
        pendingNextQuestion = false;
        pendingNextQuestionRemainingMs = 0;
        loadNextQuestion();
    }, delayMs);
}

function startGame() {
    clearNextQuestionTimer();
    sounds.init();
    if (sounds.playGameStart) sounds.playGameStart('quest');
    applyExplorerAvatar();
    score = 0;
    builtPlanks = 0;
    relics = 0;
    streak = 0;
    shieldActive = false;
    fiftyFiftyUsedThisQ = false;
    totalAttempts = 0;
    wrongAttempts = 0;
    missedKeys = new Set();
    questQueue = buildQuestQueue(modeSelect.value, gradeSelect.value);
    gameActive = true;
    gamePaused = false;

    startScreen.classList.remove('active');
    pauseScreen.classList.remove('active');
    endScreen.classList.remove('active');
    renderBridge();
    updateQuestHUD();
    loadNextQuestion();
    if (sounds.bgmEnabled) sounds.bgmController.start();
    startTimedRun();
}

let timedMode = false;
let timeLeft = 120;
let timedTimerId = null;

function stopTimedRun() {
    if (timedTimerId) {
        clearInterval(timedTimerId);
        timedTimerId = null;
    }
}

function startTimedRun() {
    stopTimedRun();
    const toggle = document.getElementById('timed-mode-toggle');
    const hud = document.getElementById('timed-hud');
    const val = document.getElementById('timed-val');
    timedMode = Boolean(toggle && toggle.checked);
    if (hud) hud.style.display = timedMode ? 'block' : 'none';
    if (!timedMode) return;
    timeLeft = 120;
    if (val) val.innerText = timeLeft;
    timedTimerId = setInterval(() => {
        if (!gameActive || gamePaused) return;
        timeLeft--;
        if (val) val.innerText = timeLeft;
        if (timeLeft <= 0) {
            stopTimedRun();
            finishQuest(false);
        }
    }, 1000);
}

function togglePause() {
    if (!gameActive) return;
    gamePaused = !gamePaused;
    if (gamePaused) {
        pausedAwaitingNext = awaitingNext;
        awaitingNext = false;
        if (nextQuestionTimer) {
            clearTimeout(nextQuestionTimer);
            nextQuestionTimer = null;
            pendingNextQuestionRemainingMs = Math.max(150, pendingNextQuestionRemainingMs - (Date.now() - pendingNextQuestionStartedAt));
        }
        sounds.stopSpeech();
        sounds.bgmController.stop();
        pauseScreen.classList.add('active');
    } else {
        pauseScreen.classList.remove('active');
        if (sounds.bgmEnabled) sounds.bgmController.start();
        if (pausedAwaitingNext) {
            awaitingNext = true;
            pausedAwaitingNext = false;
        }
        if (pendingNextQuestion) {
            scheduleNextQuestion(pendingNextQuestionRemainingMs || 150);
        }
    }
    updateRelicButtons();
}

function finishQuest(completed = true) {
    gameActive = false;
    gamePaused = false;
    shieldActive = false;
    fiftyFiftyUsedThisQ = false;
    clearNextQuestionTimer();
    stopTimedRun();
    sounds.stopSpeech();
    sounds.bgmController.stop();
    updateRelicButtons();
    if (completed) {
        sounds.playVictory();
    } else {
        sounds.playDefeat();
    }

    if (completed && timedMode && timeLeft > 0) score += timeLeft * 2;
    const acc = totalAttempts === 0 ? 0 : Math.max(0, Math.round(((totalAttempts - wrongAttempts) / totalAttempts) * 100));
    let stars = window.ArcadeProfile ? window.ArcadeProfile.computeMasteryStars(acc, completed, totalAttempts) : (completed && totalAttempts > 0 ? 3 : 0);
    let isNewBest = false;
    if (window.ArcadeProfile) {
        const prev = window.ArcadeProfile.loadProfile().games.word_quest;
        isNewBest = completed && totalAttempts > 0 && score > (prev ? prev.bestScore : 0) && score > 0;
        const res = window.ArcadeProfile.recordSession({
            gameId: 'word_quest',
            grade: gradeSelect ? gradeSelect.value : '3',
            accuracy: acc,
            score,
            wpm: 0,
            missedItems: Array.from(missedKeys),
            badgeId: completed ? 'word_wizard' : null,
            completed,
            attempts: totalAttempts
        });
        if (res && typeof res.starsEarned === 'number') {
            stars = res.starsEarned;
        }
    }

    if (endTitle && endSubtitle) {
        if (completed) {
            endTitle.innerText = '🏆 TEMPLE REACHED!';
            endTitle.style.color = '';
            endSubtitle.innerText = 'You built the sky-bridge and mastered the ELA challenges!';
        } else {
            endTitle.innerText = "⏱️ TIME'S UP!";
            endTitle.style.color = '#ff7043';
            endSubtitle.innerText = 'The 120s timer ran out before reaching the temple. Try again!';
        }
    }

    const starsEl = document.getElementById('final-stars-val');
    if (starsEl) starsEl.innerText = '⭐'.repeat(stars) + '☆'.repeat(3 - stars);
    document.getElementById('new-record-badge').style.display = isNewBest ? 'block' : 'none';
    document.getElementById('final-score-val').innerText = score;
    document.getElementById('final-acc-val').innerText = `${acc}%`;
    document.getElementById('final-relic-val').innerText = relics;

    const review = document.getElementById('missed-review');
    review.innerHTML = '';
    if (missedKeys.size === 0) {
        review.innerHTML = (completed && totalAttempts > 0)
            ? '<span class="missed-pill" style="border-color:#4caf50;background:rgba(76,175,80,0.2)">✨ Flawless Quest!</span>'
            : '<span class="missed-pill">⏱️ Cross the full bridge before time runs out!</span>';
    } else {
        Array.from(missedKeys).slice(0, 8).forEach(k => {
            const pill = document.createElement('span');
            pill.className = 'missed-pill';
            pill.innerText = k;
            review.appendChild(pill);
        });
    }

    endScreen.classList.add('active');
}

function returnToMenu() {
    gameActive = false;
    gamePaused = false;
    shieldActive = false;
    fiftyFiftyUsedThisQ = false;
    clearNextQuestionTimer();
    stopTimedRun();
    sounds.stopSpeech();
    sounds.bgmController.stop();
    updateRelicButtons();
    pauseScreen.classList.remove('active');
    endScreen.classList.remove('active');
    updateQuestBanner();
    startScreen.classList.add('active');
}

window.addEventListener('keydown', e => {
    if (!gameActive) return;
    if (e.key === 'Escape') {
        e.preventDefault();
        togglePause();
        return;
    }
    if (gamePaused) return;
    if (awaitingNext && (e.key === ' ' || e.code === 'Space' || e.key === 'Enter')) {
        e.preventDefault();
        advanceFromExplanation();
        return;
    }
    if (currentQuestionLocked) return;
    if (/^[1-4]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        const btns = qChoices.querySelectorAll('.choice-btn');
        if (btns[idx]) btns[idx].click();
    }
});

qPrompt.addEventListener('click', () => {
    if (gameActive && currentQuestion) sounds.speak(currentQuestion.prompt, true);
});
document.getElementById('resume-btn').addEventListener('click', togglePause);
document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('restart-btn').addEventListener('click', startGame);
document.getElementById('pause-menu-btn').addEventListener('click', returnToMenu);
document.getElementById('end-menu-btn').addEventListener('click', returnToMenu);
document.getElementById('hud-pause-btn').addEventListener('click', (e) => { togglePause(); e.currentTarget.blur(); });
document.getElementById('voice-toggle').addEventListener('click', () => sounds.toggleVoice());
document.getElementById('bgm-toggle').addEventListener('click', () => sounds.toggleBGM());
document.getElementById('sound-toggle').addEventListener('click', () => sounds.toggleSound());
if (relic5050Btn) relic5050Btn.addEventListener('click', useFiftyFifty);
if (relicShieldBtn) relicShieldBtn.addEventListener('click', useBridgeShield);

const urlGrade = window.ArcadeProfile && window.ArcadeProfile.getGradeParam ? window.ArcadeProfile.getGradeParam() : null;
if (urlGrade && gradeSelect) {
    gradeSelect.value = urlGrade;
}
updateQuestBanner();
