# Change log v2: What it costs in ₹ (chapter 11)

- **Reviser:** teacher (chapter 11), 27 Nov 2026.
- **Inputs:** teaching review `teaching/reviews/v2/what-it-costs.md`; widget review `qa/reviews/v2/what-it-costs.widgets.md`; fact review `research/reviews/chapters/what-it-costs.v2-fact.md`; binding `guardians/canonical-facts-v2.md` and `guardians/decisions/002-learner-path-v2.md`.
- **Files:** `site/chapters/what-it-costs.html`, `site/chapters/what-it-costs/what-it-costs.model.js`, `what-it-costs.js`, `what-it-costs.model.test.js`, `site/assets/data/glossary/what-it-costs.js`.

## Words and reading time

| Measure (expanders closed, sources excluded) | Before | After |
|---|---|---|
| Main path (prose, tables, cards, quiz) | 4,841 | 5,904 |
| Main path, prose only (no tables, link cards or quiz) | 3,486 | 4,633 |
| Whole article, expanders open | 4,932 | 7,264 |

**Header minutes: 29** (about 5,860 words read at 200 a minute; the hidden no-JS fallback is not counted). Was "12".
The main path grew because the page now prices the decision-002 path, carries the "Flying lawfully today" paragraph and the whoop's legal caveats, answers the time half of question 9, and has six quiz questions and seven flashcards. Detail moved into nine expanders.

## What changed

**Facts and path (decision 002, CF register).**
- "Flying lawfully today" paragraph added verbatim as `callout--legal` (id `flying-today-note`) right after the hook, with the bridge sentence. The whoop section and "What this means for you" link back to it; a checklist item asks the reader to confirm it.
- The short-answer table is now the path, step by step, with CF-52 figures: now ₹9,000–12,100; Aquila20 kit ₹38,849 (+₹3,415 spare packs); first build (sub-250 g 3-inch analog) ₹40,000–47,000 plus a LiPo bag; analog path in all about ₹88,000–1.02 lakh; digital upgrade about ₹86,000–1.03 lakh more. The 5-inch builds (₹59,000–74,000; ₹1.16–1.33 lakh) are labelled alternatives. Figure 1 is redrawn to match.
- Step 2 is rebuilt around the Aquila20 FPV Kit: stock situation, switch rule, D002 indoor caveat, and the CF-05 registrability warning. Whoop weight is now 25–75 g; the Aquila20 is about 120 g. The whoop bill is the kit plus the spare pair.
- Step 3 opens with the sub-250 g 3-inch analog build and its parts table (plain part names, VTX set to 25 mW). It also covers why nano, why analog first, the lawful channels (CF-17/18) and the 250 g weigh-in.
- New "Later: the digital scenic camera" section covers sub-250 Build A and DJI goggles about ₹33,000–48,000 (CF-28). It links to `scenic-india.html`.
- New "The 5-inch alternative" section gives the micro class, the CF-09 insurance wording and the CF-11 goggles caveat. The 5-inch parts list and comparison table moved into a Go deeper, with Zeus ₹3,843, camera ₹1,559 and EV800 about ₹11,000–11,500.
- Pages use explicit names everywhere ("first build, sub-250 g 3-inch analog", "5-inch alternative"), never a bare Build A/B.
- DJI section is now "DJI goggle drones: closed to you" (CF-27). The route row and bar are deleted. The Neo 2 listings (₹65,624–73,159) are added. Quiz Q3 is updated.
- Pocket price is ₹7,504–10,559 plus two cells (about ₹640): about ₹8,100–11,200 (CF-31). The India callout is retitled. The cells' source (Probots) and the Robocraze listing are new sources.
- Exchange rate is ₹92.91 today (CF-26) in the nerd box, price-rise nerd box, import-floor caption, widget default and FBIL source. The rupee-loss arithmetic is corrected (dollar +10%, rupee −9%).
- Smaller fixes:
  - ELRS wording now follows CF-40.
  - Wait times follow CF-48.
  - Spares illustration is for the 3-inch (₹6,200–6,800), with the 5-inch figure kept.
  - DHL fuel surcharge is 48–50%, weekly.
  - Pocket MRP has a date note.
  - Refused-duty and KYC wording follow the Chennai FAQ (Q15, Q18).
  - LiPo wording follows CF-21.
  - Charger is "4S with LiHV mode".
  - DJI goggles moved to 60–80% resale only.
  - BetaFPV warranty is "exchange or store credit".
  - The import ban is stated at full strength (CF-20).
  - The Zone is cited to its own Steam page.
  - VelociDrone is about ₹2,060.
  - The as-of badge reads "Path prices 27 Nov 2026".
  - A new "And how long?" section gives CF-44, CF-47, CF-48 and CF-46 numbers.
  - The 48-hour dead-on-arrival window is added.
- Sources renumbered in order of first citation (40). New: Robocraze Pocket, Probots 18650 cell, The Zone Steam page, BetaFPV Aquila20 kit page, Robu frame search. Jetayu and Everse are widened to cover the N3 and Neo 2. FBIL is updated.

**Teaching.**
- Analog, digital and ELRS are defined before the first table, with glossary links. The build table uses plain part names and a "don't worry about codes" line. `cell-count`, `nano-drone`, `micro-drone`, `aio`, `lihv`, `forex-fee`, `landed-cost` and `nd-filter` are linked.
- Layering moved into expanders: the simulator table, the out-of-stock whoops, the kit myth with its bundles card, the exchange-rate detail, the cheaper digital setup, the 5-inch lists, the "which parts are drone parts" callout, the fee table with the ₹3,712 return example, the full ten-row import-floor table, and the China export-licence note. Warranty and resale are merged; resale is a three-item list.
- Link cards:
  - New: Oscar Liang's "The Best Tiny Whoops and Accessories".
  - The simulators card moved to step 1.
  - The bundles card moved beside the kit myth.
  - The customs FAQ card moved under customs duty as "Check the official source". "Go further" is removed.
- Quiz: Q1 uses today's rate. Q2 replaced the GST recall with "which part of the analog→digital upgrade costs most". Q3 and Q5 updated. Q6 (whole-path cost) added. Every option is explained.
- Seven flashcards (`#cards-costs`), each answer a reason.
- "What this means for you" is four concrete steps with CF-52 money, D002 actions and the UIN gate. Two checklist items added. Links to Learning to fly and `../reference/field-cards.html`.
- Glossary: new term `import-floor`.

**Interactive (landed-cost explorer).**
- 1, 2: The verdict now comes from the new pure `CostModel.verdict()`. Complete drones and batteries give "Do not import this" (bad). The example's kind is held in `kindNow`, so editing a price after picking the Aquila20 or LiPo keeps the Stop warning; only picking "My own numbers" clears it.
- 3: The default note now states the 10% + 1% + 18% IGST assumption, that insurance is ignored and the 5% possibility. The exchange-rate label shows "92.9 on 27 Nov 2026". The default rate is 92.9139 (FBIL, 27 Nov).
- 4: An import win under 10% shows as a warning.
- 5: The multiple output has a note (floor vs shipping or courier included).
- 6: The figcaption says an example resets only price and shipping.
- 7: The model guards a non-finite, zero or negative exchange rate, and NaN inputs.
- 8: Tests went from 14 to 31. They cover card fee 0, NaN/negative clamping, compare at equality and zero, the Boxer floor, post vs courier, the verdict codes and thresholds, the fx fallback, the default fx, the ITEMS table against the register, and the CF-52 path sums. E1/E2/E3/E5 pin the 13 Nov rate.
- 9: returnLoss, spareSets and sumRanges are kept, and the header says they serve the tests.
- 11: The legend label is shortened to "Customs duty + IGST".
- The examples moved into the model (`ITEMS`, `ORDER`) so they can be tested. The Air65 II preset is replaced by the Aquila20 kit (US$258.99, ₹38,849).

## Review points rejected or changed, and why

- **Teaching 1 (muted DJI bar, row renamed):** deleted instead. Fact review 6 and CF-27 say DJI drones are "never a route for a private buyer".
- **Teaching 2 figures (₹76,000–98,000 path, Air65/1S/EV800 whoop stage, 5-inch "Build A" as step 3, digital ₹1.45–1.69 lakh, "resell goggles 30–50%"):** superseded by decision 002 §8 and CF-52. CF-52 figures are used instead. No separate `ol.timeline` was added, because the rewritten short-answer table already is the path step by step and a second list would repeat it. "What this means for you" has four steps, not three, because D002 step 5 (digital) belongs there.
- **Teaching 3 ("at ₹10,559 importing is close"):** CF-31 says importing is not cheaper (floor about ₹9,100). The callout now says to compare Indian shops first.
- **Teaching 5 ("Going straight to a 5-inch works"):** replaced by D002. If the kit and the switch-rule set are both out of stock, stay in the simulator.
- **Teaching 6 (5-inch build time as the answer):** the default is the 3-inch (CF-47 3–7 h). The 5-inch 8–20 h is given second.
- **Teaching 7 (header 28 minutes):** measured 29.
- **Teaching 9 (O4 non-Pro ₹14,749 at Jetayu; video system ₹48,000–60,000 vs ₹66,000–69,000):** not in the register and built on the 5-inch. The Go deeper uses CF-28/CF-50 instead (O4 Wide ₹14,475, out of stock; parts ₹43,000–45,000; with N3 about ₹76,000; plain O4 ₹20,999).
- **Teaching 13 (Liftoff vs Micro Drones):** kept Liftoff ₹899 in the sums (CF-52), with a note that Micro Drones (₹730) suits a whoop-first start.
- **Widget 10 (20×20 radios, 28×44 buttons):** these are not this widget; they are the shared quiz radios and site buttons. Passed on below.
- **Fact 4 "VR04 goggles carry over" vs teaching 2 "resell analog goggles":** decision 002 wins. The kit's VR04 carries over to the analog build and becomes a spare only when you go digital.

## Checks

- `node tools/check-site.js`: 0 errors (86 pages). Inbound link `buying-and-importing.html → what-it-costs.html#build-b` is kept by `id="build-b"` on the first-build parts table. Its source note means the sub-250 Build B list, which that table now is.
- `node tools/test.js`: 367 pass, 0 fail (this chapter: 31).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: both pass, no console errors, no overflow. The first run failed at 360 px: the long as-of badge and nowrap numeric cells in the path table caused overflow. Both were fixed, so smoke ran three times in all (the third after shortening Figure 1 labels).

## Requests for shared files (owners)

- `teaching/curriculum-v1.json` / `course.js`: set `what-it-costs` minutes from 12 to **29**.
- Site kit: quiz radios (20×20) and two 28×44 buttons are flagged by smoke on every page. Give labels a 44 px hit area if not already intended.
- For the orchestrator (teaching review item 14, other chapters):
  - choosing-your-path says "₹1.16 to ₹1.32 lakh"; CF-51 says 1.33.
  - should-you-build says tools are "₹5,900 to ₹9,700"; CF-49 says 9,650.
  - should-you-build's "24 hours to 7 days" warranty should match this chapter's "two to fifteen days, defects only; dead-on-arrival within 48 hours".
- `sub-250-build-2026` is not in `site/library/` (the library is generated). Rebuild it so chapters can link the Build B dossier.
