# Changelog

All notable releases and completed milestones for **LAUSD Grade 3+ Educational Arcade** are archived here. Active and upcoming work lives in `./tasks.md`.

---

## v1.4.0 — Onboarding, Mastery Ranks & Gameplay Juice

- **`T7.7` (Onboarding Strips & Per-Grade Mastery Ranks — `specs/onboarding-mastery-juice/`):**
  - Added reusable `.onboarding-strip` and `<kbd class="key-badge">` tokens in `shared/ui.css` and a tailored 1-line Goal + key-controls strip to all 8 start screens (`plane-game`, `dino-game`, `astro-math`, `word-quest`, `fraction-dash`, `science-explorer`, `life-math`, `castle-siege`).
  - Extended `shared/profile.js` with per-grade Mastery Ranks (`Bronze` >= 70%, `Silver` >= 85%, `Gold` >= 95%, monotonic upgrade, gated on `completed && attempts > 0`), wired `grade` reporting from all 8 games, and rendered `G3 / G4 / G5` medal chips (`🥉`/`🥈`/`🥇`) on every Hub card and in the Parent/Teacher Report modal (`index.html`).
- **`T7.12` (Gameplay & Audio Polish — `specs/onboarding-mastery-juice/`):**
  - **Word Quest:** Made Relics spendable via **🔮 50/50 Hint (1 Relic)** and **🛡️ Bridge Shield (1 Relic)** with clean state reset on restart/exit.
  - **Science Explorer:** Added a persistent per-player **📘 Discovery Journal** modal (`ArcadeProfile.getGameData('science_explorer')`) and non-spoiling sub-concept focus pills on SVG diagrams.
  - **Dinosaur Adventure:** Added a live `🔥 Streak` counter with `10!`/`25!`/`50!` milestone toast juice + dino bounce, and enabled Shift/punctuation key hints across Grades 3–5.
  - **Shared Audio (`shared/audio.js`):** Routed `ChiptuneSequencer` through a master `GainNode` to duck BGM to 25% during Web Speech TTS (auto-restored on end/error/`stopSpeech()`) and persisted audio toggle preferences via `ArcadeProfile` across all 8 games.

---

## v1.3.0 — Grade 4–5 Depth & Pedagogy Review Loop

- **`T7.6b` (Science Explorer Grade 4–5 Expansion):** Expanded `db/science-bank.js` Grade 4 (100 items, 20/topic) and Grade 5 (100 items, 20/topic) pools with verified `interactive: true` SVG hotspots (350 total items across Grades 3–5).
- **`T7.9b` (ELA Grade 4–5 A–Z Completion & Definitions):** Completed `db/ela-words.js` Grade 4 (`282` words, full A–Z) and Grade 5 (`258` words, full A–Z) with zero cross-grade overlaps and 100% 1-line definitions across all 799 Grade 3–5 words.
- **`T7.10b` (Word Quest, Castle Siege & Dino Grade 4–5 Expansion):** Expanded `db/word-quest-bank.js` (280 total: 80 G4, 80 G5), `db/history-bank.js` (240 total: 60 G4, 60 G5), and `db/dino-sentences.js` (300 unique sentences: 100 G3, 100 G4, 100 G5).
- **`T7.11` (Pedagogy & Review Loop — `specs/pedagogy-review-loop/`):**
  - Added self-paced wrong-answer explanation hold (`Next → [Space]` button / `Space` / `Enter` + 5s pause-safe fallback) in `word-quest`, `science-explorer`, `life-math`, and `fraction-dash` (`shared/ui.css` `.next-explain-btn`).
  - Upgraded Game Over missed-item pills across all 8 games to display `term — answer/definition`.
  - Extended `shared/profile.js` with rich backward-compatible `missedLog` entries, `getMissedItems(gameId)`, `clearMissedItem(gameId, keyOrItem)`, and `getPracticeParam()`.
  - Wired `?practice=missed` priority queues and clear-on-mastery into `plane-game`, `word-quest`, `science-explorer`, and `castle-siege`, plus added a Hub **🎯 Practice Missed Items** launcher banner and Parent Report Practice buttons in `index.html`.

---

## v1.2.0 — Grade 3 Content Depth & Procedural Fractions

- **`T7.5` (Procedural Fraction Generator & Kitchen Rush):** Upgraded `games/fraction-dash/game.js`, `games/fraction-dash/index.html`, and `db/fraction-bank.js` to procedural fraction generation across Grades 3–5 with distinct Grade 3 (`2,3,4,6,8`), Grade 4 (`+ 5,10,12`), and Grade 5 (`+ improper/mixed numbers & simplification`) rules, multi-pizza SVG rendering for improper fractions, optional 90s Kitchen Rush endless mode, and `gradeConfig` validation in `scripts/validate-db.js`.
- **`T7.6a` (Science Explorer Grade 3 Expansion):** Expanded `db/science-bank.js` Grade 3 pool from 20 to **150** items (30 per topic across Solar System, Food Chains, Water Cycle, States of Matter, and Circuits; 186 total), including 27 `interactive: true` SVG hotspot questions.
- **`T7.10a` (Word Quest & Castle Siege Grade 3 Expansion):** Expanded `db/word-quest-bank.js` Grade 3 pool from 37 to **120** items (30 per mode across Context Clues, Synonyms/Antonyms, Parts of Speech, and Prefixes/Suffixes; 192 total) and `db/history-bank.js` Grade 3 pool from 25 to **120** items (40 per topic across Geography, Civics, and History; 170 total).
- **`T7.16` (Dino Grade 3 Sentences & ELA Definitions):** Expanded `db/dino-sentences.js` Grade 3 pool from 50 to **100** unique progressive sentences (20 per biome across all 5 biomes) and added 1-line kid-friendly definitions for all 259 Grade 3 words in `db/ela-words.js` (`T7.9a`). Added 4-unique-choices enforcement to `scripts/validate-db.js`.

---

## v1.1.0 — Visual & Asset Polish

- **`T7.13` (Transparent Sprite Upgrade & Border Cleanup):** Replaced all 8 opaque `.jpg` sprites (`castle-knight` [regenerated crisp high-res], `castle-player`, `castle-enemy`, `castle-raider`, `astro-boss`, `astro-meteor`, `quest-explorer`, `science-rover`) with right-sized 32-bit transparent `.png` cutouts (`~256px`); removed artificial CSS/inline borders and circular/box frames in `games/castle-siege/style.css`, `games/astro-math/{index.html,game.js}`, `games/word-quest/game.js`, and `games/science-explorer/index.html`, and switched all Hub previews in `index.html` to transparent PNGs.
- **`T7.14` (Placeholder & Hub Icon Polish):** Generated dedicated transparent `.png` hero sprites for `fraction-dash` (`assets/pizza-hero.png`) and `life-math` (`assets/life-hero.png`) Hub cards (replacing recycled full-room backgrounds) and replaced remaining in-game emoji placeholders with transparent PNG sprites (`assets/word-temple.png` in `word-quest`, `assets/science-lab.png` in `science-explorer`, `assets/pizza-customer.png` + Arcade character rotation in `fraction-dash`, and `assets/dino-treat.png` in `dino-game`).
- **`T7.15` (Asset Compression & Dead-File Cleanup):** Converted 8 oversized opaque `.png` backgrounds (`dino-bg-1..5.png`, `space-nebula-bg.png`, `stage2-asteroid-bg.png`, `stage3-void-bg.png`) to compressed `.jpg` (`13.7 MB -> 0.86 MB`, 94% smaller) and updated `games/dino-game/style.css` and `games/plane-game/style.css`; deleted unreferenced audio files (`bgm.ogg` and `Chiptune interlude pack/*.ogg`, ~5.9 MB) and obsolete `.jpg` sprites.
- **`T7.8` (Star Shop Cosmetics & Explorer Badge):** Upgraded `word-quest` to keep the transparent Explorer sprite with floating `🧙`/`🛡️` cosmetic badges instead of replacing it with an emoji; upgraded `science-explorer`, `life-math`, and `castle-siege` cosmetics to use silhouette `drop-shadow` glows and visible cosmetic badge pills/crests instead of rectangular borders/box-shadows.

---

## v1.0.1 — Bug Fixes & Integrity

- **`BUG-1` (Pause, Boss & Timer Integrity):** Fixed boss pause soft-locks (`games/plane-game/game.js`, `games/astro-math/game.js`), prevented mid-boss wave meteor respawn (`games/astro-math/game.js`), paused/resumed transition timers cleanly on `togglePause()` (`games/fraction-dash/game.js`, `games/life-math/game.js`, `games/word-quest/game.js`, `games/science-explorer/game.js`), and routed `games/castle-siege/game.js` `setTimeout`s through a `runToken`-guarded step scheduler.
- **`BUG-2` (Typing & Victory Flow Fixes):** Guarded `games/dino-game/game.js` 420ms sentence-transition window against fast-typist crashes and routed `speakSentence()` through `BaseSoundManager.speak()` so start-roar SFX no longer overlaps initial TTS (`shared/audio.js`); fixed `games/plane-game/game.js` Stage 3 Victory modal rendering `🏆 MISSION ACCOMPLISHED!` instead of `MISSION FAILED` and reset `endlessAccepted` on Redeploy.
- **`BUG-3` (UI & Manipulative Fixes):** Removed Make Change answer spoiler, added 60 minute tick marks to the analog clock SVG, and fixed `Enter` key submission on `area_build` (`games/life-math/game.js`); guarded `CLEAR` and interactive controls when locked or paused (`games/life-math/game.js`, `games/fraction-dash/game.js`).
- **`BUG-4` (Scoring, Timed Mode & Report Integrity):** Gated `recordSession()` and `computeMasteryStars()` on `completed` and `attempts > 0` to block 0-attempt/defeat 3-star and `sharp_shooter` exploits (`shared/profile.js` + `astro-math`, `life-math`, `word-quest`, `science-explorer`, `castle-siege`, `dino-game`, `plane-game`, `fraction-dash`), updated Timed Mode expiry screens to render `⏱️ TIME'S UP!` (`dino-game`, `life-math`, `word-quest`, `science-explorer`), included `streak_3` in `newlyUnlocked`, and replaced `innerHTML` key interpolation in `renderReportModal()` with safe DOM text nodes (`index.html`).
- **`ARCH-3` (Per-Player Storage Isolation):** Added `gameData` (`getGameData`/`setGameData`) and one-time legacy global key migration (`neonPlaneTypingStats`, `neonPlaneCustomWords`, `dinoTypingStats`) into `Guest` in `shared/profile.js`, removed all direct `localStorage` calls from `index.html`, `games/plane-game/game.js`, and `games/dino-game/game.js`, and enforced zero direct `localStorage` usage in `scripts/check-all.js`.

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
