# Design — Pedagogy & Review Loop

- **Spec:** `./requirements.md`
- **Status:** `Done`

## Architecture Overview

Extends the existing zero-build vanilla runtime (`shared/profile.js`, `index.html`, and game loops under `games/*/`) with three coordinated upgrades:
1. **Self-Paced Wrong-Answer Explanations (`REQ-1`):** A shared pattern in `word-quest`, `science-explorer`, `life-math`, and `fraction-dash` that appends a crisp `Next Question →` button inside the feedback area on incorrect answers, binds `Enter`/`Space` to advance immediately, and uses a generous 5000ms fallback timer that pauses/resumes/clears cleanly alongside existing transition timers.
2. **Rich Game Over Missed Pills (`REQ-2`):** Every game formats missed items as `term — answer/definition` (e.g., `7 × 8 — 56`, `enormous — Very huge`, `Evaporation — Water vapor rising`, `Mercury — Closest planet to the Sun`, `3/4 ? 5/6 — 3/4 < 5/6`, `word — 1-line definition`) for both the End modal pills and `ArcadeProfile.recordSession({ missedItems })`.
3. **Closed-Loop `missedLog` Practice (`REQ-3`, `REQ-4`, `REQ-5`):** Adds `getMissedItems(gameId)`, `clearMissedItem(gameId, keyOrItem)`, and `getPracticeParam()` to `shared/profile.js`; wires `?practice=missed` priority queues + clear-on-mastery into the 4 bank-driven games (`plane-game`, `word-quest`, `science-explorer`, `castle-siege`); and adds a Hub **🎯 Practice Missed Items** launcher in `index.html` (both as a compact Hub strip when `missedLog` has practiceable items and inside the Parent/Teacher Report modal).

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `shared/profile.js` | Modify | Extend `logMissedItems()` to accept string or `{ item, key, answer }` entries; add `getMissedItems(gameId)`, `clearMissedItem(gameId, itemOrKey)`, and `getPracticeParam()` |
| `games/word-quest/game.js` | Modify | Hold wrong-answer feedback with `Next →` / `Space` / `Enter` + 5s fallback (`REQ-1`); rich `key — answer` missed pills (`REQ-2`); `?practice=missed` queue priority + clear-on-mastery (`REQ-4`) |
| `games/science-explorer/game.js` | Modify | Hold wrong-answer feedback with `Next →` / `Space` / `Enter` + 5s fallback (`REQ-1`); rich `key — answer` missed pills (`REQ-2`); `?practice=missed` queue priority + clear-on-mastery (`REQ-4`) |
| `games/life-math/game.js` | Modify | Hold wrong-answer feedback with `Next →` / `Space` / `Enter` + 5s fallback (`REQ-1`); rich `prompt — answer` missed pills (`REQ-2`) |
| `games/fraction-dash/game.js` | Modify | Hold wrong-answer feedback with `Next →` / `Space` / `Enter` + 5s fallback (`REQ-1`); rich `order — answer` missed pills (`REQ-2`) |
| `games/plane-game/game.js` | Modify | Ensure all Game Over missed pills display `word — definition` (`REQ-2`); support `?practice=missed` drill prioritizing missed `plane` words and clearing mastered words (`REQ-4`) |
| `games/castle-siege/game.js` | Modify | Display `prompt/topic — answer` on Game Over missed pills (`REQ-2`); support `?practice=missed` queue priority + clear-on-mastery (`REQ-4`) |
| `games/astro-math/game.js` | Modify | Display `equation — answer` (e.g. `7 × 8 — 56`) on Game Over missed pills (`REQ-2`) |
| `games/dino-game/game.js` | Modify | Display `word — definition` (using `db/ela-words.js` if available, or `Practice: word`) on Game Over missed pills (`REQ-2`) |
| `index.html` | Modify | Add compact Hub **🎯 Practice Missed Items** launcher banner + per-game launch buttons in Parent/Teacher Report modal linking to `games/<slug>/index.html?practice=missed` (`REQ-5`) |

## Data & State Model

- **Persistent state (`shared/profile.js` -> `profile.missedLog`):**
  - Existing format: `{ item: string, game: string, count: number, lastSeen: ISOString }`.
  - Extended format (backward-compatible): `{ item: string, key?: string, answer?: string, game: string, count: number, lastSeen: ISOString }`.
  - `logMissedItems()` normalizes both strings (`"term — answer"` or `"word"`) and objects (`{ item, key, answer }`), deduplicating by `${gameId}::${key || item}` so legacy entries still match cleanly.
  - `clearMissedItem(gameId, keyOrItem)` removes matching entries (matching `entry.key`, `entry.item`, or prefix before ` — `) and persists the profile.
- **Runtime state (per game):**
  - Wrong-answer hold state (`awaitingNext` / `nextBtn`) uses the existing managed `nextQuestionTimer` / `nextChallengeTimer` / `nextOrderTimer` with `delayMs = 5000` so `togglePause()` automatically pauses and resumes the 5s fallback countdown, and clicking `Next →` or pressing `Enter`/`Space` clears the timer and advances immediately.
  - `?practice=missed` mode sets a `practiceMissedMode = true` flag on initial load (never clobbering manual mode/grade picks later), shows a subtle `🎯 Practice Missed Items` banner on the start screen, prioritizes matching `missedLog` items at the front of the queue, and calls `ArcadeProfile.clearMissedItem(gameId, key)` on correct answers.
- **Cleanup invariants:**
  - `togglePause()`, `returnToMenu()`, `startGame()`, and end-screen transitions clear all pending `Next` timers, reset `awaitingNext = false`, and call `stopSpeech()`.
  - Keyboard handlers (`Space`/`Enter`) for advancing wrong-answer explanations only fire when `gameActive && !gamePaused && awaitingNext`, never interfering with typing, choice buttons, or modals.

## Verification Plan

- Syntax & repository parity checks: `node scripts/check-all.js`
- Unit/smoke verification via Node VM on `shared/profile.js` (`recordSession`, `getMissedItems`, `clearMissedItem`, legacy string compatibility).
- Requirement audit: verify `REQ-1` through `REQ-5` across all touched games and `index.html`.

## Arcade Parity Checklist

- [x] Works via `file://` (no ES module CORS issues, no build step)
- [x] Strict grade isolation (Grade 3 / 4 / 5 pools never leak or fall back across grades; `?practice=missed` only pulls items recorded in the active player's `missedLog`)
- [x] Shared HUD parity (`🏠 Hub`, `⏸️ Pause`, audio/TTS toggles)
- [x] `Esc` pauses/resumes safely and Pause/End modals include `MAIN MENU`
- [x] `togglePause()`, `returnToMenu()`, and game-over clear pending `setTimeout`/`setInterval` handles and call `stopSpeech()`
- [x] Keyboard shortcuts (`1–4`, `Enter`, `Space`, `Esc`) work cleanly with no leaked event listeners
- [x] Respects `?grade=3|4|5` and `?practice=missed` deep-links on initial load
- [x] Integrates `shared/audio.js` and `shared/profile.js`
- [x] Passes `node scripts/check-all.js`
