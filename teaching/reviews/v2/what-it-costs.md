# Teaching review v2: What it costs in ₹ (chapter 11)

**Verdict: REVISE.** The chapter is honest and well sourced, and its arithmetic checks out (1.351 multiplier, ₹9,100 Pocket import, ₹3,712 return cost, the 59,001–74,106 and 1,15,901–1,33,306 sums), so the cost part of question 9 gets an early answer.
But it never gives the total for the learner's own three-step path, it offers a DJI drone as a ₹1.15–1.48 lakh route that chapter 10 says a private buyer cannot buy, and it contradicts the radio chapter on the Pocket's price and on whether radios are cheaper in India.
Jargon in the first table and parts lists is undefined, the quiz has one pure-recall question and there are no flashcards, and the header's "12 minutes" is really about 25–30.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix, MEDIUM = should fix, LOW = polish. Main path today is about 4,750 words including tables and link cards (about 3,900 of prose), which is within range. The cuts in item 7 pay for what items 2, 3 and 6 add.

## HIGH

**1. Route 5 (DJI goggle drone) contradicts chapter 10.** `choosing-your-path` says both Indian dealers sell only to "authorised entities", and its quiz says "an individual in India cannot lawfully buy an Avata 2 new". This chapter lists the Avata 2 at ₹1,47,500 new and ₹1,14,999 pre-owned with no warning, and draws it as a bar in Figure 1.
- `#short-answer` table, row 5: rename it "5. DJI goggle drone (not open to private buyers)" and change the total to "Listed at ₹1.15–1.48 lakh; dealers sell only to authorised entities".
- Figure 1: make bar 5 dashed or muted and change its label to "5. DJI Avata 2 · listed ₹1.15–1.48 lakh, not for private buyers". Update `<desc>` to match.
- `#dji-route`: cut to two sentences. "Indian dealers list the Avata 2 Fly More Combo at ₹1,47,500 new and ₹1,14,999 certified pre-owned, but they restrict sales to authorised entities, and a complete drone cannot be imported privately.[7][6] Why this route is closed to you, and what it would teach, is in [Choosing your path](choosing-your-path.html)." Move the Neo 2 and Avata 360 US prices into a one-line `Go deeper` or delete them; chapter 10 already has them.
- Quiz Q3, DJI option explanation: "Indian dealers sell these only to authorised entities, and it skips the stick skills you want."

**2. Give the cost of the learner's actual path, by stage, right after the `#short-answer` table.** Today the learner has to add route 2 and route 3 and then remove the duplicates themselves. The takeaway "a ready-made whoop adds about ₹17,000 to ₹23,000" only holds if they already own goggles. Add `h3 #your-path` "Your path, step by step" as an `ol.timeline` (all figures are sums of the chapter's own tables plus the cells in item 3):
- **Now:** radio, two 18650 cells and Liftoff: about ₹9,000 (₹12,100 if the Pocket is ₹10,559).
- **After the simulator checks (about 8 weeks):** whoop, five 1S packs, a 1S charger and analog goggles: about ₹28,000 to ₹35,000.
- **When you're ready to build:** Build A parts, a 6S charger, tools and a LiPo bag: about ₹39,000 to ₹51,000, plus about ₹6,300 of spares.
- **Total for your path (analog):** about ₹76,000 to ₹98,000, or about ₹83,000 to ₹1.04 lakh with first spares.

Then add one sentence for the dream: "If you want sharp digital footage for scenic flights (Build B), step 3 becomes about ₹1.07 to ₹1.22 lakh and the whole path about ₹1.45 to ₹1.69 lakh. The ₹11,499 analog goggles from step 2 won't work with DJI video, so you would resell them for about 30–50%." Use the same figures in `#takeaways` bullet 1 and in `#for-you`.

Then rewrite `#for-you` as three `ol.steps`:
1. "Now: about ₹9,000 for a Pocket, cells and Liftoff. Nothing else."
2. "After about 8 weeks of passing the simulator checks: about ₹28,000–35,000 for a whoop you can get batteries for in India, five packs and analog goggles."
3. "Build A: about ₹39,000–51,000 more, plus ₹6,000–7,000 of spares, in one order."

Close with the dream: "Your first scenic flight on an analog build costs about ₹76,000 to ₹98,000 in all. If sharp footage matters most, decide before step 2: going digital later means the analog goggles become a resale item." Keep the checklist and add one item: "I have budgeted the whole path, not just the next step."

**3. Pocket price and cells contradict chapter 7.** `radio-video-goggles` prices the Pocket at ₹10,559 (Robocraze, "only 2 left"), says "about ₹11,200 with cells", and says Indian radio prices "ran about 1.4 to 1.7 times" US list prices. This chapter's callout says "Radios are cheaper here than importing", using ₹7,504.
- `#the-radio`: replace "one shop listed the Pocket near ₹10,500, which we could not fully confirm" with: "Robocraze listed it at ₹10,559 (two left), so prices between Indian shops differ by about ₹3,000. The radio needs two 18650 cells, which are not included: about ₹640.[radio chapter's source 19]"
- India callout: retitle it "Import only if no Indian shop is close". New text: "Imported, the Pocket costs at least ₹9,100 before shipping. At ₹7,504 India clearly wins; at ₹10,559 importing is close, and an Indian seller and quick delivery usually decide it."
- Add "Two 18650 cells, ₹640" to the `#whoop-bill` table and to the Radio row in the Build A/B table ("Radio (Pocket) + cells"). Change route 1 to "₹4,700 to ₹9,100" and the "If unsure" amount to "about ₹9,000". Recompute all totals.

**4. Define the words the first tables use.** The learner meets ELRS, analog, digital, 1S, BNF, stack, KV, 2207, TVL, 6S and ND filter in tables with no explanation.
- Before the `#short-answer` table, add: "Two words decide most of the money. **Analog** video is the older, cheaper, grainier picture. **Digital** video (here DJI's) is sharp and HD, and much dearer, mostly because of the goggles. An **ELRS** radio is the standard modern controller, and it works with both." Link the glossary terms `analog-video`, `digital-video` and `elrs` here (the `elrs` link now sits in `#the-radio`).
- In the Build A table, give the Part column plain names: "Frame (the skeleton)", "Stack: flight controller + ESC (brain and motor drivers)", "Video transmitter (sends the picture)", "Receiver (hears your radio)". Under the table, add: "Don't worry about codes like 2207, 1800 KV or 6S yet. [Your first build](your-first-build.html) explains each one. For now, read the price column."
- `#build-b`: link `nd-filter` and add "(sunglasses for the camera, for smooth footage)".
- `#batteries`: link `cell-count` at "6S".

## MEDIUM

**5. "Skip to Step 3" conflicts with chapter 12.** `learning-to-fly` says experts put the first real packs on a small ducted whoop, and that ten simulator hours are "a floor… not a licence for a 650 g quad". Replace the last sentence of the `#step-two` warning with: "If no whoop is in stock, keep practising in the simulator and watch two or three shops. Going straight to a 5-inch works, but plan more simulator time, because your first crashes will be on ₹30,000 of parts." In `#whoop-then-build`, change "it is the first thing to cut" to "it is the step to cut if money is tight, and then the simulator does more of the work".

**6. Answer the time half of question 9 with numbers.** At present `#how-long` only points elsewhere. Add: "A first 5-inch build takes about 8 to 20 hours at the bench, after 3 to 6 hours of soldering practice, which comes to about 2 to 4 weeks on the calendar with parts in stock ([Your first build](your-first-build.html)). Starting from scratch, a first scenic flight is roughly 6 to 12 months away ([Learning to fly](learning-to-fly.html))." Both facts are taken from those chapters.

**7. Layering moves.** Nothing is deleted; these sections move into expanders.
- `#hidden-fees`: keep one sentence ("Card forex fees, courier processing (at least ₹1,100 at DHL) and storage charges sit on top, and returning an import can cost about half its price") and move the table and the ₹3,712 example into `Go deeper: Every fee, and the cost of a return`. Link `forex-fee`: it is defined in this chapter's glossary file but never used.
- `#decision`, import-floor table: keep four rows (O4 Air Unit Pro, Pocket, whoop motor set, LiPos). Move the full ten-row table into `Go deeper: Every item we compared`.
- `#price-rise`: keep the first sentence and "In rupees the same cheap list is about ₹16,100 today, against about ₹8,400 two years ago." Move the exchange-rate detail into a `Nerd box`.
- Merge `#warranty` and `#resale` into one `h3 #warranty-resale`, "Warranty and resale: don't count on either". Keep the resale percentages as a three-row list.
- The "Prices will move" as-of callout: move the China export-licence sentence into `Go deeper`.
- Header: change it to "About 28 minutes". Ask the orchestrator to change `minutes` in `curriculum-v1.json` from 12 to 28.

**8. Quiz and flashcards.**
- Replace Q2 (pure recall of the GST rate) with: "For sharper scenic footage you upgrade from Build A to Build B. Which swap adds the most cost?"
  - "DJI goggles in place of analog goggles (about ₹29,500–36,500 more)": right; the goggles, not the drone, cause the jump.
  - "The DJI air unit in place of the VTX and camera": wrong; it adds about ₹20,000, which is less than the goggles.
  - "Better motors": wrong; Build B keeps the same motors.
- Add Q6: "You follow simulator → whoop → Build A. Roughly what does the whole path cost?"
  - "₹59,000–74,000": wrong; that is Build A alone and leaves out the whoop stage.
  - "About ₹76,000–98,000": right; the whoop stage adds the whoop, its packs and charger, and the goggles, which you keep for the build.
  - "₹1.45 lakh or more": wrong; that is the digital version.
- Add flashcards (`#cards-costs`). Each answer is a reason, not a definition:
  - "The 1.35 rule": the minimum import cost in ₹ before shipping; if India is lower, stop.
  - "Why 30.98% and not 29%?": IGST is charged on goods plus duty.
  - "How many spares to hold": use per week × (wait in weeks + 1).
  - "Why build, if it isn't cheaper?": for the learning and repairs.
  - "Why ignore MRP?": compare selling prices.
  - "Why always buy LiPos in India?": they can't be shipped, and they age.

**9. Add the cheaper digital option chapter 10 already shows.** `choosing-your-path` lists an O4 Air Unit at ₹14,749 and Goggles N3 at ₹33,039 at one dealer (₹20,999 and ₹38,986 on backorder elsewhere). In `#build-b`, add `Go deeper: A cheaper digital setup`: "The non-Pro O4 Air Unit with DJI Goggles N3 came to about ₹48,000 to ₹60,000 for the video system, against about ₹66,000 to ₹69,000 for the O4 Pro with Integra goggles. Stock was thin; check that the dealer sells to individuals." Cite chapter 10's sources [6] and [8]. Without this, chapter 10's "DJI goggles about ₹33,000 to ₹43,000" and this chapter's "₹40,999–47,999" read as a contradiction.

**10. Link cards.**
- New card after the `#whoop-bill` sources paragraph. URL confirmed with tools/fetch, 27 Nov 2026 (HTTP 200).
  - **"The Best Tiny Whoops and Accessories"**, Oscar Liang, https://oscarliang.com/best-tiny-whoop/ (Updated Nov 2026). Badge: Article · 15 min.
  - Why: the current whoop picks, plus the batteries, chargers, props and frames each one needs.
  - Look for: "65mm vs 75mm" and the battery-connector section, which explains the plug trap above.
  - Caveat: US shops and affiliate links; check which batteries you can buy in India before choosing.
- Move the existing simulators card from `#more-reading` to the end of `#step-one`, and the bundles card to just after the kit myth in `#whoop-bill`, where they apply. `#more-reading` then keeps only the customs FAQ. Rename it "Check the official source", or move that card under `#customs-duty`.

## LOW

**11.** "As of" callout: "The rupee lost about 11.6% against the dollar" is wrong: ₹84.46 → ₹94.24 means the dollar costs 11.6% more, or the rupee lost about 10.4%. Write "a dollar now costs about 11.6% more in rupees".

**12.** `#step-two`: "a 16 to 60 gram indoor drone" contradicts chapter 2 ("Tiny whoops: 25 to 75 g"; 16–18 g is a 65 mm frame without its battery). Write "a palm-sized indoor drone of about 25 to 75 g with its battery".

**13.** Phone and small fixes:
- Route 2 prices Liftoff (₹899), but the simulator table calls Liftoff: Micro Drones (₹730) "best for whoops". Use ₹730 or add "(or Micro Drones, ₹730)".
- Import-floor table: shorten the "Better" column to one or two words ("India", "Tie", "Import, before shipping") and put the explanations in the caption.
- Build A table: move "(₹1,575 each)" and "(or Caddx Ant, ₹1,845)" into the caption.
- Figure 1 labels are `t-small` bold and about 45 characters long. Check that the 360 px screenshot has no clipping after item 1 changes label 5.

**14.** For the orchestrator, outside this chapter: `choosing-your-path` gives the digital total as "₹1.16 to ₹1.32 lakh" while this chapter and `should-you-build` say 1.33 (the sum is ₹1,33,306). `should-you-build` gives the tool kit as "₹5,900 to ₹9,700", but the sum is ₹9,650. Warranty wording differs too: here "two to fifteen days, for defects only" (the dossier's K26); `should-you-build` says "24 hours to 7 days" (that is the dead-on-arrival reporting window). Add here: "and you often must report a dead-on-arrival item within 48 hours".
