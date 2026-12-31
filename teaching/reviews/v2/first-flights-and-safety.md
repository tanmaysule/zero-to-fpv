# Teaching review v2: chapter 13, Day one, safety and keeping it flying (`site/chapters/first-flights-and-safety.html`)

Teaching reviewer, 27 Nov 2026. Verdict: **REVISE** (5 high, 7 medium, 4 low).

**Verdict.** Accurate, well sourced and genuinely India-aware (manja, black kites, rabies, 112, lightning, disposal law). The safety habits are the right ones.
It misdescribes failsafe Stage 1, has no single day-one checklist for the learner's own whoop, no flashcards, and a generic "What this means for you".
It is long: about 5,460 words of main-path prose with only 248 words in expanders, against an "About 15 minutes" label. About 1,000 of those words repeat chapter 4's charging section.

Largest main-path sections (words, expanders closed): india-field 446 · every-flight 372 · fire 349 · failsafe 337 · arming-flags 294 · energy 294 · walk-away 274 · troubleshooting 261 · dont-update 242 · quiz 511.

## High priority

**1. Fix the failsafe Stage 1 description (fact integrity).** `#failsafe` says Stage 1 "keeps the quad steady" and Figure 1 labels it "Stage 1: hold steady". The dossier (`first-day-setup` §3.8 table: "sticks centred, throttle to minimum") and chapter 5 ("centres the sticks and cuts throttle") contradict it. A beginner will expect a hover, and "Stage 2" is never defined. Replace the second sentence with:
> "By default in Betaflight 2026.6 it holds your last commands for a moment, then enters **Stage 1**: the sticks are centred and the throttle goes to minimum. At 1.5 seconds after the last good signal comes **Stage 2**, which by default is *Drop*: the motors stop and the quad falls.[14]"

In the SVG, change the text to "Stage 1: sticks centred", change "Drop" to "Stage 2: drop", and update `<desc>` to match.

**2. Cut the main path to about 4,200 words and change the label to "About 30 minutes".** Nothing is lost; it moves:
- `#charge-rules`, `#charge-planner-h`, `#storage`: this is chapter 4's `#charging`, `#charger-watts` and `#retire-now` again. Replace the five steps with a one-line recap ("1C, balance lead in, metal box on a hard surface, awake and in the room, cool packs only") linking `power-and-batteries.html#charging`. Keep the "Cheap 1S chargers" warning (whoop-relevant). Cut the planner intro to 2 sentences; in `first-flights-and-safety.js` change the preset `value: 'four'` to `'whoop'` and update the figcaption. Move the 40 °C storage data and charge temperatures into "Go deeper: Why storage charge matters". Delete the LiPo-guide and London Fire Brigade link cards (both are in chapter 4; sources stay). Saves about 450.
- `#arming-flags` paragraph 2 (beep formula, flag numbers 26/30, USB trap): move to "Go deeper: Decode the beeps"; keep in the main path: "While the Betaflight app is connected, arming stays blocked; press Disconnect." Saves about 100.
- `#match-versions`: move the four binding methods into a Go deeper. `#dont-update`: move the ELRS 4.0.0 bug, the dump-pasting rule and the 2026.6 backup sentence into the same expander, "Go deeper: Binding and updating safely". Saves about 130.
- `#fire`: move the hydrogen-fluoride figures (20–200 mg/Wh, 4.4 g) into a Nerd box and keep "the smoke contains a toxic gas, hydrogen fluoride". Move the "BIS marks" callout and the "DJI drones" note into Go deeper expanders. Saves about 130.
- `#india-field`: merge the lightning paragraph into the table row and the "count the seconds × 0.34 km" sentence into a one-line tip. Saves about 50.
- `#walk-away` paragraph 2: see item 10. Saves about 60.

**3. Answer question 14 up front and give a day-one checklist for the learner's own path.**
(a) After the second hook paragraph, add `callout--tip` "Short answer: what nobody tells beginners":
> "Day one is a bench day, not a flying day, and you need a computer or an Android phone for it. Propellers stay off for every test. A quad that will not arm is almost always a safety block, not a fault. When the radio link drops, a Betaflight quad is designed to stop its motors and fall. Most battery danger is at home, at the charger. And India adds its own hazards: kite string, heat, smog, lightning, dogs and monkeys."

Cite LFB/Oscar Liang ([35][23]) for the charger sentence. The same uncited claim in `#charging` paragraph 1 ("most LiPo fires could be stopped…") needs those cites too.

(b) Replace the 4-item `ol.steps` in `#day-one` with `<div class="checklist" data-component="checklist" id="check-day-one">` titled "Day one with a bind-and-fly whoop" (`first-day-setup` §3.10 Path A1, §3.2 [S4][S2]):
1. A computer with Chrome or Edge, or an Android phone with the Betaflight app, plus a USB *data* cable. An iPhone alone cannot connect by USB.
2. Charge the radio, the goggles and the packs.
3. Props off (whoop props press on; use the prop tool).
4. Write down three versions: Betaflight on the quad, ELRS on its receiver, ELRS on the radio.
5. Save a backup in Betaflight.
6. If the first ELRS numbers differ, usually change the radio to match the quad, not the quad.
7. Bind, then check the sticks move the right bars in the Receiver tab.
8. Set India-legal radio and video settings.
9. Clear arming blocks and test failsafe (below).
10. Goggles find the quad's channel; the OSD shows battery voltage; an SD card is in.
11. Back up again: this is your "known good" state.
12. Props on, then hover one.

Then: "Budget half a day the first time (our estimate)." Item 6 fills a gap: the chapter never says which end to change.

**4. Rewrite `#for-you` around the learner's stages and dream** as a `timeline`, about 200 words:
- **Simulator (now):** make "arm switch = emergency stop" and "disarm the moment a crash is certain" reflexes. Buy nothing for safety yet.
- **Tiny whoop:** before it arrives, buy a 1S charger that lets you choose LiPo or LiHV, plus safety glasses and spare props. Do the day-one checklist, then two indoor hovers. Land by timer and voltage (item 7).
- **Your own build:** add a multimeter, a smoke stopper, a metal box and a home spares kit. After any repair or firmware change, test failsafe again with props off. Never power an analog VTX without its antenna.
- **The scenic dream:** plan around lightning, heat and fire season; bring a spotter and 112; leave a drone on a wire or in deep water. Link `scenic-flying.html`. Keep the "Next" links.

**5. Add flashcards and make the quiz test application.** There are no flashcards. After the quiz, add `id="cards-first-flights"` with 8 cards:
1. "Won't arm?" → A safety block. Read the flag name on the OSD.
2. "Default failsafe" → Short hold, Stage 1 (sticks centred, throttle minimum), then motors stop at 1.5 s.
3. "Why raise throttle before the failsafe test?" → Throttle low for 10 s makes it just disarm, hiding Stage 2.
4. "1C for a 300 mAh whoop pack" → 0.3 A, about an hour.
5. "Not flying for a week?" → Storage charge: 3.80–3.85 V per cell.
6. "12 s from flash to thunder" → About 4 km. Go indoors; wait 30 min after the last thunder.
7. "Analog VTX, antenna off" → It can burn out in moments. Fit the antenna or a 50-ohm dummy load first.
8. "Drone on a railway wire" → Leave it. Tell railway staff (139).

Quiz Q2 has throwaway distractors. Replace it with: "Props off, throttle raised, radio module off. The OSD shows RXLOSS then FAILSAFE, but the motors still spin after 3 seconds. What now?" Right: failsafe is not working as set (receiver on "hold", or a non-Drop Stage 2); do not fly. Traps: "normal, motors coast", "battery is low", "lower the throttle and fly". Add Q6 (lightning count: 12 s ≈ 4 km; trap "finish the pack, it's 12 km away") and Q7 ("won't arm while the app is open"; traps "unplug USB", "motor broken", "flash firmware"). Explain every option.

## Medium priority

**6. Add `h3 id="lost"`, "If you cannot find it", in `#crashes`** (about 120 words; `flight-safety-checklists` DVR and buzzer list, [S10][S11][S59]). No chapter covers this. DVR survives power loss, so replay the last seconds; a buzzer is heard within about 50 m, the motor beacon only within a few metres; a self-powered buzzer (VIFLY Finder Mini, 3 g, ₹1,199 on 15 Nov 2026) beeps for hours. A lost drone is a reportable accident (item 10). Link card (URL confirmed 27 Nov 2026):
- *How to Find a Lost FPV Drone: Complete Recovery Guide*, Oscar Liang, 11 Sep 2026, https://oscarliang.com/find-lost-quadcopter/. Why: a layered plan, beeper to DVR to last GPS fix. Look for: the DShot beacon (suits whoops). Caveat: affiliate links; GPS parts are for bigger quads.

**7. Reconcile the landing voltage for the whoop.** `#goggles-hover` says land at the 3.5 V per cell warning; chapter 12 (`learning-to-fly.html#when-wrong`) says a 1S whoop normally lands at 3.1–3.2 V under load. Add: "A 1S whoop sags more under throttle, so its warning can flash early; land by a timer and by the voltage once you ease off (see [Learning to fly](learning-to-fly.html#when-wrong))." Add a link card (confirmed):
- *Battery Voltage Callouts / Low Voltage Voice Alerts on Any EdgeTX Radio – Setup Guide*, Oscar Liang, 23 Jan 2026, https://oscarliang.com/edgetx-voltage-callout/. Why: the radio speaks the voltage. Caveat: affiliate links.

**8. Define or link jargon at first use:** ESC (seed term); LiHV (`power-and-batteries.html#chemistry`); "FCC unlock"; "cold solder joint"; "Care Refresh" (DJI's paid accident-replacement plan); BIS; "AUX1 (channel 5)". At the first version number in `#match-versions`, say once that Betaflight went 4.5 → 2025.12 → 2026.6 (link `brains-and-flight-modes.html`); otherwise "4.5.3" beside "2026.6" looks like a typo.

**9. Phone reading.** Hazard table: fold "When" into the row header ("Kite string (manja) · Jan–Feb, 15 Aug") for two columns; three long-text columns give tall, narrow cells at 360 px. Split the "Smoke, hissing or flames" and "Budget for crashes" callouts into two short paragraphs each. Smoke-test the 8-control widget at 360 px.

**10. `#walk-away` legal paragraph:** replace it with: "A drone that is badly damaged, missing or out of reach counts as an accident under Rule 30; it must be reported within 48 hours, and nano drones are not exempt. How to report is unclear: see [Indian drone law](indian-drone-law.html#everyone)." This matches chapter 7 and drops the "not fully checked" hedge.

**11. Warning stage.** `#fire` covers only an active fire. Add (`charging-and-lipo-safety-india` [S15]): "If a pack gets hot, swells, hisses or smells while charging, switch the charger off at the wall if it is safe, do not touch the pack, and move people away."

**12. First aid.** The kit says only "a small first-aid kit". After the 112 callout add a link card (confirmed): *Burns* fact sheet, WHO, https://www.who.int/news-room/fact-sheets/detail/burns. Why: current burn first aid, cool running water for about 20 minutes. Look for: the "do not apply… toothpaste, traditional pastes" line. Caveat: not LiPo-specific.

## Low priority

**13.** Figure 1: the "0.1" and "0.4 s" labels crowd on phones; use one label, "0.1–0.4 s: hold".
**14.** The money callout uses "smoke stopper" before `#three-mistakes` defines it; link the term there.
**15.** Update takeaways: whoop day-one checklist, "lost = report", whoop landing voltage.
**16.** `#energy` table: label rows "Tiny whoop (your first drone)" and "5-inch (your later build)".

**Consistency checked** (chapters 4, 5, 7, 12, 15): 1C, 3.80–3.85 V storage, LiHV 4.35 V, 40 °C data, 1.5 s failsafe and 48 h reporting all match. Mismatches: items 1, 7 and 10.
