# Design — Platform Folder & Spec Reorganization

- **Spec:** `./requirements.md`
- **Status:** `Done`

## Architecture Overview

Move all 8 games from the flat repository root into `games/<slug>/` with uniform filenames (`index.html`, `style.css`, `game.js`), keep shared runtime modules (`shared/`, `db/`, `assets/`, `bgm.ogg`) at the root, and replace `PLAN.md` + `TASKS.md` with platform-level `requirements.md`, `design.md`, and `tasks.md` at the root.

Because `shared/` and `db/` contain zero hardcoded asset or page paths, every path update is isolated to `index.html` and the moved game files (`games/<slug>/{index.html,style.css,game.js}`).

## File Map

| Current Path | New Path / Action | Purpose |
|---|---|---|
| `plane-game.html`, `plane-style.css`, `plane-game.js` | `games/plane-game/{index.html,style.css,game.js}` (`git mv`) | Neon Plane Typing |
| `dino-game.html`, `dino-style.css`, `dino-game.js` | `games/dino-game/{index.html,style.css,game.js}` (`git mv`) | Dinosaur Adventure Typing |
| `astro-math.{html,css,js}` | `games/astro-math/{index.html,style.css,game.js}` (`git mv`) | Astro Math Defense |
| `word-quest.{html,css,js}` | `games/word-quest/{index.html,style.css,game.js}` (`git mv`) | Word Quest |
| `fraction-dash.{html,css,js}` | `games/fraction-dash/{index.html,style.css,game.js}` (`git mv`) | Fraction Pizza Dash |
| `science-explorer.{html,css,js}` | `games/science-explorer/{index.html,style.css,game.js}` (`git mv`) | Science Explorer |
| `life-math.{html,css,js}` | `games/life-math/{index.html,style.css,game.js}` (`git mv`) | Time, Money & Area Dash |
| `castle-siege.{html,css,js}` | `games/castle-siege/{index.html,style.css,game.js}` (`git mv`) | Castle Siege |
| `index.html` | Modify | Update card `href` & `data-base-href` to `games/<slug>/index.html` |
| `PLAN.md` | Delete (`git rm`) | Retired monolithic plan |
| `TASKS.md` | Rename/replace with root `tasks.md` | Platform-level task index & backlog |
| `requirements.md`, `design.md` | Create at root | Platform-level requirements & architecture overview |
| `scripts/check-all.js` | Modify | Scan `games/*/game.js` + validate all relative paths in HTML/CSS/JS |
| `.github/workflows/ci.yml` | Modify | Run `node scripts/check-all.js` |
| `.agents/skills/spec-driven/SKILL.md` | Modify | Document root trio + per-game/per-feature `specs/<slug>/` |
| `.agents/rules/architecture.md` | Modify | Document `games/<slug>/` layout |
| `README.md` | Modify | Update file layout and game paths |

## Relative Path Rewrite Rules

Inside every `games/<slug>/`:
- **HTML (`index.html`)**:
  - Local stylesheet/script: `<old-name>.css` -> `style.css`, `<old-name>.js` -> `game.js`
  - Shared/DB/Assets/Hub: `shared/...` -> `../../shared/...`, `db/...` -> `../../db/...`, `assets/...` -> `../../assets/...`, `bgm.ogg` -> `../../bgm.ogg`, `index.html` -> `../../index.html`
- **CSS (`style.css`)**:
  - `url('assets/...')` / `url("assets/...")` / `url(assets/...)` -> `../../assets/...`
- **JS (`game.js`)**:
  - String references to `assets/...`, `bgm.ogg`, `index.html` -> `../../assets/...`, `../../bgm.ogg`, `../../index.html`
- **Root `index.html`**:
  - Card `href="<slug>.html"` and `data-base-href="<slug>.html"` -> `games/<slug>/index.html` (preserving `?grade=3|4|5` query append logic).

## Data & State Model

- **Persistent state (`localStorage` / `ArcadeProfile`):** Unchanged. `localStorage` is origin-scoped (or file-origin scoped), and all profile keys (`arcadeProfile`, legacy keys) remain identical.
- **Runtime state & cleanup invariants:** Unchanged (Non-Goal: zero gameplay logic modifications).

## Verification Plan

1. **Automated check (`node scripts/check-all.js`)**:
   - `node --check` on every `.js` file under `games/*/`, `shared/`, `db/`, `scripts/`.
   - `node scripts/validate-db.js` passes.
   - Parity checks (`stopSpeech`, `MAIN MENU`, IIFE on new games, `localStorage` guard) pass across all 8 `games/*/game.js`.
   - New **relative path validator** resolves every local `href`, `src`, CSS `url(...)`, and JS `'assets/...'` / `'bgm.ogg'` / `'index.html'` reference in root `index.html` and `games/*/{index.html,style.css,game.js}` against disk and fails if any target file is missing.
2. **Git & CI check**:
   - `git status` confirms clean renames (`R`) and no orphaned root game files.
   - `.github/workflows/ci.yml` invokes `node scripts/check-all.js`.
