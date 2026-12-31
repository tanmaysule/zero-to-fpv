# Teaching review v2: Your first build, step by step (chapter 15)

**Verdict: REVISE.** Accurate, well sourced, practical; answers Q8 early. But it is about 6,060 words with expanders closed (about 35–40 min; header says 16).
About a quarter repeats chapter 13 (binding, arming flags, failsafe, hovers) and chapter 14 (build or buy, hours, calendar, tools, costs); settings jargon (CRSF, AUX1, DShot, SBUS) is undefined; the wiring figure's text is about 10 px on a phone.
Move duplicates into expanders or links, explain the jargon, redraw the figure: the main path then reads at about 4,000 words (about 25 min).

Counts: 4 high, 9 medium, 2 low. "Move" = into a `details.deeper` Go deeper box. Only repeated sentences are cut.

---

## HIGH

**1. `#configure`, `#bind`, `#arming-flags`, `#failsafe`, `#first-hover`: remove the overlap with chapter 13 (about 1,170 words down to about 520).**
Chapter 13 (`first-flights-and-safety.html`) already teaches all this with the same facts. Keep only what is specific to a self-build:
- Keep the `#configure` intro, as-of callout, checklist (plain words, item 3) and all of `#motor-direction`.
- `#bind`: about 3 sentences (what binding is, the binding phrase, the version-match warning) plus "Chapter 13 covers [binding and versions](first-flights-and-safety.html#match-versions) step by step." Move the ready-made "do not flash blindly" sentences into Go deeper "If you are setting up a ready-made whoop".
- `#arming-flags`: keep the first paragraph; move the table and beep paragraph into Go deeper "The arming blocks you will meet on day one"; link `first-flights-and-safety.html#arming-flags`.
- `#failsafe`: keep the definition sentence and add: "Run the props-off test in [chapter 13](first-flights-and-safety.html#failsafe) before the first hover, and repeat it after any receiver, firmware or radio change." Move the five steps and tilt test into Go deeper "The bench failsafe and tilt tests".
- `#first-hover`: cut to about 70 words: why two hovers (verify the aircraft, not learn FPV), the flip check, and a link to `first-flights-and-safety.html#first-hover`. Keep the India "Heat and a laptop" callout.

**2. `#short-answer` + `#how-long` + `#calendar-india`: put the answer first and stop repeating chapter 14 (about 830 words down to about 400).**
- Open `#short-answer` with a tip callout titled "Short answer": "Yes, build, but after the simulator and a ready-made whoop. A first 5-inch takes about 8–20 hours of bench work (assembly plus setup), after 3–6 hours of soldering practice. In India that is about 2–4 weeks on the calendar with parts in stock, or 3–11 weeks if key parts come by post." (All numbers are already in the chapter; this also defines "bench hours", which the takeaways use.)
- Move the $236.99 / $256.16 comparison and the 2020 survey (keep its self-selection caveat in the same sentence) into a Go deeper box "Is building worth it? The evidence"; chapter 14 `#build-or-buy` already argues it.
- Hours table: cut to 3 columns (Build | Solder joints | Total hours) using sums of the existing cells: plug-in whoop 2–5 h; soldered whoop 3–7 h; 5-inch digital 8–20 h; 5-inch analog 9–21 h. It is 573 px wide in a 326 px column today.
- Cut the paragraph's "UK shop 2–3 hours" and "hours, or even days" sentences (repeated). Move the "afternoon" myth box from `#mistakes` up to replace them.
- Merge `#how-long` into `#short-answer` and keep the widget. New intro: "Chapter 14's planner added up rupees. This one shows what stretches the calendar: your weekly hours, imports, and one faulty part." Move the `#calendar-india` table, its "faulty part" sentence and the "model behind it" paragraph into Go deeper "Where the weeks come from".
- India callout: trim it to "Buy LiPos in India; makers will not ship them here. Imports need ID and must be cleared within 30 days. See chapter 10." (Keep the cites.) Keep the Legal callout as it is.

**3. Define or replace jargon at first use (whole chapter).**
- Checklist: "Ports tab: switch on *Serial RX* for the UART (wire pair) your receiver is soldered to. Receiver tab: *Serial*, protocol *CRSF* (the language ExpressLRS receivers speak)." "ARM on a two-position switch (AUX1, your radio's first extra switch channel)." Link `dshot` (glossary term from chapter 3): "Motors tab: choose DShot300 or DShot600, the digital signal the flight controller sends the ESC." "Board alignment" → "tilt the quad: the 3D model must tilt the same way (proves Betaflight knows how the board is mounted)." "Power-cycled" → "unplug and replug the battery".
- `#wiring-receiver` myth: rewrite the second sentence as "Also avoid the pad your board maker labels for SBUS (an older receiver type): on some boards it holds an ELRS receiver in its firmware-update mode (solid light), so it never connects."
- `#smoke-stopper`: "a big pack's sudden inrush" → "the rush of current that fills the capacitor when a big pack is plugged in".
- `#wiring-power`: link `gyro` at "gyro signal". `#wiring-video`: at first use, gloss "air unit (DJI's camera-and-transmitter box)".
- `#motor-direction`: drop "props in" (the reader has no frame for it). Write "With Betaflight's default layout".
- `#arming-flags` table (now in the expander): "check the radio's low end point" → "check the radio sends about 1000 with the stick fully down".
- `#bind` warning: "flash" → "flash (install new firmware)".

**4. `#fig-wiring`: unreadable on a phone. Also add a motor-direction figure.**
At 360 px the SVG renders 310 px wide, so every `t-small` label is about 10 px. Fixes:
- Redraw as a taller portrait (viewBox about 400 × 560), default 16-unit text, sublabels ("brain, gyro", "motor drivers") moved to the caption.
- Add a second figure, `fig-motor-order`, in `#motor-direction`: a top view (viewBox 400 wide), front at the top, with M1 rear right CW, M2 front right CCW, M3 rear left CCW and M4 front left CW. Curved arrows show direction, and the labels are 16-unit. Caption: "Betaflight's default: diagonal motors spin the same way, so their sideways twists cancel." Four motors listed in prose are hard to picture.

## MEDIUM

**5. Header:** change "About 16 minutes" to "About 25 minutes" after the cuts. In your report, ask the curriculum owner to update `minutes` (16) to match.

**6. `#tools` (370 words, table 685 px wide in 326):** put each "What to look for" under the tool name in the first cell, which gives 2 columns: Tool | Example price. In the India callout, move the "FPV-branded irons cost 1.6–1.85×" sentence into a Go deeper box. Cut the fumes callout to about 60 words (flux fume and asthma, window plus fan, no closed AC room, wash hands, iron in a stand). Add "Full priced kit: [chapter 14](should-you-build.html#toolkit)."

**7. `#wiring-video` (343 words):** keep the rule (every device inside its rated voltage: 3.3 / 5 / 9–12 V or battery, as the maker says), the antenna rule and the chapter links. Move the DJI O4 Pro and O4 voltage ranges and the SBUS-wire tip into the existing Nerd box, retitled "Volts: packs, capacitors and DJI air units".

**8. Repetition around the myth boxes (six boxes; keep four).** Cut each sentence that the myth box right after it restates:
- `#soldering` big-pads paragraph: last sentence ("If solder will not flow…").
- `#wiring-receiver`: "Swapping TX and RX does no harm, it just does not work". It is in the quiz explanation.
- `#motor-direction`: delete the "resolder" myth box. The paragraph, `#wiring-motors` and quiz Q2 already say it three times.
- `#smoke-stopper`: delete the Go deeper box "The capacitor beep…". It restates step 2 of `#before-battery`. Add its one new sentence ("if you missed a short, it cuts the current before much heat builds up") to the smoke-stopper definition.

**9. Quiz: more application, fix one explanation.**
- Q2, propeller option, explanation (currently "would make the quad flip"): "The propeller would then push air the right way, but Betaflight still expects that motor to turn the other way, so yaw control is wrong and the quad can spin or flip. Fix the direction first, then fit the matching prop."
- Q1, the "multimeter battery low" option: replace it with a real misconception: "The ESC is faulty and must be replaced." Explanation: "A healthy board beeps briefly because its capacitor charges; only a continuous beep means trouble."
- Replace Q5 (recall) with: "Props on, you arm and the quad flips the instant it lifts. What do you check first, props off?" Correct: "Prop placement, motor direction and order in the Motors tab, then board alignment." Distractors: "Raise the PID gains" ("tuning cannot fix a quad whose motors or props are wrong"); "Fit a bigger capacitor" ("a capacitor cleans power noise; it does not change which way the quad pushes").
- Add Q6: "Your digital video unit accepts 3.7–13.2 V and your quad runs 6S. Where do you power it?" Correct: "From a flight-controller pad whose voltage is inside that range, such as 9 V or 10 V." Distractors: "Straight from the battery pads" ("a full 6S pack is 25.2 V, about twice the limit"); "Anywhere; it regulates itself" ("only the O4 Pro accepts battery voltage; this unit does not").

**10. Add flashcards** (none today; 7 cards, written as situations, `id="cards-build"`): Continuous beep across the battery pads? (a short: no battery) · Short beep that stops? (capacitor charging, normal) · Receiver TX goes to? (FC RX, same UART) · Motor spins the wrong way? (reverse it in the Motors tab) · Tinning? · Cold joint (how it looks, the fix) · Pit mode, and why it matters on the bench.

**11. Link cards (3, URLs checked on 27 Nov 2026, all HTTP 200).** Titles and dates from the chapter's source entries:
- In `#short-answer`, next to the plug-in whoop option: Joshua Bardwell, "I Built a BetaFPV Matrix P1 Whoop…" (src-3), `https://www.fpvknowitall.com/betafpv-matrix-p1-whoop-build/`. Why: it shows how small a whoop build is, the realistic first-build option. Caveat: US shop links.
- Inside the joint-faults Go deeper box: Adafruit, "Guide to Excellent Soldering: Common Problems" (src-25), `https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems`. Why: a photo of every fault in the table. Caveat: general electronics, not FPV.
- In `#wiring-receiver`: ExpressLRS docs, "Receiver Wiring" (src-29), `https://www.expresslrs.org/quick-start/receivers/wiring-up/`. Why: the official TX/RX crossover diagrams, kept current. Caveat: assumes basic terms.

**12. `#for-you`: make it this learner's next month.** Replace the paragraphs with a `timeline`:
- Weeks 1–2: keep flying the sim and the whoop. Buy tools (₹5,900–9,650) and do the three practice sessions.
- Week 2: read the law chapter (a 5-inch is micro class) and choose analog or digital. For the goggle footage you dream of, this choice also picks your goggles (chapter 5).
- Week 3: order the parts from Indian stock, with batteries bought in India. Test the flight controller by USB the day it arrives.
- Weeks 3–4: build in 2–5 sessions, do the power-up ritual and the checklist, then the two hovers from chapter 13.
- Then: learning to fly, and Scenic flying.

Keep the "If unsure" sentence first.

**13. `#what-it-costs` (160 words):** cut to 2 sentences: "About ₹29,800 in parts (analog, one battery), ₹57,200 (digital); ₹59,000–74,000 or ₹1.16–1.32 lakh all-in. Full lists: [What it costs](what-it-costs.html)." Keep the "fit-checks" callout. Move the "$100 build is gone" sentence into the item-2 Go deeper box.

## LOW

**14. Consistency (grepped chapters 9, 11, 13, 14):**
- The Legal callout says "550–575 g". Chapter 9 says 550 g (A) and 576 g (B), so write "about 550–576 g".
- For owners (not this file): ch11 says Build B all-in ₹1.16–1.**33** lakh vs 1.32 in ch9/15; ch14 gives the kit as ₹9,700 and ₹9,650; ELRS v3 is "many whoops" (ch13/15) vs "almost every" (ch9/11). Keep "many" here.

**15. `#mistakes`:** cut the intro to 2 sentences (the repair-shop tally with its caveat). Make the table a checklist component (`id="check-mistakes"`) usable before power-up. The afternoon myth moves up (item 2).

