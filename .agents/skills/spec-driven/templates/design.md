# Design — <Feature Name>

- **Spec:** `./requirements.md`
- **Status:** `Draft` | `Approved` | `Done`

## Architecture Overview

Brief summary of how the feature fits into the existing zero-build vanilla HTML/CSS/JS architecture.

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `db/<bank>.js` | Create / Modify | Content bank (`window.ArcadeDB.<key>`) |
| `<game>.html` | Create / Modify | DOM structure, HUD, modals |
| `<game>.css` | Create / Modify | Layout, animations, responsive tokens |
| `<game>.js` | Create / Modify | Game loop, input, state management |
| `index.html` | Modify | Hub card registration / filters / UI hooks |
| `shared/profile.js` | Modify | Badges, stats, or mastery persistence |

## Data & State Model

- **Persistent state (`localStorage` / `ArcadeProfile`):** <keys, schema, migration/fallback behavior>
- **Runtime state:** <core state fields, timers/intervals, listeners>
- **Cleanup invariants:** <what `togglePause()`, `returnToMenu()`, and game-over handlers must cancel or reset>

## Verification Plan

- Syntax checks: `node --check <modified-js-files>`
- Data validation: `node scripts/validate-db.js`
- Requirement audit: verify each `REQ-N` in `requirements.md` against the diff and manual smoke check.

## Arcade Parity Checklist (Optional — for game/HUD features)

- [ ] Works via `file://` (no ES module CORS issues, no build step)
- [ ] Strict grade isolation (Grade 3 / 4 / 5 pools never leak or fall back across grades)
- [ ] Shared HUD parity (`🏠 Hub`, `⏸️ Pause`, audio/TTS toggles)
- [ ] `Esc` pauses/resumes safely (blocked on non-gameplay end/choice screens) and Pause/End modals include `MAIN MENU`
- [ ] `togglePause()`, `returnToMenu()`, and game-over clear pending `setTimeout`/`setInterval` handles and call `stopSpeech()`
- [ ] Keyboard shortcuts (`1–4`, `Enter`, `Esc`, etc.) work cleanly with no leaked event listeners
- [ ] Respects `?grade=3|4|5` deep-link on initial load without overwriting later in-menu grade picks
- [ ] Integrates `shared/audio.js` (BGM, TTS-safe SFX) and `shared/profile.js` (stars, badges, missed items)
- [ ] Content banks validated in `scripts/validate-db.js`
