# File-Safe Hybrid Audio Architecture (CC0 `.mp3` Loops + Procedural Web Audio SFX)

We separate **Background Music** from **Sound Effects** inside `shared/audio.js` using a hybrid architecture that remains 100% `file://` and static-hosting compatible (`PLAT-1`). **Background Music** plays curated, commercial-safe (CC0 / Public Domain preferred; CC BY 4.0 allowed and logged in `db/sources.json`) `.mp3` loops (~96 kbps, loudness-normalized to ~-16 LUFS, capped at ≤5 MB total under `assets/audio/`) directly via `HTMLAudioElement` with smooth JavaScript `audio.volume` ramps for fade-in/out and **Audio Ducking**, falling back automatically to the procedural `ChiptuneSequencer` if a file fails to load. **Sound Effects** stay 100% procedural in Web Audio (`BaseSoundManager`), upgraded with cached noise buffers, biquad filters, warm harmonic layering, subtle pitch variation, and shared stingers (`playVictory`, `playDefeat`, `playStreak`, `playBossAlert`) while **Voice Narration** remains isolated under `ARCH-6`.

## Considered Options

- **Web Audio `fetch()` + `decodeAudioData()` or `createMediaElementSource()` for BGM:** Rejected because `fetch()` fails with CORS errors on `file://`, and Chromium silently mutes `HTMLAudioElement` streams routed through `createMediaElementSource()` on `file://` origins. Direct `HTMLAudioElement` playback with JS `volume` ramping works reliably across Chrome, Edge, Firefox, Safari, and `file://`.
- **`.ogg` audio format:** Rejected because Safari and iOS WebKit do not universally support `.ogg` Vorbis playback; `.mp3` works across every target desktop and Chromebook browser.
- **100% procedural Web Audio BGM:** Rejected because real-instrument and modern-indie CC0 loops deliver a much larger perceptual quality jump per effort while staying under a 5 MB total budget (10 tracks: 1 signature loop per game + 1 shared Boss loop).
- **External sample packs for SFX:** Rejected because procedural Web Audio SFX have zero load latency, zero `file://` pooling/overlap quirks, and zero bundle weight.
- **Free-tier AI music generators or CC BY-NC / CC BY-SA stock libraries:** Rejected because `ARCH-4` plans commercial paid access; non-commercial and ShareAlike licenses conflict with paid distribution.

## Consequences

- Game HUDs retain the 3 binary toggles (`Sound`, `Music`, `Voice`) backed by loudness-normalized tracks and a balanced default mix (~28% BGM, ~7% ducked during **Voice Narration**, crisp SFX, loudest Voice).
- Legacy per-game raw oscillator SFX (notably in `games/plane-game/game.js`) consolidate into `shared/audio.js`, and all 9 games use distinct `playVictory()` / `playDefeat()` / `playStreak()` / `playBossAlert()` cues matching `PLAT-7`.
- Any CC BY 4.0 **Background Music** track must be registered in `db/sources.json` alongside curriculum sources so attribution surfaces automatically.
