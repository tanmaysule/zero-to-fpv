# Engineering review: interactives, chapter 4 "Power and batteries" (27 Nov 2026)

Checks run: `node tools/test.js` 173/173 pass; `node tools/smoke.js ... --widths 360 --viewport-only` x2 (no console errors, no overflow, scrollWidth 360; the ten "20x20" targets flagged are quiz checkboxes/radios outside the widget; every control inside `#flight-calc` is 44 px high).

## Verdicts
- `#flight-calc` (flight-time calculator, the chapter's only interactive): **PASS with fixes**. Defaults reproduce the dossier (freestyle 3.5 min, cinewhoop 7.4 min vs ~7, Li-ion 12.3 min vs 12-13 measured). Findings below are about extremes, hidden assumptions and test gaps, none breaks the page.

## Findings

**Medium · power-and-batteries.js:35,63-64 · Preset values are silently snapped by slider steps.** Whoop preset sets weight 286 g but the slider (min 30, step 10) shows 290 g; Li-ion preset health 91 shows 90 (step 5). The cinewhoop test in the model uses 286 g, and the dossier's 91 % is measured. Fix: make presets step-aligned and honest: `mass: 290` for whoop and `health: 90` for Li-ion (or set the sliders `step: 1` for health and weight); add a hint "rounded to the slider step".

**Medium · power-and-batteries.model.js:85-96 (capacityCurve) and .js:68 · Chart runs far outside the plausible range.** Hi end is `mAh*3`; at the Li-ion preset the x axis reaches 12,000 mAh (6S pack of ~260 Wh, ~1.3 kg of cells, above the 1,500 g slider cap). At 6000 mAh the range is 18,000 mAh. Also `frame = Math.max(1, massG - refPackG)` clamps to 1 g when the entered weight is lower than the pack alone (e.g. weight 30 g with 6S 6000 mAh), so the "With weight" curve is no longer anchored at the reader's own point and the marker floats off the line. Fix: `hi = Math.min(Math.round(inp.mAh*3/50)*50, 6000)`; in the widget, if `inp.massG < packMassG(r.wh, r.chem.rho)` show a note on the weight output ("weight is below the pack's own weight; raise it to at least X g") and in the model clamp `frame` to `Math.max(20, ...)`, returning a `massInconsistent: true` flag.

**Medium · power-and-batteries.js:49,55 vs model.js:70 · Voltage used for power is hard-coded 3.7 V for all chemistries, and the widget re-derives numbers the model already returns.** Energy uses vNom (LiHV 3.8, Li-ion 3.6) but power uses 3.7, so LiHV (91.2 Wh vs 86.4) gains only 0.1 min, and the page never says why. The "× 3.7 V" in the power note and `dip = amps*ir/1000` are recomputed in the widget instead of read from `estimate()`. Fix: in `estimate` default `vLoad` to `c.vNom` (or state the assumption in the figcaption: "average power uses 3.7 V per cell for every battery type"), return `volts: cells*vLoad` and `dip: amps*ir/1000`, and have the widget print those.

**Medium · model.js:73-80, widget.js:56-59 · The "landing alarm" warning compares the wrong thing.** It subtracts the sag from a fixed 3.7 V (a mid-discharge voltage) and compares with vLand (3.5 LiPo; Li-ion 3.0). The note reads "a pack resting at 3.7 V would read 3.22 V and trip a landing alarm", but in a real flight the pack starts at 4.2 V and the alarm is about loaded voltage near the end of the pack. The 'bad' state also never appears for Li-ion unless dip is above 0.7 V, which is not reachable at 25 mΩ and 60 A only (1.5 V is, fine) but inconsistent. Fix: test the end of the flight: `loadedEnd = vLand_rest - dip` is wrong too; simplest honest wording: show `restCell(4.2) - dip` as "full pack under load" and warn when the dip alone is above `vFull - vLand` (0.7 V for LiPo) with the text "at this current a nearly empty pack will sag below the landing voltage early". Update the note accordingly and add the chosen rule to the model (`belowLanding`).

**Medium · widget.js:62-64 (and caption) · Key model assumptions are not stated to the reader.** The page says "estimates" but not: constant average current regardless of cells (changing 4S to 6S at the same amps nearly doubles the watts, which readers will not expect; the dossier says amps are the input), 80 % / 85 % usable, pack density 120/150/200 Wh/kg, hover power ∝ weight^1.5 applied to cruise/freestyle power. The nerd box states density and the 1.5 law but not the fixed-amps behaviour. Fix: add one sentence to the figcaption: "Average current is yours to set: it does not change when you change the number of cells, so 6S at the same amps draws more watts than 4S."

**Low · model.js:117-125 · No tests for the calculator's risky paths.** `estimate` is only tested for lipo at health 1/usable default; nothing covers health < 1, usable override, `lihv`/`liion`, `belowLanding`, `loadedCell`, `capacityCurve` clamp and monotonic mAh, the preset values, or non-finite input. `chargeAmps`, `chargeWatts`, `currentFor`, `packHeatW` are tested but unused by any page script (dead from the widget's point of view; keep only if another chapter calls them). Fix: add to `power-and-batteries.model.test.js`:
```js
test('presets reproduce the dossier', () => {
  near(M.estimate({chem:'lipo',cells:6,mAh:1100,amps:15,massG:650,health:1,irMilliohm:8}).minutes, 3.5, 0.1);
  near(M.estimate({chem:'liion',cells:6,mAh:4000,amps:14.5,massG:850,health:0.9,irMilliohm:8}).minutes, 12.3, 0.3);
});
test('health and usable scale linearly', () => {
  const a = M.estimate({chem:'lipo',cells:4,mAh:1000,amps:10,massG:300}).minutes;
  near(M.estimate({chem:'lipo',cells:4,mAh:1000,amps:10,massG:300,health:0.5}).minutes, a/2, 1e-9);
});
test('belowLanding flags heavy sag; curve stays finite at extremes', () => {
  assert.ok(M.estimate({chem:'lipo',cells:4,mAh:100,amps:60,massG:30,irMilliohm:25}).belowLanding);
  M.capacityCurve({chem:'lipo',cells:6,mAh:6000,amps:1,massG:30}, [100,6000]).forEach(r => assert.ok(Number.isFinite(r.withWeight)));
});
```

**Low · model.js:103-110 · `capacityCurve` ignores `ir`/sag and uses the average current as constant while changing pack.** Acceptable for a teaching model but `flat` and `withWeight` both start at the reader's point only if `massG >= pack mass` (see Medium finding above). Add a test that `withWeight(mAh == input.mAh) == estimate().minutes` for a consistent input.

**Low · widget.js:20-21,66-67 · Preset select shows "custom" via `preset.input.value = 'custom'` without a change event; the screen-reader announcement of the changed example is silent.** Harmless; consider `preset.set('custom')` guarded by `applying`, which also keeps `.value` in sync (currently `preset.value` is read by the guard, verified working in smoke: after editing, the select shows "custom").

**Low · widget.js:57-58 · Output note wording.** The Wh note "at 3.7 V per cell, as advertised" is fine; for Li-ion it prints 3.6 V (correct). The sag note says "V per cell" while the label says "Voltage dip at that current"; make the label "Voltage dip per cell at that current". Also the minutes output only warns below 3 min; add a `'good'` or note for values above 30 min ("check your reserve for a long flight") if wanted.

**Low · chart summary / a11y · power-and-batteries.js:66.** Auto summary "With weight ends at 0.2" gives no units; the series ends are in minutes. Fix: set `y: { label: 'minutes', format: function (v) { return fmt.num(v, 1) + ' min'; } }` if widgets.js supports it, else add `aria-describedby` pointing at a sentence updated with "Your pack: X min, and Y min with a 3x pack".

## Accessibility and no-JS (checked)
- Figure has `aria-labelledby`, controls are labelled `sl-4`..`sl-8` plus three selects, outputs sit in an `aria-live` region (`widget__outputs`), chart SVG has an accessible name. Slider `aria-valuetext` is set by widgets.js.
- No-JS fallback gives the formula, the 24.4 Wh / 333 W / ~3.5 min example and the diminishing-returns gist. Good. Minor: it says "at about 15 A (333 W)" and the live default shows 333 W, consistent.
- Indian formatting works (`1,100 mAh`, `1,332 W`, `6,000`); `fmt.num` used for all outputs. No NaN/Infinity reachable from the slider ranges (min current 1 A, min capacity 100 mAh).

## Counts
high 0 · medium 5 · low 4
