# Scenic flying (chapter 16): v2 change log

- **Reviser:** teacher (chapter 16) · **Date:** 27 Nov 2026
- **Files changed:** `site/chapters/scenic-flying.html`, `site/chapters/scenic-flying/scenic-flying.model.js`,
  `scenic-flying.js`, `scenic-flying.model.test.js`, `site/assets/data/glossary/scenic-flying.js`
- **Binding inputs followed:** `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`
- **Reviews applied:** teaching v2, widget v2, fact v2

## Length and reading time

| Measure (counted from the HTML; svg, scripts and sources excluded) | v1 | v2 |
|---|---|---|
| Main path, expanders closed, incl. quiz and flashcards (no-JS fallbacks excluded) | 6,415 | 5,860 |
| Main path without quiz and flashcards | 5,942 | 4,928 |
| Whole page, every expander open | 6,604 | 8,510 |

Header: **About 30 minutes** (5,860 words at 200 words a minute = 29.3 min). v1 said 15.
Expanders: 1 in v1, 12 in v2.

## What changed

**Law and the learner's path**
- The decision 002 §6 paragraph, verbatim, in a `callout--legal`, twice: right after the hook (`#lawful-today`) and at the top of `#legal-mountains`. `#for-you` links back to it; the takeaways use the §6 one-line version.
- New "Short answers before you plan a trip" legal callout after the hook: the licence answer (CF-08 to CF-10), the zone map, ceiling and police orders in the mountains, and the friend-import answer (CF-20), linking `indian-drone-law.html#licence` and `buying-and-importing.html#friend`.
- `#legal-mountains` rebuilt: CF-12 in full (200 ft band, map check every flight, 96-hour temporary red zones), CF-11 sight wording (line of sight for drones over 250 g; spotter the default), a new police-order bullet (CF-14), and the CF-15 accident wording (no "DigitalSky").
- Leh: the district drone order of 8 May 2025 (no repeal found) is in the seasons table, the legal bullets and the India callout, with the UIN gate and the map (Leh and Pangong not green on 15 Nov 2026; Kaza green). New source: Voice of Ladakh.
- DJI ratings moved to a Go deeper with the CF-27 note ("examples, not options for you"); the main warning now leads with "Your self-built quad has no altitude rating".
- `#for-you` rewritten stage by stage for decision 002: simulator, Aquila20 whoop (indoors only on an unsettled footing), the sub-250 build (bought and built now, flown with a UIN), first scenic trip with Build A (O4 Pro, about 217 g) below about 2,000 m (Coorg, Munnar), the Himalaya in season two or three. The "Your first mountain trip" callout is gone; its content is here.
- Checklist: first item is now UIN + green map + no local order; failsafe item says props off; link to `reference/field-cards.html#travel`.
- Gate 3 uses CF-20 wording (no exemption for individuals).
- Links to the new atlas `chapters/scenic-india.html` (hook, seasons, for-you); no destination lists duplicated.

**Facts**
- ELRS: 10 dB (−115 vs −105 dBm), about 3× range; 250 Hz the scenic default; link to `radio-video-goggles.html#turn-back` and `#decibels` (CF-38).
- Betaflight default failsafe (CF-41) stated in `#return-height`; "Betaflight default" column renamed to "GPS Rescue, ‘highest point’ mode". New source: Betaflight Failsafe docs.
- Cold: −18 °C (was −20). Fog: the "1991–2021 normals" period, not found in the source, became "long-term average".
- Air India: nano drones with batteries are carry-on only; over 100 Wh cargo only.
- Abroad: UK Flyer ID + Operator ID (new source, CAA "Getting what you need to fly legally"); UAE in its own row as closed since the March 2026 ban (new source, Gulf News); Thailand's CAAT rules (new source, thailand.go.th); Bhutan its own row. CAA, EASA and FAA URLs updated to their current addresses.
- "Rules that are moving" re-dated to 27 Nov 2026 and opens with the 2026 IATA cap (20) and 2027 cap (18 + 2 power banks).
- Fog bullet and long-range link-card caveat follow CF-11.
- Gate 3 no longer says "except for authorised bodies". The DGCA registration notice is added as a source.

**Teaching**
- Main path layered: 11 new Go deeper expanders (DJI ratings; cold-weather rules plus the winter link card; parked cars; monsoon calendar; fog, dust and salt; link settings with the GPS Rescue and antenna cards; three terrain situations as `.steps`; altitude illness and sun with the Leh, CDC and long-range cards; circulars, trains and what is changing with the IATA card; taking your own drone out and back; country by country with the table and the CAA and EASA cards). The lab-study sentence moved to the nerd box.
- Video-loss drill untangled: "Picture breaking up? Climb, don't turn", three cases, hands off during a self-started failsafe.
- Wind myth moved into `#wind`.
- Quiz: Q1 stem "cool morning"; Q4 explanation fixed; new Q (predict: hill station vs plains), new Q (apply: 249 g quad in the UK); Q2 gains a "Betaflight flies home by itself" distractor. Six questions, every option explained.
- Flashcards `cards-scenic` (7 cards).
- Glossary: links at first use (nano-drone, uin, thrust-to-weight, lipo, internal-resistance, mountain-surfing, long-range, gps-rescue, failsafe, elrs, bitrate, betaflight, inav, arming, return-to-home, gnss, vlos, spotter, watt-hour, lihv, li-ion, storage-voltage, dgft); two new terms in this chapter's file (`spare-thrust`, `radio-shadow`). Inline definitions: omnidirectional, momentum theory, dB, packet rate, air unit, 6S2P, Remote ID, TRUST.
- Lows 12–15 applied (−18 °C, hook sentence, 60% vs landing rule with link, takeaway "two spare packs per person (whoop packs count)").
- Header: v2 status note (exact text), 30 minutes.

**Interactives** (each fix has a test in `scenic-flying.model.test.js`; `node tools/test.js` 367 pass)
1. Cold air: readouts no longer print "+−6%" or "−7% shorter"; `powerLabel()` and `timeNote()` give "−6" and "…% longer…, but cold-battery sag usually cancels it".
2. Density altitude search starts at −3,000 m (was clamped at −1,000); the note says "cold air makes it feel lower" when that is true, and gives the standard-day temperature for the height (finding 4).
3. Moving a slider switches the place menu to "My own numbers" (`matchPlace()`).
5. Chart title says "line: standard day; dot: your temperature".
6. "At the rating limit" when the height equals the ceiling (`ratingStatus()`).
7. Count row says "Not applicable: this pack cannot fly" for packs over 160 Wh (`countStatus`).
8. Added the missing asserts (thrust share at 5,500 m and 48 °C, curve length and endpoints, one pack, LiHV, Build A pack).
9. Fallback mentions the rated-ceiling check.
- Fact-review defaults: base flight time 6 min (CF-33), rating options "No rating (your sub-250 build…)" and "Example: DJI…"; battery widget defaults to the Build A pack (LiHV, 4S, 680 mAh, 4 packs; capacity slider now 200–8,000 mAh in 10 mAh steps). Volt-per-cell constants are commented.

## Review points rejected or changed, and why

- **Teaching 4, "Your 5-inch build":** overruled by decision 002 §5 and §8. The stage is "Your sub-250 build", with Build A as the scenic camera.
- **Teaching 1, "about 4,400 words":** reached 4,928 without the quiz (5,860 with it). The two verbatim §6 paragraphs (about 340 words), the new short-answers callout, two quiz questions and the flashcards were required additions. I did not cut further: what remains is either binding legal text or the core of each section.
- **Teaching 2, "a nano or micro drone needs no pilot certificate… keeping it in sight apply everywhere":** rewritten to CF-08/CF-09/CF-11 (sight is the law for drones over 250 g) and paired with the §6 paragraph, since today no hobby drone may fly outdoors.
- **Teaching 6b, UK answer "a Flyer ID and an observer":** the answer also includes an Operator ID (fact review 15, flying-abroad-rules K22).
- **Teaching 9:** the Leh and CDC cards sit inside the "Altitude illness and sun" Go deeper, not the main path (length).
- **Widget 2, expected "about −1,800 m":** the standard-atmosphere sum gives about −1,370 m for 0 m at −20 °C (ρ = 1.394 kg/m³); the test uses −1,370 ± 50 m. The clamp bug itself is fixed.
- **Widget 4, clamping the temperature slider:** not clamped; the readout now shows the standard-day temperature for the chosen height instead, so the reader sees when a pair is unphysical.
- **Fact 20 (low), HeliYatra 2 kg and a link for [53] (Railways Act):** not done. `tools/render.js` loaded the IRCTC FAQ but could not expand its answers, so the limit stays "reported… we could not re-read the operator's page"; I found no confirmed India Code URL for the Act. Both are inside an expander.
- **Cut, not moved:** one redundant Wh example (6S 2,200 mAh ≈ 49 Wh) and a few repeated clauses (for example Avata 2 range figures behind trees).

## Checks

- `node tools/check-site.js`: 0 errors (8 warnings, none in this chapter).
- `node tools/test.js`: 367 pass, 0 fail.
- `node tools/smoke.js site/chapters/scenic-flying.html --widths 360,1280 --viewport-only --shots qa/screenshots/v2/scenic-flying`: 2/2 ok; only the expected 20×20 radio and checkbox notes.

## Requests for shared files

- `course.js` / `teaching/curriculum-v1.json`: minutes for `scenic-flying` 15 → 30.
- Glossary: the teaching review lists `packet-rate` and `air-unit` as existing keys, but neither exists. I defined both inline. The radio chapter's owner or the site kit owner could add them; then this page can link them.
- Rebuild generated files: `node tools/build-search.js` and `node tools/build-offline.js` (check-site says the offline manifest is out of date).
