# Changelog

All notable releases and completed milestones for **LAUSD Grade 3+ Educational Arcade** are archived here. Active and upcoming work lives in `./tasks.md`.

---

## v1.0.0 — 8-Game Platform Foundation & Reorganization

**Milestone:** Zero-build LAUSD Grade 3–5 educational arcade with 8 playable games, shared audio/profile/UI architecture, Star Shop cosmetics, multi-student profiles, `games/<slug>/` folder layout, and automated verification (`scripts/check-all.js`).

### Platform & Architecture (`ARCH-1`, `ARCH-5`, `Phase 1`)
- Built shared runtime foundation: `shared/audio.js` (`SoundManager`, `ChiptuneSequencer`, `speakText`/`stopSpeech`, procedural Action SFX), `shared/profile.js` (`ArcadeProfile`: stars, badges, streak, Star Shop, multi-student profiles, JSON Export/Import), and `shared/ui.css`.
- Built Arcade Hub (`index.html`) with Stars/Badges bar, Grade (`All`, `3`, `4`, `5`) and Subject (`ELA & Typing`, `Math`, `Science & History`) filters, `?grade=` deep-linking, Star Shop modal, and Parent/Teacher Progress Report modal.
- Extracted all curriculum banks into `db/*.js` (`window.ArcadeDB`, strict Grade 3–5 isolation) with `scripts/validate-db.js`.
- Reorganized all 8 games into `games/<slug>/{index.html,style.css,game.js}`, replaced `PLAN.md`/`TASKS.md` with root `requirements.md`/`design.md`/`tasks.md`, added `scripts/check-all.js` (syntax, DB, parity, and relative path checks) + CI wiring, and added `.agents/rules/architecture.md` and `.agents/skills/spec-driven/` (`specs/platform-reorg/`).

### Games Shipped (`Phases 2–5`)
- **Neon Plane Typing** (`games/plane-game/`): Migrated to shared audio/profile, Grade 5 ELA sector + 1-line definitions on missed words, 3-Stage Victory milestone + Endless mode, AI PNG sprites (`TRIAGE-1`).
- **Dinosaur Adventure Typing** (`games/dino-game/`): Migrated to shared audio/profile, Grade 3–5 themes, `Esc` Pause + `MAIN MENU`, missed-word retry, key-mashing shake, Shift/punctuation cues, expanded Grade 4/5 sentence pools.
- **Astro Math Defense** (`games/astro-math/`): Grade 3–5 math meteors, keyboard + numpad, `12×12` dot-array visual hints, shielded Calculator Mothership Boss, AI art upgrade (`TRIAGE-13`).
- **Word Quest** (`games/word-quest/`): Grade 3–5 ELA modes (Context Clues, Synonyms/Antonyms, Parts of Speech, Prefixes/Suffixes), 60+ question bank, sky-bridge quest loop, spaced-repetition retry, relics, AI art upgrade (`TRIAGE-14`).
- **Fraction Pizza Dash** (`games/fraction-dash/`): Interactive SVG pizza builder starting uncut (`1`), Build/Equivalent/Compare modes, side-by-side Equivalence Visualizer, Grade 3–5 scaling, AI art upgrade (`TRIAGE-15`).
- **Science Explorer** (`games/science-explorer/`): Grade 3–5 STEM missions (Solar System, Food Chains, Water Cycle, Matter, Circuits), interactive SVG diagrams, AI art upgrade (`TRIAGE-16`).
- **Time, Money & Area Dash** (`games/life-math/`): Interactive SVG analog clock, coin counter with single-coin undo, contiguous `area_build` & perimeter labels, Grade 3–5 scaling + TTS, AI art upgrade (`TRIAGE-17`).
- **Castle Siege** (`games/castle-siege/`): Grade 3–5 History, Geography & Civics (`db/history-bank.js`), 30s timed waves, clash animation, AI art upgrade (`TRIAGE-18`).

### Polish, Parity & Bugfixes (`Phase 6`, `T7.1`–`T7.4`, `TRIAGE-1`–`10`)
- Standardized `🏠 Hub`, `⏸️ Pause`, `Esc` pause, `MAIN MENU`, keyboard shortcuts (`1–4`, `Enter`), Web Speech TTS toggle, 3-Star mastery thresholds, optional Timed mode for Chill games, Star Shop cosmetics across all 8 games, procedural Action SFX, and `±8px` micro-patrol/idle animations (`T6.1`–`T6.14`).
- Fixed post-Phase-6 bugs (`ca7a511`): `castle-siege` fanfare timing / End modal `MAIN MENU` / wave-end guard (`T7.1`), `plane-game` duplicate laser & `Esc` guard + `astro-math` `?grade=`/boss cleanup (`T7.2`), Timed Mode 0-star mismatch & timer/grade cleanup (`T7.3`), `fraction-dash` uncut reset + `life-math` listener leak & `Enter` submit (`T7.4`).
- Dropped desktop-incompatible touch keyboard (`TRIAGE-3`, `TRIAGE-4` — `WONTFIX`).
