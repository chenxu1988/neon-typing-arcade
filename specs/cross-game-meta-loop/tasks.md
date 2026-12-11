# Tasks — Cross-Game Meta-Loop

- **Spec:** `./requirements.md` | `./design.md`
- **Status:** `Not Started`

## Implementation Checklist

- [ ] **Task 1:** Extend `shared/profile.js` with `equipped.avatar`, `stickers`, `questsCompleted`, `dailyQuests`, `streak.graceWeek` (1-day weekly grace freeze) normalization, `BADGE_CATALOG` milestones (`all_rounder`, `daily_hero`, `streak_7`, `mastery_8`), Hub Avatar `SHOP_ITEMS`, `STICKER_CATALOG`, and `purchaseSticker()` (`REQ-2`, `REQ-5`, `REQ-6`, `REQ-7`).
- [ ] **Task 2:** Implement deterministic Daily Quest generation (`getDailyQuests()`), `getSmartReviewTarget()` (`SMART_REVIEW_GAMES`: `plane`, `word_quest`, `science_explorer`, `castle_siege`), `recordSession()` quest/milestone evaluation + Star rewards, and `computeExplorerRank()` in `shared/profile.js` (`REQ-1`, `REQ-2`, `REQ-4`, `REQ-6`).
- [ ] **Task 3:** Add shared progress-bar, quest-card, Smart Review pill, and sticker-grid styles in `shared/ui.css` (`REQ-3`, `REQ-4`, `REQ-5`).
- [ ] **Task 4:** Update `index.html` to render equipped avatar + Explorer Rank pill + Streak in top profile bar, Hero Spotlight (`#daily-quests-panel`: single "Up Next" CTA + 3-dot quest meter/expandable drawer + Smart Review link) above the game grid with `?grade=` links and active-grade mastery pip highlight, Sticker Album modal (`#sticker-modal`), Star Shop Hub Avatars, and Parent Report meta-loop stats (`REQ-3`, `REQ-4`, `REQ-5`, `REQ-7`).
- [ ] **Task 5:** Run `node scripts/check-all.js` and Node smoke tests for `shared/profile.js` (daily quests, rank calculation, sticker purchase, export/import), and audit all `REQ-1`–`REQ-7` (`REQ-7`).
