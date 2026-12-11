'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const profilePath = path.join(__dirname, '..', 'shared', 'profile.js');
const logicBankPath = path.join(__dirname, '..', 'db', 'logic-patterns-bank.js');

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
    vm.runInContext(fs.readFileSync(logicBankPath, 'utf8'), sandbox, { filename: 'db/logic-patterns-bank.js' });
    return {
        ArcadeProfile: sandbox.ArcadeProfile,
        logic: sandbox.ArcadeDB && sandbox.ArcadeDB.logic
    };
}

const tests = [];
function test(name, fn) {
    tests.push({ name, fn });
}

test('ArcadeDB.logic curated templates have Grade 3/4/5 isolation, unique prompts, and 4 valid choices', () => {
    const { logic } = createHarness();
    assert.ok(logic && Array.isArray(logic.templates), 'Expected ArcadeDB.logic.templates array');
    const byGrade = { 3: 0, 4: 0, 5: 0 };
    const seenPrompts = new Set();
    const seenKeys = new Set();

    logic.templates.forEach((t, idx) => {
        assert.ok([3, 4, 5].includes(t.grade), `Template[${idx}] invalid grade ${t.grade}`);
        assert.ok(['conveyor', 'machine', 'matrix'].includes(t.station), `Template[${idx}] invalid station ${t.station}`);
        assert.ok(t.key && !seenKeys.has(t.key), `Template[${idx}] missing or duplicate key ${t.key}`);
        assert.ok(t.prompt && !seenPrompts.has(t.prompt), `Template[${idx}] missing or duplicate prompt`);
        assert.ok(t.rule && typeof t.rule === 'string', `Template[${idx}] missing rule`);
        assert.ok(Array.isArray(t.choices) && t.choices.length === 4, `Template[${idx}] must have 4 choices`);
        assert.strictEqual(new Set(t.choices).size, 4, `Template[${idx}] choices must be distinct`);
        assert.ok(t.choices.includes(t.answer), `Template[${idx}] answer must be in choices`);
        seenPrompts.add(t.prompt);
        seenKeys.add(t.key);
        byGrade[t.grade]++;
    });

    assert.ok(byGrade[3] >= 6, `Expected >= 6 Grade 3 curated templates, got ${byGrade[3]}`);
    assert.ok(byGrade[4] >= 6, `Expected >= 6 Grade 4 curated templates, got ${byGrade[4]}`);
    assert.ok(byGrade[5] >= 6, `Expected >= 6 Grade 5 curated templates, got ${byGrade[5]}`);
});

test('Procedural generator produces mathematically valid, unambiguous 4-choice stations across Grades 3, 4, 5 and all 3 station types', () => {
    const { logic } = createHarness();
    assert.strictEqual(typeof logic.generateStation, 'function');

    const grades = [3, 4, 5];
    const stations = ['conveyor', 'machine', 'matrix'];

    for (const grade of grades) {
        for (const station of stations) {
            for (let seed = 1; seed <= 12; seed++) {
                const item = logic.generateStation(grade, station, seed * 97 + grade * 13);
                assert.strictEqual(item.grade, grade);
                assert.strictEqual(item.station, station);
                assert.ok(item.key && typeof item.key === 'string', 'Missing key');
                assert.ok(item.prompt && typeof item.prompt === 'string', 'Missing prompt');
                assert.ok(item.rule && typeof item.rule === 'string', 'Missing rule');
                assert.ok(item.hint && typeof item.hint === 'string', 'Missing hint');
                assert.ok(Array.isArray(item.choices) && item.choices.length === 4, 'Must have 4 choices');
                assert.strictEqual(new Set(item.choices).size, 4, `Choices must be unique for G${grade} ${station}`);
                assert.ok(item.choices.includes(item.answer), `Answer "${item.answer}" not in choices for G${grade} ${station}`);

                if (station === 'conveyor') {
                    assert.ok(Array.isArray(item.sequence) && item.sequence.length >= 4);
                    assert.strictEqual(item.sequence[item.missingIndex], '?');
                    assert.ok(Array.isArray(item.deltas) && item.deltas.length >= 2);
                } else if (station === 'machine') {
                    assert.ok(Array.isArray(item.pairs) && item.pairs.length >= 2);
                    assert.ok(item.mode === 'predict_out' || item.mode === 'find_rule');
                } else if (station === 'matrix') {
                    assert.ok(Array.isArray(item.grid) && (item.grid.length === 4 || item.grid.length === 9));
                    assert.strictEqual(item.grid[item.missingIndex], null);
                    assert.ok(Array.isArray(item.tileChoices) && item.tileChoices.length === 4);
                }
            }
        }
    }
});

test('generateRun creates 10-station run covering all 3 stations and avoids back-to-back repeats', () => {
    const { logic } = createHarness();
    const run1 = logic.generateRun(4, { count: 10, seed: 101 });
    assert.strictEqual(run1.length, 10);
    assert.ok(run1.every(s => s.grade === 4), 'Strict Grade 4 isolation failed');

    const stationTypes = new Set(run1.map(s => s.station));
    assert.ok(stationTypes.has('conveyor') && stationTypes.has('machine') && stationTypes.has('matrix'));
    assert.strictEqual(new Set(run1.map(s => s.key)).size, 10, 'Run must not repeat keys within a single 10-station run');

    const run2 = logic.generateRun(4, { count: 10, seed: 202, recentKeys: run1.map(s => s.key) });
    assert.strictEqual(run2.length, 10);
    const overlap = run2.filter(s => run1.some(r => r.key === s.key));
    assert.strictEqual(overlap.length, 0, 'Consecutive run should avoid repeating recentKeys');
});

test('?practice=missed reconstructs exact { key, prompt, rule, answer } stations and clears mastered items via ArcadeProfile', () => {
    const { ArcadeProfile, logic } = createHarness();
    ArcadeProfile.switchUser('PatternKid');

    const procStation = logic.generateStation(5, 'machine', 4242);
    const serialized = logic.serializeMissedItem(procStation);
    assert.strictEqual(serialized.key, procStation.key);
    assert.strictEqual(serialized.prompt, procStation.prompt);
    assert.strictEqual(serialized.rule, procStation.rule);
    assert.strictEqual(serialized.answer, procStation.answer);

    ArcadeProfile.recordSession({
        gameId: 'logic_patterns',
        grade: '5',
        accuracy: 70,
        score: 700,
        completed: true,
        attempts: 10,
        missedItems: [serialized]
    });

    const logged = ArcadeProfile.getMissedItems('logic_patterns');
    assert.strictEqual(logged.length, 1);
    assert.strictEqual(logged[0].key, procStation.key);
    assert.strictEqual(logged[0].answer, procStation.answer);

    // Reconstruct replay run with missedEntries
    const replayRun = logic.generateRun(5, { count: 10, seed: 777, missedEntries: logged });
    assert.strictEqual(replayRun.length, 10);
    const first = replayRun[0];
    assert.strictEqual(first.isMissedReplay, true);
    assert.strictEqual(first.key, procStation.key);
    assert.strictEqual(first.prompt, procStation.prompt);
    assert.strictEqual(first.rule, procStation.rule);
    assert.strictEqual(first.answer, procStation.answer);
    assert.strictEqual(first.choices.length, 4);
    assert.ok(first.choices.includes(first.answer));

    // Clearing mastered item removes it from ArcadeProfile missedLog
    const cleared = ArcadeProfile.clearMissedItem('logic_patterns', first.key);
    assert.strictEqual(cleared, true);
    assert.strictEqual(ArcadeProfile.getMissedItems('logic_patterns').length, 0);

    // Fallback reconstruction without meta never leaks the answer into sequence
    const fallback = logic.buildMissedStation({
        key: 'legacy_seq',
        prompt: 'Fill the missing crate: 5, 9, 13, ?, 21',
        rule: '+4 each step',
        answer: '17'
    }, 3);
    assert.ok(!fallback.sequence.includes('17'), 'Fallback sequence must not leak answer');
    assert.strictEqual(fallback.sequence[fallback.missingIndex], '?');
});

(async () => {
    let passed = 0;
    for (const t of tests) {
        await t.fn();
        passed++;
        console.log(`PASS: ${t.name}`);
    }
    console.log(`\ntest-logic-patterns OK: ${passed} tests passed.`);
})().catch((err) => {
    console.error(err);
    process.exit(1);
});
