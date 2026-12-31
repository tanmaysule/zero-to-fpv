# Ch 15 "Your first build" - interactives review (engineering reviewer, 27 Nov 2026)

Checks run: `node tools/test.js` (173 pass, 0 fail); `node tools/smoke.js ... --widths 360 --viewport-only` x3 (no console errors, no failed loads, no overflow, scrollWidth 360, checkbox labels 44-45 px high, aria-live present, chart SVG has an accessible name). Inputs driven through --eval (select/slider/toggles, async wait 300 ms).

## Interactives
- **Build-time planner (#build-planner)**: REVISE (maths mostly matches the dossier; 3 medium display/labelling bugs, no high).

## Findings

**medium · your-first-build.js:25-26,36 (range) · Weeks are rounded to whole numbers after being rounded to halves, so the widget contradicts the page table and dossier K28.** `wk` is halved (7.5) and then `range(wk)` calls `Math.round` (digits undefined), giving "2 to 8 weeks" for express imports (table and dossier say 2-7.5); 4.5 would show as 5. Verified: express, practised, 9 h/week. It also feeds the good/warn/bad thresholds inconsistently. Fix: `weeksOut.set(range(wk, true), ...)` (the one-decimal branch already exists; `2.0` prints as "2" via String(Math.round(x*10)/10)). Keep `hoursOut` as integers.

**medium · your-first-build.js:34 · "Hours at the bench" output includes soldering practice.** `plan.totalHours = bench + practice`, so the default shows "11 to 26 h", while the heading says bench, the fallback and the table say 8 to 20 h bench "plus 3 to 6 h practice", and a third readout ("Soldering practice first") shows the practice again, inviting double counting. Fix: `hoursOut.set(range(plan.hours), null, 'assembly, setup and bench tests; practice is separate')` and drop `totalHours` from the model (or relabel the output "Total hours of work (bench plus practice)"). Update the test accordingly.

**medium · your-first-build.js:36-37 · The "bad" note blames imports even when the bench is the cause.** Any `wk[1] > 8` gets "Imports and slips dominate: the calendar, not the bench, is the problem". Example: Indian shops, 3 h/week, debugging on gives a high of about 11 weeks, nearly all bench time, with this wrong note. Fix: compare components: `var w = plan.weeks; var waiting = w.wait[1] + w.customs[1] + w.replace[1]; note = wk[1] > 8 ? (waiting >= w.bench[1] ? 'Waiting for parts dominates: the calendar, not the bench, is the problem' : 'At this few hours a week the bench time dominates: more hours a week shortens it') : 'Includes ...'`.

**low · your-first-build.js:38 · Unit appended to a word: "none needed" renders as "none neededh".** Output `unit: 'h'` is always shown (smoke text: "none neededh"). Fix: `practiceOut.set(pr[1] === 0 ? '0' : range(pr), ...)` and keep the note "nothing to solder, or you have practised", or build the practice output without a unit and put "h" in the string (`range(pr) + ' h'`).

**low · your-first-build.model.test.js · Test gaps.** Missing: (1) `plan()` for `whoop-plug`/`whoop-solder`/`five-analog` and with `debug:true` (the debug path only goes through benchHours); (2) `plan().totalHours` and the practice-plus-bench split (see finding 2); (3) the `hoursPerWeek` guards (`0`, `undefined`, `NaN` fall back to 9; `0.5` clamps to 1); (4) unknown `build` or `sourcing` key (currently a TypeError: `src.arrive` of undefined; either throw a clear error or fall back, and test it); (5) range formatting and the "2 to 7.5" case (move `range` into the model, e.g. `M.range(r, digits)`, and test it). Also the first test asserts `2 - 0.1` with tolerance 0.2, which is loose; assert `[1.89, 4.22]` with tolerance 0.02 instead.

**low · your-first-build.js:42-48 · Bar chart colours.** "Replacement" reuses `series: 2` (same colour as "Customs") and zero-value bars show as empty slots; the chart shows only the longest case while the readouts show ranges. Fix: use `series: 1` for Replacement or a distinct one of 1-4, and put "(longest case)" in the figcaption as well as the title; optionally hide zero bars by filtering `w.*[1] > 0`.

**low · your-first-build.js:13 + model assumptions · Default 9 h/week is the top of the dossier assumption.** Dossier section 4.6 assumes 2-3 sessions of about 3 h (6-9 h/week); the default sits at the optimistic end and the slider's min is 3. A beginner who starts at 9 will see "2 to 4 weeks" as the headline. Fix: default `value: 6`, or add to the figcaption "assumes 9 hours a week, the dossier's upper figure". The model prose below the widget states the formula, customs (0-1 week) and practice (3 x 1-2 h) are shown as assumptions in the page; fine.

**low · smoke note, framework not chapter · Touch targets.** Smoke lists `input 20x20` (x7) and `input 1x1` (x3). Checkbox labels measure 44-45 px so the toggles pass; I did not identify the 20x20 inputs (probably select/range thumbs or chart elements); worth a one-line check in widgets.js review, not this chapter.

## What passed
- Model: units consistent (hours, weeks); no divide-by-zero (`Math.max(1, hpw||9)`); no NaN at the slider range 3-20; sums verified against dossier 4.6 (India 1.9-4.2, express 1.9-7.7, post 2.9-11.2; replacement +1 / +1-4.5 / +2-8). Practice overlapping the parts wait is correct and tested. Extreme combos (analog, post, all toggles, 20 h/week) give 5 to 19 weeks, plausible as a worst case. Indian number format is not needed (all values under 100).
- Behaviour at 360 px: outputs update on select, slider and toggle changes; chart accessible name carries the values; no overflow or console errors.
- No-JS fallback gives the gist and numbers (8-20 h plus 3-6 h practice; 2-4 weeks India; 3-11 by post) and matches the dossier; it will contradict the widget's "11 to 26 h" until finding 2 is fixed.
