# Teaching review v2: reference page "Field cards" (`site/reference/field-cards.html`)

Reviewer: teaching reviewer (beginner persona + pedagogy, phone and print use), 27 Nov 2026. Verdict: **REVISE** (5 high, 7 medium, 4 low).

**Verdict.** The content is sound, the cards are short (1,480 words for nine cards, 6–10 ticks each), the legal paragraph is verbatim and no-JS and print both degrade sensibly.
But the page is organised as a flying kit while today the learner may not fly: the cards they can use now (4, 6, 7, 9) are scattered among five they cannot, the first screen on a 360 px phone is the whole legal paragraph (about one full screen) and no card, and saved ticks can make a pre-flight card look finished at the field.
Two emergency cards are tick-lists, one safety number (wind) is unsourced and skips the learner's own 3-inch class, and printed cards carry no date, so the fixes below are mostly reordering, relabelling and trimming, not new content.

Method: read the page as the learner (Step 1 now, whoop indoors, first build bench-tested; per decision 002), read `site.js` `components.checklist` and the print CSS, ran `node tools/smoke.js site/reference/field-cards.html --widths 360 --viewport-only` once (passes; only note: 10 checkbox inputs are 20x20 px, but each tick row is a full-width label with `min-block-size: var(--target)`, so the tap target is fine). Screenshot `qa/screenshots/v2/field-cards/field-cards-360-light.png`: lede, "On this page", two stacked buttons, then the legal box running off the bottom. No card is visible until about the third screen.

## High

**1. Order and label the cards by what the learner can use today.**
Today (decision 002) only the bench, charging, fire and travel cards apply; cards 1, 2, 3, 5, 8 need an outdoor flight that is not lawful. The how-to sentence "Cards 4, 6 and 7 are for the bench and home, 1, 2, 3, 5 and 8 for the field, 9 for the road" is the symptom: the numbers do not follow use. Reorder the nine `<section class="fc-card">` blocks and renumber the `<h2>` text (keep the ids so links survive):
1. First power-up of a new or rebuilt quad (id `first-power-up`)
2. Charging at home (`charging`)
3. LiPo fire or puffed pack (`lipo-fire`)
4. Before you leave home (`leave-home`)
5. At the field (`at-field`)
6. Pre-flight (`pre-flight`)
7. After each flight (`after-flight`)
8. Crash or fly-away (`crash`)
9. Travelling with batteries (`travel`)
Update the cross-references: pre-flight Failsafe item "(card 4)" becomes "(card 1)"; crash item "Smoking pack: card 7" becomes "Smoking pack: card 3".
Start each `fc-for` line with the group, so it also prints: cards 1–3 "Bench and home. You can use this today."; cards 4–8 "Flying day. Only once you hold a UIN (see the Legal box)."; card 9 "Road." Cards 2, 3, 7 have no `fc-for` line at all today (see item 11): add one to every card.
Rewrite the lede to: "Nine short checklists for the bench, the field and the road. While registration is suspended, the bench, home and travel cards are the ones you can use; the flying-day cards are ready for the day you hold a UIN. Tick them on your phone, or print them for your kit bag."

**2. Saved ticks can make a pre-flight card look done.**
`components.checklist` saves ticks in localStorage per card and the page tells the reader only "Ticks are saved in this browser only". On flight day two, card 6 (Pre-flight) opens with yesterday's ticks, strikethrough and "10 of 10 done". For a safety card that is the wrong default, and the per-card Reset sits at the bottom of each card, out of sight.
(a) In the how-to replace the ticks sentence with: "Ticks stay on this phone until you untick them, so before every flight press "Start a new flight: untick all". (Without JavaScript ticks are not saved at all.)"
(b) Rename the button `#fc-clear` from "Untick every card" to "Start a new flight: untick all" and move it directly under the how-to, above the deck, on its own line.
(c) Shared change requested (not made by me): a `data-persist="no"` option on `components.checklist` so cards 4 to 8 start clean on every visit, while cards 1 and 2 (a long bench job done over days) keep their ticks. Until it exists, (a) and (b) are the fix.

**3. The two emergency cards (3 fire, 8 crash) should be numbered steps, not tick-lists.**
Nobody ticks boxes while a pack is burning, and "0 of 6 done" with a progress bar looks absurd on a fire card. Replace both `<div class="checklist" data-component="checklist">` blocks with an ordered list in the existing steps style (`<ol class="steps"><li><p class="steps__title">…</p><p>…</p></li>`, as in `your-first-build.html` line 422), titled in bold with the action first. Then order card 3 by urgency, not by topic. Today it opens with the definition of a finished pack. New order: (1) Smoke or fire indoors, everyone out, call 112; (2) Hot on the charger; (3) In the field; (4) Spreading fire; (5) Afterwards; (6) "When a pack is finished" (the current first item, ending "Never charge or fly it again."). Card 8: split the first item. Step 1 "Disarm." Step 2 "People first. Anyone hurt? Help first. Cut: pressure, raise. Burn: cool running water about 20 minutes. Heat stroke: 112. Smoking pack: card 3." Then the other items in their present order. Keep these two on one print page each (already so).

**4. Printed cards must carry their date.**
Each card prints on its own A4 sheet, but only the page header carries "As of Nov 2026". A sheet in a kit bag in March will still say "registration is suspended today" and "Mumbai's runs to 13 Dec". In every `fc-foot` add a final sentence "As of 27 Nov 2026." (card 9 keeps its own 15 Nov 2026 date and adds "Re-check after 5 Jan 2027" in the foot as well as in the `fc-for` line, so it survives a trim). Change the header badge from "As of Nov 2026" to "As of 27 Nov 2026". In the first card, replace "Registration is suspended today (box above)." by "Registration is suspended as of 27 Nov 2026; see Indian drone law." (the "box above" is on the cover sheet and not on the card's own page).

**5. Wind limits are unsourced and skip the learner's own quad.**
Card 4 (Before you leave home), Weather item: "whoop 3 m/s, 150 g class 4–5, 5-inch 8 on open ground (half near ridges)". None of the page's 19 sources supports these figures, I could not find them in `first-flights-and-safety.html` (which says only "wind within your drone's limit"), and the learner's first build is a 3-inch of about 214 g, which falls between "150 g class" and "5-inch". A beginner cannot map their drone to "150 g class". Either the fact reviewer supplies a source and a 3-inch row, or replace the whole figure by the learner's own number. Suggested text, no new facts: "**Wind:** forecast gusts (not the average) below your quad's limit: ______ m/s. Write it in once you have tested it in the simulator and on the bench." Split the weather item into two ticks, "Wind" and "Sky" (see item 9).

## Medium

**6. Phone first screen: put the usable controls before the legal box, and demote Print.**
The legal paragraph (about 170 words, verbatim, mandatory) fills one 360 px screen, so the learner sees title, lede, "On this page", two big buttons, then a wall of text. Keep it verbatim and keep it before the deck, but move it down: new order in `<article>`: header, `.fc-howto` (shortened, with jump links), `.fc-tools`, legal callout, deck. On print nothing changes (the cover sheet is still the title and the box, the how-to is hidden). Make the page buttons less prominent on phone: "Print these cards" is `btn--primary`, and printing from a phone is rare. Make "Start a new flight: untick all" the primary and "Print these cards" a plain `btn`; wrap them so that at 360 px they sit side by side or stack at full width with equal weight.
The how-to as three short lines with links: "Bench and home, usable today: <a href="#first-power-up">1</a>, <a href="#charging">2</a>, <a href="#lipo-fire">3</a>. Flying day, needs a UIN: <a href="#leave-home">4</a> to <a href="#crash">8</a>. Road: <a href="#travel">9</a>."

**7. Card 6 (Pre-flight) is the longest tick-list and mixes "once" with "every flight".**
Ten ticks, 164 words. Channel, VTX power and control-link limits are set once when the quad is configured, not checked on every flight, and bury the items you really repeat (airframe, battery, order, arming check). Keep one card, split it with two plain `<p class="fc-for">`-style sub-labels inside it: "Set once, check again after any change:" (VTX power, Channel, Control link, Failsafe) and "Every flight:" (Airframe, Battery, Antennas, Order, Arming check, Land at). Reword the last item from the bare "**Land at** 3.5–3.6 V…" to "**Landing voltage:** land at 3.5–3.6 V per cell under load (Li-ion packs: 3.0 V)." so it reads as something to know, not a state to check. Reword "VTX power: 25 mW (counts antenna gain)" to "VTX power: 25 mW including antenna gain. DJI: CE mode."

**8. Define the words a beginner cannot look up at the field.**
Add a short gloss, once, in the card where it first appears (the glossary link stays where there is one):
- Smoke stopper (card 1, bench): "(a current limiter you plug in between the battery and the quad)". It has no glossary link; ask for one if a term exists.
- "BNSS s.163" (card 4): "a local police order (Section 163 of the BNSS, the criminal procedure code)".
- "DISCOM" (card 8): "the electricity distribution company (1912 or your DISCOM)" becomes "your electricity company (1912, or the number on the pole or your bill)". Check the last clause with the fact reviewer; if unsupported, drop it.
- "ESC start-up tones" (card 1): "the beeps the motor controllers (ESCs) make".
- "4S" and "6S" (card 1 smoke stopper): "(4S is four cells in series)".
- Channel codes (card 6): add "These are the letter-and-number channels you pick in your goggles." before the list, and say "Never R1…" as "Never pick R1…".
- "GPS Rescue needs setting up" (card 6): link to the glossary or reduce to "a GPS return mode, if you set one up, is a separate thing; do not count on it".
- Card 1, Failsafe test: "Restore the link with arm still on: no restart." is unclear ("no restart" of what?). It matches `your-first-build.html`. Write: "Turn the radio back on with the arm switch still on: the motors must stay off."

**9. Shorten and verb-lead the long ticks (glanceability in sun, one thumb).**
Several ticks are 40 to 60 words with five numbers. Rewrite to a bold two-to-four-word action, then one short line. Concrete rewrites:
- Card 4 Weather (split in two): "**Wind:** see item 5." "**Sky:** no rain or fog. Thunder within 30 s of lightning: go indoors and stay in 30 minutes after the last thunder."
- Card 4 "Body and air": split into "**Heat:** on heat-wave days no flying 12:00–15:00." and "**Air and kite string:** no flying at AQI above 300. Kite string (manja): January–February and 15 August."
- Card 5 People: replace "keep the area clear of people and animals, and roads" with "keep the take-off and landing area clear of people, animals and roads."
- Card 5: merge "Where you stand" into the Sky tick above (it is duplicated) and delete it here; merge "Over 250 g: keep it in sight, goggles or not." into Spotter: "**Spotter:** briefed to watch the drone, call out people and mark where it comes down. Over 250 g the drone must also stay in your own sight; goggles alone are not enough."
- Card 8 "Wire, pole…": keep the verb "Leave it." as the bold lead and put the numbers on the next line.

**10. Without JavaScript.**
It works at a basic level (native checkboxes inside labels, links, the legal box, print through the browser). What is lost: ticks are not saved, no "x of n" count, no Reset, the strike-through (the checked style needs the `<span>` the script wraps), and both buttons stay hidden. The how-to says "Ticks are saved in this browser only", which is false with JavaScript off and when storage is blocked. Fix: (a) the sentence in item 2(a); (b) add after the `.fc-tools` div `<noscript><p class="fc-foot">To print, use your browser's Print command (or Share, then Print on a phone). Ticks are not saved without JavaScript.</p></noscript>`; (c) wrap each label's text in `<span>` in the markup so the checked style also works without the script (the script already skips wrapping when a span exists: `b.nextElementSibling == null` is then false). Also add one sentence to the how-to, because these cards are for a flying spot with no signal and reference pages are cached by the offline save: "Before you drive out, use "Save the guide for offline use" at the foot of any page."

**11. Cards 2, 3 and 7 have no `fc-for` line, and card 7 (After each flight) has two odd ticks.**
Add: card 2 (Charging at home) "Every charge, same routine."; card 3 (fire) "Read this once now, before you need it."; card 7 (After each flight) "Before you pack up." Card 7 content: the item named "Pack temperature" lists dents, puffing and leads, so rename it "Pack check". The item "Pack voltage: note it. A 1S whoop pack should recover to about 3.5 V." concerns a 1S pack, but the learner's whoop (Aquila20 kit) uses its own 2S packs, and the card does not say why to note it. Reword to "**Pack voltage:** note it (the OSD shows it, or use a voltage checker). A pack that is much lower than last time is worn." only if the fact reviewer approves; otherwise delete the 1S clause. The Storage tick should add "(your charger has a storage mode)" if the batteries chapter says so; check before adding.

**12. Whoop indoors (the learner's next step) has no card.**
Decision 002 step 2 flies the Aquila20 indoors, but cards 4 and 5 are outdoor cards and card 6 never says it also covers an indoor whoop flight. Add to the card 6 `fc-for` line: "At the launch point, battery still unplugged. Use it before an indoor whoop flight too (indoor flying is legally unsettled; see the Legal box)." Do not add anything that says indoor flying is lawful.

## Low

**13. Card 9 (Travel): drop or flag the IATA item.** The `fc-for` line says "Flights in India". The last tick, "IATA cap: 20 spares in 2026; from 1 Jan 2027, 18 plus 2 power banks.", is for international flights and meaningless to someone carrying two spares. Move it to the foot as "Abroad (IATA): …" or delete it from the card and leave it to the scenic-flying chapter. Say "Hard case" with its reason in half a line ("so nothing presses on the drone") only if the chapter says it.

**14. Sources block on print.** `.sources-section` starts a new page, which is correct; add "Printed on: ____" and a one-line "check the date on each card" to the first line of the section if you want a hand-written date (optional). Not needed if item 4 is done.

**15. Print by card.** The how-to is hidden in print, so a reader does not learn they can choose pages. Add to the screen how-to: "To print only some cards, pick the page numbers in the print dialog: page 1 is the Legal box, each card is one page." Only true if the new order is kept, so check after item 1.

**16. Shared changes to request from the orchestrator (not edited by me).**
(a) This page is linked from nowhere: `grep` finds `field-cards` only in `field-cards.html` itself, and `course.js` lists `reference/questions.html`, `roadmap.html`, `glossary.html` and `about.html` but not this page. Add it to the Reference group in `site/assets/data/course.js`. (b) Link it from the chapters that hand the learner a checklist: `first-flights-and-safety` ("Read: field cards"), `power-and-batteries` (card 2 and 3), `your-first-build` (card 1) and `scenic-flying` (card 9). (c) A `data-persist="no"` option on `components.checklist` (item 2c).

## What the learner would take away (for the check)

"There are nine one-page lists. Today I can use the bench, charging, fire and travel ones. The flying ones need a UIN, which I cannot get yet. Press untick before each flight, and put my own wind limit on the card." If a beginner's summary is different from this, item 1 and item 6 have failed.

## Counts

High 5 (items 1 to 5), Medium 7 (items 6 to 12), Low 4 (items 13 to 16).
