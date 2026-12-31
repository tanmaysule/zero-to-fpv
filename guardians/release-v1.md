# Release v1: Zero to FPV, India edition (15 November 2026)

## What shipped

Static site in `site/`, opens by double-click (file://) and publishes on GitHub Pages. No server, CDN or fonts.

**Pages**
- Home (`index.html`), 404, and 18 chapters in 7 parts (word counts are approximate, including sources):
  1 World of drones (6.7k), 2 Sizes, weights, flight times (5.7k), 3 How a quad flies (6.7k),
  4 Power and batteries (7.1k), 5 Radio, video, goggles (6.9k), 6 Brains and flight modes (5.8k),
  7 Indian drone law (6.2k), 8 Where you can fly (7.2k), 9 Choosing your path (4.9k),
  10 Buying and importing (6.3k), 11 What it costs (5.8k), 12 Learning to fly (6.8k),
  13 First flights and safety (7.9k), 14 Should you build (8.7k), 15 Your first build (7.6k),
  16 Scenic flying (8.4k), 17 Filming your flights (7.4k), 18 Community and growth (5.5k).
  About 120,000 words of chapter text in all.
- Reference: questions answered (about 5.5k), roadmap (about 9.3k), glossary (about 267 terms, built in the browser from the per-chapter data files), about (about 2k).
- Research library: 57 dossiers rendered to `site/library/` (46 drafts, 11 checked, 0 reviewed). Full-text search index (81 pages, 2,039 sections).

**Interactives (19 widgets, all with no-JavaScript fallbacks):** weigh your drone vs the 250 g line; weight budget by class; tilt/thrust/sideways push; pack size, current and flight time; range/power/terrain; failsafe behaviour; "what does my quad need" (law); airport-ring colour check; first-year budget; border check for an import cart; import vs buy in India; learning-time estimator; charge current/time; build planner; build-time planner; altitude and heat calculator; battery energy and airport rules; camera uptilt vs speed; analog channel planner for group flying. Model maths is in pure functions with unit tests (173 tests pass).

**Quality gates at release:** `node tools/check-site.js` 0 errors (6 warnings: http:// links inside cited library sources); `node tools/test.js` 173/173; `node tools/smoke.js` run on every site page at 360 and 1280 px.

## Honest v1 status

- Most dossiers are **unreviewed drafts**. Only 11 legal and safety dossiers had a critical-claims check; none has been through a full review loop. Chapters are marked "v1 draft".
- Facts that move (law, prices, import rules, DJI/US status) carry as-of dates (Nov 2026) and will go stale.
- **Fix made at integration:** baggage duty above the allowance is **35%**, not 38.5%. Notification No. 07/2025-Customs (in force 2 Feb 2025) exempted heading 9803 from the Social Welfare Surcharge. Chapters already said 35% and call 38.5% outdated; a correction note was added to `research/notes/friend-import-customs-evidence.md` (the memo still says 38.5% below the note). Chapter 10's quiz distractor and widget use 35%.
- Glossary: duplicate concepts merged (licence-free band, micro drone); two near-duplicates (capacitor, low-ESR capacitor) kept as separate entries.
- Plain-text "chapter N" mentions were turned into links; prev/next, menu and home are generated from `course.js`.
- Author-reported gaps and open items: no separate author reports were passed to the integration step, so the items below are those visible in the files (the "not sure" callouts in chapters, the library's open-questions lists, e.g. the CBIC import exchange rate and postal duty waiver in `india-prices-taxes-landed-cost`). Collect the authors' own lists before the next release.
- Not done in browsers by a human: real-device phone testing, screen-reader pass.

## Backlog for next month

1. Full review loops (devil's advocate, teaching review) for every dossier and chapter; promote drafts to reviewed.
2. Research the 8 synthesis topics that have no dossier yet.
3. Sub-250 g cinewhoop build (a second build chapter or path).
4. The full site architecture in `process/standards/site-architecture.md` (v1 uses only its section 3 design system).
5. Verify every UNCERTAIN fact; build the volatile-facts register and refresh as-of dates.
6. Collect author-reported gaps, check the library's http:// links, and test on real phones.
