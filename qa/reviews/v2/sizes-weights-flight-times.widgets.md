# Widget review: chapter 2, Sizes, weights and flight times (27 Nov 2026)

Scope: `weight-budget` is the only interactive on the page (no other inline script). Files: `sizes-weights-flight-times.model.js`, `.model.test.js`, `.widget.js`.
Checks run: `node tools/test.js` 173/173 pass. `node tools/smoke.js ... --widths 360 --viewport-only` run twice: no console errors, no failed loads, scrollWidth 360 (no overflow). Widget controls are 310x44 px. The 10 `input 20x20` targets in the smoke note are not in the widget (it only has 2 sliders and 3 selects); they are outside it (quiz radios or similar) and are not reviewed here.

## Verdicts
- `weight-budget` (all-up weight vs India Rule 5 class): **REVISE**. The maths and constants are right. One real display bug (stale note) and a few clarity gaps.

## Model correctness (checked against the dossiers)
- Class limits match Rule 5 (K1): 250 g, 2 kg, 25 kg, 150 kg; the boundary belongs to the lighter class.
- Constants match fpv-size-classes: Air65 II 17.8 g and pack 8.2 g (K3), Pavo20 Pro II 113.3 g, Seeker3 178 g + 66.7 g = 244.7 g (K10), Explorer LR4 171 g (239/266/365 g), Helion10 1,072 g + 840 g = 1,912 g, + HERO13 159 g = 2,071 g (K17), 6S packs 177/199 g, 398 g, Thumb 2 27.8 g, Osmo Nano 52 g (K7).
- Smoke results: Helion 1,912.0 g Micro, 88 g room; +HERO13 2,071.0 g Small; whoop 26.2 g Nano; minimum 18.2 g; Seeker + 850 mAh 273.4 g Micro. No NaN, no negative, no divide-by-zero. I swept every reachable combination (dry 10 to 1300, extras 0 to 150, all packs and cameras) for float error across the 250 g and 2 kg lines: none found.

## Findings

### Medium
1. **Stale note on the class readout** · `sizes-weights-flight-times.widget.js`, the `outC.set(...)` line · `W.output.set` only changes the note when `note != null`, and this line passes `null` when the build is more than 60 g over the lower limit. After a Seeker + 4S 850 mAh build ("23 g over the nano limit of 250 g") the reader picks the 5-inch (617 g): the card still says "28 g over the nano limit of 250 g" beside "Micro". Reproduced with --eval. Wrong number on screen. Fix: pass an empty string, not null:
   `outC.set(cls.label, null, prev && over <= 60 ? fmt.num(over, 0) + ' g over the ' + prev.label.toLowerCase() + ' limit of ' + fmt.num(prev.upTo) + ' g' : '');`
   Same defensive change on every `.set(text, level, null)` call. `outM.set('none')` (large class) has no third arg, so any previous room note stays; use `outM.set('none', null, '')`. Better still, fix `widgets.js` so `set` clears the note when `note` is `undefined` or `null`: `if (note !== undefined) {...}` is the current logic; use `var n = note == null ? '' : note; noteEl.textContent = n; noteEl.hidden = !n;` (check other widgets that rely on the sticky note first).
2. **Rounding disagrees with the class** · widget.js `outW.set(fmt.num(total, 1))` and `outM` · the readout rounds to 1 decimal and the room to 0 decimals while the class uses the exact value. A build at 249.96 g would read "250.0 g" and "Micro", and 249.6 g would show "Room: 0 g, nano". Not reachable with today's parts (checked), but any new pack weight or a fractional slider step makes it reachable. Fix: round the total once in the model, `auw` returns `Math.round(sum * 10) / 10`, and classify the rounded value; show room as `Math.max(room, 0.1)` with one decimal when under 1 g.

### Low
3. **Assumptions not stated to the reader** · figcaption in the HTML · "Dry weight" for each preset includes the video unit (O4 Pro) and antennas, but the slider label is "Quad without battery". Reader may subtract a camera they think is missing. Fix: slider label "Quad without battery (video unit included)", and add to figcaption: "Presets use the maker's dry weight with the video unit fitted; the 5-inch is a typical build, not one product."
4. **Preset battery for the Pavo20 is not in the dossier** · `QUADS.pavo.pack: '4s720'` · the dossier gives 168.3 g (580 mAh) and 176.9 g (680 mAh) for this quad; 4S 720 mAh LiHV gives 180 g, a figure no source lists. Fix: add `'4s580': {label:'4S 580 mAh (Pavo20 pack)', g: 55}` and `'4s680': {g: 63.6}` (168.3 − 113.3 = 55.0; 176.9 − 113.3 = 63.6) and set pavo to `4s680`, or label the preset as an estimate.
5. **Flight time is absent** · the chapter title and the widget's role in the spec cover flight times; this widget never shows one. Not a defect of the code, but the card "Room under that class's limit" is the only second output. If the spec asks for a flight-time link, add a one-line note under the weight bar pointing to the battery chapter; if it does not, ignore.
6. **Room output unit and size** · `outM.set(fmt.num(room, 0) ...)` with unit "g" prints "22,929g until the next class" for a 2,071 g build (23 kg of room under the 25 kg limit, which no reader cares about). Fix: when `room >= 1000`, show kg: `outM.set(fmt.num(room / 1000, 1) + ' kg')` and drop the unit, or hide the room card above the micro class and say "Small class: up to 25 kg".
7. **Output text reads awkwardly** · "1,912.0g" shows a trailing ".0" and "Room ... 5g until the next class" is a note under the value; the note "until the next class" is the same wording for every case. Fix: format with `fmt.num(total, total % 1 ? 1 : 0)` and word the note "until it becomes micro" using `M.LIMITS[idx + 1].label`.
8. **Float hardening** · `auw` sums floats; add the rounding from item 2 so `250.00000000000003` can never read as micro.
9. **Redundant data** · every `QUADS[*].camera` is `'none'` and `quad.on` resets the camera; harmless but dead configuration. Keep (it documents intent) or drop `camera` from the table and from the `every preset names a real pack and camera` test.
10. **Select does not follow manual edits** · after the reader moves the "Quad without battery" slider, "Start from a real quad" still names the old product. Fix: on `dry` change by hand, `quad.set('custom')` with a "Custom build" option (add `custom: {label:'Custom build', dry: 178, pack: '4s720', camera: 'none'}` and skip the `dry.set` reset for it).

## Tests
Good: auw junk handling, every Rule 5 boundary (250/250.1/2000/2000.5/25000/150000/175000), the dossier worked examples (Seeker3, Explorer LR4, Helion10, whoop), `marginUnder`, `segments`, `axisMax`, and a preset consistency test.
Gaps (add to `sizes-weights-flight-times.model.test.js`):
- `indiaClass(0)`, `indiaClass(-5)`, `indiaClass(NaN)` give nano (currently untested).
- `indiaClass(Infinity)` returns large (`num` treats it as 0, so it returns nano: a decision to document or fix).
- A float test: `m.indiaClass(m.auw({dry: 214, pack: 8.2, camera: 27.8}))` is nano (250.0 exactly) once item 2 is fixed.
- 5-inch (440 + 177 = 617 g) lies in the 570 to 710 g dossier range (K13).
- The widget wiring (stale note) has no test; it is covered by the smoke --eval above and could be added as a `--eval` check in the chapter's smoke checklist.

## Behaviour on a phone (360 px)
Layout holds: panel stacks, no horizontal overflow, 44 px control height, outputs inside an `aria-live="polite"` region, output updates after change (verified for selects and sliders). The SVG has `role="img"` and an `aria-label` that updates with the total and class. The bar text is SVG text at 380-unit width scaled to 360 px, so `t-small` labels render at roughly 10 px: borderline but the numbers are repeated in the readouts and the label, so nothing is lost.

## No-JavaScript fallback and accessibility
The fallback sentence gives the gist and the worked numbers (178 g + 67 g = 245 g nano; 95 g battery = about 273 g micro), consistent with the model (244.7 and 273.4). Labels come from `W.slider`/`W.select` (associated label, `aria-valuetext`). Class is stated in words as well as colour. Only gap: the fallback does not mention the 2 kg line or the Helion10 example from the "Try" list (low, optional).

Counts: high 0, medium 2, low 8.
