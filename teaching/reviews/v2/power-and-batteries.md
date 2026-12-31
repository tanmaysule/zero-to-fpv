# Teaching review v2: Power and batteries (chapter 4)

**Verdict: REVISE.** The core teaching is strong: the water picture, Wh before mAh, real-data tables, sag and landing, India-first charging safety, and every quiz option explained.
But the main path is about 5,100 words (target 3,500–4,500), it says nothing usable about the tiny whoop the learner flies first and contradicts chapter 2 on it, and mAh and C rating are never explained in the text.
"What this means for you" is generic, and one sentence in `#how-far` states the range relation upside down.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix, MEDIUM = should fix, LOW = polish.

## HIGH

**1. Tiny whoop: contradicts chapter 2 and leaves question 3 unanswered for the learner's first drone.**
- The `#flight-time` callout "Note · Tiny whoops" says no trustworthy measured whoop time exists ("roughly 3–5 minutes", a model figure). Chapter 2 `#whoops` gives sourced figures: "They fly 3 to 7 minutes" (Table 2: 65 mm 3–4 min, 75–85 mm 3.5–7 min). Replace the callout's first two sentences with: "Your first real drone, a 1S tiny whoop, flies about 3 to 7 minutes per pack in reviewers' tests: 3–4 for a 65 mm whoop, up to about 7 for a 75–85 mm one (see [tiny whoops](../chapters/sizes-weights-flight-times.html#whoops))."
- In `#energy`, add a third worked example. It comes from the dossier's "1S whoop" row, source S18 (Oscar Liang, "Best LiPo Batteries for Micro FPV Drones", https://oscarliang.com/whoop-toothpick-lipo-battery/); add it as a new numbered source. Wording: "A 1S 320 mAh LiHV whoop pack: 0.32 × 1 × 3.8 ≈ **1.2 Wh**, about a twentieth of a 5-inch pack."
- `#takeaways` bullet 2: start the list of times with "about 3–7 minutes for a tiny whoop".

**2. Cut the main path by about 900 words. Move the material, don't delete it** (`#charging` alone is 1,519 words):
- `#how-far`: keep two sentences (the corrected wording in item 5, plus "For a whoop, a few hundred metres to a kilometre or two, and the law limits you to what you can see anyway"). Move the LR4 arithmetic and the wind paragraph into `Go deeper: Range in numbers`. Shorten the legal callout to one sentence that links to chapter 2 `#how-far`, which already covers the three kinds of range.
- `#chemistry`: move the Li-ion bullet's last two sentences and the "Newer batteries" as-of callout into `Go deeper: Li-ion packs and what's coming`.
- `#sag` paragraph 3 (the 8 mΩ example): move it into the existing nerd box and retitle that box "Sag and heat in numbers".
- `#retire` ("Reading pack health"): rename the id to `pack-health` and move it under `#retire-now` as a `Go deeper`.
- `#heat-cold`: keep the India callout. Move the table into a `Go deeper`.
- `#charger-watts`: keep one sentence in `#charge-rate`: "A charger's watts are a ceiling, not a speed, and chargers that plug straight into the wall often give far less (one is rated 200 W from a DC supply but 50 W from the wall)." Move the rest into a `Go deeper`.
- `#power-cuts`: keep the first three sentences and the bold rule. Move the inverter and UPS sentences into a `Go deeper`.
- Fire callout: move the hydrogen-fluoride numbers into a nerd box. Keep "toxic gas, including hydrogen fluoride".
- `#building-safely` paragraph 2 (multimeter pitfalls): move it into a `Go deeper`.

**3. Define terms where they are first used, and remove internal jargon.**
- `#s-count`, after "A pack label usually shows…", add: "**mAh** (milliamp-hours) is how much current the pack can supply for how long: 1500 mAh is 1.5 A for an hour, or 15 A for six minutes. The **C rating** is the maker's claim for how fast it can deliver: capacity in Ah × C = maximum amps, so 1500 mAh at 50C claims 75 A. In the water picture, C is the width of the tank's outlet. Labels exaggerate it (see the myth below)." Source: dossier K7, the chapter's [2].
- Five habits, item 1: after "balance lead" add "(the small extra plug with one wire per cell)".
- Replace three mentions of "dossier", a word the learner has never met. `#flight-time` paragraph 3: "the dossier suggests calibrating it" → "we suggest checking it against". `#chemistry` caption: "derived in the research dossier" → "worked out from reviewers' data". `#weight` nerd box: "the dossier's derived figures… not checked against a cited page in this version" → "our own estimates; the 1.5 power law is textbook theory we have not yet checked against a source".

**4. "What this means for you" must follow the learner's path.** Rewrite `#for-you` as three `ol.steps`:
1. *Simulator:* "No batteries yet. Set up your charging spot now: a tiled surface, a metal box and a smoke alarm."
2. *Tiny whoop:* "1S packs hold about 1.2 Wh and fly 3–7 minutes each, so buy several. Get a multi-port 1S charger that lets you pick LiPo (4.20 V) or LiHV (4.35 V) and has a storage mode, and set it to match the packs. Land at 3.1–3.2 V under load, and turn on 'mAh used' from day one."
3. *Your build:* "Match the S count to every part. Use a multimeter and a smoke stopper before the first power-up. Get a 1–6S balance charger, and plan in Wh."

Then one line for the dream: "On a scenic day each pack is a few minutes of footage, so plan every shot. Keep packs in an inner pocket on a cold Himalayan morning, and never in a hot car." Move the "If unsure · Your power defaults" callout out of `#building-safely` to just above `#for-you`; it applies to the whole chapter.

**5. Correct the range relation in `#how-far`.** "Distance is energy per kilometre, and energy per kilometre is speed divided by current" is upside down. Replace it with: "Range is the energy you have divided by what each kilometre costs. In battery terms, kilometres per amp-hour = speed ÷ current." The dossier says the same. Also say which pack "3 Ah usable" refers to: chapter 2 gives "about 7 km per small pack" for a 4-inch, and the two will look contradictory.

## MEDIUM

**6. 5-inch times disagree with chapter 2.** Chapter 2 `#five-inch` says "5 to 6 minutes per battery". This chapter says 3–4, and `#for-you` says "3–7 minutes per pack from a 5-inch or cinewhoop". Add to `#real-numbers` step 1: "Typical mixed flying gives a 5-inch about 5–6 minutes (chapter 2); hard freestyle on 1100 mAh gives 3–4." Then use "3–6 minutes" for a 5-inch everywhere.

**7. Split `#charging` so the learner can look things up later.**
- `#charging` "Charging safely": the five habits, `#charge-rate`, `#where-to-charge` and `#power-cuts`. Move the London Fire Brigade card to just after `#where-to-charge`, since it is about where to charge.
- New `h2 #storing` "Storing, retiring and disposing": a new `h3 #storage` (storage voltage, now buried in a bullet, plus the "store them full" myth), the monsoon bullet, `#retire-now`, the fire callout, the disposal callout and the BIS myth.

**8. Quiz and flashcards should test applying, not recalling.**
- Replace Q4, which is pure recall. New question: "Your whoop charger has one setting, 4.35 V per cell. Your packs are plain LiPo. What do you do?"
  - Correct: "Don't use it on these packs; get a charger you can set to 4.20 V."
  - Distractor: "Use it; the extra voltage just gives more punch." Why wrong: it overcharges a LiPo, which is dangerous.
  - Distractor: "Use it but unplug early." Why wrong: you can't judge the cut-off by eye; the setting must match the pack.
- Add Q6, a prediction: "You swap the cinewhoop's 850 mAh pack (about 7 min) for a 1500 mAh pack with 1.8× the energy. Flight time becomes about…"
  - "12.6 min": wrong, because it ignores the extra weight.
  - "About 11 min": correct, because a heavier drone needs more power to hover.
  - "Still 7 min": wrong, because more energy does help, just less than in proportion.
- Q3: replace the weak distractor "The charger overcharged the pack" with "One cell has failed, so retire the pack". Why wrong: a failed cell shows on the charger as one cell far from the others; a dip that recovers is sag.
- Flashcards: turn four into why-questions:
  - "Why do bigger drones use 6S?" Fewer amps, less heat.
  - "Why doesn't double the mAh give double the minutes?" Weight.
  - "1S whoop reads 3.2 V under load?" Normal, land now.
  - "Why store at 3.8 V?" A pack stored full and hot ages fastest.

**9. The calculator leaves out the learner's first drone.** The preset "Cinewhoop: 4S 850 mAh, 286 g" will be read as "tiny whoop". In the tiny-whoop callout add: "A cinewhoop is a roughly 300 g, 3-inch ducted camera drone, much bigger than your first tiny whoop." Engineer requests:
- Add a preset "Tiny whoop (65 mm): 1S 320 mAh LiHV, 26 g". Set its current so the estimate lands near the measured 3–4 min (about 4.5 A), labelled "worked back from measured times".
- Lower the weight slider's minimum from 30 g to 20 g, so the whoop preset fits.
- Put "Pack health" and "Resistance per cell" behind a collapsed "More settings" control. Eight controls on a phone is a long scroll.

**10. Link cards** (URLs confirmed with tools/fetch on 27 Nov 2026; add no others, since there are already four):
- After the "If unsure" callout in `#when-to-land`: **"Decide When to Land FPV Drone by Monitoring Battery Voltage and mAh Consumption"**, Oscar Liang, https://oscarliang.com/monitor-measure-battery-voltage-alarm-drone/ (2017, updated May 2024; already source [7]).
  - Why: setting the voltage alarm, the 90% rule and the 1S whoop landing note.
  - Look for: the per-S voltage list and the tiny-whoop paragraph.
  - Caveat: older screenshots and affiliate links.
- After the LiHV bullet in `#chemistry`: **"Best LiPo Batteries for Micro FPV Drones (1S, 2S, 3S, 4S | 300mAh to 1000mAh)"**, Oscar Liang, https://oscarliang.com/whoop-toothpick-lipo-battery/ (24 Aug 2026).
  - Why: measured capacity and sag of real 1S whoop packs.
  - Look for: the "LiPo or LiHV?" section.
  - Caveat: it is a shopping roundup with affiliate links and US stores; read it for the tests.

## LOW

**11.** In `#why-6s`, "about 60 A… under 40 A" (full packs) doesn't match the table at nominal voltage (68 A and 45 A). Change the sentence to "about 68 A on 4S but 45 A on 6S".

**12.** The header says "About 14 minutes". After the cuts the main path is about 25 minutes. Update the chapter-meta and ask the orchestrator to change `minutes` in the curriculum.

**13.** Phone layout:
- Shorten the `#real-numbers` row headers ("Cinewhoop 4S 850", "5-inch 6S Li-ion 4000"…) and move the weights and citations into the caption.
- In the `#chemistry` table, change "similar to LiPo (not verified)" to "≈ LiPo*" and put the footnote in the caption.

**14.** Answer question 10 explicitly in hook paragraph 2: "Of the basics you asked about, this chapter covers voltage and energy: four ideas (volts, amps, watts, watt-hours) explain almost everything about flight time. Aerodynamics was [the previous chapter](../chapters/how-a-quad-flies.html)."
