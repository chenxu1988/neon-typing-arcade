# LAUSD Grade 3+ Arcade — Active Task Tracker

**Source of Truth:** [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`) | Platform Spec: `./requirements.md` & `./design.md` | Release History: `./CHANGELOG.md`
**Status Legend:** `TODO` | `IN_PROGRESS` | `BLOCKED` *(completed items move to `CHANGELOG.md` on each release)*
**Priority Legend:** `P0` (Critical) | `P1` (Core) | `P2` (Polish / Future)
**Workflow:** Pick ticket -> Spec (`specs/<slug>/` for big features) -> Implement -> Verify (`node scripts/check-all.js`) -> Release to `CHANGELOG.md`.

---

## Next Up (v1.1.0 — Content Depth & Mastery)

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `T7.5` | `—` | `P1` | `TODO` | Expand `db/fraction-bank.js` to 25+ items per mode across Grades 3–5 (or procedural generation) and validate in `scripts/validate-db.js` | — |
| `T7.6` | `—` | `P1` | `TODO` | Expand `db/science-bank.js` to 10+ items per topic/grade and enable `interactive: true` SVG hotspots on 15+ Science questions | — |
| `T7.7` | `—` | `P1` | `TODO` | Add 1-line Goal + Key-badge onboarding strip (`[1-4]`, `[Enter]`, `[Tab]`, `[Esc]`) to all 8 start screens + Grade Mastery Ranks (`Bronze`/`Silver`/`Gold` per game+grade) in `shared/profile.js` & `index.html` | *use `spec-driven`* |
| `T7.8` | `—` | `P2` | `TODO` | Upgrade subtle Star Shop cosmetics (`science`, `life`, `castle` visible badges/overlays) and keep AI Explorer portrait with badge overlay in `games/word-quest/game.js` instead of emoji swap | — |

---

## Future Games & Architecture Backlog

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `ARCH-2` | `—` | `P1` | `TODO` | Build `shared/game-shell.js` (explicit `MENU \| PLAYING \| PAUSED \| ENDED` state machine, managed timer pool, standard `Esc`/`MAIN MENU`/`stopSpeech()`/`?grade=`) — adopt on new games first, migrate existing games when touched | *use `spec-driven`* |
| `ARCH-3` | `—` | `P2` | `TODO` | Migrate legacy direct `localStorage` calls in `games/plane-game/game.js`, `games/dino-game/game.js`, and `index.html` behind `shared/profile.js` facade | — |
| `TRIAGE-11` | `FEN-17` | `P2` | `TODO` | Future Game — **Reading Comprehension** (short Grade 3–5 passages with main idea, inference, and evidence) | *use `spec-driven`* |
| `TRIAGE-12` | `FEN-18` | `P2` | `TODO` | Future Game — **Logic & Number Patterns** (sequences, input/output tables, shape reasoning) | *use `spec-driven`* |
| `ARCH-4` | `—` | `P2` | `TODO` | Online Hosting & Paid Access — static deploy + lightweight auth/cloud profile sync (`shared/profile.js` adapter) + optional auth-gated `ArcadeDB` content API for multi-student online play | *use `spec-driven`* |
