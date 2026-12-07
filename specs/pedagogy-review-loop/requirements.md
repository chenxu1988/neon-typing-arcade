# Requirements — Pedagogy & Review Loop

- **Slug:** `pedagogy-review-loop`
- **Status:** `Done`
- **Tracking:** `TASKS.md` (`T7.11`) / Linear (`—`)

## Goal

Turn wrong answers into real learning moments across the Arcade by letting students read conceptual explanations at their own pace, showing concrete answers/definitions on every Game Over review pill, and closing the loop with a Hub "Practice Missed Items" launcher backed by `profile.missedLog`.

## Functional Requirements

- **REQ-1 (Hold Wrong-Answer Explanations):** In `word-quest`, `science-explorer`, `life-math`, and `fraction-dash`, when a student answers incorrectly (or times out on an order), keep the conceptual explanation visible until the student clicks a **Next Question →** button (or presses `Enter` / `Space`), OR auto-advance only after a generous **5-second** fallback timer (cancelable by clicking Next/pressing Space, and cleanly paused/cleared on `togglePause()`, restart, and `returnToMenu()`). Correct answers continue to auto-advance briskly.
- **REQ-2 (Rich Game Over Missed Pills):** On every game's End / Game Over screen (`plane-game`, `dino-game`, `astro-math`, `word-quest`, `fraction-dash`, `science-explorer`, `life-math`, `castle-siege`), each missed-item pill must display `term — answer/definition` (not just a bare word, equation, or topic key) so students and parents immediately see the correct answer or meaning.
- **REQ-3 (Missed-Item Storage Contract in `shared/profile.js`):** Extend `ArcadeProfile.recordSession()` and `missedLog` (backward-compatible with existing string entries in `localStorage`) so missed items store `{ gameId, item, answer, timestamp }` (or normalize legacy string items safely) and expose helpers `getMissedItems(gameId?)` and `clearMissedItem(gameId, item)` for games and the Hub.
- **REQ-4 (In-Game Missed-Item Practice Mode via `?practice=missed`):** Support a `?practice=missed` URL parameter (combinable with `?grade=`) in `plane-game`, `word-quest`, `science-explorer`, and `castle-siege` (the 4 bank-driven games) so launching in missed-practice mode prioritizes questions/words from `profile.missedLog` for that game, and removes an item from `missedLog` once answered correctly.
- **REQ-5 (Hub "Practice Missed Items" Launcher):** In `index.html` (both in the Parent/Teacher Report modal's Missed Items section and as a compact Hub banner/button when `missedLog.length > 0`), show a **🎯 Practice Missed Items** launcher grouped by game that deep-links directly into the corresponding game with `?practice=missed`.

## Non-Goals (Out of Scope)

- Full spaced-repetition scheduling algorithms (SM-2/Leitner box intervals) — simple priority queue + remove-on-mastery is sufficient for v1.3.0.
- Changing procedural math/fraction games (`astro-math`, `life-math`, `fraction-dash`) to replay exact historical equations from `missedLog` (they still record rich `term — answer` entries to `missedLog` and display them on Game Over and in the Parent Report).
- Modifying `shared/game-shell.js` (`ARCH-2`, tracked separately).

## Open Questions

- None (all requirements align with `PLAT-3`, `PLAT-5`, and `PLAT-8`).
