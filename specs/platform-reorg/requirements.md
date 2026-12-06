# Requirements — Platform Folder & Spec Reorganization

- **Slug:** `platform-reorg`
- **Status:** `Done`
- **Tracking:** `TASKS.md` (migrating to root `tasks.md`) / Linear (`—`)

## Goal

Reorganize the repository from a flat root of 24+ game files into a scalable `games/<slug>/` platform layout and unify planning around the Kiro-style `requirements.md` / `design.md` / `tasks.md` trio before launching publicly to hundreds of students.

## Functional Requirements

- **REQ-1 (Per-Game Directories):** Move all 8 existing games into `games/<slug>/` (`plane-game`, `dino-game`, `astro-math`, `word-quest`, `fraction-dash`, `science-explorer`, `life-math`, `castle-siege`) using standardized filenames `index.html`, `style.css`, and `game.js` (via `git mv` to preserve history).
- **REQ-2 (Root Platform Spec Trio):** Replace root `PLAN.md` and `TASKS.md` with platform-level `requirements.md`, `design.md`, and `tasks.md` at the repo root. Preserve all active backlog and phase history from `TASKS.md` inside root `tasks.md`, and remove stale `PLAN.md`.
- **REQ-3 (Relative Path & Deep-Link Integrity):** Update all relative paths inside every moved game (`../../shared/*`, `../../db/*`, `../../assets/*`, `../../bgm.ogg`, `../../index.html`) and all hub card links in root `index.html` (`games/<slug>/index.html`, keeping `?grade=3|4|5` deep-linking intact). Every game must load assets, audio, styles, and scripts cleanly under both `file://` and HTTP hosting.
- **REQ-4 (Automated Path & Parity Verification):** Update `scripts/check-all.js` to scan `games/*/game.js` and validate that every local relative path referenced in root `index.html` and `games/*/{index.html,style.css,game.js}` exists on disk. Update `.github/workflows/ci.yml` to run `node scripts/check-all.js`.
- **REQ-5 (Docs, Rules & Skill Alignment):** Update `.agents/skills/spec-driven/SKILL.md`, `.agents/rules/architecture.md`, and `README.md` to match the `games/<slug>/` structure and root `requirements.md` / `design.md` / `tasks.md` layout.

## Non-Goals (Out of Scope)

- No gameplay, UI, or curriculum behavior changes in any of the 8 games.
- No retroactive per-game `requirements.md` / `design.md` / `tasks.md` files for the 8 already-shipped games.
- No moving `shared/`, `db/`, `assets/`, or `bgm.ogg` out of their current top-level locations.
- No internal refactoring of `plane-game` or implementation of `shared/game-shell.js` (those stay separate tasks).

## Open Questions

- None.
