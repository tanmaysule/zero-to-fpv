# v2 consistency sweep — 27 Nov 2026

- **By:** chief guardian (final pass, after all chapter revisers finished)
- **Inputs:** `guardians/v2-integration-requests.md`; the coordinator's 8 notes from the last 14 dossier fact-checks;
  `canonical-facts-v2.md`; decision 002.
- **Web checks:** 14 `tools/fetch` calls (two wasted on grep syntax, one on a 404): BetaFPV Air65 II page; TujoRC
  Air65 II page, "betafpv 1s" and "dji o4" searches; FCC Covered List; TeamLease RegTech (13 Nov 2025 post);
  Oscar Liang acro article; LiveLaw CESTAT report; Amritsar district announcements (twice).
- **Result:** `check-site` 1 error, outside this sweep's files (see open item 1), 7 warnings (insecure http links in
  library pages, size); `test.js` 371/371 pass; smoke on 8 edited pages at 360 and 1280 px: 16/16 ok. The decision 002 §6
  paragraph is word-for-word identical in all 32 copies, on all 19 chapters and the questions, roadmap and field-cards
  pages (checked by script; two copies carry citation marks between sentences); 28 copies of
  the one-line version, the home page's included. No page says flying is lawful today, that indoor flying is lawful,
  or that a nano needs no registration. Every page's sources are numbered in order of first citation (checked by script).

## 1. Conflicts raised against the register, and how each was settled

| Item | Finding | Settled as |
|---|---|---|
| CF-02 suspension date (coordinator note 1) | TeamLease RegTech reported the suspension on 13 Nov 2025 (read today); DGCA's file date of 19 Nov 2025 is later | "Since November 2025" in CF-02, decision 002 §1 and §6, and on every page (42 replacements on 22 pages). Source entries that say "file dated 19 Nov 2025" are true and kept |
| CF-04 type-certified count (178 vs 180–190) | MoCA's statistics page says 178 (data of 17 Oct, still shown 27 Nov); DGCA's list had 189 on 15 Nov | Both are right for their source and date. CF-04 keeps "about 180–190" and allows a dated single count. WD, CG and the questions page (178, MoCA, dated) and LAW (180–190) all stand |
| CF-35 whoop weight | BetaFPV lists the Air65 II at 16.6, 17.7 and 17.8 g by version | CF-35: "about 17–18 g without". Pages' "17 to 18 g" is that range rounded, so no page change |
| CF-28 O4 prices | TujoRC: O4 Air Unit ₹14,999, O4 Wide ₹16,499, O4 Pro ₹24,750, all "Add to cart" | CF-28 and CF-50 updated (O4 ₹14,999–20,999; O4 Wide in stock at ₹16,499, so the O4 Wide Build A is about ₹43,000–47,000). CP, WC and RV updated, with sources extended |
| CF-28 N3 low price (CP reviser) | ₹33,039 is Jetayu's, whose site-wide banner restricts sales to authorised entities | Itemised N3 prices now carry that caveat (RV, WC; CP already did); WC's "cheapest N3" example uses ₹38,986. The "about ₹33,000–48,000" range and the path totals are kept for now: open item 2 |
| CF-11 DGCA BVLOS notice of 4 Jul 2026 | No one may fly beyond visual line of sight without authorisation; term undefined | Added to CF-11: keep a spotter who can see the drone, whatever it weighs. Pages already say a spotter is the default; LAW carries the notice. Decision 002 unchanged (nano goggle flying is still not prohibited by the Rules) |
| CF-48 vs first-build dossier waits | Register uses shop delivery promises (spares dossier Table A); first-build K28 is a model with an assumed customs week | Kept CF-48, recorded why, and noted that the build totals exclude a replacement part (explains the SB planner's 7.7 weeks) |
| CF-29 Air65 II back at TujoRC | ₹16,499 with "Add to cart"; its LAVA II 1S 320 mAh pack showed no price (out of stock) | CF-29 updated. Switch rule not met, so decision 002 unchanged; a dated stock note was added to §4. WC, CP and FS corrected ("not sold in India today" removed). Mobula8 (₹19,999, in stock) recorded in CF-29 and D002 §4 but not added to the switch rule (bind-and-fly, needs separate goggles, packs and charger; no smaller) |
| FCC exemption date | FCC Covered List: Blue UAS and Buy American exemptions run until 1 Jan 2028 | New CF-57. No page states the date, so no page change |
| CF-31 Pocket price | Robocraze showed ₹10,603, sold out, on 27 Nov | Range kept (totals unchanged); CF-31 says only Indian Robo Store is "in stock" |
| Neo 2 (CP, WC, CF-27) | WC now says dealers list the Neo 2 but sell only to authorised entities | All pages agree with CF-27. CF-27 records the brand-landscape K9 caveat |
| CF-51 vs CF-52 cells | CF-51's all-in counts the Pocket without its 18650 cells | Noted in CF-51 |

## 2. Coordinator notes from the last dossier fact-checks

1. **Suspension date:** done (above).
2. **900 MHz possession:** CF-16 and CF-19 updated. RV, BI, CP, YB and the field cards now say to buy 2.4 GHz only, and that
   since 23 Jun 2026 even owning 900 MHz ELRS or Crossfire needs an authorisation a hobbyist cannot get (LAW already said so).
   RV's Telecom Act source now also names G.S.R. 592(E).
3. **Air India:** SF and the field cards corrected (drones up to 2 kg in the cabin or the hold; a checked drone's batteries go in
   the cabin). Scenic India has no airline content. CF-43 updated.
4. **GST:** pages already give 5% on drones. CF-25 records that some dealer listings still show 18%; the roadmap's Everse
   source entry now says that rate is out of date.
5. **ASI fee:** Scenic India now gives ₹5,000 (ASI FAQ) against ₹50,000 / ₹1 lakh (reports) as uncertain. New CF-56.
6. **Post and parts:** no page called posting parts low-risk. BI's "where a kit becomes a drone" box now cites the CESTAT Mumbai
   order (April 2026) and the Ahmedabad Foreign Post Office seizures; two sources added and BI renumbered (65 sources).
   New CF-55.
7. **Rule 49(2):** no page credits the draft Bill with making zone violations cognizable. CF-13 now says cognizable and
   non-compoundable under the Rules; the Bill would add up to 3 years in jail.
8. **Amritsar:** checked at the district site. The 7 Nov 2026 Amritsar (Rural) order (to 6 Jan 2027) is listed as a ban on
   assemblies, not drones. The drone bans are items 4 and 9 of the General Ban Orders, listed for 8 Sep–30 Nov 2026. WF and
   its source corrected (it had said no renewal was listed); CF-14 updated.

## 3. Cross-page requests from the revisers

| Request | Status |
|---|---|
| WF/LAW: CF-09 insurance wording | Already done by both revisers ("Required (Rule 44)"; no "Expected" left, widgets included) |
| BI: SB to link to `buying-and-importing#allowance` | Already done |
| LAW: RV line of sight limited to drones over 250 g; SF without "report on DigitalSky" | Already done |
| SB/WC: CP "₹1.16–1.32 lakh" → 1.33 | Already done. The roadmap's "₹1.04–1.32 lakh" is a different sum (straight-to-digital route) and checks out |
| CP: YB "9 to 21 hours" | Already done (only a test name mentions it, as a guard) |
| WC: SB tools ₹9,700 | Already done. SB's "24 hours to 7 days" (dead-on-arrival windows) matches BI; WC's "2–15 days" is the defect warranty. Not a conflict |
| HQ: FS failsafe Stage 1 wording; BF: HQ "Betaflight 4.5" label | Already done everywhere (CF-41) |
| BF: Oscar Liang acro article date | HQ's source said "undated"; the page says 12 Jun 2026. HQ fixed |
| SW: WD and PB weight and Vapor D5 wording | Already consistent |
| Curriculum minutes | Already set, except Scenic India: curriculum said 22, the page 20 (the reviser's figure). Curriculum set to 20 and `build-course.js` run |
| Integration: build-search, build-offline | Both run |
| Home page "See all 18 chapters" | Now 19 |

## 4. Defects found and fixed during the sweep

- **scenic-india.html:** 71 citation links pointed at the wrong source (the shown number was right, the `href` was not, e.g.
  "[5]" opened source 13). All hrefs now match their numbers.
- **world-of-drones.html:** two source titles had been mangled by a regex replacement ("Starts at $1,599" and "Building a
  $150 7-inch" lost their "$1…" text to a stray `</ol>`, which cut the sources list to 14 items). Restored from the dossiers.
- **world-of-drones.html quiz:** "the cheapest, safest start, and lawful today" (simulator and whoop) now says the simulator
  step is lawful today.

## 5. Home and About

- **Home:** kicker now "v2 · 27 November 2026"; a "Start here" line under the lede gives the path and the one-line
  registration statement, linking to `indian-drone-law.html#registration`; the status note is now v2 and links to About.
  The generated chapter list was rebuilt only by `build-course.js`.
- **About:** new "What changed in v2 (27 Nov 2026)" section (`#v2`); the old v1 status section became "How far to trust
  it" (63 dossiers, all labelled "Fact-checked (Nov 2026)": 60 by a fact-check pass, 3 new ones reviewed and revised);
  the path sentence, "what comes next" list, takeaway and meta description updated.

## 6. Left open

1. **check-site error, not in this sweep's files:** `library/india-insurance-liability-privacy.html:188` has a duplicate
   id "s45", because the dossier defines `[S45]` twice (lines 573 and 581). Fix: give the second (Maheshwari & Co., Legal500)
   a free S-number in the dossier and its citations, then run `node tools/build-library.js`. I could not do this: dossiers and
   the library were off limits for this sweep.
2. **DJI goggles range (CF-28, CF-52):** for a private buyer the range is about ₹39,000–48,000, which would make the digital
   upgrade about ₹92,000–1.03 lakh. The sweep kept "about ₹33,000–48,000" and "₹86,000–1.03 lakh" (about 45 places,
   including WC's Figure 1 and the CP widget fallback), and flagged the ₹33,039 listing wherever it is itemised. Decide at
   the 11 Dec price re-check.
3. **Dossier fixes to pass on:** india-police-orders-and-security-areas K14 treats the 7 Nov Amritsar (Rural) order as
   a possible drone renewal; the listing calls it an assembly ban. Also outstanding from revisers: quadcopter-flight-physics
   line ~166 (82.8° / 77.8 m/s²), radio-control log marking of the ELRS 60% LQ alarm, a source for LiHV 3.8 V nominal,
   fpv-subgenres' Avata 360 "about 400 g" (DJI: 455 g).
4. **Glossary:** `packet-rate` and `air-unit` are defined inline on Scenic flying; the glossary owner should add them.
5. **Site kit (engineer):** null-note handling in `output().set`, slider thumb size, aria-live on primary outputs only,
   `.checklist label` flex overflow, 44 px hit areas for quiz radios and toggles, table captions clipped at 360 px, an
   optional `data-recheck` marker check.
6. **Re-checks due:** Amritsar General Ban Orders after 30 Nov; Mumbai order 13 Dec; prices and stock 11 Dec (Air65 II
   and its packs, Mobula8, O4 Wide, Pocket); registration banner and decision 002 on 27 Dec.
7. **Teaching/fact requests not settled here:** a goggle-fit resource not by Oscar Liang; a source that FPV radio throttles
   (the Pocket's included) do not self-centre; the Air65 II's factory switch assignments; HeliYatra's 2 kg limit.
