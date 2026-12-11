# Structured Missed Items with Legacy String Fallback

Game sessions log **Missed Items** via `ArcadeProfile.recordSession()`, which deduplicates entries in `localStorage` and sync merges by splitting `"key — answer"` strings on `" — "`. Several procedural games (`fraction_dash`, `life_math`) previously logged labels like `"Build — 3/4"` or `"Clock — 3:45"`, causing every missed build or clock item to collide on a single generic prefix key (`"Build"`, `"Clock"`), while `dino` logged `"Spell: <word>"` with no separator.

We decided that all procedural and typing games pass structured `{ item, key, answer, meta }` objects for **Missed Items**, while keeping a legacy string parser on read and clearing both the structured key and legacy key on a correct answer. This guarantees unique deduplication and exact question reconstruction without a breaking `localStorage` schema migration for existing player profiles.

## Considered Options

- **One-time `localStorage` migration in `shared/profile.js`**: Rejected because `profile.js` would need game-specific parsing rules for every game's historical label formats, coupling shared profile storage to individual game internals.
- **Drop legacy string entries**: Rejected because players would silently lose their existing review queue and Parent Report history on upgrade.

## Consequences

- Each game's **Smart Review** loader must accept both `entry.meta` and legacy string-only entries until legacy entries are naturally cleared.
- When a player answers a previously missed item correctly, games that changed key format must call `clearMissedItem()` for both the new canonical key and the legacy key so old entries do not linger in `missedLog`.
