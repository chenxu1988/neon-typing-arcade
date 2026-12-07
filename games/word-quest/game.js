// Word Quest — LAUSD Grade 3+ ELA Scaffold & Question Bank (T3.4)
const QUEST_TRACKS = {
    main: {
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
        btn.blur();
    }

    toggleBGM() {
        this.init();
        this.bgmEnabled = !this.bgmEnabled;
        const btn = document.getElementById('bgm-toggle');
        if (this.bgmEnabled) {
            btn.innerText = '🎵 Music: On';
            btn.classList.add('active');
            if (gameActive && !gamePaused) this.bgmController.start();
        } else {
            btn.innerText = '🎵 Music: Off';
            btn.classList.remove('active');
            this.bgmController.stop();
        }
        btn.blur();
    }

    toggleVoice() {
        this.voiceEnabled = !this.voiceEnabled;
        const btn = document.getElementById('voice-toggle');
        btn.innerText = this.voiceEnabled ? '🗣️ Voice: On' : '🔇 Voice: Off';
        btn.classList.toggle('active', this.voiceEnabled);
        if (!this.voiceEnabled) this.stopSpeech();
        btn.blur();
    }
}

const sounds = new QuestSoundManager();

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
let missedKeys = new Set();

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
    const strict = QUEST_BANK.filter(q => (mode === 'mixed' || q.mode === mode) && q.grade === g);
    const pool = shuffleArray(strict);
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
}

function updateQuestBanner() {
    const profile = window.ArcadeProfile ? window.ArcadeProfile.loadProfile() : { games: {} };
    const stats = profile.games.word_quest || { bestScore: 0, bestAcc: 0 };
    document.getElementById('quest-best-banner').innerText = `BEST: ${stats.bestScore} PTS | ${stats.bestAcc}% ACC`;
}

function loadNextQuestion() {
    if (!gameActive || gamePaused) return;
    if (builtPlanks >= totalPlanks || questQueue.length === 0) {
        finishQuest();
        return;
    }

    currentQuestion = questQueue.shift();
    currentQuestionLocked = false;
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
        streak = 0;
        missedKeys.add(currentQuestion.key);
        qFeedback.innerText = `❌ ${currentQuestion.explain}`;
        updateQuestHUD();

        // Spaced-repetition retry: re-insert 2 questions later if not already retried
        if (!currentQuestion.retried) {
            const insertAt = Math.min(2, questQueue.length);
            questQueue.splice(insertAt, 0, { ...currentQuestion, retried: true });
        }
        scheduleNextQuestion(1750);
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
    pendingNextQuestion = false;
    pendingNextQuestionRemainingMs = 0;
    pendingNextQuestionStartedAt = 0;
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
        if (pendingNextQuestion) {
            scheduleNextQuestion(pendingNextQuestionRemainingMs || 150);
        }
    }
}

function finishQuest(completed = true) {
    gameActive = false;
    gamePaused = false;
    clearNextQuestionTimer();
    stopTimedRun();
    sounds.stopSpeech();
    sounds.bgmController.stop();
    if (completed) {
        sounds.playFanfare([523.25, 659.25, 783.99, 1046.5]);
    } else {
        sounds.playError();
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
    clearNextQuestionTimer();
    stopTimedRun();
    sounds.stopSpeech();
    sounds.bgmController.stop();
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
    if (gamePaused || currentQuestionLocked) return;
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

const urlGrade = window.ArcadeProfile && window.ArcadeProfile.getGradeParam ? window.ArcadeProfile.getGradeParam() : null;
if (urlGrade && gradeSelect) {
    gradeSelect.value = urlGrade;
}
updateQuestBanner();
