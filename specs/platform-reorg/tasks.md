# Tasks — Platform Folder & Spec Reorganization

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Done`

## Implementation Checklist

- [x] **Task 1:** Move all 8 games into `games/<slug>/{index.html,style.css,game.js}` using `git mv` (`REQ-1`).
- [x] **Task 2:** Rewrite relative paths in all 8 games (`index.html`, `style.css`, `game.js`) to use `style.css`/`game.js` locally and `../../` for `shared/`, `db/`, `assets/`, `bgm.ogg`, and `index.html` (`REQ-3`).
- [x] **Task 3:** Update root `index.html` game card `href` and `data-base-href` attributes to `games/<slug>/index.html`, verifying `?grade=3|4|5` deep-linking stays intact (`REQ-3`).
- [x] **Task 4:** Upgrade `scripts/check-all.js` to discover `games/*/game.js` and validate all relative local paths in root `index.html` and `games/*/{index.html,style.css,game.js}`; update `.github/workflows/ci.yml` to run `node scripts/check-all.js` (`REQ-4`).
- [x] **Task 5:** Create root `requirements.md` and `design.md`, migrate `TASKS.md` into root `tasks.md` (with `platform-reorg` tracked), and remove stale `PLAN.md` (`REQ-2`).
- [x] **Task 6:** Update `.agents/skills/spec-driven/SKILL.md`, `.agents/rules/architecture.md`, and `README.md` to reflect the new layout (`REQ-5`).
- [x] **Task 7:** Run `node scripts/check-all.js`, verify zero broken paths or orphaned files, mark this spec `Status: Done`, and check off all tasks (`REQ-1`–`REQ-5`).
