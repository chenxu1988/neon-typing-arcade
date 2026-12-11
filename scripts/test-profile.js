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

test('getSmartReviewTarget filters to 4 supported games, ignores unsupported games, and tie-breaks deterministically', () => {
    const { ArcadeProfile } = createHarness();
    ArcadeProfile.switchUser('Kai');

    // Empty missedLog -> null
    assert.strictEqual(ArcadeProfile.getSmartReviewTarget(), null);

    // Unsupported games only -> still null
    ArcadeProfile.recordSession({
        gameId: 'astro_math',
        accuracy: 70,
        completed: true,
        attempts: 5,
        missedItems: ['7 × 8 — 56', '6 × 9 — 54', '8 × 8 — 64', '9 × 7 — 63']
    });
    ArcadeProfile.recordSession({
        gameId: 'dino',
        accuracy: 80,
        completed: true,
        attempts: 5,
        missedItems: ['The swift dinosaur ran fast.']
    });
    ArcadeProfile.recordSession({
        gameId: 'fraction_dash',
        accuracy: 75,
        completed: true,
        attempts: 5,
        missedItems: ['3/4', '2/5']
    });
    ArcadeProfile.recordSession({
        gameId: 'life_math',
        accuracy: 75,
        completed: true,
        attempts: 5,
        missedItems: ['3:45', '$1.25']
    });
    assert.strictEqual(ArcadeProfile.getSmartReviewTarget(), null);

    // Add missed items in supported games: plane (1) and word_quest (3)
    ArcadeProfile.recordSession({
        gameId: 'plane',
        accuracy: 80,
        completed: true,
        attempts: 5,
        missedItems: ['rhythm']
    });
    ArcadeProfile.recordSession({
        gameId: 'word_quest',
        accuracy: 75,
        completed: true,
        attempts: 6,
        missedItems: ['abundant — plentiful', 'fragile — delicate', 'vivid — bright']
    });

    const top = ArcadeProfile.getSmartReviewTarget();
    assert.deepStrictEqual({ ...top }, { gameId: 'word_quest', count: 3, total: 4 });

    // Tie-break: castle_siege (2) logged before science_explorer (2), both < word_quest (3);
    // clear 1 from word_quest so word_quest (2), castle_siege (2), science_explorer (2) all tie.
    // Canonical order: plane, word_quest, science_explorer, castle_siege -> word_quest wins.
    ArcadeProfile.recordSession({
        gameId: 'castle_siege',
        accuracy: 70,
        completed: true,
        attempts: 5,
        missedItems: ['Capital of California — Sacramento', 'First President — George Washington']
    });
    ArcadeProfile.recordSession({
        gameId: 'science_explorer',
        accuracy: 70,
        completed: true,
        attempts: 5,
        missedItems: ['Photosynthesis', 'Evaporation']
    });
    ArcadeProfile.clearMissedItem('word_quest', 'abundant');
    assert.deepStrictEqual({ ...ArcadeProfile.getSmartReviewTarget() }, { gameId: 'word_quest', count: 2, total: 7 });

    // Clear word_quest completely -> tie between science_explorer (2) and castle_siege (2) -> science_explorer wins
    ArcadeProfile.clearMissedItem('word_quest', 'fragile');
    ArcadeProfile.clearMissedItem('word_quest', 'vivid');
    assert.deepStrictEqual({ ...ArcadeProfile.getSmartReviewTarget() }, { gameId: 'science_explorer', count: 2, total: 5 });

    // Clear remaining supported missed items -> returns null even though unsupported items remain
    ArcadeProfile.clearMissedItem('plane', 'rhythm');
    ArcadeProfile.clearMissedItem('science_explorer', 'Photosynthesis');
    ArcadeProfile.clearMissedItem('science_explorer', 'Evaporation');
    ArcadeProfile.clearMissedItem('castle_siege', 'Capital of California');
    ArcadeProfile.clearMissedItem('castle_siege', 'First President');
    assert.strictEqual(ArcadeProfile.getSmartReviewTarget(), null);
});

test('Daily Quest Slot 2 includes Smart Review quest option only when supported missed items >= 3', () => {
    // 1. With 2 supported missed items + 5 unsupported missed items -> NEVER rolls Smart Review across 40 days
    const hLow = createHarness();
    hLow.ArcadeProfile.switchUser('Zoe');
    hLow.ArcadeProfile.recordSession({
        gameId: 'astro_math',
        accuracy: 60,
        completed: true,
        attempts: 5,
        missedItems: ['2 × 3', '4 × 5', '6 × 7', '8 × 9', '7 × 7'],
        now: localDate(2026, 11, 1)
    });
    hLow.ArcadeProfile.recordSession({
        gameId: 'plane',
        accuracy: 80,
        completed: true,
        attempts: 5,
        missedItems: ['rhythm', 'colonel'],
        now: localDate(2026, 11, 1)
    });
    assert.strictEqual(hLow.ArcadeProfile.getSmartReviewTarget().total, 2);

    let smartRollsLow = 0;
    for (let day = 2; day <= 41; day++) {
        const dq = hLow.ArcadeProfile.getDailyQuests(localDate(2026, 11, day));
        if (dq.quests[2].practice === 'missed' || dq.quests[2].id === 'smart_review') {
            smartRollsLow++;
        }
    }
    assert.strictEqual(smartRollsLow, 0, 'Slot 2 must not roll Smart Review when supported missed items < 3');

    // 2. With 3 supported missed items (plane: 2, word_quest: 1) -> DOES roll Smart Review across 40 days
    const hHigh = createHarness();
    hHigh.ArcadeProfile.switchUser('Zoe');
    hHigh.ArcadeProfile.recordSession({
        gameId: 'plane',
        accuracy: 80,
        completed: true,
        attempts: 5,
        missedItems: ['rhythm', 'colonel'],
        now: localDate(2026, 11, 1)
    });
    hHigh.ArcadeProfile.recordSession({
        gameId: 'word_quest',
        accuracy: 80,
        completed: true,
        attempts: 5,
        missedItems: ['vivid — bright'],
        now: localDate(2026, 11, 1)
    });
    assert.strictEqual(hHigh.ArcadeProfile.getSmartReviewTarget().total, 3);

    let rolledSmartDay = null;
    let rolledQuest = null;
    for (let day = 2; day <= 41; day++) {
        const d = localDate(2026, 11, day);
        const dq = hHigh.ArcadeProfile.getDailyQuests(d);
        if (dq.quests[2].id === 'smart_review') {
            rolledSmartDay = d;
            rolledQuest = dq.quests[2];
            break;
        }
    }
    assert.ok(rolledQuest, 'Expected Slot 2 to roll smart_review quest when supported missed items >= 3');
    assert.strictEqual(rolledQuest.practice, 'missed');
    assert.strictEqual(rolledQuest.targetGame, 'plane');

    // Export/import round-trip preserves practice flag on Smart Review quest
    const exported = hHigh.ArcadeProfile.exportProfileJSON('Zoe');
    const hImport = createHarness();
    const imp = hImport.ArcadeProfile.importProfileJSON(exported);
    assert.strictEqual(imp.ok, true);
    assert.strictEqual(imp.profile.dailyQuests.quests[2].practice, 'missed');

    // Completing a valid run in the targetGame completes the Smart Review quest and awards +2 Stars
    const res = hHigh.ArcadeProfile.recordSession({
        gameId: 'plane',
        grade: '4',
        accuracy: 85,
        completed: true,
        attempts: 6,
        now: rolledSmartDay
    });
    assert.ok(res.completedQuests.includes('smart_review'));
    assert.ok(res.questStarsEarned >= 2);
});

test('computeExplorerRank computes XP formula and maps all 5 rank tier boundaries', () => {
    const { ArcadeProfile } = createHarness();
    assert.strictEqual(typeof ArcadeProfile.computeExplorerRank, 'function');

    // Empty / default profile -> 0 XP -> Rookie Cadet
    const emptyRank = ArcadeProfile.computeExplorerRank({});
    assert.strictEqual(emptyRank.xp, 0);
    assert.strictEqual(emptyRank.name, 'Rookie Cadet');
    assert.strictEqual(emptyRank.icon, '🚀');
    assert.strictEqual(emptyRank.minXp, 0);
    assert.strictEqual(emptyRank.nextXp, 80);
    assert.strictEqual(emptyRank.progressPct, 0);
    assert.strictEqual(emptyRank.isMaxRank, false);

    // Exact XP formula verification:
    // Mastery: 2 bronze (20) + 1 silver (20) + 2 gold (60) = 100
    // Badges: 3 * 15 = 45
    // Quests: 4 * 10 = 40
    // Sessions: 7 * 2 = 14
    // Total = 199 -> Star Explorer (upper boundary)
    const formulaProfile = {
        mastery: {
            plane: { '3': 'bronze', '4': 'silver', '5': 'gold' },
            dino: { '3': 'bronze', '4': 'gold' }
        },
        badges: ['first_flight', 'dino_explorer', 'sharp_shooter'],
        questsCompleted: 4,
        sessions: { count: 7 }
    };
    const formulaRank = ArcadeProfile.computeExplorerRank(formulaProfile);
    assert.strictEqual(formulaRank.xp, 199);
    assert.strictEqual(formulaRank.name, 'Star Explorer');
    assert.strictEqual(formulaRank.icon, '🌟');
    assert.strictEqual(formulaRank.nextXp, 200);
    assert.strictEqual(formulaRank.isMaxRank, false);

    // Helper to build a profile with exact XP using badges (15), quests (10), and sessions (2) + gold (30)
    // For any even XP >= 0: sessions = XP / 2; for odd XP >= 15: 1 badge (15) + (XP - 15) / 2 sessions
    function profileWithXp(targetXp) {
        if (targetXp % 2 === 0) {
            return { mastery: {}, badges: [], questsCompleted: 0, sessions: { count: targetXp / 2 } };
        }
        return { mastery: {}, badges: ['first_flight'], questsCompleted: 0, sessions: { count: (targetXp - 15) / 2 } };
    }

    const boundaries = [
        { xp: 0, name: 'Rookie Cadet', icon: '🚀', minXp: 0, nextXp: 80, isMaxRank: false },
        { xp: 79, name: 'Rookie Cadet', icon: '🚀', minXp: 0, nextXp: 80, isMaxRank: false },
        { xp: 80, name: 'Star Explorer', icon: '🌟', minXp: 80, nextXp: 200, isMaxRank: false },
        { xp: 199, name: 'Star Explorer', icon: '🌟', minXp: 80, nextXp: 200, isMaxRank: false },
        { xp: 200, name: 'Galactic Scholar', icon: '🔭', minXp: 200, nextXp: 400, isMaxRank: false },
        { xp: 399, name: 'Galactic Scholar', icon: '🔭', minXp: 200, nextXp: 400, isMaxRank: false },
        { xp: 400, name: 'Master Architect', icon: '🏛️', minXp: 400, nextXp: 700, isMaxRank: false },
        { xp: 699, name: 'Master Architect', icon: '🏛️', minXp: 400, nextXp: 700, isMaxRank: false },
        { xp: 700, name: 'Arcade Legend', icon: '👑', minXp: 700, nextXp: null, isMaxRank: true },
        { xp: 950, name: 'Arcade Legend', icon: '👑', minXp: 700, nextXp: null, isMaxRank: true }
    ];

    boundaries.forEach(b => {
        const r = ArcadeProfile.computeExplorerRank(profileWithXp(b.xp));
        assert.strictEqual(r.xp, b.xp, `XP mismatch for ${b.xp}`);
        assert.strictEqual(r.name, b.name, `Tier mismatch at XP ${b.xp}`);
        assert.strictEqual(r.icon, b.icon, `Icon mismatch at XP ${b.xp}`);
        assert.strictEqual(r.minXp, b.minXp, `minXp mismatch at XP ${b.xp}`);
        assert.strictEqual(r.nextXp, b.nextXp, `nextXp mismatch at XP ${b.xp}`);
        assert.strictEqual(r.isMaxRank, b.isMaxRank, `isMaxRank mismatch at XP ${b.xp}`);
        if (b.isMaxRank) {
            assert.strictEqual(r.progressPct, 100);
        } else {
            assert.ok(r.progressPct >= 0 && r.progressPct <= 100);
        }
    });

    // Calling computeExplorerRank() without argument reads active profile
    ArcadeProfile.switchUser('RankUser');
    ArcadeProfile.recordSession({ gameId: 'plane', grade: '3', accuracy: 96, completed: true, attempts: 10 });
    const activeRank = ArcadeProfile.computeExplorerRank();
    assert.ok(activeRank.xp >= 32, 'Expected active profile XP from gold medal (30) + session (2) + badges');
});

test('Milestone badges: BADGE_CATALOG and recordSession unlock all_rounder, streak_7, mastery_8', () => {
    const { ArcadeProfile } = createHarness();
    const catalogIds = ArcadeProfile.BADGE_CATALOG.map(b => b.id);
    assert.ok(catalogIds.includes('all_rounder'), 'BADGE_CATALOG must include all_rounder');
    assert.ok(catalogIds.includes('streak_7'), 'BADGE_CATALOG must include streak_7');
    assert.ok(catalogIds.includes('mastery_8'), 'BADGE_CATALOG must include mastery_8');
    assert.ok(catalogIds.includes('daily_hero'), 'BADGE_CATALOG must include daily_hero');

    // 1. all_rounder: requires valid runs in all 8 games (defeat / 0-attempt runs do not count)
    ArcadeProfile.switchUser('AllRounder');
    const all8Games = ['plane', 'dino', 'astro_math', 'word_quest', 'fraction_dash', 'science_explorer', 'life_math', 'castle_siege'];
    for (let i = 0; i < 7; i++) {
        const res = ArcadeProfile.recordSession({
            gameId: all8Games[i],
            accuracy: 60,
            completed: true,
            attempts: 5,
            now: localDate(2026, 12, 1)
        });
        assert.ok(!res.profile.badges.includes('all_rounder'), `all_rounder should not unlock after ${i + 1} games`);
    }
    // 8th game with defeat (completed: false) -> must NOT unlock
    const defeat8 = ArcadeProfile.recordSession({
        gameId: all8Games[7],
        accuracy: 100,
        completed: false,
        attempts: 5,
        now: localDate(2026, 12, 1)
    });
    assert.ok(!defeat8.profile.badges.includes('all_rounder'), 'Defeat run on 8th game must not unlock all_rounder');
    // 8th game with 0 attempts -> must NOT unlock
    const zero8 = ArcadeProfile.recordSession({
        gameId: all8Games[7],
        accuracy: 100,
        completed: true,
        attempts: 0,
        now: localDate(2026, 12, 1)
    });
    assert.ok(!zero8.profile.badges.includes('all_rounder'), 'Zero-attempt run on 8th game must not unlock all_rounder');
    // 8th game valid run -> unlocks all_rounder
    const valid8 = ArcadeProfile.recordSession({
        gameId: all8Games[7],
        accuracy: 65,
        completed: true,
        attempts: 5,
        now: localDate(2026, 12, 1)
    });
    assert.ok(valid8.newlyUnlocked.includes('all_rounder'), 'Expected all_rounder in newlyUnlocked');
    assert.ok(valid8.profile.badges.includes('all_rounder'));

    // 2. streak_7: unlocks on 7-day play streak
    ArcadeProfile.switchUser('StreakHero');
    for (let d = 1; d <= 6; d++) {
        const res = ArcadeProfile.recordSession({
            gameId: 'plane',
            accuracy: 80,
            completed: true,
            attempts: 5,
            now: localDate(2026, 12, d)
        });
        assert.ok(!res.profile.badges.includes('streak_7'), `streak_7 should not unlock on day ${d}`);
    }
    const day7Res = ArcadeProfile.recordSession({
        gameId: 'plane',
        accuracy: 80,
        completed: true,
        attempts: 5,
        now: localDate(2026, 12, 7)
    });
    assert.strictEqual(day7Res.profile.streak.count, 7);
    assert.ok(day7Res.newlyUnlocked.includes('streak_7'), 'Expected streak_7 in newlyUnlocked on day 7');
    assert.ok(day7Res.profile.badges.includes('streak_7'));

    // 3. mastery_8: unlocks on 8+ earned grade mastery medals (upgrading same slot does not double-count)
    ArcadeProfile.switchUser('MasteryHero');
    const slots = [
        ['plane', '3'], ['plane', '4'], ['plane', '5'],
        ['dino', '3'], ['dino', '4'], ['dino', '5'],
        ['astro_math', '3']
    ];
    slots.forEach(([g, gr]) => {
        const res = ArcadeProfile.recordSession({
            gameId: g,
            grade: gr,
            accuracy: 75,
            completed: true,
            attempts: 6,
            now: localDate(2026, 12, 2)
        });
        assert.ok(!res.profile.badges.includes('mastery_8'));
    });
    // Upgrading plane grade 3 from bronze -> gold still leaves 7 distinct medals
    const upgradeRes = ArcadeProfile.recordSession({
        gameId: 'plane',
        grade: '3',
        accuracy: 98,
        completed: true,
        attempts: 6,
        now: localDate(2026, 12, 2)
    });
    assert.ok(!upgradeRes.profile.badges.includes('mastery_8'), 'Upgrading existing medal slot must not trigger mastery_8');
    // 8th distinct medal slot -> unlocks mastery_8
    const eighthMedal = ArcadeProfile.recordSession({
        gameId: 'astro_math',
        grade: '4',
        accuracy: 85,
        completed: true,
        attempts: 6,
        now: localDate(2026, 12, 2)
    });
    assert.ok(eighthMedal.newlyUnlocked.includes('mastery_8'), 'Expected mastery_8 in newlyUnlocked on 8th medal');
    assert.ok(eighthMedal.profile.badges.includes('mastery_8'));

    // 4. Export/import round-trip preserves validPlays, milestone badges, and Explorer Rank XP
    const exported = ArcadeProfile.exportProfileJSON('AllRounder');
    const hImport = createHarness();
    const imp = hImport.ArcadeProfile.importProfileJSON(exported);
    assert.strictEqual(imp.ok, true);
    assert.ok(imp.profile.badges.includes('all_rounder'));
    assert.strictEqual(imp.profile.games.castle_siege.validPlays, 1);
    assert.strictEqual(
        hImport.ArcadeProfile.computeExplorerRank(imp.profile).xp,
        ArcadeProfile.computeExplorerRank(valid8.profile).xp
    );
});

test('Hub Profile Avatars: 6 avatars in SHOP_ITEMS, purchasable & equippable in equipped.avatar', () => {
    const { ArcadeProfile } = createHarness();
    ArcadeProfile.switchUser('AvatarKid');

    const avatars = ArcadeProfile.SHOP_ITEMS.filter(item => item.category === 'avatar');
    assert.strictEqual(avatars.length, 6, 'Expected exactly 6 Hub Profile Avatars in SHOP_ITEMS');
    const ids = new Set();
    avatars.forEach(a => {
        assert.ok(a.id && !ids.has(a.id), `Duplicate or missing avatar id: ${a.id}`);
        ids.add(a.id);
        assert.ok(a.icon && a.name, `Avatar ${a.id} missing icon or name`);
        assert.ok(a.cost >= 4 && a.cost <= 10, `Avatar ${a.id} cost ${a.cost} outside 4..10`);
    });

    const initial = ArcadeProfile.loadProfile();
    assert.strictEqual(initial.equipped.avatar, null);

    const first = avatars[0];
    // Cannot buy with 0 stars
    const failBuy = ArcadeProfile.purchaseItem(first.id);
    assert.strictEqual(failBuy.ok, false);
    assert.strictEqual(ArcadeProfile.loadProfile().equipped.avatar, null);

    // Purchase with enough stars deducts cost once and equips avatar
    ArcadeProfile.awardStars(20);
    const buyRes = ArcadeProfile.purchaseItem(first.id);
    assert.strictEqual(buyRes.ok, true);
    assert.strictEqual(buyRes.profile.stars, 20 - first.cost);
    assert.ok(buyRes.profile.unlocks.includes(first.id));
    assert.strictEqual(buyRes.profile.equipped.avatar, first.id);

    // Re-purchasing owned avatar does not deduct stars again
    const rebuyRes = ArcadeProfile.purchaseItem(first.id);
    assert.strictEqual(rebuyRes.ok, true);
    assert.strictEqual(rebuyRes.profile.stars, 20 - first.cost);

    // equipItem toggles unequip and re-equip; getEquippedAvatar tracks active item
    assert.strictEqual(ArcadeProfile.getEquippedAvatar().id, first.id);
    const unequipped = ArcadeProfile.equipItem('avatar', first.id);
    assert.strictEqual(unequipped.equipped.avatar, null);
    assert.strictEqual(ArcadeProfile.getEquippedAvatar(unequipped), null);
    const reequipped = ArcadeProfile.equipItem('avatar', first.id);
    assert.strictEqual(reequipped.equipped.avatar, first.id);
    assert.strictEqual(ArcadeProfile.getEquippedAvatar(reequipped).icon, first.icon);
});

test('Collectible Sticker Album: 16 stickers in STICKER_CATALOG and purchaseSticker() idempotency & star deduction', () => {
    const { ArcadeProfile } = createHarness();
    ArcadeProfile.switchUser('StickerKid');

    const catalog = ArcadeProfile.STICKER_CATALOG;
    assert.ok(Array.isArray(catalog), 'Expected STICKER_CATALOG array on ArcadeProfile');
    assert.strictEqual(catalog.length, 16, 'Expected 16 LAUSD Grade 3-5 stickers in STICKER_CATALOG');

    const ids = new Set();
    catalog.forEach(s => {
        assert.ok(s.id && !ids.has(s.id), `Duplicate or missing sticker id: ${s.id}`);
        ids.add(s.id);
        assert.ok(s.icon && s.name, `Sticker ${s.id} missing icon or name`);
        assert.ok(s.cost >= 3 && s.cost <= 5, `Sticker ${s.id} cost ${s.cost} outside 3..5`);
    });

    assert.deepStrictEqual(Array.from(ArcadeProfile.loadProfile().stickers), []);

    // Invalid sticker id rejected
    const missingRes = ArcadeProfile.purchaseSticker('sticker_does_not_exist');
    assert.strictEqual(missingRes.ok, false);

    // Insufficient stars rejected with no state mutation
    const first = catalog[0];
    const poorRes = ArcadeProfile.purchaseSticker(first.id);
    assert.strictEqual(poorRes.ok, false);
    assert.strictEqual(ArcadeProfile.loadProfile().stars, 0);
    assert.deepStrictEqual(Array.from(ArcadeProfile.loadProfile().stickers), []);

    // Valid purchase deducts stars once and persists sticker ID
    ArcadeProfile.awardStars(12);
    const buy1 = ArcadeProfile.purchaseSticker(first.id);
    assert.strictEqual(buy1.ok, true);
    assert.strictEqual(buy1.profile.stars, 12 - first.cost);
    assert.deepStrictEqual(Array.from(buy1.profile.stickers), [first.id]);

    // Duplicate purchase prevented (idempotent, no second star deduction, no duplicate ID)
    const dup = ArcadeProfile.purchaseSticker(first.id);
    assert.strictEqual(dup.ok, false);
    const afterDup = ArcadeProfile.loadProfile();
    assert.strictEqual(afterDup.stars, 12 - first.cost);
    assert.deepStrictEqual(Array.from(afterDup.stickers), [first.id]);

    // Buying a second distinct sticker works and appends cleanly
    const second = catalog[1];
    const buy2 = ArcadeProfile.purchaseSticker(second.id);
    assert.strictEqual(buy2.ok, true);
    assert.strictEqual(buy2.profile.stars, 12 - first.cost - second.cost);
    assert.deepStrictEqual(Array.from(buy2.profile.stickers), [first.id, second.id]);
});

test('Legacy profile normalization preserves all existing data and JSON export/import round-trips all meta-loop fields', () => {
    // 1. Legacy profile lacking equipped.avatar, stickers, questsCompleted, dailyQuests, streak.graceWeek
    const hLegacy = createHarness();
    const legacyPayload = {
        activeUser: 'OldStudent',
        users: {
            OldStudent: {
                stars: 14,
                badges: ['first_flight', 'math_whiz'],
                unlocks: ['plane_gold'],
                equipped: { plane: 'plane_gold', dino: null },
                streak: { count: 4, lastPlayDate: '2026-12-08' },
                sessions: { count: 9, lastPlayedAt: '2026-12-08T18:00:00.000Z' },
                games: { plane: { plays: 5, bestScore: 2400, bestWpm: 38, bestAcc: 94 } },
                gameData: { plane: { customWords: 'galaxy,orbit' } },
                mastery: { plane: { '4': 'silver' } },
                missedLog: [{ item: 'rhythm', key: 'rhythm', answer: '', game: 'plane', count: 2, lastSeen: '2026-12-08T18:00:00.000Z' }]
            }
        }
    };
    hLegacy.localStorage.setItem('arcadeProfiles', JSON.stringify(legacyPayload));

    const norm = hLegacy.ArcadeProfile.loadProfile();
    assert.strictEqual(norm.stars, 14);
    assert.deepStrictEqual(Array.from(norm.badges), ['first_flight', 'math_whiz']);
    assert.deepStrictEqual(Array.from(norm.unlocks), ['plane_gold']);
    assert.strictEqual(norm.equipped.plane, 'plane_gold');
    assert.strictEqual(norm.equipped.avatar, null);
    assert.deepStrictEqual(Array.from(norm.stickers), []);
    assert.strictEqual(norm.questsCompleted, 0);
    assert.strictEqual(norm.dailyQuests.date, null);
    assert.deepStrictEqual(Array.from(norm.dailyQuests.quests), []);
    assert.strictEqual(norm.dailyQuests.bonusClaimed, false);
    assert.strictEqual(norm.streak.count, 4);
    assert.strictEqual(norm.streak.lastPlayDate, '2026-12-08');
    assert.strictEqual(norm.streak.graceWeek, null);
    assert.strictEqual(norm.games.plane.bestScore, 2400);
    assert.strictEqual(norm.gameData.plane.customWords, 'galaxy,orbit');
    assert.strictEqual(norm.mastery.plane['4'], 'silver');
    assert.strictEqual(norm.missedLog.length, 1);

    // 2. Full meta-loop profile export/import round-trip
    const hFull = createHarness();
    hFull.ArcadeProfile.switchUser('MetaExplorer');
    // Trigger graceWeek via 2-day gap
    hFull.ArcadeProfile.recordSession({ gameId: 'plane', grade: '4', accuracy: 92, completed: true, attempts: 10, now: localDate(2026, 12, 7) });
    const day3 = localDate(2026, 12, 9);
    const dq = hFull.ArcadeProfile.getDailyQuests(day3);
    hFull.ArcadeProfile.recordSession({
        gameId: pickGameForQuest(dq.quests[0]),
        grade: '4',
        accuracy: 96,
        completed: true,
        attempts: 10,
        now: day3
    });
    hFull.ArcadeProfile.awardStars(30);
    const avatarId = hFull.ArcadeProfile.SHOP_ITEMS.find(i => i.category === 'avatar').id;
    hFull.ArcadeProfile.purchaseItem(avatarId);
    const stk1 = hFull.ArcadeProfile.STICKER_CATALOG[0].id;
    const stk2 = hFull.ArcadeProfile.STICKER_CATALOG[5].id;
    hFull.ArcadeProfile.purchaseSticker(stk1);
    hFull.ArcadeProfile.purchaseSticker(stk2);

    const beforeExport = hFull.ArcadeProfile.loadProfile();
    assert.strictEqual(beforeExport.equipped.avatar, avatarId);
    assert.deepStrictEqual(Array.from(beforeExport.stickers), [stk1, stk2]);
    assert.ok(beforeExport.questsCompleted >= 1);
    assert.strictEqual(beforeExport.dailyQuests.date, '2026-12-09');
    assert.strictEqual(beforeExport.streak.graceWeek, hFull.ArcadeProfile.getISOWeekKey(day3));

    const exportedJson = hFull.ArcadeProfile.exportProfileJSON('MetaExplorer');
    const hTarget = createHarness();
    const importRes = hTarget.ArcadeProfile.importProfileJSON(exportedJson);
    assert.strictEqual(importRes.ok, true);
    assert.strictEqual(importRes.name, 'MetaExplorer');
    assert.deepStrictEqual(
        JSON.parse(JSON.stringify(importRes.profile)),
        JSON.parse(JSON.stringify(beforeExport))
    );
});

console.log(`\ntest-profile OK: ${passed} tests passed.`);
