# Tasks — Star Market (Place Value, Decimals & Multi-Step Word Problems)

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Done`

## Implementation Checklist

- [x] **Task 1:** Create `db/star-market-bank.js` (`window.ArcadeDB.starMarket`) with grade-isolated G3/G4/G5 procedural **Question Templates** (Place Value, Decimals in G4–5 only, Two-Step Word Problems), **Curriculum Standard** tags, conceptual distractors, and deterministic `reconstruct(meta)`. (`REQ-1`, `REQ-2`)
- [x] **Task 2:** Add `db/star-market-bank.js` validation to `scripts/validate-db.js` (schema, G3 zero-decimal guard, standard code format, generator uniqueness) and create `scripts/test-star-market.js` hooked into `scripts/check-all.js`. (`REQ-1`, `REQ-2`, `REQ-10`)
- [x] **Task 3:** Generate right-sized transparent `assets/market-hero.png` and compressed `assets/market-bg.jpg` (`PLAT-9`). (`REQ-10`)
- [x] **Task 4:** Register `star_market` in `shared/profile.js` (`ALL_GAME_IDS`, `SMART_REVIEW_GAMES`, `market_captain` badge, `DAILY_QUEST_POOLS[1]`, default stats) and wire `shared/audio.js` (`bgm-astro.mp3` + chiptune fallback). (`REQ-7`, `REQ-9`)
- [x] **Task 5:** Scaffold `games/star-market/index.html` and `games/star-market/style.css` with canonical HUD (`🏠 Hub`, `⏸️ Pause`, audio/voice toggles), place-value / bar-model visual stage, hybrid choice + numpad input dock, and Start/Pause/End modals (`🏠 Back to Arcade Hub`, `MAIN MENU`). (`REQ-3`, `REQ-4`, `REQ-6`, `REQ-8`)
- [x] **Task 6:** Implement IIFE-wrapped `games/star-market/game.js` with `ArcadeShell.create()`, interactive place-value & 2-step bar-model rendering, hybrid `1–4` + `0–9`/`.`/`Enter` keyboard/click input, 2-step retry + single **Missed Item** logging, Chill vs. Timed (180s) modes, **Voice Narration** read-aloud, **Smart Review** (`?practice=missed`), and end-screen **Practice Drill**. (`REQ-3`, `REQ-4`, `REQ-5`, `REQ-6`, `REQ-7`, `REQ-8`, `REQ-9`)
- [x] **Task 7:** Add **Star Market** card (`data-subject="math"`) and stats/mastery/Parent Report/Smart Review wiring to `index.html`. (`REQ-7`, `REQ-10`)
- [x] **Task 8:** Run `node scripts/check-all.js` (including `validate-db.js` and `test-star-market.js`), audit all `REQ-1`–`REQ-10` and Parity Checklist items, and update `TASKS.md` + spec status. (`REQ-10`)
