# Change log v2: How a quadcopter flies (chapter 3)

Reviser: chapter 3 reviser, 27 Nov 2026. Inputs: teaching review v2, widget review v2, fact review v2,
`guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.

## Numbers

| | Before (v1) | After (v2) |
|---|---|---|
| Main path, expanders closed (all visible words: prose, tables, quiz, cards, captions) | 5,315 | 4,724 |
| Main-path prose only (no tables, quiz, flashcards, link cards, figures) | 3,872 | 3,338 |
| Words inside expanders and nerd boxes | 303 | 1,899 |
| Header minutes | 14 | **24** (4,724 ÷ 200 words a minute) |
| Sources | 30 | 33 |
| Unit tests (model) | 7 | 13 |

## What changed

**Facts (all high and medium findings, and all low ones)**
- `#for-you` opens with the decision 002 §6 "Flying lawfully today" paragraph, verbatim, as `callout--legal` (`id="flying-today"`), with "Indian drone law" linked to `indian-drone-law.html#registration`. The acro section, which mentions flying the whoop indoors, links to it. (Fact 1, CF-54.)
- Avata 2 is no longer "a good trade for a first flight": the paragraph now says DJI drones are closed to private buyers in India (CF-27), linking Buying and importing. (Fact 2.)
- Failsafe rewritten to CF-41 in the bullet, the myth, the quiz, a flashcard and a takeaway: about 0.3 s hold, Stage 1 centres sticks and cuts throttle, Stage 2 (Drop) 1.5 s after the last good signal; GPS Rescue does nothing unless set up. "Betaflight 4.5" removed. Linked to `first-flights-and-safety.html#failsafe`. (Facts 3, 4; teaching 4.)
- Video delay now CF-37: analog 10–20 ms; digital about 14–44 ms; ArtLynk about 65 ms. (Fact 5; teaching 4.)
- Simulator hours now CF-44 (5–20 h, drill gates, Oscar Liang's "at least 5 to 10 hours"); the "100 or more crashes" figure is deleted; Liftoff ₹899; the Pocket and the ELRS 3.x rule added (CF-31, CF-40). (Facts 6, 9; teaching 4.)
- India parts callout: ₹2,132 (Zbotic, in stock) and ₹1,935 (Robocraze, "only 5 left") on 27 Nov; the sub-250 3-inch is named as the default first build, with thin Indian stock for its parts (CF-32, CF-53). (Fact 7.)
- Racing TWR cell: "10 : 1 to 14 : 1 is not uncommon". (Fact 10.)
- Loop-speed note: current Betaflight runs the loop at the gyro rate by default; the rate per chip is not verified. (Fact 11.)
- Acro/Angle paragraph: Oscar Liang's own "training wheels" comparison, the Aquila20's altitude-hold-first modes, and his habit warning. (Fact 12.)
- `#for-you` no longer says "before you buy anything": you get the radio and simulator first (D002 step 1). (Fact 8.)
- Status note replaced with the v2 wording the task gave. Access dates set to 27 Nov 2026 for the sources the fact reviewer re-read ([8] Getting Started, [12] Acro, [14] DLR, [19] Failsafe, [22], [23] DJI, [24] latency, [27] propellers, [31], [32] shop pages, [33] beginner guide) and for the three new sources. The DLR date is now 15 Sep 2026.

**Teaching**
- A "Short answer" tip right after the hook answers Q10 on the first screen and links to `#what-to-learn`; the repeated sentences there are cut. (1)
- `#matching-trio` is now a one-minute overview: the trio paragraph, three code bullets (2207, KV, 5×4.3×3) and pointers to Should you build?, Your first build and Thin air. Motor code, propeller code, thrust tables, ESC basics, the KV/ESC myth, the screw-check safety callout, the India parts callout and the motors link card moved into one "Go deeper: reading motor, propeller and ESC specs" expander (their `h3`s became `<p><strong>`). The disc-loading nerd box follows it. (2)
- Moved off the main path: P/I/D list and the analogy's limits (into "Go deeper: P, I and D in plain words", with the new MathWorks video card); loop speed and filter delay (nerd box); latency detail (Go deeper, keeping the distance arithmetic; two summary sentences stay on the main path); soap-bubble research, the vortex-ring dispute and the Airfoil card (Go deeper). Air bullets cut to one or two sentences of advice. (3)
- Pitch, roll and yaw defined in words; Mode 2 sticks named, linked to Learning to fly. (7)
- Tiny whoops: the stronger-yaw-settings line, the 0702 motor line (23,000–30,000 KV on 1S, new source), and Angle for tight indoor spaces (new source). (6)
- `#for-you` rewritten around decision 002's path: simulator now, then the Aquila20 whoop (N, S, M; ground effect; radio-off test with props off; indoor caveat), then the sub-250 3-inch build (screw check, failsafe bench test, no flight before a UIN), then the scenic day (thin air, braking room, Scenic India, field cards). (5)
- Quiz: Q1 is now a prediction (right stick forward: back pair); Q3's false "40 : 1" is now "0.15 : 1", the ratio upside down; Q5 is a failsafe prediction. Every option explained. (8)
- Flashcards: "Prop code" and "KV" replaced by two prediction cards. New first takeaway. (9)
- Link cards: MathWorks PID video (inside the PID expander) and Oscar Liang's beginner guide (in `#what-to-learn`). Acro/Angle card removed; chapter 6 is its home and the citation stays. (10)
- TWR definition and worked example moved before the explorer; the six-row tilt table moved into the nerd box; the "For scale" paragraph kept. (11)
- The hover myth now holds one myth only. "More TWR is better" moved into the If unsure tip. (12)
- What-to-learn table uses Deep / Working / Name only, with columns "Before your first whoop flight" and "Before your first build". Figure 3 labels shortened ("Regulators / FC, RX, VTX", "OSD info / from the FC"); the caption now spells out FC, RX and VTX. Video-loss action added. (13)
- Provenance chatter trimmed: the 2018 hardware overview note moved into the source entry; the "consistent with the research" aside and the "our inference" sentence went into expanders. (14)
- Hover throttle: "a powerful 5-inch quad hovers at about 20–25%" (CF-38). (15)

**Interactive (tilt widget)**, each fix with a test in `how-a-quad-flies.model.test.js`
- Thrust arrow no longer runs off the canvas at steep tilts: the new `arrowFit()` shrinks thrust and weight together. The note reads "Arrows to scale with each other (shrunk to fit)". The label x position is clamped. (Widget 1)
- Time to 10 m/s is labelled "ignoring air drag and motor spin-up" and capped at "under half a second" (`timeToSpeedText()`). The figcaption states the assumptions. (Widget 2)
- Hover note: "roughly N% (straight-line estimate; real motors differ, so read yours on the OSD)". (Widget 3)
- An impossible share never shows "100%": `throttlePct()` rounds up past 100, with the same tolerance as `canHoldHeight`. The chart marker uses it. (Widget 4)
- The weight slider now shows "needs X g of thrust; at R : 1 it can make Y g", with the hint "Weight changes only the grams". (Widget 5; teaching 11)
- TWR slider max 14; new "Feel (rule of thumb)" readout from `band()`. (Widget 6)
- Guards and tests: `hoverShare(0)`, `throttleShare(0, θ)`, `twrFrom(0, …)` return Infinity; the domain is documented (90° tilt); band boundaries; throttle share at 85° and its steady rise. (Widget 7)

## Review points rejected or adapted, and why

- **Teaching 6 and 5, "1S whoop of 25–35 g", "Angle mode on a switch", "bench-test failsafe" on the whoop:** superseded by decision 002. The learner's whoop is the Aquila20 kit (about 120 g, 2S, not Betaflight, N/S/M modes, failsafe undocumented). The whoop bullet uses D002 step 2 instead: N, then S, then M, and a radio-off test with props off. The generic whoop facts (yaw settings, 0702 motors, Angle indoors) stay, labelled as tiny-whoop facts.
- **Teaching 4, suggested failsafe wording ("keeps the quad level briefly"):** CF-41 is binding and says Stage 1 centres the sticks and cuts throttle to minimum. I used CF-41. `first-flights-and-safety.html` says Stage 1 "keeps the quad steady", which differs from CF-41 (flagged below).
- **Teaching 15, "the two powerful 5-inch quads measured in this guide":** power-and-batteries' quad hovered at about 19%, outside 20–25%. I used CF-38's "about 20–25%" for a powerful 5-inch instead.
- **Teaching 11, remove the weight slider:** kept and made it teach something: the grams of thrust needed against the grams available (widget review 5).
- **Teaching 3, latency entirely in an expander:** two summary sentences stay on the main path, so the "latency doesn't matter much in year one" decision is not hidden.
- **Fact 13, the reviewer's status-note wording:** replaced by the exact wording the task required.
- **Fact 1, "wherever flying today is discussed":** the §6 paragraph appears once, at the start of `#for-you`, where the page tells the reader what to fly and where. The acro section links to it rather than repeating it. The `#what-to-learn` tip recommends only the simulator, which is lawful.
- **Widget 8 (dossier row 83°/79.9):** not my file; requested below.
- **Widget 9a (aria-live on every readout):** shared `widgets.js`; requested below. **9b** (quiz radios 20×20): the label rows are the targets, as the handbook says; no change.
- Widget default weight kept at 650 g (5-inch worked example; inside CF-35). A sub-250 preset was optional; not added.

## Checks

- `node tools/check-site.js`: no errors in my files except the expected `scenic-india.html` link (`reference/field-cards.html` already exists).
- `node tools/test.js`: 240 pass, 0 fail.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 pass, no overflow. Extreme inputs (TWR 1.5 at 50°, TWR 14 at 85°) driven by `--eval` gave sane readouts ("104%", "under half a second", "Racing-class"). The 360 px screenshot was checked.
