# LAUSD Grade 3+ Arcade — Active Task Tracker

**Source of Truth:** [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`) | Platform Spec: `./requirements.md` & `./design.md` | Release History: `./CHANGELOG.md`
**Status Legend:** `TODO` | `IN_PROGRESS` | `BLOCKED` *(completed items move to `CHANGELOG.md` on each release)*
**Priority Legend:** `P0` (Critical) | `P1` (Core) | `P2` (Polish / Future)
**Workflow:** Pick ticket -> Spec (`specs/<slug>/` for big features) -> Implement -> Verify (`node scripts/check-all.js`) -> Release to `CHANGELOG.md`.

---

## Future Games & Architecture Backlog *(Next Up)*

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `ARCH-2` | `—` | `P1` | `TODO` | Build `shared/game-shell.js` (explicit `MENU \| PLAYING \| PAUSED \| ENDED` state machine, managed timer pool, standard `Esc`/`MAIN MENU`/`stopSpeech()`/`?grade=`) — adopt on new games first, migrate existing games when touched | *use `spec-driven`* |
| `TRIAGE-11` | `FEN-17` | `P2` | `TODO` | Future Game — **Reading Comprehension** (short Grade 3–5 passages with main idea, inference, and evidence) | *use `spec-driven`* |
| `TRIAGE-12` | `FEN-18` | `P2` | `TODO` | Future Game — **Logic & Number Patterns** (sequences, input/output tables, shape reasoning) | *use `spec-driven`* |
| `TRIAGE-13` | `—` | `P2` | `TODO` | Future Game — **Spelling Bee** (audio-recall spelling using `shared/audio.js` TTS + `db/ela-words.js` Grade 3–5 & custom spelling lists, hear-word / hear-definition / letter-slot hints, letter-by-letter diff feedback, and `missedLog` integration) | *use `spec-driven`* |
| `ARCH-4` | `—` | `P2` | `TODO` | Online Hosting & Paid Access — static deploy + lightweight auth/cloud profile sync (`shared/profile.js` adapter) + optional auth-gated `ArcadeDB` content API for multi-student online play | *use `spec-driven`* |
| `ARCH-5` | `—` | `P2` | `TODO` | Legacy Game Cleanup & Smart Review Deduplication — IIFE-wrap remaining legacy games (removing `legacyNonIifeAllowlist`), extract shared `#practice-missed-banner` helper into `shared/game-shell.js` during `ARCH-2` migration, and consolidate repeated `type` dispatch / legacy-key lookup in `fraction_dash` and `life_math` | `—` |
| `ARCH-6` | `—` | `P2` | `TODO` | Tier 2 Pre-Generated Neural Voice Clips — generate free offline neural `.mp3`/`.ogg` clips (Edge TTS / Kokoro / Piper) for static word & question banks (`db/ela-words.js`, future `TRIAGE-13` Spelling Bee), with `shared/audio.js` automatic clip-first -> Web Speech fallback while staying `file://` safe | *use `spec-driven`* |
| `CURRIC-1` | `—` | `P1` | `TODO` | Standards Alignment, Provenance & Offline OER Ingestion — add `db/standards-catalog.json` (CA CCSS/NGSS/HSS via Learning Commons + CA CDE) and `db/sources.json` (commercial-safe non-SA registry + Hub attribution modal), enforce `standard`/`source` & CAASPP wording lint in `scripts/validate-db.js` with gradual backfill, build staged offline ingestion scripts (Illustrative Math, OpenSciEd, Datamuse, WordNet, Project Gutenberg, NASA/LoC), and surface Standards Mastery in Parent Report (ADR `0002`) | *use `spec-driven`* |
| `CURRIC-2` | `—` | `P1` | `TODO` | Year-Long Practice Longevity — expand template-driven generation into ELA, Science, and History (`Question Templates`), tag procedural math generator tiers with `standard` codes, and add Leitner-style `Mastery Schedule` spaced repetition in `shared/profile.js` to sustain 180 days/grade of daily practice (ADR `0002`) | *use `spec-driven`* |
