# LAUSD Grade 3+ Arcade — Active Task Tracker

**Source of Truth:** [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`) | Platform Spec: `./requirements.md` & `./design.md` | Release History: `./CHANGELOG.md`
**Status Legend:** `TODO` | `IN_PROGRESS` | `BLOCKED` *(completed items move to `CHANGELOG.md` on each release)*
**Priority Legend:** `P0` (Critical) | `P1` (Core) | `P2` (Polish / Future)
**Workflow:** Pick ticket -> Spec (`specs/<slug>/` for big features) -> Implement -> Verify (`node scripts/check-all.js`) -> Release to `CHANGELOG.md`.

---

## Future Games & Architecture Backlog *(Next Up)*

| ID | Linear | Priority | Status | Task | Spec |
|----|--------|----------|--------|------|------|
| `CURRIC-1` | `FEN-48` | `P1` | `TODO` | Standards Alignment, Provenance & Offline OER Ingestion — add `db/standards-catalog.json` (CA CCSS/NGSS/HSS via Learning Commons + CA CDE) and `db/sources.json` (commercial-safe non-SA registry + Hub attribution modal), enforce `standard`/`source` & CAASPP wording lint in `scripts/validate-db.js` with gradual backfill, build staged offline ingestion scripts (Illustrative Math, OpenSciEd, Datamuse, WordNet, Project Gutenberg, NASA/LoC), and surface Standards Mastery in Parent Report (ADR `0002`) | *Wayfinder `FEN-48` -> `spec-driven`* |
| `CURRIC-2` | `FEN-48` | `P1` | `TODO` | Year-Long Practice Longevity — expand template-driven generation into ELA, Science, and History (`Question Templates`), tag procedural math generator tiers with `standard` codes, and add Leitner-style `Mastery Schedule` spaced repetition in `shared/profile.js` + adaptive pacing contract in `shared/game-shell.js` to sustain 180 days/grade of daily practice (ADR `0002`) | *Wayfinder `FEN-48` -> `spec-driven`* |
| `RETENT-1` | `FEN-48` | `P1` | `TODO` | v2.0 Retention & Meta-Loop — 1-click **Daily Mission** wrapping Daily Quests, **Interactive Sticker Board / Trophy Room** on Hub, and balanced 180-day Star Economy | *Wayfinder `FEN-48` -> `spec-driven`* |
| `TRIAGE-11` | `FEN-17` | `P2` | `TODO` | Future Game — **Reading Comprehension** (short Grade 3–5 passages with active text-evidence highlighting, main idea, and inference) | *Wayfinder `FEN-17` -> `spec-driven`* |
| `ARCH-6` | `—` | `P2` | `TODO` | Tier 2 Pre-Generated Neural Voice Clips — generate free offline neural `.mp3`/`.ogg` clips (Edge TTS / Kokoro / Piper) for static word & question banks (`db/ela-words.js`, future `TRIAGE-13` Spelling Bee), with `shared/audio.js` automatic clip-first -> Web Speech fallback while staying `file://` safe *(prerequisite for `TRIAGE-13`)* | *use `spec-driven`* |
| `TRIAGE-13` | `—` | `P2` | `TODO` | Future Game — **Spelling Bee** (audio-recall spelling using `ARCH-6` neural clips + `shared/audio.js` TTS fallback & `db/ela-words.js` Grade 3–5 / custom spelling lists, hear-word / hear-definition / letter-slot hints, letter-by-letter diff feedback, and `missedLog` integration; *blocked by `ARCH-6`*) | *use `spec-driven`* |
| `AUDIO-1` | `—` | `P2` | `DONE` | Hybrid Audio Upgrade — add 11 loudness-normalized CC0/CC BY 4.0 `.mp3` **Background Music** loops (Hub + 9 games + 1 shared Boss track, ≤5 MB in `assets/audio/`, provenance in `assets/audio/credits.json`) played via `file://`-safe `HTMLAudioElement` with `armAutoStart()`, JS **Audio Ducking**, and `ChiptuneSequencer` fallback; upgrade `shared/audio.js` procedural **Sound Effects** (noise buffers, filters, harmonic layers, pitch variation, `playVictory`/`playDefeat`/`playStreak`/`playBossAlert`) and migrate `plane-game` legacy oscillator SFX (ADR `0003`) | `specs/hybrid-audio-upgrade/` |
| `ARCH-5` | `—` | `P2` | `TODO` | Legacy Game Cleanup & Smart Review Deduplication — migrate remaining legacy games onto shipped `shared/game-shell.js`, IIFE-wrap remaining legacy games (removing `legacyNonIifeAllowlist`), extract shared `#practice-missed-banner` helper into `shared/game-shell.js`, and consolidate repeated `type` dispatch / legacy-key lookup in `fraction_dash` and `life_math` | `—` |
| `ARCH-4` | `—` | `P2` | `TODO` | Online Hosting & Paid Access — static deploy + lightweight auth/cloud profile sync (`shared/profile.js` adapter) + optional auth-gated `ArcadeDB` content API for multi-student online play | *use `spec-driven`* |
