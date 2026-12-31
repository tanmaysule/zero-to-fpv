# Fact review (devil's advocate): site/chapters/scenic-india.html, v2

**Verdict: REVISE (0 CRITICAL · 3 MAJOR · 13 MINOR).** The legal core is right: the decision 002 §6 paragraph is
verbatim (checked by script, after stripping markup and citation marks) and sits in a `callout--legal`.
Zones, penalty, police orders, nano, thin air, the Build A and goggle prices and the landing voltage all match
the canonical register. What needs fixing: the finder's "first-trip candidates" filter contradicts decision 002
and the page's own text, the model first trip (Coorg) says "no Kodagu drone order was found" but a 2026 one was
reported, and one primary link is broken.

- Reviewer: fact reviewer, devil's-advocate lens · 27 Nov 2026
- Inputs: `guardians/canonical-facts-v2.md`, `guardians/decisions/002-learner-path-v2.md`, dossiers
  `destination-atlas-himalaya`, `destination-atlas-rest-of-india`, `india-protected-places-heritage-wildlife`;
  page widget files `site/chapters/scenic-india/scenic-india.model.js` and `.model.test.js`.
- Fetches: 19, all through `tools/fetch` with `--grep`. No files edited except this one.

## Findings

Format: severity · location · claim · problem · exact fix · source.

### MAJOR

**M1 · Destination finder: "Only first-trip candidates" toggle (`scenic-india.model.js` line 93, `scenic-india.js` line 40; page lines 765, 631, 859–860, 953)**
- *Claim:* the toggle "Only first-trip candidates (green, open with checks, below 2,000 m)" shows Manali, Bir-Billing, Rishikesh and Mussoorie, and Kalimpong as first-trip places, and leaves out Munnar.
- *Problem:* Decision 002 §3 step 5 says the first scenic trip should be below about 2,000 m, "e.g. Coorg or Munnar", with the Himalaya in season two or three. The page's own text says the same ("Coorg or Munnar"; "The Himalaya comes in season two or three … start with … Manali and Solang, Bir or Kalpa"). But the filter does the opposite: it puts four Himalayan cards in the first-trip list (Manali at 1,898 m, Bir, whose card includes Billing at 2,234 m, Rishikesh/Mussoorie and Kalimpong) and drops Munnar, which has `data-verdict="perm"`. Bir is also a world-class paragliding site, a poor choice for a first trip. A reader who trusts the widget is sent against the binding path.
- *Exact fix:*
  1. In `isFirstTripCandidate`, add the region group: `return regionGroup(p.region) === 'rest' && p.zone === 'green' && p.verdict === 'ok' && p.band === 'low';`.
  2. Change the toggle label to "Only first-trip candidates (outside the Himalaya, green, open with checks, below 2,000 m)".
  3. Fix Munnar with one of these two options:
     - (a) Set Munnar's card to `data-verdict="ok"` and change its verdict text to "Open with checks: estates with consent only". Coorg is rated "open" on the same private-estate-with-consent basis.
     - (b) Keep "perm" and change lines 859 and 953 to "Coorg (or a Munnar tea estate, with consent)". Then add one sentence under the toggle saying Munnar is left out only because Eravikulam takes up part of it.
  4. Update `scenic-india.model.test.js` lines 121–129 to match: assert that no `himalaya`-group id appears, and that Munnar is included if you choose option (a).
- *Source:* decision 002 §3 step 5 and §8 ("scenic-flying, filming-your-flights: … first trips below 2,000 m"); CF-53; card data attributes on page lines 298–734.

**M2 · Coorg card ("Check before going", line 626) and Coorg region paragraph (line 828): "No Kodagu drone order was found." / "no Kodagu district drone order was found"**
- *Problem:* Coorg is this guide's model first scenic trip, so this check carries the most weight on the page. Google News lists **The Hindu, 25 Aug 2026: "Kodagu: Unauthorised trekking, drone flights banned in Nelji-Peruru"**, and a same-day New Indian Express story on a Kodagu Forest Department warning. The rest-of-India dossier (§5 Coorg) did not find these; its search only covered district (s.163) orders. A forest-department drone ban inside Kodagu is exactly the "protected land / local orders" layer the page teaches. I could not open the article (Google News needs JavaScript), so its scope, whether it lasts, and Nelji-Peruru's distance from Madikeri are unverified.
- *Exact fix:* The reviser opens The Hindu article and cites it. Then replace the card text with: "No Kodagu district (s.163) drone order was found, but the Kodagu Forest Department banned drone flights at Nelji-Peruru in August 2026 [new cite]. Forests and elephant camps are wildlife land; check the forest division's notices and signboards." Change line 828 the same way: "no district-wide drone order was found; a forest-department ban covers Nelji-Peruru (Aug 2026)". Ask the dossier owner to add this as a K-row in `destination-atlas-rest-of-india` §5.
- *Source:* Google News RSS search "Nelji Peruru drone", fetched 27 Nov 2026 (The Hindu, published 25 Aug 2026); destination-atlas-rest-of-india line 136.

**M3 · Source [27] (line 992), cited for Kedarnath on the card (line 420) and in the Uttarakhand paragraph**
- *Claim:* link `https://www.etvbharat.com/hi/bharat/kedarnath-yatra-2026-rudraprayag-dm-vishal-mishra-meeting-big-decisions-taken-utn260424024`.
- *Problem:* The URL is cut short and the server returns **HTTP 410 Gone**. The dossier's URL (india-protected-places-heritage-wildlife [S35]) ends `…utn26042402481`. That correct URL loads (HTTP 200) and says the DM banned YouTubers and bloggers from flying drones in and around the temple premises (24 Apr 2026), which confirms the claim. It is the only page link that is not an exact copy of a dossier URL; all 37 others match.
- *Exact fix:* Change the href to `https://www.etvbharat.com/hi/bharat/kedarnath-yatra-2026-rudraprayag-dm-vishal-mishra-meeting-big-decisions-taken-utn26042402481`. Optionally add [S33] (`…/police-seized-two-drones-for-flying-without-permission-in-kedarnath-dham-uts26042105331`) as the source for "police seized two drones". At present that claim rests only on dossier [9].
- *Source:* both URLs fetched 27 Nov 2026 (410 and 200).

### MINOR

**m1 · Manali card, Permits (line ~298): "None found."**
The same card lists Rohtang as a green point. Rohtang Pass needs an online HP government permit ("Permits to Visit Rohtang Pass for Tourism Purpose", plus a "Special Rohtang Pass" permit for private vehicles). The dossier marks this "not researched (UNCERTAIN)", so "None found" is wrong.
*Fix:* "None for Manali or Solang. Rohtang Pass needs an online permit (rohtangpermits.hp.gov.in)". Set `data-permit="yes"` only if Rohtang stays in the card's headline; otherwise drop Rohtang from the card.
*Source:* rohtangpermits.hp.gov.in, fetched 27 Nov 2026. (The old rohtangpermits.nic.in host no longer resolves.)

**m2 · Andaman card (line 734): `data-permit="none-found"`, but the card says "Not researched for Indian visitors."**
The "No entry permit found" filter therefore lists a place we never checked.
*Fix:* Either research it, or keep `none-found` and change the text to "None found for Indian visitors at these points (not fully researched)". Do not leave the data and the text contradicting each other.

**m3 · Kashmir card (line 293): "The Amarnath routes … are a no-flying zone during the yatra, which in 2026 ran from 1 July."**
The 2026 yatra ran from 3 Jul to 28 Aug. The no-flying zone started on 1 Jul.
*Fix:* "…a no-flying zone from 1 July until the yatra ends (in 2026 it ran 3 July–28 August)."
*Source:* india-protected-places-heritage-wildlife K28.

**m4 · Hampi card (line 610) and Hampi paragraph (line 825): "costs about ₹5,000 a day per monument."**
The dossier rates this fee UNCERTAIN: it comes from undated, partly outdated ASI FAQ pages, and no current schedule was found. The page states it as fact.
*Fix:* "about ₹5,000 a day per monument on ASI's undated FAQ (current fee unverified)".
*Source:* india-protected-places-heritage-wildlife K10.

**m5 · Meghalaya card (line 728) and paragraph (line 840): "Sohra's traditional authority requires content creators to get approval."**
The source is about creators *promoting less-known sites* and does not mention drones (dossier rest-of-India line 217).
*Fix:* "Sohra's traditional authority requires content creators to get approval before promoting less-known sites. Drones are not mentioned, but ask the village before launching."

**m6 · Coorg card and paragraph (lines 620, 828): "nearby Mullayanagiri".**
Mullayanagiri is in Chikkamagaluru district, roughly 130–150 km from Madikeri. The dossier says "(Chikkamagaluru, nearby)", meaning near on a regional scale.
*Fix:* "…Bylakuppe, and Mullayanagiri in neighbouring Chikkamagaluru".

**m7 · Coorg worked trip (line 864): "Check the map for that exact field two weeks before and the day before."**
This conflicts with the page's own re-check routine ("one week before … the evening before … the morning you fly") and with the warning callout.
*Fix:* "…a week before and the evening before, and screenshot both". This keeps the 6 a.m. check that follows.

**m8 · Indus valley card (line 234) and Khardung La card (line 248): DJI Neo/Neo 2 "rated only to 2,000 m"; "above the DJI Avata 2's 5,000 m rating".**
These lines read as if the learner owns a DJI drone. CF-27 says DJI drones are closed to a private buyer, and the scenic camera is Build A (decision 002).
*Fix:* Make it about the learner's own gear: "Your Build A has no maker's altitude rating. Expect about 0.84× flight time at 3,500 m and plan more conservatively above that (CF-36)." Keep the DJI ratings only as "(for reference, DJI rates the Neo 2 to 2,000 m and the Avata 2 to 5,000 m)".

**m9 · Checklist (line 870): "My drone has a UIN. (Today: not possible for any hobby drone.)"**
CF-03 keeps the drone.dgca@gov.in route open as UNCERTAIN for a home-built nano. Decision 002 step 3 tells the learner to write to that address, and "not possible" tells them not to bother.
*Fix:* "(Today: registration is suspended for every hobby drone; see Indian drone law.)"

**m10 · Missing CF-15: crash and lost-drone reporting.**
Scenic flying over valleys is where drones are lost, and the page never says what to do.
*Fix:* Add to "On site" in the re-check routine: "If you crash seriously or lose the drone, it must be reported to DGCA within 48 hours (Rule 30); the route is unclear, see Indian drone law."
*Source:* CF-15.

**m11 · Missing CF-42 on the drive trip (Coorg worked example, line 864).**
*Fix:* After "landing at 3.5–3.6 V per cell", add: "Never leave packs in the car between sessions (cars reach 51–67 °C in 15 minutes); carry them in a LiPo bag."
*Source:* CF-42.

**m12 · Season data (cards' `data-season`).**
Kashmir shows Oct–Nov only; the dossier says Oct–Nov and Apr–Jun. Garhwal, Kumaon, Kinnaur and Bir show Oct–Nov only; the dossier says Oct–Nov and Mar–May. Darjeeling hills: dossier Oct–Nov and Mar–Apr. Manali: dossier Oct–Nov and Mar–Jun. As a result, the month filter wrongly hides these places for March to June.
*Fix:* Copy the dossier's second season into `data-season`, and into the visible "Best season" text.
*Source:* destination-atlas-himalaya §4 table, rows 6–16.

**m13 · Destination finder readouts do not carry the one-line "lawful today" caveat.**
Decision 002 §6 asks for the one-line version "for tables, quizzes and callouts". The finder's live sentence (`verdictSentence`) and its cards say "Open with checks" with no caveat. Only the noscript or "Try:" line says the results are not permission.
*Fix:* Put the one-line version, verbatim, in the finder's caption or directly above the controls: "As of 27 Nov 2026 DGCA has suspended registration of drones without a type certificate, so no hobby drone (whoop or self-build) can be flown outdoors lawfully in India; indoor flying is legally unsettled."

*Lead, not a finding:* on 23 Nov 2026 the Idukki collector imposed restrictions in Chinnakkanal, about 20 km from Munnar, for an elephant-capture operation (The Hindu; Onmanorama). Whether these restrictions name drones is not verified. If the reviser confirms that they do, it is a good current example for the Munnar card of short-notice local orders.

## Checked and found correct (do not redo)

1. **Decision 002 §6 paragraph:** verbatim. It is in `callout--legal` (`#lawful-today`), near the top, before any place is rated; the link goes to `indian-drone-law.html#registration`. "Check zero: the drone needs a UIN" and "planning for the day registration reopens" match the decision.
2. **CF-02:** the DGCA home page on 27 Nov 2026 still shows "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until further notice" (Last Updated Date 27 Nov 2026).
3. **CF-12 zones:** match word for word in substance (400 ft/120 m; 200 ft/60 m at 8–12 km; yellow above that and 5–8 km from the ground; red within 5 km, the 25 km band and listed sites; temporary red up to 96 h). No "90%" claim. The airport-band geometry for McLeod Ganj (about 10 km from Gaggal), Kuldhara (about 10 km) and Umiam (about 10.7 km) is plausible.
4. **CF-13:** "cognizable offence … up to ₹1 lakh". Drone Rules Gazette copy: Rule 50 gives the penalty of up to ₹1 lakh, and Rule 49(4) reads "in addition to, and not in derogation of, the provisions of any other law" (egazette 229221.pdf, p. 35). Confirmed.
5. **CF-14:** BNSS s.163 binds every class; the Mumbai order runs 14 Nov–13 Dec 2026. The rule that an order lasts at most 2 months plus a 6-month State extension, so the South Goa and Leh/Kargil 2025 orders lapsed, is correct.
6. **Kullu order:** DM Kullu s.163 order dated 16 Sep 2026, for the President's visit on 6–8 Oct, covering the Atal Tunnel, Mata Hadimba Temple and Manali town. Confirmed from the s3waas PDF.
7. **CF-36:** 3,500 m gives about +19% hover power and about 0.84× flight time; Neo/Neo 2 are rated to 2,000 m. Correct.
8. **CF-50 and CF-28:** Build A is about 217 g with parts at ₹53,000–55,000; DJI goggles cost ₹33,000–48,000. **CF-07, CF-08, CF-11:** staying at or under 250 g keeps it nano, with no insurance and no line-of-sight condition. All correct.
9. **CF-42:** landing at 3.5–3.6 V per cell, charging under supervision. **CF-41:** failsafe "default Drop" (abbreviated, consistent). Correct.
10. **Leh 48-hour acclimatisation:** confirmed on lahdclehpermit.in ("at least 48 hrs of acclimatization").
11. **GPS interference:** 465 reports from Nov 2023 to Feb 2025, "mostly in Amritsar/Jammu region". Confirmed in Deccan Herald (written reply by MoS Mohol).
12. **Jaipur order:** s.163, 5 Aug–3 Oct 2026; nano pilots must inform the police station 24 h before photography; maximum 50 ft; micro needs DGCA permission. Confirmed in Amar Ujala.
13. **Kedarnath DM ban on YouTubers and bloggers flying drones (24 Apr 2026):** confirmed at the correct ETV URL (see M3).
14. **Wildlife Act:** up to 3 years and/or ₹1 lakh (2022 amendment). **ASI draft code** ("strictly prohibited"): matches dossier K8 and K22. The Raigad/Lohagad/Shivneri/Sindhudurg (ASI) and Rajgad/Pratapgad (state) split matches the PIB UNESCO release as cited.
15. **Zone results checked against the dossiers' K-rows:** Leh (IB to Sep 2029 plus airport), "Nubra and Changthang" (24 Apr 2026–23 Apr 2029, to 99,999 ft), Gulmarg/Kargil, the Tabo/Nako, Sikkim, Darjeeling and Tawang band, Kausani to Dec 2027, Rajasthan heritage zones (Nov 2025–Jul 2026, 0–5,000 ft, 3 years), Dhordo's IAF zone about 3 km east, Andaman IB zones of 3 Nov 2026, Sinhagad's temporary zone (25–29 Nov, 20 km). All transcribed correctly.
16. **Link integrity:** 37 of 38 external hrefs are exact copies of dossier URLs. The exception is M3.
17. **Recent-order sweep:** a 30-day news search for drone bans at Manali, Kullu, Leh, Goa, Spiti, Kalimpong and Rishikesh found nothing new. The only new items are Delhi IGI (not on this page) and the Kodagu item (M2).

## Requests for shared changes

None needed. Every fix above is in the page's own files: `scenic-india.html`, `scenic-india/scenic-india.model.js` and its test. Dossier owner: add the Kodagu forest ban (M2) and the Rohtang permit (m1) to `destination-atlas-rest-of-india` and `destination-atlas-himalaya`.
