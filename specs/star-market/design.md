# Design — Star Market (Place Value, Decimals & Multi-Step Word Problems)

- **Spec:** `./requirements.md`
- **Status:** `Done`

## Architecture Overview

**Star Market** follows the zero-build vanilla HTML/CSS/JS game architecture (`PLAT-1`, `PLAT-6`): a self-contained directory at `games/star-market/` paired with a procedural **Question Template** bank at `db/star-market-bank.js` (`window.ArcadeDB.starMarket`). The runtime delegates lifecycle, grade query parsing, pause/resume, and managed timers to `shared/game-shell.js` (`ArcadeShell`), audio and **Voice Narration** ducking to `shared/audio.js`, and persistence (**Smart Review**, **Missed Items**, Stars, Badges, Mastery) to `shared/profile.js` (`ArcadeProfile`).

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `db/star-market-bank.js` | Create | Grade-isolated procedural **Question Templates** (`window.ArcadeDB.starMarket`) for G3/G4/G5 Place Value, Decimals, and Two-Step Word Problems, plus deterministic reconstruction from `meta` |
| `games/star-market/index.html` | Create | Game DOM, standardized HUD (`🏠 Hub`, `⏸️ Pause`, audio/voice toggles), place-value/bar-model visual stage, hybrid choice + numpad input dock, Start/Pause/End modals |
| `games/star-market/style.css` | Create | Space trading post styling, place-value column chart, base-10 / bar-model SVG layout, responsive tokens |
| `games/star-market/game.js` | Create | IIFE-wrapped game loop, `ArcadeShell.create()` lifecycle, 2-step scaffold state machine, hybrid `1–4` + `0–9`/`.`/`Enter` input, **Smart Review** & **Practice Drill** |
| `assets/market-hero.png` | Create | Dedicated transparent RGBA hero sprite (~256–384px) for Hub card and Start Menu (`PLAT-9`) |
| `assets/market-bg.jpg` | Create | Compressed full-bleed space trading post background (<400 KB, `PLAT-9`) |
| `shared/profile.js` | Modify | Register `star_market` in `ALL_GAME_IDS`, `SMART_REVIEW_GAMES`, `BADGE_CATALOG` (`market_captain`), `DAILY_QUEST_POOLS[1]`, and default profile stats |
| `shared/audio.js` | Modify | Register `star_market` **Background Music** theme (CC0 `.mp3` or `ChiptuneSequencer` fallback) |
| `index.html` | Modify | Add **Star Market** card (`data-subject="math"`), wire `#market-best` / `#market-mastery`, Parent Report summary, and Hub Smart Review button |
| `scripts/validate-db.js` | Modify | Validate `db/star-market-bank.js` schema, G3–5 grade isolation (zero decimals in G3), `standard` codes, and generator uniqueness |
| `scripts/test-star-market.js` | Create | Unit test harness for procedural generation, G3–5 isolation, 2-step retry/Missed Item rules, and deterministic `meta` reconstruction |
| `scripts/check-all.js` | Modify | Run `scripts/test-star-market.js` in the automated verification suite |

## Template & Generator Design (`db/star-market-bank.js`)

Each grade (`3`, `4`, `5`) exposes isolated template families split by topic (`place_value` and `word_problem`):

- **Grade 3 (Whole Numbers Only — Zero Decimals):**
  - `pv_g3_digit_value` (`3.NBT.A.1`): Identify place or value of a highlighted digit in a 3-digit cargo ID (interactive place-value chart, `1–4` choices).
  - `pv_g3_round` (`3.NBT.A.1`): Round cargo weight/count within 1,000 to nearest 10 or 100 (number-line/chart visual, numeric or `1–4` choices).
  - `pv_g3_addsub` (`3.NBT.A.2`): Multi-digit addition/subtraction within 1,000 (place-value column visual, numeric input).
  - `wp_g3_twostep` (`3.OA.D.8`): Two-step space-market orders (e.g., buy `a` crates of `b` fuel cells, then add/subtract `c` cells; Step 1 intermediate total -> Step 2 final answer with bar-model SVG).
- **Grade 4 (Multi-Digit Place Value, Tenths/Hundredths & Multi-Step):**
  - `pv_g4_expanded` (`4.NBT.A.1`, `4.NBT.A.2`): Place value / 10× relationship / rounding up to 1,000,000.
  - `pv_g4_decimal_model` (`4.NF.C.6`): Read or build tenths/hundredths on a 10×10 decimal grid or place-value chart (numeric input).
  - `pv_g4_decimal_compare` (`4.NF.C.7`): Compare two tenths/hundredths prices/weights (`<`, `=`, `>`, `1–4` choices).
  - `wp_g4_twostep` (`4.OA.A.3`): Multi-step cargo packing & remainder orders (Step 1 + Step 2 bar-model scaffold).
- **Grade 5 (Thousandths, Powers of 10 & Decimal Word Problems):**
  - `pv_g5_powers10` (`5.NBT.A.1`, `5.NBT.A.2`): Multiply/divide decimals by `10`, `100`, `1000` with place-value shift visual.
  - `pv_g5_thousandths_round` (`5.NBT.A.3`, `5.NBT.A.4`): Compare or round thousandths decimals to nearest tenth/hundredth.
  - `pv_g5_decimal_ops` (`5.NBT.B.7`): Decimal addition/subtraction/multiplication/division to hundredths (numeric input).
  - `wp_g5_decimal_twostep` (`5.NBT.B.7`): Two-step decimal market orders (e.g., `n` items at `$p` each + shipping or change from `$total`; Step 1 + Step 2 bar-model scaffold).

Every generated order returns a normalized object:
`{ key, grade, topic, standard, mode: 'single' | 'twostep', inputType: 'choice' | 'numeric', prompt, speechText, visual, steps: [...], answer, explain, meta }`
where `reconstruct(meta)` deterministically rebuilds the exact same order for **Smart Review** and **Practice Drill**.

## Data & State Model

- **Persistent state (`shared/profile.js`):**
  - Stored under active profile `games.star_market` (`bestScore`, `bestAcc`, `sessions`, `masteryByGrade`) and `missedLog.star_market`.
  - **Missed Items** use ADR `0001` structured entries: `{ item: <short prompt>, key: "sm:<grade>:<templateId>:<seed>", answer: "<finalAnswer>", meta: { grade, templateId, params } }`.
  - Zero direct `localStorage` access in `games/star-market/`.
- **Runtime state (`games/star-market/game.js`):**
  - Managed via `ArcadeShell.create({ modalMode: 'hidden', ... })` with states `MENU | PLAYING | PAUSED | ENDED`.
  - Shift state: `grade`, `topic`, `pace` (`chill` | `timed`), `orders[]` (10 orders), `orderIndex`, `stepIndex` (`0` or `1` for 2-step), `stepRetryUsed` (`boolean`), `orderMissed` (`boolean`), `numericBuffer` (`string`), `score`, `streak`, `correctOrders`, `attemptedOrders`, `missedThisRun[]`, `isPracticeDrill` (`boolean`), `timeLeftSec` (`180` in Timed mode).
  - **Two-Step Failure Invariant (`REQ-5`):** Missing Step 1 sets `stepRetryUsed = true`, highlights the bar-model hint, and allows 1 retry. Failing the retry marks `orderMissed = true`, reveals Step 1's value inside the bar model, and advances to Step 2. Missing Step 2 (after 1 retry or final wrong attempt) marks `orderMissed = true` and reveals the conceptual explanation with a `Next Order` (`Enter`/`Space`) advance. Each order increments `attemptedOrders` once, increments `correctOrders` only if `!orderMissed`, and logs at most 1 structured **Missed Item**.
  - **Timed Mode Invariant (`REQ-6`, `PLAT-7`):** Timer ticks via `shell.setInterval(...)` only in `PLAYING` state. Reaching `0` ends the run with `completed = false`, distinct `⏱️ SHIFT TIME'S UP!` defeat header, `playDefeat()`, and gates stars/badges via `ArcadeProfile.recordSession()`.
- **Cleanup invariants:**
  - `onPause`, `onReturnToMenu`, `restart`, and `endShift` clear all managed timers (`shell.clearTimers()`), call `stopSpeech()`, pause/stop BGM as appropriate, and reset `numericBuffer` and input locks.

## Verification Plan

- Syntax & parity checks: `node scripts/check-all.js`
- DB & generator validation: `node scripts/validate-db.js`
- Unit test harness: `node scripts/test-star-market.js` (verifies G3 zero-decimal rule, all template families across G3/G4/G5, `reconstruct(meta)` determinism, and 2-step retry/Missed Item invariants)
- Manual smoke check via `file://` in browser: Chill vs. Timed shift, `?grade=4` deep-link, `?practice=missed` Smart Review, End-screen Practice Drill, `Esc` pause/resume, and Hub card rendering.

## Arcade Parity Checklist

- [ ] Works via `file://` (no ES module CORS issues, no build step)
- [ ] Strict grade isolation (Grade 3 / 4 / 5 pools never leak or fall back across grades; zero decimals in Grade 3)
- [ ] Shared HUD parity (`🏠 Hub`, `⏸️ Pause`, audio/voice toggles, `🏠 Back to Arcade Hub` on start menu + end modal)
- [ ] `Esc` pauses/resumes safely (blocked on non-gameplay end/choice screens) and Pause/End modals include `MAIN MENU`
- [ ] `togglePause()`, `returnToMenu()`, and game-over clear pending `setTimeout`/`setInterval` handles and call `stopSpeech()`
- [ ] Keyboard shortcuts (`1–4`, `0–9`, `.`, `Backspace`, `Enter`, `Esc`) work cleanly with no leaked event listeners
- [ ] Respects `?grade=3|4|5` deep-link on initial load without overwriting later in-menu grade picks
- [ ] Integrates `shared/audio.js` (BGM, TTS-safe SFX, **Voice Narration** + **Audio Ducking**) and `shared/profile.js` (stars, badges, missed items, Smart Review)
- [ ] Content bank validated in `scripts/validate-db.js` and tested in `scripts/test-star-market.js`
