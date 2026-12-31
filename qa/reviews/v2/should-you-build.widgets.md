# Chapter 14 "Should you build": widget review (engineering)

Scope: `site/chapters/should-you-build.html`, `should-you-build/should-you-build.model.js`, `.js`, `.model.test.js`, `.css`. Checks run: `node tools/test.js` (0 failures); `node tools/smoke.js ... --widths 360 --viewport-only` x3 (no console errors, no failed loads, no horizontal overflow, scrollWidth 360).

## Verdicts (one interactive)
- **Build planner (`#build-planner`): PASS with minor fixes.** Constants match the dossiers (tools 5,888 / 9,654 / 17,609; radio 7,504 / 10,559; DJI goggles 40,999 / 47,999; EV800 11,499; baggage 35% over 75,000; weeks 2 to 4.3 / 2.9 to 11.1 reproduce dossier K28). Rupee output uses Indian grouping (₹1,28,200). Updates live at 360 px; fallback hides when JS runs; switches and sliders have 44 px rows. No high or medium defects; the items below are polish and robustness.

## Smoke results (360 px)
- Defaults: ₹67,500 / 9 to 21 h / 2.0 to 4.3 weeks.
- Extreme high (digital, Goggles 2, post, replacement, extras, 1 session): ₹1,28,200 / 8 to 20 h / 6.7 to 23.7 weeks, "warn" level. Plausible.
- Extreme low (analog, portable kit, no spares, india, 5 sessions): ₹70,700 / 9 to 21 h / 1.6 to 3.4 weeks. Plausible.
- Note: the planner updates through `requestAnimationFrame` (W.bind), so an `--eval` that reads outputs must await about 300 ms after changing a control.
- Switch `input` elements measure 1x1 or 20x20 but their wrapping `label` rows are 44 to 45 px: fine.

## Findings

1. **low · should-you-build.js:11-12 and :14 · Dead controls.** "DJI goggles (digital build only)" and "Add a second battery and spare props (analog build)" stay enabled when they do nothing (analog + Goggles 2 leaves the total unchanged; digital + spares toggle changes nothing). A learner will think the app is broken. Fix: after the bind callback computes `v`, set `goggles.input.disabled = v[0] !== 'digital5'` and `spares.input.disabled = v[0] === 'digital5'` (inputs are exposed as `.input`), and put the reason in a `ctl__hint`, for example "Analog goggles: Eachine EV800, ₹11,499, fixed."

2. **low · should-you-build.js:30 (chart format) · Rounding hides small rows.** Axis format `Math.round(v/1000)` plus the SVG label produce "Extras: ₹0k" when off, "₹2k" for ₹1,500 and "Simulator: ₹1k" for ₹899, and the assistive summary repeats this. Fix: `format: function (v) { return v < 10000 ? '₹' + fmt.num(v / 1000, 1) + 'k' : '₹' + fmt.num(Math.round(v / 1000), 0) + 'k'; }`, or give the rows' own value format (`fmt.inr(v)`) if `W.chart` supports a value formatter for the summary.

3. **low · should-you-build.js:32 · Colour carries no meaning.** `series: (i % 4) + 1` cycles four colours over seven bars, so "Drone parts" and "Charger" share a colour for no reason. Fix: use `{ series: 1 }` for all rows (the category labels already identify them), or highlight only the largest row.

4. **low · should-you-build.js:36 · Output note contradicts the toggle.** The note says "crash spares not included" while a toggle adds a second battery and spare props. Fix: "Does not include crash repairs after the first flights." Also the "Extras" hint says "About ₹0 to ₹1,500" but the model adds the fixed ₹1,500 upper figure; word it "Adds ₹1,500 (the top of the range)".

5. **low · should-you-build.js:34 and :41 · Double live-region announcements.** `.widget__outputs` (aria-live from the framework) and `.planner-note` (aria-live set here) both update on every change, so a screen reader reads the outputs and then the note, even though the note text rarely changes. Fix: drop `aria-live` from the note, and only assign `note.textContent` when the string differs from the current one.

6. **low · should-you-build.model.js:59-76 · No guard for bad inputs.** `cost({radio:'x'})` gives NaN; `cost({build:'x'})` throws on `GOGGLES[o.build]`; `time({sessions: NaN})` returns NaN weeks (`Math.max(1, NaN)` is NaN). The UI cannot send these today, but a later edit to an option value would show "NaN". Fix: in `cost`, `var g = GOGGLES[o.build] || GOGGLES.analog5;` and `RADIO[o.radio] || RADIO.pocket`; in `time`, `var n = Number.isFinite(o.sessions) ? o.sessions : 3; var perWeek = HOURS_PER_SESSION * Math.max(1, n);`.

7. **low · tests (should-you-build.model.test.js) · Gaps.** Not covered: `sourcing: 'express'` (the 2 to 7.5 week claim of K28); the portable and bare tool kits in a time or cost test beyond the totals; `sessions: 0` clamping to 1; weeks[0] <= weeks[1] for every combination (a loop over all builds x sourcing x sessions 1..5 x replacement); analog goggles identical for 'low' and 'high'; that the spares flag does nothing for the digital build in `cost` (only tested in `dronePartsCost`); non-finite input (after fix 6). Fix: add `test('express imports give about 2 to 7.5 weeks', ...)` with `near(t.weeks[0], 2.0.. , 0.2)` computed from SOURCING.express and `near(t.weeks[1], 7.4.., 0.2)` for 3 sessions, and the all-combinations ordering loop.

8. **low · should-you-build.model.js:109-111 / tests · Unused model code.** `landedFloor`, `baggageDuty`, `LANDED_FLOOR` are exported and tested but the planner never calls them. Either wire them to a second interactive elsewhere in the chapter or remove them (and their test) to avoid a model that looks richer than the page.

9. **low · should-you-build.js:10-16 · Prices typed twice.** Option labels hand-write "₹5,900", "₹9,700", "₹17,600", "₹7,504", "₹40,999" etc. while the model holds the numbers; a price update in one place will silently desynchronise the other. Fix: build labels from the model, for example `'Recommended, about ' + fmt.inr(M.TOOLS.recommended)` (M exports TOOLS, RADIO, GOGGLES, CHARGER). Note `fmt.inr` of 5,888 gives ₹5,888, so keep "about" or round to hundreds.

10. **low · should-you-build.html:412 · Fallback omits the digital build.** The no-JS text gives only the analog figures (₹59,000 to ₹74,000, 9 to 21 h, 2 to 4 weeks; these match the model). Fix: append "The digital DJI build costs about ₹1.16 to ₹1.33 lakh because of the goggles and air unit." Dossier reference-builds-2026 line 19 says ₹1.16 to 1.32 lakh; the model's high case (with spares and extras) is ₹1,33,300, so either quote "about 1.3 lakh" in both places or state which options the high figure includes.

11. **low · assumptions visible to the reader.** The 3 hours per session is in the slider label, customs hold (0 to 1 week) and the fact that fault-finding is excluded appear only partly ("Plus 0 to 10 or more hours" is there). Fix: extend the weeks note when sourcing is not india: "Includes an assumed customs hold of 0 to 1 week."

## Accessibility and no-JS summary
- Every control has a real `label for`, switches are checkboxes with `role="switch"`, the chart SVG has an accessible name listing every value, outputs are in an aria-live region, the `data-fallback` paragraph is visible without JS and gives the gist.
- Colour levels (good/warn) are always paired with words in the note. No hover-only features.
