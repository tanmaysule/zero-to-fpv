# Widget review: chapter 13, First flights and safety (v2)

Reviewer: engineering reviewer, 27 Nov 2026. Scope: site/chapters/first-flights-and-safety.html, first-flights-and-safety/first-flights-and-safety.js and .model.js, and the model test file. The page has no inline script. Checks run: `node tools/test.js` (all pass); smoke at 360 px, 3 runs (no console errors, no horizontal overflow, scrollWidth 360).

## Verdicts
- Charge planner (#charge-planner): REVISE (one visible bug, one model-fidelity gap; the rest is sound).
- That is the only interactive on the page. The model also exports kineticJoules, propEnergyRatio, beepCode and lightningKm, which no interactive uses (see low finding 4).

## Findings

1. **MEDIUM · first-flights-and-safety.js, `update()` (oAmps.set, oC.set, oMin.set calls) · Stale notes stay on screen.** `W.output().set` only rewrites the note when `note != null` (widgets.js line 200), and the widget passes `null` for "no note". After any limited state, the note never clears. Reproduced at 360 px: choose the Whoop preset (nothing limiting, 0.3 A at 1.0C) and the current readout still says "the power supply is the limit". The same happens when raising the supply from 50 W to 200 W, and the "above 1C" warning wording on the C readout can also stick. The learner is told the opposite of what is happening, on the one lesson the widget exists to teach. Fix: pass an empty string, never null:
   `var note = r.limitedBy === 'watts' ? '...' : r.limitedBy === 'amps' ? '...' : '';`
   `oAmps.set(fmt.num(r.actualA, 1), null, note);`
   and drop the dead ternary: `oC.set(fmt.num(r.effC, 2), r.effC > 1.05 ? 'warn' : null, r.effC > 1.05 ? 'above 1C: only if the pack maker allows it' : 'at or below the 1C default');` (that second branch is already `''`-safe; the first-note problem is oAmps). Optionally harden widgets.js instead: `if (note !== undefined) {...}` is not enough, so treat `null` as "clear" in `set` (engineer of widgets.js decides).

2. **MEDIUM · model.js `plan()`, TAIL_MIN constant · Time is too optimistic at high C, against the dossier.** The dossier (section 3, "Why more watts do not mean a much shorter wait", citing S14) says a higher current lengthens the constant-voltage stage, so the total shortens "not by much". The model adds a fixed 10 min tail, so 3C gives 80% refill in about 26 min versus 58 min at 1C (more than half off). Whoop at 3C shows 28 vs 64 min. This overstates the benefit exactly where the chapter wants to discourage C above 1. Fix: grow the tail with the effective rate, for example `var tail = TAIL_MIN + 5 * Math.max(0, effC - 1);` in `plan`, `minutes = (60*refill)/effC + tail`; keep `minutesAt1C` at the plain 10 (effC = 1). Then 3C at 80% is about 36 min. Update the nerd box and the test "time at 1C" (unchanged) and add a test that `minutes(3C) > 0.5 * minutes(1C)`. State the assumption in the figcaption ("tail gets longer at higher rates").

3. **MEDIUM · first-flights-and-safety.js SOURCES.whoop and `read()` · Per-port limit is applied to the whole pack bank.** "Whoop charger, 1.3 A per port" sets `maxAmps: 1.3` for the total, but `packs` multiplies the capacity. Choosing six 300 mAh packs gives 1.3 A across six packs (0.72C, 80 min+), which a six-port 1S charger does not do: each port charges its own pack at up to 1.3 A in parallel, so time per pack is unchanged. Fix: store `perPort: true` for that source and compute `maxAmps` as `1.3 * packs` (or cap `packs` at 1 and hide the slider when this source is selected, simplest), and keep the 30 W watts ceiling as `watts: 7.8 * 1.0` only if you want the six-port total (dossier: 6 ports about 7.8 W).

4. **LOW · model.js exports and test file · Unused functions.** `kineticJoules`, `propEnergyRatio`, `beepCode`, `lightningKm` have tests but no consumer in the page script (grep of the HTML and JS finds no use). Either remove them from the model and tests or add the energy-ladder / beep-code interactive they were written for; dead code also misleads the header comment, which says the model is "for the charge planner".

5. **LOW · first-flights-and-safety.js, `oNeed.set(fmt.num(r.neededW, 0), ...)` · Whoop power rounds to "1 W" (true 1.3 W; dossier line 287).** Whoop at 0.5C shows "1 W" and "0.1 A" at the same time. Fix: `fmt.num(r.neededW, r.neededW < 10 ? 1 : 0)`.

6. **LOW · first-flights-and-safety.js, `preset` select · Preset label stays after the learner changes any control.** After "Whoop" is applied and the learner moves a slider, the select still says "Whoop: 1S 300 mAh LiHV" while values differ. Fix: in the `update` bind, if `!applying` and any control differs from `PRESETS[preset.value]`, call `preset.set('custom')` with the `applying` flag set so it does not re-apply (apply('custom') already returns early on a null preset, so this is safe).

7. **LOW · dossier edge cases not implemented (section "Widget 1": warn on mismatched chemistry; C above 1 with no maker rating).** The 1.05C warning exists. There is no way to say the pack is LiPo while the charger is set to LiHV, which the dossier calls a real hazard (K11, K12). Fix if cheap: add a "Pack is" select (LiPo / LiHV); when pack is LiPo and `chem` is LiHV, show `oNeed` level 'bad' with note "4.35 V is too high for a plain LiPo". Otherwise state in the figcaption that the battery-type choice assumes the pack matches.

8. **LOW · touch targets (framework, widgets.js) · The smoke test notes ten range inputs of 20 x 20 px.** Their wrappers measure 44 px high at 360 px, so the practical target is met; the thumb itself is small. Not a chapter fix; mention to the widgets.js owner (make the thumb 28 px or add vertical padding to the input).

9. **LOW · accessibility · Mostly fine, one gap.** Controls have labels (select/slider built by W), outputs sit in an `aria-live="polite"` region, the chart svg has role img with a summary, and the fallback is visible text with the gist and worked numbers (it is correct: 1.5 A, about 25 W, about 70 min, 33 W, 131 W). Gap: with default refill 80 the first screen shows 58 min while the fallback and the nerd box say 70 min "from empty"; the output note "about 58 min at a true 1C" is right, but add "(from 80% empty)" or default the refill to 100 so the first number agrees with the fallback text. Fix: `refill` default 100 and presets `refill: 100`, or change the note to `'about ' + ... + ' min at a true 1C for this refill'`.

## Model check (plausibility, numbers vs dossiers)
- Constants match the dossier: 4.20/4.35 V per cell, 0.9 supply efficiency, 10 min tail (dossier allows 10 to 15), 60 min per C rule (S25).
- Defaults give sensible numbers: 4S 1500 mAh 1C is 1.5 A, 25 W, 58 min for 80% refill (70 min from empty); four 6S 1300 at 3C on 200 W gives 7.1 A, 1.37C, 45 min.
- Extremes (6 packs, 6S, 2200 mAh, 3C, 50 W) give 1.7 A, 0.13C, 469 min: large but plausible. No NaN or divide-by-zero reachable from the UI (mAh min 100, packs min 1). `plan()` itself returns `Infinity` minutes for zero capacity, so guard if it is ever called with `mAh = 0`: `effC > 0 ? ... : null`.
- Indian grouping is used (`1,034 W`).
- Assumptions are stated to the reader (figcaption: 10-minute tail; nerd box: 90% and the formulas).

## Tests
Cover the key relationships: watts ceiling vs C rate (50 W with six packs, "3C changes nothing"), amps limit, 1C time of 70 min, LiHV voltage, packs in parallel. Gaps: no test for `refill` below 1; no test for `limitedBy` tie-break between watts and amps; no test with `packs` undefined; none for finding 2 (high-C tail). The test titled "a 50 W supply ... six packs" actually passes 200 W; rename to "a 200 W supply".

## No-JS fallback and phone behaviour
Fallback text says the gist with correct numbers. At 360 px: no console errors, no overflow, outputs update after every input (checked after a 120 ms wait; the update is requestAnimationFrame-scheduled), chart updates with a marker, selects are 44 px high.

Counts: high 0, medium 3, low 6.
