# Teaching review v2: Chapter 2, "Sizes, weights and flight times"

Reviewer: teaching reviewer (beginner persona and pedagogy), 27 Nov 2026. Page: `site/chapters/sizes-weights-flight-times.html`. Smoke test at 360 px passed, with no overflow.

**Verdict: REVISE (5 major, 6 minor issues).**
1. Well sourced and well built, and the length is in range (about 4,000 words of prose with the expanders closed). But it is crowded with numbers and product names: only one expander, the joule never defined, and the three learner questions never answered in one place.
2. The 5-inch flight time disagrees with itself: 5–6 min in the tables, about 3 in Figure 2, 3–4 in the power chapter. Fix this first.
3. "What this means for you" is generic. Tie it to the sim → whoop → sub-250 build path and the hillside-in-goggles dream. Add flashcards and two "apply" quiz questions.

Edits are in priority order. Heading ids are the page's own.

---

## MAJOR

**1. Answer the three questions up front (new block after the hook, before `#ladder`).**
Insert a `callout--note` titled "Short answers" right after the paragraph "For the full family tree…". Proposed wording, using only numbers already in the chapter:
> **What are the tiny and the bigger drones?** Tiny: whoops of 25–75 g and "sub-250" quads up to 250 g. Bigger: 5-inch quads of 600–800 g, long-range quads of about 0.9–1.9 kg, and cinelifters of 6 kg and up.
> **How long do they fly?** Minutes, not hours. A whoop flies 3–7 min, a 5-inch flown hard 3–6 min, and a 7-inch on Li-ion 14–20 min. Plan on about two-thirds of the number on the box.
> **How far?** In India, as far as you can see the drone. For a 250 g drone that is a few tens of metres, whatever the box says about 10+ km of radio range.
> **How much do they weigh?** It depends on what you count. India counts everything that flies, battery and camera included.

Then cut the second half of the `#ladder` intro ("That is more than 200,000 times heavier…"). The new block does that job.

**2. Settle the 5-inch flight time, inside the chapter and across chapters.**
- Table 2, row "5-inch": change "5 to 6 min" to "3 to 6 min (about 3 to 4 flown hard)". Cite [26] and [2].
- Table 1, "FPV five-inch" row: change it to "3 to 6 min in real flights; makers often claim 14 or more".
- `#five-inch`: change "just 5 to 6 minutes per battery" to "about 5 to 6 minutes cruising, and as little as 3 flown hard".
- `#flight-time`, paragraph 2: the "64 to 87 per cent" sentence sits right above a figure in which the 5-inch gets about a fifth of its claim. Rewrite it as: "The three drones flown gently reached roughly 64 to 87 per cent of the claim. The 5-inch flown hard reached about a fifth of it."
- **Request to the power-and-batteries owner:** that chapter gives the Vapor D5 claim as 14 min, but here it is 14–19. Use "14 to 19 claimed, about 3 to 4 measured" in both chapters. Also delete its line "no trustworthy measured flight time for a 1S tiny whoop". Dossier `fpv-size-classes` K5 has 3–4 min, measured in a review.

**3. Define the joule in the main path (`#energy`).** "J" appears in Table 3 and in the myth box, but only the closed Nerd box explains it. After "…four times as hard." add:
> Energy is measured in joules (J). One joule is about what it takes to lift a 100 g bar of soap 1 m. A hit of 34 J is like dropping a 1 kg bag of atta from about 3.5 m.

That is our arithmetic: m × g × h = 1 × 9.8 × 3.5 ≈ 34 J. Link `joule` and `kinetic-energy`, which are already in the glossary. A cricket-ball comparison would land better in India, but it needs a cited ball mass and bowling speed, so only add it with a source. In Table 3, change "speed assumed" to "illustrative speed". Cite [24] on the 150 km/h row ("measured top speed").

**4. Rewrite `#for-you` for this learner's path and dream.** Replace the two paragraphs with these three. This matches chapter 1's "simulator, then a whoop, then your own sub-250 g build" and the law chapter's "plan your first drone as a nano":
> **Now: simulator, then a 65 or 75 mm whoop.** It weighs 26–51 g, is nano under Indian law, flies 3–4 minutes indoors and survives crashes. Buy several batteries: 3–4 minutes goes fast.
> **Your build: a 3 to 4 inch sub-250 quad.** This is the drone for your scenic dream. It packs into a bag and is quiet enough for a park. A light digital camera lets it record steady HD on board. It flies 4–7 minutes per LiPo, or longer gently or on Li-ion. Stay nano with the small pack and **weigh the whole thing, camera included, on a kitchen scale.** A bigger pack puts you over 250 g (the Seeker3 goes from 245 g to 273 g).
> **On the hillside:** the smallest "range" wins. You may fly only as far as you can see the drone, and hill gusts above about 32 km/h push a 4-inch around. Plan short flights with spare packs, not one long one. A 5-inch or 7-inch can come later, if you want speed or need to handle wind. Each one is micro, louder and harder-hitting.

Keep the "Next" link.

**5. Remove repetition and fix layering (main path about −450 words, nothing lost):**
- `#rest-of-ladder`: the list repeats Table 1. Delete the `<ul>` and keep the intro and the myth. Add Avata 360 (about 455 g, micro) as a row in Table 1.
- `#hours`: turn it into `details.deeper`, "Go deeper: what buys hours instead of minutes?". It uses Wh/kg, which is never defined; link `watt-hour`.
- `#which-weight`: move the Explorer LR4 worked example into a Go deeper box, "More measured examples".
- Legal callout: cut the UK Flyer ID sentence. Link `type-certificate`, `rpc` and `third-party-insurance`.
- "Heat, altitude and rupees": keep the heat and altitude sentences. Move the ₹ prices, with their caveats, into a Go deeper box, "What a crash costs at each size (as of 15 Nov 2026)", as a 3-item list. Put the "Lookup Table" link card in the same box.
- `#cinelifters`: shorten the second sentence to "The Taurus X8 weighs about 6.1 kg before its camera and, its maker says, cruises about 13 minutes carrying one."
- Header "About 14 minutes" → "About 25 minutes". **Request to the curriculum owner:** change `minutes` to 25 in `curriculum-v1.json`.

---

## MINOR

**6. Define jargon at first use** (all of these glossary keys already exist):
- Table 2: link `lipo` and `li-ion` at their first use.
- `#micros`: link `mah` and `ducted`. Gloss "open-propeller" and "ducted" as "(propellers bare / inside rings)". Change "HD video units" to "digital HD camera-and-transmitter units ('air units')".
- `#whoops`: link `digital-video`.
- `#five-inch`: link `freestyle` with the gloss "(flips and rolls)".
- `#how-far`, step 3: link "green-zone" to `airspace-zones`.
- Figure 1: rename "Military MALE" to "Military (long flights)" and "Sub-250 cam." to "Mini camera". The "Pro camera" bar spans about 0.7–4.3 kg, which doesn't match Table 1's single 1,063 g drone. Add to the caption: "Bars show the range of a class."

**7. Quiz: add application, rebalance (`#check-yourself`).** Q1 is a good apply question. Q2 and Q3 are mostly recall.
- Q3: add a fourth option, "Nothing useful", explained as "It compares radios; it is not permission or a promise."
- Add Q5 (choose): "A hillside near Munnar, gusts around 35 km/h: which size?"
  - 65 mm whoop: a breeze pushes it around.
  - Sub-250 4-inch: drifts above about 32 km/h. Wait for calm.
  - **7-inch (correct): handles wind, but it is micro, so check the law chapter.**
  - 5-inch flat out: the most crash energy, and not built for steady filming.
- Add Q6 (predict): "A 7-inch claims 25 min and you will fly gently. What do you plan on?"
  - **About 16 min (correct): two-thirds of 25. The MOZ7 V2 measured 16–20.**
  - 25 min: the box is a best case.
  - 5 min: that is a hard-flown 5-inch.
  - 40 min: only fuel or wings buy that.

**8. Add flashcards (the chapter has none; the handbook asks for 5–12).** After the quiz, `id="cards-sizes"`, 8 cards: 65 mm (wheelbase); 5-inch (prop diameter); 6S (cells); dry weight vs all-up weight; sub-250 (a target, not a guarantee); box flight time (plan on two-thirds); three ranges (the smallest wins); joule (double the speed, four times the energy).

**9. Link or build: one new link, one moved.**
- *Add* a link card at the end of `#micros` (URL confirmed with tools/fetch on 27 Nov 2026): Oscar Liang, "I Don't Fly 5inch Anymore: Why I'm Downsizing My FPV Drones, What I Recommend", 20 Oct 2026, https://oscarliang.com/downsizing-fpv-drones/.
  - Why: a veteran 5-inch pilot explains why 3-inch, 4-inch and whoop sizes now suit most flying. It uses the same Seeker3, Explorer LR4 and Air65/75 as this chapter.
  - Look for: the 3″ and 4″ sections.
  - Caveat: one pilot's taste; not Indian law; affiliate links.
- *Move* the "How to Get Started with FPV Drones" card from `#india-spaces` to just after Table 2.
- No video was confirmed.

**10. Phone reading.** Shorten long cells so the tables stay narrow:
- Table 1, military India-class cell → "None (military)".
- Table 2, "3 to 4 inch" cells → "239–245 g (small 4S pack)", "4–7 min LiPo; ~30 min Li-ion" and "Nano or micro (depends on pack)".
- Table 2, "10-inch" flight-time cell → "Makers: 26–40 min (untested)".

**11. Cross-chapter consistency (requests to other owners).**
- world-of-drones says "a tiny whoop weighs around 20 g". Change it to "about 20 g without its battery, 25 g with it".
- power-and-batteries: see item 2.
- indian-drone-law and choosing-your-path agree with this chapter.

---

Counts: 0 critical, 5 major (items 1–5), 6 minor (items 6–11).
