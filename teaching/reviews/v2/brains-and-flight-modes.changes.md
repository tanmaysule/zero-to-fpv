# Chapter 6 "Brains and flight modes": v2 change log

- **Date:** 27 Nov 2026 · **Reviser:** chapter 6 reviser
- **Files:** `site/chapters/brains-and-flight-modes.html`; `site/chapters/brains-and-flight-modes/brains-and-flight-modes.model.js`, `.js`, `.model.test.js`; `site/assets/data/glossary/brains-and-flight-modes.js`
- **Binding inputs applied:** `guardians/canonical-facts-v2.md` (CF-02, CF-06, CF-27, CF-29, CF-39, CF-40, CF-41, CF-44, CF-53, CF-54), `guardians/decisions/002-learner-path-v2.md` (§2, §3, §6, §8)

## Words and reading time

| Measure (expanders closed, sources and SVG text excluded) | Before | After |
|---|---|---|
| Main path, everything (header, tables, quiz, flashcards, no-JS fallback) | 4,435 | 5,063 |
| Main path as read with JavaScript on (no fallback) | about 4,340 | 4,971 |
| Prose only (no header, tables, quiz, flashcards) | 3,419 | 3,702 |

**Minutes in the header: 25** (4,971 words at about 200 a minute; was "About 14 minutes"). The prose is inside the 3,500–4,500 band. The main path grew because the binding decision adds the "Flying lawfully today" callout and the Aquila20 path detail, and the reviews asked for flashcards, three link cards, arming and "why Acro". About 900 words went into expanders.

## What changed

**Facts (fact review: 4 high, 9 medium, 7 low; all fixed)**
- F1 (high): added the decision 002 §6 paragraph verbatim as `callout--legal` (`id="flying-lawfully"`) directly before the suggested path in `#which-to-learn`. `#for-you` carries the one-line version from §6 and links to the full callout.
- F2, F8, F9 (high and medium): the suggested path, quiz Q5, the last takeaway and `#for-you` now follow CF-53: simulator, then the Aquila20 FPV Kit (₹38,849 at Zbotic, 27 Nov 2026; N, then S, then M; ELRS 3.x; failsafe undocumented, so test with the props off; outdoors only with a UIN; indoors legally unsettled), with the switch rule, then Build B once it holds a UIN, then Build A. The "cheap 1S whoop over soft grass" wording is gone.
- F3 (high): the DJI box is rewritten from CF-27 ("closed to you"; parts open) and moved to the top of `#dji-letters`.
- F4 (high): the GPS box no longer says "fly lawfully near a border". It now names the 25 km border band and security sites as red zones (link to `where-you-can-fly.html#sky`), adds the Rajya Sabha reply of 1 Dec 2025 (new source, All India Radio), and keeps the GPS-free failsafe advice for when you hold a UIN.
- F5: the failsafe table row and Q3 use the CF-41 wording (0.3 s hold, Stage 1, Stage 2 Drop at 1.5 s). Added an "Aquila20: not documented" row.
- F6: ArduPilot row is now 4.7.3 (stable 19 Nov 2026; new source). The mode count is marked as counted in 4.7.2.
- F7: the simulator time is now CF-44: about 5–20 hours, judged by drill gates; Liftoff ₹899 (new sources: Oscar Liang's beginner guide, Steam).
- F10, F11: the Aquila20 row and the BetaFPV myth now say that S is Angle-like in Oscar Liang's test and that BetaFPV says S and M "disable all assists" (re-read on the BetaFPV page on 27 Nov). The Cetus X manual source is replaced by the Aquila20 product page and BetaFPV's firmware page. The row is "BetaFPV Aquila kits". Added a stock caveat for the Tinyhawk 3 Plus and Mobula6.
- F12: the made-up quote "the practical floor" is replaced by the design-guidelines wording and Oscar Liang's "enough for most people".
- F13: we took option A. The cinematic row is now 80 / 600 / 0.6, inside the cited range. The roll-time sentence now says 0.60 s at 600. Oscar Liang's warning about rates set too low is added.
- F14: the firmware box is dated 27 Nov and marked "out of stock". BLHeli_32 is explained as motor-controller firmware.
- F15: the loop rate now reads "several thousand times a second (Betaflight expects 4,000 on F4 boards with RPM filtering)", cited to the design guidelines.
- F16: the fallback now matches the live default (see Interactives).
- F17: added the INAV Settings.md source for the defaults.
- F18: added the NVS-03 orbit note (ISRO, 4 Nov 2026).
- F19: the header as-of badge reads 27 Nov 2026, the Betaflight line says "still the latest on 27 November 2026", and the v2 status note replaces the v1 draft note.
- F20: the 2026.6 note is added to the Position Hold source.

**Teaching (teaching review: 5 high, 9 medium, 6 low)**
- T1: added a "Short answer: how many flight modes?" callout after the hook, which also names the Aquila20's N, S and M.
- T2: the widget is fixed (see Interactives). Its caption is the one the review gave, and the "teaching simplifications" paragraph has moved into the nerd box.
- T3: arming is now taught. It is the opening of `#modes-in-betaflight`, an "Arm" row in the Modes-tab table, an outcome under "What you'll learn", and a flashcard.
- T4: added the "let go" paragraph and "why choose the mode with no help" (cited [Modes], [Oscar Liang acro], [pid.c]). The driving analogy now comes before Figure 2, with its limit stated. "Needs more sensors or software" appears in the text, caption and takeaway.
- T5: `#for-you` is rewritten along the path: simulator, Aquila20 whoop, Build B, later scenic flights, then the legal gate. Links to `scenic-india.html` and `reference/field-cards.html` are added.
- T6–T9: moved into expanders: board parts ("Choosing a flight controller for your build", with the F7 myth and the firmware box; `stack` linked; `your-first-build.html` linked), hold details ("Altitude and position hold in detail", with 3D fix defined, the heat box and the video card), rates numbers (nerd box "Rates in numbers", 25/50/100% columns only, formula merged in), and the Avata 2 table and Manual-lock paragraph ("DJI Avata 2 in detail"). C is expanded as Cine; Easy ACRO is defined; FocusTrack is called "subject-following"; the Neo 2 motion-controller sentence is cut, and its source with it.
- T10: Q2 is now a prediction about the Aquila20 switching from N to S, and Q4 asks which rung levels and holds height but drifts (altitude hold). Added 8 prediction flashcards (`id="cards-brains"`).
- T11: Figure 1's gyro arrow now points from the gyro to the flight controller. "Radio + receiver" is now "Receiver / hears your radio", and the `<desc>` is updated.
- T12: linked the terms acro-mode, angle-mode, horizon-mode, arming, rates, rtf-bnf-pnp, tiny-whoop, dshot, stack, altitude-hold, position-hold and compass. Defined rangefinder and spoofing in the text and added glossary terms `rangefinder`, `gps-spoofing` and `blheli-32`. "Dump" became "settings file", and "video-power pit mode" is cut.
- T13: added the three link cards: Oscar Liang on failsafe, placed before the Betaflight card (now labelled "Go deeper"); Oscar Liang on finding a lost drone, after the props-off callout, with the buzzer sentence moved into its notes; and the Oscar FPV position-hold video inside the hold expander. The URLs and titles were re-fetched on 27 Nov.
- T14: the 50/59 counts now appear only in the company table. The Modes-tab sentence is cut to the line the review gave. The 20-hour anecdote and the "20–30 hours" rule are cut, and the page links to Learning to fly.
- T16: the phone demo is fixed and moved before the widget. T17: "development branch" became "current Betaflight code". T18: the kits table now has the Aquila20 (marked as the guide's whoop) and the Air65 II (Betaflight 4.5.3 per one reviewer; switches not checked; BetaFPV's "do not flash" note). T19: the NavIC and GPS box links to `where-you-can-fly.html#sky` and `scenic-flying.html#return-height`.

**Interactives (widget review: 4 medium, 7 low; all addressed)**
- W1: Acro now includes the Angle drift plus the push of the tilt, so wind moves Acro and at 0° the two lines are identical. Test added.
- W2: Acro speed is capped at 30 m/s (108 km/h), stated as our assumption in the nerd box; the slider stays at 45°. Test added.
- W3: the fallback now gives the live default numbers: about 120 m for Acro (about 100 m from a standstill), about 25 m for Angle and 2 m for hold. Tests pin these numbers.
- W4, W5: the readout notes now come from a pure `notes()` function in the model and are worded by cause: no tilt, creeping, accelerating, wind or no wind. Test added.
- W6: position hold now gives up and behaves like Angle if it cannot stop within 10 m, assuming it brakes no harder than a 30° tilt (stated in the text). Test added.
- W7: inputs are cleaned (NaN becomes 0, negatives are clamped, time is at least 0). Test added.
- W8: tests added for tilt clamped above 80, hold equal to Angle below its radius, all distances non-decreasing, and the fallback numbers.
- W9: kept `actualRate` and `rollTime`. They now test the rates table on the page, so the printed numbers cannot drift; a comment says so.
- W11: the nerd box now says that hold uses a fixed 2 m, the pessimistic end of the range, and that height is held in every mode.
- W10: no change needed. Smoke shows only the visually hidden switch input (1×1) and the 20×20 quiz radios, as expected.

## Review points rejected or changed, and why
- **Teaching T5's whoop line** ("open the Modes tab… leave failsafe on Drop, harmless for a 1S whoop over grass"): superseded by decision 002. The Aquila20 has no Betaflight Modes tab, and flying outdoors needs a UIN. Those settings now sit under "Your build".
- **Teaching T4(a), throttle "does not spring back on most FPV radios":** no dossier supports this general claim (the dossiers only say that gamepads spring back and that DJI's Manual mode needs a non-centring throttle). The page says only that "let go" means the steering sticks and that height is still your job. **Fact request** below.
- **Teaching T10, Q2 as written** (BetaFPV S "levels, no height or position hold" as the right answer): BetaFPV says S "disables all assists", which conflicts with the "levels" claim (fact finding 10). The question now tests what both sources agree on: in S, height is your job.
- **Teaching T15, "About 20 minutes":** the honest number is 25 at 200 words a minute, because the binding path and legal content added words.
- **Widget W1's formula** (`wind*t + (speed - wind)*t + …`) simplifies to the old, wind-blind formula. We used the teaching review's version (Angle drift plus the tilt term).
- **The §6 paragraph in full a second time in `#for-you`:** we used the one-line version, which decision §6 allows for callouts, plus a link to the full callout, to avoid 150 words of repetition on one page.
- **Fact F13 option B** was not used; we took option A.

## Fact requests
1. Throttle self-centring: do the RadioMaster Pocket and typical FPV radios ship with a non-centring throttle? A source would let the page say so plainly (teaching T4a).
2. Air65 II factory mode switches (teaching T18): not in any dossier.

## Requests for shared files (not edited)
- `teaching/curriculum-v1.json` (and the generated `course.js`): chapter 6 minutes 14 → 25.
- `how-a-quad-flies.html` owner: it labels the 1.5 s guard "Betaflight 4.5"; CF-41 now covers 2026.6. The Oscar Liang acro article is dated "undated" there but 12 Jun 2026 here.

## Checks
- `node tools/check-site.js`: no errors or warnings in this chapter's files; other pages' errors belong to other revisers. `scenic-india.html` and `reference/field-cards.html` now exist.
- `node tools/test.js`: 300/300 pass (this chapter: 17 tests, 9 new).
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no errors, no overflow. Screenshots are in `qa/screenshots/v2/brains-and-flight-modes/`; the 360 px shot was opened and checked.
