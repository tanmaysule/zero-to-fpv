# Teaching review v2: world-of-drones (chapter 1)

**Verdict: REVISE.** A strong map with India-specific material, but it answers Q13 late, contradicts the guide's default first build, and runs about 5,000 main-path words (4,270 prose plus 740 in tables) against about 4,000.
Phone check (smoke at 360 px): the Figure 2 range labels are clipped by the bars, table captions are cut off, and Figure 1 text is about 10 px.
The fixes are mostly moves into expanders, a short answer at the top, a concrete "for you" and one new figure. Nothing true is lost.

Counts: 5 HIGH, 7 MEDIUM, 4 LOW.

## HIGH

**1. Align the path with the build chapters.** `#your-sub-area` says "then your own sub-250 g build" and calls the 5-inch "a year-two upgrade". But the guide's default first build is a 5-inch: `choosing-your-path` (Recommended default, step 4: Build A, 5-inch analog), `what-it-costs` and `your-first-build`.
- Replace the last paragraph's final sentence with: "This guide's path runs: simulator → a ready-made whoop bought in India → your own first build (a 5-inch; see [Choosing your path](choosing-your-path.html)). Rungs 1 and 2 are scenic cameras to add once your hands know acro."
- Step 4: change "A year-two upgrade" to "The guide's default first build; micro class, needs open ground."
- Guardian note: the scenic ranking and the default build pull in different directions. Say so openly.

**2. Answer both questions in the first screen.** Before `#how-many-types`, add a `callout--tip` titled "Short answer":
> "**How many types?** No single number: sort any drone by four questions (shape, weight class, how you see, who flies). **Your sub-area:** a multirotor, flown through goggles, by hand, for scenery, which is *hobby FPV, cinematic style*. Your trainer is a tiny whoop."

In the hook's second paragraph, define FPV at first use: "(FPV, first-person view: live video from the drone's camera, usually in goggles)".

**3. Layering: about 1,000 words out of the main path, nothing deleted.** Each move goes into a `details.deeper`:
- `#words`: keep one sentence ("Legally your hobby quad is a *model RPAS*, a kind of *unmanned aircraft system*."). The list and the paragraph go to "Go deeper: The official words".
- `#flight-time`: the table goes to "Go deeper: Flight times for every kind". Keep in the main text: "Most FPV quads fly about 3 to 8 minutes; GPS camera drones are rated 19 to 36; see [Tiny to huge](sizes-weights-flight-times.html)."
- Merge `#who-flies-why` and `#neighbours`, which repeat the same three-way split, into one list of three rings. Move to "Go deeper: India's drone world in numbers": the as-of counts, the light show, BVLOS delivery, Armed Forces and the Army order. Cut the Safety callout to its "Our reading" paragraph plus "Districts have banned drones at short notice and flyers have been detained." Its incident list goes into the same Go deeper.
- `#viewing-grid`: the table goes to Go deeper. Keep one example: "The Antigravity A1 gives goggles and a 360° view but no manual flying at all."
- `#fpv-styles`: see 11. `#go-read`: see 9.
- Header: change "About 14 minutes" to **"About 25 minutes"**, and ask the curriculum owner to set `minutes: 25`.

**4. Redraw Figure 2 (`#fig-weights`).** At 360 px the range labels run under the bars, and the bars say nothing ("not to scale"). Make it five two-line rows within viewBox 400:
- Line 1: "Micro · 250 g to 2 kg" in `t-bold`.
- Line 2: the examples at 16 units.
- Highlight the Nano and Micro rows with `f-accent-soft`, and drop the bars.

**5. Rewrite `#for-you` for this learner:**
> "You belong in **hobby FPV, cinematic style**.
> **This month:** a radio and a simulator, about ₹4,700 to ₹8,400 ([What it costs](what-it-costs.html)).
> **Next:** a ready-made whoop from an Indian shop, flown indoors. With goggles and radio, about ₹37,000 to ₹43,000.
> **Then:** your first build ([Choosing your path](choosing-your-path.html)).
> **For the dream:** a scenic camera quad under 250 g with its battery (weigh it), flown in sight, under 120 m, in a green zone ([Where you can fly](where-you-can-fly.html)).
> **Not now:** 7-inch long range, racing, bando, X-class, or importing a complete DJI drone."

## MEDIUM

**6. Jargon before definition.**
- `#how-many-types`: "A hobby 5-inch FPV quad is: … **nano or micro**". At 600 to 800 g it is always **micro**; fix this. Add "(5-inch = propellers 5 inches across)".
- Move the prop-size paragraph from the end of `#battery-decides` to right after the opening paragraph of `#sizes-and-weights`.
- Fig 1: change the "By hand (acro)" pill to "By hand".
- "4S 550 mAh": link `cell-count` and `mah` and gloss it "(four-cell battery, 550 mAh capacity)". "1S": link `cell-count`.
- Gloss "Li-ion pack", "DGCA" ("India's aviation regulator") and "green airspace" ("zones where you may fly without permission"). In the legal callout, link `type-certificate` and `rpc`.
- Replace "1-inch sensor, 3-axis gimbal" with "a large camera on a motorised steadying mount".
- Link `o4-pro`.
- Widget label "India class (Rule 5)": change it to "India weight class".

**7. `#control-ladder`.**
- Take "Motion controller" out of the numbered steps and make it a sentence after them: it is an input, not a rung.
- Open with: "This splits Figure 1's 'who flies' into finer steps."
- Add **Figure 3, "Let go of the stick"** (SVG 400×200, two panels). Angle mode: a quad tilted 30° → level, labelled "returns to level". Acro: tilted 30° → still 30°, labelled "stays where you left it". Caption: "Only acro keeps the attitude you gave it, which is what makes flips and dives possible."

**8. Quiz and flashcards.**
- Q4, right answer: change "5 to 10 hours" to "about 5 to 20 hours", matching `learning-to-fly`.
- Q4, third option: remove the built-in false reason ("because it teaches real FPV").
- Replace recall Q3 with an application question: "Goggles and a 360° view, but you steer by tilting a handset. FPV? Acro?" Correct: "FPV viewing, not acro". Distractors: "Both, because goggles" and "Neither, because FPV needs a 5-inch". Explain every option.
- Add Q6 (predict): "You tilt 30° and let go. Angle mode? Acro?" Correct: "levels out / stays tilted". Distractors: "both level", and "both hover in place" (that is GPS-assisted only).
- Add `cards-world` with 8 flashcards: AUW, nano, model RPAS, FPV, acro, angle mode, tiny whoop, latency.

**9. Link cards: fewer, inline, no duplicates.**
- Delete the acro card (it is already a card in `learning-to-fly` and `brains-and-flight-modes`).
- Delete the Avata 2 vs 5-inch card (already in `choosing-your-path`).
- Delete the MoCA card (it is source [22]) and the `#go-read` heading.
- Place the remaining cards inline:
  - In `#how-many-types`, after the myth: a **new card**, Oscar Liang, "The Types of Drones Explained: Which One is Right for You?", 7 Jul 2025, https://oscarliang.com/types-of-drones (confirmed live 27 Nov 2026). Badge: Article · 10 min. Why: the clearest short tour of FPV, camera and toy drones. Look for: "FPV Drone Types by Size" and his whoop-first advice. Caveat: dollars, no Indian law, affiliate links.
  - End of `#fpv-styles`: the existing Beginner's Guide card.
  - End of `#your-sub-area`: the existing "Golden Hour Cliffside FPV Cruise" video card (confirmed live via YouTube oEmbed, 27 Nov 2026).

**10. Consistency with neighbouring chapters.**
- 5-inch flight time: ch1 says "5 to 7" and "3 to 7"; `sizes-weights-flight-times` says "5 to 6 in real flights". Use "about 5 to 6 (3 to 4 flown hard)".
- Whoop weight: ch1 says "around 20 g"; ch2 says 25 to 26 g. Write "about 20 g without its battery, about 25 g with it".
- Neo 2 Manual mode: `choosing-your-path` says it needs the FPV Remote Controller 3. Add that to the `#viewing-grid` row.
- Accident reporting: the "48 hours" in the India callout needs "(details unclear; see Indian drone law)". That chapter notes a possible 24-hour regime.
- Styles table, whoop price: "₹14,809 for one popular model" names no model. Name it, or use `what-it-costs`' "₹12,968 to ₹15,999".

**11. Phone tables.**
- `#airframes`: cut to 3 columns (Family | Good at | Weak at). Fold "how it lifts" into the Family cell, and move the examples into one sentence below.
- `#fpv-styles`: the main text gets 3 columns (Style | In one line | For you now?). Values: whoop "Your trainer"; cinewhoop and micro cruiser "Scenic camera, later"; 5-inch "Your first build"; racing and X-class "Not now"; long range and wing "Later; legal friction"; goggle drone "Alternative; hard to buy". The current table goes into "Go deeper: Styles in numbers".
- Shorten every caption to 45 characters or fewer, because the scroll wrapper clips them. Report the clipping to the site-kit owner.

**12. Figure 1 text (about 10 px on phone).** Shorten the row 2 label to "2. India weight class", use 16-unit text, and let pills wrap to two lines (viewBox height about 330).

## LOW

**13. `#takeaways`.** Split bullet 3 into two bullets: seeing vs flying, and FPV as a small corner of the drone world. Add a path bullet: "simulator → whoop bought in India → your own build".

**14. Wording.**
- `#what-fpv-is`: change "Since 2024 to 2026 those three no longer travel together" to "Since about 2024 they no longer always come together".
- First FPV myth: label the Mini 4 Pro as "(the older Mini 4 Pro)".

**15. Mechanics.** The flight table's 5-inch row cites [3] twice; remove the duplicate.

**16. Latency analogy.** Before the nerd box, add: "A 130 ms feed is like steering a car by watching a slightly delayed video of the road."
