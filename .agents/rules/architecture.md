---
name: architecture
description: Core architectural boundaries and verification rules for the zero-build LAUSD Grade 3+ Arcade.
---

# Arcade Architecture Rules

1. **Zero-Build Vanilla `file://` Compatibility & Layout:**
   - Keep all games plain HTML/CSS/JS with no build step, bundler, or runtime npm dependencies.
   - Place every game in `games/<slug>/{index.html,style.css,game.js}` referencing shared assets/modules via `../../` (`../../shared/`, `../../db/`, `../../assets/`, `../../index.html`).
   - Wrap every new game script in an IIFE so game state never leaks to `window`.

2. **Facade Boundaries (Future-Proofing for Cloud/Auth):**
   - **Storage:** Route all persistent data through `shared/profile.js` (`ArcadeProfile`). Never add new direct `localStorage` calls in game scripts or `index.html`.
   - **Content:** Store all curriculum data in `db/*.js` attached to `window.ArcadeDB` and validate it in `scripts/validate-db.js`. Never hardcode question banks inside game JS.
   - **Audio:** Use `shared/audio.js` for BGM, SFX, and TTS (`speakText` / `stopSpeech`).
   - **Lifecycle:** Once `shared/game-shell.js` exists, all new games must use it for state transitions (`MENU | PLAYING | PAUSED | ENDED`), managed timers, `Esc` pause, `MAIN MENU`, `stopSpeech()`, and `?grade=` parsing.

3. **Planning & Verification:**
   - Use `.agents/skills/spec-driven/SKILL.md` (`specs/<feature-slug>/`) for new games, cross-game systems, or refactors; skip for small bugfixes and standalone `db/*.js` additions.
   - Leave stable monoliths (such as `games/plane-game/game.js`) unsplit unless a major feature requires touching them.
   - Run `node scripts/check-all.js` before committing JS, HTML, or `db/*.js` changes.
