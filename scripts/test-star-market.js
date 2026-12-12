'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const profilePath = path.join(__dirname, '..', 'shared', 'profile.js');
const bankPath = path.join(__dirname, '..', 'db', 'star-market-bank.js');

function createHarness() {
    const store = new Map();
    const localStorage = {
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
        clear() { store.clear(); }
    };
    const sandbox = {
        localStorage,
        location: { search: '', protocol: 'file:' },
        URLSearchParams,
        Promise,
        Date,
        Math,
        Number,
        String,
        Boolean,
        Array,
        Object,
        Map,
        Set,
        JSON,
        Error,
        TypeError,
        console
    };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    vm.runInContext(fs.readFileSync(profilePath, 'utf8'), sandbox, { filename: 'shared/profile.js' });
    vm.runInContext(fs.readFileSync(bankPath, 'utf8'), sandbox, { filename: 'db/star-market-bank.js' });
    return {
        ArcadeProfile: sandbox.ArcadeProfile,
        starMarket: sandbox.ArcadeDB && sandbox.ArcadeDB.starMarket
    };
}

const tests = [];
function test(name, fn) {
    tests.push({ name, fn });
}

test('Grade 3 orders contain zero decimals, valid CA CCSS standards, and valid answers', () => {
    const { starMarket } = createHarness();
    assert.ok(starMarket && typeof starMarket.generateOrder === 'function', 'Expected ArcadeDB.starMarket.generateOrder');

    for (const topic of ['place_value', 'word_problem']) {
        for (let seed = 1; seed <= 20; seed++) {
            const order = starMarket.generateOrder(3, topic, seed * 37);
            assert.strictEqual(order.grade, 3);
            assert.strictEqual(order.topic, topic);
            assert.match(order.standard, /^3\.(NBT|OA)\./, `Unexpected G3 standard: ${order.standard}`);
            assert.ok(!/\d\.\d/.test(order.prompt), `Grade 3 prompt leaked decimal: ${order.prompt}`);
            assert.ok(!/\d\.\d/.test(String(order.answer)), `Grade 3 answer leaked decimal: ${order.answer}`);
            assert.ok(order.key && order.meta && order.meta.templateId, 'Missing structured key/meta');
            if (order.mode === 'twostep') {
                assert.strictEqual(order.steps.length, 2, 'Two-step order must have 2 steps');
                for (const step of order.steps) {
                    assert.ok(!/\d\.\d/.test(String(step.answer)), `Grade 3 step leaked decimal: ${step.answer}`);
                    assert.ok(!/\d\.\d/.test(step.prompt), `Grade 3 step prompt leaked decimal: ${step.prompt}`);
                }
            }
        }
    }
});

test('Grade 4 and Grade 5 orders cover decimals, place value, and two-step word problems with valid choices', () => {
    const { starMarket } = createHarness();

    for (const grade of [4, 5]) {
        let sawDecimal = false;
        let sawTwoStep = false;
        for (const topic of ['place_value', 'word_problem']) {
            for (let seed = 1; seed <= 20; seed++) {
                const order = starMarket.generateOrder(grade, topic, seed * 53 + grade);
                assert.strictEqual(order.grade, grade);
                assert.strictEqual(order.topic, topic);
                assert.match(order.standard, new RegExp(`^${grade}\\.(NBT|NF|OA)\\.`), `Unexpected G${grade} standard: ${order.standard}`);
                if (/\d\.\d/.test(order.prompt) || /\d\.\d/.test(String(order.answer))) sawDecimal = true;
                if (order.mode === 'twostep') sawTwoStep = true;

                const stepsToCheck = order.mode === 'twostep' ? order.steps : [order];
                for (const s of stepsToCheck) {
                    if (s.inputType === 'choice') {
                        assert.ok(Array.isArray(s.choices) && s.choices.length >= 3 && s.choices.length <= 4, `Invalid choices count for ${order.meta.templateId}`);
                        assert.strictEqual(new Set(s.choices).size, s.choices.length, `Duplicate choices for ${order.meta.templateId}`);
                        assert.ok(s.choices.includes(String(s.answer)), `Answer "${s.answer}" not in choices for ${order.meta.templateId}`);
                    } else {
                        assert.strictEqual(s.inputType, 'numeric');
                        assert.ok(Number.isFinite(Number(s.answer)), `Non-numeric answer "${s.answer}"`);
                    }
                }
            }
        }
        assert.ok(sawDecimal, `Expected decimals in Grade ${grade}`);
        assert.ok(sawTwoStep, `Expected two-step word problems in Grade ${grade}`);
    }
});

test('reconstruct(meta) deterministically rebuilds the exact generated order for Smart Review', () => {
    const { starMarket } = createHarness();
    for (const grade of [3, 4, 5]) {
        for (const topic of ['place_value', 'word_problem']) {
            for (let seed = 1; seed <= 8; seed++) {
                const original = starMarket.generateOrder(grade, topic, seed * 71);
                const rebuilt = starMarket.reconstruct(original.meta);
                assert.ok(rebuilt, `Failed to reconstruct ${original.key}`);
                assert.strictEqual(rebuilt.key, original.key);
                assert.strictEqual(rebuilt.prompt, original.prompt);
                assert.strictEqual(String(rebuilt.answer), String(original.answer));
                assert.strictEqual(rebuilt.standard, original.standard);
            }
        }
    }
});

test('checkAnswer normalizes trailing decimal zeros and whitespace without false positives', () => {
    const { starMarket } = createHarness();
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'numeric', answer: '4.5' }, '4.50'), true);
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'numeric', answer: '4.5' }, ' 4.5 '), true);
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'numeric', answer: '4.5' }, '4.05'), false);
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'numeric', answer: '1200' }, '1,200'), true);
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'choice', answer: '>' }, '>'), true);
    assert.strictEqual(starMarket.checkAnswer({ inputType: 'choice', answer: '>' }, '<'), false);
});

test('generateShift builds 10 orders, honors topic filter, and prioritizes missed items', () => {
    const { starMarket } = createHarness();
    const shift = starMarket.generateShift(4, { topic: 'mixed', count: 10, seed: 42 });
    assert.strictEqual(shift.length, 10);
    assert.ok(shift.some((o) => o.topic === 'place_value'), 'Mixed shift must include place_value');
    assert.ok(shift.some((o) => o.topic === 'word_problem'), 'Mixed shift must include word_problem');

    const pvOnly = starMarket.generateShift(5, { topic: 'place_value', count: 10, seed: 99 });
    assert.ok(pvOnly.every((o) => o.topic === 'place_value' && o.grade === 5));

    const missedSample = starMarket.generateOrder(3, 'word_problem', 123);
    const reviewShift = starMarket.generateShift(3, {
        topic: 'mixed',
        count: 10,
        seed: 7,
        missedEntries: [{ key: missedSample.key, answer: String(missedSample.answer), meta: missedSample.meta }]
    });
    assert.strictEqual(reviewShift[0].key, missedSample.key);
});

test('ArcadeProfile integrates star_market badge, Smart Review routing, and structured Missed Items', () => {
    const { ArcadeProfile, starMarket } = createHarness();
    assert.ok(ArcadeProfile.SMART_REVIEW_GAMES.includes('star_market'), 'SMART_REVIEW_GAMES must include star_market');
    const order = starMarket.generateOrder(5, 'word_problem', 77);
    const res = ArcadeProfile.recordSession({
        gameId: 'star_market',
        grade: '5',
        score: 850,
        accuracy: 80,
        completed: true,
        attempts: 10,
        badgeId: 'market_captain',
        missedItems: [{ item: order.prompt.slice(0, 72), key: order.key, answer: String(order.answer), meta: order.meta }],
        masteryThresholds: { bronze: 60, silver: 75, gold: 90 }
    });
    assert.ok(res.profile.badges.includes('market_captain'), 'Expected market_captain badge');
    assert.strictEqual(ArcadeProfile.getMasteryRanks('star_market')['5'], 'silver');
    const missed = ArcadeProfile.getMissedItems('star_market');
    assert.strictEqual(missed.length, 1);
    assert.strictEqual(missed[0].key, order.key);
    assert.strictEqual(JSON.stringify(missed[0].meta), JSON.stringify(order.meta));
    ArcadeProfile.clearMissedItem('star_market', order.key);
    assert.strictEqual(ArcadeProfile.getMissedItems('star_market').length, 0);
});

test('Grade 4 covers 4.NBT.A.3 rounding and Grade 5 covers 5.NBT.A.3 comparison and decimal mul/div', () => {
    const { starMarket } = createHarness();
    const g4Standards = new Set();
    const g5Standards = new Set();
    const g5Ops = new Set();
    for (let seed = 1; seed <= 60; seed++) {
        const o4 = starMarket.generateOrder(4, 'place_value', seed * 19);
        g4Standards.add(o4.standard);
        const o5 = starMarket.generateOrder(5, 'place_value', seed * 23);
        g5Standards.add(o5.standard);
        if (o5.meta.templateId === 'pv_g5_decimal_ops') {
            const m = o5.prompt.match(/([+\-×÷])/);
            if (m) g5Ops.add(m[1]);
        }
    }
    assert.ok(g4Standards.has('4.NBT.A.3'), 'Expected Grade 4 4.NBT.A.3 rounding');
    assert.ok(g5Standards.has('5.NBT.A.3'), 'Expected Grade 5 5.NBT.A.3 comparison');
    assert.ok(g5Ops.has('×') && g5Ops.has('÷'), `Expected Grade 5 decimal × and ÷, saw ${Array.from(g5Ops).join(',')}`);
});

test('game.js uses canonical ArcadeShell, ArcadeProfile, and BaseSoundManager APIs', () => {
    const gameJs = fs.readFileSync(path.join(__dirname, '..', 'games', 'star-market', 'game.js'), 'utf8');
    assert.ok(gameJs.includes('shell.getState()'), 'Expected shell.getState()');
    assert.ok(gameJs.includes('shell.clearAllTimers()'), 'Expected shell.clearAllTimers()');
    assert.ok(gameJs.includes('menuScreen: els.menuScreen'), 'Expected elements.menuScreen');
    assert.ok(gameJs.includes('ArcadeProfile.loadProfile'), 'Expected ArcadeProfile.loadProfile');
    assert.ok(gameJs.includes('sound.bgmController'), 'Expected sound.bgmController');
    assert.ok(!/\bshell\.state\b/.test(gameJs), 'Do not read undefined shell.state');
    assert.ok(!/\bshell\.clearTimers\b/.test(gameJs), 'Do not call nonexistent shell.clearTimers');
    assert.ok(!/\bArcadeProfile\.getProfile\b/.test(gameJs), 'Do not call nonexistent ArcadeProfile.getProfile');
});

let failed = 0;
for (const t of tests) {
    try {
        t.fn();
        console.log(`PASS: ${t.name}`);
    } catch (err) {
        failed++;
        console.error(`FAIL: ${t.name}\n  ${err && err.stack ? err.stack : err}`);
    }
}

if (failed > 0) {
    process.exit(1);
}
console.log(`test-star-market OK: ${tests.length} tests passed.`);
