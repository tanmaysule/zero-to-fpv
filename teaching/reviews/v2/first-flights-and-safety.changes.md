# Chapter 13 (first-flights-and-safety): v2 revision change log

Reviser, 27 Nov 2026. Inputs: teaching review v2, widget review v2, fact review v2, canonical facts v2,
decision 002. Files changed: `site/chapters/first-flights-and-safety.html`,
`site/chapters/first-flights-and-safety/first-flights-and-safety.js`, `.model.js`, `.model.test.js`.
The glossary file is unchanged (DVR, LiHV, smoke stopper, FCC, cold joint and ESC were already defined elsewhere and are now linked).

## Numbers

| | Before (v1) | After (v2) |
|---|---|---|
| Main-path words, expanders closed, incl. quiz and flashcards | 5,826 | 5,823 |
| Main-path prose, excl. quiz and flashcards | 5,315 | 4,860 |
| Words in Go deeper / Nerd box expanders | 244 | 1,550 |
| Header minutes | "About 15 minutes" | **"About 30 minutes"** (5,823 ÷ 200 = 29.1) |
| Quiz questions / flashcards | 5 / 0 | 7 / 8 |
| Sources | 67 | 75 (renumbered in order of first citation) |

Method: our own counter over the `<article>`, without the sources list, SVG text, widget fallback text,
citation markers or the bodies of `details.deeper`. Prose stays about 360 words over the 4,500 target because
the binding additions (the §6 legal paragraph, the Aquila20 day one, the day-one checklist, "If you cannot
find it", the timeline "What this means for you") add about 900 words; everything else that could move went
into expanders.

## What changed

**Facts and decision 002**
- §6 "Flying lawfully today" paragraph, verbatim, as `callout--legal` (`#flying-today`) at the top of
  `#first-hover`; the short answer, the pre-flight checklist and "What this means for you" link to it.
  One-line version as the first takeaway.
- Failsafe Stage 1 fixed everywhere (text, SVG labels, `<desc>`, caption, test steps, flashcard) to CF-41:
  hold about 0.3 s, Stage 1 centres sticks and cuts throttle, Stage 2 (Drop) at 1.5 s, GPS Rescue off unless set up.
- Indoor flying is "legally unsettled" (CF-06) with the decision-002 wording and the "stay in the simulator"
  alternative; outdoor flight only with a UIN (green zone, map that day, landowner, spotter, in sight).
  "Whoops suit indoor practice" and "a living room" removed.
- New "If your whoop is the Aquila20 kit" box: own firmware, switch map, ELRS 3 kept, bind to the Pocket,
  25 mW on B2–B7, N → S → M, undocumented failsafe tested props-off, 2S LiHV 1,100 mAh, about 10 min (plan on two-thirds).
- CF-40 rule (every device on ELRS 3.x) in `#match-versions`; Air65 II now "not sold in India today".
- Legal radio callout now states CF-16/17/18 values (2.4 GHz control; 25 mW at 5725–5875 MHz; lawful analog channels; DJI CE mode), with an as-of badge.
- Accident reporting rewritten to CF-15 (48 h, nano included, route unclear since eGCA, 2025 rules' 24 h notice uncertain); new source: draft Accident Rules 2025.
- Lightning: NCRB 2023 (about 2,560 deaths) replaces the 2018 NDMA figure; new source.
- DJI note rewritten to CF-27 (not a route for a private buyer; Care Refresh not offered in India) and moved to an expander.
- Energy table: 65 mm whoop 25 g / 0.3 J (CF-35), new Aquila20 row (120 g, 1.5 J), 5-inch labelled "the alternative build"; ratio now about 940×. ASSURE wording corrected ("slightly deeper", carbon tips chip).
- O4 standby limited to O4 and O4 Wide, O4 Pro caveat; Uttarakhand fire dates marked "2025 Fire Plan; no 2026 notice found"; crash budget labelled "5-inch alternative"; source for the ₹94.20 rate carries the CF-26 caveat.
- Quiz Q1 "garden" option explains it is not lawful today.

**Teaching**
- "Short answer: what nobody tells beginners" callout after the hook (cited [1][2]).
- 12-item day-one checklist (`#check-day-one`) replaces the four-fact steps, with "half a day" and "which end to change".
- Moved, not deleted: binding methods, ELRS 4.0.0 bug, dump rule, 2026.6 backup and the Betaflight numbering note (Go deeper "Binding and updating safely"); beep decoding, the motors-rev note and the "won't arm" link card (Go deeper); energy table and arithmetic (Nerd box); storage, 40 °C data, charge temperatures and retirement (Go deeper); hydrogen-fluoride figures (Nerd box); BIS (Go deeper); tuning detail and the ExpressLRS pre-flight card (Go deeper); turtle mode and water landing (Go deeper, ids `turtle` and `water` kept); list provenance and Oscar's checklist card (Go deeper); EdgeTX voltage-callout card (Go deeper).
- Charging section cut to a one-line recap linking `power-and-batteries.html#charging`; the LiPo-guide and London Fire Brigade cards deleted (both sources still cited). "Cheap 1S chargers" warning kept.
- New: warning-stage callout (hot, swelling, hissing; BU-304a source); WHO "Burns" link card; `#lost` "If you cannot find it" with DVR, buzzer ranges, Finder Mini and Oscar's lost-drone card; whoop landing-voltage sentence linking Learning to fly.
- Hazard table folded to two columns; lightning count turned into a one-line tip; the two long callouts split into short paragraphs.
- Jargon linked or defined: ESC, LiHV, FCC unlock, cold solder joint, Care Refresh, BIS, AUX1, smoke stopper at first use, DVR.
- Quiz: Q2 replaced (motors still spinning after FAILSAFE), Q3 uses Build B's 4S 850 mAh pack, Q6 lightning, Q7 app-open; every option explained. Eight flashcards added.
- "What this means for you" is now a four-stage timeline (simulator → Aquila20 → own build → scenic dream), with links to scenic-flying, the scenic India atlas and the field cards. Takeaways updated.
- Status note replaced with the v2 note; header minutes set to 30.

**Interactive (charge planner)**
- Stale notes fixed: readout notes come from `SafetyModel.notes()` and are always strings ('' clears).
- Constant-voltage tail grows with rate (10 min + 5 min per C above 1); 3C no longer halves the time.
- 1S whoop charger limit is per port (`perPortAmps × packs`); a 1S charger with a 2S+ pack is flagged.
- Small powers keep one decimal; currents under 1 A show two decimals.
- Preset label switches to "My own numbers" when a control is changed by hand (`matchesPreset`).
- New "Pack is" select: a LiPo pack with the charger in LiHV mode is flagged red (`chemistryWarning`).
- Presets: default "Your first build: 4S 850 mAh", "Your whoop: Aquila20 2S 1100 mAh LiHV", tiny 1S whoop, two "5-inch alternative" presets, the four-pack example; refill defaults to 100% so the first number matches the fallback; the time note says "for this refill".
- `plan()` returns `null` minutes for zero capacity. Unused `kineticJoules`, `propEnergyRatio`, `beepCode`, `lightningKm` removed with their tests.
- Tests: 20 (was 12), including one per bug fixed, the learner's two packs, the watts/amps tie-break, partial refill, missing `packs`, zero capacity; the misnamed "50 W" test renamed.

## Review points rejected or changed, and why

- **Teaching 2, planner preset `'whoop'` as default:** rejected for Build B (4S 850 mAh) per fact review 12 and decision 002 (CF-53); an Aquila20 preset was added too.
- **Teaching 3b, checklist titled "with a bind-and-fly whoop":** retitled "with a Betaflight quad". The learner's whoop (Aquila20) does not run Betaflight, so it got its own box.
- **Teaching 4, "buy a 1S charger with LiPo/LiHV":** the Aquila20 uses 2S LiHV packs, and we could not confirm what charger the kit includes, so the timeline says to make sure you can charge them as the manual describes.
- **Teaching 5, flashcard "1C for a 300 mAh whoop pack":** changed to the Aquila20's 1,100 mAh pack (1.1 A).
- **Teaching 5, Q2 right answer naming a receiver on "hold":** dropped that cause. A receiver on hold hides the link loss, so the OSD would not show RXLOSS and FAILSAFE as the question says.
- **Teaching 7, "a 1S whoop sags more":** written as "a small whoop's pack". The learner's whoop is 2S.
- **Teaching 16, "Tiny whoop (your first drone)":** the first drone is the Aquila20, which got its own row. The 65 mm row is "Tiny 65 mm whoop".
- **Fact 7, "charge only in LiHV mode":** written as "charge them in LiHV mode". A LiHV pack in LiPo mode is safe, just less full, and the widget encodes that.
- **Fact 16, "but not in Indian summer heat":** DJI states only 25 °C, so the text says "Indian summers are hotter" and does not claim a failure.
- **Widget 8 (range thumbs 20 px):** framework issue, passed to the widgets.js owner (below).
- **Fact 22 (no v2 log in charging-and-lipo-safety-india):** process item for that dossier's owner. No page change.

## Shared-file requests

- `site/assets/js/widgets.js`: (a) `output().set` could treat `null` as "clear the note" so other widgets cannot show stale notes (widget review 1, optional hardening); (b) make range-slider thumbs about 28 px or pad the input (widget review 8).
- Dossier owner, `research/dossiers/charging-and-lipo-safety-india.md`: add a v2 fact-check log (fact review 22).

## Checks

- `node tools/test.js`: 320 tests, all pass.
- `node tools/check-site.js`: no errors or warnings in this chapter's files. The errors it reports are all in other chapters that other revisers are editing (should-you-build, filming-your-flights, choosing-your-path at the last run). `chapters/scenic-india.html` and `reference/field-cards.html` already exist.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 pass, no JS errors, no overflow. The only note is the expected 20 px radio and checkbox targets. The 360 px screenshot was viewed.
