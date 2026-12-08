# Tasks — Onboarding, Mastery Ranks & Gameplay Juice (v1.4.0)

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Done`

## Implementation Checklist

- [x] **Task 1 (`REQ-1`, `REQ-2`, `REQ-6`):** Update `shared/ui.css` (`.onboarding-strip`, `.key-badge`, `.mastery-row`, `.mastery-chip`), `shared/profile.js` (per-grade `mastery` tracking + `getMasteryRanks(gameId)`), and `shared/audio.js` (`ChiptuneSequencer` master gain + TTS ducking + `ArcadeProfile`-backed audio toggle persistence).
- [x] **Task 2 (`REQ-1`, `REQ-2`, `REQ-3`, `REQ-4`, `REQ-5`):** Implement `T7.12` gameplay upgrades + `T7.7` onboarding strip & `grade` mastery reporting in `games/word-quest/` (active 50/50 & Shield relics), `games/science-explorer/` (Discovery Journal + question-matched SVG cues), and `games/dino-game/` (typing streak juice + G4–G5 key hints).
- [x] **Task 3 (`REQ-1`, `REQ-2`, `REQ-6`):** Add `.onboarding-strip` to the remaining 5 start screens (`plane-game`, `astro-math`, `fraction-dash`, `life-math`, `castle-siege`), pass active `grade` into `recordSession()`, and sync persisted audio toggles on load/toggle.
- [x] **Task 4 (`REQ-2`):** Update `index.html` to display `G3 / G4 / G5` Mastery Rank medals (`🥉`/`🥈`/`🥇`) on all 8 Hub game cards and in the Parent/Teacher Report modal.
- [x] **Task 5:** Run `node scripts/check-all.js`, smoke-test `shared/profile.js` mastery ranks & `shared/audio.js` ducking/prefs via Node, audit `REQ-1`–`REQ-6`, mark spec `Done`, and release `v1.4.0` to `CHANGELOG.md` & `TASKS.md`.
