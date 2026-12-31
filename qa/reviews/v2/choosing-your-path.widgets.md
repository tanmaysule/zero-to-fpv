# Chapter 9 "Choosing your path": widget review (engineering reviewer)

Reviewed: site/chapters/choosing-your-path.html, choosing-your-path/starter-budget.{model.js,js,model.test.js}. 27 Nov 2026.
Checks run: `node tools/test.js` 173/173 pass. `node tools/smoke.js ... --widths 360 --viewport-only` x3: no console errors, no failed loads, no horizontal overflow (widget 342/342 px).

## Interactives (the chapter has one)
- **budget-widget, "Your first-year budget"**: PASS WITH MINOR FIXES. Maths match dossier reference-builds-2026 (constants and the 59,001 / 115,901 / 133,306 totals); updates correctly on a phone; the main gaps are a prose/widget rounding mismatch, a title that promises more than the model covers, and a weight output that never changes.

## Findings

1. **medium** · choosing-your-path.html:103, 229, 403 (and dossier reference-builds-2026.md:19) · The prose says Build B is "₹1.16 to ₹1.32 lakh", but the widget, set to the high end (digital, Goggles 2, dearer radio, B6 charger, recommended tools, extras), shows ₹1,33,306 / "₹1.33 lakh", and the unit test asserts 133,306. The dossier's own arithmetic line gives 133,306, so "1.32" is a dossier slip. A learner who tries the high end sees a number that contradicts the text. Fix: change "₹1.32 lakh" to "₹1.33 lakh" in all three places in the HTML (fallback in line 229 too), and note the slip in the test title as already done for 59,001. Also add a test: `assert.equal(M.roundTo(133306, 1000), 133000)` is not needed; instead assert the prose figure: `assert.equal(M.inrShort...)` is not available in node, so a plain comment is enough.

2. **medium** · starter-budget.model.js:6 and title in choosing-your-path.html:228 · The title says "first-year budget", the output says "Everything you need to start", but the model is an up-front kit only: no crash spares (propellers are the first cost; dossier line 219 says "Crash spares are extra"), no second charger/power supply for the HOTA T6, no batteries beyond the slider. The reader is never told. Fix: add to the total output note (starter-budget.js, `total.set` third argument): `'up-front kit only; budget extra for propellers and crash spares. A one-day snapshot of Indian shop prices, 15 Nov 2026'`, and rename the title to "Your starting budget: everything you need to start" (or add "before spares" to the figcaption).

3. **medium** · starter-budget.model.js:27 · The HOTA T6 charger is priced at 3,399 but "needs a power supply" (the select label says so); the cost of that supply is not in the model, so the cheaper option looks cheaper than it is. Fix: add a `PSU` constant from the dossier (grep india-prices-taxes-landed-cost B20/B21 for a 12-24 V supply price) and add it to the hota line, or show it as a note on the Charger select. If no priced source exists, say "plus a power supply, not priced here" in the select label.

4. **low** · starter-budget.model.js:15 · Cites "Drone Rules 2021, Rule 2" for the 250 g nano limit; the fpv-size-classes dossier (K8) cites Rule 5 for the weight classes. Fix: change the comment to "Rule 5".

5. **low** · starter-budget.model.js:55 (`var auw = b.auwG + (n - b.baseBatteries) * 0;`) and output `cls` · Dead arithmetic (times 0), and because both builds are micro and spare packs do not change the weight, the "Weight with battery" output is constant per build and never reaches "nano class". The reader cannot see how it changes, so it teaches little as an interactive output. Fix: replace the line with `var auw = b.auwG;` and either (a) drop the output and put the sentence "both 5-inch builds weigh over 250 g, so they are micro class under Rule 5" in the figcaption, or (b) keep it and add the note "spare packs in the bag do not count; the weight is the drone as flown, about 550 to 575 g".

6. **low** · starter-budget.model.js:48 · Second battery on Build A is priced at +3,999 (33,799) whereas the dossier's high Build A is 34,500 (second battery plus spare props, +4,700). So the widget's best-match for the prose "₹74,000" is 73,405, which rounds to "₹73,000". Harmless, but the numbers do not meet. Fix: add `SPARE_PROPS = 701` to the parts line when `n > baseBatteries` for analog, or change the prose to "about ₹59,000 to ₹73,000". Cheaper: keep the model, change prose.

7. **low** · starter-budget.js:19 · "In lakh" output duplicates the total under ₹1 lakh (shows "₹66,351" twice, as `fmt.inrShort` returns the full figure below 1 lakh). Fix: `lakh.set(r.total >= 1e5 ? fmt.inrShort(r.total) : 'under ₹1 lakh')`.

8. **low** · starter-budget.js:10 and model `budget()` · The Goggles select always lists all three goggles; on Build A the DJI options are selectable and produce a "No" mismatch with a full total (₹1,02,851 for A + Goggles 2), a state with no real shopping meaning. The tool reaches it on purpose (the figcaption asks for it), so it is acceptable, but the total is still shown as if valid. Fix: when `r.mismatch`, set the total note to "this combination will not work: goggles and camera do not match" and give the total level `'bad'`: `total.set(fmt.inr(r.total), r.mismatch ? 'bad' : null, r.mismatch ? 'does not work: goggles cannot show this camera' : 'a one-day snapshot ...')`.

9. **low** · test file · Missing tests: (a) analog with batteries 6 / digital with batteries 1 (`droneParts` = 57,200 - 3,999 = 53,201), (b) unknown build key (`BUILDS[opts.build]` is undefined, so `budget({})` throws a TypeError; fine for internal use but test or guard), (c) `batteries` fractional or NaN (`Math.round(NaN)` is NaN, `Math.max(1, NaN)` is NaN, so the total becomes NaN; guard with `var n = Math.max(1, Math.round(Number(opts.batteries)) || b.baseBatteries)`), (d) unknown radio/charger/tool keys fall back (code does; untested). The slider can only give 1 to 6, so (c) cannot happen in the UI.

10. **low** · starter-budget.js:25 · Rebuild-on-build-change: `gog.set()` and `bat.set()` each emit, which schedules one extra rAF run; a stale frame is not shown because the handler returns early, so the outputs are momentarily the old ones for one frame. Verified visually fine at 360 px; no fix needed beyond knowing it. (Informational.)

11. **low** · accessibility · The output block is one `aria-live` region (`.widget__outputs`), which announces all four values on every slider tick. Fine for four lines. The bar chart's SVG gets an accessible name listing every value and updates (verified). Toggle input is 1x1 with a 44 px label (ok, it is the framework's visually hidden checkbox); the smoke "touch targets < 44px" note lists the framework's own 20x20 inputs, not a defect of this page.

## Phone behaviour (360 px, three smoke runs)
- No console errors, no overflow; all selects and the range are 310x44 px; toggle label 44 px high.
- Changing Build to B gave goggles = Integra, batteries = 2, total ₹1,23,251, weight 576 g; 6 batteries on B gave ₹1,46,247 (drone parts 73,196); back to A reset goggles and batteries; Goggles 2 on A gave "No" with a warning note and ₹1,02,851.
- Indian grouping and the lakh formatter are right (₹1.23 lakh, ₹1.46 lakh).

## No-JavaScript fallback
Says the gist (ranges for A and B, goggles as the big swing). Needs the one-figure fix in finding 1. Labels, `aria-labelledby` on the figure and the accessible chart summary are in place.

## Counts
high 0 · medium 3 · low 8
