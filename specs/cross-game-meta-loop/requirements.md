# Requirements — Cross-Game Meta-Loop

- **Slug:** `cross-game-meta-loop`
- **Status:** `Approved`
- **Tracking:** `TASKS.md` (`META-1`) / Linear (`FEN-30`)

## Goal

Connect all 8 Grade 3–5 arcade games into a cohesive daily and long-term progression loop—via Daily Quests, an Explorer Rank (Arcade Passport), cross-game Milestone Badges, and a Hub Avatar & Collectible Sticker Album star sink—while preserving zero-build `file://` compatibility and per-profile isolation.

## Functional Requirements

- **REQ-1 (Daily Quest Generation & Persistence):** `shared/profile.js` stores per-profile `dailyQuests` keyed by `getLocalDateKey()`. Each local day generates 3 deterministic-per-profile quests: (1) an ELA/Typing quest (`plane`, `dino`, `word_quest`), (2) a Math quest (`astro_math`, `fraction_dash`, `life_math`), and (3) a Science/History, Accuracy, or Smart Review quest (`science_explorer`, `castle_siege`, `>= 85%` accuracy, or `?practice=missed` only when supported games `plane`, `word_quest`, `science_explorer`, `castle_siege` have `>= 3` missed items). Quests reset cleanly when the local date changes.
- **REQ-2 (Quest Evaluation, Star Rewards & Anti-Homework Guardrails):** `ArcadeProfile.recordSession()` automatically evaluates active daily quests on single valid runs (`completed === true` and `attempts > 0`; zero-attempt runs and defeats do not advance quests). Each completed quest awards `+2` bonus Stars once per day; completing all 3 quests in the same day awards a `+3` Daily Bonus chest and increments `questsCompleted`. Daily Quests stay optional (never lock games), low-accuracy/defeat runs never subtract Stars or downgrade Mastery Medals, and `streak` includes a 1-day weekly grace freeze so missing 1 day does not reset the streak.
- **REQ-3 (Hub Hero Spotlight & Smart Review Flow):** `index.html` displays a **Hero Spotlight** banner (`FEN-31` Variant B) above the 8-game grid: a single primary "Up Next" CTA card (auto-picking the next incomplete daily quest, or Smart Review / Daily Chest complete state) paired with a 3-dot Quest Progress Meter, expandable all-3 quest drawer, and a `Smart Review (N)` launch link whenever supported games (`plane`, `word_quest`, `science_explorer`, `castle_siege`) have `missedLog` items (routing to the highest-missed supported game). When a Grade (`3`, `4`, or `5`) filter is active, mission and Smart Review links pass `?grade=<activeGrade>` and game cards highlight the active grade's mastery pip.
- **REQ-4 (Explorer Rank / Arcade Passport):** `ArcadeProfile` computes a unified Explorer XP and Rank tier (`Rookie Cadet`, `Star Explorer`, `Galactic Scholar`, `Master Architect`, `Arcade Legend`) from grade mastery medals (`Bronze=1`, `Silver=2`, `Gold=3` across 24 game-grade slots), unlocked badges, and completed daily quests. The Hub header and Parent/Teacher Progress Report modal display the current rank badge and progress bar toward the next tier.
- **REQ-5 (Hub Avatar & Collectible Sticker Album Star Sink):** Extend `shared/profile.js` and the Hub Star Shop (`index.html`) with Hub-equippable Profile Avatars (shown next to the active student name) and a Collectible Sticker Album (16–20 LAUSD Grade 3–5 themed stickers purchasable with Stars and viewable in a Sticker Album / Trophy modal).
- **REQ-6 (Cross-Game Milestone Badges):** Extend `BADGE_CATALOG` in `shared/profile.js` with cross-game milestone badges—`all_rounder` (complete a valid run in all 8 games), `daily_hero` (complete all 3 daily quests in one day), `streak_7` (7-day play streak), and `mastery_8` (earn 8+ grade mastery medals)—evaluated inside `recordSession()`.
- **REQ-7 (Backward Compatibility & Verification):** Existing student profiles normalize cleanly in `normalizeProfile()` with zero data loss; all new state round-trips through JSON export/import; and the entire repo passes `node scripts/check-all.js` and runs cleanly over `file://`.

## Non-Goals (Out of Scope)

- No backend server, cloud sync, or multi-student leaderboard (`ARCH-4`).
- No randomized loot-box / gacha mechanics or real-money purchases.
- No changes to individual game core gameplay loops (evaluation hooks live centrally in `ArcadeProfile.recordSession()`).
- No un-scoped global `localStorage` keys.

## Open Questions

- None.
