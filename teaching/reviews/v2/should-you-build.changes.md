# Chapter 14 "Should you build?": v2 revision change log

- **Date:** 27 Nov 2026 · **Reviser:** chapter 14 reviser
- **Files changed:** `site/chapters/should-you-build.html`, `site/chapters/should-you-build/should-you-build.model.js`,
  `should-you-build.js`, `should-you-build.model.test.js`. Glossary file and CSS unchanged.
- **Binding inputs followed:** `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.
- **Reviews applied:** `teaching/reviews/v2/should-you-build.md`, `qa/reviews/v2/should-you-build.widgets.md`,
  `research/reviews/chapters/should-you-build.v2-fact.md`.

## Numbers

| Measure | v1 | v2 |
|---|---|---|
| Main-path prose (expanders closed; no header, tables, quiz, cards, sources, hidden widget fallback) | 4,944 words | 4,502 words |
| Main path, everything read (adds tables, quiz, flashcards, header) | 6,462 words | 6,279 words |
| Header minutes | "About 14 minutes" | **About 30 minutes** (6,279 ÷ 200 ≈ 31; prose alone ≈ 23) |
| Sources | 55 | 58 (3 dropped, 6 added) |
| Quiz questions / flashcards | 5 / 0 | 7 / 8 |
| Model tests | 11 | 23 (all pass) |

The prose count is my own script (the teaching reviewer's count of v1 was about 5,200, so the scales differ by about 5%).
Main-path prose went down less than the review's 3,900 target because decision 002 adds material the review did not
foresee: the verbatim "Flying lawfully today" paragraph (twice, about 175 words each), the default sub-250 build and its
weight-class law, and the step-by-step path in "What this means for you".

## What changed

**Decision 002 and the canonical register**
- Default first build is now the **sub-250 g 3-inch analog quad** (new `#default-build`, parts table at 27 Nov prices,
  about ₹31,000–32,000, about 214 g, 25 mW video, ELRS 3.x note, fit checks). The 5-inch builds are labelled
  "the alternative" everywhere, with "5-inch Build A/B" naming so they never clash with "sub-250 Build A/B".
- Whoop step is the **Aquila20 FPV Kit (₹38,849)** with the switch rule, GST invoice, DGFT authorisation and the indoor caveat
  (D002 step 2 wording in `#for-you`). "Cheap ready-made whoop" is gone.
- **§6 "Flying lawfully today" paragraph**, verbatim, as `callout callout--legal`: after the first paragraph of
  `#build-or-buy` (id `flying-today`) and at the top of `#for-you`, the two places that tell the reader what and where they
  may fly. The one-line version is the correct answer's explanation in the new quiz Q7.
- Path totals from CF-52 in a new step table in `#whole-hobby`, in Short answers, takeaways and `#for-you`.
- `#weight-class` rewritten (CF-07, CF-08, CF-09 insurance wording, CF-11 goggles), with the UIN line and the DGCA notice.
- Every "to first flight" became "to a bench-tested drone" (figure, widget, quiz Q4), with the UIN clause.
- Video power: new legal callout (25 mW e.i.r.p., 5725–5875 MHz, lawful and forbidden channels, CF-17/18).
- "Imports win… some whoops" fixed: a whoop is a complete drone and cannot be imported (CF-20).
- Tool kit ₹9,650 everywhere (CF-49); 5-inch hours 8–20 (CF-47); 3-inch 3–7 h plus debugging; replacement waits
  1 / 1½–3½ / 2–8½ weeks (CF-48); DJI goggles "about ₹33,000–48,000" (CF-28); EV800 "about ₹11,000–11,500" (CF-30);
  LiPo wording per CF-21; WPC row per CF-16/17/19; CF-22 baggage outcomes; CF-26 rate note on the import table.
- Low fixes: iron temperatures (380/450 °C), smoke stopper 1 A condition, courier regulation 5 wording, Betaflight App
  2026.6.2, SBI RuPay 30-day window, survey arithmetic (147 of the 515), shop-coverage sentence, ELRS ratio basis, Himalaya
  "later; first trips below 2,000 m", as-of refresh dates (11 Dec 2026 and after the 1 Feb 2027 Budget), RC2 price added
  (supports quiz Q2), "about 1.6 to 1.9 times".
- Sources: removed the Unmanned Tech 5-inch guide (its 2–3 hour claim is no longer on the page), the Bardwell soldering video
  and the DJI US store pages (their cards and sentence were moved to chapter 15 or cut). Added: Zbotic BetaFPV page,
  Oscar Liang's tiny-whoop build, the sub-250 price snapshot (27 Nov), DGCA's non-TC registration notice, DoT WPC rules and
  S.O. 3368(E), and G.S.R. 606(E) for the nil filing fee. Renumbered in order of first citation.

**Teaching review**
- Short answers callout in the first screen (adapted to decision 002).
- Moved, not deleted: motor/prop/battery matching (now a Go deeper inside `#parts`), capacitor and voltage rails (Go deeper),
  joint counts and the 70% repair tally (Go deeper), 110 V arithmetic (nerd box), prices and stock-outs (Go deeper),
  3.5-inch cinewhoop (Go deeper), dealer lists and dispute windows (Go deeper), China export controls (Go deeper),
  import comparisons and GST (nerd box), the 5-inch parts lists and the 5-inch whole-hobby table (Go deeper).
- Cut as repetition of chapters 10 and 15: the three-session soldering plan (now one sentence and a link to
  `your-first-build.html#practice`), the Bardwell video and Oscar Liang build-tutorial cards (one line pointing to chapter 15),
  `#gate-two`'s table (two sentences and a link to `buying-and-importing.html#allowance`), the separate whoop myth (merged
  into the legal callout), the long US callout (one sentence).
- Merged `#who` and `#how-pay` into `#who-and-how`. "Any iron will do" myth moved to `#toolkit`. "Two expensive mistakes"
  now carries the O4 voltage warning.
- Whoop-build option and Oscar Liang tiny-whoop link card added in `#build-or-buy`.
- Jargon linked at first use (tiny-whoop, aio, awg, xt60, lipo, cell-count, vtx, analog/digital video, elrs, rtf-bnf-pnp,
  nd-filter, toothpick, cinewhoop, stator, prop-pitch, uin, nano-drone, micro-drone, ckd-skd, eirp, lihv, continuity-test,
  desoldering-wick, heat-shrink, authorised-dealer, lead-time, chargeback); "4-in-1 ESC", "XT60" explained in plain words.
- Quiz: Q5 replaced by the props-stock calculation, Q6 (TX to TX) and Q7 (where may you fly) added; every option explained.
  Flashcards `cards-build` added (the six requested plus "default first build" and "video transmitter setting").
- Phone tables: bench-hours table cut to three columns (joint counts moved to a sentence in the Go deeper); toolkit table
  three columns with "Essential" and "Recommended or nice to have" row groups (no longer sortable, since sorting would break
  the groups).
- Spare-part waits, calendar days ("1 to 3 days to big cities, 3 to 7 elsewhere"), one chapter 6 link.
- Links to the two new pages: `scenic-india.html` and `../reference/field-cards.html` in `#for-you` step 4.

**Widget (planner)**
- Rebuilt around four builds: 3-inch sub-250 analog (default), 3-inch sub-250 digital, 5-inch analog and 5-inch digital
  (alternatives). Seven controls instead of ten: build, a default-on "I already have the whoop-stage radio, analog goggles and
  simulator" toggle (teaches the step-up cost), DJI goggles (disabled with a reason for analog builds), tool kit, sourcing,
  sessions, replacement. Radio, charger and extras are now ranges, so the cost output is a range.
- Fixes for every widget finding: dead control disabled (1), small-value axis format (2), one colour series (3), output note
  wording (4), no aria-live on the note and no rewrite when unchanged (5), input guards in `cost` and `time` (6), new tests
  for express, ordering over all combinations, zero sessions, bad input, analog goggles, step-up costs (7), unused
  `landedFloor`/`baggageDuty` removed with their test (8), option labels built from the model (9), fallback now gives the
  default, the 5-inch analog and the digital figures plus the UIN clause (10), customs-hold note for imports (11).
- Model data: 5-inch analog hours 6–15 + 2–5 (CF-47), replacement weeks per CF-48, sub-250 parts from the dossier's §4.3.

## Review points rejected or adapted, and why

1. **Teaching item 3 (`#for-you` built on the 5-inch Build A, step-up ₹39,000–51,000, digital upgrade ₹69,000–76,000):**
   superseded by decision 002 §8, which makes the sub-250 build the default. Rewritten as the D002 four-step path with CF-52 sums.
2. **Teaching item 1 (Short answers quoting 5-inch hours and costs):** kept the callout, but the answers lead with the
   sub-250 default and the CF-52 path total; 5-inch figures appear as the alternative.
3. **Teaching item 4 wording "Your first build need not be a 5-inch":** the default is already a 3-inch all-in-one, so the
   sentence reads "need not even be the 3-inch" and the whoop build is offered as a gentle option, not the recommendation.
4. **Teaching item 8 (drop the goggles choice as well):** a DJI goggles menu is kept, disabled for analog builds, because
   CF-51's ₹1.16–1.33 lakh range is computed with the Integra and Goggles 2, while CF-28 starts at the N3.
5. **Fact item 20 (update MS830L, Zeus and camera to 27 Nov prices):** the 5-inch and tool tables keep their 15 Nov snapshot,
   which the reviewer allowed; the default build uses the 27 Nov Zeus price (₹3,843).
6. **Fact item 31 (recompute the NRI baggage row):** moot; teaching item 2 removed the table in favour of chapter 10.
7. **Fact item 17 "without a lawyer":** dropped rather than sourced.
8. **Teaching guidance to cut true repetition vs. decision 002 §6:** the verbatim paragraph appears twice because both
   `#build-or-buy` and `#for-you` tell the reader what and where they may fly; the binding rule wins.

## Checks

- `node tools/check-site.js`: no errors or warnings in this chapter's files (the two new pages already exist, so their links
  resolve). 47 errors elsewhere, none mine.
- `node tools/test.js`: 343 pass, 0 fail (23 in this chapter's model).
- `node tools/smoke.js site/chapters/should-you-build.html --widths 360,1280 --viewport-only --shots qa/screenshots/v2/should-you-build`:
  2/2 passed, no overflow; usual checkbox and radio touch-target notes. 360 px screenshot opened and looks right.

## Requests for shared files and other owners

- Curriculum owner: set `should-you-build` minutes to 30 in `teaching/curriculum-v1.json` and rebuild `course.js`.
- Chapter 9 (choosing-your-path): digital all-in "₹1.16 to ₹1.32 lakh" should be ₹1.33 lakh (CF-51).
- Guardian: CF-48's replacement waits (1½–3½ / 2–8½ weeks) differ from the first-build dossier (1–4.5 / 2–8); the page
  follows CF-48. With CF-48's import weeks the planner's express case runs to about 7.7 weeks for a 5-inch at three
  sessions a week, against CF-48's "2–7.5".
- Site kit: `assets/data/offline-manifest.js` is out of date (check-site warning): run `node tools/build-offline.js` and
  `node tools/build-search.js` at integration.
