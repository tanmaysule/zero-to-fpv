# Power and batteries (chapter 4): v2 revision change log

- **Date:** 27 Nov 2026 · **Reviser:** chapter 4 reviser
- **Inputs applied:** `teaching/reviews/v2/power-and-batteries.md` (teaching), `qa/reviews/v2/power-and-batteries.widgets.md`
  (interactives), `research/reviews/chapters/power-and-batteries.v2-fact.md` (facts). Binding: `guardians/canonical-facts-v2.md`,
  `guardians/decisions/002-learner-path-v2.md` (they won every conflict).
- **Files changed:** `site/chapters/power-and-batteries.html`, `site/chapters/power-and-batteries/power-and-batteries.js`,
  `…/power-and-batteries.model.js`, `…/power-and-batteries.model.test.js`, `site/assets/data/glossary/power-and-batteries.js`.

## Length and reading time

Counted as all visible text with every expander closed, minus sources, SVG text and the hidden no-JS fallback.

| | Before | After |
|---|---|---|
| Main-path prose (without quiz and flashcards) | 4,906 words | 4,496 words |
| Main path including quiz and flashcards | 5,521 words | 5,330 words |
| Text inside Go deeper / Nerd boxes | 242 words | 1,485 words |
| Header minutes | "About 14 minutes" | **"About 27 minutes"** (5,330 ÷ 200) |

The prose fell by about 400 words even though binding additions came in (the D002 §6 paragraph, the Aquila20 specifics, the
mAh and C definitions, a short-answer callout, a sixth quiz question). About 1,240 words moved into expanders; nothing true was deleted
except repetition.

## What changed

**Facts (fact review, all 20 page findings; CF register and D002)**
- §6 "Flying lawfully today" paragraph added verbatim as a `callout--legal` (id `flying-today`) in `#how-far`, replacing the
  "For most legal beginner flying…" callout (finding 1); followed by the CF-11/CF-17 sentence (line of sight over 250 g, 25 mW).
  The whoop step and "Your power defaults" point back to it.
- Learner's path now D002/CF-53: Aquila20 FPV Kit (2S LiHV 1100 mAh, BT3.0, kit USB charger, one pack at a time, power switch, take
  packs out, N → S → M, VTX 25 mW on B2–B7, spare pair ₹3,415 out of stock, BetaFPV won't post LiPos), then the 4S sub-250 build
  (findings 2, 3). Two new sources: BetaFPV product page and Oscar Liang's Aquila20 review (both re-read 27 Nov).
- "What to buy" charger tip rewritten: kit charger in the box; 1–6S charger with LiPo/LiHV/storage modes at ₹3,399–5,499 (CF-49).
- Flight times aligned with CF-33 everywhere: whoops 3–7 (65 mm 3–4, 75–85 mm 3.5–7), Aquila20 about 10 (maker), sub-250 3-inch
  5–7 gentle / 3–4 hard, 5-inch 3–6 (5–6 mixed, 3–4 hard), cinewhoop 4–8, 7-inch about 9, "two-thirds of any box figure"
  (findings 4–6). The "no trustworthy whoop figure" note is gone.
- Heat: car interior 51–67 °C within 15 min (new source: McLaren, Null and Quinn, Pediatrics 2005), LiPo charging 0–45 °C (new
  source: Battery University BU-410, re-read 27 Nov) beside DJI's 5–40 °C (finding 7).
- 1S landing: 3.1–3.2 V now framed with Oscar Liang's current "don't copy that as a beginner; recover above 3.5–3.6 V" (re-read
  27 Nov); Aquila20 2S = 7.0 V (finding 8).
- Smoke stopper: bulb type 12 V / 3S only; for the 4S build an electronic one at about 1 A (finding 9).
- Betaflight: 2026.6.2 (16 Sep 2026); profiles described as the release notes do; the 2.9 V Li-ion example attributed to the
  release-candidate preview article (finding 10). Glossary "battery-profile" reworded to match.
- Low findings: Avata 2 "example only" note (12); LR4 3 Ah labelled hypothetical (13); 380 Wh/kg claim (14); XT60 ratings
  attributed (15); Li-ion row 290–320 W (16); 5-inch hover 20–25% (17); Pocket 18650s line (18); "Central Pollution Control Board's
  July 2026 guideline" (19); accessed dates set to 27 Nov 2026 on every source re-read, [2] "updated Nov 2026", charger card date
  corrected to "3 July 2025 (edit history ends July 2025)" after re-reading the page (20).
- New statement flagged honestly: LiHV 3.8 V nominal is "a typical figure we have not sourced" (the dossier says the same).
- Status note replaced with the exact v2 wording; as-of badges added on the small-drone, charger, whoop-step and newer-batteries blocks.

**Teaching (teaching review)**
- Hook paragraph 2 answers question 10 explicitly (item 14); a "Short answer" callout answers question 3 right after the hook.
- mAh and C rating defined in `#s-count` (item 3); balance lead defined in the five habits; the three "dossier" mentions replaced.
- Third and fourth Wh examples: 1S 320 mAh LiHV whoop pack ≈ 1.2 Wh (existing source [6]) and the Aquila20 pack ≈ 8.4 Wh (item 1).
- Range relation corrected ("kilometres per amp-hour = speed ÷ current") and the 3 Ah pack explained against chapter 2's "7 km per
  small pack" (item 5).
- Moves into expanders (item 2): range numbers and wind; Li-ion details and newer batteries; sag example merged with the plug-heat
  nerd box as "Sag and heat in numbers"; pack health (`#pack-health`, under `#retire-now`); temperature table; charger watts; inverter
  and UPS; hydrogen-fluoride numbers (Nerd box; "toxic gas, including hydrogen fluoride" kept); multimeter traps. Also moved, for
  length: the amps table, the 1S/Li-ion landing details, the BIS myth, and two link cards (charger guide into the charger-watts box,
  multimeter tutorial into the multimeter box).
- `#charging` split (item 7): "Charging safely" (habits, rate, where, LFB card after where-to-charge, power cuts) and a new `h2
  #storing` "Storing, retiring and disposing" with `h3 #storage`, the store-full myth, monsoon, retire list, fire, disposal.
- "What this means for you" rewritten as three `ol.steps` along the path, plus the scenic-day line; "Your power defaults" moved to
  just above it (item 4). Links added to `scenic-india.html` and `reference/field-cards.html`.
- Quiz (item 8): Q3 distractor replaced ("one cell has failed"); Q4 replaced by the 4.35 V-only charger question; Q6 prediction
  added (cinewhoop 850 → 1500 mAh, about 11 min). Every option explained. Flashcards: four why-questions; 9 cards.
- Low items: 68 A / 45 A sentence (11); shorter table row headers with weights in the caption, "≈ LiPo*" footnote (13); minutes (12).
- Link cards (item 10): "Decide When to Land…" after the landing rule; "Best LiPo Batteries for Micro FPV Drones" inside the tiny-whoop
  landing box (see rejections).

**Interactive (widget review, all 9 findings)**
- Presets moved into the model (`PowerModel.PRESETS`) and placed exactly on slider steps (weight and health sliders now step 1,
  capacity step 10): cinewhoop shows 286 g, Li-ion 91%. New presets: tiny whoop 65 mm (1S 320 mAh LiHV, 25 g, 4.5 A → 3.4 min)
  and Aquila20 kit (2S LiHV 1100 mAh, 120 g, 5.5 A → 9.6 min); weight slider minimum 20 g.
- Chart range from `curveCapacities()`: a quarter to three times the pack, capped at 6,000 mAh.
- Weight below the pack's own weight: `massInconsistent` flag, warning note on the flight-time readout, and the "with weight" curve
  anchored at the reader's point.
- Power now uses the chemistry's own voltage (`vLoad` defaults to `vNom`); the model returns `volts` and `dip`, and the widget prints
  them instead of re-deriving.
- Sag read-out tests the right thing: full pack under load, `'warn'` when a half-used pack would sag below the landing voltage,
  `'bad'` when even a full pack would; label "Voltage dip per cell at that current".
- Figcaption states the fixed-current assumption; whoop currents labelled as worked back from flight times.
- Pack health and resistance behind a closed "More settings" expander.
- Preset select switches to "My own numbers" through `preset.set('custom')`, guarded.
- Chart gets an `aria-describedby` sentence with units ("Your pack: X minutes; a Y mAh pack: Z minutes with its extra weight").
- Tests: 7 new (one per bug: step-aligned presets, presets vs measured times, chemistry voltage and returned volts/dip, health and
  usable scaling, sag levels, capped chart range, weight-below-pack anchoring). 15/15 in this file; `node tools/test.js` 343/343.

## Review points rejected or changed, and why

1. **Teaching 1 and 4 (1S whoop as the learner's first drone; 1S multi-port charger; land at 3.1–3.2 V).** Superseded by D002/CF-53
   (the Aquila20 kit, 2S LiHV with its own charger) and fact finding 8. The whoop flight-time figures were kept; the whoop step uses
   the Aquila20 specifics.
2. **Teaching 2, `#how-far` sentence "the law limits you to what you can see anyway" for a whoop.** Contradicts CF-11 (nano has no
   line-of-sight condition). Not used. The teaching request to shrink the legal callout to one sentence was overruled by the binding
   §6 paragraph.
3. **Widget review, clamp the frame to at least 20 g.** That would push the 25 g tiny-whoop preset off its own curve. Instead the curve
   is anchored at the reader's effective mass and the inconsistent-weight case is flagged.
4. **Widget review, y-axis `format` with "min".** Used an `aria-describedby` sentence instead, so the tick labels stay uncluttered on a
   phone. The suggested Li-ion test value (12.3 ± 0.3) assumed the old 3.7 V power; with the chemistry's own voltage the preset gives
   12.8 min, inside the measured 12–13, and the test checks that range.
5. **Fact 11, a Build B preset.** Not added: no sourced current figure (the reviewer said the same).
6. **Fact 2's wording for "Your power defaults".** Its substance is all on the page, but the whoop specifics live in "What this means
   for you" step 2 and the callout keeps the general defaults, so the same 150 words are not printed twice.
7. **Teaching 10, placement of the micro-battery link card.** Placed inside the tiny-whoop landing box rather than after the LiHV bullet:
   the learner's whoop uses proprietary 2S packs, and the main path was at its word limit.

Kept unchanged on purpose: `chargeAmps`/`chargeWatts`/`currentFor`/`packHeatW` (the widget review called them unused by the page);
they back the worked examples in the text and their tests.

## Requests for shared files and other owners

- `teaching/curriculum-v1.json` / generated `site/assets/data/course.js`: set `minutes` for power-and-batteries from 14 to **27**, then
  rebuild course and search index (teaching item 12).
- Research: a source for LiHV nominal 3.8 V per cell (used in the Wh formula and the model, labelled unsourced).
- Guardian (fact finding 21): `charging-and-lipo-safety-india` has no v2 fact-check log; confirm whether it was skipped.

## Checks

- `node tools/check-site.js`: no errors or warnings in this chapter's files (the 64 site-wide errors are in other chapters). The
  `scenic-india.html` and `reference/field-cards.html` links resolve.
- `node tools/test.js`: 343/343 pass.
- `node tools/smoke.js site/chapters/power-and-batteries.html --widths 360,1280 --viewport-only`: 2/2 pass, no JS errors, no
  overflow; only the expected 20 × 20 radio/checkbox notes. 360 px screenshot checked (header and status note). The widget's new
  "More settings" expander sits below the first screen, so the viewport-only shots do not show it.
