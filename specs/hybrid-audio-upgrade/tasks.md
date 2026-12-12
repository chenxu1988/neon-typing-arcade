# Tasks — Hybrid Audio Upgrade (BGM + SFX)

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Done`

## Implementation Checklist

- [x] **Task 1:** Upgrade `shared/audio.js` with `BgmPlayer` (`HTMLAudioElement` playback, `armAutoStart()` browser-autoplay unlock, smooth JS volume ramps for fade-in/out and **Audio Ducking**, automatic `ChiptuneSequencer` fallback on missing/failed `src`, and clean `stop()` timer teardown) (`REQ-3`, `REQ-4`)
- [x] **Task 2:** Upgrade `BaseSoundManager` procedural **Sound Effects** in `shared/audio.js` with cached noise buffer, biquad filtering, warm harmonic layers, ±5% pitch jitter, new action kinds (`explosion`, `hit`, `shield_up`, `shield_down`, `unlock`), and shared stingers (`playVictory`, `playDefeat`, `playStreak`, `playBossAlert`) (`REQ-5`, `REQ-6`)
- [x] **Task 3:** Source and prepare 11 commercial-safe (CC0 / Public Domain / CC BY 4.0) `.mp3` **Background Music** loops under `assets/audio/` (Hub + 9 games + Boss, ~96 kbps, ≤5 MB total) and record provenance in `assets/audio/credits.json` (`REQ-1`, `REQ-2`)
- [x] **Task 4:** Wire `assets/audio/bgm-hub.mp3` + `🎵 Music` toggle + `armAutoStart()` in `index.html`, wire `assets/audio/bgm-*.mp3` + `armAutoStart()` + shared `playVictory()` / `playDefeat()` / `playStreak()` / `playBossAlert()` cues across all 9 games, and migrate `games/plane-game/game.js` legacy oscillator SFX onto `shared/audio.js` (`REQ-1`, `REQ-3`, `REQ-6`, `REQ-7`, `REQ-8`)
- [x] **Task 5:** Add `scripts/test-audio.js` (unit tests for `BgmPlayer`, `armAutoStart`, fallback, ducking, SFX stingers, license allowlist, and ≤5 MB budget) and register it in `scripts/check-all.js` (`REQ-2`, `REQ-3`, `REQ-4`, `REQ-5`, `REQ-8`)
- [x] **Task 6:** Run `node scripts/check-all.js`, verify all `REQ-1`–`REQ-8` acceptance criteria, update spec headers to `Done`, and update `TASKS.md` (`REQ-8`)
