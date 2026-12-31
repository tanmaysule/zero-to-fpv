# Change log: site/reference/field-cards.html (v2 revision, 27 Nov 2026)

Reviser applied `research/reviews/chapters/field-cards.v2-fact.md` and `teaching/reviews/v2/field-cards.md`, bound by `guardians/canonical-facts-v2.md` and decision 002. Only the page was edited. The "Flying lawfully today" box is unchanged and checked identical to decision 002 section 6 (programmatic diff). Checks: `check-site` no errors on this page (other pages' errors are other revisers' in-flight work), `test` 343/343, `smoke` 360 and 1280 px pass.

## Structure
- Nine cards became ten, reordered by what the learner can use today (ids kept): 1 first power-up, 2 charging, 3 LiPo fire, 4 indoor whoop (new), 5 before you leave home, 6 at the field, 7 pre-flight, 8 after each flight, 9 crash or fly-away, 10 travel. Cross-references renumbered (failsafe card 1, smoking pack card 3). Every card opens with a group line (bench and home, indoors, flying day, road). Teaching 1, 11, fact F3.
- New card 4 "Indoor whoop session": premises you control, clear room, pets and children out, fans off, glass, guarded props, someone to hear, Aquila20 set-up (VTX 25 mW on B2–B7, bind to the Pocket on ELRS 3.x, failsafe test), N/S/M modes, packs. Says "legally unsettled; not something this guide calls lawful" (CF-06). Card 7 also says it applies before an indoor flight. Fact F3, teaching 12.
- Order on the page: header, how-to with jump links, buttons, legal box, cards. "Start a new flight: untick all" is now the primary button, print is plain; both side by side or full width. Teaching 2, 6.
- Lede rewritten (bench, home and travel usable today); badge "As of 27 Nov 2026". Teaching 1, 4, fact F19.
- Legal one-liner (decision 002 section 6) added as a `callout--legal` at the top of cards 4, 5, 6 and 7, so each printed sheet carries it. Fact F19.
- Every card foot ends "As of 27 Nov 2026." (travel keeps 15 Nov 2026, Air India line 27 Nov, re-check after 5 Jan 2027). Teaching 4.
- Cards 3 (fire) and 9 (crash) are numbered steps, ordered by urgency; the fire card opens with "Smoke or fire indoors" and ends with "When a pack is finished". Crash step 1 is "Disarm", step 2 "People first". Teaching 3.
- Card 7 split: "Set once, check again after any change" (VTX power, channel, control link, failsafe) and "Every flight". Last item became "Landing voltage". Teaching 7.
- Without JavaScript: label text wrapped in `<span>` so the tick style works, `<noscript>` print hint, how-to no longer says ticks are saved without script, offline-save sentence, print-by-page-number sentence. Teaching 10, 15.
- Sources renumbered by first citation (21 items). Added the Mumbai Police s.163 order and Air India's restricted-baggage page; the Drone Rules entry now lists Rules 44. The note now marks items 2, 3, 5, 6, 7 and 16 as not official, and item 18 as a December 2023 copy of the BCAS list. Fact F4, F5, F20.

## Facts
- F1: failsafe on Betaflight about 1.5 s (1.0 s on 4.4), stays off until disarm and re-arm; Aquila20 and other non-Betaflight drones "not documented, treat as unknown" in cards 1, 7 and 9; props off stated in the test. Teaching 8 wording for the radio-back-on test.
- F2: "Green is not permission" tick (forts, ASI monuments, parks, sanctuaries, tiger reserves, temples and pilgrimage routes: assume no) in card 5; "Protected places" tick in card 6.
- F4: local orders reworded (police can ban every size, Section 163 BNSS explained, Mumbai about monthly, 14 Nov to 13 Dec 2026 at the last check, ask the police station); cited.
- F5: travel drone line now says BCAS and IndiGo and Air India Express hold-only; Air India's page contradicts itself (up to 2 kg either; nano with Li battery cabin only); ask Air India in writing. IATA line moved to the foot as "Abroad" (teaching 13).
- F6: wind in m/s and km/h, labelled "our rules of thumb, not a maker's rating", rows for whoop under 75 mm, Aquila20 class, 3-inch, 5-inch; the Aquila20 and 3-inch figures are flagged as our estimates; "write your own tested limit" added (teaching 5).
- F7 polarity, F9 VTX power as e.i.r.p., F10 reporting (Rule 30 names the digital sky platform; route unclear; "design or operational approval given by a State" quoted, non-TC route says "immediately"), F11 buzzer, F12 version note, F13 yellow defined, F14 UIN penalty (Rule 50 allows up to ₹1 lakh), F15 micro insurance (CF-09 wording), F16 sand bucket and balance-lead wording, F17 NDMA 30 s count and "last thunder", F18 smoke-stopper caveat for digital VTX.
- Teaching 8 glosses added: smoke stopper (glossary link), ESCs, 4S, BNSS s.163, channel codes, GPS Rescue (glossary link), electricity company (kept to "1912 in several states", the unverified "number on the pole" idea dropped).
- Teaching 9: long ticks shortened or split; "Where you stand" merged into Sky; "Over 250 g" kept as its own tick for the insurance line rather than merged into Spotter.

## Not done or changed on purpose
- Teaching 2c (`data-persist="no"`): not possible on this page; the new button clears every card including bench cards 1 and 2.
- Teaching 5 asked for a blank wind limit; fact F6 asked for figures. Both are in the Wind tick.
- Fact F20 optional MSEDCL source swap: not done.
- Printing was not checked in a browser; card 5 (ten ticks plus callout) is the likeliest to overflow one A4 page.

## Requests for shared files and the guardian
- `site/assets/data/course.js`: list `reference/field-cards.html` in the Reference group (teaching 16a; the page is still linked from nowhere). Link it from first-flights-and-safety, power-and-batteries (cards 2, 3), your-first-build (card 1), scenic-flying (card 10).
- `site.js` `components.checklist`: optional `data-persist="no"` so cards 4–8 start clean on every visit (teaching 2c).
- Guardian: add wind limits (whoop 3, 100–150 g 4, sub-250 3-inch 5, 5-inch 8 m/s) to the register or confirm the Aquila20 and 3-inch rows. CF-43 should say Air India's page differs from BCAS (drone line and nano rule). CF-03 could carry the non-TC declaration conditions (VLOS, green zone under your control, "immediately" for accidents).
