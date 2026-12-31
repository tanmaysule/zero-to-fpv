# Research Dossier Template

Copy this structure exactly into `research/dossiers/<topic-id>.md`.

```markdown
# <Topic title>

- **Topic ID:** <id>
- **Part:** <part from topic map>
- **Status:** draft | in-review | final | final-with-open-issues
- **Last verified:** 2026-11-xx
- **Recency sensitivity:** high | medium | low

## 1. Beginner summary
150–250 words. Plain English, no unexplained jargon. What a newcomer must walk away knowing.

## 2. Key facts
| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | ... | ... | VERIFIED | [S1][S4] | 2026-11 |
(8–30 rows. These rows are machine-read for cross-topic consistency checks: one fact per row,
explicit units, explicit dates for volatile facts.)

## 3. Detailed findings
Organise by the brief's key questions (use them as `###` headings). Every non-trivial claim cited.
Explain *why*, not just *what*. Give numbers with units and realistic ranges.

## 4. Data tables
Specs, weights, flight times, prices (₹ and/or USD with date and source), comparison tables.

## 5. India-specific notes
What is different in India: law, availability, prices, climate, geography, culture, community.

## 6. Misconceptions & beginner pitfalls
"Myth → Reality" pairs, each cited where possible.

## 7. Uncertainty, disagreements, fast-changing items
What experts disagree on, what is likely to change soon, what you could not pin down.

## 8. Teaching hooks
Analogies, mental models, demo ideas, interactive-widget ideas (with the variables and formulas they
would use), diagram ideas. These are suggestions for the teachers.

## 9. Best existing learning material (curated)
The learner has asked: *"if there is already good enough material, link it and ask me to read it;
if not, build it yourself."* So for this topic, find the **best existing explanations** on the open
web (articles, official docs, videos, interactive pages, courses) and judge them honestly.

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | ... | ... | article / video / docs / interactive / course | 2025-xx | beginner / intermediate / deep | EXCELLENT / GOOD / OUTDATED / AVOID | ... | e.g. "US-centric", "pre-2024 firmware" |

Then answer in 2–5 sentences: **Is existing material good enough for a beginner in India on this
topic, or must we build our own? Which sub-areas have no good material?** (This decides what the
teachers link to versus build.)

## 10. Open questions
Things that could not be verified. Be explicit.

## 11. Sources
[S1] ... (format per process/standards/sourcing-standard.md)

## 12. Review log
| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
```
