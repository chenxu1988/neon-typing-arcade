# Platform Design — LAUSD Grade 3+ Educational Arcade

- **Requirements:** `./requirements.md`
- **Tasks:** `./tasks.md`
- **Status:** `Active`

## Repository Architecture

```text
index.html                              # Arcade Hub (filters, Star Shop, Profiles, Parent Report)
requirements.md / design.md / tasks.md  # Platform-level spec & backlog
shared/                                 # Shared vanilla runtime modules
  audio.js                              #   SoundManager, ChiptuneSequencer, speakText/stopSpeech
  profile.js                            #   ArcadeProfile storage facade (stars, badges, cosmetics)
  ui.css                                #   Shared HUD pills, modals, responsive tokens
db/                                     # Curriculum banks attached to window.ArcadeDB
assets/                                 # Optimized 2D sprites & backgrounds
games/<slug>/                           # Self-contained game directories
  index.html                            #   Game DOM, HUD, modals
  style.css                             #   Game-specific styles
  game.js                               #   IIFE-wrapped game loop & input
specs/<feature-slug>/                   # Kiro-style 3-file specs for medium/large features
scripts/                                # Dependency-free Node verification scripts
  check-all.js                          #   Syntax + DB + parity + relative path checks
  validate-db.js                        #   Curriculum schema, grade isolation, and math checks
```

## Facade Boundaries (Future Cloud/Auth Readiness)

- **Storage (`shared/profile.js`):** Single facade over `localStorage` so future cloud sync / student login can swap storage adapters in one file. All per-player stats must live under the active profile (never global keys). `recordSession()` gates stars and mastery badges (`sharp_shooter`) on real attempts and completion status, and `missedLog` serves as a read/write contract so games and the Hub can drive spaced-repetition practice.
- **Curriculum (`db/*.js` -> `window.ArcadeDB`):** Single content layer so future auth-gated API delivery can replace static script tags without rewriting game loops. Grade 3/4/5 pools must remain distinct and sufficiently deep (or procedural) to prevent single-run repetition.
- **Lifecycle (planned `shared/game-shell.js` — `ARCH-2`):** Shared state machine (`MENU | PLAYING | PAUSED | ENDED`), managed timer pool, and pause/exit/TTS cleanup for all new games. Until migrated, every game must track all `setTimeout`/`setInterval` handles and pause/clear them cleanly on `togglePause()`, restart, and `returnToMenu()`.

## Planning & Verification Workflow

- **Small fixes & standalone `db/*.js` updates:** Tracked in `./tasks.md` / Linear; go straight to implementation.
- **New games, cross-game systems, refactors:** Planned with `.agents/skills/spec-driven/SKILL.md` under `specs/<feature-slug>/` (two-gate approval) and linked from `./tasks.md`.
- **CI & local verification:** Run `node scripts/check-all.js` (also enforced in `.github/workflows/ci.yml`).
