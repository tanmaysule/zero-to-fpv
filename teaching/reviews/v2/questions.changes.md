# Change log: "Your questions, answered" (`site/reference/questions.html`), v2

- **Date:** 27 Nov 2026 · **Reviser:** teacher (reference page)
- **Applied:** `research/reviews/chapters/questions.v2-fact.md` (3 high, 16 medium, 10 low), checked against
  `guardians/canonical-facts-v2.md` and `guardians/decisions/002-learner-path-v2.md`.
- **Words (prose, without the source list):** 3,556 before → 4,682 after. **Minutes:** 15 → 20.
  The growth comes mostly from the mandatory §6 paragraph (twice, about 140 words each), the new
  six-row cost list for the D002 path and the register's fuller wordings for insurance, goggles and penalties.

## What changed

- **Flying lawfully today.** The "Read this first" callout now carries the D002 §6 paragraph verbatim
  (`callout--legal`, `id="flying-today"`), with [4] after the Rule 14 sentence and [1][2] after the
  suspension sentence. The same paragraph opens "What this means for you". Questions 3, 5, 8, 11 and 14
  point back to it, and #q5's short answer ends with the D002 one-line version. Both callouts were checked
  by script against the decision text: verbatim.
- **#q9 costs (finding 2).** Rebuilt on the D002 path: start ₹9,000–12,100; Aquila20 FPV Kit ₹38,849
  (+₹3,415 spare packs) with the switch rule; Build B ₹40,000–47,000 with tools and charger; path
  ₹88,000–1.02 lakh; Build A upgrade ₹86,000–1.03 lakh more; 5-inch as the alternative (₹1.16–1.33 lakh,
  never 1.32); DJI drones closed. Badge "Prices read 27 Nov 2026". GST sentence per CF-25 (finding 14).
- **#for-you (finding 3).** Now a four-step list: this month (Pocket on ELRS 3.x, cells, Liftoff, drill
  gates, soldering), the whoop with the indoor caveat, build now and fly later, monthly DGCA check.
- **Weights and times (findings 4, 5, 27).** Size-ladder table and #q2–#q4 use CF-33 and CF-35
  (sub-250 205–245 g, 273–278 g on a 4S 850 pack; 5-inch about 550–710 g; 7-inch about 9 min on LiPo,
  15–20 on Li-ion; "plan on two-thirds of any box figure"). Added an Aquila20 row (about 120 g, about
  10 min, maker's figure). Avata 2: 23 min rated, about 16 real. Green zone adds the 200 ft band near
  airports. LR4 myth names the BetaFPV Lava pack. #q4 gives Build B's expected 214 g. "Micro quads of
  1.6–4 inches" became "small quads", so "micro" means only the legal class on this page.
- **#q5 law (findings 6–9, 20).** Badge 27 Nov; nano bullet per CF-08; micro bullet per CF-09; goggles
  per CF-11; penalties per CF-13; "about 180–190" type-certified models (CF-04) and the email route per
  CF-03.
- **#q6 imports (findings 10, 21).** Badge 27 Nov; "No allowance covers a drone"; "Loose parts are fine";
  new "Buying in India" paragraph per CF-05; battery wording per CF-21.
- **#q7 (finding 22).** iFlight claim and dead source [40] removed; BetaFPV warranty is exchange or store
  credit; DJI bullet says DJI drones are closed to you (cites the dealer page).
- **#q8 (findings 11–13, 28).** Short answer names the Aquila20 kit and the sub-250 g 3-inch, "buy and
  build now, fly once it holds a UIN"; bench time per CF-47; calendar per CF-48; Unmanned Tech claim and
  source [45] deleted; survey caveat added; legal note rewritten for Build B with the 5-inch as the micro
  alternative. Links to `should-you-build.html#default-build`.
- **#q11 (findings 15, 16, 23).** "at least 5 to 10 hours" (no "ideally"); scenic estimate gated by
  registration and the monsoon note; DJI aside says it is not an option in India; drill gates linked.
- **#q12.** Aquila20 N/S/M modes named.
- **#q13 (finding 17).** Path named (Build B then Build A); nano still needs a UIN.
- **#q14 (findings 18, 19, 21, 24, 25, 26).** IN866 named as unlawful; ELRS 4.x/3.x action; e.i.r.p. and
  lawful channels; accident route per CF-15 with a link to the law chapter; Mumbai item carries
  `data-recheck="2026-12-13"`; battery wording per CF-21.
- **New pages linked:** `chapters/scenic-india.html` (#q11, #q13, #for-you) and
  `reference/field-cards.html` (#q14, #for-you). Also added links to where-you-can-fly (#q3) and
  scenic-flying (#q13).
- **Header and status (finding 29).** As-of badges 27 Nov 2026; draft note replaced by the v2 status line
  the revised chapters use; "Accessed 27 Nov 2026" for the sources the fact reviewer re-read ([1] and [2]
  marked re-confirmed).
- **Sources.** 82 entries, renumbered in order of first citation. Removed: Unmanned Tech build guide
  (claim gone), iFlight warranty (HTTP 404), TujoRC Mobula8 page (whoop superseded). Added: Zbotic
  BetaFPV brand page (Aquila20 price and stock, 27 Nov), BetaFPV Aquila20 FPV Kit product page, and the
  `sub-250-build-2026` dossier (Build A/B prices and weights). Reused [54] (dealer "authorised entities")
  in #q7.

## Review points rejected or changed

- None rejected. Two adjustments: finding 1's "you may keep the title" — kept "Read this first" with the
  subtitle "Flying lawfully today"; finding 3's paragraph became a four-step list for phone reading, same
  content, and "read the box at the top" became "read the box above" because the paragraph is now repeated
  inside that section.
- Finding 4 suggested "Nano only at 250 g or less with the pack you fly" for the sub-250 row; used as is.
  The 7-inch weight (0.87–1.48 kg) was kept because the reviewer re-verified it from [11].

## Checks

- `node tools/check-site.js`: no errors or warnings in `reference/questions.html` (the two new pages exist,
  so no missing links). The checker still exits 1 for other pages (what-it-costs source ids,
  filming-your-flights glossary terms, a buying-and-importing anchor).
- `node tools/test.js`: all pass.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 pass; 360 px screenshot looked at.
