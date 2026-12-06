# Platform Requirements — LAUSD Grade 3+ Educational Arcade

- **Scope:** Platform / Hub (`index.html`, `shared/*`, `db/*`, `games/*`)
- **Status:** `Active`
- **Tracking:** `./tasks.md` / [Linear — LAUSD Grade 3+ Arcade](https://linear.app/fengyan-studio/project/lausd-grade-3-arcade-69c47bf92ea8) (`FEN-*`)

## Goal

Provide a zero-build, Chromebook-friendly educational arcade for LAUSD Grade 3–5 students covering ELA, Typing, Math, Science, and History/Geography/Civics, with unified progression, parent/teacher reporting, and clean architectural boundaries ready for future multi-student online hosting.

## Core Platform Requirements

- **PLAT-1 (Zero-Build Compatibility):** Every game and the Hub must run directly via `file://` and static HTTP hosting (GitHub Pages / Cloudflare Pages) with no bundler, server, or runtime npm dependencies.
- **PLAT-2 (Strict Grade Isolation):** Curriculum pools in `db/*.js` must isolate Grade 3, Grade 4, and Grade 5 content with zero cross-grade leakage or silent fallbacks.
- **PLAT-3 (Shared Progression & Reporting):** All games integrate with `shared/profile.js` (`ArcadeProfile`) for Stars, Badges, Daily Streak, Star Shop cosmetics, missed-item logs, multi-student profiles, and JSON export/import.
- **PLAT-4 (Unified Audio & Accessibility):** All games use `shared/audio.js` for BGM, TTS-safe SFX, and Web Speech read-aloud (`speakText` / `stopSpeech`).
- **PLAT-5 (Game HUD & Input Parity):** All games provide `🏠 Hub`, `⏸️ Pause`, `Esc` pause/resume (guarded on end/choice screens), `MAIN MENU` exit, keyboard shortcuts (`1–4`, `Enter`), `?grade=3|4|5` deep-linking, and clean timer/TTS teardown on pause or exit.
- **PLAT-6 (Scalable Game Layout):** Each game lives in `games/<slug>/{index.html,style.css,game.js}` and passes `node scripts/check-all.js` (syntax, DB validation, parity, and relative path checks).

## Non-Goals (Current Phase)

- No tablet/touch on-screen keyboard overlay (desktop/Chromebook keyboard-first scope).
- No frontend framework or bundler migration (Vite/React/TypeScript).
- No live backend/payment server yet (prepared via Facade boundaries in `shared/profile.js` and `window.ArcadeDB`, tracked under `ARCH-4`).
