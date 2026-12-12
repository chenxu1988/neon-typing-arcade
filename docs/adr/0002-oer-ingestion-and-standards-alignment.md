# Offline OER Ingestion, California Standards Alignment, and Year-Long Longevity

We keep all curriculum content as static, zero-build files (`db/*.js`) populated through a staged offline ingestion pipeline rather than live runtime quiz APIs. Every item aligns to official California Grade 3–5 frameworks (CA CCSS Math/ELA, CA NGSS Science, CA HSS History-Social Science) using CAASPP/CAST question-stem phrasing, and carries `standard` and `source` metadata validated against `db/standards-catalog.json` and `db/sources.json`.

## Considered Options

- **Live runtime quiz/standards APIs:** Rejected because `PLAT-1` requires `file://` and offline Chromebook compatibility without CORS, rate-limit, school-firewall, or third-party schema drift risks.
- **CC BY-NC, CC BY-SA, or proprietary textbook/site scraping (e.g., ReadWorks, CommonLit, Wiktionary, TPT):** Rejected because `ARCH-4` plans commercial paid access; non-commercial and ShareAlike viral obligations conflict with proprietary paid distribution. Approved sources are restricted to Public Domain, CC0, CC BY 4.0, MIT/BSD, and Datamuse (e.g., Learning Commons Knowledge Graph, CA CDE, Illustrative Mathematics CC BY, OpenSciEd CC BY, WordNet, Project Gutenberg, NASA/NOAA/USGS, Library of Congress).
- **Purely hand-authored static MCQ banks under random shuffle:** Rejected because 120–150 static items exhaust in 2–3 weeks of daily play, far short of a 180-day school year (~2,700–3,600 encounters/grade).

## Consequences

- `scripts/validate-db.js` validates `standard` and `source` IDs (gradual backfill with coverage reporting before flipping to 100% required) and enforces CAASPP-style wording and distractor lint rules.
- `index.html` renders required CC BY / BSD attribution from `db/sources.json` and displays Standards Mastery only in the Parent Report, keeping gameplay HUDs uncluttered.
- Year-long practice longevity is achieved by pairing static facts with parameterized Question Templates (across Math, ELA, Science, and History), tagging procedural generator tiers with standard codes, and adding a Leitner-style Mastery Schedule in `shared/profile.js`.
