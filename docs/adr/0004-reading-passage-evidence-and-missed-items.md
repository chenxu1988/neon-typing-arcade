# Reading Passage Evidence Mechanics and Question-Level Missed Items

Unlike every existing game in the arcade—which pairs standalone 1-to-1 questions with flat `missedLog` entries—**Story Detective** (`games/story-detective/`) organizes content around a parent **Reading Passage** containing three child questions (Key Detail/Inference, **Text Evidence**, and Main Idea/Theme). We decided to model **Missed Items** at the individual question level (using ADR `0001` structured `{ item, key, answer, meta }` entries referencing `passageId` and `questionId`), pad **Smart Review** runs missed-first up to a full 9-question run, and use a hybrid **Text Evidence** interaction where players stage a sentence in the passage (click or `↑/↓`) and confirm with `Enter` or **Submit Evidence**.

## Considered Options

- **Passage-level Missed Items**: Rejected because missing one question out of three would force students to re-answer two questions they already mastered, conflicting with `GLOSSARY.md`'s question-level **Missed Item** definition.
- **Unpadded missed-only Smart Review runs**: Rejected because a 1–2 question run would break the settled 9-question (`FEN-47`) star and mastery fairness; uncredited post-run **Practice Drill** already covers short missed-only retries.
- **Single-click instant submit on Text Evidence sentences**: Rejected because it collides with on-demand click-to-read **Voice Narration** and invites accidental misclicks on Chromebooks.
- **Pure 4-choice MCQ for Text Evidence**: Rejected because selecting a proving sentence directly inside the **Reading Passage** mirrors CAASPP active evidence tasks while staying keyboard-accessible.

## Consequences

- `db/reading-bank.js` stores each **Reading Passage** as an indexed array of sentences, and every question (including MCQ questions) stores `evidenceSentences: [idx, ...]` so right/wrong feedback always highlights the proving sentence(s) in the passage.
- **Smart Review** loads each parent **Reading Passage** with only its missed child question(s) first, then pads remaining slots with fresh passages/questions to 9 total; **Practice Drill** replays only that run's missed questions uncredited.
- On **Text Evidence** questions, clicking or arrowing to a sentence stages it and exposes an inline listen control for **Voice Narration**; only `Enter` or **Submit Evidence** grades the answer.
