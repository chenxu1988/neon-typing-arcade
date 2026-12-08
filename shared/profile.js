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
        { id: 'streak_3', icon: '🔥', name: '3-Day Streak', desc: 'Play on 3 consecutive days' }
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
        { id: 'castle_dragon', category: 'castle', icon: '🐉', name: 'Dragon Banner', cost: 7 }
    ];

    function getLocalDateKey(date = new Date()) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function createDefaultProfile() {
        return {
            stars: 0,
            badges: [],
            unlocks: [],
            equipped: { plane: null, dino: null, explorer: null, pizza: null, astro: null, science: null, life: null, castle: null },
            streak: { count: 0, lastPlayDate: null },
            sessions: { count: 0, lastPlayedAt: null },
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
            streak: { count: 0, lastPlayDate: null, ...(parsed.streak || {}) },
            sessions: { count: 0, lastPlayedAt: null, ...(parsed.sessions || {}) },
            equipped: { plane: null, dino: null, explorer: null, pizza: null, astro: null, science: null, life: null, castle: null, ...(parsed.equipped || {}) },
            games: parsed.games || {},
            gameData: (parsed.gameData && typeof parsed.gameData === 'object') ? parsed.gameData : {},
            mastery: (parsed.mastery && typeof parsed.mastery === 'object') ? parsed.mastery : {},
            badges: Array.isArray(parsed.badges) ? parsed.badges : [],
            unlocks: Array.isArray(parsed.unlocks) ? parsed.unlocks : [],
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

    function updateStreak(profile) {
        const today = getLocalDateKey();
        const last = profile.streak.lastPlayDate;
        if (last === today) return false;

        if (last) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayKey = getLocalDateKey(yesterday);
            profile.streak.count = (last === yesterdayKey) ? profile.streak.count + 1 : 1;
        } else {
            profile.streak.count = 1;
        }
        profile.streak.lastPlayDate = today;

        if (profile.streak.count >= 3 && !profile.badges.includes('streak_3')) {
            profile.badges.push('streak_3');
            return true;
        }
        return false;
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

    const MASTERY_ORDER = { bronze: 1, silver: 2, gold: 3 };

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
            attempts = null
        } = options;

        const hasAttempts = attempts === null ? true : Number(attempts) > 0;
        const validRun = Boolean(completed) && hasAttempts;
        const effectiveAcc = hasAttempts ? Math.max(0, Math.min(100, Number(accuracy) || 0)) : 0;

        const profile = loadProfile();
        const streakBadgeUnlocked = updateStreak(profile);

        profile.sessions.count += 1;
        profile.sessions.lastPlayedAt = new Date().toISOString();

        const starsEarned = computeMasteryStars(effectiveAcc, validRun, attempts);
        profile.stars += starsEarned;

        const prevGame = profile.games[gameId] || { plays: 0, bestScore: 0, bestWpm: 0, bestAcc: 0 };
        profile.games[gameId] = {
            plays: prevGame.plays + 1,
            bestScore: Math.max(prevGame.bestScore, score),
            bestWpm: Math.max(prevGame.bestWpm, wpm),
            bestAcc: Math.max(prevGame.bestAcc, hasAttempts ? effectiveAcc : 0)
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

        const newlyUnlocked = [];
        if (streakBadgeUnlocked) newlyUnlocked.push('streak_3');
        if (validRun && badgeId && unlockBadgeInProfile(profile, badgeId)) newlyUnlocked.push(badgeId);
        if (validRun && effectiveAcc >= 95 && unlockBadgeInProfile(profile, 'sharp_shooter')) newlyUnlocked.push('sharp_shooter');
        if (bossDefeated && hasAttempts && unlockBadgeInProfile(profile, 'boss_slayer')) newlyUnlocked.push('boss_slayer');

        logMissedItems(profile, gameId, missedItems);
        saveProfile(profile);

        return { starsEarned, newlyUnlocked, profile };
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
        loadProfile,
        saveProfile,
        getActiveUser,
        listUsers,
        switchUser,
        exportProfileJSON,
        importProfileJSON,
        recordSession,
        getMissedItems,
        clearMissedItem,
        getGameData,
        setGameData,
        awardStars,
        unlockBadge,
        purchaseItem,
        equipItem,
        getGradeParam,
        getPracticeParam,
        computeMasteryStars,
        computeMasteryRank,
        getMasteryRanks,
        resetProfile
    };
})(window);
