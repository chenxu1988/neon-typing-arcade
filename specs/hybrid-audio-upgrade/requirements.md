# Requirements — Hybrid Audio Upgrade (BGM + SFX)

- **Slug:** `hybrid-audio-upgrade`
- **Status:** `Done`
- **Tracking:** `TASKS.md` (`AUDIO-1`) / ADR `0003` / Linear (`—`)

## Goal

Upgrade **Background Music** and **Sound Effects** across all 9 LAUSD Grade 3+ Arcade games for free using commercial-safe `.mp3` music loops and an upgraded procedural Web Audio SFX synthesizer, while preserving zero-build `file://` compatibility, Chromebook performance, and clear **Voice Narration**.

## Functional Requirements

- **REQ-1 (Curated Commercial-Safe Background Music Loops):** Add 11 loudness-normalized (~-16 LUFS), seamless-looping `.mp3` tracks (~96 kbps, total size ≤5 MB) under `assets/audio/` — 1 Hub theme (`bgm-hub.mp3`), 1 thematic loop for each of the 9 games, plus 1 shared Boss loop (`plane-game` uses its space theme and switches to the Boss loop on boss phases). Every track must use a commercial-safe license (CC0 / Public Domain preferred; CC BY 4.0 allowed if registered with attribution metadata).
- **REQ-2 (Audio Provenance & Attribution):** Record source URL, author, license, and required credit for every external **Background Music** file in an attribution manifest (`assets/audio/credits.json` or `db/sources.json` when available) so CC BY 4.0 attribution is auditable and ready for Hub display.
- **REQ-3 (`file://`-Safe Playback, Auto-Start & Fallback):** Upgrade `shared/audio.js` so **Background Music** plays `.mp3` files via `HTMLAudioElement` (`loop = true`) without `fetch()` or `createMediaElementSource()` (preventing `file://` CORS errors and silent muting). Provide `armAutoStart()` so **Background Music** starts automatically on page load (Hub and each game's menu) or on the very first user gesture when browser autoplay policy blocks initial playback, respecting saved `bgmEnabled`. If a track URL is omitted or fails to load/play, automatically fall back to the procedural `ChiptuneSequencer`.
- **REQ-4 (Smooth Fade & Audio Ducking):** Support smooth JavaScript `audio.volume` ramps (~28% nominal gameplay volume, ducked smoothly to ~7% during **Voice Narration**, faded cleanly on start/stop/track-switch) and stop/pause cleanly on `togglePause()`, game end, restart, and `returnToMenu()` with zero orphaned timers or overlapping tracks.
- **REQ-5 (Upgraded Procedural Sound Effects):** Upgrade `BaseSoundManager` in `shared/audio.js` with cached Web Audio noise buffers, biquad filtering, warm harmonic layering, and subtle ±5% pitch variation across existing cues (`playClick`, `playSuccess`, `playError`, `playAction(kind)`, `playGameStart(theme)`, `playFanfare`) while remaining TTS-safe and zero-latency.
- **REQ-6 (Shared Outcome, Streak & Boss Stingers):** Add dedicated procedural cues to `BaseSoundManager` — `playVictory()`, `playDefeat()`, `playStreak(count)` (rising pitch with answer combo), and `playBossAlert()` — and wire all 9 games to use them consistently (matching `PLAT-7` Victory vs. Defeat/Time's Up separation).
- **REQ-7 (Legacy SFX Consolidation):** Migrate `games/plane-game/game.js` custom raw-oscillator SFX (`playLaser`, `playExplosion`, `playHit`, `playShieldUp`, `playShieldDown`, `playComboUp`, `playUnlock`) onto upgraded `shared/audio.js` helpers so all 9 games share one consistent audio engine.
- **REQ-8 (HUD Controls & Verification):** Preserve the existing 3 binary HUD toggles (`Sound`, `Music`, `Voice`) persisted via `ArcadeProfile` (`audioPrefs`). All relative audio paths and updated scripts must pass `node scripts/check-all.js` and existing automated tests.

## Non-Goals (Out of Scope)

- **Voice Narration** upgrades or pre-generated neural TTS clips (tracked separately under `ARCH-6`).
- Per-game HUD volume sliders or equalizer UI (binary toggles remain for Grade 3–5 simplicity).
- External sample packs for **Sound Effects** (SFX stay 100% procedural Web Audio).
- Free-tier AI music generators or non-commercial/ShareAlike stock libraries (CC BY-NC, CC BY-SA).

## Open Questions

- None (all decisions settled in `/grill-with-docs` and recorded in `docs/adr/0003-file-safe-hybrid-audio.md`).
