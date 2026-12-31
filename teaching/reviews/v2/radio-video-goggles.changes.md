# Chapter 5, "Radio, video and goggles": v2 change log

- **Date:** 27 Nov 2026 · **Reviser:** chapter 5 teacher
- **Inputs applied:** teaching review v2, widget review v2, fact review v2; binding: `guardians/canonical-facts-v2.md`, decision 002.
- **Files changed:** `site/chapters/radio-video-goggles.html`; `site/chapters/radio-video-goggles/link-budget.model.js`, `link-budget.js`, `link-budget.model.test.js`; `site/assets/data/glossary/radio-video-goggles.js` (new term `ce-mode`).

## Length and time

Measured with expanders closed, leaving out the quiz, flashcards, sources, SVG text, citation markers and the widget fallback:

| | Before | After |
|---|---|---|
| Main path, tables included | 4,937 words | 4,960 words |
| Main path, tables left out | 4,351 | about 4,630 |
| Everything, expanders open | 5,085 | about 6,500 |

**Header: "About 25 minutes"** (4,960 ÷ 200 = 24.8). It was "About 15 minutes". The main path is about the same length as before, even though roughly 1,500 words moved into expanders. The new required material took their place: the §6 paragraph, short answers, India's radio law, the worked example, the failsafe stages and a path-specific "What this means for you". `curriculum-v1.json` still says 15 minutes.

## What changed

**Facts (canonical register and decision 002)**
- Added the decision 002 §6 paragraph, word for word, as a `callout--legal` (`#flying-today`) at the top of "What this means for you". I checked the text against the decision file. The one-line version appears in "Short answers" and in `#adapt`, and both link to the full paragraph (fact 1).
- Replaced the line-of-sight claim with the CF-11 wording: nano drones have no line-of-sight condition; for drones over 250 g, goggles alone probably fail it (fact 2).
- India's radio law is now in the main path (CF-16 to CF-19): 2.4 GHz-only control, 25 mW e.i.r.p. video in 5725–5875 MHz, lawful channels and CE mode. The rest (edge channels, Walksnail channels, the 20 mW cap on an unactivated O4, the Telecommunications Act, ETA) is in a Go deeper. Figure 1, the `#frequency` text and the decibels section now say 25 mW and "physics only" for 900 MHz (fact 3; teaching 3).
- DJI availability now follows CF-28: O4 Pro ₹24,750–31,578, O4 ₹20,999 and DJI goggles about ₹33,000–48,000. The "not listed" text is gone. The "If unsure" callout and `#for-you` follow the decision 002 path: VR04 goggles in the Aquila20 kit, then DJI O4 Pro with DJI goggles later. Both carry the CF-05 caveat about registering an imported drone (fact 4).
- Radio prices follow CF-31 (Pocket ₹7,504–10,559, or ₹8,100–11,200 with cells), with Zorro ₹15,684 and Boxer ₹24,482 from 27 Nov. I deleted the "1.4 to 1.7 times US list" and "1.6 to 1.9 times" ratios and the ECB source. The myth arithmetic is now ₹13,503, 80% more. The FS-i6 price is labelled 15 Nov (facts 5–8, 21; teaching 1).
- The goggles table and the cost table now use 27 Nov prices. I removed Goggles X (no longer listed) and added a DJI row and a VR04 row. The cost table has a "This guide's path" row (facts 9, 10, 16).
- Added CF-40 to the ELRS warning: keep everything on 3.x (fact 11).
- Failsafe now gives CF-41's 0.3 s hold, Stage 1, and Stage 2 at 1.5 s, says GPS Rescue does nothing unless set up, adds the Aquila20 props-off failsafe test, and notes that "Telemetry lost" shows up more often on ELRS 3.x (facts 12, 18).
- Latency: DJI's own figures are now "as low as" 15 ms with Goggles 3 and 19 ms with N3. The CF-37 summary wording is in the main text (facts 13, 25).
- Low findings applied: caveat on the drone-sickness study (15), "(our own advice)" on the 50% LQ line (17), Pocket "nano gimbals and a Nano bay" (22), Boxer power recommendation (23), "carry over to your first analog build" instead of "indoor whoops" (24).
- Sources renumbered in order of first citation (56). New: Indian Robo Store, Zbotic BetaFPV page, DJI parts at Indian shops (TujoRC, FPV Guru, Zbotic, Jetayu), DGCA non-TC notice, DoT WPC compilation, Telecommunications Act 2023. Access dates updated where the source was re-read on 27 Nov.

**Teaching**
- Short answers to Q9 and Q10 (and "Can I fly today?") now follow the hook (teaching 2).
- Moved into expanders: the path-loss table (into the nerd box), the small-losses table with the antenna card, the packet-rate table (now 3 columns) with "experts differ", the latency table (2 columns, failure modes as a list) with the latency card, the fit table with IPD, lenses and the new goggles card, the drone-sickness study details, the second-hand radio note with the radio guide card, and the two RSSI/LQ cards (teaching 4 and 7).
- Folded the "Analog is not obsolete" note into the analog bullet. Merged the two sickness myths into one. Cut the 34 °C fog sentence.
- Added the worked scenic example before the widget (teaching 5).
- Rewrote `#for-you` around the path: simulator, Aquila20 whoop, sub-250 analog build, DJI scenic camera, and every flight after a UIN. It links to `scenic-india.html` and `../reference/field-cards.html` (teaching 6).
- `#adapt` is now a `timeline`. Figure 3 labels are now a key in an empty corner, clear of the curves (teaching 7).
- Quiz: Q2 links `osd`; Q3's third option is replaced; added a digital-cliff prediction question and a lawful-VTX-setting question. 9 flashcards on applying ideas (teaching 8).
- Jargon now defined or linked: air unit, box and slim goggles, dioptre, dipole, U.FL/SMA, binding phrase, Betaflight, GPS Rescue, EdgeTX, e.i.r.p., ETA, spotter, dew point, GST invoice, CE mode, and the 60 Hz screen (teaching 9).
- New link cards: goggles (oscarliang.com/fpv-goggles), antenna positioning and radio transmitter (teaching 10). Small fixes: link from the ELRS warning to First flights, the "quick to set up" claim replaced, takeaway 3 reworded (teaching 11).

**Interactive (`#range-widget`)**: each fix has a test (`node tools/test.js`: 343 pass).
- Range readout: shows km, and above 5 km says "more than 5 km: theory only; never plan with it" (`rangeText`; widget 1, teaching 5).
- The ridge-at-midpoint assumption is stated in a control hint, the caption and the nerd box (widget 2).
- Video zone messages say "a teaching rule, not a spec" (`zoneMessage`; widget 3).
- Knife-edge cut-off moved from v = −0.7 to −0.78, the ITU value, so the curve has no 0.5 dB jump (widget 4).
- Distance 0 with a ridge no longer returns NaN (widget 5).
- Added tests: zone boundaries, range with gain and losses, the 12.5 km dossier example, null ridge, and `LINKS` moved into the model and tested against the page table (widget 6).
- Power-reset hint added (widget 7). "Touching the zone" wording replaces "0.0 dB lost" (widget 9). The margin is now shown rounded down, so it never contradicts the colour (widget 10).
- 915 MHz is labelled "physics only, not lawful in India". A new "In India" readout warns when video is above 25 mW or control above 250 mW (fact 14, CF-16, CF-17, widget 8).
- The chart has "Start back" and "Turn now" lines as well as "Limit"; its height went from 250 to 320 so the three labels do not overlap (teaching 11).
- Controls reordered: link, distance and ridge come first; the other four are under a "More settings" expander (teaching 7).

**Header:** the v2 status note, word for word; 25 minutes; a fifth "What you'll learn" bullet on the legal settings.

## Review points rejected or changed, and why

- **Fact 19 (the "TV from the 70s" quote):** kept. `tools/fetch` of oscarliang.com/fpv-system on 27 Nov shows "Low image quality, it's like watching a TV from the 70s". The reviewer's grep missed it.
- **Fact 20 (source 36):** the cited 1.6 W page is dead. I replaced it with the live Robocraze "HGLRC Zeus 800mW" listing (3 left, 27 Nov) and softened the claim to "800 mW and more".
- **Teaching 1 and 2 wording:** the scenic sentence naming Walksnail as the alternative, the "DJI ₹40,999–47,999" row, "from about ₹34,000 (Walksnail)" and "the eight-week plan" are replaced by the CF-28 and CF-44 figures and the decision 002 path. Decision 002 and the register win.
- **Teaching 6, "Build A uses the same goggles":** superseded. On decision 002's path, the analog Build B uses the VR04 goggles and the DJI Build A uses DJI goggles.
- **Teaching 4, "about 4,000 words":** not reached (main path 4,960 including tables). The task's binding additions put the length back; nothing true was deleted. The time is 25 minutes, not the suggested 30, because I measured it.
- **Fact 1, placement:** the full §6 paragraph appears once, in `#for-you`. `#adapt` and "Short answers" use decision 002's one-line version with a link to it, because the full paragraph three times would be pure repetition. Decision 002 allows the one-line version in callouts.
- **Widget 8, cap the power options:** kept all options so the physics can be explored. The new legal readout labels anything unlawful, as CF-16 and CF-17 ask of widgets.
- **Widget 7:** kept the power reset (video defaults to the lawful 25 mW) and added a hint instead.
- **Teaching 9, "use `dvr` or delete it":** neither. `dvr` stays in the glossary because other chapters link it.
- **Widget 11, touch target of the toggle label:** belongs to the shared CSS (`widgets.js` and `site.css`); see the shared requests below.
- The packet-rate table in the Go deeper has three columns, as the review asked, with the limit shown in the rate cell.

## Checks

- `node tools/check-site.js`: no errors in my files. `scenic-india.html` and `field-cards.html` exist and resolve. 45 errors remain in other chapters being revised in parallel.
- `node tools/test.js`: 343 pass, 0 fail.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no errors or overflow. The note about 20×20 and 1×1 inputs refers to the quiz radios and the hidden toggle input. The 360 px shot was opened; it shows the header only. After the smoke run I made three small text-only trims; check-site passed afterwards.

## Requests for owners of shared files

- **Curriculum and course owner:** change chapter 5's minutes from 15 to 25 in `teaching/curriculum-v1.json`, then run `build-course`, `build-search` and `build-offline` (the offline manifest is out of date).
- **Guardian (CF-31):** Robocraze showed the Pocket at ₹10,603 and sold out on 27 Nov. I kept the CF wording of ₹10,559.
- **Dossier owners:** the radio-control log marks the ELRS "60% LQ" alarm as uncertain, but source [14] states it. `india-wireless-wpc` and `ecosystem-compatibility-lock-in` have no v2 fact-check log.
- **Site kit owner:** check that the toggle label row in `widgets.js` is at least 44 px high (widget review finding 11).
- **Teaching lead:** 6 of the chapter's 7 link cards are by Oscar Liang. A second voice on goggle fit is still wanted.
