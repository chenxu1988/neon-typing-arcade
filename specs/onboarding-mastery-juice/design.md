# Design — Onboarding, Mastery Ranks & Gameplay Juice (v1.4.0)

- **Spec:** `./requirements.md`
- **Status:** `Done`

## Architecture Overview

Extends the shared runtime (`shared/ui.css`, `shared/profile.js`, `shared/audio.js`), the Arcade Hub (`index.html`), and individual games while preserving zero-build `file://` compatibility and strict `ArcadeProfile` storage boundaries:
1. **Shared Onboarding Strip (`REQ-1`):** A reusable `.onboarding-strip` + `<kbd class="key-badge">` component in `shared/ui.css`, added to all 8 start screens with each game's exact 1-line goal and keyboard badges.
2. **Per-Grade Mastery Ranks (`REQ-2`):** Stored per player under `profile.mastery[gameId][grade]` (`'bronze' | 'silver' | 'gold'`, monotonic upgrade only on completed runs with `attempts > 0`). All 8 games pass `grade` into `ArcadeProfile.recordSession()`, and `index.html` renders compact `G3 / G4 / G5` rank chips on every game card and in the Parent/Teacher Report modal.
3. **Word Quest Active Relics (`REQ-3`):** Two action buttons in `games/word-quest/` (`🔮 50/50 Hint (1)` and `🛡️ Shield (1)`) spend earned `relics` during gameplay (`50/50` hides 2 wrong choices on the active question; `Shield` absorbs the next wrong answer without breaking streak or losing a bridge step).
4. **Science Explorer Discovery Journal & Question-Matched SVGs (`REQ-4`):** Persists mastered science concepts (`{ key, topic, explain }`) per player via `ArcadeProfile.getGameData('science_explorer')`, displays them in a toggleable **📘 Discovery Journal** modal, and enhances `renderDiagram(topic, q)` to visually highlight the active sub-theme (e.g., phase, orbit, circuit state, or ecosystem role banner) without spoiling the answer.
5. **Dino Game Streak Juice & G4–G5 Key Hints (`REQ-5`):** Adds a live `🔥 Streak` HUD stat and milestone floating popups (`10!`, `25!`, `50!`) on consecutive accurate keystrokes, plus enables the Shift/punctuation `#key-cue` helper across Grades 3, 4, and 5.
6. **Audio Persistence & TTS BGM Ducking (`REQ-6`):** Routes `ChiptuneSequencer` output through a master `GainNode` with `setDucking(active)` (`1.0 -> 0.25` during `speakText()` and restored on `onend`/`onerror`/`stopSpeech()`). `BaseSoundManager` loads and saves `{ soundEnabled, bgmEnabled, voiceEnabled }` through `ArcadeProfile.getGameData('audioPrefs')` / `setGameData('audioPrefs')` (no direct `localStorage` access) and syncs toggle button labels on load.

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `shared/ui.css` | Modify | Add `.onboarding-strip`, `.key-badge`, `.mastery-row`, `.mastery-chip` shared tokens |
| `shared/profile.js` | Modify | Add `profile.mastery` normalization, `computeMasteryRank(acc, completed, attempts)`, `getMasteryRanks(gameId)`, and `grade` handling in `recordSession()` |
| `shared/audio.js` | Modify | Add `ChiptuneSequencer` master `GainNode` + `setDucking()`, wire TTS `onstart`/`onend`/`onerror` & `stopSpeech()` ducking, and persist audio toggles via `ArcadeProfile` |
| `index.html` | Modify | Render `G3 / G4 / G5` Mastery Rank chips (`🥉`/`🥈`/`🥇`) on all 8 game cards and in Parent/Teacher Report |
| `games/*/index.html` (all 8) | Modify | Add `.onboarding-strip` (Goal + key badges) on start screens; add Relic buttons in `word-quest`, Journal button/modal in `science-explorer`, Streak HUD stat in `dino-game` |
| `games/*/game.js` (all 8) | Modify | Pass active `grade` into `ArcadeProfile.recordSession()`; persist audio toggles via `sounds.saveAudioPrefs()`; implement active Relics (`word-quest`), Discovery Journal + SVG cues (`science-explorer`), and streak juice + G4–G5 key hints (`dino-game`) |

## Data & State Model

- **Persistent state (`shared/profile.js`):**
  - `profile.mastery`: `{ [gameId]: { '3'?: 'bronze'|'silver'|'gold', '4'?: ..., '5'?: ... } }` — rank order `none(0) < bronze(1, >=70%) < silver(2, >=85%) < gold(3, >=95%)`, never downgraded.
  - `profile.gameData.audioPrefs`: `{ soundEnabled: boolean, bgmEnabled: boolean, voiceEnabled: boolean }`.
  - `profile.gameData.science_explorer`: `{ discovered: Array<{ key, topic, explain }> }`.
- **Cleanup invariants:**
  - `word-quest`: `startGame()`, `returnToMenu()`, and end-screen reset `shieldActive = false` and `fiftyFiftyUsedThisQ = false`.
  - `science-explorer`: `togglePause()` / `returnToMenu()` close the Discovery Journal modal cleanly.
  - `dino-game`: `startGame()` and `returnToMenu()` reset `keyStreak = 0` and clear milestone popups.
  - `shared/audio.js`: `stopSpeech()` always calls `bgmController.setDucking(false)` so BGM never gets stuck ducked on pause or exit.

## Verification Plan

- Run `node scripts/check-all.js` (zero syntax errors, zero direct `localStorage` leaks, 8 games parity & path checks, DB checks).
- Run Node VM smoke tests for `shared/profile.js` mastery rank upgrades (never downgrades, gated on `completed && attempts > 0`) and `shared/audio.js` preference persistence & ducking hooks.
- Audit `REQ-1`–`REQ-6` against the diff.

## Arcade Parity Checklist

- [x] Works via `file://` (no ES module CORS issues, no build step)
- [x] Strict grade isolation (`grade` recorded per run, never mixed)
- [x] Shared HUD parity (`🏠 Hub`, `⏸️ Pause`, persisted audio/TTS toggles)
- [x] `Esc` pauses/resumes safely and Pause/End modals include `MAIN MENU`
- [x] `togglePause()`, `returnToMenu()`, and game-over clear timers, restore BGM ducking, and call `stopSpeech()`
- [x] Keyboard shortcuts documented accurately in each game's `.onboarding-strip`
- [x] Respects `?grade=3|4|5` and `?practice=missed` deep-links
- [x] Integrates `shared/audio.js` and `shared/profile.js` (zero direct `localStorage` calls)
- [x] Passes `node scripts/check-all.js`
