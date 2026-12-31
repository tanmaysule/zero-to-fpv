# Teaching review v2: Should you build? (chapter 14)

**Verdict: REVISE.** Strong core: honest "build to learn, not to save", a three-rung skills ladder with checks, real ₹ tables, a legally careful friend section, every quiz option explained.
But the main path is about 5,200 prose words with expanders closed (target 3,500–4,500), much of it repeating chapters 10, 11 and 15.
The questions are answered only deep in the page, the whoop-as-first-build option is missing, and `#for-you` has no rupees, timeline or dream.

Reviewer: teaching reviewer, 27 Nov 2026. HIGH = must fix, MEDIUM = should fix, LOW = polish.

## HIGH

**1. Answer the three questions in the first screen.** After the hook's second paragraph, add `<div class="callout callout--note">` titled "Short answers":
- "**Should I build?** Yes, it is your path. But build to learn, not to save: the parts cost about the same as a ready-made drone. Build after the simulator and a ready-made whoop."
- "**How long?** Three 1–2 hour soldering practice sessions, then about 8 to 20 hours of work for a first 5-inch. On the calendar: 2 to 4 weeks if every part is in stock in India, 3 to 11 weeks if key parts come by post."
- "**What does it cost?** Tools ₹5,900 to ₹9,650. An analog 5-inch is ₹29,800 to ₹34,500 in parts, or ₹59,000 to ₹74,000 with radio, goggles and charger. Digital: ₹1.16 to ₹1.33 lakh."
- "**Can a friend bring parts?** Loose parts, yes: duty-free up to ₹75,000 for a resident or NRI. A complete drone, never."

**2. Cut about 1,500 words of repetition and side detail. Move, don't lose.** In order of size:
- `#matching-trio` (347 words) is parts choice, already done for the learner by the lists. Move the whole h3 (bullets, KV myth, screw warning, nerd box, motors card) into `#parts` as "Go deeper: Why these motors, propellers and battery agree", leaving: "The motors, propellers and 6S battery below were chosen to agree; the box explains how."
- `#soldering`: delete the three-session `ol.steps` and the gate paragraph, because chapter 15 `#practice` has the same plan. Replace them with: "Practise on scrap first: three 1–2 hour sessions while your parts are in the post, ending with ten clean joints in a row. The plan is in [chapter 15](your-first-build.html#practice). A practice XT60 pair costs ₹29." Move the "Any soldering iron will do" myth into `#toolkit`, just below the table.
- The Bardwell soldering-video card and the Oscar Liang build-tutorial card are both in chapter 15. Replace them with one line at the end of `#configuring`: "A 50-minute soldering video and a complete 5-inch build tutorial are linked in [chapter 15](your-first-build.html), where you will use them."
- `#wiring`: keep paragraph 1 and the UART paragraph. Move the "Power." and "Voltage rails." paragraphs into `Go deeper: The capacitor and voltage rails in numbers`. Keep one warning on the main path by adding a sentence to the "Two expensive mistakes" callout: "And the two lighter O4 units take only 3.7 to 13.2 V, so never wire them to a 4S or 6S pack."
- `#bench-hours` paragraph 1 → "Experts take under an hour for a plug-in whoop and 2 to 3 hours for a 5-inch. A UK shop claims two to three hours for a first-timer; Oscar Liang warns a first build 'may take hours, or even days'. Plan on the second." The 70%-of-repairs tally → Go deeper (chapter 15 `#mistakes` covers it).
- `#toolkit`: "Mains voltage" callout keeps its first three sentences; the (230 ÷ 115)² arithmetic goes into a nerd box. Money callout → `Go deeper: Prices and stock-outs`. Solder-smoke callout: shorten the HSE sentence to "Rosin flux smoke can cause asthma; bench fume boxes help little without a HEPA filter."
- `#parts`: move the 3.5-inch cinewhoop paragraph into `Go deeper: A 3.5-inch cinewhoop instead?`.
- `#buy-india`: merge `#who` and `#how-pay` into one h3 `#who-and-how` (~90 words): maker's dealer list and exact address (FPVStore example); card, not UPI; no OTP or "customs fee" links; 1930 for fraud; "More in [chapter 10](buying-and-importing.html#buy-in-india)." Keep `#policies` and its myth. China export-control myth → Go deeper.
- `#import-or-india`: move the table and the GST callout into the nerd box, retitled "Where 30.98% comes from, and four real comparisons".
- `#friend-abroad` (chapter 10 `#friend` has the same rules and identical duty table): merge the myth into the Legal callout ("A 25 g camera whoop is a drone too; the allowance only changes tax."). Cut `#gate-two` to two sentences plus "Worked examples: [chapter 10](buying-and-importing.html#allowance)" and delete its table. Keep `#what-to-carry`. Reduce the US callout to one sentence linking `buying-and-importing.html#shop-abroad`.

Expected result: about 3,900 words, including the additions in items 1, 3 and 4.

**3. Rewrite `#for-you` for this learner's path and dream.** Use an `ol.steps`:
1. *Now (simulator and whoop stage):* "Your radio (Pocket), analog goggles and simulator from the whoop stage all carry over to Build A. Buy the recommended tool kit (about ₹9,650) and do the three practice sessions while the whoop teaches you to fly."
2. *Before you order:* "A 5-inch is about 550 g, so it is a micro drone. Read [registration](indian-drone-law.html#registration) and [goggles](indian-drone-law.html#goggles) in chapter 7: flying a micro on goggles without a spotter falls outside the 'model' exemption."
3. *Build A:* "Order the frame, stack, motors, two 6S packs and spare props in one order from one Indian seller. With the whoop gear already in hand, the step up costs about ₹39,000 to ₹51,000 (drone parts, 6S charger, tools, extras). Allow 2 to 4 weeks."
4. *The dream:* "When the 5-inch flies well, change only the video parts to fly scenic in digital: O4 Air Unit Pro ₹24,750, ND filters and a card ₹3,299, DJI goggles ₹40,999 to ₹47,999. That is about ₹69,000 to ₹76,000. The frame, stack and motors stay."

Keep the friend sentence and the chapter 15 pointer. Sums from this chapter's tables: 29,800–34,500 + 3,399–5,499 + 5,900–9,650 + 0–1,500.

**4. Add the missing whoop-build option.** Chapter 15 says "Do not make a 5-inch your first-ever soldering job", and the dossier `first-build-skills-tools-and-time` (§3.4, R2) calls a tiny whoop "a great first project"; this chapter times whoop builds but never offers one. In `#build-or-buy`, after the "If unsure" callout, add: "Your first build need not be a 5-inch. An AIO whoop (flight controller and ESC on one board) has only the motor wires to solder, or none with plug-in motors, and takes 2 to 7 hours. It's a gentle first project before the 5-inch." Link `aio` and `tiny-whoop`. Add this link card (confirmed live on 27 Nov 2026):
- Kicker: "Go read this · Article · 20 min". Title: [How to Build a Tiny Whoop From Scratch for Only $130](https://oscarliang.com/how-to-build-tiny-whoop/). Meta: Oscar Liang · 31 Oct 2024. Why: "The simplest real build, with photos of every joint." Look for: "Soldering the motors, and his note that a bind-and-fly whoop is often cheaper." Caveat: "2024 parts picks, US prices and affiliate links. The technique is current." Add it as a new source.

## MEDIUM

**5. Define or link the jargon at first use.** Glossary keys already exist for most of these:
- `tiny-whoop` (hook and `#build-or-buy`).
- `cell-count` at "6S" (`#wiring`), and `lipo`.
- `vtx` and `analog-video`/`digital-video` (`#parts`; also expand "VTXs" and "FCs" in the `#policies` table).
- `elrs` (receiver row), `rtf-bnf-pnp` ("bind-and-fly", `#gate-one`), `nd-filter`, `toothpick`, `cinewhoop`, `stator`, `prop-pitch`, `awg` (first "AWG" in `#soldering`), `uin`.
- Your own defined-but-unlinked terms: `continuity-test`, `desoldering-wick`, `heat-shrink`, `authorised-dealer`, `lead-time`, `chargeback`.
- In plain words: "4-in-1 ESC" (one board driving all four motors), "TVL" (just say "analog camera"), "XT60" at its first use in `#soldering` ("the battery plug").

**6. Quiz and flashcards: test applying, not recalling.**
- Replace Q5 (recall) with: "You break about 2 sets of props a week, and an out-of-stock set takes 3 weeks to import. How many sets should you keep?" Correct: "8: 2 × (3 + 1)." Distractors: "2: one week's use" (ignores the wait); "6: 2 × 3" (forgets the extra safety week); "3: one per week of waiting" (ignores how fast you use them).
- Add Q6: "Receiver wired and bound, but Betaflight shows no stick movement and nothing is hot. Most likely?" Correct: "TX joined to TX; swap the signal wires." Distractors: "Receiver is dead" (check the classic crossover first); "A motor spins backwards" (software fix, doesn't block sticks); "Capacitor backwards" (fails violently, not silently).
- Add flashcards (none exist), `id="cards-build"`: "Continuous beep across the battery pads?" / "A short. Don't connect a battery." "Build to save money?" / "No, to learn and repair; parts cost about the same as ready-made." "O4 Air Unit (non-Pro) on 6S?" / "No: 3.7–13.2 V only." "Where to buy LiPos?" / "An Indian shop; makers won't post them to India." "Friend, ₹9,000 whoop, under ₹75,000?" / "No: a complete drone is prohibited." "Iron for XT60 pads?" / "Temperature-controlled, 60 W or more."

**7. Phone tables.**
- `#bench-hours`: the five columns scroll sideways at 360 px. Cut to three: Build | Your first time (work + setup) | Experienced. Rows: plug-in whoop 2–5 h / 0.5 h; soldered whoop 3–7 h / 0.5–1 h; 5-inch digital 8–20 h / 2–3 h; 5-inch analog 9–21 h / 2–3 h. Give the joint counts in a sentence.
- `#toolkit` table: drop the "Need" column. Group the rows under two `<tbody>` header rows, "Essential" and "Recommended or nice to have", so it fits in three columns.

**8. `#build-planner` has 10 controls;** on a phone the results sit below a long stack of menus. Request: drop the radio-price and charger menus (show the range), and add a default-on toggle "I already have the whoop-stage radio, analog goggles and simulator", which teaches the step-up cost in item 3.

**9. Consistency with chapters 10, 11 and 15.**
- Recommended tool kit: "₹9,700" in `#what-you-get`, `#takeaways` and the planner label; "₹9,650" in `#toolkit` and chapter 15. Use ₹9,650 everywhere.
- Spare-part waits: the Figure 2 caption says "1 to 4.5 weeks by express, or 2 to 8 weeks by post". Chapter 11 and the `india-spares-repairs-used-market` dossier say 1½–3½ and 2–8½ weeks, before customs. Make the caption: "about 1 week from an Indian shop, 1½ to 3½ weeks by express or 2 to 8½ weeks by post, plus any customs hold." In `#calendar-clock`, "1 to 7 days" becomes "1 to 3 days to big cities, 3 to 7 elsewhere" (as in chapter 15).
- Takeaway 5, "LiPos cannot be imported by post", overstates the source. Change it to "makers such as BetaFPV and RadioMaster won't post LiPos to India".
- For the coordinator: chapter 9 gives digital all-in as "₹1.16 to ₹1.32 lakh". Chapters 11 and 14 say ₹1.33 lakh.

**10. Reading time.** The header says "About 14 minutes"; even after item 2 it is about 25. Change it and ask the curriculum owner to update `minutes`.

## LOW

**11.** Quiz Q2's correct-answer explanation says this iron "costs about a third of a branded portable one". No portable iron price appears in the chapter. Either add it in `#toolkit` from the source ([32], HGLRC RC2) or drop the clause.

**12.** `#build-or-buy` survey paragraph → "In a 2020 survey of 515 pilots, 93% had built a drone and 28.5% started with no electronics background. Only people who stayed answered, so it shows beginners *can* learn this."

**13.** `#weight-class`: add "A home-built drone still needs a UIN; see [chapter 7](indian-drone-law.html#registration)."

**14.** `#configuring` links chapter 6 twice in one sentence; keep one.
