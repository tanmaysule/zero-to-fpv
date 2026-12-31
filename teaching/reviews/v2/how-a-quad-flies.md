# Teaching review v2: How a quadcopter flies (chapter 3)

Reviewer: teaching reviewer (beginner persona and pedagogy lenses), 27 Nov 2026. Verdict: **REVISE**.

**Verdict.** The core teaching is strong: "no steering, only tilt", the explorer, the broom analogy and the three-chain model are the best material in Part B. But the chapter answers its one learner question (Q10) only after about 4,800 words, never mentions the tiny whoop the learner will actually fly, and carries about 1,000 words of build-stage parts detail that chapter 14 repeats.
**Length.** The main path is about 5,500 words with expanders closed (about 4,300 of prose, plus tables, cards and quiz), so roughly 27 minutes. The header says 14. After the moves below, the prose should be about 3,500 words.
**Consistency.** Three numbers disagree with neighbouring chapters (failsafe timing, simulator hours, digital-video delay). Fix them before anything cosmetic.

---

## HIGH

**1. Answer Q10 in the first screen.** After the second hook paragraph (the one ending "…aerodynamics, voltage, energy?”"), add a `callout--tip` titled "Short answer":
> No, you do not need to study aerodynamics or electronics before you start. One picture (tilt and thrust, below) is all the aerodynamics you need for year one. Learn three things deeply: what each part of the drone does when it fails, LiPo safety, and the law. The rest you can know by name. The full list is at the end of this chapter.

Link "the end" to `#what-to-learn`. In `#what-to-learn`, cut the first two sentences of the "short answer" paragraph, which now repeat the callout, and keep the ranking.

**2. Shrink `#matching-trio` to a one-minute overview.** It is build-stage material, and `should-you-build.html#matching-trio` (chapter 14) repeats 2207, KV, thrust-to-weight bands, ESC amps and BLHeli_32.
- Keep on the main path: the `#matching-trio` paragraph, plus three one-line bullets. 2207 = stator 22 mm wide, 7 mm tall. KV = rpm per volt with no propeller, not a quality score. 5×4.3×3 = diameter × pitch × blades. Then: "You will choose these parts only when you build; chapters 14 and 15 walk you through it."
- Move into one `details.deeper` titled "Go deeper: reading motor, propeller and ESC specs": `#motor-code`, `#prop-code`, `#thrust-tables`, `#esc-basics`, the KV/ESC myth and the motors link card. Change their `h3`s to `<p><strong>` because headings inside expanders are left out of the contents. Leave the disc-loading nerd box as its own expander straight after it.
- Move the "Check the motor screws" safety callout and the India "Parts and prices" callout into the same expander. Keep this sentence on the main path, linked: "Heat and thin mountain air both cost thrust; see [Thin air](scenic-flying.html#thin-air)."

**3. Move the other year-one "name only" topics off the main path.**
- `#pid-in-a-car`: keep one sentence on the main path: "The part that turns the error into a correction is a *PID controller*. Its three dials are tuned by presets, so in year one you only need its name." Move the P/I/D list and the "where the analogy breaks" paragraph into "Go deeper: P, I and D in plain words", together with the new video card from item 10.
- The paragraph "How fast is ‘thousands of times a second’?" (in `#sense-compare-correct`): move it into a nerd box, "Loop speed and filter delay".
- `#latency`: move it into "Go deeper: the delay between thumb and propeller". Keep the distance arithmetic, which is the useful part.
- `#air-and-ground`: cut each bullet to one or two sentences of advice. Move the soap-bubble research, the vortex-ring dispute and the Airfoil card into "Go deeper: what the research says about air near drones".
- Ask the curriculum owner to change `minutes` from 14 to about 22 after the cuts. The page's "About 14 minutes" comes from course.js, so say so in your report rather than editing it.

**4. Fix three contradictions with neighbouring chapters.**
- **Failsafe timing.** In `#when-chains-fail`, "about 0.3 s, then a guard period of 1.5 s by default in Betaflight 4.5" invites the reader to add them up to 1.8 s. `first-flights-and-safety.html` says the motors stop "1.5 seconds after the last good signal", in Betaflight 2026.6. Re-read src-17, then use one wording in both chapters, for example: "By default Betaflight holds your last commands for a moment, keeps the quad level briefly, and about 1.5 seconds after the last good signal cuts the motors, so the drone falls." Link `first-flights-and-safety.html` for the timeline figure.
- **Simulator hours.** The `#what-to-learn` tip says "Oscar Liang suggests 5–10 or more hours". `learning-to-fly.html` quotes him as "10+ hours" and gives 5 to 20 hours overall. Check src-30, then align. Suggested wording: "about 5 to 20 hours in a simulator before your first real flight ([Learning to fly](learning-to-fly.html#simulator) explains the range)."
- **Digital video delay.** "About 30–50 ms on DJI-style digital" conflicts with chapter 5's measured table (Walksnail 28 ms, HDZero about 14 ms) and with chapter 1's "O4 Pro … 15 to 19 ms". Replace it with: "digital systems range from about 14 ms to over 40 ms; [chapter 5](radio-video-goggles.html) has measured figures for each."

## MEDIUM

**5. Rewrite `#for-you` around the learner's path and dream.** The current text is generic. Proposed:
> **In the simulator (now):** fly in Acro from day one and practise the two habits this chapter predicts: add throttle when you tilt, and tilt back to brake, because centring the sticks does not stop you.
> **On your tiny whoop:** put Angle mode on a switch as a bail-out. Expect a bouncy last few centimetres when landing (ground effect). Bench-test failsafe with the propellers off before the first flight.
> **When you build:** come back to the parts expander and do the screw check on every motor.
> **On the scenic day:** a drone at a hill viewpoint has less spare thrust and needs braking room. Keep it well away from cliffs and people, and read [Thin air](scenic-flying.html#thin-air) before a mountain trip.

**6. Put the tiny whoop into the chapter.** Every worked example is a 650 g 5-inch, but the learner's first drone will be a 1S whoop of about 25–35 g. Add these, all from the dossiers:
- In `#four-controls`, after the yaw paragraph: "This is why tiny ducted whoops turn on the spot sluggishly and need stronger yaw settings." [quadcopter-flight-physics, Oscar S6]
- In the overview bullets from item 2, add: "A tiny whoop uses motors as small as 0702 with KV in the tens of thousands on one cell." [motors-props-escs S14]
- In `#acro-vs-angle`, add: "For a tiny whoop indoors, Angle on a switch is the usual recommendation." [fpv-system-architecture S13]

**7. Define pitch, roll and yaw in words, and name the sticks.** Before the table in `#four-controls`, add: "*Pitch* tips the nose up or down, *roll* banks left or right, and *yaw* turns the nose left or right while staying flat, like a compass needle. On a Mode 2 radio the left stick is throttle and yaw, and the right stick is pitch and roll ([Learning to fly](learning-to-fly.html#angle-or-acro))." The hook already says "push the right stick forward", so this pays that off.

**8. Quiz (`#quiz-flight`): more prediction, one wrong explanation.**
- Q3, option "40 : 1": the explanation "multiplying instead of dividing" is false, since no multiplication of these numbers gives 40. Replace the option with "About 0.15 : 1", explained: "That is 600 ÷ 4,000, the ratio upside down. Thrust goes on top."
- Q1 tests recall. Replace it with: "You push the right stick forward. Which motors speed up?" Options: back pair (correct; the frame pitches nose down), front pair (that pitches the nose up), one diagonal (that is yaw).
- Q5 tests recall of the table. Replace it with a failsafe prediction: "Your radio link drops at 30 m on a Betaflight quad with default settings and no GPS. What happens?" Options: it falls about 1.5 s later (correct); it flies home (only with GPS Rescue set up and a home point); it hovers until the link returns (no). Every option needs its own explanation.

**9. Flashcards and takeaways.** Replace the "Prop code" and "KV" cards, which now live in an expander, with prediction cards:
- "You centre the sticks at speed. What happens?" → "It keeps sliding; tilt back to brake."
- "Default Betaflight failsafe?" → "Motors stop; the drone falls."

Add a first takeaway: "You do not need aerodynamics or electronics first: learn the tilt picture, the three chains and how each fails, LiPo safety and the law."

**10. Link-or-build.** Both URLs below were confirmed live with tools/fetch on 27 Nov 2026.
- Inside the new PID expander (item 3), add a link card: **"What Is PID Control? | Understanding PID Control, Part 1"**, Brian Douglas, MathWorks, video 11:41, published 31 May 2018. URL: https://www.mathworks.com/videos/understanding-pid-control-part-1-what-is-pid-control--1527089264373.html
  - Why: the clearest no-maths picture of past, present and future error.
  - Look for: why a controller needs all three.
  - Caveat: generic engineering examples, not drones; MathWorks product links. It is dossier R4 (quadcopter-flight-physics), rated GOOD. Add it to Sources.
- In `#what-to-learn`, turn src-30 into a link card: **"How To Get Started With FPV Drone, The Ultimate Beginner’s Guide"**, Oscar Liang, page current Nov 2026. URL: https://oscarliang.com/fpv-drone-guide
  - Why: the best single overview of the whole start-up path.
  - Caveat: not India-aware; affiliate product picks. It is fpv-system-architecture R1, rated GOOD.
- Remove the Acro/Angle link card from `#acro-vs-angle`, keeping the citation, if `brains-and-flight-modes.html` already carries it as a card. It is linked from four chapters, and chapter 6 is its home.

## LOW

**11. Order and the explorer.** `#tilt-explorer` asks the reader to use thrust-to-weight before `#how-much-power` defines it.
- Move the TWR definition and the worked example (the first two paragraphs of `#how-much-power`) up, before the explorer.
- Move the six-row "Tilt, thrust needed and sideways push" table into the tilt nerd box. The explorer and its fallback already give the key numbers. Keep the "For scale: 9.8 m/s² is one g" paragraph.
- Engineering request: the widget's weight slider only rescales a gram readout and teaches no relationship. Remove it, or say in the caption that weight does not change the ratios.

**12. One myth per block (handbook §3).** The `#hover-throttle` myth joins two myths. Split it, or keep only "Hover is at half throttle."

**13. Phone reading.**
- In the `#what-to-learn` table, replace the D/W/A codes with words ("Deep", "Working", "Name only") so a phone reader does not have to decode the caption. Rename the columns "Before your first whoop flight" and "Before your first build".
- In `#fig-chains`, "supplies: FC, RX, VTX" (centred at x=340) and "by the controller" (from x=300) are probably wider than the 400-unit viewBox. Shorten them to "FC, RX, VTX" and "from the FC", and check the 360 px screenshot.
- In `#when-chains-fail`, add the action for video loss: "Climb gently and turn back towards where the picture was last good" (match chapter 5's advice).

**14. Trim provenance chatter on the main path.** Cut "Part roles come from a long-standing hardware overview… still holds." (`#three-chains`) and "(That is consistent with the research, but the source gives no exact figure.)". Move "That last point is our inference…" into the expander. The sources list already carries dates; keep one short label wherever a figure is one expert's estimate.

**15. Hover throttle consistency.** `#hover-throttle` gives a measured hover of about 25%; `power-and-batteries.html` gives about 19% for another 5-inch. Add: "about 20–25% on the two powerful 5-inch quads measured in this guide."
