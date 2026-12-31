# Teaching review v2: Buying in India, importing, and what a friend can bring (chapter 10)

**Verdict: REVISE.** The core answer is excellent. The short-answer table comes first, the four gates and the flat-pack wardrobe analogy work, the duty arithmetic is shown, and every quiz option is explained. Length is already on target: about 3,650 words of prose plus 630 in tables with the expanders closed.
But the chapter leaves the radio-law "question" unexplained and says "buying in India avoids it", which contradicts chapter `indian-drone-law#radio`. The whoop stage of the learner's path uses a different whoop and price from chapter `what-it-costs`, and the build section never says that registration is suspended for the 550 g quad they are about to buy parts for.
There are no flashcards, "What this means for you" is not split into the learner's stages, and two tables are unreadable at 360 px.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix, MEDIUM = should fix, LOW = polish. Length is fine; the moves in item 5 offset the additions.

## HIGH

**1. Answer the radio "question" and stop saying an Indian shop avoids it.** Facts and sources: `indian-drone-law#radio` (reuse its sources; nothing new).
- `#short-answer`, row "Radio and goggles": set the verdict to "Yes". Replace the why with: "Not drones. Radio law (the WPC (term `wpc`) wing) lets you own them without a licence if they use licence-free bands: 2.4 GHz for the radio link and 5.8 GHz for video, within power limits. A 915 MHz-only radio or a 1.3 GHz video transmitter is not lawful for a hobbyist, wherever you buy it. See [Your radios have their own law](indian-drone-law.html#radio)."
- `#parts-vs-drone` table, row "Radio, goggles, digital air unit": use the same short form and add "Prefer gear with an Indian ETA (term `eta`)."
- `#what-to-carry`, Amber bullet: change "(customs fine, radio-licence question)" to "(fine at customs, but only 2.4 GHz radios and 5.8 GHz video are licence-free)".
- Widget note in `buying-and-importing.model.js` (`radioKind`): change it to "Radios, video transmitters and goggles are lawful to own without a licence only on licence-free bands: 2.4 GHz for the radio, 5.8 GHz for video. Avoid 915 MHz-only radios and 1.3 GHz video."
- `#takeaways` bullet 4: "Buy LiPos and radio gear in India, and choose a 2.4 GHz radio and 5.8 GHz video. Foreign stores mostly will not post LiPos here."

**2. Make the learner's path concrete: whoop, registration, then "What this means for you".**
- `#other-routes`, whoop line: use chapter 11's figures (`what-it-costs#step-two`, reusing its Zbotic and TujoRC sources). "Ready-made 65 mm analog whoops cost ₹12,968 to ₹15,999 on 15 Nov 2026, and both models we priced were out of stock. Out of stock is not a reason to import one: your friend cannot bring one either. Keep flying the simulator, ask another Indian shop, and see [the whoop bill](what-it-costs.html#whoop-bill)." Keep the ₹19,999 Mobula8 in the myth. It is an 85 mm whoop, so in the myth call it "an 85 mm BNF whoop".
- `#your-build`, last sentence: replace "so it is a 'micro' drone, not a 'nano' one" with: "…so under India's Drone Rules it is a micro (term `micro-drone`) drone (over 250 g, up to 2 kg), not a nano (term `nano-drone`). Registration is suspended for every drone without a type certificate, and that includes your build and your whoop. Read [Registration: the gate that is currently stuck](indian-drone-law.html#registration) before you buy parts."
- `#after-the-border`, after "temporarily suspended.[5]", add: "That suspension is not only about imports. It also stops lawful drones from being registered (see chapter 7)."
- Rewrite `#for-you` as an `ol.steps` with three items:
  1. *Simulator and radio (now):* "Buy a 2.4 GHz ELRS radio, such as the RadioMaster Pocket (₹7,504 to ₹10,559 at Indian shops), from a shop on the maker's dealer list, and pay by card. Nothing here needs importing."
  2. *Tiny whoop:* "Buy it ready-made in India. Buy its 1S batteries and spare props in India at the same time. If no shop has one in stock, wait; never import one."
  3. *Your build:* "Buy the frame, stack and motors in India, together with several sets of props and a few 6S packs. A friend's suitcase is only for small extras India lacks, and never a whole matched set."

  Then add one line for the dream: "When you go digital for scenic flying, the DJI O4 Air Unit Pro is cheaper here (₹24,750) than imported." Keep the existing "If unsure" line after the list.

**3. Add flashcards and two quiz questions that test judgement.** `#check-yourself` has no flashcards; the handbook asks for 5–12.
- Add `<div class="flashcards" id="cards-buying">`, with prompts written as questions:
  - "Can a 25 g ready-made whoop be imported?" / "No. Complete drones of any weight have been prohibited since 9 Feb 2022."
  - "Frame, motors and stack in one bag?" / "Risky: it can be treated as a drone in kit form. Buy these in India."
  - "What does the ₹75,000 allowance do?" / "It lowers tax and never makes a prohibited item legal. ₹25,000 for a tourist. One person's allowance cannot be pooled with another's."
  - "Duty on ₹1,10,000 of goods carried by a resident friend?" / "35% of the ₹35,000 excess: ₹12,250."
  - "Duty on a parcel?" / "About 31% from the first rupee. There is no allowance."
  - "Which radio bands can you own without a licence?" / "2.4 GHz for the radio, 5.8 GHz for video. Not 915 MHz-only or 1.3 GHz."
  - "Best check that a shop sells genuine parts?" / "The maker's own dealer list, matched by exact web address. A GST invoice proves only the sale."
  - "1915 or 1930?" / "1915 for a consumer complaint; 1930 at once for fraud."
- Add Q5. Stem: "A friend in Singapore offers to carry the frame, four motors and stack for your build in one bag. Best plan?" Options and their explanations:
  - (correct) "Buy those three in India; ask the friend for one small extra India lacks." Why: "Together they can be treated as a drone in kit form, and Indian prices were as low or lower."
  - "Fine, parts are Free." Why: "Each part alone is. Together they can be classed as a kit."
  - "Fine under ₹75,000." Why: "The allowance is about tax, not legality."
  - "Fine on separate invoices." Why: "Customs looks at the goods in the bag, not at the paperwork."
- Add Q6. Stem: "An Indian shop lists a 915 MHz-only long-range radio and a 2.4 GHz ELRS radio. Which do you buy for the simulator and your whoop?" Options:
  - (correct) "The 2.4 GHz ELRS radio." Why: "It uses a licence-free band and works with the simulator and ELRS whoops."
  - "The 915 MHz one, for range." Why: "A hobbyist cannot lawfully own a 915 MHz-only radio."
  - "Either; the shop sells both." Why: "A listing says nothing about the law. The band decides."
  - "Either, with a GST invoice." Why: "An invoice proves a sale, not that the gear is lawful to own."

## MEDIUM

**4. Fix the tables for phones and remove the repetition between them.**
- `#short-answer`: make it two columns, "What" and "Verdict and why", with the verdict in bold at the start of the cell ("**No.** Prohibited since…").
- `#parts-vs-drone`: its table repeats four of the five short-answer rows. Move it into `<details class="deeper">` "Go deeper: item-by-item verdicts" and keep the toy grey-zone row. Keep one line of prose in the main path that defines the sales terms: "Shops sell ready-made quads as RTF, BNF or PNP (term `rtf-bnf-pnp`): all three are complete aircraft."
- `#parcels`: at 360 px the India Post column is cut off, and most of its cells say "not stated". Replace the table with an `ol.steps` for an express courier: (1) the courier files the customs entry; (2) your ID name must match the waybill; (3) you pay the duty through the courier before delivery, usually cleared in under 24 hours; (4) an unclaimed parcel is detained after 30 days. Then add one sentence: "India Post works similarly, but its 2025 rules have an unclear start date."
- `#allowance` table: fold the allowance into the Case column ("NRI friend (₹75,000)") so the table has three columns.

**5. Move material into expanders to make room for items 1–3** (about 450 words out):
- `#shop-abroad`: in the main path keep: "Buying abroad is not automatically easier: since December 2025 US stock of DJI FPV gear has been patchy, and DJI's warranty only works in the region where you bought it.[26][28]" Move the rest, tax refunds included, into "Go deeper: if your friend shops abroad".
- `#airport`: keep paragraph 1 and the Safety callout. Move paragraph 2 (the Hyderabad seizures) and the Community callout into "Go deeper: what enforcement looks like".
- `#import-or-india`: keep the first sentence and "importing rarely wins". Move the landed figures into a Go deeper, or link [Taxes, duty and landed cost](what-it-costs.html#taxes-and-duty), which already has the same comparison table.
- `#after-the-border`: remove the DGCA notice link card. It is a 2-page legal notice with a dynamic URL, not beginner material, and source [4] already covers it. The new cards in item 9 take its place.

**6. Put the parcel duty rate in the main path, and correct the widget.** The learner sees 35% for baggage but no rate for parcels, which is the real choice they face.
- `#parcels`: add: "There is no allowance for parcels. Duty is about 31% of the value including shipping, from the first rupee: 10% basic duty, a 1% surcharge and 18% IGST, as of 1 Apr 2026 ([details](what-it-costs.html#customs-duty))." Cut the matching sentences from the `#allowance` nerd box.
- Widget: in parcel mode the primary output is still labelled "Duty at 35% of the excess", which is wrong. Rename it "Duty you would pay". In parcel mode show `fmt.inr(round(total × 0.3098))` with the note "About 31% of the value; shipping adds to it." In baggage mode keep the current note. Add `PARCEL_RATE` to the model and a test (₹11,503 → ₹3,564).

**7. Define terms at first use.**
- `#try-border-check`: at "stack", write "the stack (the flight controller (term `flight-controller`) and ESC (term `esc`) boards sold as a pair)" and link `stack`.
- `#short-answer`: link `lipo`. In `#parts-vs-drone`, link `vtx` and `receiver`. Link `air-unit` at "O4 air unit" in `#allowance`, and `type-certificate` in `#after-the-border`.
- `#airport` checklist, last item: write "…in the customs Atithi app or on the ICEGATE website (both are official ways to declare goods online before landing)".
- Figure 1, gate 4: change "Covered in Part C of this guide" to "Covered in the law chapters".
- `#your-build` table: change "1200 TVL camera" to "analog camera".

**8. Make the friend advice agree with itself.**
- `#what-to-carry`, Green bullet: write "any one or two of frame, motors and stack (all three together is amber)…".
- Checklist item "Batteries travel in the cabin…": change it to "No LiPos: buy them in India. (If they carry one anyway, it goes in the cabin under the airline's rules.)"

**9. Add two link cards; both URLs were confirmed on 27 Nov 2026 with tools/fetch.**
- `#airport`, after paragraph 1. Card: "Customs Baggage (Declaration and Processing) Regulations, 2026, with the CBD-I arrival form", CBIC, 1 Feb 2026, https://www.indiabudget.gov.in/doc/cen/cus1526.pdf. Kicker: "Show your friend this · Official PDF". Why: "The actual arrival form your friend fills in." Look for: "Item (x), 'Drones Yes/No', and the line sending any 'Yes' to the Red Channel." Caveat: "Legal drafting; nothing on FPV parts or duty rates." The same document is already source [22], so cite it.
- `#lock-payment`, after the first paragraph. Card: "Advisory on 'Digital Arrest' scams (TAU/ADV/003)", I4C, Ministry of Home Affairs, 6 Mar 2025, https://i4c.mha.gov.in/theme/resources/advisories/ADVISORYTAU-ADV-003DigitalArrest06.03.2025.pdf. Why: "The fake courier or customs 'parcel' call, step by step, which is exactly the scam an importer meets." Caveat: "One scam pattern; 2025." Add it as a new source.

## LOW

**10. Figure 1 (`#fig-gates`):** the `t-small` lines render at about 10 px on a 360 px phone. Remove `t-small` from the four sublines, or replace the figure with an `ol.steps` of four items.

**11. Header:** "About 14 minutes" understates the length. About 4,300 words including tables is about 22 minutes. Make the label "About 22 minutes" and tell the course owner that the curriculum figure (14) is too low.

**12. Consistency (for the guardian; no change here):**
- Ch 9 `should-you-build` repeats this chapter's allowance, 35% rate and all three worked duty cases. Make this chapter canonical and have ch 9 link here.
- Pocket: radio chapter about ₹10,600, here ₹7,504 (item 2's range fixes it). EV800: ₹11,049 there, ₹11,499 here (different shops; name the shop).
- Digital all-in is ₹1.16–1.32 lakh in `choosing-your-path` and `your-first-build` but ₹1.16–1.33 lakh in `what-it-costs` and `should-you-build` (not quoted here).
