# Chapter 18 "Community, help and where this can lead": v2 change log

- **Date:** 27 Nov 2026 · **Reviser:** chapter 18 reviser
- **Files changed:** `site/chapters/community-and-growth.html`; `site/chapters/community-and-growth/community-and-growth.{model,model.test,}.js`; `site/assets/data/glossary/community-and-growth.js`
- **Binding inputs followed:** `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`. Where a review conflicted with them, they won (listed under "Rejected or changed").

## Words and minutes

| Measure (sources, SVG and scripts excluded) | Before | After |
|---|---|---|
| Main path, expanders closed, with tables, quiz and cards | 4,323 | 5,558 |
| Main path without quiz and flashcards | 3,971 | 4,733 |
| Main-path prose (no tables, quiz or cards) | 3,412 | 4,074 |
| Everything, expanders open | 4,323 | 6,326 |

Header: **About 25 minutes** (was 18). 4,733 words at 200 words a minute is about 24 minutes; the quiz and cards add a few more.
`course.js` still says 10 (shared file; request below).

## What changed

**Facts (fact review: 4 high, 9 medium, 12 low).**
- **D002 §6 paragraph** added verbatim as a `callout--legal` (`#flying-today`) at the top of `#meetups`. The one-line version opens `#paid-work` and `#for-you`. A UIN line is the first item on the pit card. Quiz 6 is framed "your quad holds a UIN". (F1)
- **Growth table and the paragraph under it.** Whoops and the sub-250 g class are no longer "open": every hobby drone is blocked while registration is suspended, and nano keeps the most doors open once it reopens. (F2)
- **Paid-work table.** The nano row now reads "not today". The bicycle analogy now notes the number plate (UIN). Takeaway 5 is rewritten. (F3)
- **Quiz 3** no longer suggests offering a sub-250 g shoot. (F4)
- **Past races removed.** The as-of callout (27 Nov) now names the next race: IIT Bombay Techfest, 16 Dec 2026. I confirmed it with `tools/render.js` on 27 Nov: 141 members, 24 events. The UTL race is now a past-tense example, and "MultiGP Open Class" is gone. City finder and `#for-you` updated. (F5, F15; teaching 1)
- **ExpressLRS 3.x row:** "still current for 3.x" (CF-40). Quiz 4 now uses "flash OpenTX". (F6)
- **Cinewhoop row → "Cinematic sub-250 g digital (your Build A)".** Cost ₹86,000–1,03,000 (CF-50/52). A shop-bought Pavo20 Pro (₹48,250–49,063) is flagged as possibly never registrable (CF-05). The If-unsure callout and `#for-you` now point to Build A. (F7)
- **Whoop row:** dated to 15 Nov, with "check stock", CF-29 scarcity and the VR04 carry-over (CF-30). (F8)
- **Tools row:** ₹5,900–9,650 (CF-49); the printer's ₹ rate is dated. (F9)
- **GST:** the ₹10 lakh rule is limited to Manipur, Mizoram, Nagaland and Tripura, re-checked in CBIC's PDF on 27 Nov and added to that source. (F10)
- **Paperwork list** now starts with the UIN (blocked today). (F11)
- **Careers If-unsure:** showreel from the simulator now, lawful flights once a UIN is held. (F12)
- **DigitalSky row:** "before mid-2025; registration suspended". (F13)
- **5-inch digital row:** uses the CF-51 figure (about ₹57,200). (F14)
- **Configurator row:** "older era (4.5.x still gets patches)". (F16)
- **Funding:** "up to 5 October 2026 … 97% below all of 2025"; the deeper box notes "not like-for-like". (F17)
- **Channel-plan row:** adds F8, band E and the edge channels. (F18; teaching 12)
- **IMDC:** "four of its six channels (5658, 5695, 5880, 5917)" in the text, quiz 2 and the fallback. (F19)
- **FTC source:** replaced the 404 page with the FTC's 5 Nov 2019 press release, found by search. ftc.gov still returns 404 from here (possibly a regional block), so the source is marked PROBABLE. (F20)
- **Telegram phone-number claim** softened to what the FAQ confirms: people can contact you by username. (F21)
- **Drone Rules source:** now the Gazette copy (egazette.gov.in, the copy the law chapter uses), "amended 2022, 2023, 2024; none adds a hobby exemption". (F23)
- **As-of dates:** re-checked callouts and sources re-dated to 27 Nov; unchanged ones stay at 15 Nov. (F25)

**Teaching review.**
- Flashcards added (`#cards-community`, 10 cards). Quiz Q5 (reviews, question 7) and Q6 (field, R1) added. The Q1 distractor is now "The Betaflight Discord". (T2)
- `#for-you` rewritten as an `ol.timeline` along the D002 path (simulator → Aquila20 → Build B → Build A). It ends by closing the course and pointing to Your first 30 real flights. (T3)
- Added a "Short answers: your two questions" callout right after the hook. The `#reviews` paragraph now builds on the review check in choosing-your-path, and "co-branded product" is defined. (T4)
- Five things moved into expanders, nothing cut: the Who-is-who table, the unconfirmed leads and the DGCA myth; a Nerd box with the phantom arithmetic; five paperwork steps plus the wedding count, the BCCI tender and the India Cine Hub card; the careers numbers. "What you should see" is cut to its last two sentences, and the radio Legal callout is folded into the If-unsure callout. (T5)
- Jargon is defined at first use: channel names, heats, GitHub, "the docs" (Betaflight's wiki), e.i.r.p. All 25 listed glossary terms are linked, and 4 new terms are added (co-branded-product, opentx, pits, race-heat). (T6)
- The chapter is reordered: hook → short answers → finding people (scene, who is who, how to join) → getting unstuck → reviews and date stamps → flying together → beyond year one → paid work → careers. The hook now starts "You don't have to wait for that ridge…". (T7)
- Added the "make it easy to say yes" step, a safety callout on meeting strangers, the 15 m and power-down rule on the pit card, and a callout warning that your videos are evidence. (T8)
- Link cards added for the FPV India chapter page and IntoFPV Beginner Questions. The help tip is now a worked example for the learner's own Build B. (T9)
- The growth table is tied to what the learner will own; "prices vary by shop" added. (T10)
- City finder is a list, one city per line; the Money callout is split; header minutes set. (T11)
- "Spectators are welcome" softened; "since Nov 2023" added to takeaway 1. (T12)
- Template comment deleted from `<head>`; Figure 2 gains a "Which part to buy?" row. (T13)
- Links added to `chapters/scenic-india.html` (If-unsure callout, `#for-you`) and `reference/field-cards.html` (pit safety callout, `#for-you`).

**Interactive (widget review), with a test for every bug fixed** (25 tests in the model file, all passing):
- Legality now overrides spacing. `report()` returns `legal`, and the new `verdictMessage()` shows "Not usable in India: n of m channels…" for any out-of-band plan. Test: IMDC with 2 pilots never shows "may work".
- The canvas `aria-label` now describes the current plan (`canvasLabel()`). Tested.
- The slider is disabled for the fixed R4+R5+R6 plan. The note is built by `planNote()` with no doubled full stops and says "(always 3 pilots)". Tested.
- `bestSet()` now counts ties. The note says "One of N equally good sets", and "No set works for this many: take turns" when the verdict is clash. Tested, including that the dossier's F1+F3+F6+F7 is exactly as good.
- Slider now goes to 6 pilots.
- Figcaption now states the model's assumptions. "Workable" now reads "about the most that fit in India's band".
- The canvas caption falls back to "India legal window" when the long caption would fill the window.
- New boundary and coverage tests: verdict boundaries (default and width 27), `bestSet(0/1/5/23)`, IMDC and even plans, `report([])`/`report([5800])`, duplicate frequencies, digital widths, the full IMDC profile (4 of 6 outside the band), and a brute-force cross-check of the intermodulation products. The confused comment in the old test is fixed.
- Touch-target note (20×20 inputs): these are the quiz radios and pit-card checkboxes, inside 44 px label rows, as the handbook expects. No change.

## Review points rejected or changed, and why

- **Teaching 3, 9, 10: "Build A analog 5-inch" as the learner's build.** Superseded by D002/CF-53: the first build is the sub-250 g 3-inch analog Build B, then the digital Build A. The help-template example uses Build B's SpeedyBee F405 AIO, not the GEPRC Taker 5-inch stack. "Your Build A 5-inch is micro class" is replaced by "Your Build B is nano, but registration is still blocked".
- **Teaching 3: "the only open door today is a sub-250 g cinewhoop and a written contract".** This conflicts with CF-02 and D002 §6. It now reads: no lawful route today; once registration reopens, a registered sub-250 g build and a written contract.
- **Teaching 3: whoop "F1 and F7 at 25 mW".** D002 §3 says the Aquila20 ships on Band B: 25 mW on B2–B7. The timeline also adds the indoor caveat (CF-06) and says outdoor and group flying wait for a UIN.
- **Teaching 10: "Tools ₹3,398 … the new spend is a printer".** Conflicts with CF-49, so it reads ₹5,900–9,650 (fact F9). The same item's "swap in an O4 Air Unit Pro (₹24,750)" was reframed to D002 step 5: Build A plus DJI goggles, about ₹86,000–1.03 lakh, less parts moved across.
- **Teaching 8: "Instagram posts led to arrests in Uttar Pradesh in 2025".** Rejected as inaccurate for this point. The dossier (india-police-orders-and-security-areas §3.4) shows the UP arrests were for false drone-theft rumour posts, not for posting flight footage. I used the case the same dossier cites for "footage is evidence": DGCA vigilance saw a YouTube video shot near Bengaluru airport and an FIR followed (Deccan Herald, re-read 27 Nov 2026; new source).
- **Teaching 1: "IIT Bombay date not confirmed".** The fact review rendered the MultiGP page, and I re-rendered it on 27 Nov: 16 Dec 2026 is listed, so the page names the date. Both callout wordings are combined: "The next race you can catch" plus the UTL race as a past example.
- **Fact 8: Skyzone Cobra SD ₹24,999.** Dropped for brevity (a single-shop 15 Nov price that is not on the learner's path).
- **Fact 22 (optional):** kept "178 type-certified models … on 17 Oct 2026" with its date.
- **Fact 23:** the fix asked for DGCA's Gazette copy. I cited the official Gazette PDF on egazette.gov.in, the copy the law chapter uses, because I have no DGCA URL for it.
- **Widget tie-break:** I did not change the deterministic pick (F1+F2+F5+F7 for four pilots). The widget now says it is one of several equally good sets, so it no longer contradicts the dossier's F1+F3+F6+F7.

## Checks

- `node tools/check-site.js`: 0 errors (8 warnings, none in this chapter). scenic-india.html and field-cards.html already exist, so those links resolve.
- `node tools/test.js`: 367 pass, 0 fail.
- `node tools/smoke.js … --widths 360,1280 --viewport-only`: 2/2 ok, no console errors and no overflow. The 360 px shot was inspected. Only the expected 20×20 radio and checkbox notes appeared.

## Requests for shared files and the guardian

- `teaching/curriculum-v1.json` / `site/assets/data/course.js`: chapter 18 minutes 10 → 25.
- Guardian: fact review item 24. TujoRC's category page on 27 Nov showed the Air65 II at ₹16,499 with "Add to cart", so CF-29's "out of stock, ₹15,999" may be stale. This matters for D002's switch rule.
