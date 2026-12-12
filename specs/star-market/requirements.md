# Requirements — Star Market (Place Value, Decimals & Multi-Step Word Problems)

- **Slug:** `star-market`
- **Status:** `Done`
- **Tracking:** `TASKS.md` (`MATH-1`) / Linear (`—`)

## Goal

Add a zero-build, Chromebook-friendly Grade 3–5 math arcade game (**Star Market**) where students run a space trading post to practice place value, decimals, and multi-step word problems using interactive visual scaffolds, hybrid keyboard input, and full Arcade progression parity.

## Functional Requirements

- **REQ-1 (Strict Grade 3–5 CA CCSS Progression):** Curriculum templates in `db/star-market-bank.js` (`window.ArcadeDB.starMarket`) must strictly isolate Grades 3, 4, and 5 with zero cross-grade leakage (`PLAT-2`):
  - **Grade 3:** Place value to 1,000, rounding to the nearest 10 or 100, multi-digit addition/subtraction within 1,000 (`3.NBT.A.1`, `3.NBT.A.2`), and two-step whole-number word problems (`3.OA.D.8`). Zero decimals in Grade 3.
  - **Grade 4:** Place value to 1,000,000, tenths and hundredths decimals (`4.NBT.A.1`, `4.NBT.A.2`, `4.NBT.A.3`, `4.NF.C.6`, `4.NF.C.7`), and multi-step whole-number word problems including remainders (`4.OA.A.3`).
  - **Grade 5:** Decimals to thousandths, powers of 10, decimal add/sub/mul/div (`5.NBT.A.1`, `5.NBT.A.2`, `5.NBT.A.3`, `5.NBT.A.4`, `5.NBT.B.7`), and multi-step decimal word problems.
- **REQ-2 (Procedural Question Templates & Standards Tagging):** Every problem must be generated from parameterized **Question Templates** with procedural numbers, conceptual distractors, a canonical **Curriculum Standard** code (`standard`), and deterministic instance metadata (`meta`) so daily practice does not repeat static lists and missed items can be reconstructed identically.
- **REQ-3 (Interactive Visual Scaffolds):**
  - Place-value and decimal orders render an interactive place-value chart / base-10 visual (without spoiling the answer before submission).
  - Multi-step word problems render a 2-step bar-model (tape diagram) scaffold separating Step 1 (intermediate sub-goal) from Step 2 (final answer).
- **REQ-4 (Hybrid Keyboard-First Input):** Support both `1–4` multiple-choice buttons (for conceptual, comparison `< = >`, rounding, and operation-selection prompts) and direct numeric/decimal input (`0–9`, `.`, `Backspace`, `Enter`, plus an on-screen numpad) for exact whole-number and decimal answers.
- **REQ-5 (Two-Step Failure, Hint & Missed Item Semantics):** On a 2-step word problem, an incorrect Step 1 shows a bar-model hint and grants 1 retry before revealing Step 1's answer so the student still attempts Step 2. Each order counts as 1 round toward accuracy and progress, and logs 1 structured **Missed Item** (`{ item, key, answer, meta }` per ADR `0001`) if either step required a reveal or failed on the final attempt.
- **REQ-6 (Shift Structure, Selectors & Pace Modes):** A standard run is a 10-order Shift with Start Menu selectors for Topic (`Mixed Shift`, `Place Value & Decimals`, `Word Problems`), Grade (`3`, `4`, `5`, honoring `?grade=3|4|5`), and Pace (`Chill` no-clock default vs. `Timed` 180-second challenge). Timed expiry must render a distinct Time's Up / Defeat end state and never award 3 stars or `sharp_shooter` (`PLAT-7`).
- **REQ-7 (Smart Review & Practice Drill):** Integrate with `shared/profile.js` (`star_market` profile key) for Stars, Badges, Daily Quests, Explorer XP, and `missedLog`. Support Hub **Smart Review** (`?practice=missed`) using structured `meta` reconstruction and an optional uncredited **Practice Drill** on the end screen when items were missed (`PLAT-3`, `PLAT-8`).
- **REQ-8 (Lifecycle, HUD & Pause Parity):** Adopt `shared/game-shell.js` (`MENU | PLAYING | PAUSED | ENDED`), managed timers, `Esc` pause/resume (guarded on end screens), `⏸️ Pause`, canonical `🏠 Hub` / `🏠 Back to Arcade Hub` buttons (`shared/ui.css`), and complete timer + `stopSpeech()` teardown on pause, restart, and exit (`PLAT-5`).
- **REQ-9 (Audio & Voice Narration):** Integrate `shared/audio.js` for **Background Music** (with `ChiptuneSequencer` fallback), **Sound Effects** (including victory/defeat/streak stingers), and **Voice Narration** read-aloud of word problems with a replay button and **Audio Ducking** (`PLAT-4`, ADR `0003`).
- **REQ-10 (Hub Integration, Visual Assets & Verification):** Register **Star Market** on `index.html` under `data-subject="math"` with a dedicated transparent RGBA hero sprite (`assets/market-hero.png`, `PLAT-9`), and pass `node scripts/check-all.js` (syntax, DB validation, parity, and relative paths, `PLAT-6`).

## Non-Goals (Out of Scope)

- No K–2 or Grade 6+ math content.
- No geometry topics (angles, coordinate planes, volume) — those belong to separate future games or modules.
- No live backend, bundler, or runtime npm dependencies (`PLAT-1`).
- No free-form natural-language equation parser (numeric answers and structured choices only).

## Open Questions

- None.
