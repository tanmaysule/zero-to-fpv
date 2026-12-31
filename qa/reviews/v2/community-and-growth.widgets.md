# Chapter 18 "Community and growth": interactives review (engineering)

Reviewed 2026-11-27. Files: site/chapters/community-and-growth.html, community-and-growth/community-and-growth.{model,test,}.js. `node tools/test.js`: 173 pass, 0 fail. Smoke ran 3 times at 360 px (no console errors, no overflow, scrollWidth 360).

## Verdicts (one interactive: the page has no other widget)
- **India channel planner (#planner-widget): PASS with fixes.** Maths matches dossier K19-K21 and Table 4.5 for 2, 3 and 4 pilots (120 / 40 / 20 MHz); the sets match, except 4 pilots (finding 4). Phone behaviour is fine. One real correctness gap: the verdict ignores legality (finding 1). Tests are thin on boundaries (finding 5).

## What I checked and found good
- Defaults (best, 3 pilots) read F1 + F3 + F7, 40 MHz, Workable, None outside band: same as the no-JS fallback and the prose.
- Driven through all plans at 360 px: best/2 120 comfortable; best/4 20 clash; best/5 9 clash; imdc/2 37 marginal; imdc/3 28 clash; imdc/5 3 clash, 3 of 5 outside; even 0 clash. All update the three outputs and redraw.
- Controls are 310x44 px. Slider has aria-valuetext. Outputs have aria-live="polite". Fallback hidden when JS runs, and it states the gist.
- Units are MHz throughout. No NaN or divide-by-zero: Infinity (one channel) is guarded by `isFinite` in the widget and by `verdict`. bestSet over C(22,5) takes about 35 ms, C(22,6) 80 ms: fine.
- No Indian-format issue: only small integers and MHz frequencies are shown, and 5-digit frequencies correctly have no grouping.

## Findings

**MEDIUM · community-and-growth.js verdictText/bind and model `report()` · verdict ignores legality.** "MultiGP race profile" with 2 pilots shows Clearance 37 MHz in the "warn" colour, "Marginal: it may work on a good day", while the Outside band row says 2 of 2 are illegal. A beginner reads "may work" for channels that are not licence-free. `even` and `best` are always legal, so only IMDC is affected.
Fix in the widget, after computing `vt`: `if (rep.outOfBand) vt = ['bad', 'Not usable in India: ' + rep.outOfBand + ' of ' + pl.freqs.length + ' channels are outside the licence-free band. (Spacing alone would be ' + rep.verdict + '.)'];`. Alternatively return `legal: rep.outOfBand === 0` from `report()` and make `verdict` take it.

**MEDIUM · community-and-growth.js (stage label, `canvas aria-label`) · canvas label is static.** The accessible name describes the strip in general but never the current plan; the figure's information is carried only by the text outputs, which are fine, but the canvas says "Each pilot's video signal is a bar" without saying which. Fix: after each redraw call `stage.canvas.setAttribute('aria-label', base + ' Now showing ' + pl.names.join(', ') + ' at ' + pl.freqs.join(', ') + ' megahertz; ' + rep.products.length + ' phantom signals.')`. `stage.canvas` is documented in widgets.js. (Outputs already carry the content, so this is polish for the label, medium only because of the a11y checklist.)

**LOW · model `plan('even', n)` and widget · slider has no effect for "Evenly spaced".** The slider still reads 5 while the plan shows 3 pilots. The note says "This plan has three pilots.." with a doubled full stop because `pl.label + ... + '. Frequencies'` appends to a sentence that already ends in a stop. Fix: disable the slider while `k === 'even'` (`pilots.input.disabled = k === 'even'`) and change the note to `pl.label + (k === 'even' ? ' (always 3 pilots)' : '') + '. Frequencies in MHz: …'`. Also `pl.label` for `best` should not be followed by two stops: build the string with an array join.

**LOW · model bestSet() tie-break vs dossier.** For 4 pilots the widget gives F1 + F2 + F5 + F7 (20 MHz) but the dossier Table 4.5 names F1 + F3 + F6 + F7 as "best found". Both have clearance 20 and span 120, so the first found wins: deterministic, but the two sources disagree. Fix: either add a tie-break (prefer largest spacing, then largest sum of the sorted gaps) and a test, or add "(one of several equally good sets)" to the output note when n >= 4. For 5 pilots the best set contains F2 and R4 at 9 MHz spacing; fine as a "do not do this" demo, but the label "Best India-legal set for 5" invites someone to try it. Suggest note "No set works for this many; take turns" when verdict is clash.

**LOW (tests) · community-and-growth.model.test.js · coverage.** Missing:
1. `verdict` boundaries (29/30, 39/40, 99/100, Infinity, and a non-default width such as 27).
2. `bestSet(0)` and `bestSet(23)` return null; `bestSet(1)` is F1 with Infinity clearance; `bestSet(5)` is 9 MHz.
3. `plan('imdc', n)` frequencies and `plan('even')`; `report([])` and `report([5800])` (Infinity).
4. Duplicate frequencies (`minSpacing([5800, 5800]) === 0`).
5. `inBand` with a non-default width (HDZero 27, DJI 20/40), since the dossier plans a mixed-system tool.
6. Stale test comment: the "intermodulation" test has a confused comment (`5740 + 5900 - ...`); assert explicitly `5740 + 5860 - 5780 === 5820` and name each product kind.
7. `report().outOfBand` for the IMDC profile is only tested with the first 4 of 6; add `m.IMDC` full = 4 outside (5658, 5695, 5880, 5917). The model's own `fa+fb-fc` loop is tested only by one value; add a cross-check against a brute-force triple loop for F1/F3/F7.

**LOW · widget range · slider 2 to 5, IMDC takes the first n of 6.** The dossier's design (section on the widget) asks for 1 to 6 pilots; at 5 max, the IMDC plan never shows 5885/5917 and its sixth channel. Fix: `max: 6` (bestSet(6) takes 80 ms, fine; clash text still correct) or state in the label "first n of 6" (already in the plan label, so it is only partly confusing).

**LOW · assumptions not stated to the reader.** The page says "A clearance under 30 MHz means a clash" but not that the model is analog only, about 30 MHz wide, third-order phantom signals only, 25 mW, and that it is the researcher's arithmetic (dossier K20 is PROBABLE, with field validation outstanding, open question 12). Fix: add to the figcaption: "Simple model: analog video about 30 MHz wide, only the strongest (third-order) phantom signals. A planning aid, not a guarantee; check on the field." Also, "Workable: this is the practical limit in India" should read "this is about the most that fit".

**LOW · draw() text fit at 360 px.** Canvas is 310 px wide. A 30 MHz bar is about 27.6 px, just over the 26 px threshold for labels, so labels are shown but with almost no padding, and the "India licence-free window" caption (about 140 px) fills the 138 px window. It renders without clipping in the checks I could do headlessly (no screenshot inspected); if it ever overlaps, drop the caption to "India legal window".

**LOW · smoke "touch targets < 44px: input 20x20 (x10)".** Not in the planner (its controls are 44 px high). Those are other inputs on the page (quiz/checklist radios or checkboxes, most likely); the chapter's other reviewers should confirm they sit inside 44 px label rows.

## Counts
high 0, medium 2, low 7 (the table above: static-label counted medium).
