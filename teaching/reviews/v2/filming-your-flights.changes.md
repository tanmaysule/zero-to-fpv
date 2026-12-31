# Chapter 17 "Filming your flights": v2 revision change log

Reviser: chapter 17 reviser · 27 Nov 2026 · `site/chapters/filming-your-flights.html`,
`site/chapters/filming-your-flights/*`, `site/assets/data/glossary/filming-your-flights.js`.
Binding sources applied: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`.

## Numbers

| | Before | After |
|---|---|---|
| Main path, expanders closed, all text (incl. hidden quiz explanations) | 5,633 words | 5,887 words |
| Main path as displayed (quiz explanations and no-JS fallback hidden) | 5,323 | 5,441 |
| Prose only (no tables, link cards, quiz, flashcards, figures) | 3,642 | 4,053 |
| Header minutes | "About 13 minutes" | **"About 27 minutes"** (5,441 ÷ 200 wpm) |

Counts exclude citation markers, SVG text and the Sources list. About 1,500 words moved into
expanders; about 1,300 words of required material came in (two copies of the decision 002 §6
paragraph, the filming-path callout, the stage-by-stage plan, flashcards, quiz Q6, three link cards,
the micro-class and monetisation facts), so the main path is a little longer than before but now
honest about its reading time and within the 20–30 minute target.

## What changed

**Facts and alignment (fact review: all 3 high, 8 medium, 11 low applied).**
- Decision 002 §6 paragraph, verbatim, as `callout--legal`: first element of `#shot-ladder`
  (`id="flying-today"`) and at the top of `#for-you`. The one-line version is item 7 of the
  "Seven things" box. `#your-path` and `#places` link back to it.
- Shot ladder rebuilt on the learner's path (CF-53): simulator, then the analog first build, then the
  O4 Pro build; the Aquila20 is for stick skills indoors only. Neo 2 and Avata 2 moved to a Go deeper
  with the CF-27/CF-20 caveat. Braking sentence uses the review's wording plus "a home-built quad in
  Acro has no automatic brake".
- Safety conditions: UIN first; green zone 400 ft (120 m) or 200 ft (60 m) 8–12 km from an airport
  (CF-12); "line of sight for drones over 250 g" (CF-11); map link is digitalsky.aai.aero (never the
  expired-certificate dgca host).
- `#cameras`: says Build B (analog) records no HD video and the scenic camera is the O4 Pro build
  (about 217 g, ₹24,750–31,578 plus goggles ₹33,000–48,000, CF-28); micro-class consequences
  (CF-07/09/11); draft Civil Drone Bill note (in a Go deeper).
- CF-10 monetisation sentence in `#music` and in the paid-shoots Go deeper.
- Updated: Resolve Studio ₹29,900–31,980; Gyroflow 1.7.1 (new source); SSD ₹14,800–26,900, two
  drives ₹29,600; Ookla Oct 2026, 10–16 Mbps, 8–13 h; CapCut checked 15 and 27 Nov, US 20.3.0; ASI
  "draft"; Bareilly attributed to the police chief; Mumbai renewal note; heat limit now the O4's
  40 °C (not the Neo 2/Avata 2); Ladakh "later seasons, first trips below 2,000 m" (CF-36);
  Betaflight 2025.12 reference vs current 2026.6.2; whoop firmware is not Betaflight; smear
  arithmetic includes 1/240 s (about 12 px).
- Sources: 65 → 73, renumbered in order of first citation. New: Gyroflow v1.7.1, Uncrashed and The
  Zone update notes (replay video), BetaFPV VR04 (480p DVR), TujoRC O4 Pro, SunCalc, Oscar Liang's
  grading tutorial, Blackmagic training page. Accessed dates moved to 27 Nov for sources re-checked.

**Teaching (teaching review).**
- Status note replaced with the v2 note; header minutes set to 27.
- New "Your filming path" callout after the "Seven things" box (simulator replays, VR04 DVR, analog
  build, O4 Pro build).
- Moved to expanders (nothing true deleted): lean table, real-world effect and formula (one nerd box);
  rates table, Hover Point, rates myth and rates link card ("Rates and throttle settings to try
  later"); shutter evidence and smear ("Why 90°"); Gyrogate ("Only if you own a 2026 O4 Pro"); 360°
  tip, Osmo 360 and 360 II rows ("360° cameras: a later experiment"); CapCut ban-date note; export
  bitrates; also, for length: golden-window table and wider band (nerd box), ND table and Indian
  scene list ("Which ND for which light"), the five-step grade recipe, reel and film templates,
  monuments and weddings rows.
- Definitions added: specs line (4K, fps, Mbps), air unit, exposure time, ND stops, waveform, parade,
  node, Rec.709, O4 Lite/Wide have no D-Log M; ND myth moved into `#nd`.
- Shot ladder table → `ol.steps` (phone layout); Indian scenery as a list; recording-options Note
  cells shortened; storage arithmetic shown, O4 Pro rows only, 128 GB ≈ 2 h.
- Golden window defined; 40–56 min wider band; SunCalc link card; fog/heat callout cut to two
  sentences with links to `scenic-flying.html#weather` and `#heat`.
- Link cards: Resolve card now points to the training page ("Free course · videos and PDF", watch on
  Wi-Fi); new grading card (Oscar Liang).
- `#for-you` rewritten by stage: now (simulator + first edit), Aquila20 (DVR as coach, indoors only),
  first build, O4 Pro build (settings), first scenic trip (below 2,000 m, SunCalc, two copies).
- Flashcards `#cards-filming` (8 cards). Quiz: Q1 45° and 90° explanations fixed; Q3 stem and
  strawman replaced, micro feedback; Q5 option 1 explained; new Q6 on backups.
- Glossary: linked `cinematic`, `uptilt`, `one-take`, `motion-blur`, `cinewhoop`, `betaflight`,
  `all-up-weight`, `o4-pro`, `frame-rate`, `fir`, `asi`, `air-unit`, `dvr`; added `exposure-stop` and
  `waveform` to this chapter's glossary file. (`tiny-whoop` is not linked: the main path no longer uses
  the term.)
- Links to the two new pages: `scenic-india.html` (shot ladder, for-you) and
  `../reference/field-cards.html` (backups).

**Interactive (widget review).**
- Presets: default is "Your O4 Pro build (sub-250 3-inch): 10 m/s" (0.22 kg, assumed 0.006 m²);
  "5-inch (the alternative)" presets use 0.65 kg and 0.010 m², matching the table and fallback. Every
  preset starts with the uptilt matched (`levelUptilt`). Test added.
- The example label switches to "My own numbers" when speed, weight or drag no longer match
  (`matchPreset`, no event loop). Test added.
- Leans above 60° show a warning note (`leanStatus`); uptilt slider max 60, chart y max 90, drag-area
  max 0.025. Test added (30 m/s, 0.1 kg, 0.03 → under 90°, flagged).
- Caption states the 90° field of view and the ±5° level band; km/h readout has a narrow space.
- NaN guards in `tiltDeg`, `horizon`, `airDensity`; tests added. `gbPerHour` kept with a comment (the
  storage table relies on it). Tolerances tightened to ±0.5° except the 1.38° cell; added tests for
  v² scaling, monotonicity, thin air, ±5° boundary, y clamp, density clamp, `kmh`. 15 tests, all pass.

## Review points rejected or changed, and why

- Teaching #2 ladder column "Simulator, then whoop" (steps 1–5) and #3 "First whoop: fly steps 1–2
  in a green zone": rejected. Decision 002 §1/§3: no hobby drone may fly outdoors without a UIN, and
  the whoop is indoors-only, and only if the learner accepts that indoor flying is unsettled (CF-06).
  Used the fact review's ladder wording instead.
- Teaching #2/#3 "Build B … O4 Pro" and "choose Build B": the O4 Pro build is Build A in decision 002
  (Build B is analog). The page avoids the letters and says "the O4 Pro build" / "analog first build".
- Teaching #3 "5-inch build (600–800 g)": CF-35 gives about 550–710 g; used that.
- Teaching #12 default 0.65 kg / "Your 5-inch build" names: overruled by decision 002 §5/§8 and fact
  #10; the default is the sub-250 O4 Pro build and the 5-inch is labelled the alternative.
- Teaching #1 "About 30 minutes": set to 27, the measured figure at 200 words a minute.
- Teaching #5 Q6 "Spiti": changed to Coorg, since decision 002 puts first scenic trips below 2,000 m.
- Teaching #7 earlier Mumbai order dates (14 Oct–12 Nov): not added; no source for that order in our
  list. The row says orders are issued back to back and to check for the next one.
- Teaching #15 "Build B's 128 GB card": the card belongs to the O4 Pro build; written as "a 128 GB card".
- Fact #1 asked only for the `#shot-ladder` placement; the paragraph also opens `#for-you`, and
  `#places` links back instead of carrying a third copy, to limit repetition.
- Widget #2: the label resets on speed, weight or drag changes, not on height or uptilt. The presets
  do not define those two; changing them is an experiment on the same example.
- Teaching #16 (Neo 2 price in choosing-your-path vs what-it-costs): another chapter; passed to the
  guardian. Note CF-27 lists Neo 2 combo listings at ₹65,624–73,159 (authorised entities only).

## Checks

- `node tools/check-site.js`: 0 errors (8 site-wide warnings, none in this chapter).
- `node tools/test.js`: 367/367 pass (15 in this chapter).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 pass, no console errors or overflow;
  360 px screenshot checked (`qa/screenshots/v2/filming-your-flights/`).
