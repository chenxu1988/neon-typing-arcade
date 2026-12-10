'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const profileScriptPath = path.join(__dirname, '..', 'shared', 'profile.js');
const profileSource = fs.readFileSync(profileScriptPath, 'utf8');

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
        location: { search: '' },
        URLSearchParams,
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
        console
    };
    sandbox.window = sandbox;
    sandbox.globalThis = sandbox;
    vm.createContext(sandbox);
    vm.runInContext(profileSource, sandbox, { filename: 'shared/profile.js' });
    return {
        ArcadeProfile: sandbox.ArcadeProfile,
        localStorage
    };
}

function localDate(y, m, d) {
    return new Date(y, m - 1, d, 12, 0, 0, 0);
}

function pickGameForQuest(quest) {
    if (quest.targetGame) return quest.targetGame;
    if (Array.isArray(quest.targetGames) && quest.targetGames.length > 0) return quest.targetGames[0];
    return 'science_explorer';
}

let passed = 0;
function test(name, fn) {
    fn();
    passed++;
    console.log(`PASS: ${name}`);
}

test('Deterministic 3-slot Daily Quests per user and local day', () => {
    const { ArcadeProfile } = createHarness();
    const day1 = localDate(2026, 12, 9);

    ArcadeProfile.switchUser('Alex');
    const first = ArcadeProfile.getDailyQuests(day1);
    const second = ArcadeProfile.getDailyQuests(day1);

    assert.strictEqual(first.date, '2026-12-09');
    assert.strictEqual(first.quests.length, 3);
    assert.strictEqual(first.bonusClaimed, false);
    assert.strictEqual(first.completedCount, 0);
    assert.deepStrictEqual(Array.from(first.quests, q => q.slot), [0, 1, 2]);
    assert.strictEqual(first.quests[0].subject, 'ela');
    assert.strictEqual(first.quests[1].subject, 'math');
    assert.ok(first.quests[2].subject === 'stem' || first.quests[2].subject === 'any');
    assert.deepStrictEqual(Array.from(first.quests, q => q.id), Array.from(second.quests, q => q.id));

    // Fresh harness with same user & date produces identical quests
    const harness2 = createHarness();
    harness2.ArcadeProfile.switchUser('Alex');
    const fromFresh = harness2.ArcadeProfile.getDailyQuests(day1);
    assert.deepStrictEqual(Array.from(fromFresh.quests, q => q.id), Array.from(first.quests, q => q.id));

    // Profile JSON export/import round-trip preserves dailyQuests & questsCompleted
    const exported = ArcadeProfile.exportProfileJSON('Alex');
    const harness3 = createHarness();
    const imported = harness3.ArcadeProfile.importProfileJSON(exported);
    assert.strictEqual(imported.ok, true);
    assert.strictEqual(imported.profile.dailyQuests.date, '2026-12-09');
    assert.strictEqual(imported.profile.dailyQuests.quests.length, 3);
});

test('Quest evaluation, +2 Star reward once per day, and +3 Star Daily Chest + daily_hero badge', () => {
    const { ArcadeProfile } = createHarness();
    const day1 = localDate(2026, 12, 9);
    ArcadeProfile.switchUser('Maya');

    const initial = ArcadeProfile.getDailyQuests(day1);
    assert.strictEqual(initial.quests.length, 3);

    let totalQuestStars = 0;
    let chestAwards = 0;

    // Complete each incomplete quest with a valid run
    for (let i = 0; i < 3; i++) {
        const current = ArcadeProfile.getDailyQuests(day1);
        const target = current.quests.find(q => !q.done);
        if (!target) break;

        const starsBefore = ArcadeProfile.loadProfile().stars;
        const gameId = pickGameForQuest(target);
        const acc = Math.max(95, target.minAcc || 0);
        const res = ArcadeProfile.recordSession({
            gameId,
            grade: '4',
            accuracy: acc,
            score: 1200,
            completed: true,
            attempts: 10,
            now: day1
        });

        assert.ok(res.completedQuests.includes(target.id), `Expected quest ${target.id} to complete`);
        assert.strictEqual(res.profile.stars, starsBefore + res.starsEarned + res.questStarsEarned);
        totalQuestStars += res.questStarsEarned;
        if (res.dailyChestAwarded) chestAwards++;
    }

    const afterAll = ArcadeProfile.getDailyQuests(day1);
    assert.strictEqual(afterAll.completedCount, 3);
    assert.strictEqual(afterAll.bonusClaimed, true);
    assert.strictEqual(chestAwards, 1);
    // 3 quests * 2 stars + 3 chest stars = 9 quest bonus stars total
    assert.strictEqual(totalQuestStars, 9);

    const prof = ArcadeProfile.loadProfile();
    assert.strictEqual(prof.questsCompleted, 3);
    assert.ok(prof.badges.includes('daily_hero'), 'Expected daily_hero badge to unlock');

    // Repeating another valid run on the same day awards 0 quest stars and does not re-claim chest
    const repeat = ArcadeProfile.recordSession({
        gameId: pickGameForQuest(initial.quests[0]),
        grade: '4',
        accuracy: 100,
        score: 1500,
        completed: true,
        attempts: 10,
        now: day1
    });
    assert.strictEqual(repeat.questStarsEarned, 0);
    assert.strictEqual(repeat.dailyChestAwarded, false);
    assert.deepStrictEqual(Array.from(repeat.completedQuests), []);
    assert.strictEqual(repeat.profile.questsCompleted, 3);
});

test('Local date rollover resets Daily Quests cleanly while preserving lifetime progress', () => {
    const { ArcadeProfile } = createHarness();
    const day1 = localDate(2026, 12, 9);
    const day2 = localDate(2026, 12, 10);
    ArcadeProfile.switchUser('Leo');

    const q1 = ArcadeProfile.getDailyQuests(day1).quests[0];
    ArcadeProfile.recordSession({
        gameId: pickGameForQuest(q1),
        grade: '3',
        accuracy: 96,
        completed: true,
        attempts: 8,
        now: day1
    });
    const afterDay1 = ArcadeProfile.loadProfile();
    assert.ok(afterDay1.questsCompleted >= 1);
    const starsAfterDay1 = afterDay1.stars;
    const lifetimeAfterDay1 = afterDay1.questsCompleted;

    const day2Quests = ArcadeProfile.getDailyQuests(day2);
    assert.strictEqual(day2Quests.date, '2026-12-10');
    assert.strictEqual(day2Quests.completedCount, 0);
    assert.strictEqual(day2Quests.bonusClaimed, false);
    assert.ok(day2Quests.quests.every(q => q.done === false));

    const profDay2 = ArcadeProfile.loadProfile();
    assert.strictEqual(profDay2.stars, starsAfterDay1);
    assert.strictEqual(profDay2.questsCompleted, lifetimeAfterDay1);
});

test('Anti-homework guardrails: defeat, zero-attempt, and low-accuracy runs never advance quests, deduct stars, or downgrade medals', () => {
    const { ArcadeProfile } = createHarness();
    const day1 = localDate(2026, 12, 9);
    ArcadeProfile.switchUser('Sam');

    // First earn a Gold mastery medal on plane Grade 3 and some stars
    ArcadeProfile.recordSession({
        gameId: 'plane',
        grade: '3',
        accuracy: 98,
        completed: true,
        attempts: 12,
        now: day1
    });
    const baseline = ArcadeProfile.loadProfile();
    const baselineStars = baseline.stars;
    const baselineQuestsDone = baseline.questsCompleted;
    assert.strictEqual(ArcadeProfile.getMasteryRanks('plane')['3'], 'gold');

    // Pick an incomplete quest for testing guardrails
    const incomplete = ArcadeProfile.getDailyQuests(day1).quests.find(q => !q.done);
    assert.ok(incomplete, 'Expected at least one incomplete quest');
    const targetGame = pickGameForQuest(incomplete);

    // 1. Defeat run (completed: false)
    const defeatRes = ArcadeProfile.recordSession({
        gameId: targetGame,
        grade: '3',
        accuracy: 100,
        completed: false,
        attempts: 10,
        now: day1
    });
    assert.strictEqual(defeatRes.starsEarned, 0);
    assert.strictEqual(defeatRes.questStarsEarned, 0);
    assert.deepStrictEqual(Array.from(defeatRes.completedQuests), []);
    assert.strictEqual(defeatRes.profile.stars, baselineStars);
    assert.strictEqual(defeatRes.profile.questsCompleted, baselineQuestsDone);

    // 2. Zero-attempt run (attempts: 0)
    const zeroRes = ArcadeProfile.recordSession({
        gameId: targetGame,
        grade: '3',
        accuracy: 100,
        completed: true,
        attempts: 0,
        now: day1
    });
    assert.strictEqual(zeroRes.starsEarned, 0);
    assert.strictEqual(zeroRes.questStarsEarned, 0);
    assert.deepStrictEqual(Array.from(zeroRes.completedQuests), []);
    assert.strictEqual(zeroRes.profile.stars, baselineStars);
    assert.strictEqual(zeroRes.profile.questsCompleted, baselineQuestsDone);

    // 3. Low-accuracy run on plane Grade 3 must not deduct stars or downgrade Gold medal
    const lowAccRes = ArcadeProfile.recordSession({
        gameId: 'plane',
        grade: '3',
        accuracy: 40,
        completed: true,
        attempts: 10,
        now: day1
    });
    assert.ok(lowAccRes.profile.stars >= baselineStars);
    assert.strictEqual(ArcadeProfile.getMasteryRanks('plane')['3'], 'gold');
});

test('Weekly streak grace freeze: 1-day gap once per ISO week preserves & increments streak, second miss resets', () => {
    const { ArcadeProfile } = createHarness();
    ArcadeProfile.switchUser('Nina');

    // Mon 2026-12-07 (ISO week 2026-W50)
    ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 7) });
    assert.strictEqual(ArcadeProfile.loadProfile().streak.count, 1);
    assert.strictEqual(ArcadeProfile.loadProfile().streak.graceWeek, null);

    // Tue 2026-12-08 (gap = 1 day -> streak 2, no grace used)
    ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 8) });
    assert.strictEqual(ArcadeProfile.loadProfile().streak.count, 2);
    assert.strictEqual(ArcadeProfile.loadProfile().streak.graceWeek, null);
    assert.strictEqual(ArcadeProfile.getStreakGraceStatus(localDate(2026, 12, 8)).available, true);

    // Skip Wed 2026-12-09; play Thu 2026-12-10 (gap = 2 days in same ISO week -> grace freeze applies, streak 3 + streak_3 badge!)
    const thuRes = ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 10) });
    assert.strictEqual(thuRes.profile.streak.count, 3);
    assert.strictEqual(thuRes.profile.streak.graceWeek, ArcadeProfile.getISOWeekKey(localDate(2026, 12, 10)));
    assert.ok(thuRes.newlyUnlocked.includes('streak_3'));
    assert.strictEqual(ArcadeProfile.getStreakGraceStatus(localDate(2026, 12, 10)).usedThisWeek, true);

    // Skip Fri 2026-12-11; play Sat 2026-12-12 (2nd missed day in same ISO week 2026-W50 -> streak resets to 1)
    const satRes = ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 12) });
    assert.strictEqual(satRes.profile.streak.count, 1);

    // Sun 2026-12-13 (gap = 1 -> streak 2)
    ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 13) });
    assert.strictEqual(ArcadeProfile.loadProfile().streak.count, 2);

    // Skip Mon 2026-12-14; play Tue 2026-12-15 (new ISO week 2026-W51, gap = 2 -> fresh grace freeze preserves & increments to 3!)
    const tueNextWeek = localDate(2026, 12, 15);
    const nextWeekRes = ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: tueNextWeek });
    assert.strictEqual(nextWeekRes.profile.streak.count, 3);
    assert.strictEqual(nextWeekRes.profile.streak.graceWeek, ArcadeProfile.getISOWeekKey(tueNextWeek));

    // Skip 2 full days (3-day gap: Fri 2026-12-18 -> streak resets to 1)
    const gap3Res = ArcadeProfile.recordSession({ gameId: 'plane', accuracy: 90, completed: true, attempts: 5, now: localDate(2026, 12, 18) });
    assert.strictEqual(gap3Res.profile.streak.count, 1);
});

console.log(`\ntest-profile OK: ${passed} tests passed.`);
