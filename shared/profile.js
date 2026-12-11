(function (global) {
    'use strict';

    const PROFILE_KEY = 'arcadeProfile';
    const PROFILES_KEY = 'arcadeProfiles';
    const LEGACY_PLANE_STATS_KEY = 'neonPlaneTypingStats';
    const LEGACY_PLANE_CUSTOM_KEY = 'neonPlaneCustomWords';
    const LEGACY_DINO_STATS_KEY = 'dinoTypingStats';

    const BADGE_CATALOG = [
        { id: 'first_flight', icon: '🚀', name: 'First Flight', desc: 'Complete a Neon Plane Typing run' },
        { id: 'dino_explorer', icon: '🦕', name: 'Dino Explorer', desc: 'Complete a Dinosaur Adventure run' },
        { id: 'sharp_shooter', icon: '🎯', name: 'Sharp Shooter', desc: 'Finish any game with 95%+ accuracy' },
        { id: 'boss_slayer', icon: '👾', name: 'Boss Slayer', desc: 'Defeat a Boss Mothership' },
        { id: 'math_whiz', icon: '🧮', name: 'Math Whiz', desc: 'Complete an Astro Math run' },
        { id: 'word_wizard', icon: '📖', name: 'Word Wizard', desc: 'Complete a Word Quest run' },
        { id: 'fraction_chef', icon: '🍕', name: 'Fraction Chef', desc: 'Complete a Fraction Dash run' },
        { id: 'science_whiz', icon: '🔬', name: 'Science Whiz', desc: 'Complete a Science Explorer expedition' },
        { id: 'time_master', icon: '⏰', name: 'Time & Money Pro', desc: 'Complete a Time, Money & Area Dash run' },
        { id: 'castle_hero', icon: '🏰', name: 'Castle Defender', desc: 'Win a Castle Siege battle' },
        { id: 'streak_3', icon: '🔥', name: '3-Day Streak', desc: 'Play on 3 consecutive days' },
        { id: 'streak_7', icon: '⚡', name: '7-Day Streak', desc: 'Play on 7 consecutive days' },
        { id: 'daily_hero', icon: '🌟', name: 'Daily Hero', desc: 'Complete all 3 Daily Quests in one day' },
        { id: 'all_rounder', icon: '🌍', name: 'All-Rounder', desc: 'Complete a valid run in all 8 Arcade games' },
        { id: 'mastery_8', icon: '🏅', name: 'Mastery Collector', desc: 'Earn 8+ grade mastery medals across games' }
    ];

    const SHOP_ITEMS = [
        { id: 'plane_gold', category: 'plane', icon: '✨', name: 'Golden Ace Aura', cost: 3 },
        { id: 'plane_emerald', category: 'plane', icon: '💚', name: 'Emerald Plasma', cost: 5 },
        { id: 'plane_rainbow', category: 'plane', icon: '🌈', name: 'Hyper Rainbow', cost: 8 },
        { id: 'dino_cap', category: 'dino', icon: '🧢', name: 'Explorer Cap', cost: 3 },
        { id: 'dino_crown', category: 'dino', icon: '👑', name: 'Dino King Crown', cost: 6 },
        { id: 'dino_astro', category: 'dino', icon: '👩‍🚀', name: 'Space Helmet', cost: 8 },
        { id: 'exp_wizard', category: 'explorer', icon: '🧙', name: 'Word Wizard', cost: 4 },
        { id: 'exp_knight', category: 'explorer', icon: '🛡️', name: 'Grammar Knight', cost: 6 },
        { id: 'pizza_mushroom', category: 'pizza', icon: '🍄', name: 'Mushroom Deluxe', cost: 3 },
        { id: 'pizza_star', category: 'pizza', icon: '⭐', name: 'Golden Star Pie', cost: 6 },
        { id: 'astro_plasma', category: 'astro', icon: '⚡', name: 'Plasma Laser', cost: 4 },
        { id: 'astro_nova', category: 'astro', icon: '🌟', name: 'Nova Beam', cost: 7 },
        { id: 'sci_turbo', category: 'science', icon: '🔋', name: 'Turbo Rover', cost: 4 },
        { id: 'sci_gold', category: 'science', icon: '🛸', name: 'Astro Rover', cost: 7 },
        { id: 'life_gold', category: 'life', icon: '🪙', name: 'Golden Clock', cost: 4 },
        { id: 'life_cyber', category: 'life', icon: '💎', name: 'Neon Clock', cost: 7 },
        { id: 'castle_paladin', category: 'castle', icon: '⚔️', name: 'Paladin Crest', cost: 4 },
        { id: 'castle_dragon', category: 'castle', icon: '🐉', name: 'Dragon Banner', cost: 7 },
        { id: 'avatar_astronaut', category: 'avatar', icon: '🧑‍🚀', name: 'Star Astronaut', cost: 4 },
        { id: 'avatar_scientist', category: 'avatar', icon: '🧑‍🔬', name: 'Lab Scientist', cost: 5 },
        { id: 'avatar_wizard', category: 'avatar', icon: '🧙‍♂️', name: 'Arcane Scholar', cost: 6 },
        { id: 'avatar_robot', category: 'avatar', icon: '🤖', name: 'Cyber Bot', cost: 7 },
        { id: 'avatar_ninja', category: 'avatar', icon: '🥷', name: 'Typing Ninja', cost: 8 },
        { id: 'avatar_dragon', category: 'avatar', icon: '🐲', name: 'Arcade Dragon', cost: 10 }
    ];

    const STICKER_CATALOG = [
        { id: 'stk_la_bear', icon: '🐻', name: 'California Grizzly', theme: 'History', cost: 3 },
        { id: 'stk_golden_poppy', icon: '🌼', name: 'California Poppy', theme: 'Science', cost: 3 },
        { id: 'stk_redwood', icon: '🌲', name: 'Giant Redwood', theme: 'Science', cost: 3 },
        { id: 'stk_spelling_bee', icon: '🐝', name: 'Spelling Bee Champ', theme: 'ELA', cost: 3 },
        { id: 'stk_story_book', icon: '📚', name: 'Chapter Bookworm', theme: 'ELA', cost: 3 },
        { id: 'stk_fraction_pie', icon: '🥧', name: 'Fraction Slice Pro', theme: 'Math', cost: 3 },
        { id: 'stk_solar_ring', icon: '🪐', name: 'Saturn Explorer', theme: 'Science', cost: 4 },
        { id: 'stk_water_cycle', icon: '🌧️', name: 'Water Cycle Cloud', theme: 'Science', cost: 4 },
        { id: 'stk_volcano', icon: '🌋', name: 'Tectonic Volcano', theme: 'Science', cost: 4 },
        { id: 'stk_gold_rush', icon: '⛏️', name: '49er Gold Pan', theme: 'History', cost: 4 },
        { id: 'stk_mission_bell', icon: '🔔', name: 'Mission Bell', theme: 'History', cost: 4 },
        { id: 'stk_compass', icon: '🧭', name: 'Navigator Compass', theme: 'History', cost: 4 },
        { id: 'stk_abacus', icon: '🧮', name: 'Multiplication Ace', theme: 'Math', cost: 4 },
        { id: 'stk_geometry_cube', icon: '🧊', name: 'Area & Volume Cube', theme: 'Math', cost: 5 },
        { id: 'stk_liberty_quill', icon: '🪶', name: 'Constitution Quill', theme: 'History', cost: 5 },
        { id: 'stk_rocket_trophy', icon: '🏆', name: 'LAUSD Honor Star', theme: 'Arcade', cost: 5 }
    ];

    const DAILY_QUEST_REWARD = 2;
    const DAILY_CHEST_BONUS = 3;
    const ALL_GAME_IDS = ['plane', 'dino', 'astro_math', 'word_quest', 'fraction_dash', 'science_explorer', 'life_math', 'castle_siege'];
    const SMART_REVIEW_GAMES = ['plane', 'word_quest', 'science_explorer', 'castle_siege'];
    const SMART_REVIEW_SET = new Set(SMART_REVIEW_GAMES);

    const DAILY_QUEST_POOLS = {
        0: [
            { id: 'ela_plane', slot: 0, subject: 'ela', title: 'Neon Plane Run', desc: 'Complete a Neon Plane Typing run', targetGame: 'plane', targetGames: ['plane'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'ela_dino', slot: 0, subject: 'ela', title: 'Dino Adventure Run', desc: 'Complete a Dinosaur Adventure run', targetGame: 'dino', targetGames: ['dino'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'ela_word_quest', slot: 0, subject: 'ela', title: 'Word Quest Run', desc: 'Complete a Word Quest run', targetGame: 'word_quest', targetGames: ['word_quest'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'ela_acc_85', slot: 0, subject: 'ela', title: 'ELA Sharp Focus', desc: 'Finish any ELA or Typing game with 85%+ accuracy', targetGame: null, targetGames: ['plane', 'dino', 'word_quest'], minAcc: 85, reward: DAILY_QUEST_REWARD }
        ],
        1: [
            { id: 'math_astro', slot: 1, subject: 'math', title: 'Astro Math Defense', desc: 'Complete an Astro Math Defense run', targetGame: 'astro_math', targetGames: ['astro_math'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'math_fraction', slot: 1, subject: 'math', title: 'Fraction Pizza Dash', desc: 'Complete a Fraction Pizza Dash run', targetGame: 'fraction_dash', targetGames: ['fraction_dash'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'math_life', slot: 1, subject: 'math', title: 'Time, Money & Area', desc: 'Complete a Time, Money & Area Dash run', targetGame: 'life_math', targetGames: ['life_math'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'math_acc_85', slot: 1, subject: 'math', title: 'Math Accuracy Star', desc: 'Finish any Math game with 85%+ accuracy', targetGame: null, targetGames: ['astro_math', 'fraction_dash', 'life_math'], minAcc: 85, reward: DAILY_QUEST_REWARD }
        ],
        2: [
            { id: 'stem_science', slot: 2, subject: 'stem', title: 'Science Expedition', desc: 'Complete a Science Explorer run', targetGame: 'science_explorer', targetGames: ['science_explorer'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'stem_castle', slot: 2, subject: 'stem', title: 'Castle Siege Battle', desc: 'Complete a Castle Siege run', targetGame: 'castle_siege', targetGames: ['castle_siege'], minAcc: 0, reward: DAILY_QUEST_REWARD },
            { id: 'any_acc_90', slot: 2, subject: 'any', title: 'Precision Master', desc: 'Finish any game with 90%+ accuracy', targetGame: null, targetGames: null, minAcc: 90, reward: DAILY_QUEST_REWARD },
            { id: 'any_acc_95', slot: 2, subject: 'any', title: 'Sharp Shooter Run', desc: 'Finish any game with 95%+ accuracy', targetGame: null, targetGames: null, minAcc: 95, reward: DAILY_QUEST_REWARD }
        ]
    };

    function getLocalDateKey(date = new Date()) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function diffCalendarDays(fromKey, toKey) {
        const a = String(fromKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
        const b = String(toKey || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
        if (!a || !b) return null;
        const fromMs = Date.UTC(Number(a[1]), Number(a[2]) - 1, Number(a[3]));
        const toMs = Date.UTC(Number(b[1]), Number(b[2]) - 1, Number(b[3]));
        return Math.round((toMs - fromMs) / 86400000);
    }

    function getISOWeekKey(date = new Date()) {
        const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
        const dayNum = d.getUTCDay() || 7;
        d.setUTCDate(d.getUTCDate() + 4 - dayNum);
        const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
        const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
        return `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
    }

    function hashString(str) {
        let h = 2166136261;
        const s = String(str || '');
        for (let i = 0; i < s.length; i++) {
            h ^= s.charCodeAt(i);
            h = Math.imul(h, 16777619);
        }
        return h >>> 0;
    }

    function createDefaultDailyQuests() {
        return { date: null, quests: [], bonusClaimed: false };
    }

    function normalizeDailyQuests(raw) {
        if (!raw || typeof raw !== 'object') return createDefaultDailyQuests();
        const quests = Array.isArray(raw.quests)
            ? raw.quests.filter(q => q && typeof q === 'object' && q.id).map(q => ({
                id: String(q.id),
                slot: Number(q.slot) || 0,
                subject: q.subject ? String(q.subject) : 'any',
                title: String(q.title || ''),
                desc: String(q.desc || ''),
                targetGame: q.targetGame ? String(q.targetGame) : null,
                targetGames: Array.isArray(q.targetGames) ? q.targetGames.map(String) : null,
                practice: q.practice ? String(q.practice) : null,
                minAcc: Math.max(0, Number(q.minAcc) || 0),
                reward: Math.max(0, Number(q.reward) || DAILY_QUEST_REWARD),
                done: Boolean(q.done)
            }))
            : [];
        return {
            date: raw.date ? String(raw.date) : null,
            quests,
            bonusClaimed: Boolean(raw.bonusClaimed)
        };
    }

    const DEFAULT_EQUIPPED = { avatar: null, plane: null, dino: null, explorer: null, pizza: null, astro: null, science: null, life: null, castle: null };

    function createDefaultProfile() {
        return {
            stars: 0,
            badges: [],
            unlocks: [],
            stickers: [],
            equipped: { ...DEFAULT_EQUIPPED },
            streak: { count: 0, lastPlayDate: null, graceWeek: null },
            sessions: { count: 0, lastPlayedAt: null },
            questsCompleted: 0,
            dailyQuests: createDefaultDailyQuests(),
            games: {},
            gameData: {},
            mastery: {},
            missedLog: []
        };
    }

    function normalizeProfile(parsed) {
        const base = createDefaultProfile();
        if (!parsed || typeof parsed !== 'object') return base;
        return {
            ...base,
            ...parsed,
            streak: { count: 0, lastPlayDate: null, graceWeek: null, ...(parsed.streak || {}) },
            sessions: { count: 0, lastPlayedAt: null, ...(parsed.sessions || {}) },
            questsCompleted: Math.max(0, Number(parsed.questsCompleted) || 0),
            dailyQuests: normalizeDailyQuests(parsed.dailyQuests),
            equipped: { ...DEFAULT_EQUIPPED, ...(parsed.equipped || {}) },
            games: parsed.games || {},
            gameData: (parsed.gameData && typeof parsed.gameData === 'object') ? parsed.gameData : {},
            mastery: (parsed.mastery && typeof parsed.mastery === 'object') ? parsed.mastery : {},
            badges: Array.isArray(parsed.badges) ? parsed.badges : [],
            unlocks: Array.isArray(parsed.unlocks) ? parsed.unlocks : [],
            stickers: Array.isArray(parsed.stickers) ? Array.from(new Set(parsed.stickers.filter(Boolean).map(String))) : [],
            missedLog: Array.isArray(parsed.missedLog) ? parsed.missedLog : []
        };
    }

    function migrateLegacyGlobalKeys(store) {
        let migrated = false;
        try {
            const rawPlaneStats = global.localStorage.getItem(LEGACY_PLANE_STATS_KEY);
            const rawPlaneCustom = global.localStorage.getItem(LEGACY_PLANE_CUSTOM_KEY);
            const rawDinoStats = global.localStorage.getItem(LEGACY_DINO_STATS_KEY);
            if (!rawPlaneStats && !rawPlaneCustom && !rawDinoStats) return false;

            const guest = normalizeProfile(store.users.Guest);

            if (rawPlaneStats) {
                try {
                    const planeStats = JSON.parse(rawPlaneStats);
                    if (planeStats && typeof planeStats === 'object') {
                        const prevPlaneData = (guest.gameData.plane && typeof guest.gameData.plane === 'object') ? guest.gameData.plane : {};
                        const prevSectors = (prevPlaneData.sectors && typeof prevPlaneData.sectors === 'object') ? prevPlaneData.sectors : {};
                        guest.gameData.plane = {
                            ...prevPlaneData,
                            sectors: { ...planeStats, ...prevSectors }
                        };
                        const vals = Object.values(planeStats).filter(v => v && typeof v === 'object');
                        const maxScore = vals.reduce((m, s) => Math.max(m, Number(s.highScore) || 0), 0);
                        const maxWpm = vals.reduce((m, s) => Math.max(m, Number(s.bestWpm) || 0), 0);
                        const maxAcc = vals.reduce((m, s) => Math.max(m, Number(s.bestAcc) || 0), 0);
                        const prevGame = guest.games.plane || { plays: 0, bestScore: 0, bestWpm: 0, bestAcc: 0 };
                        guest.games.plane = {
                            plays: prevGame.plays || 0,
                            bestScore: Math.max(prevGame.bestScore || 0, maxScore),
                            bestWpm: Math.max(prevGame.bestWpm || 0, maxWpm),
                            bestAcc: Math.max(prevGame.bestAcc || 0, maxAcc)
                        };
                    }
                } catch {}
                global.localStorage.removeItem(LEGACY_PLANE_STATS_KEY);
                migrated = true;
            }

            if (rawPlaneCustom) {
                const prevPlaneData = (guest.gameData.plane && typeof guest.gameData.plane === 'object') ? guest.gameData.plane : {};
                if (!prevPlaneData.customWords) {
                    guest.gameData.plane = { ...prevPlaneData, customWords: String(rawPlaneCustom) };
                }
                global.localStorage.removeItem(LEGACY_PLANE_CUSTOM_KEY);
                migrated = true;
            }

            if (rawDinoStats) {
                try {
                    const dinoStats = JSON.parse(rawDinoStats);
                    if (dinoStats && typeof dinoStats === 'object') {
                        const prevGame = guest.games.dino || { plays: 0, bestScore: 0, bestWpm: 0, bestAcc: 0 };
                        guest.games.dino = {
                            plays: prevGame.plays || 0,
                            bestScore: prevGame.bestScore || 0,
                            bestWpm: Math.max(prevGame.bestWpm || 0, Number(dinoStats.bestWpm) || 0),
                            bestAcc: Math.max(prevGame.bestAcc || 0, Number(dinoStats.bestAcc) || 0)
                        };
                    }
                } catch {}
                global.localStorage.removeItem(LEGACY_DINO_STATS_KEY);
                migrated = true;
            }

            store.users.Guest = guest;
        } catch {
            // Ignore storage errors
        }
        return migrated;
    }

    function loadStore() {
        try {
            const raw = global.localStorage.getItem(PROFILES_KEY);
            if (raw) {
                const store = JSON.parse(raw);
                if (store && store.users && typeof store.users === 'object') {
                    const names = Object.keys(store.users);
                    const active = (store.activeUser && store.users[store.activeUser]) ? store.activeUser : (names[0] || 'Guest');
                    if (!store.users[active]) store.users[active] = createDefaultProfile();
                    const normalized = { activeUser: active, users: store.users };
                    if (migrateLegacyGlobalKeys(normalized)) saveStore(normalized);
                    return normalized;
                }
            }
            // Migrate legacy single-user profile into Guest
            const legacyRaw = global.localStorage.getItem(PROFILE_KEY);
            const guestProfile = legacyRaw ? normalizeProfile(JSON.parse(legacyRaw)) : createDefaultProfile();
            const initStore = { activeUser: 'Guest', users: { Guest: guestProfile } };
            migrateLegacyGlobalKeys(initStore);
            global.localStorage.setItem(PROFILES_KEY, JSON.stringify(initStore));
            return initStore;
        } catch {
            return { activeUser: 'Guest', users: { Guest: createDefaultProfile() } };
        }
    }

    function saveStore(store) {
        try {
            global.localStorage.setItem(PROFILES_KEY, JSON.stringify(store));
            const activeProf = store.users[store.activeUser];
            if (activeProf) {
                global.localStorage.setItem(PROFILE_KEY, JSON.stringify(activeProf));
            }
        } catch {
            // Ignore storage quota / private mode errors
        }
        return store;
    }

    function loadProfile() {
        const store = loadStore();
        return normalizeProfile(store.users[store.activeUser]);
    }

    function saveProfile(profile) {
        const store = loadStore();
        store.users[store.activeUser] = normalizeProfile(profile);
        saveStore(store);
        return store.users[store.activeUser];
    }

    function getActiveUser() {
        return loadStore().activeUser;
    }

    function listUsers() {
        return Object.keys(loadStore().users);
    }

    function switchUser(name) {
        const clean = String(name || '').trim().slice(0, 24);
        if (!clean) return loadProfile();
        const store = loadStore();
        if (!store.users[clean]) {
            store.users[clean] = createDefaultProfile();
        }
        store.activeUser = clean;
        saveStore(store);
        return normalizeProfile(store.users[clean]);
    }

    function exportProfileJSON(name = null) {
        const store = loadStore();
        const target = name && store.users[name] ? name : store.activeUser;
        const payload = {
            version: 1,
            name: target,
            exportedAt: new Date().toISOString(),
            profile: normalizeProfile(store.users[target])
        };
        return JSON.stringify(payload, null, 2);
    }

    function importProfileJSON(jsonText) {
        try {
            const data = JSON.parse(jsonText);
            const rawName = (data && data.name) ? data.name : 'Imported';
            const cleanName = String(rawName).trim().slice(0, 24) || 'Imported';
            const rawProfile = (data && data.profile) ? data.profile : data;
            const prof = normalizeProfile(rawProfile);
            const store = loadStore();
            store.users[cleanName] = prof;
            store.activeUser = cleanName;
            saveStore(store);
            return { ok: true, name: cleanName, profile: prof };
        } catch {
            return { ok: false, reason: 'Invalid JSON profile file' };
        }
    }

    function updateStreak(profile, now = new Date()) {
        const today = getLocalDateKey(now);
        const last = profile.streak.lastPlayDate;

        if (last !== today) {
            if (last) {
                const gap = diffCalendarDays(last, today);
                if (gap === 1) {
                    profile.streak.count = (profile.streak.count || 0) + 1;
                } else if (gap === 2) {
                    const currentWeek = getISOWeekKey(now);
                    if (profile.streak.graceWeek !== currentWeek) {
                        profile.streak.count = (profile.streak.count || 0) + 1;
                        profile.streak.graceWeek = currentWeek;
                    } else {
                        profile.streak.count = 1;
                    }
                } else {
                    profile.streak.count = 1;
                }
            } else {
                profile.streak.count = 1;
            }
            profile.streak.lastPlayDate = today;
        }

        const unlocked = [];
        if (profile.streak.count >= 3 && unlockBadgeInProfile(profile, 'streak_3')) {
            unlocked.push('streak_3');
        }
        if (profile.streak.count >= 7 && unlockBadgeInProfile(profile, 'streak_7')) {
            unlocked.push('streak_7');
        }
        return unlocked;
    }

    function getStreakGraceStatus(now = new Date()) {
        const profile = loadProfile();
        const currentWeek = getISOWeekKey(now);
        const usedThisWeek = Boolean(profile.streak && profile.streak.graceWeek === currentWeek);
        return {
            graceWeek: profile.streak ? profile.streak.graceWeek : null,
            currentWeek,
            usedThisWeek,
            available: !usedThisWeek
        };
    }

    function ensureDailyQuests(profile, userName, now = new Date()) {
        const today = getLocalDateKey(now);
        if (
            profile.dailyQuests &&
            profile.dailyQuests.date === today &&
            Array.isArray(profile.dailyQuests.quests) &&
            profile.dailyQuests.quests.length === 3
        ) {
            return false;
        }
        const smartTarget = computeSmartReviewTarget(profile.missedLog);
        const quests = [0, 1, 2].map(slot => {
            let pool = DAILY_QUEST_POOLS[slot];
            if (slot === 2 && smartTarget && smartTarget.total >= 3) {
                pool = [
                    ...pool,
                    {
                        id: 'smart_review',
                        slot: 2,
                        subject: 'review',
                        title: 'Smart Review Mission',
                        desc: 'Practice missed items in a Smart Review run',
                        targetGame: smartTarget.gameId,
                        targetGames: [smartTarget.gameId],
                        practice: 'missed',
                        minAcc: 0,
                        reward: DAILY_QUEST_REWARD
                    }
                ];
            }
            const idx = hashString(`${userName}:${today}:slot${slot}`) % pool.length;
            const tpl = pool[idx];
            return {
                ...tpl,
                targetGames: Array.isArray(tpl.targetGames) ? [...tpl.targetGames] : null,
                practice: tpl.practice ? String(tpl.practice) : null,
                done: false
            };
        });
        profile.dailyQuests = {
            date: today,
            quests,
            bonusClaimed: false
        };
        return true;
    }

    function getDailyQuests(now = new Date()) {
        const store = loadStore();
        const activeUser = store.activeUser;
        const profile = normalizeProfile(store.users[activeUser]);
        if (ensureDailyQuests(profile, activeUser, now)) {
            store.users[activeUser] = profile;
            saveStore(store);
        }
        const dq = profile.dailyQuests;
        const completedCount = dq.quests.filter(q => q.done).length;
        return {
            date: dq.date,
            quests: dq.quests.map(q => ({ ...q, targetGames: Array.isArray(q.targetGames) ? [...q.targetGames] : null })),
            bonusClaimed: Boolean(dq.bonusClaimed),
            completedCount,
            totalCount: dq.quests.length
        };
    }

    function evaluateDailyQuests(profile, gameId, effectiveAcc, validRun) {
        const completedQuests = [];
        let questStarsEarned = 0;
        let dailyChestAwarded = false;
        let dailyHeroUnlocked = false;

        if (!validRun || !profile.dailyQuests || !Array.isArray(profile.dailyQuests.quests)) {
            return { questStarsEarned, dailyChestAwarded, dailyHeroUnlocked, completedQuests };
        }

        profile.dailyQuests.quests.forEach(q => {
            if (!q || q.done) return;
            let gameMatch = true;
            if (q.targetGame) {
                gameMatch = q.targetGame === gameId;
            } else if (Array.isArray(q.targetGames) && q.targetGames.length > 0) {
                gameMatch = q.targetGames.includes(gameId);
            }
            const accMatch = effectiveAcc >= (Number(q.minAcc) || 0);
            if (gameMatch && accMatch) {
                q.done = true;
                const reward = Math.max(0, Number(q.reward) || DAILY_QUEST_REWARD);
                profile.stars += reward;
                questStarsEarned += reward;
                profile.questsCompleted = (profile.questsCompleted || 0) + 1;
                completedQuests.push(q.id);
            }
        });

        if (
            !profile.dailyQuests.bonusClaimed &&
            profile.dailyQuests.quests.length === 3 &&
            profile.dailyQuests.quests.every(q => q.done)
        ) {
            profile.dailyQuests.bonusClaimed = true;
            profile.stars += DAILY_CHEST_BONUS;
            questStarsEarned += DAILY_CHEST_BONUS;
            dailyChestAwarded = true;
            dailyHeroUnlocked = unlockBadgeInProfile(profile, 'daily_hero');
        }

        return { questStarsEarned, dailyChestAwarded, dailyHeroUnlocked, completedQuests };
    }

    function unlockBadgeInProfile(profile, badgeId) {
        if (!badgeId || profile.badges.includes(badgeId)) return false;
        profile.badges.push(badgeId);
        return true;
    }

    function normalizeMissedEntry(rawItem, gameId) {
        if (rawItem && typeof rawItem === 'object') {
            const baseItem = String(rawItem.item || rawItem.key || '').trim();
            const answer = String(rawItem.answer || '').trim();
            const key = String(rawItem.key || baseItem.split(' — ')[0] || '').trim();
            if (!baseItem) return null;
            const display = (answer && !baseItem.includes(' — ')) ? `${baseItem} — ${answer}` : baseItem;
            return { item: display, key: key || display, answer };
        }
        const str = String(rawItem || '').trim();
        if (!str) return null;
        const sepIdx = str.indexOf(' — ');
        const key = sepIdx > 0 ? str.slice(0, sepIdx).trim() : str;
        const answer = sepIdx > 0 ? str.slice(sepIdx + 3).trim() : '';
        return { item: str, key, answer };
    }

    function logMissedItems(profile, gameId, items) {
        if (!Array.isArray(items) || items.length === 0) return;
        const now = new Date().toISOString();
        const map = new Map();
        profile.missedLog.forEach(entry => {
            if (!entry || !entry.item) return;
            const normKey = entry.key || String(entry.item).split(' — ')[0].trim();
            map.set(`${entry.game}::${normKey.toLowerCase()}`, { ...entry, key: normKey });
        });

        items.forEach(rawItem => {
            const norm = normalizeMissedEntry(rawItem, gameId);
            if (!norm) return;
            const mapKey = `${gameId}::${norm.key.toLowerCase()}`;
            const prev = map.get(mapKey);
            if (prev) {
                prev.count += 1;
                prev.lastSeen = now;
                if (norm.item.includes(' — ') || !prev.item.includes(' — ')) prev.item = norm.item;
                if (norm.answer) prev.answer = norm.answer;
            } else {
                map.set(mapKey, { item: norm.item, key: norm.key, answer: norm.answer, game: gameId, count: 1, lastSeen: now });
            }
        });

        profile.missedLog = Array.from(map.values())
            .sort((a, b) => b.count - a.count)
            .slice(0, 50);
    }

    function getMissedItems(gameId = null) {
        const profile = loadProfile();
        const list = Array.isArray(profile.missedLog) ? profile.missedLog : [];
        return list
            .filter(entry => entry && entry.item && (!gameId || entry.game === gameId))
            .map(entry => {
                const str = String(entry.item);
                const sepIdx = str.indexOf(' — ');
                const key = entry.key || (sepIdx > 0 ? str.slice(0, sepIdx).trim() : str);
                const answer = entry.answer || (sepIdx > 0 ? str.slice(sepIdx + 3).trim() : '');
                return { ...entry, key, answer };
            });
    }

    function clearMissedItem(gameId, keyOrItem) {
        const target = String(keyOrItem || '').trim().toLowerCase();
        if (!gameId || !target) return false;
        const targetPrefix = target.split(' — ')[0].trim();
        const profile = loadProfile();
        const before = profile.missedLog.length;
        profile.missedLog = (profile.missedLog || []).filter(entry => {
            if (!entry || entry.game !== gameId) return true;
            const eItem = String(entry.item || '').trim().toLowerCase();
            const eKey = String(entry.key || eItem.split(' — ')[0] || '').trim().toLowerCase();
            return eItem !== target && eKey !== target && eKey !== targetPrefix;
        });
        if (profile.missedLog.length !== before) {
            saveProfile(profile);
            return true;
        }
        return false;
    }

    function computeSmartReviewTarget(missedLog) {
        const counts = {};
        let total = 0;
        (Array.isArray(missedLog) ? missedLog : []).forEach(entry => {
            if (!entry || !entry.item || !SMART_REVIEW_SET.has(entry.game)) return;
            counts[entry.game] = (counts[entry.game] || 0) + 1;
            total += 1;
        });
        if (total === 0) return null;
        let bestGame = null;
        let bestCount = 0;
        for (let i = 0; i < SMART_REVIEW_GAMES.length; i++) {
            const g = SMART_REVIEW_GAMES[i];
            const c = counts[g] || 0;
            if (c > bestCount) {
                bestCount = c;
                bestGame = g;
            }
        }
        return bestGame ? { gameId: bestGame, count: bestCount, total } : null;
    }

    function getSmartReviewTarget() {
        const profile = loadProfile();
        return computeSmartReviewTarget(profile.missedLog);
    }

    const MASTERY_ORDER = { bronze: 1, silver: 2, gold: 3 };
    const MASTERY_XP = { bronze: 10, silver: 20, gold: 30 };

    const EXPLORER_RANKS = [
        { tier: 1, name: 'Rookie Cadet', icon: '🚀', minXp: 0, nextXp: 80 },
        { tier: 2, name: 'Star Explorer', icon: '🌟', minXp: 80, nextXp: 200 },
        { tier: 3, name: 'Galactic Scholar', icon: '🔭', minXp: 200, nextXp: 400 },
        { tier: 4, name: 'Master Architect', icon: '🏛️', minXp: 400, nextXp: 700 },
        { tier: 5, name: 'Arcade Legend', icon: '👑', minXp: 700, nextXp: null }
    ];

    function summarizeMastery(profile) {
        let xp = 0;
        let count = 0;
        const mastery = (profile && profile.mastery && typeof profile.mastery === 'object') ? profile.mastery : {};
        Object.values(mastery).forEach(gradeMap => {
            if (!gradeMap || typeof gradeMap !== 'object') return;
            Object.values(gradeMap).forEach(rank => {
                const pts = MASTERY_XP[rank];
                if (pts) {
                    xp += pts;
                    count += 1;
                }
            });
        });
        return { xp, count };
    }

    function computeExplorerRank(profileInput) {
        const profile = (profileInput && typeof profileInput === 'object') ? profileInput : loadProfile();
        const masterySummary = summarizeMastery(profile);
        const badgeCount = Array.isArray(profile.badges) ? profile.badges.length : 0;
        const questsCompleted = Math.max(0, Number(profile.questsCompleted) || 0);
        const sessionsCount = Math.max(0, Number(profile.sessions && profile.sessions.count) || 0);
        const xp = masterySummary.xp + (badgeCount * 15) + (questsCompleted * 10) + (sessionsCount * 2);

        let rank = EXPLORER_RANKS[0];
        for (let i = EXPLORER_RANKS.length - 1; i >= 0; i--) {
            if (xp >= EXPLORER_RANKS[i].minXp) {
                rank = EXPLORER_RANKS[i];
                break;
            }
        }

        const isMaxRank = rank.nextXp === null;
        const progressPct = isMaxRank
            ? 100
            : Math.max(0, Math.min(100, Math.round(((xp - rank.minXp) / (rank.nextXp - rank.minXp)) * 100)));
        const nextRank = isMaxRank ? null : EXPLORER_RANKS[rank.tier] || null;

        return {
            xp,
            tier: rank.tier,
            name: rank.name,
            icon: rank.icon,
            minXp: rank.minXp,
            nextXp: rank.nextXp,
            progressPct,
            isMaxRank,
            nextRankName: nextRank ? nextRank.name : null
        };
    }

    function computeMasteryRank(accuracy, completed = true, attempts = null) {
        if (!completed || (attempts !== null && Number(attempts) <= 0)) return null;
        const acc = Number(accuracy) || 0;
        if (acc >= 95) return 'gold';
        if (acc >= 85) return 'silver';
        if (acc >= 70) return 'bronze';
        return null;
    }

    function normalizeGradeKey(grade) {
        if (grade === null || grade === undefined) return null;
        const m = String(grade).match(/[345]/);
        return m ? m[0] : null;
    }

    function getValidPlays(gameEntry) {
        if (!gameEntry || typeof gameEntry !== 'object') return 0;
        return typeof gameEntry.validPlays === 'number' ? gameEntry.validPlays : (Number(gameEntry.plays) || 0);
    }

    function hasValidRunInAllGames(profile) {
        const games = (profile && profile.games && typeof profile.games === 'object') ? profile.games : {};
        return ALL_GAME_IDS.every(id => getValidPlays(games[id]) > 0);
    }

    function recordSession(options = {}) {
        const {
            gameId = 'unknown',
            grade = null,
            accuracy = 0,
            score = 0,
            wpm = 0,
            missedItems = [],
            bossDefeated = false,
            badgeId = null,
            completed = true,
            attempts = null,
            now = new Date()
        } = options;

        const sessionDate = now instanceof Date ? now : new Date(now);
        const hasAttempts = attempts === null ? true : Number(attempts) > 0;
        const validRun = Boolean(completed) && hasAttempts;
        const effectiveAcc = hasAttempts ? Math.max(0, Math.min(100, Number(accuracy) || 0)) : 0;

        const store = loadStore();
        const activeUser = store.activeUser;
        const profile = normalizeProfile(store.users[activeUser]);
        const streakBadgesUnlocked = updateStreak(profile, sessionDate);
        ensureDailyQuests(profile, activeUser, sessionDate);

        profile.sessions.count += 1;
        profile.sessions.lastPlayedAt = sessionDate.toISOString();

        const starsEarned = computeMasteryStars(effectiveAcc, validRun, attempts);
        profile.stars += starsEarned;

        const prevGame = profile.games[gameId] || { plays: 0, validPlays: 0, bestScore: 0, bestWpm: 0, bestAcc: 0 };
        profile.games[gameId] = {
            plays: (Number(prevGame.plays) || 0) + 1,
            validPlays: getValidPlays(prevGame) + (validRun ? 1 : 0),
            bestScore: Math.max(prevGame.bestScore || 0, score),
            bestWpm: Math.max(prevGame.bestWpm || 0, wpm),
            bestAcc: Math.max(prevGame.bestAcc || 0, hasAttempts ? effectiveAcc : 0)
        };

        const gradeKey = normalizeGradeKey(grade);
        const earnedRank = computeMasteryRank(effectiveAcc, validRun, attempts);
        if (gradeKey && earnedRank) {
            if (!profile.mastery || typeof profile.mastery !== 'object') profile.mastery = {};
            if (!profile.mastery[gameId] || typeof profile.mastery[gameId] !== 'object') profile.mastery[gameId] = {};
            const prevRank = profile.mastery[gameId][gradeKey];
            if (!prevRank || (MASTERY_ORDER[earnedRank] || 0) > (MASTERY_ORDER[prevRank] || 0)) {
                profile.mastery[gameId][gradeKey] = earnedRank;
            }
        }

        const questResult = evaluateDailyQuests(profile, gameId, effectiveAcc, validRun);

        const newlyUnlocked = [];
        streakBadgesUnlocked.forEach(id => newlyUnlocked.push(id));
        if (questResult.dailyHeroUnlocked) newlyUnlocked.push('daily_hero');
        if (validRun && badgeId && unlockBadgeInProfile(profile, badgeId)) newlyUnlocked.push(badgeId);
        if (validRun && effectiveAcc >= 95 && unlockBadgeInProfile(profile, 'sharp_shooter')) newlyUnlocked.push('sharp_shooter');
        if (bossDefeated && hasAttempts && unlockBadgeInProfile(profile, 'boss_slayer')) newlyUnlocked.push('boss_slayer');
        if (validRun && hasValidRunInAllGames(profile) && unlockBadgeInProfile(profile, 'all_rounder')) newlyUnlocked.push('all_rounder');
        if (validRun && summarizeMastery(profile).count >= 8 && unlockBadgeInProfile(profile, 'mastery_8')) newlyUnlocked.push('mastery_8');

        logMissedItems(profile, gameId, missedItems);
        store.users[activeUser] = normalizeProfile(profile);
        saveStore(store);

        return {
            starsEarned,
            questStarsEarned: questResult.questStarsEarned,
            dailyChestAwarded: questResult.dailyChestAwarded,
            completedQuests: questResult.completedQuests,
            newlyUnlocked,
            profile: store.users[activeUser]
        };
    }

    function getGameData(gameId, fallback = {}) {
        const profile = loadProfile();
        const data = profile.gameData && profile.gameData[gameId];
        return (data !== undefined && data !== null) ? data : fallback;
    }

    function setGameData(gameId, value) {
        const profile = loadProfile();
        if (!profile.gameData || typeof profile.gameData !== 'object') {
            profile.gameData = {};
        }
        profile.gameData[gameId] = value;
        saveProfile(profile);
        return value;
    }

    function awardStars(amount) {
        const profile = loadProfile();
        profile.stars = Math.max(0, profile.stars + (Number(amount) || 0));
        saveProfile(profile);
        return profile.stars;
    }

    function unlockBadge(badgeId) {
        const profile = loadProfile();
        const unlocked = unlockBadgeInProfile(profile, badgeId);
        if (unlocked) saveProfile(profile);
        return unlocked;
    }

    function purchaseItem(itemId) {
        const item = SHOP_ITEMS.find(i => i.id === itemId);
        if (!item) return { ok: false, reason: 'Item not found' };
        const profile = loadProfile();
        if (profile.unlocks.includes(itemId)) {
            profile.equipped[item.category] = itemId;
            saveProfile(profile);
            return { ok: true, profile };
        }
        if (profile.stars < item.cost) {
            return { ok: false, reason: 'Not enough stars' };
        }
        profile.stars -= item.cost;
        profile.unlocks.push(itemId);
        profile.equipped[item.category] = itemId;
        saveProfile(profile);
        return { ok: true, profile };
    }

    function equipItem(category, itemId) {
        const profile = loadProfile();
        if (itemId && !profile.unlocks.includes(itemId)) return profile;
        profile.equipped[category] = (profile.equipped[category] === itemId) ? null : itemId;
        saveProfile(profile);
        return profile;
    }

    function getEquippedAvatar(profileInput) {
        const profile = (profileInput && typeof profileInput === 'object') ? profileInput : loadProfile();
        const avatarId = profile.equipped && profile.equipped.avatar;
        if (!avatarId) return null;
        return SHOP_ITEMS.find(item => item.category === 'avatar' && item.id === avatarId) || null;
    }

    function purchaseSticker(stickerId) {
        const sticker = STICKER_CATALOG.find(s => s.id === stickerId);
        if (!sticker) return { ok: false, reason: 'Sticker not found' };
        const profile = loadProfile();
        if (profile.stickers.includes(stickerId)) {
            return { ok: false, reason: 'Already owned', profile };
        }
        if (profile.stars < sticker.cost) {
            return { ok: false, reason: 'Not enough stars', profile };
        }
        profile.stars -= sticker.cost;
        profile.stickers.push(stickerId);
        saveProfile(profile);
        return { ok: true, profile };
    }

    function getMasteryRanks(gameId) {
        const profile = loadProfile();
        const m = (profile.mastery && profile.mastery[gameId]) || {};
        return { '3': m['3'] || null, '4': m['4'] || null, '5': m['5'] || null };
    }

    function getGradeParam() {
        try {
            const g = new URLSearchParams(global.location.search).get('grade');
            return (g === '3' || g === '4' || g === '5') ? g : null;
        } catch {
            return null;
        }
    }

    function getPracticeParam() {
        try {
            return new URLSearchParams(global.location.search).get('practice') === 'missed';
        } catch {
            return false;
        }
    }

    function computeMasteryStars(accuracy, completed = true, attempts = null) {
        if (!completed || (attempts !== null && Number(attempts) <= 0)) return 0;
        const acc = Number(accuracy) || 0;
        if (acc >= 95) return 3;
        if (acc >= 80) return 2;
        return 1;
    }

    function resetProfile() {
        const fresh = createDefaultProfile();
        saveProfile(fresh);
        return fresh;
    }

    global.ArcadeProfile = {
        BADGE_CATALOG,
        SHOP_ITEMS,
        STICKER_CATALOG,
        SMART_REVIEW_GAMES,
        EXPLORER_RANKS,
        loadProfile,
        saveProfile,
        getActiveUser,
        listUsers,
        switchUser,
        exportProfileJSON,
        importProfileJSON,
        recordSession,
        getDailyQuests,
        getStreakGraceStatus,
        getLocalDateKey,
        getISOWeekKey,
        getMissedItems,
        clearMissedItem,
        getSmartReviewTarget,
        getGameData,
        setGameData,
        awardStars,
        unlockBadge,
        purchaseItem,
        equipItem,
        getEquippedAvatar,
        purchaseSticker,
        getGradeParam,
        getPracticeParam,
        computeMasteryStars,
        computeMasteryRank,
        computeExplorerRank,
        getMasteryRanks,
        resetProfile
    };
})(typeof window !== 'undefined' ? window : globalThis);
