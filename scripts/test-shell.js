'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const shellPath = path.join(__dirname, '..', 'shared', 'game-shell.js');

function createClassList(initial = []) {
    const set = new Set(initial);
    return {
        add(...cls) { cls.forEach(c => set.add(c)); },
        remove(...cls) { cls.forEach(c => set.delete(c)); },
        toggle(c, force) {
            if (force === undefined) {
                if (set.has(c)) { set.delete(c); return false; }
                set.add(c); return true;
            }
            if (force) set.add(c); else set.delete(c);
            return Boolean(force);
        },
        contains(c) { return set.has(c); }
    };
}

function createFakeElement(tagName = 'DIV', initialClasses = [], attrs = {}) {
    const listeners = new Map();
    return {
        tagName: tagName.toUpperCase(),
        classList: createClassList(initialClasses),
        dataset: { ...(attrs.dataset || {}) },
        value: attrs.value || '',
        disabled: Boolean(attrs.disabled),
        isContentEditable: Boolean(attrs.isContentEditable),
        addEventListener(type, fn) {
            if (!listeners.has(type)) listeners.set(type, []);
            listeners.get(type).push(fn);
        },
        removeEventListener(type, fn) {
            const arr = listeners.get(type);
            if (!arr) return;
            const idx = arr.indexOf(fn);
            if (idx !== -1) arr.splice(idx, 1);
        },
        dispatch(type, event = {}) {
            const arr = listeners.get(type) || [];
            arr.slice().forEach(fn => fn({ target: this, currentTarget: this, preventDefault() {}, ...event }));
        },
        click() { this.dispatch('click'); },
        blur() {}
    };
}

function createShellHarness(options = {}) {
    let nextTimerId = 1;
    const activeTimeouts = new Map();
    const activeIntervals = new Map();
    const activeRafs = new Map();
    const docListeners = new Map();
    let stopSpeechCalls = 0;

    const fakeDocument = {
        activeElement: null,
        addEventListener(type, fn) {
            if (!docListeners.has(type)) docListeners.set(type, []);
            docListeners.get(type).push(fn);
        },
        removeEventListener(type, fn) {
            const arr = docListeners.get(type);
            if (!arr) return;
            const idx = arr.indexOf(fn);
            if (idx !== -1) arr.splice(idx, 1);
        },
        dispatchKey(key, extra = {}) {
            const arr = docListeners.get('keydown') || [];
            const ev = {
                key,
                target: extra.target || fakeDocument.activeElement || { tagName: 'BODY' },
                preventDefault() { ev.defaultPrevented = true; },
                defaultPrevented: false,
                ...extra
            };
            arr.slice().forEach(fn => fn(ev));
            return ev;
        }
    };

    const sandbox = {
        document: fakeDocument,
        location: { search: options.search || '', href: 'file:///arcade/games/test/index.html' },
        URLSearchParams,
        Set,
        Map,
        Array,
        Object,
        Number,
        String,
        Boolean,
        Math,
        Error,
        TypeError,
        console,
        ArcadeAudio: {
            stopSpeech() { stopSpeechCalls++; }
        },
        setTimeout(fn, ms) {
            const id = nextTimerId++;
            activeTimeouts.set(id, { fn, ms });
            return id;
        },
        clearTimeout(id) {
            activeTimeouts.delete(id);
        },
        setInterval(fn, ms) {
            const id = nextTimerId++;
            activeIntervals.set(id, { fn, ms });
            return id;
        },
        clearInterval(id) {
            activeIntervals.delete(id);
        },
        requestAnimationFrame(fn) {
            const id = nextTimerId++;
            activeRafs.set(id, { fn });
            return id;
        },
        cancelAnimationFrame(id) {
            activeRafs.delete(id);
        }
    };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    const source = fs.readFileSync(shellPath, 'utf8');
    vm.runInContext(source, sandbox, { filename: 'shared/game-shell.js' });

    return {
        ArcadeShell: sandbox.ArcadeShell,
        document: fakeDocument,
        activeTimeouts,
        activeIntervals,
        activeRafs,
        getStopSpeechCalls: () => stopSpeechCalls,
        resetStopSpeechCalls: () => { stopSpeechCalls = 0; }
    };
}

const tests = [];
function test(name, fn) {
    tests.push({ name, fn });
}

test('State machine transitions: MENU -> PLAYING -> PAUSED -> PLAYING -> ENDED -> MENU', () => {
    const h = createShellHarness();
    const events = [];
    const menuScreen = createFakeElement('DIV');
    const pauseModal = createFakeElement('DIV', ['hidden']);
    const endModal = createFakeElement('DIV', ['hidden']);

    const shell = h.ArcadeShell.create({
        elements: { menuScreen, pauseModal, endModal },
        onStart() { events.push('start'); },
        onPause() { events.push('pause'); },
        onResume() { events.push('resume'); },
        onEnd(res) { events.push(`end:${res && res.score}`); },
        onReturnToMenu() { events.push('menu'); }
    });

    assert.strictEqual(shell.getState(), 'MENU');
    assert.strictEqual(menuScreen.classList.contains('hidden'), false);
    assert.strictEqual(pauseModal.classList.contains('hidden'), true);
    assert.strictEqual(endModal.classList.contains('hidden'), true);

    shell.start();
    assert.strictEqual(shell.getState(), 'PLAYING');
    assert.strictEqual(menuScreen.classList.contains('hidden'), true);
    assert.strictEqual(pauseModal.classList.contains('hidden'), true);

    shell.pause();
    assert.strictEqual(shell.getState(), 'PAUSED');
    assert.strictEqual(pauseModal.classList.contains('hidden'), false);

    shell.resume();
    assert.strictEqual(shell.getState(), 'PLAYING');
    assert.strictEqual(pauseModal.classList.contains('hidden'), true);

    shell.end({ score: 950 });
    assert.strictEqual(shell.getState(), 'ENDED');
    assert.strictEqual(endModal.classList.contains('hidden'), false);

    shell.returnToMenu();
    assert.strictEqual(shell.getState(), 'MENU');
    assert.strictEqual(menuScreen.classList.contains('hidden'), false);
    assert.strictEqual(endModal.classList.contains('hidden'), true);

    assert.deepStrictEqual(events, ['start', 'pause', 'resume', 'end:950', 'menu']);
});

test('Esc pause gating: active only in PLAYING/PAUSED and respects canPause()', () => {
    const h = createShellHarness();
    let allowPause = true;
    const shell = h.ArcadeShell.create({
        canPause: () => allowPause
    });

    // MENU: Esc ignored
    h.document.dispatchKey('Escape');
    assert.strictEqual(shell.getState(), 'MENU');

    shell.start();
    // PLAYING with canPause() === false: Esc ignored
    allowPause = false;
    h.document.dispatchKey('Escape');
    assert.strictEqual(shell.getState(), 'PLAYING');

    // PLAYING with canPause() === true: Esc pauses
    allowPause = true;
    h.document.dispatchKey('Escape');
    assert.strictEqual(shell.getState(), 'PAUSED');

    // PAUSED: Esc resumes
    h.document.dispatchKey('Escape');
    assert.strictEqual(shell.getState(), 'PLAYING');

    // ENDED: Esc ignored
    shell.end({ score: 100 });
    h.document.dispatchKey('Escape');
    assert.strictEqual(shell.getState(), 'ENDED');
});

test('Keyboard 1-4 and Enter gated to PLAYING and suppressed inside input/textarea', () => {
    const h = createShellHarness();
    const choices = [];
    let enters = 0;

    const shell = h.ArcadeShell.create({
        onChoiceKey(idx) { choices.push(idx); },
        onEnterKey() { enters++; }
    });

    // MENU: ignored
    h.document.dispatchKey('1');
    h.document.dispatchKey('Enter');
    assert.deepStrictEqual(choices, []);
    assert.strictEqual(enters, 0);

    shell.start();
    // PLAYING: active
    h.document.dispatchKey('1');
    h.document.dispatchKey('4');
    h.document.dispatchKey('Enter');
    assert.deepStrictEqual(choices, [0, 3]);
    assert.strictEqual(enters, 1);

    // Suppressed inside INPUT and TEXTAREA
    const inputEl = createFakeElement('INPUT');
    const textareaEl = createFakeElement('TEXTAREA');
    h.document.dispatchKey('2', { target: inputEl });
    h.document.dispatchKey('Enter', { target: inputEl });
    h.document.dispatchKey('3', { target: textareaEl });
    assert.deepStrictEqual(choices, [0, 3]);
    assert.strictEqual(enters, 1);

    // PAUSED: ignored
    shell.pause();
    h.document.dispatchKey('1');
    h.document.dispatchKey('Enter');
    assert.deepStrictEqual(choices, [0, 3]);
    assert.strictEqual(enters, 1);
});

test('Managed timer & rAF pool + automatic stopSpeech() teardown on pause, restart, returnToMenu, end', () => {
    const h = createShellHarness();
    let customSoundStops = 0;
    const shell = h.ArcadeShell.create({
        sound: { stopSpeech() { customSoundStops++; } }
    });

    function scheduleAll() {
        shell.setTimeout(() => {}, 1000);
        shell.setInterval(() => {}, 500);
        shell.requestAnimationFrame(() => {});
        assert.strictEqual(h.activeTimeouts.size, 1);
        assert.strictEqual(h.activeIntervals.size, 1);
        assert.strictEqual(h.activeRafs.size, 1);
    }

    shell.start();
    scheduleAll();
    shell.pause();
    assert.strictEqual(h.activeTimeouts.size, 0);
    assert.strictEqual(h.activeIntervals.size, 0);
    assert.strictEqual(h.activeRafs.size, 0);
    assert.ok(h.getStopSpeechCalls() >= 1 && customSoundStops >= 1);

    shell.resume();
    scheduleAll();
    const stopsBeforeRestart = customSoundStops;
    shell.restart();
    assert.strictEqual(shell.getState(), 'PLAYING');
    assert.strictEqual(h.activeTimeouts.size, 0);
    assert.strictEqual(h.activeIntervals.size, 0);
    assert.strictEqual(h.activeRafs.size, 0);
    assert.ok(customSoundStops > stopsBeforeRestart);

    scheduleAll();
    const stopsBeforeMenu = customSoundStops;
    shell.returnToMenu();
    assert.strictEqual(shell.getState(), 'MENU');
    assert.strictEqual(h.activeTimeouts.size, 0);
    assert.strictEqual(h.activeIntervals.size, 0);
    assert.strictEqual(h.activeRafs.size, 0);
    assert.ok(customSoundStops > stopsBeforeMenu);

    shell.start();
    scheduleAll();
    const stopsBeforeEnd = customSoundStops;
    shell.end({ score: 500 });
    assert.strictEqual(shell.getState(), 'ENDED');
    assert.strictEqual(h.activeTimeouts.size, 0);
    assert.strictEqual(h.activeIntervals.size, 0);
    assert.strictEqual(h.activeRafs.size, 0);
    assert.ok(customSoundStops > stopsBeforeEnd);
});

test('Strict ?grade=3|4|5 parsing defaults to 3 and syncs grade selector buttons', () => {
    const valid4 = createShellHarness({ search: '?grade=4' });
    const g3Btn = createFakeElement('BUTTON', [], { dataset: { grade: '3' } });
    const g4Btn = createFakeElement('BUTTON', [], { dataset: { grade: '4' } });
    const g5Btn = createFakeElement('BUTTON', [], { dataset: { grade: '5' } });
    const shell4 = valid4.ArcadeShell.create({
        elements: { gradeButtons: [g3Btn, g4Btn, g5Btn] }
    });
    assert.strictEqual(shell4.getInitialGrade(), 4);
    assert.strictEqual(shell4.grade, 4);
    assert.strictEqual(g3Btn.classList.contains('active'), false);
    assert.strictEqual(g4Btn.classList.contains('active'), true);
    assert.strictEqual(g5Btn.classList.contains('active'), false);

    // Clicking grade 5 button updates grade and active state
    g5Btn.click();
    assert.strictEqual(shell4.grade, 5);
    assert.strictEqual(g4Btn.classList.contains('active'), false);
    assert.strictEqual(g5Btn.classList.contains('active'), true);

    // Invalid grade defaults to 3
    const invalid = createShellHarness({ search: '?grade=9' });
    const shellInv = invalid.ArcadeShell.create({});
    assert.strictEqual(shellInv.getInitialGrade(), 3);
    assert.strictEqual(shellInv.grade, 3);

    // Missing grade defaults to 3
    const missing = createShellHarness({ search: '' });
    const shellMiss = missing.ArcadeShell.create({});
    assert.strictEqual(shellMiss.getInitialGrade(), 3);
    assert.strictEqual(shellMiss.grade, 3);
});

(async () => {
    let passed = 0;
    for (const t of tests) {
        await t.fn();
        passed++;
        console.log(`PASS: ${t.name}`);
    }
    console.log(`\ntest-shell OK: ${passed} tests passed.`);
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
