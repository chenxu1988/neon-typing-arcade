(function () {
    'use strict';

    const TOTAL_ORDERS = 10;
    const TIMED_SECONDS = 180;
    const GAME_ID = 'star_market';

    const TRACKS = {
        market: {
            src: '../../assets/audio/bgm-astro.mp3',
            volume: 0.25,
            bpm: 120,
            lead: ['E5', 'G5', 'A5', 'G5', 'E5', 'C5', 'D5', '-', 'G5', 'A5', 'B5', 'A5', 'G5', 'E5', 'D5', '-'],
            bass: ['C3', 'C3', 'A2', 'A2', 'F2', 'F2', 'G2', 'G2']
        }
    };

    const sound = window.ArcadeAudio
        ? new window.ArcadeAudio.BaseSoundManager(TRACKS, 'market')
        : {
            init() {}, playClick() {}, playError() {}, playSuccess() {}, playVictory() {}, playDefeat() {},
            playStreak() {}, playFanfare() {}, playGameStart() {}, speak() {}, stopSpeech() {},
            saveAudioPrefs() {}, armAutoStart() {}, startBgm() {}, stopBgm() {},
            soundEnabled: true, bgmEnabled: true, voiceEnabled: true
        };

    const els = {
        menuScreen: document.getElementById('menu-screen'),
        pauseModal: document.getElementById('pause-modal'),
        endModal: document.getElementById('end-modal'),
        startBtn: document.getElementById('start-btn'),
        restartBtn: document.getElementById('restart-btn'),
        pauseBtn: document.getElementById('pause-btn'),
        resumeBtn: document.getElementById('resume-btn'),
        pauseMenuBtn: document.getElementById('pause-menu-btn'),
        endMenuBtn: document.getElementById('end-menu-btn'),
        endPlayAgainBtn: document.getElementById('end-play-again-btn'),
        practiceDrillBtn: document.getElementById('practice-drill-btn'),
        gradeButtons: Array.from(document.querySelectorAll('.grade-btn')),
        topicButtons: Array.from(document.querySelectorAll('.topic-btn')),
        modeChillBtn: document.getElementById('mode-chill-btn'),
        modeTimedBtn: document.getElementById('mode-timed-btn'),
        hudGrade: document.getElementById('hud-grade'),
        hudMode: document.getElementById('hud-mode'),
        hudTimer: document.getElementById('hud-timer'),
        hudScore: document.getElementById('hud-score'),
        hudAcc: document.getElementById('hud-acc'),
        shiftSegments: document.getElementById('shift-segments'),
        shiftMeterText: document.getElementById('shift-meter-text'),
        orderBadge: document.getElementById('order-badge'),
        orderCounter: document.getElementById('order-counter'),
        stepPill: document.getElementById('step-pill'),
        retryPill: document.getElementById('retry-pill'),
        orderPrompt: document.getElementById('order-prompt'),
        speakBtn: document.getElementById('speak-btn'),
        stepPrompt: document.getElementById('step-prompt'),
        orderVisual: document.getElementById('order-visual'),
        hintBanner: document.getElementById('hint-banner'),
        choicesGrid: document.getElementById('choices-grid'),
        numpadDock: document.getElementById('numpad-dock'),
        answerDisplay: document.getElementById('answer-display'),
        backspaceBtn: document.getElementById('backspace-btn'),
        clearNumBtn: document.getElementById('clear-num-btn'),
        submitNumBtn: document.getElementById('submit-num-btn'),
        decimalKeyBtn: document.getElementById('decimal-key-btn'),
        numpadKeys: Array.from(document.querySelectorAll('.numpad-btn[data-key]')),
        feedbackBar: document.getElementById('feedback-bar'),
        nextActionRow: document.getElementById('next-action-row'),
        nextOrderBtn: document.getElementById('next-order-btn'),
        practiceBanner: document.getElementById('practice-missed-banner'),
        bestBanner: document.getElementById('best-banner'),
        endMedal: document.getElementById('end-medal'),
        endTitle: document.getElementById('end-title'),
        endSubtitle: document.getElementById('end-subtitle'),
        endCleared: document.getElementById('end-cleared'),
        endScore: document.getElementById('end-score'),
        endAcc: document.getElementById('end-acc'),
        endStars: document.getElementById('end-stars'),
        endMissedWrap: document.getElementById('end-missed-wrap'),
        endMissedList: document.getElementById('end-missed-list'),
        voiceToggle: document.getElementById('voice-toggle'),
        bgmToggle: document.getElementById('bgm-toggle'),
        soundToggle: document.getElementById('sound-toggle')
    };

    const state = {
        topic: 'mixed',
        pace: 'chill',
        orders: [],
        outcomes: [],
        orderIndex: 0,
        stepIndex: 0,
        step1Solved: false,
        stepRetryUsed: false,
        orderMissed: false,
        waitingNext: false,
        inputLocked: false,
        numericBuffer: '',
        score: 0,
        streak: 0,
        correctOrders: 0,
        attemptedOrders: 0,
        missedThisRun: [],
        isPracticeDrill: false,
        timeLeftSec: TIMED_SECONDS
    };

    function getBank() {
        return window.ArcadeDB && window.ArcadeDB.starMarket;
    }

    function currentOrder() {
        return state.orders[state.orderIndex] || null;
    }

    function currentStepTarget() {
        const order = currentOrder();
        if (!order) return null;
        return order.mode === 'twostep' ? order.steps[state.stepIndex] : order;
    }

    function stopAllSpeech() {
        if (sound && typeof sound.stopSpeech === 'function') sound.stopSpeech();
    }

    function speakPrompt(text) {
        if (!text || !sound || !sound.voiceEnabled) return;
        stopAllSpeech();
        if (typeof sound.speak === 'function') sound.speak(text);
    }

    const shell = window.ArcadeShell.create({
        modalMode: 'hidden',
        elements: {
            startScreen: els.menuScreen,
            pauseModal: els.pauseModal,
            endModal: els.endModal
        },
        onGradeChange(grade) {
            syncGradeButtons(grade);
            updateMenuStats();
        },
        onPause() {
            stopAllSpeech();
            if (sound.stopBgm) sound.stopBgm();
        },
        onResume() {
            if (sound.bgmEnabled && sound.startBgm) sound.startBgm();
            if (state.pace === 'timed' && !state.isPracticeDrill) startShiftTimer();
        },
        onReturnToMenu() {
            stopAllSpeech();
            if (sound.stopBgm) sound.stopBgm();
            state.inputLocked = false;
            state.waitingNext = false;
            state.numericBuffer = '';
            updateMenuStats();
        }
    });

    if (sound.armAutoStart) {
        sound.armAutoStart(() => shell.state === 'PLAYING');
    }

    function syncAudioButtons() {
        if (els.voiceToggle) {
            els.voiceToggle.textContent = sound.voiceEnabled ? '🗣️ Voice: On' : '🔇 Voice: Off';
            els.voiceToggle.classList.toggle('active', Boolean(sound.voiceEnabled));
        }
        if (els.bgmToggle) {
            els.bgmToggle.textContent = sound.bgmEnabled ? '🎵 Music: On' : '🎵 Music: Off';
            els.bgmToggle.classList.toggle('active', Boolean(sound.bgmEnabled));
        }
        if (els.soundToggle) {
            els.soundToggle.textContent = sound.soundEnabled ? '🔊 Sound: On' : '🔇 Sound: Off';
            els.soundToggle.classList.toggle('active', Boolean(sound.soundEnabled));
        }
    }

    function syncGradeButtons(grade) {
        els.gradeButtons.forEach((btn) => {
            btn.classList.toggle('active', Number(btn.dataset.grade) === Number(grade));
        });
        if (els.hudGrade) els.hudGrade.textContent = `Grade ${grade}`;
    }

    function syncTopicButtons() {
        els.topicButtons.forEach((btn) => {
            btn.classList.toggle('active', btn.dataset.topic === state.topic);
        });
    }

    function syncPaceButtons() {
        if (els.modeChillBtn) els.modeChillBtn.classList.toggle('active', state.pace === 'chill');
        if (els.modeTimedBtn) els.modeTimedBtn.classList.toggle('active', state.pace === 'timed');
    }

    function updateMenuStats() {
        if (window.ArcadeProfile && typeof window.ArcadeProfile.getProfile === 'function') {
            const p = window.ArcadeProfile.getProfile();
            const g = p && p.games && p.games[GAME_ID] ? p.games[GAME_ID] : {};
            const bestScore = g.bestScore || 0;
            const bestAcc = g.bestAcc || 0;
            if (els.bestBanner) els.bestBanner.textContent = `BEST: ${bestScore} PTS | ${bestAcc}% ACC`;
        }
        if (window.ArcadeShell && typeof window.ArcadeShell.renderPracticeBanner === 'function') {
            window.ArcadeShell.renderPracticeBanner({
                gameId: GAME_ID,
                bannerEl: els.practiceBanner
            });
        }
    }

    function updateHud() {
        const acc = state.attemptedOrders > 0
            ? Math.round((state.correctOrders / state.attemptedOrders) * 100)
            : 100;
        els.hudScore.textContent = `⚡ ${state.score} PTS`;
        els.hudAcc.textContent = `🎯 ${acc}%`;
        els.hudMode.textContent = state.isPracticeDrill
            ? '🎯 Practice Drill'
            : (state.pace === 'timed' ? '⏱️ Timed' : '🌿 Chill');
        if (state.pace === 'timed' && !state.isPracticeDrill) {
            els.hudTimer.classList.remove('hidden');
            els.hudTimer.textContent = `⏱ ${state.timeLeftSec}s`;
        } else {
            els.hudTimer.classList.add('hidden');
        }
    }

    function renderShiftMeter() {
        const total = state.orders.length || TOTAL_ORDERS;
        const done = state.outcomes.filter(Boolean).length;
        els.shiftMeterText.textContent = `${done} / ${total}`;
        els.shiftSegments.setAttribute('aria-valuemax', String(total));
        els.shiftSegments.setAttribute('aria-valuenow', String(done));
        els.shiftSegments.style.gridTemplateColumns = `repeat(${total}, 1fr)`;
        els.shiftSegments.innerHTML = '';
        for (let i = 0; i < total; i++) {
            const seg = document.createElement('div');
            seg.className = 'shift-seg';
            if (state.outcomes[i] === 'pass') seg.classList.add('pass');
            else if (state.outcomes[i] === 'miss') seg.classList.add('miss');
            else if (i === state.orderIndex) seg.classList.add('current');
            els.shiftSegments.appendChild(seg);
        }
    }

    function renderVisual(order) {
        els.orderVisual.innerHTML = '';
        const v = order.visual;
        if (!v) return;

        if (v.type === 'place_value_chart') {
            const chart = document.createElement('div');
            chart.className = 'pv-chart';
            v.columns.forEach((col) => {
                const box = document.createElement('div');
                box.className = 'pv-col' + (col.highlight ? ' highlight' : '');
                const lbl = document.createElement('div');
                lbl.className = 'pv-col-label';
                lbl.textContent = col.label;
                const dig = document.createElement('div');
                dig.className = 'pv-col-digit';
                dig.textContent = col.digit;
                box.appendChild(lbl);
                box.appendChild(dig);
                chart.appendChild(box);
            });
            els.orderVisual.appendChild(chart);
        } else if (v.type === 'decimal_grid') {
            const grid = document.createElement('div');
            grid.className = 'dec-grid';
            grid.setAttribute('aria-label', `${v.shaded} out of 100 shaded`);
            for (let i = 0; i < 100; i++) {
                const cell = document.createElement('div');
                cell.className = 'dec-cell' + (i < v.shaded ? ' shaded' : '');
                grid.appendChild(cell);
            }
            els.orderVisual.appendChild(grid);
        } else if (v.type === 'compare_cards') {
            const row = document.createElement('div');
            row.className = 'compare-row';
            const left = document.createElement('div');
            left.className = 'compare-card';
            left.textContent = v.left;
            const vs = document.createElement('div');
            vs.className = 'compare-vs';
            vs.textContent = '?';
            const right = document.createElement('div');
            right.className = 'compare-card';
            right.textContent = v.right;
            row.appendChild(left);
            row.appendChild(vs);
            row.appendChild(right);
            els.orderVisual.appendChild(row);
        } else if (v.type === 'bar_model') {
            const model = document.createElement('div');
            model.className = 'bar-model';

            const row1 = document.createElement('div');
            row1.className = 'bar-row';
            const tag1 = document.createElement('span');
            tag1.className = 'bar-step-tag';
            tag1.textContent = 'Step 1';
            const box1 = document.createElement('div');
            box1.className = 'bar-box ' + (state.step1Solved ? 'solved' : 'active');
            box1.innerHTML = `<span>${v.step1Label}</span><span>${state.step1Solved ? v.step1Answer : '?'}</span>`;
            row1.appendChild(tag1);
            row1.appendChild(box1);

            const row2 = document.createElement('div');
            row2.className = 'bar-row';
            const tag2 = document.createElement('span');
            tag2.className = 'bar-step-tag';
            tag2.textContent = 'Step 2';
            const box2 = document.createElement('div');
            box2.className = 'bar-box' + (state.step1Solved ? ' active' : '');
            box2.innerHTML = `<span>${state.step1Solved ? v.step1Answer : 'Step 1'} ${v.step2Op}</span><span>${v.finalLabel}: ?</span>`;
            row2.appendChild(tag2);
            row2.appendChild(box2);

            model.appendChild(row1);
            model.appendChild(row2);
            els.orderVisual.appendChild(model);
        }

        if (v.caption) {
            const cap = document.createElement('div');
            cap.className = 'visual-caption';
            cap.textContent = v.caption;
            els.orderVisual.appendChild(cap);
        }
    }

    function updateNumericDisplay() {
        els.answerDisplay.textContent = state.numericBuffer || '_';
    }

    function renderInputs() {
        const target = currentStepTarget();
        if (!target) return;
        const order = currentOrder();

        if (target.inputType === 'choice') {
            els.choicesGrid.classList.remove('hidden');
            els.numpadDock.classList.add('hidden');
            els.choicesGrid.innerHTML = '';
            target.choices.forEach((choice, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'choice-btn';
                btn.dataset.choice = choice;
                const keySpan = document.createElement('span');
                keySpan.className = 'choice-key';
                keySpan.textContent = String(idx + 1);
                const valSpan = document.createElement('span');
                valSpan.textContent = choice;
                btn.appendChild(keySpan);
                btn.appendChild(valSpan);
                btn.addEventListener('click', () => handleAnswerSubmit(choice, btn));
                els.choicesGrid.appendChild(btn);
            });
        } else {
            els.choicesGrid.classList.add('hidden');
            els.numpadDock.classList.remove('hidden');
            if (els.decimalKeyBtn) {
                els.decimalKeyBtn.disabled = order.grade === 3;
                els.decimalKeyBtn.style.opacity = order.grade === 3 ? '0.35' : '1';
            }
            state.numericBuffer = '';
            updateNumericDisplay();
        }
    }

    function renderOrder(readAloud) {
        const order = currentOrder();
        if (!order) {
            finishShift(true);
            return;
        }
        state.inputLocked = false;
        state.waitingNext = false;
        els.nextActionRow.classList.add('hidden');
        els.feedbackBar.textContent = '';
        els.feedbackBar.className = 'feedback-bar';
        els.hintBanner.classList.add('hidden');
        els.retryPill.classList.add('hidden');

        els.orderBadge.textContent = order.badge || 'STAR MARKET';
        els.orderCounter.textContent = `Order ${state.orderIndex + 1} of ${state.orders.length}`;
        els.orderPrompt.textContent = order.prompt;

        if (order.mode === 'twostep') {
            els.stepPill.classList.remove('hidden');
            els.stepPill.textContent = `Step ${state.stepIndex + 1} of 2`;
            els.stepPrompt.classList.remove('hidden');
            els.stepPrompt.textContent = order.steps[state.stepIndex].prompt;
        } else {
            els.stepPill.classList.add('hidden');
            els.stepPrompt.classList.add('hidden');
        }

        renderVisual(order);
        renderInputs();
        renderShiftMeter();
        updateHud();

        if (readAloud) {
            const spoken = order.mode === 'twostep' && state.stepIndex === 1
                ? order.steps[1].prompt
                : (order.speechText || order.prompt);
            speakPrompt(spoken);
        }
    }

    function completeOrder(passed) {
        const order = currentOrder();
        state.attemptedOrders++;
        if (passed) {
            state.correctOrders++;
            state.streak++;
            const bonus = state.streak >= 3 ? 30 : 0;
            state.score += 100 + bonus;
            state.outcomes[state.orderIndex] = 'pass';
            if (window.ArcadeProfile && typeof window.ArcadeProfile.clearMissedItem === 'function') {
                window.ArcadeProfile.clearMissedItem(GAME_ID, order.key);
            }
            if (state.streak > 0 && state.streak % 3 === 0 && sound.playStreak) {
                sound.playStreak();
            } else if (sound.playSuccess) {
                sound.playSuccess();
            }
        } else {
            state.streak = 0;
            state.outcomes[state.orderIndex] = 'miss';
            state.missedThisRun.push({
                item: order.prompt.slice(0, 72),
                key: order.key,
                answer: String(order.answer),
                meta: order.meta
            });
            if (sound.playError) sound.playError();
        }
        renderShiftMeter();
        updateHud();
    }

    function advanceToNextOrder() {
        stopAllSpeech();
        state.orderIndex++;
        state.stepIndex = 0;
        state.step1Solved = false;
        state.stepRetryUsed = false;
        state.orderMissed = false;
        state.waitingNext = false;
        state.inputLocked = false;
        if (state.orderIndex >= state.orders.length) {
            finishShift(true);
        } else {
            renderOrder(true);
        }
    }

    function handleAnswerSubmit(rawValue, clickedBtn) {
        if (shell.state !== 'PLAYING' || state.inputLocked || state.waitingNext) return;
        const order = currentOrder();
        const target = currentStepTarget();
        const bank = getBank();
        if (!order || !target || !bank) return;

        const isCorrect = bank.checkAnswer(target, rawValue);

        if (isCorrect) {
            if (clickedBtn) clickedBtn.classList.add('correct');
            if (order.mode === 'twostep' && state.stepIndex === 0) {
                state.step1Solved = true;
                state.stepIndex = 1;
                state.stepRetryUsed = false;
                state.inputLocked = true;
                if (sound.playSuccess) sound.playSuccess();
                els.feedbackBar.textContent = `✅ Step 1 complete (${target.answer})! Now solve Step 2.`;
                els.feedbackBar.className = 'feedback-bar ok';
                renderVisual(order);
                shell.setTimeout(() => {
                    if (shell.state !== 'PLAYING') return;
                    renderOrder(true);
                }, 850);
                return;
            }

            state.inputLocked = true;
            completeOrder(!state.orderMissed);
            els.feedbackBar.textContent = `✅ ${order.explain}`;
            els.feedbackBar.className = 'feedback-bar ok';
            shell.setTimeout(() => {
                if (shell.state !== 'PLAYING') return;
                advanceToNextOrder();
            }, 1150);
            return;
        }

        // Wrong answer handling
        if (clickedBtn) {
            clickedBtn.classList.add('wrong');
            clickedBtn.disabled = true;
        }
        if (sound.playError) sound.playError();

        if (!state.stepRetryUsed) {
            state.stepRetryUsed = true;
            els.retryPill.classList.remove('hidden');
            els.hintBanner.textContent = `💡 Hint: ${target.hint}`;
            els.hintBanner.classList.remove('hidden');
            els.feedbackBar.textContent = 'Not quite! Check the hint and try one more time.';
            els.feedbackBar.className = 'feedback-bar err';
            state.numericBuffer = '';
            updateNumericDisplay();
            return;
        }

        // Second miss on this step -> reveal and proceed
        state.orderMissed = true;

        if (order.mode === 'twostep' && state.stepIndex === 0) {
            state.step1Solved = true;
            state.stepIndex = 1;
            state.stepRetryUsed = false;
            state.inputLocked = true;
            els.feedbackBar.textContent = `Step 1 answer: ${target.answer}. Let's use it to solve Step 2!`;
            els.feedbackBar.className = 'feedback-bar err';
            renderVisual(order);
            shell.setTimeout(() => {
                if (shell.state !== 'PLAYING') return;
                renderOrder(true);
            }, 1500);
            return;
        }

        // Final step missed -> show full explanation + Next Order control (PLAT-8)
        state.waitingNext = true;
        completeOrder(false);
        els.feedbackBar.textContent = `Answer: ${order.answer}. ${order.explain}`;
        els.feedbackBar.className = 'feedback-bar err';
        els.nextActionRow.classList.remove('hidden');
    }

    function startShiftTimer() {
        shell.clearTimers();
        shell.setInterval(() => {
            if (shell.state !== 'PLAYING') return;
            state.timeLeftSec = Math.max(0, state.timeLeftSec - 1);
            updateHud();
            if (state.timeLeftSec <= 0) {
                finishShift(false);
            }
        }, 1000);
    }

    function startShift(options) {
        const opts = options && typeof options === 'object' ? options : {};
        const bank = getBank();
        if (!bank) return;

        sound.init();
        if (sound.playGameStart) sound.playGameStart();

        const grade = shell.grade;
        state.isPracticeDrill = Boolean(opts.practiceOrders);
        state.orderIndex = 0;
        state.stepIndex = 0;
        state.step1Solved = false;
        state.stepRetryUsed = false;
        state.orderMissed = false;
        state.waitingNext = false;
        state.inputLocked = false;
        state.numericBuffer = '';
        state.score = 0;
        state.streak = 0;
        state.correctOrders = 0;
        state.attemptedOrders = 0;
        state.missedThisRun = [];
        state.timeLeftSec = TIMED_SECONDS;

        if (opts.practiceOrders && opts.practiceOrders.length > 0) {
            state.orders = opts.practiceOrders;
        } else {
            const isSmartReview = window.ArcadeProfile && typeof window.ArcadeProfile.getPracticeParam === 'function'
                && window.ArcadeProfile.getPracticeParam();
            const missedEntries = isSmartReview && window.ArcadeProfile.getMissedItems
                ? window.ArcadeProfile.getMissedItems(GAME_ID)
                : [];
            state.orders = bank.generateShift(grade, {
                topic: state.topic,
                count: TOTAL_ORDERS,
                seed: (Date.now() ^ (grade * 131)) >>> 0,
                missedEntries
            });
        }
        state.outcomes = new Array(state.orders.length).fill(null);

        shell.start();
        if (sound.bgmEnabled && sound.startBgm) sound.startBgm();
        if (state.pace === 'timed' && !state.isPracticeDrill) {
            startShiftTimer();
        }
        renderOrder(true);
    }

    function finishShift(completed) {
        shell.clearTimers();
        stopAllSpeech();
        if (sound.stopBgm) sound.stopBgm();

        const total = state.orders.length || TOTAL_ORDERS;
        const acc = state.attemptedOrders > 0
            ? Math.round((state.correctOrders / state.attemptedOrders) * 100)
            : 0;

        let starsEarned = 0;
        if (!state.isPracticeDrill && window.ArcadeProfile && typeof window.ArcadeProfile.recordSession === 'function') {
            const result = window.ArcadeProfile.recordSession({
                gameId: GAME_ID,
                grade: String(shell.grade),
                score: state.score,
                accuracy: acc,
                completed: Boolean(completed),
                attempts: state.attemptedOrders,
                badgeId: completed && state.attemptedOrders > 0 ? 'market_captain' : null,
                missedItems: state.missedThisRun,
                masteryThresholds: { bronze: 60, silver: 75, gold: 90 }
            });
            starsEarned = result && typeof result.starsEarned === 'number' ? result.starsEarned : 0;
        }

        if (state.isPracticeDrill) {
            els.endMedal.textContent = '🎯';
            els.endTitle.textContent = 'PRACTICE DRILL COMPLETE!';
            els.endSubtitle.textContent = 'Uncredited review complete — great job sharpening those missed orders!';
            if (sound.playVictory) sound.playVictory();
        } else if (!completed) {
            els.endMedal.textContent = '⏱️';
            els.endTitle.textContent = "SHIFT TIME'S UP!";
            els.endSubtitle.textContent = 'The trading bay closed before all 10 orders finished. Try again or switch to Chill Mode!';
            if (sound.playDefeat) sound.playDefeat();
        } else {
            els.endMedal.textContent = acc >= 90 ? '🥇' : (acc >= 75 ? '🥈' : '🥉');
            els.endTitle.textContent = 'SHIFT COMPLETE!';
            els.endSubtitle.textContent = acc >= 90
                ? 'Outstanding Star Market Captain! Cargo ledger balanced!'
                : 'Solid shift! Review any missed orders below to level up.';
            if (sound.playVictory) sound.playVictory();
        }

        els.endCleared.textContent = `${state.correctOrders}/${total}`;
        els.endScore.textContent = String(state.score);
        els.endAcc.textContent = `${acc}%`;
        els.endStars.textContent = starsEarned > 0 ? '⭐'.repeat(starsEarned) : '—';

        if (state.missedThisRun.length > 0) {
            els.endMissedWrap.classList.remove('hidden');
            els.endMissedList.innerHTML = '';
            state.missedThisRun.forEach((m) => {
                const row = document.createElement('div');
                row.textContent = `• ${m.item} → Answer: ${m.answer}`;
                els.endMissedList.appendChild(row);
            });
            els.practiceDrillBtn.classList.remove('hidden');
        } else {
            els.endMissedWrap.classList.add('hidden');
            els.practiceDrillBtn.classList.add('hidden');
        }

        shell.end();
    }

    // Event wiring
    els.gradeButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (sound.playClick) sound.playClick();
            shell.setGrade(Number(btn.dataset.grade));
        });
    });

    els.topicButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (sound.playClick) sound.playClick();
            state.topic = btn.dataset.topic;
            syncTopicButtons();
        });
    });

    if (els.modeChillBtn) {
        els.modeChillBtn.addEventListener('click', () => {
            if (sound.playClick) sound.playClick();
            state.pace = 'chill';
            syncPaceButtons();
        });
    }
    if (els.modeTimedBtn) {
        els.modeTimedBtn.addEventListener('click', () => {
            if (sound.playClick) sound.playClick();
            state.pace = 'timed';
            syncPaceButtons();
        });
    }

    els.startBtn.addEventListener('click', () => startShift());
    els.pauseBtn.addEventListener('click', () => shell.togglePause());
    els.resumeBtn.addEventListener('click', () => shell.resume());
    els.restartBtn.addEventListener('click', () => startShift());
    els.pauseMenuBtn.addEventListener('click', () => shell.returnToMenu());
    els.endMenuBtn.addEventListener('click', () => shell.returnToMenu());
    els.endPlayAgainBtn.addEventListener('click', () => startShift());
    els.nextOrderBtn.addEventListener('click', () => advanceToNextOrder());

    els.practiceDrillBtn.addEventListener('click', () => {
        const bank = getBank();
        if (!bank) return;
        const rebuilt = state.missedThisRun
            .map((m) => bank.reconstruct(m.meta))
            .filter(Boolean);
        if (rebuilt.length > 0) {
            startShift({ practiceOrders: rebuilt });
        }
    });

    const replaySpeech = () => {
        const order = currentOrder();
        if (!order) return;
        const spoken = order.mode === 'twostep' && state.stepIndex === 1
            ? order.steps[1].prompt
            : (order.speechText || order.prompt);
        speakPrompt(spoken);
    };
    els.speakBtn.addEventListener('click', replaySpeech);
    els.orderPrompt.addEventListener('click', replaySpeech);

    els.numpadKeys.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (shell.state !== 'PLAYING' || state.inputLocked || state.waitingNext) return;
            const k = btn.dataset.key;
            if (k === '.' && (state.numericBuffer.includes('.') || (currentOrder() && currentOrder().grade === 3))) return;
            if (state.numericBuffer.length >= 10) return;
            state.numericBuffer += k;
            updateNumericDisplay();
        });
    });

    els.backspaceBtn.addEventListener('click', () => {
        state.numericBuffer = state.numericBuffer.slice(0, -1);
        updateNumericDisplay();
    });

    els.clearNumBtn.addEventListener('click', () => {
        state.numericBuffer = '';
        updateNumericDisplay();
    });

    els.submitNumBtn.addEventListener('click', () => {
        if (state.numericBuffer) handleAnswerSubmit(state.numericBuffer, null);
    });

    els.voiceToggle.addEventListener('click', () => {
        sound.voiceEnabled = !sound.voiceEnabled;
        if (!sound.voiceEnabled) stopAllSpeech();
        if (sound.saveAudioPrefs) sound.saveAudioPrefs();
        syncAudioButtons();
    });

    els.bgmToggle.addEventListener('click', () => {
        sound.bgmEnabled = !sound.bgmEnabled;
        if (sound.bgmEnabled && shell.state === 'PLAYING' && sound.startBgm) sound.startBgm();
        else if (sound.stopBgm) sound.stopBgm();
        if (sound.saveAudioPrefs) sound.saveAudioPrefs();
        syncAudioButtons();
    });

    els.soundToggle.addEventListener('click', () => {
        sound.soundEnabled = !sound.soundEnabled;
        if (sound.saveAudioPrefs) sound.saveAudioPrefs();
        syncAudioButtons();
    });

    document.addEventListener('keydown', (e) => {
        if (shell.state !== 'PLAYING') return;
        if (state.waitingNext) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                advanceToNextOrder();
            }
            return;
        }
        const target = currentStepTarget();
        if (!target || state.inputLocked) return;

        if (target.inputType === 'choice') {
            if (e.key >= '1' && e.key <= '4') {
                const idx = Number(e.key) - 1;
                const btns = els.choicesGrid.querySelectorAll('.choice-btn');
                if (btns[idx] && !btns[idx].disabled) {
                    e.preventDefault();
                    btns[idx].click();
                }
            }
            return;
        }

        if (/^[0-9]$/.test(e.key)) {
            e.preventDefault();
            if (state.numericBuffer.length < 10) {
                state.numericBuffer += e.key;
                updateNumericDisplay();
            }
        } else if (e.key === '.') {
            e.preventDefault();
            if (!state.numericBuffer.includes('.') && currentOrder().grade !== 3 && state.numericBuffer.length < 10) {
                state.numericBuffer += '.';
                updateNumericDisplay();
            }
        } else if (e.key === 'Backspace') {
            e.preventDefault();
            state.numericBuffer = state.numericBuffer.slice(0, -1);
            updateNumericDisplay();
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (state.numericBuffer) handleAnswerSubmit(state.numericBuffer, null);
        }
    });

    // Initial boot
    syncAudioButtons();
    syncGradeButtons(shell.grade);
    syncTopicButtons();
    syncPaceButtons();
    updateMenuStats();
})();
