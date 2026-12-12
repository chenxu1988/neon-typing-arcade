# Design — Hybrid Audio Upgrade (BGM + SFX)

- **Spec:** `./requirements.md`
- **Status:** `Done`

## Architecture Overview

This feature upgrades `shared/audio.js` into a zero-build, `file://`-safe hybrid audio engine (ADR `0003`):

1. **Background Music (`BgmPlayer` wrapping `ChiptuneSequencer`):** Plays curated CC0 / CC BY 4.0 `.mp3` loops (`assets/audio/bgm-*.mp3`) via `HTMLAudioElement` (`loop = true`) without `fetch()` or `createMediaElementSource()`, avoiding `file://` CORS blocks and silent muting. Smooth JS `audio.volume` ramps handle fade-in, fade-out, track switches, and **Audio Ducking** during **Voice Narration**. If a track omits `src` or fails to load/play, `BgmPlayer` transparently falls back to `ChiptuneSequencer`.
2. **Sound Effects (`BaseSoundManager`):** Remains 100% procedural Web Audio with zero latency and 0 KB asset overhead. Adds a lazily cached white-noise `AudioBuffer`, biquad filtering, warm harmonic layering, subtle ±5% pitch variation on repeated actions, and dedicated shared stingers (`playVictory`, `playDefeat`, `playStreak`, `playBossAlert`).
3. **Game Integration:** All 9 games attach their `assets/audio/bgm-*.mp3` path to their existing track config, wire `playVictory()` / `playDefeat()` / `playStreak()` / `playBossAlert()` consistently, and `games/plane-game/game.js` migrates its legacy custom Web Audio methods onto `shared/audio.js`.

## File Map

| File | Action | Purpose |
|------|--------|---------|
| `shared/audio.js` | Modify | Add `BgmPlayer` (`HTMLAudioElement` + JS volume ramp + `ChiptuneSequencer` fallback), cached noise buffer, filtered/layered SFX upgrades, new action kinds (`explosion`, `hit`, `shield_up`, `shield_down`, `unlock`), and shared stingers (`playVictory`, `playDefeat`, `playStreak`, `playBossAlert`) |
| `assets/audio/bgm-*.mp3` (10 files) | Create | 9 per-game thematic loops (`astro`, `castle`, `dino`, `fraction`, `life`, `logic`, `plane`, `science`, `word`) + 1 shared `bgm-boss.mp3` (~96 kbps, ~-16 LUFS, ≤5 MB total) |
| `assets/audio/credits.json` | Create | Commercial-safe provenance manifest (`file`, `title`, `author`, `license`, `sourceUrl`) |
| `games/astro-math/game.js` | Modify | Wire `bgm-astro.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/castle-siege/game.js` | Modify | Wire `bgm-castle.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/dino-game/game.js` | Modify | Wire `bgm-dino.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/fraction-dash/game.js` | Modify | Wire `bgm-fraction.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/life-math/game.js` | Modify | Wire `bgm-life.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/logic-patterns/game.js` | Modify | Wire `bgm-logic.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/plane-game/game.js` | Modify | Wire `bgm-plane.mp3` + `bgm-boss.mp3`, `playVictory` / `playDefeat` / `playStreak` / `playBossAlert`, and migrate legacy oscillator SFX (`playLaser`, `playExplosion`, `playHit`, `playShieldUp`, `playShieldDown`, `playComboUp`, `playUnlock`) onto `shared/audio.js` |
| `games/science-explorer/game.js` | Modify | Wire `bgm-science.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `games/word-quest/game.js` | Modify | Wire `bgm-word.mp3` + `playVictory` / `playDefeat` / `playStreak` |
| `scripts/test-audio.js` | Create | Dependency-free Node unit tests for `BgmPlayer` playback/fallback/ducking/teardown, new SFX cues, `credits.json` license allowlist, and ≤5 MB audio budget |
| `scripts/check-all.js` | Modify | Invoke `scripts/test-audio.js` in the verification pipeline |

## Data & State Model

- **Persistent state (`ArcadeProfile`):** Unchanged schema under `audioPrefs` (`{ soundEnabled, bgmEnabled, voiceEnabled, voiceURI }`). No new `localStorage` keys.
- **Runtime state (`BgmPlayer` in `shared/audio.js`):**
  - `tracks`: map of `{ src?, volume?, bpm, lead, bass, ... }`
  - `audioCache`: map of `src -> HTMLAudioElement` (lazily created, `loop = true`, `preload = 'auto'`)
  - `failedSrcs`: `Set<string>` of URLs that emitted `error` or failed decode so subsequent `start()` calls immediately use `ChiptuneSequencer` without retrying broken files
  - `activeAudio`: currently playing `HTMLAudioElement | null`
  - `rampTimer`: single `setInterval` handle for smooth `audio.volume` interpolation (default 250ms fade, 120ms ducking ramp)
  - `ducked`: boolean (`true` scales target volume to `25%` of nominal, e.g., `0.28 -> 0.07`)
  - `fallback`: internal `ChiptuneSequencer` instance sharing the same `tracks` and `currentTrack`
- **Cleanup invariants:**
  - `bgmController.stop()` clears `rampTimer`, pauses `activeAudio`, clears `isPlaying`, and stops `fallback.stop()`.
  - `bgmController.setTrack(name)` switches tracks cleanly: pauses previous `activeAudio`, resets new track `currentTime = 0`, and starts playback if `isPlaying` is true.
  - `BaseSoundManager.stopSpeech()` clears `_pendingSpeakTimer`, resets `bgmController.setDucking(false)`, and cancels `speechSynthesis`.
  - All 9 games continue calling `bgmController.stop()` and `stopSpeech()` on `togglePause()`, game over, restart, and `returnToMenu()`.

## Verification Plan

- Unit & asset tests: `node scripts/test-audio.js` (verifies `HTMLAudioElement` playback, error fallback to `ChiptuneSequencer`, **Audio Ducking** volume targets, timer cleanup on `stop()`, all upgraded/new SFX methods, commercial-safe licenses in `assets/audio/credits.json`, and total `assets/audio/*.mp3` size ≤ 5 MB).
- Full repo verification: `node scripts/check-all.js` (syntax checks across all JS files, relative `assets/audio/*.mp3` path resolution in all 9 games, DB validation, parity checks, and unit test suites).
- Manual `file://` smoke check: open `index.html` and sample games directly via `file://` to verify `.mp3` playback, **Audio Ducking** during **Voice Narration**, Pause/Menu teardown, and SFX balance.

## Arcade Parity Checklist

- [ ] Works via `file://` (direct `HTMLAudioElement` + procedural Web Audio, no `fetch()` CORS or build step)
- [ ] Shared HUD parity preserved (`Sound`, `Music`, `Voice` binary toggles persisted in `ArcadeProfile`)
- [ ] `togglePause()`, `returnToMenu()`, and game-over stop **Background Music**, clear volume-ramp timers, and call `stopSpeech()`
- [ ] Victory vs. Defeat/Time's Up end screens use distinct `playVictory()` and `playDefeat()` stingers (`PLAT-7`)
- [ ] All audio assets verified commercial-safe (CC0 / Public Domain / CC BY 4.0) in `assets/audio/credits.json` and ≤ 5 MB total (`PLAT-9`)
- [ ] Passes `node scripts/check-all.js` with zero errors
