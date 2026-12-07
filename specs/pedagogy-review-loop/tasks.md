# Tasks — Pedagogy & Review Loop

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Done`

## Implementation Checklist

- [x] **Task 1 (`REQ-3`):** Update `shared/profile.js` to support rich `{ item, key, answer }` entries in `logMissedItems()` (backward-compatible with strings) and export `getMissedItems(gameId)`, `clearMissedItem(gameId, keyOrItem)`, and `getPracticeParam()`.
- [x] **Task 2 (`REQ-1`, `REQ-2`, `REQ-4`):** Update `games/word-quest/game.js` and `games/science-explorer/game.js` to hold wrong-answer explanations (`Next →` button / `Space` / `Enter` + 5s fallback), format Game Over missed pills as `term — answer`, and support `?practice=missed` priority queue + clear-on-mastery.
- [x] **Task 3 (`REQ-1`, `REQ-2`):** Update `games/life-math/game.js` and `games/fraction-dash/game.js` to hold wrong-answer explanations (`Next →` button / `Space` / `Enter` + 5s fallback) and format Game Over missed pills as `term — answer`.
- [x] **Task 4 (`REQ-2`, `REQ-4`):** Update `games/plane-game/game.js`, `games/castle-siege/game.js`, `games/astro-math/game.js`, and `games/dino-game/game.js` so all Game Over missed pills show `term — answer/definition`, and add `?practice=missed` + clear-on-mastery to `plane-game` and `castle-siege`.
- [x] **Task 5 (`REQ-5`):** Update `index.html` with a compact Hub **🎯 Practice Missed Items** launcher banner (when `missedLog` is non-empty) and per-game Practice buttons inside the Parent/Teacher Report modal.
- [x] **Task 6:** Run `node scripts/check-all.js`, test `shared/profile.js` missed-item helpers via Node, audit `REQ-1`–`REQ-5`, update spec status to `Done`, and release `v1.3.0` to `CHANGELOG.md` & `TASKS.md`.
