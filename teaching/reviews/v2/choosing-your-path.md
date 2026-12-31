# Teaching review v2: Choosing your path (chapter 9)

Reviewer: teaching reviewer (beginner persona, pedagogy and consistency lenses), 27 Nov 2026. Verdict: **REVISE**.

**Verdict.** The DJI "closed door, side door" story, the two priced builds and the budget tool are clear and India-true. But the chapter calls the plan legal while chapter 7 says DGCA has suspended registration for self-built quads. It also dodges the build-time question that chapter 14 answers, and step 2 (the tiny whoop) has no product, price or legality line.
**Length.** About 3,350 words of prose with expanders closed (4,050 with the quiz), roughly 20 minutes; the header says 15. The additions below bring it to about 3,700 words, inside the target. Only the video-system brand rows (item 12) need to move into an expander.
**Consistency.** Five numbers or wordings disagree with chapters 5, 7, 10 and 14 or with this page's own widget (items 1, 2, 5). Fix them first.

---

## HIGH

**1. Tell the truth about registration.** `#decide` says "The whole plan lies inside the legal route we know of", and `#build-path` says "India's rules favour it". `indian-drone-law.html#registration` says DGCA "temporarily suspended" registration of non-type-certified drones (about 19 Nov 2025, still in force on 15 Nov 2026), "tiny whoops… self-built 5-inch quads" included. It also says heavier goggle flying is "legally unsettled".
- In `#build-a-b`, after "…micro class (over 250 g), not nano", add: "That matters later. Buying and building parts is lawful, but every drone needs a UIN to fly, and as of 15 Nov 2026 DGCA has suspended registration for drones without a type certificate, whoops and self-built quads included. Read [Indian drone law](indian-drone-law.html#registration) before you order."
- In `#decide`, replace the sentence that starts "The whole plan lies inside…" with: "Buying the parts is lawful. Flying is less settled: registration is suspended for drones like yours, and goggle flying above 250 g is legally unsettled. Fly the whoop (a nano) with a spotter, and check DGCA's registration page again before your build's first flight." Keep the links that are already there.
- In `#build-path`, change "India's rules favour it" to "India's import rules favour it".

**2. Answer Q8 (build time) and the learning-time part of Q9.** `#build-time` says "we will not invent a number", but chapter 14 gives one. Replace the "How long?" paragraph with:
> **How long?** A first 5-inch is about 8 to 20 hours of work: soldering, wiring and setting it up. On the calendar it takes 2 to 4 weeks with parts from Indian shops, or 3 to 11 weeks with imports, because waiting for parts is the long part. Learning comes first: about 5 to 20 hours in a simulator before your first real flight ([Learning to fly](learning-to-fly.html)). The step-by-step build is in [Your first build](your-first-build.html).

Cite chapter 14's sources. In your report, tell chapter 14's owner that its widget fallback says "9 to 21 hours" while its prose says "8 to 20".

**3. Put the answers in the first screen.** After the second hook paragraph, add a `callout--tip` titled "Short answers":
> **Your corner:** open FPV, meaning whoops and 5-inch quads flown with sticks. **Build?** Yes: it is your path, and the lawful way to DJI-quality video in India. But it is not cheaper. **Cost:** about ₹59,000 to ₹74,000 all-in for analog, or ₹1.16 to ₹1.33 lakh for digital. **Time:** 8 to 20 hours of building, over 2 to 4 weeks. **Brands:** none is "best". DJI leads on video but its drones are blocked here. In India the shop's return policy protects you more than any maker's warranty.

**4. Give step 2, the whoop, a product, a price and a legality line.**
- In `#ready-made`, after the first paragraph, add: "Reviewers' most-recommended whoops in 2026 are the BetaFPV Air65 II and Air75 II. On 15 Nov 2026 Indian shops listed the Meteor65 Pro II at ₹12,968 and the Air75 II at ₹14,809, both out of stock. Buy one bind-and-fly and pair it with your own radio." [beginner-products-2026 §3.9, Table D]
- Four-paths table, row 2. Change "Cost" to: "Whoop ₹12,968 to ₹15,999; about ₹37,000 to ₹43,000 for the whole step with radio, goggles, batteries and charger ([What it costs](what-it-costs.html))". Change "Lawful?" to: "Yes, from an Indian shop. No, if you or a friend import one: the ban covers whoops at any weight."
- In the `#ready-made` India callout, replace "Check legality and customs before importing a whole drone" with: "Never import a whoop or ask a friend to carry one. If none is in stock, keep flying the simulator and check two or three shops each week."
- In `#radio-trap`, after the analogy, add: "If your radio arrives on version 4 and the whoop is on 3, they will not bind. The simplest rule for late 2026 is to keep every device on 3.x until all of them can move together." [beginner-products-2026 §3.3]

**5. Fix numbers that disagree with neighbouring chapters or with this page's widget.**
- "₹1.16 to ₹1.32 lakh" (four-paths table, takeaways) should be **₹1.33 lakh**. Chapters 10 and 14 say 1.33, and this page's widget tops out at ₹1,33,306.
- DJI goggles: table row 4 says "₹33,000 to ₹43,000", but the widget says ₹41,000 to ₹48,000. Either add Goggles N3 (₹33,039, src-8; DJI lists N3 for the O4) to the widget's `GOGGLES`, or align row 4 with the widget.
- The brand table gives DJI "about 30 ms" of delay. Chapter 5 measured 20 to 44 ms depending on mode, so write "about 20 to 44 ms (chapter 5)".
- ArtLynk: the table says "60 ms or more", the `artlynk` glossary entry (this chapter's file) says "50 to 60 ms", and chapter 5 says 64 to 68 ms. Use "about 64 to 68 ms in one test" in both places.
- "Swapping three parts: air unit, camera and goggles" (`#decide`, `#for-you`): the air unit *is* the camera. Write: "remove the analog camera and video transmitter, fit one DJI air unit (camera and transmitter in one), and change the goggles."

## MEDIUM

**6. Follow the learner's journey.** About 670 words of DJI come before the learner's own path. Reorder the h2 sections: `#map` → `#four-paths` → `#build-path` → `#ready-made` (with `#radio-trap`) → `#build-a-b` + `#build-time` → `#dji-goggle-drones` (retitled "Why not just buy a DJI goggle drone?", with `#side-door` framed as "your later upgrade") → `#brands` → `#decide`. In `#four-paths`, change the bridge sentence to "We start with yours, then explain why the DJI box is not the shortcut it looks like." Use one ladder throughout: radio → simulator → whoop → Build A → DJI upgrade. At the moment `#build-path` has three steps and `#decide` has five.

**7. Rewrite `#for-you` for this learner's path and dream.**
> **Now:** RadioMaster Pocket (₹7,504 to ₹10,559) and Liftoff (₹899). Keep the radio on ELRS 3.x, and fly 5 to 20 hours in the simulator.
> **Step 2:** an Air65 II–class bind-and-fly whoop from an Indian shop, never in a friend's bag. It is a nano: fly indoors, with a spotter when you wear goggles.
> **Step 3:** Build A from one Indian seller (about ₹30,000 for the drone, ₹59,000 to ₹74,000 all-in), over 2 to 4 weeks. Check DGCA's registration status before its first flight.
> **The ridge:** your scenic footage comes from the DJI upgrade (O4 Pro and DJI goggles). Before a mountain trip, reread [Scenic flying](scenic-flying.html) and the law chapter: a 550 g goggle drone is the case the rules leave least clear.

**8. Quiz and flashcards.** Every option is explained, but Q2 tests recall, and the page has **no flashcards**.
- Replace Q2 with a prediction: "Your new Pocket arrives on ELRS 4.0. Your Air65 II ships on 3.5.6. What happens?" Options and explanations:
  - "They won't bind: put one side on the other's major version" (correct; the first number must match).
  - "They bind, because both are ELRS" (the myth this chapter breaks).
  - "Return the radio as faulty" (nothing is broken; the versions differ).
- Add Q5, which uses the widget: "Which single change raises the total most?" Options and explanations:
  - Analog → DJI goggles (correct: +₹29,500 to ₹36,500).
  - A second battery (+₹3,999).
  - The dearer Pocket listing (+₹3,055).
- Add `#cards-choosing`, six cards:
  - Side door: DJI air unit and goggles on your own build, because parts are "Free".
  - Bind-and-fly: the drone only, which you pair with your own radio.
  - ELRS rule: the first number of the version must match.
  - Build A vs B: about ₹59k to ₹74k all-in, against ₹1.16 to ₹1.33 lakh.
  - Micro vs nano: over 250 g vs 250 g or less, weighed as flown.
  - Who protects you: the shop's return window, not the maker's warranty.

**9. Link cards (both URLs confirmed 27 Nov 2026 with tools/fetch).**
- In `#ready-made`: "The Best Tiny Whoops and Accessories", Oscar Liang, https://oscarliang.com/best-tiny-whoop/ (updated Nov 2026).
  - Why: the current whoop picks.
  - Look for: the 65 mm section and the battery-plug notes.
  - Caveat: US shops, affiliate links.
- In `#radio-trap`: "ExpressLRS 4.0 Released: New Features, Compatibility Changes & What You Should Know Before Upgrading", Oscar Liang, https://oscarliang.com/expresslrs-4/ (11 Feb 2026).
  - Why: why 4 won't talk to 3, and when not to upgrade.
  - Caveat: intermediate level; the SPI section predates Betaflight 2026.6.
- Move the "Which FPV System Should You Buy in 2026?" card out of `#reading-reviews`, where it is off-topic, into item 12's expander.

**10. Define jargon at first use.**
- Before the Build A table, add: "You don't need to decode every part name yet; chapter 14 does that. For now: KV is motor speed per volt, 6S is a six-cell battery, and TVL measures camera sharpness."
- Link these existing glossary terms at first use: `vtx`, `kv`, `cell-count`, `receiver`, `analog-video`, `digital-video`, `latency`, `micro-drone`, `nano-drone`, `uin`, `cinewhoop`, `binding`, `freestyle`.
- In the motion-controller myth, change "not dives or power loops" to "not steep dives or flips". Then add: "*Manual mode* means the drone no longer levels itself."
- In Figure 1, change "Neo 2 + RC 3" to "Neo 2 + FPV RC 3".

## LOW

**11. Phone.** The four-paths table has four long columns and scrolls sideways at 360 px. Drop the "Teaches real flying?" column and fold it into the path name ("1. Build from parts: full acro, your path"). Turn the `#decide` callout's bold-numbered paragraph into an `ol.steps`.

**12. Brand table: cut the repetition with chapter 5.** Move the DJI, Walksnail, HDZero and ArtLynk rows into `<details class="deeper">`, titled "Go deeper: video-system brands at a glance", with the FPV-system card. Keep one DJI line on the main path. Keep the BetaFPV/iFlight and RadioMaster rows, and add Tattu (the build's battery). In the side-door money callout, note that Jetayu shows its authorised-entity banner on every product page, accessories included, so ask the shop before you pay.

**13. Takeaways.** Change "1.32" to "1.33". Add: "A first build is 8 to 20 hours of work over 2 to 4 weeks." Add: "Parts are lawful to buy, but registration is suspended for self-built drones: check before you fly."

**14. Sub-250 g note** (end of `#build-a-b`): "A sub-250 g digital build is possible with the 13 g O4 Wide, but we found no light 3-inch frame in Indian stock, so for now it would be an import project." [reference-builds-2026 §3.4]

**15. Minutes.** After the changes the page reads in about 22 minutes. Ask the curriculum owner to change `minutes` from 15 to 22; the figure comes from course.js.
