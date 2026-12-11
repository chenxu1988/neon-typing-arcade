# Design — Cross-Game Meta-Loop

- **Spec:** `./requirements.md` | Linear: `FEN-30`
- **Status:** `Approved`

## Architecture Overview

All cross-game progression logic lives centrally in `shared/profile.js` (`ArcadeProfile` IIFE) and renders in `index.html` (Arcade Hub), preserving zero-build `file://` compatibility, per-profile `localStorage` isolation, and zero changes to individual game loops.

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `shared/profile.js` | Modify | Daily Quest generator/evaluator, Explorer Rank XP calculator, Hub Avatars (`SHOP_ITEMS`), `STICKER_CATALOG` + `purchaseSticker()`, 4 milestone badges, `normalizeProfile()` |
| `shared/ui.css` | Modify | Shared utility styles for progress bar, quest cards, and sticker grid |
| `index.html` | Modify | Hub Rank pill & equipped avatar in profile bar, Hero Spotlight ("Up Next" CTA + 3-dot quest meter/drawer + Smart Review link), Sticker Album modal, Star Shop avatar section, Parent Report rank/quest stats |
| `TASKS.md` | Modify | Link `specs/cross-game-meta-loop/` under tracked work |

## Data & State Model

### Persistent State (`ArcadeProfile` per-user object)

Added fields in `createDefaultProfile()` and `normalizeProfile()`:
- `equipped.avatar`: `string | null` (ID of equipped Hub Avatar from `SHOP_ITEMS` with `category: 'avatar'`).
- `stickers`: `string[]` (unlocked sticker IDs from `STICKER_CATALOG`).
- `questsCompleted`: `number` (lifetime count of completed daily quests).
- `streak`: `{ count, lastDate, graceWeek }` (1-day weekly grace freeze: if gap is 2 days and `graceWeek !== currentISOWeek`, keep streak alive and record `graceWeek`).
- `dailyQuests`: `{ date: string | null, quests: Array<{ id, slot, title, desc, targetGame, minAcc, reward, done }>, bonusClaimed: boolean }`.

### Daily Quest Engine (`shared/profile.js`)

- `ensureDailyQuests(profile, userName)` checks `profile.dailyQuests.date === getLocalDateKey()`. On mismatch, deterministically selects 3 quests using a simple string hash of `userName + ':' + dateKey`:
  - **Slot 0 (ELA & Typing):** e.g. `plane` run, `dino` run, `word_quest` run, or any ELA game with `>= 85%` accuracy.
  - **Slot 1 (Math):** e.g. `astro_math` run, `fraction_dash` run, `life_math` run, or any Math game with `>= 85%` accuracy.
  - **Slot 2 (STEM / History / Mastery / Smart Review):** `science_explorer` run, `castle_siege` run, `>= 95%` accuracy in any game, or `?practice=missed` Smart Review when `SMART_REVIEW_GAMES` (`plane`, `word_quest`, `science_explorer`, `castle_siege`) have `>= 3` missed items.
- `getSmartReviewTarget()` inspects `profile.missedLog` filtered to `SMART_REVIEW_GAMES` and returns `{ gameId, count, total }` for the highest-missed supported game (or `null` when empty).
- Inside `recordSession()` (only when `validRun === true`, i.e., `completed && attempts > 0`):
  - Evaluates each incomplete quest against `{ gameId, effectiveAcc }`.
  - Marks matching quest `done = true`, adds `+2` Stars (`questStarsEarned`), and increments `profile.questsCompleted += 1`.
  - If all 3 quests are `done` and `!dailyQuests.bonusClaimed`, sets `bonusClaimed = true`, adds `+3` Stars, and unlocks `daily_hero` badge.
  - Returns `{ starsEarned, questStarsEarned, completedQuests, newlyUnlocked, profile }` (backward-compatible with all 8 games).

### Explorer Rank (`computeExplorerRank(profile)`)

- **XP formula:**
  - Mastery medals: `bronze = 10`, `silver = 20`, `gold = 30` across all `profile.mastery[game][grade]` entries.
  - Badges: `profile.badges.length * 15`.
  - Daily Quests: `(profile.questsCompleted || 0) * 10`.
  - Sessions: `(profile.sessions.count || 0) * 2`.
- **Tiers:**
  - `0–79`: `Rookie Cadet` (`🚀`)
  - `80–199`: `Star Explorer` (`🌟`)
  - `200–399`: `Galactic Scholar` (`🔭`)
  - `400–699`: `Master Architect` (`🏛️`)
  - `700+`: `Arcade Legend` (`👑`)

### Hub Avatars, Sticker Album & Milestone Badges

- **Hub Avatars (`SHOP_ITEMS`):** 6 items with `category: 'avatar'` (`cost: 4–10` Stars), bought and equipped via existing `purchaseItem()` / `equipItem()`.
- **Sticker Album (`STICKER_CATALOG` + `purchaseSticker(stickerId)`):** 16 Grade 3–5 themed stickers (`cost: 3–5` Stars each) stored in `profile.stickers`.
- **Milestone Badges (`BADGE_CATALOG`):**
  - `all_rounder`: Valid run in all 8 games (`plane`, `dino`, `astro_math`, `word_quest`, `fraction_dash`, `science_explorer`, `life_math`, `castle_siege`).
  - `daily_hero`: Complete all 3 Daily Quests in one day.
  - `streak_7`: `profile.streak.count >= 7`.
  - `mastery_8`: 8+ earned grade mastery medals across `profile.mastery`.

## Cleanup & Compatibility Invariants

- Zero direct `localStorage` usage in `index.html` (all reads/writes via `ArcadeProfile`).
- `normalizeProfile()` preserves existing profiles with missing new keys and survives `exportProfileJSON()` / `importProfileJSON()`.
- No changes required to `games/<slug>/` files; existing games continue calling `ArcadeProfile.recordSession(...)` unchanged.

## Verification Plan

- Syntax & parity checks: `node scripts/check-all.js` (covers `node --check`, `validate-db.js`, relative paths, and zero direct `localStorage` in `index.html`).
- Unit/smoke check via Node script or browser console against `shared/profile.js`: verify `normalizeProfile()`, `getDailyQuests()`, `recordSession()` quest completion + star rewards, `computeExplorerRank()`, `purchaseSticker()`, and JSON export/import round-trip.
- Manual Hub check (`index.html`): verify Daily Quest Board, Rank pill, Avatar display, Sticker Album modal, Star Shop, and Parent Report modal.
