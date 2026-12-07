# LAUSD Grade 3+ Arcade — Active Task Tracker

**Source of Truth:** [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`) | Platform Spec: `./requirements.md` & `./design.md` | Release History: `./CHANGELOG.md`
**Status Legend:** `TODO` | `IN_PROGRESS` | `BLOCKED` *(completed items move to `CHANGELOG.md` on each release)*
**Priority Legend:** `P0` (Critical) | `P1` (Core) | `P2` (Polish / Future)
**Workflow:** Pick ticket -> Spec (`specs/<slug>/` for big features) -> Implement -> Verify (`node scripts/check-all.js`) -> Release to `CHANGELOG.md`.

---

## v1.4.0 — Onboarding, Mastery & Gameplay Juice *(Next Up)*

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `T7.7` | `—` | `P1` | `TODO` | Add 1-line Goal + Key-badge onboarding strip (`[1-4]`, `[Enter]`, `[Tab]`, `[Esc]`) to all 8 start screens + Grade Mastery Ranks (`Bronze`/`Silver`/`Gold` per game+grade) in `shared/profile.js` & `index.html` | *use `spec-driven`* |
| `T7.12` | `—` | `P2` | `TODO` | Gameplay & audio polish: make `word-quest` Relics active (50/50 hint or shield), add `science-explorer` Discovery Journal + question-matched SVGs, add `dino-game` streak juice & G4–G5 key hints, persist audio toggles & duck BGM during TTS in `shared/audio.js` | *use `spec-driven`* |

---

## Future Games & Architecture Backlog

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `ARCH-2` | `—` | `P1` | `TODO` | Build `shared/game-shell.js` (explicit `MENU \| PLAYING \| PAUSED \| ENDED` state machine, managed timer pool, standard `Esc`/`MAIN MENU`/`stopSpeech()`/`?grade=`) — adopt on new games first, migrate existing games when touched | *use `spec-driven`* |
| `TRIAGE-11` | `FEN-17` | `P2` | `TODO` | Future Game — **Reading Comprehension** (short Grade 3–5 passages with main idea, inference, and evidence) | *use `spec-driven`* |
| `TRIAGE-12` | `FEN-18` | `P2` | `TODO` | Future Game — **Logic & Number Patterns** (sequences, input/output tables, shape reasoning) | *use `spec-driven`* |
| `TRIAGE-13` | `—` | `P2` | `TODO` | Future Game — **Spelling Bee** (audio-recall spelling using `shared/audio.js` TTS + `db/ela-words.js` Grade 3–5 & custom spelling lists, hear-word / hear-definition / letter-slot hints, letter-by-letter diff feedback, and `missedLog` integration) | *use `spec-driven`* |
| `ARCH-4` | `—` | `P2` | `TODO` | Online Hosting & Paid Access — static deploy + lightweight auth/cloud profile sync (`shared/profile.js` adapter) + optional auth-gated `ArcadeDB` content API for multi-student online play | *use `spec-driven`* |
