# LAUSD Grade 3+ Arcade — Active Task Tracker

**Source of Truth:** [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`) | Platform Spec: `./requirements.md` & `./design.md` | Release History: `./CHANGELOG.md`
**Status Legend:** `TODO` | `IN_PROGRESS` | `BLOCKED` *(completed items move to `CHANGELOG.md` on each release)*
**Priority Legend:** `P0` (Critical) | `P1` (Core) | `P2` (Polish / Future)
**Workflow:** Pick ticket -> Spec (`specs/<slug>/` for big features) -> Implement -> Verify (`node scripts/check-all.js`) -> Release to `CHANGELOG.md`.

---

## Next Up (v1.1.0 — Content Depth, Replayability & Mastery)

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `T7.5` | `—` | `P1` | `TODO` | Upgrade `fraction-dash` to procedural fraction generation across Grades 3–5 (distinct G4 vs G5, denominators 5/10/12, mixed/improper for G5, optional endless/rush mode) and update `scripts/validate-db.js` | — |
| `T7.6` | `—` | `P1` | `TODO` | Expand `db/science-bank.js` to 12+ items per topic/grade (currently 3–4) and enable `interactive: true` SVG hotspots across matching Science questions | — |
| `T7.9` | `—` | `P1` | `TODO` | Complete `db/ela-words.js` Grade 4 (`E–Z`) and Grade 5 (`D–Z`) word lists and add 1-line definitions for all words (currently only ~7% defined) | — |
| `T7.10` | `—` | `P1` | `TODO` | Expand `db/word-quest-bank.js` to 15+ items per mode/grade (fixing 9-plank shrink & duplicate keys) and `db/history-bank.js` to 12+ per topic/grade so single-topic sieges don't loop 3–5× | — |
| `T7.11` | `—` | `P1` | `TODO` | Pedagogy & Review upgrade: hold wrong-answer explanations (`Next`/`Space` or 4s+) in `word-quest`, `science-explorer`, `life-math`, `fraction-dash`; show `term — answer/definition` on all Game Over missed pills; feed `profile.missedLog` back into games + add Hub "Practice Missed Items" launcher | *use `spec-driven`* |
| `T7.7` | `—` | `P1` | `TODO` | Add 1-line Goal + Key-badge onboarding strip (`[1-4]`, `[Enter]`, `[Tab]`, `[Esc]`) to all 8 start screens + Grade Mastery Ranks (`Bronze`/`Silver`/`Gold` per game+grade) in `shared/profile.js` & `index.html` | *use `spec-driven`* |
| `T7.8` | `—` | `P2` | `TODO` | Upgrade subtle Star Shop cosmetics (`science`, `life`, `castle` visible badges/overlays) and keep AI Explorer portrait with badge overlay in `games/word-quest/game.js` instead of emoji swap | — |
| `T7.12` | `—` | `P2` | `TODO` | Gameplay & audio polish: make `word-quest` Relics active (50/50 hint or shield), add `science-explorer` Discovery Journal + question-matched SVGs, add `dino-game` streak juice & G4–G5 key hints, persist audio toggles & duck BGM during TTS in `shared/audio.js` | *use `spec-driven`* |

---

## Future Games & Architecture Backlog

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `ARCH-2` | `—` | `P1` | `TODO` | Build `shared/game-shell.js` (explicit `MENU \| PLAYING \| PAUSED \| ENDED` state machine, managed timer pool, standard `Esc`/`MAIN MENU`/`stopSpeech()`/`?grade=`) — adopt on new games first, migrate existing games when touched | *use `spec-driven`* |
| `TRIAGE-11` | `FEN-17` | `P2` | `TODO` | Future Game — **Reading Comprehension** (short Grade 3–5 passages with main idea, inference, and evidence) | *use `spec-driven`* |
| `TRIAGE-12` | `FEN-18` | `P2` | `TODO` | Future Game — **Logic & Number Patterns** (sequences, input/output tables, shape reasoning) | *use `spec-driven`* |
| `ARCH-4` | `—` | `P2` | `TODO` | Online Hosting & Paid Access — static deploy + lightweight auth/cloud profile sync (`shared/profile.js` adapter) + optional auth-gated `ArcadeDB` content API for multi-student online play | *use `spec-driven`* |
