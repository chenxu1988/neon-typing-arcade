# Requirements — Onboarding, Mastery Ranks & Gameplay Juice (v1.4.0)

- **Slug:** `onboarding-mastery-juice`
- **Status:** `Done`
- **Tracking:** `TASKS.md` (`T7.7`, `T7.12`) / Linear (`—`)

## Goal

Make every game immediately self-explanatory on its start screen, reward students with per-grade Mastery Ranks (`Bronze` / `Silver` / `Gold`) across the Arcade Hub, and elevate gameplay and audio polish across `word-quest`, `science-explorer`, `dino-game`, and `shared/audio.js`.

## Functional Requirements

### Onboarding & Grade Mastery (`T7.7`)
- **REQ-1 (Start-Screen Onboarding Strip):** Add a compact, consistent 1-line **Goal + Key-badge** strip (styled in `shared/ui.css`, e.g., `[1–4] Answer` `[Enter] Submit` `[Tab] Switch` `[Esc] Pause`) to all 8 game start screens (`plane-game`, `dino-game`, `astro-math`, `word-quest`, `fraction-dash`, `science-explorer`, `life-math`, `castle-siege`), tailored to each game's exact controls.
- **REQ-2 (Per-Grade Mastery Ranks):** Extend `shared/profile.js` (`recordSession({ grade, ... })` + `getMasteryRanks(gameId)`) to track best accuracy/rank per `(gameId, grade)` (`Bronze` >= 70%, `Silver` >= 85%, `Gold` >= 95% on completed runs with `attempts > 0`, never downgrading an earned rank). Pass active `grade` from all 8 games on `recordSession()`, and render compact `G3 / G4 / G5` rank medals (`🥉`/`🥈`/`🥇`) on every game card in `index.html` and in the Parent/Teacher Report modal.

### Gameplay & Audio Polish (`T7.12`)
- **REQ-3 (Active Word Quest Relics):** Make earned Relics in `games/word-quest/game.js` spendable during gameplay via two buttons in the HUD/card: **🔮 50/50 Hint (1 Relic)** (eliminates 2 wrong choices on the current question) and **🛡️ Bridge Shield (1 Relic)** (protects the next wrong answer from breaking streak or costing a step). Reset/clear cleanly on `returnToMenu()` and `startGame()`.
- **REQ-4 (Science Explorer Discovery Journal & Question-Matched SVGs):** Add a toggleable **📘 Discovery Journal** modal/drawer in `games/science-explorer/` showing concepts the player has mastered (persisted per player via `ArcadeProfile.getGameData('science_explorer')`), and ensure SVG diagrams highlight or adapt visually to the active question's topic/concept without spoiling the answer.
- **REQ-5 (Dino Game Streak Juice & G4–G5 Key Hints):** Add a visible typing streak counter (`🔥 Streak`) with milestone popups (`10!`, `25!`, `50!`) and subtle speed/sparkle juice in `games/dino-game/game.js`, and enable the Shift/punctuation key-cue helper for Grade 4 and Grade 5 sentences (not just Grade 3).
- **REQ-6 (Audio Toggle Persistence & TTS BGM Ducking):** Update `shared/audio.js` (`BaseSoundManager`) to persist user audio preferences (`soundEnabled`, `bgmEnabled`, `voiceEnabled`) via `ArcadeProfile` (or shared preference storage) so toggling Music/Voice/Sound sticks across games and reloads, and automatically duck BGM gain (e.g., to ~25%) while `speakText()` is speaking, restoring smoothly when TTS finishes or `stopSpeech()` runs.

## Non-Goals (Out of Scope)

- Replacing `shared/game-shell.js` (`ARCH-2`) or migrating games to a new state machine.
- Adding new games (`TRIAGE-11`, `TRIAGE-12`, `TRIAGE-13`).
- Adding new curriculum questions or changing `db/*.js` schemas.

## Open Questions

- None.
