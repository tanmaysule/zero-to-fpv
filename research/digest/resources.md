# Best existing learning material (all dossiers)


## batteries-energy-flight-time — Batteries and flight-time maths: LiPo, LiHV, Li-ion and the energy budget

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | LiPo battery guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide | article | 2026 (updated) | beginner | GOOD | Voltages, S/P/C, landing and storage voltages, sag | Light on Wh and flight-time maths; affiliate links; no India angle |
| R2 | When to Retire LiPo — Oscar Liang | https://oscarliang.com/when-retire-lipo-battery | article | 2026 (updated) | beginner–intermediate | GOOD | IR thresholds, how to compare | Thresholds for 1500 mAh packs only |
| R3 | Li-ion batteries for long range — Oscar Liang | https://oscarliang.com/li-ion-battery-long-range | article | 2026 (updated) | intermediate | GOOD | Li-ion vs LiPo, 18650 vs 21700 | Product-list heavy |
| R4 | How to improve FPV drone efficiency — Oscar Liang | https://oscarliang.com/improve-fpv-drone-flight-time-efficiency | article | 2026 (updated) | beginner–intermediate | GOOD | Hover vs flight time, weight, props, cold | Qualitative; few numbers |
| R5 | BU-808 / BU-502 / BU-205 — Battery University | https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries | article | 2021–2026 | intermediate | EXCELLENT (for chemistry) | Heat, voltage, storage, cold data | General lithium, not FPV; no drone examples |
| R6 | Betaflight 2026.6 release notes | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 | intermediate | EXCELLENT (for the feature) | Battery profile fields and CLI | Terse; no tutorial |

**Verdict:** Existing material is good for voltages, C ratings, IR and Li-ion basics (link to R1–R5 rather than rebuild them), and the chemistry-vs-temperature data is best linked to Battery University. We must build our own for: the Wh-first flight-time model with per-class worked examples, the weight-spiral and range-vs-law-vs-radio explanation, India heat/cold framing, and the calculator. Nothing found teaches the full energy-budget chain to a beginner, and nothing covers Betaflight 2026.6 battery profiles in a tutorial.


## beginner-products-2026 — Beginner FPV kits, whoops and quads on sale in late 2026

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Best Beginner FPV Drone Bundles To Get Started — Oscar Liang | https://oscarliang.com/beginner-fpv-drone-bundles/ | article | 2026-02-13 (upd. 2026-10-23) | beginner | EXCELLENT | The clearest current argument for assembling your own bundle instead of buying an RTF kit, with tiered budgets from US$100 to US$1,500 | US$ prices, US and Chinese retailers, affiliate links; no India availability or ₹ costs |
| R2 | The Best Tiny Whoops and Accessories — Oscar Liang | https://oscarliang.com/best-tiny-whoop/ | article | upd. 2026-11-09 | beginner–intermediate | EXCELLENT | The current whoop picks (Air65, Air75, Hummingbird V4, Meteor75 Pro O4) and 65 vs 75 mm, 1S vs 2S and battery-plug basics | US-centric; parts of the text still refer to 2024–25 models; affiliate links |
| R3 | ExpressLRS 4.0 Released: New Features, Compatibility Changes — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02-11 (upd. 2026-10-22) | intermediate | EXCELLENT | Why 4.x does not bind to 3.x, which hardware is dropped, and when not to upgrade | The SPI section predates Betaflight 2026.6; read it with R5 |
| R4 | ExpressLRS 4.0.0 release notes — ExpressLRS project | https://github.com/ExpressLRS/ExpressLRS/releases | official docs | 2026-02-06 | deep | GOOD | Primary statement of the incompatibility and the STM32 removal | Written for experienced users; not a tutorial |
| R5 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09-01 (upd. 2026-10-17) | intermediate | GOOD | The SPI ELRS 4 support that matters for EMAX-style whoops | Does not explain the USE_ELRSV4 build option; check R4 and the Betaflight release notes |
| R6 | Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang | https://oscarliang.com/betafpv-aquila20/ | review | 2025-11-23 (upd. 2026-10-22) | beginner | EXCELLENT | An honest look at what an RTF kit gives and withholds (no Betaflight, proprietary batteries, basic radio) | US-sourced; no India stock or price |
| R7 | Review: BetaFPV LiteRadio 4 — Oscar Liang | https://oscarliang.com/betafpv-literadio-4/ | review | 2025-11-16 (upd. 2026-08-02) | beginner | GOOD | Why kit "gamepad" radios are limiting | Does not address ELRS 4 |
| R8 | Review: BetaFPV Meteor75 Pro II with DJI O4 Wide — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-dji-o4-wide/ | review | 2026-07-25 (upd. 2026-10-20) | beginner–intermediate | GOOD | Measured weights by battery and real flight times for the reference O4 whoop | 1S O4 whoops are power-hungry; review is US-sourced |
| R9 | Review: BetaFPV Meteor75 Pro P1 (ArtLynk) — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-p1/ | review | 2026-05-23 (upd. 2026-10-17) | intermediate | GOOD | ArtLynk latency, range and firmware-pairing pitfalls | ArtLynk firmware is changing fast |
| R10 | Review: DJI O4 Wide Air Unit — Oscar Liang | https://oscarliang.com/dji-o4-wide-air-unit/ | review | 2026-07-23 (upd. 2026-10-23) | intermediate | GOOD | What changed from the O4, the weight penalty, and the O4's production status | Builder-focused |
| R11 | DJI O4 Air Unit Series — Specs — DJI | https://www.dji.com/global/o4-air-unit/specs | official docs | undated (accessed 2026-11-15) | deep | GOOD | Primary weights, fields of view and goggle compatibility for O4, O4 Wide and O4 Pro | Spec sheet only; no buying advice |
| R12 | Review: DeepSpace Seeker3 3-inch — Oscar Liang | https://oscarliang.com/deepspace-seeker3/ | review | 2025-11-05 (upd. 2026-10-23) | intermediate | GOOD | How battery choice decides whether a 3-inch quad is under 250 g | Beyond a first-week beginner; US-sourced |
| R13 | Review: BetaFPV Air65 II — Oscar Liang | https://oscarliang.com/betafpv-air65-ii/ | review | 2026-02-01 (upd. 2026-10-23) | beginner–intermediate | GOOD | Detailed specs, firmware versions as shipped, and real flight time of the current reference analog whoop | Racing-oriented in places |
| R14 | Review: BetaFPV Meteor75 Pro II (analog) — Oscar Liang | https://oscarliang.com/betafpv-meteor75-pro-ii-analog/ | review | 2026-10-09 | beginner–intermediate | GOOD | An outdoor-capable 1S analog whoop; how weak batteries limit it | Flight times are for aggressive flying |
| R15 | BetaFPV Aquila20 FPV Kit product page — BetaFPV | https://betafpv.com/products/aquila20-fpv-kit | manufacturer page | live (accessed 2026-11-15) | beginner | GOOD (for specs only) | What is in the box, plus the official specs | Marketing copy; read R6 for the critique |

**Is existing material good enough?** For **product-level knowledge** (which whoop flies well, measured weights and flight times, how ELRS 4 broke compatibility), Oscar Liang's 2026 articles are excellent and current, and the teachers should **link** to R1–R3, R6 and R8 rather than rewrite them. **No existing source answers the India questions**: what is actually in stock in India, at what ₹ price, with what warranty and with which batteries, or that most models must be imported. None ties ELRS-version compatibility to specific products, as Table C does. None warns, in one place, about kits with FrSky or proprietary radios that are still sold. **Build our own** for three things: the India availability and ₹ table (refreshed on each update), the "Will it bind?" checker, and a short "kit radio trap" explainer. Link out for the reviews.


## brand-landscape-reviews — Brands and reputations, fairly sourced

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Which FPV System Should You Buy in 2026? — Oscar Liang | https://oscarliang.com/fpv-system/ | article | 2026-10-22 | beginner–intermediate | EXCELLENT | Clear comparison of DJI, Walksnail, HDZero, Ascent, ArtLynk with prices and latency | US-dollar prices; affiliate links |
| R2 | LiPo Battery Guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | updated 2025 | beginner | GOOD | Brand shortlist, C-rating caution, charging basics | Affiliate; no India sellers |
| R3 | GNB 6S LiHV and LiPo testing — Oscar Liang | https://oscarliang.com/gnb-6s-lihv-lipo-batteries/ | test review | 2024-12-18 | intermediate | GOOD | Real measured capacity and sag | Six packs only |
| R4 | Choose a LiPo Charger — Oscar Liang | https://oscarliang.com/choose-lipo-battery-charger-power-supply/ | article | 2026 | beginner | GOOD | Current charger picks | Not India-specific |
| R5 | DJI After-Sales Policies | https://www.dji.com/global/service/policy | policy | live | intermediate | GOOD | What DJI warranty covers | Dense legal text |

**Verdict:** Existing material is good for *system and product comparison* (link to R1–R4). It is **not** good for "brand reputation in India", for a bias-reading lesson, or for India service presence, and no source we found ranks counterfeit risk by brand in India. Build our own: the bias checklist, the battery honesty calculator and an India service-presence table.


## buying-abroad-friend-import — What a friend abroad can and cannot bring: Baggage Rules 2026, the FCC action and where to shop

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Customs Baggage (Declaration and Processing) Regulations, 2026, with the CBD-I form — CBIC | https://www.indiabudget.gov.in/doc/cen/cus1526.pdf | official PDF | 2026-02-01 | intermediate | EXCELLENT (for one thing) | Page 7: the arrival form that asks "Drones Yes/No" and sends any "Yes" to the Red Channel; the allowance table on pp. 8–9 | Legal drafting; no duty rate; nothing on FPV parts |
| R2 | Baggage Rules, 2026 — CBIC (Notification 14/2026-Customs (N.T.)) | https://www.indiabudget.gov.in/doc/cen/cus1426.pdf | official PDF | 2026-02-01 | deep | GOOD | Rule 5 (allowances, no pooling, laptop) and the definitions of resident and tourist | Dense; silent on prohibitions and on the duty rate |
| R3 | Circular 04/2026-Customs, "Guidelines for uniform implementation of Baggage Rules, 2026" — CBIC | https://taxinformation.cbic.gov.in/ (Customs › Circulars › 2026 › 04/2026) | official circular | 2026-02-01 | intermediate | GOOD | Paras (v)–(vi): prohibited goods are not bona fide baggage; detention receipts; commercial quantities | Hard to find on a JavaScript portal; no FPV examples |
| R4 | "Baggage Rules 2026: Key Provisions, Allowances & Duty-Free Limits Explained" — SCC Online Blog | https://www.scconline.com/blog/post/2026/02/04/customs-baggage-rules-2026-explained/ | article | 2026-02-04 | beginner | GOOD (with a warning) | Fastest plain-English tour of the 2026 Rules | Calls Annexure-I items "prohibited" (they are only excluded from the allowance); no duty rate; nothing on drones |
| R5 | "Import & Export Regulations for Drones in India" — Sigma Chambers | https://www.sigmachambers.in/post/import-export-regulations-for-drones-in-india | law-firm article | 2026-06-03 | intermediate | GOOD | The DGFT prohibition, the "Free" components line, enforcement examples | Written for businesses; repeats an outdated "Form UA-8" line; nothing on allowances |
| R6 | "DJI drone ban has started in the US, but it won't happen overnight" — DroneDJ | https://dronedj.com/2025/12/22/dji-drone-us-fcc-ban/ | article | 2025-12-22 | beginner | GOOD | Clear account of what the 22 Dec 2025 listing does and doesn't do | US-centric; superseded on exemptions (see R7) |
| R7 | "FCC could ban sales of more foreign drones" — DroneDJ | https://dronedj.com/2026/07/22/fcc-foreign-drone-ban-new/ | article | 2026-07-22 | beginner | GOOD | The 2028 extension and the military-grade proposal in plain English | US-centric; status after October needs re-checking |
| R8 | FCC Public Notice DA 26-761 (Covered List entry, July 2026) — FCC | https://docs.fcc.gov/public/attachments/DA-26-761A1.txt | official notice | 2026-07-21 | deep | GOOD | The authoritative current wording of the UAS entry and its four exemptions | Legal text; no consumer guidance |
| R9 | "DJI O4 Wide Air Unit Brings 159-Degree FPV Vision, But Skips The US Market Entirely" — DroneXL | https://dronexl.co/2026/06/30/dji-o4-wide-air-unit-skips-us-market/ | article | 2026-06-30 | beginner | GOOD (opinionated) | A concrete FPV example of what the FCC listing means at the shop | Strong editorial stance; one product |
| R10 | "FCC Issues Exemptions, Clarifications for Sweeping Prohibition of Foreign-Made Drones" — Wiley | https://www.wiley.law/alert-FCC-Issues-Exemptions-Clarifications-for-Sweeping-Prohibition-of-Foreign-Made-Drones | law-firm alert | 2026-01-12 | intermediate | OUTDATED on dates | How the Covered List mechanism and Conditional Approvals work | Says exemptions end 1 Jan 2027 (now 2028) |
| R11 | Tourist Refund Scheme — IRAS (Singapore) | https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/consumers/tourist-refund-scheme | official page | live (2026-11) | beginner | EXCELLENT | Exact refund conditions for a friend shopping in Singapore | Singapore only |
| R12 | Tax on shopping: Tax-free shopping — GOV.UK | https://www.gov.uk/tax-on-shopping/taxfree-shopping | official page | live | beginner | EXCELLENT | Why a London purchase carried home gets no VAT back | UK only |
| R13 | VAT (consumers): VAT refunds for non-EU residents — Your Europe (EU) | https://europa.eu/youreurope/citizens/consumers/shopping/vat/index_en.htm | official page | live | beginner | GOOD | The 3-month rule for VAT refunds | Procedures vary by country |
| R14 | DJI After-Sales Service Policies — DJI | https://www.dji.com/global/service/policy | official policy | live | intermediate | GOOD | "DJI does not provide global warranty" | Long; region-specific parts need care |
| R15 | "Travelling with FPV Drone - My Portable Setup with Charging and Field Repair Kit" — Oscar Liang | https://oscarliang.com/fpv-drone-travel-setup/ | article | 2023-08 (updated) | beginner | GOOD (dated) | Packing a compact kit; USB-C PD and DC charging on the road | 2023 gear; not India-specific; contains affiliate links; nothing on customs |

**Is existing material good enough? No: we must build the core page ourselves.**

- **We found no beginner-friendly, India-specific page** that tells a friend abroad what they may carry
  for an FPV hobbyist. (Discovery was limited this session because web search was unavailable.) None of
  the pages we opened joins the DGFT drone prohibition to the Baggage Rules 2026, gives the current 35%
  rate, or names the kit and toy grey zones.
- **The official texts are authoritative but dense.** R1–R3 are worth linking for the CBD-I drone question
  and the allowance table.
- **Secondary explainers are partial or carry errors.** R4 mislabels Annexure-I, R5 has an outdated
  form reference, and R10's dates are out of date.
- **Link out for:**
  - the US FCC story (R6, R7 and R9, with R8 as the primary text);
  - tourist tax refunds (R11–R13);
  - DJI's warranty policy (R14).
- **Build:** the safe/risky/prohibited checklist, the duty calculator, the path-by-path shopping list,
  the friend's checklist and the country comparison.


## charging-and-lipo-safety-india — Charging and living safely with LiPos in an Indian home

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Use LiPo Batteries for FPV Drones: Beginner's Guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11-03 | beginner | EXCELLENT | The core habits: 1C, balance charging, storage voltage, containers, crash inspection, retirement, disposal basics | Affiliate links; not India-aware; brief on fire response and disposal |
| R2 | Choosing the Best LiPo Battery Charger and Power Supply — Oscar Liang | https://oscarliang.com/choose-lipo-battery-charger-power-supply/ | article | 2025-07 (modified 2026-10) | beginner–intermediate | GOOD | Wattage maths, AC vs DC, PSU sizing, charger modes | Product picks with affiliate links; USD; no Indian mains or BIS context |
| R3 | FPV Shopping List: Charging — Joshua Bardwell (FPV Know-It-All) | https://www.fpvknowitall.com/fpv-shopping-list-charging/ | article (product list) | modified 2026-11-03 | beginner–intermediate | GOOD | Why built-in supplies are weaker than ratings; current charger landscape | US-centric; affiliate; includes brand opinions (out of scope here) |
| R4 | Mastering LiPo Parallel Charging — Oscar Liang | https://oscarliang.com/parallel-charging-multiple-lipo/ | article | 2023-04 | intermediate | GOOD | The parallel-charging rules, read *after* the first months | Not for day one; containment claims uncited |
| R5 | When to Retire/Dispose LiPo Battery — Oscar Liang | https://oscarliang.com/when-retire-lipo-battery/ | article | 2020 (revised 2023-02) | beginner–intermediate | GOOD | Warning signs, IR tracking, "if you ask, the answer is no" | Swelling chemistry simplified; IR thresholds are one reviewer's rule of thumb |
| R6 | How to Safely Dispose LiPo Batteries — Oscar Liang | https://oscarliang.com/dispose-lipo-battery-safely/ | article | 2023-02 | beginner | OUTDATED | Why saltwater is a poor method | DIY discharge to 0 V; no Indian legal route; superseded in tone by R1 (2026) |
| R7 | Field charging — Oscar Liang | https://oscarliang.com/field-charging/ | article | 2023-02 | intermediate | GOOD | Field LiPo as source; why not the car battery | No USB-C PD or power banks; not India-aware |
| R8 | E-bikes and e-scooters fire safety advice (charging, warning signs, fire, heat and rain, buying safe) — London Fire Brigade | https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/how-to-charge-e-bikes-and-e-scooters-safely/ | official guidance | current (undated) | beginner | EXCELLENT | The household habits and fire response, from a fire service | E-bike framing; UK number (999); no Indian context |
| R9 | BU-702, BU-808, BU-410, BU-304a — Battery University | https://batteryuniversity.com/article/bu-702-how-to-store-batteries | articles | 2021–2023 | deep | GOOD | The science behind storage voltage, heat, charge temperatures, fire behaviour | Not hobby-specific; dense; some pages dated 2021 |
| R10 | Guidelines for Collection, Handling, Storage and Transportation of Waste Batteries — CPCB | https://eprbattery.cpcb.gov.in/upload/adminDoc/Guidelines%20for%20Collectio,%20Handling,%20Storage%20and%20Transportation%20of%20Waste%20Batteries.pdf | official PDF | 2026-07 | deep | GOOD | India's official picture of take-back, drop points, safe storage of damaged batteries | Written for facilities, not consumers |
| R11 | Battery Waste Management Rules 2022 and CPCB FAQs | https://eprbattery.cpcb.gov.in/upload/adminDoc/Battery-WasteManagementRules-2022.pdf | statute | 2022-08 (amended to 2025-02) | deep | GOOD | Rule 5 consumer duty; definitions | Legal text; not beginner-friendly |
| R12 | Scheme II (Registration Scheme) product list — BIS; BIS Care app | https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en | official list / app | 2026-10-26 | intermediate | GOOD | Which products need CRS; how to verify an R-number | No explanation of what CRS does not cover |
| R13 | DJI Neo 2 User Manual and Safety Guidelines; Avata 2 specs — DJI | https://www.dji.com/neo-2/downloads | manuals | 2025-12 / 2026-01 | beginner | GOOD | Smart-battery storage, charging temperatures, hub wattage | DJI-specific |
| R14 | ISDT 608AC manual; ToolkitRC M7AC manual | https://www.isdt.co/down/pdf/608AC.pdf | manuals | undated / 2022 | beginner | GOOD | Supervision rules, input limits, input-voltage cut-off | Dry; translation quirks (ISDT AC input range) |
| R15 | Used Lithium-Ion Batteries — US EPA | https://www.epa.gov/recycle/used-lithium-ion-batteries | official guidance | 2026-03-20 | beginner | GOOD | Why not to bin; tape and bag | US routes only |
| R16 | Toxic fluoride gas emissions from lithium-ion battery fires — Larsson et al., Scientific Reports | https://pmc.ncbi.nlm.nih.gov/articles/PMC5577247/ | paper | 2017-08 | deep | GOOD | Why the smoke is dangerous; state-of-charge effect | Cell-level lab tests; not hobby packs |

**Link or build?** For the generic charging habits, existing material is good enough: link R1 (Oscar Liang's November 2026 guide) and R8 (LFB) and tell the learner to read them. Use R2 or R3 when choosing a charger, and R4 only after the first months. For everything that makes this topic Indian, no good material was found: where to charge and store in a small Indian flat, summer heat and monsoon storage, inverters, UPS units and power cuts, RCCBs and Indian sockets, BIS CRS marks and how to verify them, BWMR 2022 disposal routes, and field-charging energy budgets with USB-C PD power banks and cars. Teachers must **build** those, plus the checklist card, the fire-response card with 112, and the calculators in section 8. Caveat: the shared web-search budget ran out early in this session, so Indian-language and Indian YouTube resources were not surveyed (open question 10).


## cinematic-shot-craft — Cinematic FPV shot craft: shots, smooth flying, scouting and one-take planning

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Make Your FPV Drone Videos Look Cinematic — Oscar Liang | https://oscarliang.com/cinematic-fpv-drone-video/ | article + example videos | 2024-10-01 | beginner–intermediate | GOOD | The best single overview of what "cinematic" means: smoothness, scouting the line, proximity, a subject, golden hour | No step-by-step shot technique, no legal or India content; camera-settings parts belong to another topic; affiliate links |
| R2 | What's the Best Camera Angle for an FPV Drone? — Oscar Liang | https://oscarliang.com/camera-angle/ | article | 2026-01-13 | beginner | EXCELLENT | Uptilt ranges; matching angle to speed; why a higher angle can be smoother | No diagram or numbers linking angle to speed |
| R3 | FPV Drone Rates and Expo Explained — Oscar Liang | https://oscarliang.com/rates/ | article | 2026-07 (updated) | beginner–intermediate | EXCELLENT | Cinematic Actual-rate ranges; "don't change your rates"; "slow rates are not always beginner friendly" | Betaflight only; no DJI Manual-mode equivalent |
| R4 | How to Setup Throttle Mid & Throttle Expo in Betaflight — Oscar Liang | https://oscarliang.com/throttle-mid-expo/ | article | 2026-02-28 | intermediate | EXCELLENT | Hover Point method (Betaflight 2025.12+) for smooth altitude control | Needs 2025.12+ firmware; contradicts the 2025 throttle-scale advice (R5) |
| R5 | How To Slow Down FPV Drone Using Throttle Scale — Oscar Liang | https://oscarliang.com/throttle-scale/ | article | 2025-06-18 | beginner | GOOD | SCALE versus CLIP for tight spaces; per-profile throttle limits | Its advice against throttle expo is superseded by R4 |
| R6 | Best Cinewhoops in 2026 — Oscar Liang | https://oscarliang.com/cinewhoop/ | article | 2026-10-25 | beginner–intermediate | GOOD | Choosing a cinewhoop size; 10–20° camera; Acro versus Angle on cinewhoops | Product list with affiliate links; US availability; no ₹ prices |
| R7 | DJI Avata 2 vs. 5-Inch FPV Drones — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article + video | 2025-05-18 | beginner | GOOD | Which shots each drone class can do (dives, wind, chases, gimbal tilt) | Indian availability not covered (see `goggle-drones-and-dji-route`) |
| R8 | Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | revised 2020-05 | beginner | GOOD (dated) | The orbit, figure-8, gap and "flow" drills behind every cinematic shot | 2020 framing; its rate examples predate current advice |
| R9 | What's Propwash in FPV Drone Flying — Oscar Liang | https://oscarliang.com/propwash/ | article | 2024-08-03 | intermediate | GOOD | Why dives and turnarounds shake footage; the forward-pitch technique | Mostly about tuning |
| R10 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07-01 | intermediate–deep | GOOD | Scouting blind spots; wind and battery planning; spotters | Not for beginners; generic legal advice |
| R11 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08-29 | beginner | GOOD | Which simulator suits cinematic flying (TRYP), chase scenarios, editors | Mislabels FlowState as cinematic; US prices |
| R12 | Rate Calculator — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/Rate-Calculator | docs | current (2026 site) | intermediate | GOOD | Official rate ranges; "flatter centre for cinematic"; links to visualisers | Terse |
| R13 | Feed Forward 2.0 — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/Feed-Forward-2-0 | docs | 4.2 era | deep | OUTDATED (parameter names) | The principle that feedforward works against cinematic smoothness | Old names; not for beginners |
| R14 | DJI Avata 2 User Manual v1.0 — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | PDF manual | 2025-01 | beginner | EXCELLENT (DJI route) | Modes, gimbal behaviour by mode, Easy ACRO limits, filming tips, braking distances | Product-specific; Indian status in `goggle-drones-and-dji-route` |
| R15 | DJI Avata 2 tutorials: "Easy ACRO" and "Flying in Manual Mode" — DJI | https://www.dji.com/global/avata-2/video | official videos | 2024-04-11 | beginner | GOOD | Official how-to for assisted tricks and Manual mode | Promotional tone; no shot planning |
| R16 | DJI Neo 2 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | PDF manual | 2025-12 | beginner | GOOD | QuickShots and Cruise Control, and their safety limits | Product-specific |
| R17 | What FPV Drones Used at Winter Olympics for those Cinematic Shots? — Oscar Liang | https://oscarliang.com/fpv-drone-winter-olympics/ | article | 2026-02-16 | beginner | GOOD | How professionals match drone class to shot; separate broadcast links | Parts lists are the author's "best guess" |
| R18 | Golden Hour Cliffside FPV Cruise — Oscar FPV (YouTube; established creator) | https://www.youtube.com/watch?v=7jCtL_MSHAc | video (example footage) | 2023-03-17 | all | GOOD (inspiration) | What slow golden-hour cruising looks like | Flown near spectators abroad, which would be a legal and safety flag in India; no tutorial content |

**Is existing material good enough?** Partly.

- **Link out** for settings and principles: R2 (camera angle), R3 (rates), R4 (throttle), R1
  (overview), R6 (cinewhoops) and the DJI manuals (R14, R16). These are current (2024–2026), accurate
  and beginner-readable.
- **Build our own** for four things nothing found covers:
  1. a **shot catalogue** with skill levels, modes, legal flags and simulator drills;
  2. a **beginner-safe shot ladder**;
  3. an **India overlay**: short golden window, northern fog and smog, crowds, police orders,
     ASI and temple rules, weddings;
  4. a **one-take and scouting planner** with a battery budget and permission timeline.
- **Build a short "uptilt versus speed" explainer.** No source opened explains it numerically.

No professional one-take case study, Joshua Bardwell or other creator tutorial, or Indian cinematic
FPV creator could be verified this session (§10). A follow-up search may find linkable ones.


## crashes-maintenance-repair — Crashes, maintenance and repairs: keeping a quad flying

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Setup Betaflight Turtle Mode — Oscar Liang | https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/ | article | 2026-03 | beginner | EXCELLENT | The only beginner guide updated for 2025.12 crash flip: DShot, arm angle 180°, OSD arrow, `crashflip_rate`, auto-rearm risk | Affiliate links; one wrong reader comment about a rename |
| R2 | How to Use LiPo Batteries (beginner's guide) — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11 | beginner | EXCELLENT | "Inspect your batteries after crashes" and retirement criteria | Not India-specific (heat, disposal) |
| R3 | When to Retire/Dispose LiPo Battery — Oscar Liang | https://oscarliang.com/when-retire-lipo-battery/ | article | 2020-02 | intermediate | GOOD | IR thresholds, swelling causes, why to label and date packs | Older, but the chemistry is stable |
| R4 | Waterproofing FPV Drone Electronics — Oscar Liang | https://oscarliang.com/waterproofing-drone-electronics/ | article | 2023-05 | beginner | EXCELLENT | Conformal coating step by step, what not to coat, what to do after a water crash | Product links US/Amazon |
| R5 | Mini Quad Crashed into Sea — Oscar Liang | https://oscarliang.com/quadcopter-crash-into-water/ | article | 2018-09 | beginner | GOOD | A real saltwater crash: what died, what survived, the cleaning steps | Old, but the physics and chemistry are unchanged |
| R6 | Preparing for FPV Session: Checklist — Oscar Liang | https://oscarliang.com/fpv-drone-pre-flight-checklist/ | article | 2024-04 | beginner | GOOD | Pre-flight checks, the field tools-and-spares list, new-build checks (continuity, smoke stopper) | No ₹ or India notes |
| R7 | FPV Shopping List: Must-Have Tools / Supplies — Joshua Bardwell | https://www.fpvknowitall.com/ultimate-fpv-shopping-list-tools/ | curated list | updated 2026-11-12 | beginner–intermediate | GOOD | Current tool and consumable picks (portable irons, multimeters, conformal coating, tapes) | US-centric, affiliate links, no ₹ |
| R8 | The Field Kit That Saved Our Flying Sessions — Unmanned Tech (UK shop and workshop) | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-field-repair-kit-what-to-bring-flying-field | article | 2026-05 | beginner | GOOD | Repair-shop view of what actually breaks and what to carry | Retailer links; UK prices |
| R9 | Build a Smoke Stopper / Vifly ShortSaver review — Oscar Liang | https://oscarliang.com/smoke-stopper/ | article | 2018 / 2020 | beginner | GOOD | Why and how to make a protected first power-up after a repair | Bulb design limited to 3S |
| R10 | How to Use Threadlock — Oscar Liang | https://oscarliang.com/threadlock/ | article | 2023-08 | beginner | GOOD | Where threadlocker goes, and never on plastic | — |
| R11 | How to Clean FPV Drone Motors — MEPS King | https://www.mepsking.com/blog/how-to-clean-fpv-bldc-motors.html | article | 2025-11 (mod. 2026-07) | beginner | GOOD (with caveat) | Cleaning frequencies by environment; sand and salt procedures | Contradictory oiling advice; manufacturer blog |
| R12 | DJI O4 Air Unit FAQ — DJI | https://www.dji.com/global/o4-air-unit/faq | official FAQ | current | intermediate | GOOD | Which modules you may replace; ground-standby heat limits; cable handling | Brief; no tutorials linked in text |
| R13 | DJI After-Sales Service Policies — DJI | https://www.dji.com/global/service/policy | official policy | current | intermediate | GOOD (read before opening anything DJI) | Warranty exclusions and data and flight-log requirements | Global text; India specifics elsewhere |
| R14 | Fixing a Water Damaged Drone — heliguy | https://heliguy.com/blogs/posts/fixing-water-damaged-drone-repair-waterproofing | article | undated (© 2025) | beginner | GOOD | DJI-owner perspective: don't wade in, don't open in warranty, why repair can cost more than replacement | UK, Phantom-era examples |
| R15 | TGSPDCL / MSEDCL kite-safety advisories (press reports) | https://www.siasat.com/be-safe-while-flying-kites-tgspdcl-cautions-for-safe-sankranti-in-telangana-3163562/ | news | 2025-01 | beginner | GOOD | The Indian power-line rule in the utility's own words | About kites, not drones; the learner must make the transfer |
| R16 | FPV Drone Maintenance And Repairs: A Simple Guide — insideFPV (Bengaluru) | https://insidefpv.com/blogs/blogs/fpv-drone-maintenance-and-repairs-a-simple-guide | article | 2024-10 | beginner | AVOID | — | Generic; suggests regular bearing lubrication (contradicted by [S50]); no Indian specifics despite an Indian publisher |
| R17 | Betaflight source / release notes — Betaflight project | https://github.com/betaflight/betaflight/releases | official | 2026-09 | deep | GOOD (for the curious) | Authoritative parameter names and defaults | Not beginner material |

**Link or build?** Link out for the mechanics where excellent current material exists: turtle mode (R1), post-crash battery checks (R2, R3), conformal coating and water recovery (R4, R5), checklists and tools (R6, R7, R9, R10). Build our own material for what no one covers for an Indian beginner:

1. **The recover-or-abandon decision tree** (power lines, railway OHE, wells, roofs, monsoon snakes, dogs, crops and private land, glaciers, plus Rule 30 reporting): nothing comparable exists.
2. **A ₹-priced field kit and home spares kit by class**, with a crash-budget estimator.
3. **A maintenance calendar tuned to Indian heat, monsoon and coast.**
4. **A plain-language DIY-versus-DJI-service guide** that respects warranty, region-locked Care Refresh and the Indian service reality (with goggle-drones-and-dji-route).


## drone-sectors-and-india-ecosystem — Who flies drones and why: sectors worldwide and India's drone ecosystem in 2026

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | India's Drone Ecosystem: From Policy to Public Service Transformation — PIB | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | article (official backgrounder) | 2026-02-17 | beginner | GOOD | Official one-stop picture of where India uses drones, with headline numbers | Promotional tone; numbers superseded (see R2); no hobby angle; defence lines are government claims |
| R2 | Skill Development & IT Division ("Current Status") — Ministry of Civil Aviation | https://www.civilaviation.gov.in/sdit-section | official page | updated 2026-10-22 | beginner | GOOD | Latest official counts of UINs, RPCs, RPTOs and type-certified models in one line | Terse; check the date stamp each visit |
| R3 | SOP for public sensitisation on safe and legal use of drones — DGCA | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf | docs (3-page PDF) | 2026-01 | beginner | GOOD | The official "common violations" and consequences list: what an officer may check | Compliance tone; simplifies (no nano or model-drone nuance); nothing FPV-specific |
| R4 | Timeline of Key Drone Regulatory and Industry Developments in India — Sigma Chambers | https://www.sigmachambers.in/post/timeline-of-key-drone-regulatory-and-industry-developments-in-india | article (timeline) | marked updated 2025-11-14; entries to May 2026 | intermediate | GOOD | Dated list of rules, bans and industry milestones, 2014–2026 | Law-firm lens; dense; some bans are media reports without documents |
| R5 | Drone Law Brief, Sept–Oct 2026 (monthly series) — Sigma Chambers | https://www.sigmachambers.in/post/drone-law-brief-september-october-2026 | newsletter | 2026-11-11 | deep | GOOD | Following what changed each month in India and abroad | Long; legal and industry focus; not for beginners |
| R6 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07-07 | beginner | GOOD | FPV vs camera vs toy drones, and FPV size classes | Covers no commercial sectors; not India-specific |
| R7 | Cinewhoop guide — Oscar Liang | https://oscarliang.com/cinewhoop/ | article | 2026-10-25 | beginner–intermediate | GOOD | The professional-filming end of FPV and why ducts allow close flying | Product-heavy; not India-specific |
| R8 | Race Class Specifications — MultiGP | https://www.multigp.com/class-specifications/ | official rules | 2026 season | intermediate | GOOD | What "racing drone" means in size and weight | US league; India's scene not covered |
| R9 | Package Delivery by Drone — FAA | https://www.faa.gov/uas/advanced_operations/package_delivery_drone | official page | updated 2026-09-03 | intermediate | GOOD | How delivery is certified like an airline; who is approved | US only |
| R10 | ICMR drone TB-sample study — PIB | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2285227 | article (press release) | 2026-07-16 | beginner | GOOD | A concrete, measured Indian delivery use case | One district; read with DGCA's BVLOS notice |
| R11 | Aerial Filming — India Cine Hub (Ministry of I&B) | https://indiacinehub.gov.in/permission/aerial-filming | official page | 2026 | beginner | GOOD | How film shoots seek drone permission (apply ≥2 months ahead) | Written for productions, not hobbyists |
| R12 | Different Types of Drones and Uses — HoverAir (brand blog) | https://hoverair.com/blogs/guide/drone-types-and-uses-2026 | article | 2026-03-24 | beginner | AVOID | Broad taxonomy | Marketing for the brand's products; US and EU rules; no India; no light shows or education |
| R13 | Is the Drone Hobby Dying, Surviving, or Thriving? — DroneXL contributor | https://dronexl.co/2026/03/12/is-the-drone-hobby-dying/ | article (opinion) | 2026-03-12 | beginner | AVOID | One flyer's mood about the hobby | No data; US-centric |

**Link or build?** Build. No existing resource gives a beginner in India one current map of drone sectors with
weights, endurance, prices, operators, Indian rules and what each means for an FPV hobbyist. We found nothing that
explains how police and the public read a person in goggles after May 2025. We should build both: Table 4.1 as an
interactive map, and §3.7 as a short explainer. Link out for the official numbers (R2, with R1 as background), the
official violations list (R3), the FPV corner (R6, R7) and racing classes (R8). Offer R4 and R5 as "follow the news"
links for advanced readers, and avoid brand blogs and opinion pieces (R12, R13).


## drone-taxonomy — The drone map: definitions, classification axes and where FPV sits

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones | article | 2025-07-07 | beginner | GOOD | Plain-English split into FPV, camera and toy drones, with size table | No India law; consumer-only; has affiliate links |
| R2 | FPV Drone Guide (beginner) — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | updated 2025-26 (undated on page) | beginner | GOOD | Size classes, FPV systems, acro, simulator-first advice | Gear and links lean US/global; check India availability |
| R3 | Introduction to RPAS — SKYbrary | https://skybrary.aero/articles/introduction-remotely-piloted-aircraft-systems-rpas | article | 2026-10-28 | intermediate | GOOD | Quotes ICAO definitions (RPA, RPAS, UA, UAS) | Aviation-safety audience; not for hobby |
| R4 | The Drone Rules, 2021 — Government of India (copy on thc.nic.in) | https://www.thc.nic.in/Central%20Governmental%20Rules/Drone%20Rules,%202021.pdf | primary law | 2021-08 | deep | EXCELLENT for definitions | Rule 2 definitions, Rule 4 categories, Rule 5 weight classes | Legal prose; amended 2022 and 2023 |
| R5 | History of drones — DroneXL | https://dronexl.co/guides/history-of-drones/ | article | 2025-26 | beginner | GOOD | Narrative from 1917 to DJI Phantom | US-centric; little on FPV or India |
| R6 | India's Drone Ecosystem (PIB backgrounder) | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | government explainer | 2026-02 | beginner | GOOD | eGCA move, GST 5%, registration counts, rules changes | Government view; no hobby/FPV content |

**Verdict:** Existing material is good enough to link for (a) the consumer split between FPV, camera and toy drones (R1, R2), (b) ICAO terminology (R3), (c) Indian definitions and classes (R4) and (d) history (R5). We must build our own for: the eight-axis "you are here" map, the India-specific overlay placing FPV on every axis, the weight-class calculator, and the airframe trade-off explainer. I found no beginner material that does the axis framework or the India weight-class arithmetic.


## editing-colour-music — From footage to film in India: editing tools, grading, music licensing and time

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | DaVinci Resolve training (videos) and The Beginner's Guide to DaVinci Resolve 20 — Blackmagic Design | https://www.blackmagicdesign.com/products/davinciresolve/training | course + PDF book (643 pages) + videos | 2025 book; page current 2026-11 | beginner | EXCELLENT | The official, free, project-based course: editing, colour (copying grades, LUTs), audio, vertical timelines, delivery, project backups; ~75 min per lesson | Written for Resolve 20 (current is 21.2); long; not about FPV or India; the 43 MB download is heavy on mobile data |
| R2 | How to Color Grade Cinematic FPV Drone Videos — Oscar Liang | https://oscarliang.com/color-grade-fpv-videos/ | article + videos | 2023-05, updated 2024-04 | beginner | GOOD | FPV-specific correction-then-grade order, waveform and parade, curves, proxies, 4K export at 65 Mbps | Written for the O3 and GoPro; its LUT tip is for O3, not O4 D-Log M; affiliate links |
| R3 | How to Use DaVinci Resolve — The Best Video Editor for FPV — Oscar Liang | https://oscarliang.com/how-to-use-davinci-resolve/ | article | 2022-05 | beginner | OUTDATED | A gentle tour of Resolve's pages and his everyday FPV workflow | Written for Resolve 17; its hardware advice is from 2022 |
| R4 | Sound Design for Cinematic FPV Drone Videos — Oscar Liang | https://oscarliang.com/sound-design-cinematic-fpv-videos/ | article | 2023-01 | beginner | GOOD | Diegetic and non-diegetic sound, whooshes, mixing levels | Short; no licensing detail |
| R5 | How to Make Your FPV Drone Videos Look Cinematic — Oscar Liang | https://oscarliang.com/cinematic-fpv-drone-video/ | article + videos | 2024-10 | beginner | GOOD | The big picture: planning, golden hour, low sharpening, grading and sound | Mostly about flying and shooting (cinematic-shot-craft's territory) |
| R6 | Learn about copyright claims — YouTube Help | https://support.google.com/youtube/answer/6013276 | docs | current (mentions Dec 2025 changes) | beginner | EXCELLENT | What claims do, the 1–3-minute Shorts block, erase or replace song, disputes | Not India-specific |
| R7 | Understand three-minute YouTube Shorts — YouTube Help | https://support.google.com/youtube/answer/15424877 | docs | current | beginner | EXCELLENT | What counts as a Short; the 90/60/30-second music limits; blocking | — |
| R8 | Use music and sound effects from the Audio Library — YouTube Help | https://support.google.com/youtube/answer/3376882 | docs | current | beginner | EXCELLENT | Finding claim-safe music; Creative Commons attribution | Does not cover use outside YouTube |
| R9 | Fair use on YouTube — YouTube Help | https://support.google.com/youtube/answer/9783148 | docs | current | beginner | EXCELLENT | Busts the "credit", "disclaimer" and "few seconds" myths | Explains US law; Indian fair dealing is narrower (see §3.5) |
| R10 | YouTube recommended upload encoding settings — YouTube Help | https://support.google.com/youtube/answer/1722171 | docs | current | intermediate | EXCELLENT | Exact bitrates, codecs and colour space for uploads | A reference table, not a tutorial |
| R11 | Access to the licensed music library on Instagram — Instagram Help; and Meta Music Guidelines | https://www.facebook.com/help/instagram/402084904469945 ; https://www.facebook.com/legal/music_guidelines | docs | 2024-03 (guidelines) | beginner | GOOD | Who can use Instagram's library; Sound Collection; why music gets muted | Brief; no numbers; pages load poorly without JavaScript |
| R12 | Gyroflow documentation: video-editor plug-ins, exporting, colour differences | https://docs.gyroflow.xyz/app/video-editor-plugins/general-plugin-workflow | docs | updated 2026-10 | intermediate | GOOD | Plug-in versus render workflow; fixing washed-out colours; export options | Technical; assumes stabilisation basics (hd-cameras-and-stabilisation) |
| R13 | Data Backup Options — US-CERT/CISA | https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf | PDF | 2012 | beginner | GOOD | The 3-2-1 rule, with the pros and cons of each kind of medium | Old and generic; nothing about camera cards or travel |
| R14 | The Best Settings for Uploading DJI FPV Footage to Youtube — Oscar Liang | https://oscarliang.com/upload-dji-fpv-footage-youtube/ | article + test videos | 2020-07 | beginner | OUTDATED | Shows why uploading at a higher resolution beats YouTube's compression | DJI FPV v1-era footage; its bitrates predate YouTube's current table |
| R15 | DJI O4 Air Unit Series downloads (official D-Log M→Rec.709 LUT) — DJI | https://www.dji.com/global/o4-air-unit/downloads | download page | LUT v1.0, 2025-01-09 | beginner | GOOD (reference) | The correct LUT for O4 D-Log M | Not a tutorial |

**Verdict.** Link out for learning the software and for platform rules. Blackmagic's free course (R1)
is the best way to learn Resolve. YouTube's own help pages (R6–R10) explain claims, Shorts and export
settings better than any secondary source. Oscar Liang's grading and sound articles (R2, R4) add FPV
context, with the caveats noted. We must **build** our own material for six areas that have no
adequate beginner resource:
1. an India-aware guide to which editors are legal, including the CapCut facts;
2. a D-Log M quick-grade recipe for the O4 and Osmo Action 6;
3. a trip workflow with backups and rupee costs;
4. a music decision guide for India that covers film songs, Instagram account types, Shorts limits
   and library prices in rupees;
5. reel and 3-minute-film templates for FPV footage;
6. an honest editing-time and hardware budget.


## electricity-essentials — Electricity for FPV pilots: voltage, current, power, energy and sag

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Use LiPo Batteries for FPV Drones, Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11-03 | beginner | EXCELLENT | S, mAh, C rating, connectors, voltage sag, when to land | Affiliate links; no India angle; sag explained qualitatively only |
| R2 | Tutorial: How to Use a Multimeter to Test Your FPV Drone, Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09-25 | beginner | EXCELLENT | Continuity, voltage, polarity checks | Meter model links are affiliate |
| R3 | Build a Smoke Stopper, Oscar Liang | https://oscarliang.com/smoke-stopper/ | article | 2018-05-15 | beginner | GOOD | Current-limit formula and how to use it | DIY with a 12 V automotive bulb (US parts); older article |
| R4 | Why Capacitors Are Important For FPV Drones, Oscar Liang | https://oscarliang.com/capacitors-mini-quad/ | article | 2026-02-18 | beginner | GOOD | Capacitor sizing by pack voltage | Practical only, no electronics background |
| R5 | Wires and connectors guide, Oscar Liang | https://oscarliang.com/wires-connectors/ | article | undated | beginner | GOOD (ratings from tests; exceed manufacturer figures) | AWG choice, weights, connector comparison | Conflicts with [S5][S6] on XT60 rating |
| R6 | Micro battery connectors testing, Oscar Liang | https://oscarliang.com/micro-battery-connectors-testing/ | article | 2023-06-04 | beginner | GOOD | PH2.0 vs BT2.0 vs A30 vs XT30, sag evidence | One tester, one pack |
| R7 | BU-802a Rising Internal Resistance, Battery University | https://batteryuniversity.com/article/bu-802a-how-does-rising-internal-resistance-affect-performance | article | undated | intermediate | GOOD | Why internal resistance causes heat and sag | Not drone-specific |
| R8 | Ohm's Law simulation, PhET (University of Colorado) | https://phet.colorado.edu/en/simulations/ohms-law | interactive | n/a | beginner | NOT ASSESSED | A page I opened was JavaScript-only; the search listing says users can vary voltage and resistance and see current change | I could not read its content, so I only list it as a candidate |

**Verdict:** For beginners, existing material covers batteries, connectors, multimeter use and the smoke stopper well (Oscar Liang), and links are suitable. **What is missing:** one short, India-agnostic page that ties Ohm's law, power, sag and heating together *with drone numbers* (amps per class, I^2R in plugs, sag arithmetic, BEC load budget), and anything on carbon fibre conductivity and regulator rails in plain language. Build that core ourselves as a short explainer with the widgets of section 8, and link out to R1, R2 and R5 for deeper reading.


## first-build-skills-tools-and-time — Your first build: soldering, tools, wiring, first power-up and how long it takes

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Build an FPV Drone Tutorial (DJI O4 Pro Air Unit) — Oscar Liang | https://oscarliang.com/how-to-build-fpv-drone/ | article | 2026-03 (upd. 2026-10) | beginner | EXCELLENT | Complete current 5-inch build: wiring diagram, capacitor, XT60, continuity check, smoke stopper, Motors tab, receiver crossover, DJI SBUS wire | Affiliate links; US/China shops; no ₹ or India stock; DJI-route parts; says "Configurator" where Betaflight now says "App" |
| R2 | How to Build a Tiny Whoop From Scratch — Oscar Liang | https://oscarliang.com/how-to-build-tiny-whoop/ | article | 2024-10 (upd. 2026-08) | beginner | GOOD | The cheapest first build: only motor wires to solder; small-pad technique; typical slips | Parts are 2024 picks; ESC-firmware advice is beyond a beginner |
| R3 | Most FPV pilots need to watch this soldering tutorial — Joshua Bardwell | https://www.youtube.com/watch?v=GoPT69y98pY | video (50 min) | 2021-11 | beginner | EXCELLENT | Iron choice, flux, tip care, temperature, wire prep, good versus bad joints, in close-up | Product picks dated; technique is not; US links |
| R4 | A Beginner's Guide to Soldering for FPV Drones — Oscar Liang | https://oscarliang.com/soldering-guide/ | article | 2023-03 (upd. 2025-11) | beginner | GOOD | Tinning, small versus large pads, XT60 steps, cleaning, common mistakes | Temperature figures are on the high side for powerful irons |
| R5 | Adafruit Guide to Excellent Soldering: Common Problems — Adafruit | https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems | article with photos | 2012 (guide edited 2024-05) | beginner | GOOD | The clearest photo catalogue of joint faults with repair and prevention | Through-hole electronics, not FPV pads |
| R6 | How to Solder Electronics — CuriousInventor | https://www.youtube.com/watch?v=IpkkfK937mU | video (7 min) | 2015-05 | beginner | GOOD | Magnified views of how solder wets a joint; recommended by Bardwell [S66][S29] | Through-hole; old but physics-stable |
| R7 | FPV Shopping List: Must-Have Tools — Joshua Bardwell (with the Supplies page) | https://www.fpvknowitall.com/ultimate-fpv-shopping-list-tools/ | curated list | upd. 2026-11-12 | beginner | GOOD | The most current tool picks and reasons (JBC-style irons, fume note, practice boards, drivers) | US-centric, affiliate links, no ₹ or India availability |
| R8 | FPV Tools and Materials — Oscar Liang | https://oscarliang.com/fpv-tools/ | article | 2024-06 | beginner | GOOD | Essential versus nice-to-have list, hex sizes, wire gauges, IPA | Product links dated (June 2024) |
| R9 | Soldering Tools 101 — Oscar Liang | https://oscarliang.com/soldering-iron-buyers-guide/ | article | 2023-03 | beginner | GOOD (principles) / OUTDATED (picks) | Power, temperature, tips, 63/37 versus 60/40, flux, wick | Iron picks superseded (see R7, Bardwell's Oct 2026 changes) |
| R10 | How to Use a Multimeter to Test Your FPV Drone — Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09 | beginner | EXCELLENT | Continuity, the capacitor-beep nuance, checking BEC outputs, current-measurement warnings | — |
| R11 | Why Capacitors Are Important For FPV Drones — Oscar Liang | https://oscarliang.com/capacitors-mini-quad/ | article | 2026-02 (upd. 2026-10) | beginner–intermediate | EXCELLENT | Size and voltage tables, placement, polarity | — |
| R12 | Receiver Wiring — ExpressLRS | https://www.expresslrs.org/quick-start/receivers/wiring-up/ | official docs | live (2026-11) | beginner | EXCELLENT | UART crossover, SBUS-pad trap, LED codes, DJI SBUS wire | Assumes some vocabulary |
| R13 | Setup Guide (Final Testing and Safety) — Betaflight | https://betaflight.com/docs/wiki/getting-started/setup-guide | official docs | current (App 2026.6.1) | beginner | EXCELLENT | Props-off motor test and bench failsafe and tilt checks | Configuration detail belongs to `first-day-setup` |
| R14 | 15 Things You Must Do After Building a Mini Quad — Oscar Liang | https://oscarliang.com/things-to-do-after-building-mini-quad/ | article | 2018-06 (upd. 2024-10) | beginner | GOOD | Post-build checklist (props off, screws, orientation, motors, VTX antenna) | Some items dated (32K looptime, FrSky) |
| R15 | Review: VIFLY Short Saver V2 — Oscar Liang | https://oscarliang.com/vifly-short-saver-2/ | article | 2021-02 (upd. 2024-11) | beginner | GOOD | Why and how to use a smoke stopper; 1 A and 2 A settings | Product-specific |
| R16 | After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs | article | 2026-05 | beginner | GOOD (as evidence) | Real repair-bench pattern of first-build faults | Retailer; unaudited percentages; product promotion |
| R17 | How to Build a 5-Inch FPV Freestyle Drone — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-build-5-inch-fpv-freestyle-drone-guide | article | 2026-04 | beginner | AVOID (as a primary guide) | — | Thin; optimistic time claim; advises a "fine-tip iron" against its own XT60 advice |
| R18 | FPV Drone Wiring Guide — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-wiring-guide-how-to-connect-all-components | article | 2026-04 | beginner | AVOID | — | Imprecise statements (DShot "plus ground and 5V"; "open circuit" test) |
| R19 | Solderer (occupational asthma) and Solder Fume and You (INDG248) — UK HSE | https://www.hse.gov.uk/asthma/solderers.htm | official guidance | 2024-09 / 2015-09 | beginner | GOOD | Why flux fume matters and what controls work | Workplace-oriented; not hobby or India-specific |
| R20 | I Built a BetaFPV Matrix P1 Whoop — Joshua Bardwell | https://www.fpvknowitall.com/betafpv-matrix-p1-whoop-build/ | article (+ video) | 2026-10 | beginner | GOOD | A realistic expert AIO build, plug versus solder trade-off, first-build slips | Digital P1 parts; light on wiring detail |
| R21 | Best Antenna Position & Alignment — Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10 | beginner | GOOD | Where to put receiver antennas, and why carbon matters | — |
| R22 | The Ultimate Soldering Practice Board — muteFPV | https://www.youtube.com/watch?v=czXJevPWIsA | video | 2021-02 | beginner | GOOD | What an FPV practice board trains (Bardwell recommends it) [S67][S29] | Product-specific; not found at the Indian shops checked |
| R23 | How to Build FPV Drones: A Collection of Build Logs — Oscar Liang | https://oscarliang.com/how-to-build-fpv-drones/ | index | 2026-09 | beginner | GOOD | Index of current build logs (whoop, 3-inch, 5-inch, 7-inch, wings) [S25] | Index only |
| R24 | HOW TO USE A MULTIMETER to verify polarity and voltage — Joshua Bardwell | https://www.youtube.com/watch?v=Cgtsorabhsg | video (14 min) | 2017-04 | beginner | GOOD | A hands-on demonstration of checking polarity and voltage before connecting anything [S30] | Old, but multimeter use has not changed; R10 is the current written equivalent |

**Is existing material good enough?** For *technique* and *general build steps*, yes: link R3 (soldering video), R1 (5-inch), R2 (whoop), R5 (joint faults), R10–R13 (multimeter, capacitor, UART, bench tests). Their content is current or physics-stable. No resource covers the Indian side, so we must build our own:

1. A ₹-priced, stock-checked toolkit with the 230 V and USB-C PD power choices.
2. Small-flat fume and bench safety.
3. An end-to-end calendar estimator using Indian domestic and import lead times, KYC and the LiPo restriction.
4. An interactive wiring explorer; none exists.
5. A single consolidated first power-up checklist.
6. An honest time-expectation page that reconciles "2–3 hours" with "hours or days".

Avoid R17 and R18 as teaching sources.


## first-day-setup — Day one: from box to first hover

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Setup Guide — Betaflight | https://betaflight.com/docs/wiki/getting-started/setup-guide | docs | current (cites App 2026.6.1) | beginner–intermediate | EXCELLENT | Official order of operations, OSD minimum, final props-off tests | Terse; assumes RC basics; no ELRS 4/SPI caveat; no India settings |
| R2 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | current (4.5 defaults, unchanged in 2026.6) | intermediate–deep | EXCELLENT | Stage timeline; exact bench-test recipes | Long; some internal inconsistency on timing |
| R3 | Arming Sequence & Safety — Betaflight | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | current page, 4.x table | intermediate | GOOD (meanings) / OUTDATED (numbering) | What each flag means; beep formula | Missing 2025.12 and 2026.6 flags; arm-switch code shown as 26 |
| R4 | How to Setup Betaflight… Beginners Masterclass — Oscar Liang | https://oscarliang.com/betaflight-firmware-setup/ | article | 2025-11 (for 2025.12) | beginner | GOOD | Friendly tab-by-tab walkthrough with screenshots | Calibration now in Sensors tab; "no Firefox" now wrong; affiliate links |
| R5 | Why Your Betaflight Drone Won't Arm — Oscar Liang | https://oscarliang.com/quad-arming-issue-fix/ | article | 2026-07 | beginner | GOOD | Common real-world causes | Flag table stops at 4.5 numbering |
| R6 | Failsafe explained and setup — Oscar Liang | https://oscarliang.com/setup-failsafe/ | article | 2025-06 | beginner | GOOD | Simple props-off radio-off test; when radio-side failsafe matters | Omits the 10 s "just disarm" trap and the TX-module method |
| R7 | Before First Flight — ExpressLRS | https://www.expresslrs.org/quick-start/pre-1stflight/ | docs | 2026-04 | intermediate | EXCELLENT | AUX1 arming rule, OSD alarms, bench signal test, link presets | Some legacy DJI V1/V2 notes |
| R8 | Binding ExpressLRS — ExpressLRS | https://www.expresslrs.org/quick-start/binding/ | docs | last updated 2024-10 | beginner | GOOD (methods) | All binding methods; "C" check; Model Mismatch | Silent on 4.x and on Betaflight's ELRSV4 flag |
| R9 | SPI Receivers — ExpressLRS | https://www.expresslrs.org/hardware/spi-receivers/ | docs | 2026-10 | intermediate | GOOD | Whoop-receiver binding and backup | Silent on ELRS 4 / ELRSV4 |
| R10 | How to Bind ExpressLRS Receivers — Oscar Liang | https://oscarliang.com/bind-expresslrs-receivers/ | article | 2023-07 (edit 2024-02) | beginner | GOOD (methods) / OUTDATED (versions) | Clear step-by-step for six methods | Mentions V2/V3 only |
| R11 | ExpressLRS 4.0 Released — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02 | beginner–intermediate | GOOD | Why both ends must move together; hardware.json backup | "SPI not yet" superseded by Betaflight 2026.6 opt-in |
| R12 | Meet the New ExpressLRS Lua Scripts — ExpressLRS | https://www.expresslrs.org/blog/2026/11/08/meet-the-new-expresslrs-lua-scripts/ | blog | 2026-11 | beginner | EXCELLENT | Which Lua to install and how; compatibility table | Brand new; few third-party guides yet |
| R13 | How to Create New Model Profiles on EdgeTX — Oscar Liang | https://oscarliang.com/create-new-model-profile-edgetx/ | article | 2026-04 | beginner | EXCELLENT | Model, switches, CRSF, telemetry discovery, ADC filter, end points | Prefers one model per link (we advise per quad) |
| R14 | Battery Voltage Callouts on EdgeTX — Oscar Liang | https://oscarliang.com/edgetx-voltage-callout/ | article | 2026-01 | beginner | EXCELLENT | Exactly the day-one battery alert | None significant |
| R15 | Backup and Restore Models and Radio Settings on EdgeTX — Oscar Liang | https://oscarliang.com/backup-restore-models-radio-settings-edgetx/ | article | 2023-11 | beginner | GOOD | SD-card backup (still valid since EdgeTX 2.5) | Older; no 2.12 specifics |
| R16 | EdgeTX User Manual (v2.12) — EdgeTX | https://manual.edgetx.org | docs | 2026 | beginner–intermediate | GOOD | Reference for telemetry, pre-start checks, RF settings | Not FPV-specific; no worked FPV example |
| R17 | DJI Neo 2 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | manual (PDF) | 2025-12 | beginner | GOOD | Activation, update, linking, motion-control first take-off, RTH | 99 pages; nothing India-specific |
| R18 | DJI O4 Air Unit Series User Manual — DJI | https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf | manual (PDF) | 2026-06 | intermediate | GOOD | Activation, linking, Canvas-mode Betaflight steps | Regional power caveats unexplained |
| R19 | How to Setup DJI O4 Lite — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-lite/ | article | 2025-02 (updated) | intermediate | GOOD with caveat | Activation pitfalls; OSD preset; SBUS wire | Links an unofficial "FCC unlock" file: legal question in India; do not use on day one |
| R20 | DJI Avata 2 Setup — Oscar Liang | https://oscarliang.com/setup-dji-avata-2/ | article | 2024-08 (updated) | beginner | GOOD with caveat | Activation, Beginner mode, linking, RTH, update cautions | Same "ham file" hack (avoid); US/EU framing |
| R21 | Aquila20 FPV Kit User Manual — BetaFPV | https://support.betafpv.com/hc/en-us/articles/52545717783449-Manual-for-Aquila20-FPV-Kit | manual (PDF) | 2026-03 | beginner | GOOD (for that kit) | Switch map, status LEDs, goggles channel search | Failsafe behaviour not documented |
| R22 | Learn How to Fly FPV Drones — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2020-05 | beginner | GOOD (semi-stable) | LOS-first and hover/landing drills | Dated; no goggles-with-spotter framing |

**Link or build?** Build. The parts exist, but no current resource joins them into a day-one plan for a
beginner in India. Link R1, R2, R7, R12, R13, R14 and R17 for depth on single steps. Build our own on:

- an interactive, version-aware day-one checklist with branching paths;
- the ELRS 3-versus-4 problem with SPI whoops and Betaflight's ELRSV4 flag (no good material);
- the 2025.12 and 2026.6 arming-flag numbering (all popular tables are out of date);
- the props-off failsafe protocol with the 10 s and 5 s traps;
- the India legal-settings step and planning for old Indian stock (nothing exists);
- an LOS-then-goggles first-hover protocol.


## flight-controllers-and-firmware — Flight controllers, firmware, update tools and the devices you need (as of Nov 2026)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Flight Controller Explained: How to Choose the Best FC — Oscar Liang | https://oscarliang.com/flight-controller/ | article | 2026-10-31 (updated Nov 2026) | beginner | EXCELLENT | Board anatomy: UARTs, BECs, OSD chip, gyros, AIO vs stack, MCU table | Affiliate links; product picks are not India-priced |
| R2 | Flight Controller Firmware: Betaflight vs INAV vs ArduPilot — Oscar Liang | https://oscarliang.com/fc-firmware/ | article | 2026-08-07 | beginner | EXCELLENT | Which firmware, and why | Little on version mechanics |
| R3 | Betaflight 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (2026.6) | intermediate–deep | EXCELLENT (for teachers) | Authoritative list of changes and warnings (IIM-42652, ELRS V3/V4, Blackbox Viewer, apps) | Too dense for beginners; we must digest it |
| R4 | Firmware Flasher Tab — Betaflight docs | https://betaflight.com/docs/wiki/app/firmware-flasher-tab | docs | undated, current (board statuses Sep 2026) | beginner–intermediate | GOOD | Official flashing procedure, Full chip erase, board status | Screenshots and examples partly from 4.4/4.5 era |
| R5 | USB Flashing — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/USB-Flashing | docs | undated, current | intermediate | GOOD | DFU mode, Windows WinUSB, Linux udev, charge-only cables | Reference-style |
| R6 | Troubleshooting — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/troubleshooting | docs | undated | beginner | GOOD | "No COM port", arming flags, OSD issues | Some 4.4-era wording |
| R7 | Betaflight App page — Betaflight docs | https://betaflight.com/docs/wiki/app | docs | Dec 2025 | beginner | GOOD (partly dated) | Why the web app, how to connect, App/firmware compatibility | Predates 2026.6 (Firefox, native apps) |
| R8 | How to Fix FC Driver Issues — Oscar Liang | https://oscarliang.com/fc-driver-issues-flash-firmware/ | article | 2025-11-02 | beginner | EXCELLENT | Windows VCP/DFU drivers, AT32, Guillemot driver trap, macOS | Windows-centric; predates Android DFU in App 2026.6 |
| R9 | How to Flash and Update Betaflight Firmware — Oscar Liang | https://oscarliang.com/flash-update-betaflight/ | article | 2025-11-07 | beginner | GOOD (needs care) | "Should you update?", targets, build options | 2025.12-era UI; says Firefox incompatible; no Backups tab |
| R10 | How to Setup Betaflight … Beginners Masterclass — Oscar Liang | https://oscarliang.com/betaflight-firmware-setup/ | article | 2025-11-12 | beginner | GOOD | What to leave at default; first connection | Pre-2026.6 screenshots (belongs mainly to first-day-setup) |
| R11 | How to Backup & Restore Betaflight Configuration — Oscar Liang | https://oscarliang.com/backup-restore-betaflight-config/ | article | 2024-06-22 | beginner | OUTDATED (concepts still right) | `diff all` vs `dump`; same-version restore rule | Pre-2025.12; no Backups tab or cloud backup |
| R12 | Firmware Installation — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/firmware-installation | docs | undated | beginner | AVOID except its opening caution | "Resist the urge to flash" warning | Old Windows 8, CP210x and "disable full chip erase" steps |
| R13 | Receivers: Typical Updating Steps — ExpressLRS | https://www.expresslrs.org/quick-start/receivers/updating/ | docs | undated (site current 2026) | beginner–intermediate | GOOD | Passthrough, UART and Wi-Fi update methods | Configurator-centric; radio-link topic owns depth |
| R14 | Installing and Updating EdgeTX — EdgeTX manual | https://manual.edgetx.org/installing-and-updating-edgetx | docs | 2026 (v2.12 manual) | beginner | GOOD | Buddy versus SD-card method, pros and cons | Assumes a computer |
| R15 | Avatar HD air unit / receiver update guides — Caddx wiki | https://wiki.caddxfpv.com/en/Avatar-HD-Series/Air-Unit/manual/How-upgrade | docs | 2026-08 | beginner | GOOD | Exact Walksnail steps, file names, no-downgrade rule | Brand-specific |
| R16 | VTX and Goggle firmware update — HDZero docs | https://docs.hd-zero.com/vtx-firmware-update.html | docs | undated, current | intermediate | GOOD | Goggle-port VTX flashing, programmer, recovery | Windows-centric recovery tools |
| R17 | DJI O4 Air Unit Series User Manual — DJI | https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf | PDF manual | 2026-06-25 | beginner | GOOD | Activation, firmware update, BEC power | Brief; DJI account required |
| R18 | ESC Configurator — stylesuxx | https://esc-configurator.com/ | interactive web tool | live (Nov 2026) | intermediate | GOOD (tool, not tutorial) | Flash and configure Bluejay/AM32/BLHeli_S | Labelled BETA; teaches nothing by itself |
| R19 | This bug crashes EVERY Betaflight FC — Joshua Bardwell | https://www.youtube.com/watch?v=FQlqHwXGB7Q | video (5 min) | 2026-09-21 | beginner | GOOD | Why GPS-port settings matter, with a real failure | One issue only |
| R20 | Critical Betaflight GPS Bug — Yaros FPV | https://yarosfpv.com/en/blog/betaflight-gps-crash/ | article | 2026-05-24 (upd. 2026-08-18) | beginner–deep | EXCELLENT | Clear prevention steps and pre-flight check | Single issue |
| R21 | Hardware Support and Getting Help — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/hardware-support | docs | 2026-09 | beginner | GOOD | Who to ask for help; board status meaning | — |

**Link or build?** Existing material is excellent for single procedures, and teachers should **link** to the official docs and to Oscar Liang's FC and driver guides (R1, R2, R4, R5, R8, R13–R17). Nothing current pulls together **the 2025.12/2026.6 changes in beginner language**, a **single version map across FC, ESC, radio, link and video**, a **beginner update policy**, or the **task-by-device matrix** that includes phone-only, Chromebook and work-laptop users. None of the material is India-aware: offline field conditions, shop stock with old firmware, English-only tools. **We must build** those four pieces ourselves, and re-check them every Betaflight release (next: 2026.12).


## flight-modes-across-ecosystems — Flight modes across Betaflight, INAV, ArduPilot, DJI and other makers

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06-12 | beginner | EXCELLENT | The clearest plain-English account of Angle vs Horizon vs Acro, and how to tell which you are in | Opinionated (acro-first); no hold modes, DJI or kits. The angle-vs-acro decision belongs to the rates topic |
| R2 | Modes — Betaflight | https://betaflight.com/docs/wiki/guides/current/Modes | docs | current (2026) | intermediate | GOOD | The official list of every Modes-tab entry, including ALTHOLD, POS HOLD and AUTOPILOT; definitions of Angle, Horizon, Headfree and Air mode | Terse; mixes switches and flight modes; no beginner guidance |
| R3 | Betaflight Modes Explained and How to Setup — Oscar Liang | https://oscarliang.com/betaflight-modes/ | article | 2023-02-17 | beginner | GOOD (dated) | What each Modes-tab entry does and how to assign switches | Pre-2025.12: no Altitude/Position Hold, Chirp or Autopilot |
| R4 | Position Hold 2025.12 — Betaflight | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025-12 (draft v1.1) | deep | GOOD | The authoritative description of how Altitude and Position Hold behave and fail | Partly superseded by 2026.6 (velocity sticks, `trust_mag`; `pos_hold_without_mag` removed) |
| R5 | 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 | deep | GOOD | What changed: optical-flow hold, rebuilt GPS Rescue, simulation-only Autopilot | Long and developer-oriented |
| R6 | How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang | https://oscarliang.com/betaflight-position-hold/ | article | 2026-01-13 | intermediate | GOOD | Practical set-up and an honest "not foolproof" verdict | Says Alt Hold uses only the barometer (official docs disagree); predates 2026.6 behaviour |
| R7 | How to Setup Betaflight Turtle Mode (Flip Over After Crash) — Oscar Liang | https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/ | article | 2026-03-12 | beginner | EXCELLENT | Current (2025.12 crash-flip changes), with clear limits (DShot, tangled props) | Betaflight only |
| R8 | Modes and Navigation modes — INAV wiki | https://github.com/iNavFlight/inav/wiki/Modes | docs | current wiki | intermediate | GOOD | The only full explanation of INAV's modes, with a sensor-requirement table on the Navigation page | Dense; plane and copter notes mixed; Mode ID list out of date vs 9.1.0 |
| R9 | Flight Modes (Copter) — ArduPilot | https://ardupilot.org/copter/docs/flight-modes.html | docs | current | intermediate | EXCELLENT (as a reference) | One table showing altitude/position control and GPS dependency per mode, plus a beginner progression | Not FPV-oriented; many modes irrelevant to hobby FPV |
| R10 | DJI Avata 2 User Manual (pp. 33–44) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | PDF manual | v1.0 (2024-05) | beginner | EXCELLENT (for owners) | Exact N/S/M definitions, motion-controller operation, Easy ACRO limits | Predates later firmware (Goggles N3, Power Loop) |
| R11 | DJI Neo 2 User Manual v1.2, §4.1 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | PDF manual | 2025-12 | beginner | EXCELLENT | Which controller gives which modes; DJI's own limits on Manual | Owners only |
| R12 | DJI FPV Remote Controller 3 User Manual v1.2, "Using Manual Mode" — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | PDF manual | 2026-03 | beginner–intermediate | EXCELLENT | How Manual mode is gated, enabled and escaped (Flight Pause) | Owners only |
| R13 | Review: Antigravity A1 — Oscar Liang (Flight Modes, Grip sections) | https://oscarliang.com/antigravity-a1/ | article | 2025-12-11 | beginner | GOOD | Clear FreeMotion vs FPV-mode explanation and C/N/S levels | Predates the April 2026 update and the October 2026 stick controller |
| R14 | Review: BetaFPV Aquila20 FPV Drone Kit — Oscar Liang | https://oscarliang.com/betafpv-aquila20/ | article | 2025-11-23 | beginner | GOOD | Plain-English N/S/M = position hold / Angle / manual on a current kit | Says M has "no stabilization" (it has rate stabilisation) |
| R15 | Review: DJI Neo 2 — Oscar Liang | https://oscarliang.com/dji-neo-2/ | article | 2026-07-05 | beginner | GOOD | How N/S/M feel on a camera drone; why the motion controller does not teach FPV | Product-review framing |
| R16 | Cetus X FPV Kit User Manual (Cetus FC version), §3.5 — BetaFPV | https://support.betafpv.com/hc/en-us/articles/15913888723609-Manual-for-Cetus-X-FPV-Kit-Cetus-Version- | PDF manual | 2023-02-09 | beginner | GOOD | The best primary definition of kit-style N/S/M behaviour | Product sold out; Aquila manuals do not define the modes as clearly |
| R17 | Optic Flow and Rangefinder Setup Guide — INAV wiki | https://github.com/iNavFlight/inav/wiki/Optic-Flow-and-Rangefinder | docs | undated | deep | AVOID (for beginners) | — | Its authors mark it DRAFT and "may contain errors" |
| R18 | How to Set Up Optical Flow & Rangefinder Sensors in iNav — Oscar Liang | https://oscarliang.com/setup-optical-flow-rangefinder-inav/ | article | 2024-06-25 | intermediate | OUTDATED | Concept of flow plus rangefinder hold [S65] | INAV 7-era; commenters report mode changes in INAV 8 and 9 |
| R19 | HoverAir Specs Comparison — HoverAir | https://hoverair.com/pages/specs-comparison | product page | 2026 | beginner | GOOD (list only) | The full list of HoverAir's named modes | Marketing; per-model support shown only as icons |

**Verdict: build the core, link for depth.** No existing resource untangles the four meanings of "mode", puts Betaflight, INAV, ArduPilot, DJI, Antigravity, HoverAir, toys and beginner kits on one ladder, or tells an Indian beginner which of these products they can actually buy. Existing material is brand-siloed (Betaflight docs, DJI manuals, INAV wiki), often dated (pre-2025.12), and in places wrong or contradictory. We should therefore **build**:
- the "meanings of mode" box;
- the autonomy ladder;
- the firmware-stamped translation table;
- the kit-defaults table;
- the "let go of the sticks" widget.

We should **link** to R1 for Angle, Horizon and Acro; R7 for turtle; R10–R12 for DJI owners; and R4 with R5 for advanced readers enabling holds, after the *gps-failsafe-recovery* chapter. Sub-areas with no good existing material: cross-brand mapping; the BetaFPV-versus-DJI N/S/M naming clash; Betaflight 2026.6 optical-flow hold explained for beginners; toy modes (only marketing pages exist); and the A1's new stick controller. Video resources were not evaluated (see Open questions).


## flight-safety-checklists — Flight safety: pre- and post-flight checks, bench safety and Indian field hazards

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Preparing for FPV Drone Session: Checklist — Oscar Liang | https://oscarliang.com/fpv-drone-pre-flight-checklist/ | article | 2024-04-12 | beginner | GOOD | A compact real-world pre-session list, a spares list and new-build checks | No failsafe test, site hazards, first aid or India content; affiliate links |
| R2 | Safety, Runaway Takeoff Prevention and Failsafe — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | live 2026-11 | intermediate | EXCELLENT | The authoritative props-off rules and step-by-step failsafe bench tests | Dense; the Safety page still mentions "CleanFlight Configurator" (old wording, rules still valid) |
| R3 | What's Failsafe and How to Setup — Oscar Liang | https://oscarliang.com/setup-failsafe/ | article | 2025-06-09 | beginner | GOOD | A friendly explanation of failsafe stages before reading the Betaflight docs | Check menus against the current Betaflight app |
| R4 | How to Find a Lost FPV Drone — Oscar Liang | https://oscarliang.com/find-lost-quadcopter/ | article | 2026-09-11 | beginner | EXCELLENT | Why DVR, OSD coordinates and self-powered buzzers matter, with a layered approach | Product links are affiliate; not India-specific |
| R5 | LiPo Batteries for FPV Drones: Beginner's Guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11-03 | beginner | EXCELLENT | When to land (3.5–3.6 V), sag, post-crash pack inspection | Charging content belongs to another lesson; affiliate links |
| R6 | DJI Avata 2 User Manual (flight environment, pre-flight checklist) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | docs | 2025-01 | beginner | GOOD | The official environment rules and checklist for DJI users | DJI-specific; long PDF |
| R7 | The Drone and Model Aircraft Code — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/making-every-flight-safe-points-10-to-20/ | docs | live 2026-11 | beginner | GOOD | The clearest general safety code: fitness to fly, weather, landing when people arrive | UK law, not Indian law; distances are a benchmark only |
| R8 | Public Health Advisory: Extreme Heat/Heatwave 2026 — NCDC/MoHFW | https://ncdc.mohfw.gov.in/uploads/pdf/5.%20Public%20Health%20Advisory_Extreme%20HeatHeatwave.pdf | docs | 2026 | beginner | EXCELLENT | Official Indian do's and don'ts; heat-stroke danger signs; "call 112" | Not written for drone pilots |
| R9 | Heat Wave FAQ — IMD | https://mausam.imd.gov.in/responsive/faq.php | docs | undated (c. 2020) | beginner | GOOD | Official heat-wave definitions and colour codes | Published as images (not accessible or searchable) |
| R10 | About National Air Quality Index — CPCB | https://app.cpcbccr.com/ccr_docs/About_AQI.pdf | docs | live 2026-11 | beginner | GOOD | India's AQI bands and what each means | No pilot-specific advice |
| R11 | Advisory on Air Pollution and Health (Nov 2025) — MoHFW/NPCCHH | https://ncdc.mohfw.gov.in/uploads/pdf/Enclosure%201.%20DO%20letter%20from%20Secretary,%20DoHFW%20to%20CS_AP%20Advisory_2025.pdf | docs | 2025-11-01 | deep | GOOD | The AQI-to-action table and symptom list | A scanned PDF for health departments; hard to read |
| R12 | Thunderstorm & Lightning guidelines — NDMA | https://ndma.gov.in/sites/default/files/PDF/Guidelines/Guidelines-on-TSL-HSW.pdf | docs | 2018 | deep | GOOD | The 30/30 rule; where not to stand; Indian death statistics | Long and policy-oriented; statistics dated |
| R13 | Burns fact sheet — WHO | https://www.who.int/news-room/fact-sheets/detail/burns | article | updated 2026-11 | beginner | EXCELLENT | Current burn first aid, including "no toothpaste or pastes" | Not LiPo-specific |
| R14 | Cuts and grazes; Burns and scalds — NHS | https://www.nhs.uk/conditions/cuts-and-grazes/ | article | reviewed 2026-04 | beginner | EXCELLENT | When a cut or burn needs hospital care | UK numbers (999/111): readers must use 112 in India |
| R15 | Rabies FAQ — National Rabies Control Programme | https://rabiesfreeindia.mohfw.gov.in/faq | docs | updated 2026-11 | beginner | EXCELLENT | Official Indian bite first aid and post-exposure treatment | Helpline 15400 serves only 5 states |
| R16 | Indian First Aid Manual 2016 — Indian Red Cross & St John Ambulance (India) | https://ircsstoragedev.blob.core.windows.net/wordpresswebsite/2024/03/FA-manual.pdf | docs | 2016 | deep | GOOD | The Indian evidence-based reference for bleeding, burns and heat illness | 346 pages; 2016 edition |
| R17 | Offspring defense by an urban raptor (Delhi black kites) — Kumar et al., PLOS ONE | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0204549 | paper | 2018 | deep | GOOD (for teachers) | Peer-reviewed evidence of kite nest-defence attacks in Delhi | Academic; about people, not drones |
| R18 | FSI Forest Fire Alerts System — Forest Survey of India | https://fsiforestfire.gov.in/ | interactive | live 2026-11 | beginner | GOOD (tool) | Live fire alerts, danger rating, SMS registration | No pilot guidance |

**Is existing material good enough?** For the generic layer, yes: link out. Oscar Liang's checklist, lost-drone and LiPo guides (R1, R4, R5), Betaflight's failsafe and safety docs (R2) and WHO, NHS and NRCP first aid (R13–R15) are current and trustworthy. Nothing found covers the Indian field layer in one place: black kites, manja and festival days, monkeys and dogs, fire seasons with dates, a pilot's heat and AQI go/no-go, or what to do when a crashed pack lights dry grass. Western checklists also omit lightning and heat for people standing on Indian hilltops. **We must build** the integrated printable checklist (§3.9, Table L), the seasonal hazard calendar (Table G), the heat and AQI go/no-go tables (E and F) and the crashed-pack fire card, linking to R2, R4, R8 and R13–R15 for depth.


## flying-abroad-rules — Flying FPV abroad: the UK, EU, US and destinations popular with Indian travellers

| # | Resource | URL | Format | Date | Level | Verdict | Why | Gaps |
|---|---|---|---|---|---|---|---|---|
| R1 | First person view (FPV) — UK CAA | https://www.caa.co.uk/drones/moving-on-to-more-advanced-flying/first-person-view-fpv/ | official page | undated | beginner | EXCELLENT | Authoritative observer rule | Short |
| R2 | Non-EU resident visiting Europe (open category) — EASA FAQ | https://www.easa.europa.eu/en/the-agency/faqs/i-am-non-eu-visitor-drone-operator-open-category | official FAQ | current | beginner | EXCELLENT | Visitor registration and training | Country-level details differ |
| R3 | Recreational Flyers — FAA | https://www.faa.gov/uas/recreational_fliers | official page | current | beginner | GOOD | TRUST, observer, Remote ID | Visitor steps not on this page |
| R4 | Class marks and Remote ID explainer — FPV UK | https://fpvuk.org/class-marks-and-remote-id/ | article | 2026 | beginner | GOOD | Clear UK class and Remote ID tables | UK-focused; verify vs CAA |
| R5 | Japan drone rules guide — watabi.org | https://watabi.org/en/articles/japan-drone-rules-guide | article | 2026 | intermediate | GOOD (verify) | Visitor registration, radio trap | Secondary; check MIC |
| R6 | MLIT UAS page — Japan | https://www.mlit.go.jp/en/koku/uas.html | official | 2026-09 | beginner | GOOD | Registration rules | Radio rules elsewhere |

**Verdict.** Official pages for the UK, EU and US are good enough to link; the learner should read them before any trip. There is no single good source for the India-origin traveller's multi-country comparison with dates, and Asian destination rules are scattered across blogs of mixed reliability. We should build the dated country table and the pre-trip checklist ourselves, and link out to the regulators for each country.


## flying-among-people-india — Spotters, crowds, culture and police: flying among people in India

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Drone and Model Aircraft Code: Flying safely and responsibly (points 1 and 2) — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/flying-safely-and-responsibly-points-1-and-2/ | article | Code amended 2026-03 | beginner | EXCELLENT | Read "Flying with the help of an observer" and "FPV": the clearest plain statement of the observer's role | UK law; nothing on onlookers or India |
| R2 | Drone Code: Where you can fly (points 3 to 9) — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/ | article | 2026-03 | beginner | GOOD | The 50 m rule, the crowd definition, emergency scenes | UK numbers are not Indian law |
| R3 | Drone Code: Making every flight safe (points 10 to 20) — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/making-every-flight-safe-points-10-to-20/ | article | 2026-03 | beginner | GOOD | Point 17: land when people, animals or low aircraft appear | UK-centric |
| R4 | FAQ: Drones (UAS) — EASA | https://www.easa.europa.eu/en/the-agency/faqs/drones-uas | FAQ | undated (live 2026-11) | beginner | GOOD | "Is flying with goggles (first person view) authorised in the open category?": why goggles are not VLOS and what an observer does | Long; EU categories distract |
| R5 | 540-D See and Avoid Guidance — Academy of Model Aeronautics | https://www.modelaircraft.org/system/files/documents/540-D.pdf | docs | 2021-04 | beginner | EXCELLENT | Two pages: never assume the crewed pilot sees you; "blue sky"; sacrifice the model; spotter duties | US club context |
| R6 | 550 Uncrewed Aircraft Operations Utilizing First-Person View — Academy of Model Aeronautics | https://www.modelaircraft.org/system/files/documents/550.pdf | docs | 2021-03 | intermediate | GOOD | Spotter briefing, duties and separation distances | Assumes the spotter is an experienced RC pilot who can take over |
| R7 | Advisory Circular 107-2A, Small Unmanned Aircraft Systems — FAA | https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_107-2A.pdf | docs | 2021-02 | deep | GOOD (reference) | §5.9.2 (what an observer must communicate) and Appendix A (crew resource management) | Long; commercial-pilot focus |
| R8 | SOP for public sensitization on Safe and Legal Use of Drones — DGCA | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf | docs | 2026-01 | beginner | GOOD | India's official short etiquette: distance, consent, sensitive places, permission e-mails | Says every drone must be type-certified, ignoring nano and model exemptions; nothing on spotters or crowds |
| R9 | Lynching over 'drone chor' fears: How UP cops are racing to clamp down on rumours — The Indian Express | https://indianexpress.com/article/cities/lucknow/up-man-drone-chor-hysteria-cops-battling-rumours-10291599/ | article | 2025-10 | beginner | GOOD | The best single account of the 2025 rumour crisis and the police response | One state; law belongs elsewhere |
| R10 | Final Investigation Report, Bell 407 VT-BKA near Gaurikund — AAIB | https://aaib.gov.in/Reports/2026/Accident/Final%20Investigation%20Report%20VT-BKA.pdf | report | 2026-10 | deep | GOOD (for teachers) | §1.9, §1.10, §1.17.3 and §2.4: how busy the Kedarnath helicopter valley is, and how its control changed in September 2025 | Technical; not about drones |
| R11 | DRONE Law Enforcement Response card — FAA | https://www.faa.gov/sites/faa.gov/files/uas/public_safety_gov/sightings_reports/Basic_Law_Enforcement_Response_Drone_Card.pdf | docs | undated | beginner | GOOD | What a police officer is trained to ask a drone pilot | US only; no Indian equivalent found |
| R12 | Manikarnika Ghat guide — VaranasiGuru | https://www.varanasiguru.com/manikarnika-ghat/ | article | 2026-09 | beginner | GOOD (Tier C) | Cremation-ground etiquette | Commercial site that sells boat rides |
| R13 | Paragliding — Himachal Tourism | https://himachaltourism.gov.in/destination/paragliding/ | article | undated | beginner | GOOD (basic) | Where paragliders fly in Himachal | Nothing on drones |
| R14 | Drone Regulations India 2026: DGCA Rules for Hobbyists — Zbotic | https://zbotic.in/drone-regulations-india-2026-dgca-rules-for-hobbyists/ | article | 2026-03 | beginner | AVOID | — | Says a 248 g drone needs no registration and that the UIN must be displayed; neither is supported by the Rules |
| R15 | FPV Drone Rules in India – Legal Update for 2025 — fpvdronesindia.com forum | https://fpvdronesindia.com/community/dgca-guides/%f0%9f%9a%a8-fpv-drone-rules-in-india-legal-update-for-2025-by-legal-professional-%f0%9f%9a%a8/ | forum | 2025-06 | beginner | AVOID | — | Unsourced legal claims (for example, NPNT for all drones) |

**Verdict: mostly build, with a few links.** Good material exists only for the general observer idea
(UK CAA, EASA, AMA); the spotter lesson should link R1, R4 and R5 with a "what to look for" note.
Nothing found covers, for an Indian pilot, the spotter as crowd minder, a Hindi call-out card,
de-escalation scripts in Indian languages, what to carry under Indian rules, the 2023–2026 case
studies, or sharing airspace with pilgrimage helicopters and paragliders. No video could be assessed
because web search was unavailable. Build: the spotter brief and call-out card, the ask-permission and
de-escalation scripts, the case-study cards and the helicopter-valley explainer.


## flying-environment-india — How Indian conditions change your drone: altitude, heat, cold, wind, monsoon, dust and salt

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Fly FPV Drones in Winter — Oscar Liang | https://oscarliang.com/fly-fpv-winter/ | article | 2026-11 | beginner | EXCELLENT | Cold LiPo sag and pre-warming, gloves, goggle fogging, brittle plastics, the sealed-bag condensation trick, not charging cold packs | Cold-climate winter only; nothing on altitude, heat or monsoon; affiliate links |
| R2 | Waterproofing FPV Drone Electronics (silicone conformal coating) — Oscar Liang | https://oscarliang.com/waterproofing-drone-electronics/ | article | 2023-05 (updated 2024-07) | intermediate | GOOD | Step-by-step coating, what not to coat (barometer, USB, sensor), removal, rain-flying tips | US product links; little on long-term humid storage; warranty issue only in comments |
| R3 | Review: iFlight Heated Battery Case — Oscar Liang | https://oscarliang.com/iflight-heated-battery-case/ | article | 2025-08 (updated 2026-11) | beginner | GOOD (niche) | How heated cases work, sensible target temperatures (~30–35 °C), measured heating rate | Product review with affiliate links; useful mainly for Himalayan winter trips |
| R4 | DJI Avata 2 User Manual v1.0 — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | docs | 2024 (file 2025-01) | beginner | EXCELLENT (for DJI owners) | "Flight Environment Requirements", low-temperature notice, braking distance above 3,000 m, storage temperatures | DJI-specific; long PDF |
| R5 | DJI O4 Air Unit Series User Manual — DJI | https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf | docs | 2026-06 | intermediate | GOOD | Heat management: standby times, mounting in the prop wash, low-power mode | For builders; no hot-climate numbers |
| R6 | Aviation Weather Handbook (FAA-H-8083-28B), ch. 8 density altitude, 10 local winds, 16 mountain weather, 19 turbulence — FAA | https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf | docs | 2026-04 | intermediate–deep | GOOD | The clearest authoritative explanations of density altitude, valley and mountain breezes, sea breeze, gusts, rotor and mechanical turbulence | About 500 pages, written for aircraft pilots in the US; we must extract the drone-relevant pieces |
| R7 | Earth Atmosphere Model (metric) — NASA Glenn | https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html | interactive / article | updated 2021-05 | intermediate | GOOD | The standard-atmosphere formulas behind every density number here | Not drone-specific; no worked examples |
| R8 | The Sea Breeze — NOAA JetStream | https://www.noaa.gov/jetstream/ocean/sea-breeze | article | 2023-09 | beginner | GOOD | How sea and land breezes work: plan beach flights for calm mornings | US examples (Florida) |
| R9 | IMD FAQs: Heat Wave, Cyclone, Monsoon — IMD | https://mausam.imd.gov.in/responsive/faq.php | docs (image pages) | live 2026-11 | beginner | GOOD | Official Indian definitions and seasons (heat-wave criteria, cyclone peaks) | Image-only and hard to read on phones; some text outdated (normal monsoon dates) |
| R10 | SOP for Weather Forecasting and Warning, ch. 6 (thunderstorms and dust storms) and ch. 8 (fog) — IMD | https://mausam.imd.gov.in/imd_latest/contents/pdf/forecasting_sop.pdf | docs | 2021-03 | deep | GOOD (as a reference) | Fog and dust-storm classes, Delhi fog climatology | Written for forecasters; far too dense for beginners |
| R11 | BU-502 Discharging at High and Low Temperatures; BU-410 Charging at High and Low Temperatures — Battery University | https://batteryuniversity.com/article/bu-502-discharging-at-high-and-low-temperatures | article | 2021-10 / 2022-03 | beginner–intermediate | GOOD | Why cold sags and heat ages packs, with simple numbers | Generic lithium-ion, not RC LiPo; last updated 2021–22 |
| R12 | Mausamgram — IMD | https://mausamgram.imd.gov.in/ | interactive tool | live 2026-11 | beginner | EXCELLENT (tool) | Hourly point forecasts for any Indian location | A tool, not teaching material |
| R13 | AIRWISE-Delhi (Air Quality Early Warning System) — IITM | https://ews.tropmet.res.in/ | interactive tool | live 2026-11 | beginner | GOOD (tool) | Delhi AQI now and forecast, AQI bands, fog forecasts | Delhi only |
| R14 | Scanavino et al., "UAS testing in low pressure and temperature conditions" (ICUAS 2020) — Politecnico di Torino / Eurac | https://staff.polito.it/giorgio.guglieri/Flight_Mechanics_Research_Team/Papers_files/20_0109.pdf | paper | 2020 | deep | GOOD (evidence) | Real measurements of the altitude power penalty and of ESC quirks at low pressure | Large 15-inch props, not FPV; academic |
| R15 | InsideFPV wins at HIM-Drone-a-thon 2 in Ladakh — InsideFPV | https://insidefpv.com/blogs/blogs/drone-thon-2-ladakh | blog | 2025-09 | beginner | AVOID (as a teaching source) | Only as an Indian example of FPV above 5,000 m, labelled as a claim | Promotional; internally inconsistent numbers; no event date; no independent verification |

**Verdict: link or build?**

- **Link out:** cold-weather technique (R1), conformal coating (R2) and DJI's manuals for DJI owners (R4, R5) are good enough to link, with a one-line "what to read it for". The FAA handbook (R6) and NASA (R7) suit learners who want the deep physics.
- **Build our own:** nothing we found explains density altitude for drones with Indian places and Indian temperatures, gives worked flight-time and thrust-margin numbers, or covers Indian summer heat field practice (parked cars, the 40 °C rating ceiling, air units idling).
- **No good material at all** for the reverse condensation problem of the monsoon and air conditioning, a region-by-month flying calendar for India, or the effect of north-Indian fog, smog and dust on drone flying. A guide to Indian forecast tools is also missing.

Those sub-areas are where our own lessons and widgets will add the most value.


## fpv-size-classes — FPV size classes in real use, frames included

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Get Started with FPV Drones: "Drone Sizes and Types" section — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2025-04 | beginner | EXCELLENT | The best single overview of whoop, micro, 5″, 7″, X-class and cinelifter, with typical 5″ weight and speed and "which size for your space" advice | Not India-aware; minor definitional inconsistencies; affiliate links |
| R2 | What to Consider in FPV Drone Frames — Oscar Liang | https://oscarliang.com/fpv-drone-frames/ | article | 2025-05 | beginner–intermediate | EXCELLENT | Wheelbase-to-prop table, True-X / stretched / deadcat, unibody vs arms, arm thickness, carbon conducts and blocks RF | Product picks date quickly; frame-weight figures older than current O4 Pro frames |
| R3 | Lookup Table: Motor & Prop Sizes, KV, Cell Count and Weight — Oscar Liang | https://oscarliang.com/table-prop-motor-lipo-weight/ | reference table | 2024-12 (upd. 2025-07) | intermediate | EXCELLENT | Dry weight, cells and pack size for every class from 65 mm to 15″; the "battery ≈ half dry weight" rule | Dry weights only; no flight times, speeds or law |
| R4 | The Best Tiny Whoops — Oscar Liang | https://oscarliang.com/best-tiny-whoop/ | article | 2025-08 | beginner | GOOD | 65 vs 75 mm, 1S vs 2S, why whoops suit indoors | Product churn; skip the shopping parts |
| R5 | FPV Shopping List: Micro Whoops — Joshua Bardwell (FPV Know-It-All) | https://www.fpvknowitall.com/fpv-shopping-list-micro-whoop/ | article / list | 2026-11 | beginner | GOOD | A clear whoop definition (65–85 mm, 31–40 mm props) and why beginners learn on them | A buying list (affiliate); US-centric |
| R6 | Best Cinewhoops in 2026 — Oscar Liang | https://oscarliang.com/cinewhoop/ | article | 2026-10 | beginner | GOOD | Cinewhoop sizes 1.6–3.5″ and which stay under 250 g; guards' drag and weight costs | Generic "250 g limit"; India's rule counts payload |
| R7 | Which 3-Inch Micro FPV Drone with DJI O4 Should I Buy? — Oscar Liang | https://oscarliang.com/best-3inch-micro-fpv-drone/ | article | 2025-10 | intermediate | GOOD | Why 3-inch is the park sweet spot: under 250 g with battery, 4–6 min, quieter than 5″ | Product comparison; US prices |
| R8 | Sub250 Huma25 Review — Joshua Bardwell | https://www.fpvknowitall.com/sub250-huma25-review/ | article (+video) | 2026-10 | intermediate | GOOD | The honest history of cinewhoop ducts (why the efficiency claim died) and the 250 g arithmetic with real packs | One product; long |
| R9 | AxisFlying Bando 5 Review: The Aluminum Frame That Broke Anyway — Joshua Bardwell | https://www.fpvknowitall.com/axisflying-bando-5-review/ | article (+video) | 2026-10 | intermediate | GOOD | Carbon vs aluminium explained through a real crash test | Narrow topic |
| R10 | Best Antenna Position & Alignment — Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10 | intermediate | GOOD | Why antennas must stay clear of carbon (RF blocking) | Radio detail beyond this topic |
| R11 | DJI Avata 2 vs 5-Inch FPV Drones — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article | 2025-05 | beginner | GOOD | Real flight time, speed, wind tolerance and repairability of a ducted goggle drone vs a 5″ | DJI availability in India is another topic |
| R12 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07 | intermediate | GOOD | Why 7″ is more efficient; sub-250 4″ long-range option; link and battery realities | Generic legal advice; the published page still contains unfinished "[xxx …]" placeholders |
| R13 | Introduction to 2.5″ Ultra-light Micro Quads (Toothpicks) — Oscar Liang | https://oscarliang.com/ultralight-micro-quad-toothpick/ | article | 2019-10 | intermediate | OUTDATED | Original toothpick definition and AUW guidelines | 2019 parts (FrSky, analog); superseded by R3 and R7 |
| R14 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07 | beginner | GOOD | A compact table of FPV types by prop size and purpose | Very brief; product-led |
| R15 | Drone Rules, 2021 (Gazette, G.S.R. 589(E)), Rule 5 and Rules 13, 36, 44 — Ministry of Civil Aviation | https://egazette.gov.in/WriteReadData/2021/229221.pdf | primary law (PDF) | 2021-08 (in force Nov 2026, as amended) | deep | EXCELLENT (as a source) | The authoritative weight classes and what each class needs | Legalese; read alongside the 2022 amendment (licence → certificate) |

**Link or build?** Both. For frame basics and the general size overview, link R1 and R2; R3 is the reference for weights by class. These are excellent, current and honest about trade-offs. No existing resource does what this topic needs as a whole:

- a dated, cross-class table of all-up weight with and without a camera, real (not box) flight time, speed, range, noise and crash cost;
- crash costs in ₹ from Indian retailers;
- India's Rule 5 "including payload" weight-class arithmetic;
- a mapping of classes to Indian flats, terraces, parks, fields and hills.

**We must build:**

- the per-class ladder table;
- the 250 g / 2 kg weight-budget calculator;
- the box-vs-real and kinetic-energy explainers;
- the India space-matcher.


## fpv-subgenres — FPV flying styles, including FPV wings, and which fit scenic flying

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | FPV Drone Guide (sections "Drone Sizes and Types" and "Identify Your Flying Style") — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2026-09 | beginner | EXCELLENT | Best single overview of sizes and styles | Affiliate links; not India-aware; outdated speed record |
| R2 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07 | beginner | GOOD | Five-minute map of FPV vs camera vs toy drones | Calls FPV "fully manual"; ignores goggle drones' assisted modes |
| R3 | DJI Avata 2 vs 5-Inch FPV Drones — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article + video | 2025-05 (upd. 2026-11) | beginner | EXCELLENT | Honest trade-offs: speed, wind, dives, repair, cost | DJI availability in India not covered |
| R4 | Best Cinewhoops in 2026 — Oscar Liang | https://oscarliang.com/cinewhoop/ | article | 2026-10 | beginner–intermediate | GOOD | Cinewhoop sizes and the 250 g line | Buyer's-guide bias; no ₹ |
| R5 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07 (upd. 2026-11) | intermediate | EXCELLENT (mindset) | Risk thinking, "not your first drone", sub-250 long-range advice | Legal section generic; band advice not India-specific |
| R6 | Flywoo Explorer LR4 with DJI O4 Pro review — Oscar Liang | https://oscarliang.com/flywoo-explorer-lr4-o4-pro/ | article + video | 2025-06 (upd. 2026-10) | intermediate | GOOD | How battery choice moves a cruiser across 250 g | Product review |
| R7 | How to Launch and Land an FPV Wing — Oscar Liang | https://oscarliang.com/launch-land-fpv-wing/ | article + video | 2025-09 | beginner | EXCELLENT | The best plain-English wing launch and landing guide | No INAV set-up; not India-aware |
| R8 | Heewing T1 Ranger with INAV — Oscar Liang | https://oscarliang.com/heewing-t1-inav-matek-f411-wte/ | article | 2023-03 (upd. 2024-07) | intermediate | GOOD (concepts) / OUTDATED (firmware) | Why a flight controller helps; auto-launch and return-to-home testing | Uses INAV 5.1; INAV is now 9.1 or 10 rc |
| R9 | INAV docs: Navigation, Geozones, Fixed Wing Landing — INAV project | https://github.com/iNavFlight/inav/tree/master/docs | docs | live 2026 | deep | GOOD (reference) | Authoritative feature behaviour | Not beginner-friendly |
| R10 | INAV Fixed Wing Setup Guide v1.11 — Ntanas & Schlesinger | https://raw.githubusercontent.com/iNavFlight/inav/master/docs/INAV_Fixed_Wing_Setup_Guide.pdf | PDF | 2019 | intermediate | OUTDATED (appendix still useful) | "Getting started" attitude and LOS advice | Based on INAV 2.0 |
| R11 | Race Class Specifications — MultiGP | https://www.multigp.com/class-specifications/ | docs | 2026 | intermediate | GOOD | What racing classes are | US-centric |
| R12 | SOP for Drone Racing (Sporting Category) — Aero Club of India | https://aeroclubofindia.com/documents/ACI-sop-for-drone-racing-sporting.pdf | PDF | 2026-11 | intermediate | GOOD (India-specific) | How racing is governed in India | Procedural; no event calendar |
| R13 | FPV Drones hub — DroneXL | https://dronexl.co/fpv-drones/ | news hub | 2026-11 | beginner | GOOD (context) | Current state of the hobby, chase and cinematic stories | US-centric; affiliate links |
| R14 | Let's Fly! FPV pilot survey — Tezza et al. | https://ceur-ws.org/Vol-2617/paper6.pdf | paper | 2020 | deep | OUTDATED as a 2026 snapshot | The only quantitative style split | Six years old; Western sample |
| R15 | Toothpick guides — Oscar Liang | https://oscarliang.com/3-inch-toothpicks/ | article | 2020 | intermediate | OUTDATED | History of the toothpick style | Analog-era parts |
| R16 | Example-footage set | §4.4 | video | 2018–2026 | all | GOOD (inspiration) | Seeing each style | Several show flights not lawful as-is in India |

**Is existing material good enough?** For **individual styles**, yes: Oscar Liang's guides (R1–R7) are current, accurate and beginner-friendly, and we should link them for depth. Nothing on the open web **maps all FPV styles to a scenic-flying goal** with Indian legal flags, ₹ costs and a clear "ignore for now" list. FPV-wing material for India, Indian events and community coverage are missing entirely. **Conclusion: build** our own "Which FPV style fits your scenic dream?" lesson (ranked table, legal flags, ₹ ladder, footage gallery). **Link out** to R1, R3, R5 and R7 for depth, to R11–R12 for racing, and to R9 for wing autopilot details.


## fpv-system-architecture — Inside an FPV drone: the control, video and power chains, and what to learn how deeply

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How To Get Started With FPV Drone, Ultimate Beginner's Guide, Oscar Liang | https://oscarliang.com/fpv-drone-guide | article | updated 2026-11 (page header) | beginner | GOOD | Overall path: radio, simulator, size choice, system choice, safety rules [S7] | Not India-aware; affiliate site with product picks; long |
| R2 | Quadcopter Hardware Overview, Oscar Liang | https://oscarliang.com/quadcopter-hardware-overview/ | article | created 2013, last edit 2018 | beginner | OUTDATED (parts' roles still fine) | Plain-language role of each part | PDB, PPM and old receiver text is dated [S1] |
| R3 | FPV Drone Latency Explained, Oscar Liang | https://oscarliang.com/fpv-drone-latency/ | article | updated 2026-11 (page header) | intermediate | GOOD | The latency chain and typical ranges [S5] | One author; not lab data |
| R4 | Failsafe, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | current | intermediate | EXCELLENT | Exact failsafe stages and bench test steps [S3] | Written for config users, not beginners; learner needs a gloss |
| R5 | GPS Rescue, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | docs | current | intermediate | EXCELLENT | Limits and warnings of GPS Rescue [S8] | Same as R4 |
| R6 | Signal Health, ExpressLRS | https://www.expresslrs.org/info/signal-health/ | docs | 2026-11 | beginner-intermediate | EXCELLENT | RSSI vs LQI and sensitivity per mode [S2] | Radio-link only |
| R7 | Arming Sequence & Safety, Betaflight wiki | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | current | intermediate | GOOD | Why a quad will not arm [S9] | Reference, not a tutorial |
| R8 | Avata 2 specs and FAQ, DJI | https://www.dji.com/global/avata-2/specs | docs | current | beginner | GOOD (for specs) | What a closed RTF offers, official numbers [S4][S11] | Maker's claims under test conditions |
| R9 | Betaflight Getting Started | https://betaflight.com/docs/wiki/getting-started | docs | current | beginner | GOOD | One-paragraph role of the FC and the preset idea [S14] | Very short |

**Verdict:** existing material is good enough for individual parts (R1, R3-R7) but there is **no single beginner-level, India-aware explainer that shows all three chains together, how each fails, how packaging changes it, and what to learn when**. We should **build** the whole-system anatomy page, the failsafe timeline, the depth map and the answer to question 10, and **link** to Betaflight failsafe and GPS Rescue docs (R4, R5), the ELRS Signal Health page (R6) and Oscar's latency page (R3) as optional deeper reading, each with a one-line "what to look for". GetFPV Learn and Joshua Bardwell videos were not evaluated.


## fpv-video-systems-2026 — Video systems and goggles in 2026: analog, DJI, Walksnail, HDZero and newcomers

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Which FPV System Should You Buy in 2026? — Oscar Liang | https://oscarliang.com/fpv-system/ | article | 2026-10-22 | beginner to intermediate | EXCELLENT | The most current independent overview. Read the pros and cons and the "For Beginners" section | Affiliate links; US-centric; no India availability or legality; one internal inconsistency on the O4 line-up |
| R2 | FPV System Latency: Test Results and How to Measure It Yourself — Oscar Liang | https://oscarliang.com/fpv-system-latency/ | article | 2026-10-17 | intermediate | EXCELLENT | Measured latencies, and a home method anyone can repeat with a 240 fps action camera (or a phone with true 240 fps capture) | ±4 ms resolution; one tester; HDZero not included |
| R3 | Ultimate FPV Goggles Guide — Oscar Liang | https://oscarliang.com/fpv-goggles/ | article | 2025-10-18 | beginner to intermediate | GOOD | Goggle tables by system, analog modules, diversity, DVR, HDMI | A year old: no O4 Wide or Ascent goggles; some prices dated |
| R4 | Which DJI FPV Goggles Should You Get? — Oscar Liang | https://oscarliang.com/which-dji-fpv-goggles-g3-g2-integra-n3-v2/ | article | 2024-12-08 | beginner | OUTDATED (partly) | DJI goggle trade-offs | Predates O4 Wide; written when O4 support on Goggles 2 was still pending |
| R5 | DJI O4 Air Unit Series specs and FAQ — DJI | https://www.dji.com/support/product/o4-air-unit | docs | live, checked 2026-11-15 | intermediate to deep | EXCELLENT (reference) | Official latency, range, power by region, compatibility and heat guidance | Marketing "as low as" numbers; not a tutorial |
| R6 | DJI O4 Air Unit User Manual v1.0 — DJI | https://hobbydrone.cz/user/related_files/dji_o4_air_unit_series_user_manual_v1_en.pdf | docs (PDF) | 2025-01 | intermediate | GOOD | Installation, antennas, heat, Racing Mode, Canvas OSD steps | Third-party host copy; v1.0, written before O4 Wide |
| R7 | VTX (Getting started → Hardware) — Betaflight docs | https://betaflight.com/docs/wiki/getting-started/hardware/vtx | docs | 2026 | beginner to intermediate | GOOD | A neutral history and explanation of analog vs digital, plus how the OSD works in each | Brief; partly out of date on DJI (no O4) |
| R8 | HDZero docs: VTX Getting Started — HDZero | https://hdzero-docs.pages.dev/vtx-general.html | docs | 2026 | intermediate | GOOD | Pit, LP and 0 mW modes, mounting clearance, U.FL care, MSP OSD set-up | HDZero-specific |
| R9 | Choosing the Best VTX — Oscar Liang | https://oscarliang.com/video-transmitter/ | article | 2024-05-06 | beginner | GOOD | Antenna-before-power rule, pit mode, power vs heat, connectors, noise | Product picks dated; analog-heavy; legality only generic |
| R10 | Review: BetaFPV Artlynk FPV System — Oscar Liang | https://oscarliang.com/betafpv-artlynk/ | article | 2026-01-04 (updated May 2026) | intermediate | GOOD | Honest look at a budget digital system: latency, DVR quirks, 5 V warning | One system; still evolving |
| R11 | 5.8GHz FPV Channels & Frequency Chart — Oscar Liang | https://oscarliang.com/fpv-channels/ | article | 2026-09-24 | intermediate | GOOD | Analog bands, channel spacing, how many pilots can share | Not India-specific on legality |
| R12 | HDZero Goggles 2 Review — Unmanned Tech blog | https://blog.unmanned.tech/hdzero-fpv-goggles-2-review-enhanced-optics-analog-wifi/ | article | about 2025 (undated) | intermediate | GOOD | What Goggle 2 changed; full-frame vs first-pixel latency | Retailer blog; no exact date |
| R13 | OpenIPC: Open video links (FPV page) — OpenIPC | https://openipc.org/low-latency | docs | live, 2026 | deep | GOOD (for tinkerers only) | How an open digital link works; user-reported latencies by ground station | Not beginner material; numbers user-reported |
| R14 | DJI O4 Wide Air Unit … Skips the US Market — DroneXL | https://dronexl.co/2026/06/30/dji-o4-wide-air-unit-skips-us-market/ | news | 2026-06-30 | beginner | GOOD (context) | Why DJI FPV gear vanished from the US | Opinionated; US-centric |
| R15 | FPV goggle buying guide 2026 — Zbotic (Indian retailer blog) [S59] | https://zbotic.in/fpv-goggle-buying-guide-2026-dji-goggles-vs-walksnail/ | article | 2026-03-11 | beginner | AVOID | — | Line-up out of date (centres on O3 and V2, omits O4 and N3); ₹ "approximately" ranges not tied to listings; generic, unsourced legal statements |

**Verdict: link for the global picture, build for the India-specific beginner.** For a beginner in India, the best existing material is good but incomplete. Oscar Liang's October 2026 overview (R1) and latency article (R2) are current and trustworthy enough to link as "read next". DJI's specs and manual (R5, R6) are the right references for O4 owners.

We must **build our own** for:
1. A beginner-first explanation of *why* analog fades, digital freezes and HDZero sparkles, and what latency numbers mean. Existing pages assert this but don't teach it.
2. The **pairing matrix** (Table 4.3). Nothing on the web combines all systems, discontinued goggles and the features you lose.
3. **India availability and ₹ prices.** The only India-focused page found (R15) is outdated.
4. A neutral explanation of **DJI region modes** that hands legality to `india-wireless-wpc`.
5. **Heat and VTX safety** for Indian conditions.
6. The **scenic-beginner recommendation** in §3.7.


## fpv-vs-camera-drones — What "FPV" really means: how you see × who controls

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | EXCELLENT | Clearest explanation of what the stick commands in Angle, Horizon and Acro; line-of-sight acro versus FPV acro | Opinionated for early acro; no India content; affiliate links |
| R2 | Review: DJI Neo 2 Selfie/FPV Drone — Oscar Liang | https://oscarliang.com/dji-neo-2/ | article | 2026-07 | beginner | EXCELLENT | One drone across many cells; honest on Normal vs Sport vs Manual and on what a motion controller does not teach | US prices; no Indian availability; 7 Nov 2026 update stamp looks site-wide |
| R3 | DJI Avata 2 vs. 5-Inch FPV Drones: Which Drone Should You Buy? — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article | 2025-05 | beginner–intermediate | EXCELLENT | Goggle drone vs acro quad: speed, wind, dives, repairs, ongoing costs | US-centric costs; DJI Care figures are US 2025 |
| R4 | How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2025-04, updated 2026-09 | beginner | GOOD | "FPV Drone vs Camera Drone" section, simulator advice, costs, line of sight vs FPV | Treats FPV as acro by default; US$ only; long; affiliate links |
| R5 | Review: Antigravity A1 – The 8K 360 Camera Drone That Changes How You Fly — Oscar Liang | https://oscarliang.com/antigravity-a1/ | article | 2025-12 | beginner | GOOD | What 360° look-around plus a motion controller feels like; FreeMotion vs FPV mode; latency | Launch price outdated; written before the Avata 360 |
| R6 | DJI Avata 360: How Does It Compared to the Antigravity A1? — Oscar Liang | https://oscarliang.com/dji-avata-360/ | article | 2026-03 | beginner | GOOD | Single-lens vs 360° modes; no Manual mode; Avata 360 vs Avata 2 advice | Partly pre-launch; weight "around 400g" conflicts with DJI's 455 g |
| R7 | Our review of the world's first 360-degree drone, the Antigravity A1 — Space.com (James Abbott) | https://www.space.com/technology/antigravity-a1-drone-review | article | 2026-02 | beginner | GOOD | Plain statement of the debate ("camera drone, not an FPV drone"); notes the need for a spotter | Price outdated; not FPV-specialist |
| R8 | DJI Avata 360 Review: DJI's First Try at 360° FPV — DroneXL (Josh Spires) | https://dronexl.co/2026/07/19/dji-avata-360-review-first-try-360-fpv/ | article | 2026-07 | beginner | GOOD | Current (July 2026) confirmation of no acro; head tracking explained | US/EU-centric; affiliate links |
| R9 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07 | beginner | GOOD (with caveat) | Five-minute orientation: FPV vs camera vs toy drones | Conflates FPV with "fully manual"; ignores goggle and 360° hybrids; read alongside our grid |
| R10 | DJI Avata 2 User Manual (Flight Modes pages) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/DJI_Avata_2_User_Manual_v1.0_en.pdf | docs | 2024-04 | intermediate | GOOD (reference) | Primary definitions of Normal, Sport and Manual; the goggles-and-VLOS warning | Dense; 2024 edition |
| R11 | Modes — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/Modes | docs | current | intermediate | GOOD (reference) | Authoritative Rate/Acro, Angle and Horizon definitions | Not beginner-friendly; mode list only |
| R12 | Position Hold 2025.12 — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025-12 | deep | GOOD (for the myth check) | What it really takes for an FPV quad to hover hands-off | Technical; not a beginner read |
| R13 | Different Types of Drones and Uses — HoverAir | https://hoverair.com/blogs/guide/drone-types-and-uses-2026 | article | 2026-03 | beginner | AVOID | — | Manufacturer framing; reduces FPV to "racing drones" without hovering or sensors; ignores hybrids |
| R14 | The Ultimate Guide to FPV Drones — Antigravity | https://www.antigravity.tech/hub/the-ultimate-guide-to-fpv-drones | article | 2026-03 | beginner | AVOID | — | Marketing for the A1; says FPV drones are fully manual; no mention of VLOS or spotters |

**Link or build?** Existing material is excellent on individual pieces: Oscar Liang on acro versus
self-levelling (R1), on single products (R2, R5, R6) and on goggle drone versus acro quad (R3). Nothing
we found presents the two-axis grid with the 2025–26 hybrids placed in it, explains latency as distance,
or adds India's weight classes, import policy, VLOS question and ₹ costs. The generic "types of drones"
explainers conflate FPV with manual control (R9, R13, R14). **Verdict: build** the core lesson (grid,
myth checks, start-here rule, India overlay), and **link** R1, R2 and R3 as "go deeper" reading, with R7
or R8 as an optional read on 360° drones.

*Survey limits:* the shared web-search budget for this research run ran out partway through, so this
survey covers the expert, news and manufacturer pages listed above. Generic "FPV vs camera drone" pages
that appeared in search results (mostly retailer blogs) were not opened, and no video explainers
(e.g. YouTube) were assessed. A reviewer may want to check for a strong, current video before the
teachers finalise "build".


## goggle-drones-and-dji-route — Goggle and 360 camera drones, and whether the DJI route works in India

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | DJI Avata 2 vs. 5-Inch FPV Drones — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article + video | 2025-05 (updated 2026-11) | beginner | EXCELLENT | The clearest trade-off list: speed, wind, durability, repair cost, ecosystem lock-in | Affiliate links; no India legality; Avata 2 not lawfully obtainable here |
| R2 | DJI Neo 2 review — Oscar Liang | https://oscarliang.com/dji-neo-2/ | article | 2026-07 (updated 2026-11) | beginner | EXCELLENT | What each mode feels like; why the motion controller does not teach FPV; the exact kit and settings for Manual mode | US-centric prices; no India section |
| R3 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | EXCELLENT | Why self-levelling (including DJI camera drones) builds habits that do not transfer | Opinionated; Betaflight-centric |
| R4 | Antigravity A1 review — Oscar Liang | https://oscarliang.com/antigravity-a1/ | article | 2025-12 (updated 2026-11) | beginner–intermediate | GOOD | Measured latency, real flight times, no acro, fragility | Predates the 2026 stick controller and Follow Me bundle |
| R5 | DJI Avata 360 review/comparison — Oscar Liang | https://oscarliang.com/dji-avata-360/ | article | 2026-03 (updated 2026-11) | beginner | GOOD | No Manual mode; 360 resolution reality; Avata 360 versus A1 versus Avata 2 | Gives the weight as "around 400 g" (DJI: 455 g); early price estimate |
| R6 | DJI Avata 2 review — Oscar Liang | https://oscarliang.com/dji-avata-2/ | article + video | 2024-04 (updated 2026-08) | beginner–intermediate | GOOD | Manual mode, motion controller, durability, DJI Care advice | We found no evidence that Care Refresh is available in India; EU channel limits discussed |
| R7 | DJI Neo 2 User Manual v1.2, §4.1 Flight Modes — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | docs | 2025-12 | beginner (dry) | EXCELLENT (primary) | The authoritative mode list and DJI's own warning about Manual-mode limits | Long PDF; read pp. 57–58 only |
| R8 | DJI FPV Remote Controller 3 User Manual v1.2, "Using Manual Mode" — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | docs | 2026-03 | beginner | GOOD (primary) | Exactly what Manual mode is, how to enable it, sim training | Does not say which aircraft lack Manual mode |
| R9 | DJI After-Sales Service Policies — DJI | https://www.dji.com/global/service/policy | docs | live (checked 2026-11-15) | intermediate | GOOD (primary) | "No global warranty"; region-of-purchase service | Dense legal text; nothing India-specific |
| R10 | DJI Avata 360 in-depth review — DroneXL | https://dronexl.co/2026/03/27/dji-avata-360-full-review-pros-cons/ | article + video | 2026-03 | beginner | GOOD | Hands-on: no Manual mode with FPV RC 3; realistic flight time | European (CE) perspective |
| R11 | Antigravity A1 drone review — Space.com | https://www.space.com/technology/antigravity-a1-drone-review | article | 2026-02 | beginner | GOOD | Plain-English description of FreeMotion and FPV control; spotter caveat | US/UK prices; camera-drone framing |
| R12 | DJI Neo 2 review — TechRadar | https://www.techradar.com/cameras/drones/dji-neo-2-review | article | 2025-11 | beginner | OUTDATED (for modes) | Good on selfie features and real flight time | Written before Manual mode existed; reviewer did not test goggles |
| R13 | New DJI Neo 2 drone firmware adds manual FPV mode — DroneDJ | https://dronedj.com/2025/11/27/dji-neo-2-manual-fpv/ | news | 2025-11 | beginner | GOOD (news only) | Confirms the update and its hardware requirement | Thin; no flight impressions |

**Is existing material good enough?** For understanding the products and the "is it real FPV?" question,
yes: Oscar Liang's 2025–26 articles (R1–R6), refreshed in November 2026, are current, accurate and
beginner-friendly, and the teachers should **link** to R1, R2 and R3 with a one-line "what to look for".
For the India question, which decides everything here, nothing on the open web that we found is trustworthy
and current: the import prohibition with no nano exception, dealers' authorised-entity restrictions, no DJI
service centre, region-locked warranty, and the air-unit side door. We must **build** that ("Can I get a
goggle drone in India?"), together with the on-ramp synthesis table (§3.8) and a 360-resolution explainer.
Verdict: **both**.


## goggles-fit-comfort-motion-sickness — Goggles and your body: glasses, IPD, heat, fogging and motion sickness

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Ultimate FPV Goggles Guide — Oscar Liang | https://oscarliang.com/fpv-goggles/ | article | 2025-10-18 | beginner–intermediate | GOOD | The "Choosing" sections: FOV, IPD, focus, comfort, anti-fog fan, the sunlight tip; comparison tables | No motion-sickness content; not India-aware; affiliate links; some specs differ from makers (Goggles X IPD, Goggles L FOV) |
| R2 | DJI Goggles 3 User Manual v1.0, pp. 9–15 ("Wearing", "Getting Clear Vision", "Using the Corrective Lenses") — DJI | https://dl.djicdn.com/downloads/DJI_Goggles_3/20240528/DJI_Goggles_3_User_Manual_EN.pdf | docs | 2024-05 | beginner | EXCELLENT | Step-by-step IPD and dioptre setting; the "slightly lower than your glasses" rule; optician lens fitting; the forehead pad | One model only; no sickness guidance |
| R3 | DJI Goggles N3 FAQ — DJI | https://www.dji.com/global/goggles-n3/faq | docs | undated (2024–2026) | beginner | GOOD | How glasses wearers use the N3; defog; no simulator support | Marketing claim about dizziness (§7) |
| R4 | DJI Goggles 3 review — Oscar Liang | https://oscarliang.com/dji-goggles-3/ | review | 2024-04-19 | beginner | GOOD | "Display, Focus, and IPD Adjustment" and "Comfort and Fitment" sections | Pre-2025; DJI-specific |
| R5 | DJI Goggles N3 review — Oscar Liang | https://oscarliang.com/dji-goggles-n3/ | review | 2024-11-09 | beginner | GOOD | Why box goggles suit glasses wearers; eye strain | Short on comfort detail |
| R6 | Best FPV Goggles 2026: How to Choose the Right Pair — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/best-fpv-goggles-2026-how-to-choose-the-right-pair | article | 2026-03-25 | beginner | GOOD | The glasses-wearer section: box vs dial vs inserts; astigmatism | UK retailer; product recommendations are commercial |
| R7 | FPV camera angle — Oscar Liang | https://oscarliang.com/camera-angle/ | article | 2026-01-13 | beginner | EXCELLENT | Why to start at 10–15° and raise it slowly | Doesn't discuss sickness |
| R8 | Motion sickness — NHS | https://www.nhs.uk/conditions/motion-sickness/ | article | reviewed 2023-06-19 | beginner | GOOD | Plain-English cause, symptoms and self-help | Travel-focused; review date passed (Jun 2026) |
| R9 | Are Virtual Reality Headsets Safe for Eyes? — American Academy of Ophthalmology | https://www.aao.org/eye-health/tips-prevention/are-virtual-reality-headsets-safe-eyes | article | 2024-08-21 | beginner | GOOD | Eye-safety reassurance, age guidance, eye strain | VR, not FPV; US |
| R10 | Photosensitive epilepsy — Epilepsy Society | https://epilepsysociety.org.uk/about-epilepsy/epileptic-seizures/seizure-triggers/photosensitive-epilepsy | article | updated 2026-11-10 | beginner | EXCELLENT | Who is at risk, flash rates, the VR note | UK charity; not FPV-specific |
| R11 | Health and Safety Warnings, Meta Quest 3S — Meta | https://www.meta.com/legal/quest/health-and-safety-warnings/quest-3s/ | docs | undated (read 2026-11-15) | beginner | GOOD | The best general headset warnings: impairment list, breaks, children, seizures | VR headset, not FPV; collapsed sections need expanding |
| R12 | Factors Associated With Virtual Reality Sickness in HMDs (meta-analysis) — Saredakis et al., Frontiers | https://doi.org/10.3389/fnhum.2020.00096 | paper | 2020 | deep | GOOD (for teachers) | Numbers on prevalence, content, duration, age | Too technical for learners; VR, not FPV |
| R13 | Stereoscopic First Person View System for Drone Navigation — Smolyanskiy & Gonzalez-Franco, Frontiers | https://doi.org/10.3389/frobt.2017.00011 | paper | 2017 | deep | GOOD (for teachers) | The only drone-FPV pilot vs viewer sickness data we found | Tiny pilot group; stereo VR setup |
| R14 | FPV Goggle Buying Guide 2026: DJI Goggles vs Walksnail — Zbotic (Indian retailer) | https://zbotic.in/fpv-goggle-buying-guide-2026-dji-goggles-vs-walksnail/ | article | 2026-03-11 | beginner | AVOID | — | States 100°/102° goggle FOVs and DJI-goggle simulator use, both contradicted by makers [S1][S2][S9]; no glasses or sickness guidance |
| R15 | "Vertigo with DJI FPV but not with analog??" — IntoFPV forum | https://intofpv.com/archive/index.php/thread-17078.html | forum | 2021-05 | beginner | GOOD (as a real-life illustration) | Practical tricks (sit, 4:3, shrink the picture) | Community anecdote; DJI FPV V2 era |

**Is existing material good enough?** Only for the **mechanics of fit**. Oscar Liang's goggles guide
(R1) and DJI's manual pages (R2) are good enough to link for IPD and dioptre setup and comfort features.
**We must build our own** on:
- motion sickness for FPV: why it happens, passenger viewing, head tracking, uptilt, and a 2–4-week
  adaptation plan with stop rules and the medication warning. No FPV-specific beginner explainer exists
  among the sources we could reach, and Oscar Liang's beginner pages don't cover it;
- an Indian guide to glasses, astigmatism and inserts;
- fogging and heat in Indian conditions;
- cheap susceptibility tests;
- the fit-checker and fog interactives.

The general health pages (R8–R11) are good *supporting links*, but none is about FPV. The one Indian
retailer guide we found is unreliable (R14).


## gps-failsafe-recovery — GPS, failsafe and recovery: what your drone does when things go wrong

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | Written for 4.5; still valid per 2025.12 CLI | intermediate–deep | EXCELLENT | Stage 1/Stage 2, every procedure, bench and field tests | Long and dense; uses 4.5 version notes |
| R2 | 2026.6 Release Notes, GPS Rescue section — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (2026.6.1 on 2 Aug 2026) | deep | EXCELLENT | The authoritative description of the rebuilt rescue, trust_mag and optical-flow hold | Not a tutorial |
| R3 | GPS Rescue (4.4 and later) — Betaflight | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | docs | Pre-2026.6 | deep | GOOD, partly OUTDATED | Requirements, testing tips, sanity checks, troubleshooting table | Describes settings and disarm outcomes changed in 2026.6 |
| R4 | Position Hold 2025.12 — Betaflight | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025.12 ("draft v1.1") | intermediate | GOOD, partly OUTDATED | Fly-away warnings, pre-flight checks, how hold works | Still describes pos_hold_without_mag, removed in 2026.6 |
| R5 | How to Find a Lost FPV Drone — Oscar Liang | https://oscarliang.com/find-lost-quadcopter/ | article | 2026-09-11 | beginner | EXCELLENT | Every location method, with honest limits | Contains affiliate links; not India-aware |
| R6 | What's Failsafe and How to Setup — Oscar Liang | https://oscarliang.com/setup-failsafe/ | article | 2025-06-08 | beginner | GOOD | Plain-English Stage 1/2 and simple tests | Based on 4.5.2; brief on GPS Rescue |
| R7 | How to Setup GPS Rescue in Betaflight — Oscar Liang | https://oscarliang.com/setup-gps-rescue-mode-betaflight/ | article | 2025-04-12, updated 2026-08-02 | beginner–intermediate | GOOD, partly OUTDATED | Mounting, switch-based field testing, developer tips | Recommends 4.5; mentions settings removed in 2026.6 |
| R8 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09-02, updated 2026-10-17 | intermediate | GOOD | Clear explanation of trust_mag and the shared hold/rescue system | Partly written before release; affiliate links |
| R9 | Position Hold and Altitude Hold setup — Oscar Liang | https://oscarliang.com/betaflight-position-hold/ | article | 2026-01-13, updated 2026-10-22 | beginner–intermediate | GOOD | Compass or no compass, mounting, setup | Written for 2025.12 |
| R10 | FPV GPS module review — Oscar Liang | https://oscarliang.com/gps-review/ | article | 2026-04-11, updated 2026-08-02 | beginner | GOOD | Real cold-start and satellite numbers | US$ and AliExpress prices; one test site |
| R11 | FPV drone beepers — Oscar Liang | https://oscarliang.com/beeper-fpv-drone/ | article | Updated 2026-08-03 | beginner | GOOD | Beeper types, self-powered buzzers, setup | Affiliate links |
| R12 | Failsafe.md — INAV | https://github.com/iNavFlight/inav/blob/master/docs/Failsafe.md | docs | Master branch, Nov 2026 | intermediate | GOOD | INAV procedures and RTH safety settings | Says a compass is required (outdated) |
| R13 | INAV 9.1.0 release notes — INAV | https://github.com/iNavFlight/inav/releases/tag/9.1.0 | docs | 2026-07-09 | deep | GOOD | What changed in position hold and GNSS defaults | Not a tutorial |
| R14 | DJI Avata 2 User Manual (RTH, pp. 45–46) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | manual | v1.0 (file Jan 2025) | beginner | GOOD | Exact RTH rules and limitations | Long PDF; firmware may change behaviour |
| R15 | DJI Neo 2 User Manual (section 4.3) — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | manual | v1.2 (Dec 2025) | beginner | GOOD | Advanced RTH, signal-loss options | Long PDF |
| R16 | SIB 2022-02R4 on GNSS outages — EASA | https://ad.easa.europa.eu/ad/2022-02R4 | docs (PDF) | 2026-07-22 | intermediate | GOOD | Authoritative definitions of jamming versus spoofing and their effects | Written for airliners, not drones |
| R17 | GPS Spoofing: Final Report — OPSGROUP | https://ops.group/blog/gps-spoofing-final-report/ | report | 2024-09-06 | deep | GOOD (background) | Where spoofing happens, including the India/Pakistan border | 2024 data; aviation-focused |
| R18 | GPSJam daily interference map | https://gpsjam.org/ | interactive | Daily | beginner | GOOD with caveats | Check a region and date yourself | Aircraft data, 24-hour cells; not ground-level |
| R19 | Betaflight Position Hold Demo — Oscar FPV (YouTube) | https://www.youtube.com/watch?v=6DAF-CDdKdU | video | 2026-01-14 | beginner | GOOD | Seeing hold with and without a compass [S45] | 2025.12-era |
| R20 | Betaflight Rescue Mode (BF4.4) — Oscar FPV (YouTube) | https://www.youtube.com/watch?v=DHg7Snr8jiM | video | 2023-01-31 | beginner | OUTDATED | Shows the rescue phases visually [S46] | Pre-2025.12 firmware |

**Verdict: both link and build.** Excellent material exists for the mechanics: Betaflight's Failsafe guide and 2026.6 release notes, Oscar Liang's lost-drone and failsafe articles, and the DJI manuals. The site should link to these with a "what to look for" note. Nothing existing is current, beginner-friendly *and* ecosystem-neutral on what each system does when the link drops. Most rescue and hold tutorials predate 2026.6, and none covers GNSS jamming and spoofing for Indian pilots, NavIC and GAGAN, or India-specific lost-drone advice. The teachers should build: (1) a "what happens when the link drops" explainer with the decision tree and timeline widget; (2) a 2026.6-current requirements and failure-modes page for every hold and return mode; (3) the GNSS-interference page for India, once the official figures are verified; and (4) a short NavIC/GAGAN answer.


## growth-paths-and-paid-work — Beyond year one: growth paths, paid FPV work and drone careers in India

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Aerial Filming — India Cine Hub (MIB/NFDC) | https://indiacinehub.gov.in/permission/aerial-filming | docs | updated 2026-11-02 | beginner | GOOD | Official route for drone filming (DigitalSky, 2 months' notice), nodal officer | Thin; written for productions, not weddings |
| R2 | Domestic Projects — Step-by-Step Guide — India Cine Hub | https://indiacinehub.gov.in/permission/step-by-step-guide/domestic-projects | docs | 2026 (live) | beginner | GOOD | How an Indian production applies; that ICH is optional | Not about drones specifically |
| R3 | FAQs — India Cine Hub | https://indiacinehub.gov.in/about-us/FAQs | docs | 2026 (live) | beginner | GOOD | Fees, lead times, ads/music videos excluded for foreign agencies, wireless gear | Foreign-production focus |
| R4 | BCCI invites proposals for supply of dronecam and buggycam — BCCI | https://www.bcci.tv/news/article/board-of-control-for-cricket-in-india-bcci-invites-proposals-for-supply-of-dronecam-and-buggycam-for-bcci-events | primary notice | 2025-09-16 | intermediate | EXCELLENT (as a market signal) | What a top Indian sports buyer demands: turnover, ICC experience, MoCA permissions | Not a tutorial; full RFP is paid |
| R5 | Copyright Act, 1957 (as amended) — IP India | https://ipindia.gov.in/storage/uploads/docs-operator/910cd3b9-98b0-4713-bbd8-db4d02f95d1c.pdf | statute | current consolidation | intermediate | EXCELLENT | s.17(b) (client owns commissioned work) and s.19 (assignment) | Legal text; needs our plain-English summary |
| R6 | DTC 01/2023 Issue 02: Train the Trainer, Instructor Rating — DGCA | https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=qhwF3J3niNNi4xhCuLz08Q%3D%3D | official circular | 2026-06-05 | deep | GOOD | Exact route to becoming a drone instructor | Dense; partly scanned |
| R7 | SwaYaan, PMKVY and RPTO training numbers (Lok Sabha reply) — PIB | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2245059 | official release | 2026-03-25 | beginner | GOOD | Skilling routes (ITI trades, PMKVY, M.Tech UAS) and PLI job count | Government framing; no salaries |
| R8 | Drone startup funding slumps in 2026 — Business Standard (Blueprint) | https://www.business-standard.com/blueprint-defence-magazine/data/drone-startup-funding-slumps-in-2026-126110700593_1.html | article | 2026-11-10 | intermediate | GOOD | Balanced data on the defence boom and cooling | Defence lens; paywall risk |
| R9 | Drone hub 2030: India's distant dream — Business Standard (Blueprint) | https://www.business-standard.com/blueprint-defence-magazine/reports/drone-hub-2030-india-s-distant-dream-125110701420_1.html | article | 2025-11-07 | deep | GOOD (for the skills section only) | Why integration skills are scarce in Indian drone makers | Mostly about large military drones; skip the operational parts |
| R10 | An FPV Drone Tour Brings the Marriott Marquis to Life — DroneXL | https://dronexl.co/2025/11/25/fpv-drone-tour-marriott-marquis-new-york/ | article | 2025-11-25 | beginner | GOOD | What a professional hospitality one-take involves: days, consent, budget | US case; no Indian rates |
| R11 | Best 3D printers for FPV — Oscar Liang | https://oscarliang.com/3d-printer/ | article | 2024 text; links updated 2026-07 | beginner | GOOD | Which printer and materials (TPU, PETG) for FPV parts | US prices; affiliate links |
| R12 | SOP for Drone Racing (Sporting Category) — Aero Club of India | https://aeroclubofindia.com/documents/ACI-sop-for-drone-racing-sporting.pdf | official SOP | 2026-11 | intermediate | GOOD | How racing is sanctioned and licensed in India | Procedural; no event calendar |
| R13 | GST registration help — GST portal | https://www.gst.gov.in/help/enrollmentwithgst | docs | 2026 (live) | beginner | GOOD (procedure) | How to register online | Does not state thresholds |
| R14 | FAQs on GST on Services — GST Council | https://gstcouncil.gov.in/sites/default/files/2024-02/services-clarification.pdf | FAQ | 2017–18 (uploaded 2024) | intermediate | OUTDATED (but threshold still cited) | ₹20 lakh / ₹10 lakh registration threshold | Old; confirm with a CA |
| R15 | 3-Day FPV Drone Flying Specialist Course — FlapOne | https://www.flapone.com/drone/drone-pilot-training/become-specialised-in-fpv-drones-flying | course page | undated (live) | beginner | AVOID (as career advice) | Fee and syllabus only | "100% Job Assistance" marketing; not an RPC |
| R16 | How Much Do Drone Pilots Make in India — InsideFPV | https://insidefpv.com/blogs/blogs/how-much-do-drone-pilots-make-in-india | blog | 2023-12-04 | beginner | AVOID | — | Untraceable salary figures; says you need an FAA certificate |
| R17 | Drones: Everything You Need To Know — WedMeGood | https://www.wedmegood.com/blog/drones-everything-you-need-to-know-and-more | blog | 2017-02-08 | beginner | OUTDATED | Etiquette (land during the ceremony) | No law, no prices, pre-2021 rules |

**Is existing material good enough?** No, not for this topic. Official pages (R1–R7, R12–R13)
are accurate but fragmented and written for productions, schools or taxpayers, not for a hobbyist
wondering whether to take a ₹15,000 wedding job. Nothing on the open web explains, for India, the
250 g commercial line together with contracts, copyright, GST, venue and police permissions and
realistic earnings, and Indian career content we found is marketing (R15, R16). **Build** an
India-specific "From hobby to paid work" lesson with the decision widget, checklist and cost
calculator (§8); **link out** to R1–R3 for film permissions, R4 as a market example, R5 for the
copyright text, R6–R7 for careers, R10 for what professional one-takes involve, R11 for 3D printing
and R12 for racing.


## hd-cameras-and-stabilisation — Recording cameras, settings and stabilisation, including 360 capture

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Common Filming Tips & Issues — Gyroflow docs | https://docs.gyroflow.xyz/app/getting-started/common-filming-tips-and-issues | docs | current Nov 2026 | beginner | EXCELLENT | Clear explanation of the shutter and motion-blur problem | Short; GoPro-centric example |
| R2 | DJI page incl. "Gyrogate" — Gyroflow docs | https://docs.gyroflow.xyz/app/getting-started/supported-cameras/dji | docs | updated for 1.7.0 | intermediate | EXCELLENT | Required DJI settings, vibration fixes, the 2026 gyro issue and the rescue path | Assumes Gyroflow basics |
| R3 | Input Data / Optical correction — Gyroflow docs | https://docs.gyroflow.xyz/app/advanced-usage/input-data | docs | 1.7.0 | deep | GOOD | Every Optical correction option | Technical; no screenshots of results |
| R4 | Gyroflow v1.7.0 release notes — GitHub | https://github.com/gyroflow/gyroflow/releases/tag/v1.7.0 | docs | 2026-11-07 | deep | GOOD | What changed in Nov 2026 | Project's own claims |
| R5 | How to Use Gyroflow — Oscar Liang | https://oscarliang.com/gyroflow/ | article | 2025-07 (v1.6.1) | beginner | GOOD (OUTDATED for 1.7) | Step-by-step workflow | No Optical correction; no shutter advice |
| R6 | New Gyro in DJI O4 Pro… — Oscar Liang | https://oscarliang.com/dji-o4-pro-gyro-stabilization-issue/ | article | 2026-05, upd. 2026-11 | intermediate | GOOD | Symptoms, serial decoding, workarounds | Pre-dates the 1.7.0 rescue; comments are anecdotal |
| R7 | DJI O4 Pro setup & best settings — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-pro/ | article | 2025-01, upd. 2026-08 | beginner | GOOD | Recording recipes, bitrate table, vibration tips | Uses 180° with ND. Also has a section on unlocking higher transmit power ("FCC mode"), which the author says to use only where legal; its legality in India belongs to india-wireless-wpc, so never link it without that warning |
| R8 | How to use ND Filters on FPV Drones — Oscar Liang | https://oscarliang.com/nd-filter-fpv/ | article | 2018/2022, links 2026 | beginner | GOOD | ND basics, stacking, 180° vs 90° | GoPro-centric |
| R9 | GoPro on FPV drones – settings — Oscar Liang | https://oscarliang.com/gopro-settings-fpv/ | article | 2025-01 | beginner | GOOD | GoPro recipes for HyperSmooth vs Gyroflow | Pre-Mission 1 |
| R10 | Osmo Action 6 vs HERO13 — Oscar Liang | https://oscarliang.com/dji-osmo-action-6/ | review | 2026-07 | beginner | GOOD | Which action camera, weights, settings | Silent on stabilisation and heat |
| R11 | Maximum Shutter Angle — GoPro Labs | https://gopro.github.io/labs/control/maxshut/ | docs | 2026-10 | intermediate | GOOD | Manufacturer view on shutter angle and stabilisation | Labs firmware only |
| R12 | DJI O4 FAQ (EIS usage notice) — DJI | https://www.dji.com/global/o4-air-unit/faq | docs | current | intermediate | GOOD | Why RockSteady shakes (24 kHz PWM), heat | Terse |
| R13 | Antigravity A1 review — Oscar Liang | https://oscarliang.com/antigravity-a1/ | review | 2025-12 | beginner | GOOD | What 360° reframing really yields | Not India-relevant for buying |
| R14 | DJI Avata 360 vs A1 — Oscar Liang | https://oscarliang.com/dji-avata-360/ | article | 2026-03 | beginner | GOOD (weight outdated) | 360° vs normal quality trade-off | Says ≈400 g; DJI spec is ≈455 g |
| R15 | Best 360 Camera for FPV — Oscar Liang | https://oscarliang.com/360-camera-fpv/ | article | 2020-06 | — | OUTDATED | — | All cameras obsolete |
| R16 | Naked GoPro Hero 6 — Oscar Liang | https://oscarliang.com/naked-gopro/ | article | 2020-06 | — | OUTDATED | Historical | — |
| R17 | Best action cameras for FPV — Oscar Liang | https://oscarliang.com/action-camera/ | article | 2024 | beginner | OUTDATED | Older weights | No O4 Pro or Action 6 |
| R18 | UV, CPL and ND filters — Oscar Liang | https://oscarliang.com/uv-cpl-nd-filters/ | article | 2025-05 | beginner | GOOD | When a CPL helps (water) | Brief |
| R19 | SD cards for FPV — Oscar Liang | https://oscarliang.com/sd-cards-fpv/ | article | 2022 | beginner | GOOD (dated) | V30 / V60 guidance | Old brand list |
| R20 | DJI Osmo 360 downloads (DJI Studio specs) — DJI | https://www.dji.com/global/360/downloads | docs | 2026-11 | — | GOOD reference | Laptop needs for 360° | Not a tutorial |

**Verdict.** Existing material is good enough to **link** for the Gyroflow workflow and the 2026 O4 Pro rescue (R1–R4, with R5 for the basic steps), for camera-specific settings (R7, R9, R10) and for ND basics (R8). It is not good enough for a beginner in India in four areas, so we must **build** them: an India light-recipe guide (none exists); one evidence-based explainer on 180° versus 90° shutter, because the existing sources conflict; a 2026 primer on 360° capture, as the only FPV guide dates from 2020; and a planner for storage, weight class and ₹ costs. Video tutorials were not assessed in this session (§10).


## india-airspace-map-zones — India's drone airspace map: zones, distances, permissions and the pre-flight check

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | DigitalSky Airspace Map — AAI | https://digitalsky.aai.aero/digital-sky-map | interactive | live (Nov 2026) | beginner | EXCELLENT (as the tool) | The only legal check (Rule 21); layers; "Visualization of Zones" panel | No tutorial; slow first load; details only on this page; codes, not names |
| R2 | DigitalSky FAQ — AAI | https://digitalsky.aai.aero/faq | docs | undated (live Nov 2026) | beginner | GOOD | Airport sub-zones; temporary red zone up to 96 h; zones appear after approval | Written for zone creators; nothing on 400 ft, hobby permissions or the old URL |
| R3 | "Ministry of Civil Aviation releases India's airspace map for drone operations" — PIB | https://pib.gov.in/PressReleasePage.aspx?PRID=1757850 | article | 2021-09-24 | beginner | GOOD (definitions) | Its "top 10 features" list is still the clearest official summary of green and yellow | Old DGCA address; no airport red band, temporary zones or 2024–26 changes |
| R4 | Drone Rules, 2021 (Gazette) — MoCA | https://egazette.gov.in/WriteReadData/2021/229221.pdf | docs | 2021-08-25 (Part V unamended) | deep | EXCELLENT (primary) | Rule 3 definitions and Rules 19–25 | Legal text; no diagrams |
| R5 | National UTM Policy Framework — MoCA | https://digitalsky.aai.aero/pdf/UTM-Policy-Framework.pdf | docs | 2021-10-24 | deep | GOOD | Who approves what: ATC, IAF Air Defence Clearance, zone agencies | Policy, not a how-to |
| R6 | Rajya Sabha USQ 22 (with annexure) — MoCA | https://sansad.in/getFile/annex/267/AU22_f8JInJ.pdf?source=pqars | docs | 2025-02-03 | intermediate | GOOD | The 86% figure and zone counts | Snapshot; misleading "coastal" label |
| R7 | "India's Drone Ecosystem" — PIB Research Unit | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | article | 2026-02-17 | beginner | GOOD | eGCA versus DigitalSky split | Repeats the 2021 "90%" claim |
| R8 | "Drone Law in 2025: India & Global Year in Review" — Sigma Chambers | https://www.sigmachambers.in/post/2025-drone-law-wrap | article | 2026-01-05 | intermediate | GOOD | Context: eGCA move, draft Bill | No map guidance |
| R9 | "What is the Air Space Map of India?" — insideFPV | https://insidefpv.com/blogs/blogs/what-is-the-air-space-map-of-india | article | 2023-12-04 | beginner | OUTDATED | Readable overview of the 2021 zones | Dead DGCA URL; no airport red band or temporary zones |
| R10 | "Indian Airspace Zones: Where Can You Fly Your Drone" — Zbotic | https://zbotic.in/indian-airspace-zones-where-can-you-fly-your-drone/ | article | 2026-04-01 | beginner | AVOID | — | Pre-2021 "25–45 km" yellow zones; invented green-zone flight-plan duty; dead URL |
| R11 | "Drone Airspace Compliance & Pre-Flight Planner" — AerooTribe | https://www.aerootribe.com/airspace-map | interactive (demo) | undated | beginner | AVOID | — | Marketing page; static demo; wrong on the 8–12 km band |
| R12 | GEO Zone Information — DJI FlySafe | https://fly-safe.dji.com/nfz/nfz-query | interactive | undated | beginner | GOOD (DJI owners only) | Understanding DJI's own geofence warnings | Not India's legal map; some zones hidden |
| R13 | "Where you can fly (points 3 to 9)" — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/ | article | undated | beginner | GOOD (concept only) | Clear plain-English treatment of height over hills and cliffs | UK law, not India |

**Is existing material good enough?** Only partly. The official map (R1), the FAQ (R2), the PIB definitions (R3) and the Rules (R4) should be linked, and the learner told to use R1 before every flight. But no existing explainer is current, accurate and beginner-friendly on what changed in 2025–2026: the AAI address and the expired DGCA certificate, the 0–5 km airport red band, how temporary zones appear and how fast, the large IAF zones, what the map means around Indian cities, how to measure 400 ft in hills, how to get permission in practice, and a check routine for when the portal fails. The popular Indian web pages are outdated or wrong (R9–R11). **We must build our own** lesson, diagrams and the "map-check record" routine, linking to R1–R4 for the authoritative parts. No videos were evaluated (search budget exhausted).


## india-buying-new-safely — Buying new in India: retailers, counterfeits, scams, warranty and consumer rights

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | National Consumer Helpline (NCH 2.0) — Department of Consumer Affairs | https://consumerhelpline.gov.in/public/ | official portal | live 2026 | beginner | GOOD | How to lodge a grievance (phone, WhatsApp, app); what NCH can and cannot do | Generic; nothing FPV-specific; FAQ partly dated |
| R2 | e-Jagriti — Department of Consumer Affairs / NIC | https://e-jagriti.gov.in/ | official portal (help docs, videos, FAQ) | live (updated 28 Oct 2026) | beginner–intermediate | GOOD | Filing a Commission complaint online; fee table; case tracking | Script-heavy site; FAQ answers hidden in accordions; help docs not reviewed in depth |
| R3 | "e-Jagriti Wins Silver Award…" — PIB | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2269994&reg=48&lang=2 | press release | 2026-06-07 | beginner | GOOD | Confirms e-Daakhil's replacement; real case timelines | Promotional tone; showcased cases are not averages |
| R4 | "Spot the Scam" brochure — I4C, MHA | https://i4c.mha.gov.in/cyber-awareness-material/book/Spot%20the%20Scam%20Brochure.pdf | 2-page brochure (English/Hindi) | 2026 | beginner | EXCELLENT | Fast, India-specific scam patterns (fake screenshots, refund scams, digital arrest) | Not about shopping or drones specifically |
| R5 | "Digital Arrest" advisory TAU/ADV/003 — I4C | https://i4c.mha.gov.in/theme/resources/advisories/ADVISORYTAU-ADV-003DigitalArrest06.03.2025.pdf | advisory | 2025-03-06 | beginner | GOOD | The fake courier/customs "parcel" call, step by step | One pattern only |
| R6 | Fraud Disclaimer — Delhivery | https://www.delhivery.com/fraud-disclaimer | company notice | 2026 | beginner | GOOD | What a real courier will and won't ask; examples of fake domains | Company-centric |
| R7 | Fraud Awareness — Blue Dart | https://www.bluedart.com/web/guest/fraudawareness | company notice | undated | beginner | GOOD | Link-payment and OTP scams; genuine duty versus fake fees | Short |
| R8 | Reserve Bank – Integrated Ombudsman Scheme, 2026 — RBI | https://rbidocs.rbi.org.in/rdocs/content/pdfs/RBIOOS01072026OB_E.pdf | scheme text | in force 2026-07-01 | deep | GOOD (primary) | Exact conditions and compensation limits | Legal text; needs a summary |
| R9 | Credit Card Transaction Disputes — SBI Card | https://www.sbicard.com/en/faq/transaction-dispute.page | FAQ | live 2026 | beginner | GOOD | Plain-English dispute grounds, windows and outcomes | One issuer; other banks differ |
| R10 | Consumer Protection (E-Commerce) Rules 2020 and 2026 amendment — DoCA | https://consumeraffairs.gov.in/public/upload/files/E%20commerce%20rules_1732703966.pdf ; https://consumeraffairs.gov.in/public/upload/admin/cmsfiles/whatsnews/E_Commerce_Amendment_Rules_2026_2026-09-11_18-12-39.pdf | Gazette PDFs | 2020-07-23; 2026-09-09 | deep | GOOD (primary) | Rules 4, 6 and 7: what sellers must show and may not refuse | Legalese; the 2026 PDF needs OCR for numbers |
| R11 | "Where to Buy Genuine Drone Parts in India (Avoid Fakes)" — Robocraze blog | https://robocraze.com/blogs/post/where-to-buy-genuine-drone-parts-in-india-without-getting-burned-by-fakes | retailer blog | 2026-06-15 | beginner | AVOID (as store guidance) | Generic red-flag list is fine | Self-published; steers readers to the author's own catalogue |
| R12 | Where to Buy / Retailers map — iFlight, GEPRC, TBS, ToolkitRC | https://www.iflight.com/en-where-to-buy ; https://geprc.com/where-to-buy/ ; https://www.team-blacksheep.com/map ; https://www.toolkitrc.com/category/where-to-buy/ | official dealer lists | undated (live) | beginner | GOOD (tool) | Check a shop's authorised status by web address | Undated; partial; name confusion (FPVStore) |
| R13 | Statement on counterfeit products — SpeedyBee | https://www.speedybee.com/product_images/header_images/Solemn%20Statement%20on%20the%20Prevention%20of%20Counterfeit%20Products.pdf | statement | 2025-05-30 | beginner | GOOD | A real FPV counterfeit case and the maker's advice | Global, not India-specific |
| R14 | BIS Care app — Bureau of Indian Standards | https://www.bis.gov.in/bis-apps/?lang=en | app page | live | beginner | GOOD (tool) | Verify R-numbers on adapters, PSUs and power banks | Does not cover hobby chargers or LiPos as such (see charging dossier) |
| R15 | After-Sales Service Policies — DJI | https://www.dji.com/global/service/policy | policy | live 2026 | intermediate | GOOD (primary) | Why grey-market DJI has no warranty in India | Dense; nothing India-specific |
| R16 | Returns Policy — Flipkart | https://www.flipkart.com/pages/returnpolicy | policy | live 2026 | beginner | GOOD | Category windows, open-box refusal | The product page overrides it; seller or brand decides defects |

**Link or build?** For the **official steps** (NCH, e-Jagriti, 1930, Chakshu, RB-IOS, card disputes), existing government and company pages are accurate and current. Link to R1, R2, R4, R6 and R9, telling the learner exactly which step each one covers. Nothing found covers **buying FPV gear safely in India** as a whole. There is no independent, evidence-based comparison of Indian FPV shops; the only "where to buy" guide found is self-published by a shop (R11). No drone-buyer scam catalogue, seller checklist or "what to do now" escalation flow exists either. **We must build** the retailer evidence table (refreshed each update), the drone-specific scam catalogue, the new and used vetting checklist, the payment-protection comparison and the escalation timeline or decision tree. Caveat: the search outage means Indian YouTube and community guides were not surveyed (open question 3).


## india-commercial-line-and-rpc — When hobby becomes commercial, and the Remote Pilot Certificate route

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Skill Development & IT Division page — Ministry of Civil Aviation | https://www.civilaviation.gov.in/sdit-section | official web page | 2026-10-22 | beginner | GOOD | Official one-screen timeline of drone reforms; current counts of RPTOs, RPCs and type-certified models; confirms applications are on eGCA | Does not explain the nano/micro exemptions or the commercial line; counts change monthly |
| R2 | Drone Rules, 2021 — Gazette of India | https://egazette.gov.in/WriteReadData/2021/229221.pdf | statute (PDF) | 2021-08-25 | deep | GOOD (as reference) | Read Rules 5, 13, 31–36 and 44 yourself; short and readable | Says "licence" (changed to "certificate" in 2022); bilingual layout; amendments are separate documents |
| R3 | Process for Issuance of Remote Pilot Certificate (eGCA user manual) — DGCA | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Drone%20-%20User%20Manual%20Process%20to%20Issuance%20of%20Remote%20Pilot%20Certificate.pdf | slide manual | 2025-08 | beginner | GOOD | DGCA's plainest one-line statement of who needs an RPC; shows what happens on eGCA | Written for RPTOs; screenshots; no legal analysis |
| R4 | Drone Training Circular 02 of 2022 (RPC syllabus) — DGCA | https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=2JGOk%2F9sRM7GQbUYGKkthw%3D%3D | official circular | 2022-02-15 | intermediate | GOOD | Exactly what an RPC course teaches and how few hours you actually fly | Dense tables, hard to read on a phone; still current despite its 2022 date |
| R5 | Drone Training Circular 01 of 2026 (RPTO criteria) — DGCA | https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=eNFRqt%2FjcMq57Lvy9e2v0Q%3D%3D | official circular | 2026-05-07 | deep | GOOD (for vetting a school) | What a genuine RPTO must have: instructors, type-certified drones, simulators, fenced field, digital logs | Written for schools, not pilots |
| R6 | "Mandatory Public Disclosure" by RPTOs — DGCA public notice | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Mandatory%20Public%20Disclosure%20by%20RPTO.pdf | notice | 2025-05-29 | beginner | GOOD | The list of facts every RPTO must publish; use it as a checklist | Contains no list of RPTOs |
| R7 | Recreational Flyers & Community-Based Organizations — FAA | https://www.faa.gov/uas/recreational_flyers | official page | 2026-10-29 | beginner | EXCELLENT (as a contrast) | The clearest regulator explanation of recreational versus non-recreational flying, with examples | US law only; India's test differs |
| R8 | Drones (UAS) FAQ — EASA | https://www.easa.europa.eu/en/the-agency/faqs/drones-uas | FAQ | undated | beginner | GOOD (as a contrast) | Shows the EU's risk-based approach ignores commercial versus leisure | EU only |
| R9 | Drone Law Brief: Year in Review 2025, and May 2026 brief — Sigma Chambers | https://www.sigmachambers.in/post/2025-drone-law-wrap | law-firm newsletter | 2026-01-05 / 2026-06-08 | intermediate | GOOD | Dated, readable summaries of the eGCA move, DTC 2026 and the draft Bill's RPC clause | Commentary, not law; one claim ("extends validity") does not match the circular's text |
| R10 | Professional Drone Pilot Training — Bombay Flying Club | https://thebombayflyingclub.com/drone-pilot-training/ | RPTO course page | 2026-09-25 | beginner | GOOD (as a realistic example) | A real 5-day course: online theory, one simulator day, two flying days, 4 h 30 min of flying on Small-class (over 2 kg) training drones | Two different fees on one page; marketing tone |
| R11 | Drone Training page and 2024 brochure — IGRUA / Drone Destination | https://igrua.gov.in/drone-training | institution page + PDF | 2026-11-12 / 2024-01 | beginner | AVOID for legal claims | Useful only for course structure and prices | Brochure says an RPC is mandatory "for flying all drones", which is wrong under Rule 36 |
| R12 | How to Become a Certified Drone Pilot in 2025 — insideFPV | https://insidefpv.com/blogs/blogs/how-to-become-certified-drone-pilot | retailer blog | 2025 | beginner | AVOID | — | Says commercial certification applies to Small and above (misses micro); still describes DigitalSky issuance |
| R13 | DGCA Rules for Drone Pilot Training in India — Indian Institute of Drones | https://www.indianinstituteofdrones.com/DGCA/ | RPTO web page | undated (2018 rules) | beginner | OUTDATED | — | Reproduces the repealed 2018 CAR regime [S45] |
| R14 | FPV course pages — FlapOne Aviation; Aerophile Academy | https://www.flapone.com/drone/drone-pilot-training/become-specialised-in-fpv-drones-flying | course pages | 2026 | beginner | Use with caution | Show that FPV training is sold separately from the RPC, and what it costs | Promotional; completion certificates, not DGCA credentials |

**Is existing material good enough?** No. **We must build our own core explainer and link out for
verification.** The official sources (R1–R6) are accurate and current but fragmented and written for
regulators or schools. None explains the undefined "commercial" line, the sub-250 g route, or the
type-certificate consequence for FPV pilots. RPTO and retailer pages (R10–R14) are promotional and
sometimes wrong. Nothing on the open web, for India, covers "does monetising my footage change
anything?", whether an RPC teaches FPV, or whether an RPC is worth it for a hobbyist. We should build:

- a short explainer;
- the "Do I need an RPC?" widget;
- a myth-buster panel.

We should link to Rule 36 (R2), DGCA's eGCA manual (R3) and the syllabus (R4) as primary evidence,
the RPTO disclosure notice (R6) as a vetting checklist, and the FAA page (R7) as a clear contrast.


## india-drone-law-in-force — Indian drone law in force as of November 2026: a primary-text walkthrough for hobby pilots

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Drone Rules, 2021 (G.S.R. 589(E)) — Gazette of India [S1] | https://egazette.gov.in/WriteReadData/2021/229221.pdf | official text | 2021-08-25 | deep | EXCELLENT (as reference) | The authoritative text. Read Rules 2–5, 13–15, 21–30, 36, 42, 44 and 49–53. | Not consolidated (read with the 2022, 2023 and 2024 amendments); English starts on p.24; not beginner-friendly |
| R2 | Drone (Amendment) Rules, 2022 and 2023 — MoCA copies of the Gazette [S2][S3] | https://www.civilaviation.gov.in/sites/default/files/2025-11/drone-amendment-rules-2022-dated-11-feb-2022.pdf ; https://www.civilaviation.gov.in/sites/default/files/2024-04/Drone%20%28Amendment%29%20Rules%2C%202023.pdf | official text | 2022-02 / 2023-09 | deep | GOOD | The licence-to-certificate change and the passport alternatives | Scanned or OCR quality; the 2024 amendment is not on the MoCA site |
| R3 | Bharatiya Vayuyan Adhiniyam, 2024 — MoCA copy of the Gazette [S7] | https://www.civilaviation.gov.in/sites/default/files/2026-05/bharatiya-vayuyan-adhiniyam-2024-2_0.pdf | official text | 2024-12-11 | deep | EXCELLENT (as reference) | ss.2, 15, 17, 26, 30–33 and 43 | Says nothing drone-specific; needs explanation |
| R4 | Aircraft (Investigation of Accidents and Incidents) Rules, 2025 — MoCA copy [S14] | https://www.civilaviation.gov.in/sites/default/files/2026-05/aaib-rules-2025.pdf | official text | 2025-11-07 | deep | EXCELLENT (as reference) | Rule 2(1)(a) and its explanation, Rule 4, Schedules A and C | Dense; written for manned aviation; the drone filter is buried in an explanation |
| R5 | DigitalSky — home and FAQ (AAI-hosted) [S18][S19] | https://digitalsky.aai.aero/ | official site | undated (live 2026-11) | beginner | GOOD | Zone definitions and the live map (Rule 21) | No hobby guidance; nothing on accidents; old domain has an expired certificate |
| R6 | "Ministry of Civil Aviation notifies liberalised Drone Rules, 2021" — PIB [S24] | https://www.pib.gov.in/PressReleasePage.aspx?PRID=1749154 | press release | 2021-08-26 | beginner | OUTDATED | A readable 30-point overview of the original Rules | Pre-2022 ("licence"); pre-Adhiniyam; old DigitalSky; no accident detail |
| R7 | "India's Drone Ecosystem" — PIB Research Unit [S20] | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | backgrounder | 2026-02-17 | beginner | GOOD (context only) | Current numbers; the eGCA versus DigitalSky split | Promotional; omits the 2024 amendment; nothing on pilot duties |
| R8 | "Bharatiya Vayuyan Niyam, 2026: A Modern Rulebook for India's Skies" — PIB [S9] | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2332687 | backgrounder | 2026-11-04 | intermediate | GOOD | What the Niyam is and when it starts | Silent on drones; no Gazette link |
| R9 | "Drone Law Brief: Year in Review 2025" — Sigma Chambers [S26] | https://www.sigmachambers.in/post/2025-drone-law-wrap | law-firm newsletter | 2026-01-05 | intermediate | GOOD | The 2025 developments (eGCA, cancellations, Accident Rules, draft Bill) | Not a hobby guide; opinionated on the draft Bill |
| R10 | Accident Rules 2025 explainer — SCC Online (SCC Times) [S28] | https://www.scconline.com/blog/post/2025/11/12/aircraft-investigation-of-accidents-and-incidents-rules-2025/ | legal explainer | 2025-11-12 | intermediate | GOOD (with caveats) | The 24-hour duty and its recipients | Omits the drone design-approval filter and the penalties |
| R11 | "Drone Law in India: Legal Framework and Regulatory Overview" — Athena Legal (Legal 500) [S30] | https://www.legal500.com/intelligence/india/transport/drone-law-in-india-legal-framework-and-regulatory-overview | law-firm article | 2025-10-06 | intermediate | OUTDATED | A general overview | Omits the 2023 and 2024 amendments and eGCA; ambiguous on the Adhiniyam |
| R12 | "The Drone Rules 2021: summary and key takeaways" — Ikigai Law (Legal 500) [S29] | https://www.legal500.com/intelligence/india/transport/the-drone-rules-2021-summary-and-key-takeaways | law-firm article | 2021-09-25 | intermediate | OUTDATED | A good 2021 rule-by-rule table | Predates every amendment and the Adhiniyam |
| R13 | "Drone regulations in India" — Drone Traveller [S31] | https://drone-traveller.com/drone-laws-india/ | travel guide | updated 2026-10-18 | beginner | OUTDATED (in parts) | The foreign-visitor angle (import ban, Indian ID) | Still says "register on DigitalSky" and "passport required for D-2" |
| R14 | "Notification of an occurrence" — AAIB [S16] | https://aaib.gov.in/notificationofoccurence.html | official page | undated | beginner | GOOD (contacts only) | Where and how to notify AAIB | Cites the superseded 2017 Rules; nothing drone-specific |

**Is existing material good enough?** No, so we must **build**, while linking the primary texts (R1–R5) as "check it yourself" references. No resource on the open web walks an Indian hobby pilot through the law in force as of November 2026. None combines the Adhiniyam and its saving clause, all three amendments (most omit 2024), the eGCA move, the Accident Rules 2025 and the Niyam.

Four sub-areas have no good material at all:

1. **Accident reporting for lost or crashed hobby drones**, including the 48-hour versus 24-hour regimes and the reporting channel after eGCA.
2. **The Rule 42 R&D myth.**
3. **What the Rules do not say**: night, crowds, vehicles, water.
4. **A dated stale-claims list.**

Official explainers (PIB) are either outdated or silent on pilot duties, and law-firm articles are written for companies.


## india-drone-law-watch — What may change: the draft Civil Drone Bill, Rule 12 safety features and how to track Indian drone law

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Draft Civil Drone (Promotion and Regulation) Bill, 2025 — MoCA [S1] | https://www.civilaviation.gov.in/sites/default/files/2025-09/Draft%20Civil%20Drone%20%28Promotion%20and%20Regulation%29%20Bill%202025.pdf | docs (primary) | 2025-09-16 | deep | EXCELLENT (as reference) | The actual text. Read ss.3(1)(m)–(n), 5–9, 11, 23, 25, 27, 33, 35, 43, 45, 48 and 51 | Scanned PDF, not beginner-friendly; no explanatory note |
| R2 | Drone Rules, 2021, Rule 12 — Gazette of India [S2] | https://egazette.gov.in/WriteReadData/2021/229221.pdf | docs (primary) | 2021-08-25 | deep | EXCELLENT (as reference) | Rule 12's exact wording (Gazette pp. 28–29) | English text starts at p. 24; not consolidated |
| R3 | Rajya Sabha answer 2417, "Status of geo fencing and NPNT compliance" — MoCA [S4] | https://sansad.in/getFile/annex/271/AU2417_Gfy0x2.pdf?source=pqars | docs (primary) | 2026-08-10 | beginner | EXCELLENT | One page of official status on NPNT and geofencing | Silent rather than explicit on NPNT |
| R4 | "The Civil Drone (Promotion & Regulation) Bill, 2025 — Policy Reset or Continuity with Teeth?" — Sigma Chambers [S14] | https://www.sigmachambers.in/post/the-civil-drone-promotion-regulation-bill-2025-policy-reset-or-continuity-with-teeth-1 | article | 2025-09-25 | intermediate | GOOD | Side-by-side comparison of the Rules and the Bill; correct cognizable/compoundable split | Industry lens, nothing on hobby or FPV; mislabels the definitions as s.6(m)–(n) |
| R5 | "Drone Law Brief: Year in Review 2025" — Sigma Chambers [S15] | https://www.sigmachambers.in/post/2025-drone-law-wrap | article | 2026-01-05 | intermediate | GOOD | Stakeholder reactions and the hobbyist impact paragraph | Wrongly says the 2021 Rules exempt nano and model drones from the UIN; opinionated |
| R6 | Sigma Chambers monthly Drone Law Brief (index) [S20] | https://www.sigmachambers.in/news/categories/drones | tracker | latest 2026-11-11 | intermediate | GOOD (for tracking) | Monthly check for new developments | Not hobby-focused; commentary, not law |
| R7 | "The Civil Drone … Bill, 2025: A Closer Look" — NASSCOM [S21] | https://community.nasscom.in/communities/public-policy/civil-drone-promotion-and-regulation-bill-2025-closer-look | article | 2025-10-03 | beginner–intermediate | GOOD (with caveats) | Short, readable list of the five big shifts | Blurs cognizable vs non-cognizable; repeats the nano-UIN error; stakeholder view |
| R8 | "'Aero models, drones not same'; government urged to review draft bill" — Times of India [S23] | https://timesofindia.indiatimes.com/india/aero-models-drones-not-same-government-urged-to-review-draft-bill/articleshow/125098814.cms | news | 2025-11-05 | beginner | GOOD | The only hobby-builder voice (IAMA) | Short; IAMA's full letter not public |
| R9 | "Decoding the New Drone Bill: What You MUST Know Now" — insideFPV [S24] | https://insidefpv.com/blogs/blogs/decoding-new-drone-bill-what-must-you-know | blog | 2025-09-22 | beginner | AVOID (as explainer) | Useful only as a record of DFI's reaction | Wrong penalty range ("one to three years"); "confiscate on suspicion"; stale deadline; commercial author |
| R10 | Remote Identification of Drones — FAA [S33] | https://www.faa.gov/uas/getting_started/remote_id | docs | 2025-03-19 | beginner | GOOD (concept only) | What Remote ID is; the broadcast-module and FRIA routes | US law, not Indian |
| R11 | Certification Scheme for UAS, clauses 7–8 and Annexure E — Gazette [S3] | https://egazette.gov.in/WriteReadData/2022/232917.pdf | docs (primary) | 2022-01-26 | deep | GOOD (reference) | What "tamper-proof" and "geofencing" mean in Indian practice | 220 pages; written for manufacturers |
| R12 | PRS Legislative Research bill tracker [S7] | https://prsindia.org/billtrack | tracker | live | beginner | GOOD (for checking; empty here) | Will get a page if the Bill is introduced | Has no entry for this draft |

**Is existing material good enough?** No, so we must **build** our own. The legal analyses (R4, R5, R7) are written for industry and investors and ignore hobby pilots, FPV and self-builders. Two of them repeat the false claim that nano and model drones need no UIN today. One blurs which offences are cognizable. Nothing on the open web connects Rule 12, the Certification Scheme's anti-tamper rules and open-source firmware. No source gives a current status check or a "how to watch" routine. Link R1–R3 as primary references, R4 and R6 for readers who want to go deeper or keep watch, and R8 for the aeromodellers' view. Build the status tracker, the today-versus-draft comparison, the offence explorer and the Rule 12 and open-source explainer ourselves.


## india-fpv-community-and-getting-help — The Indian FPV community, the best resources, and how to get unstuck

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Hardware Support and Getting Help — Betaflight | https://betaflight.com/docs/wiki/getting-started/hardware-support | docs | current (policy 2026-09-28) | beginner | EXCELLENT | Where to take each kind of problem; what GitHub is not for | Global; Indian retailer support not covered |
| R2 | 5.8GHz FPV Channels & Frequency Chart — Oscar Liang | https://oscarliang.com/fpv-channels/ | article | 2026-09-24 | beginner–intermediate | EXCELLENT (mechanics) | Group channel management, IMD with worked example, digital/analog mixing tips | Its group plans use channels outside India's band; India readers must use Table 4.5 instead |
| R3 | 2026 MultiGP Rules & Regulations — MultiGP | https://docs.google.com/document/d/10eBUtlXn8cYkos_CT5hOa3BwESeHvlTWssL4ydyGzHA/edit | docs | 2026 | intermediate | GOOD | Race-day etiquette: pits, power-up, spotters, fire, frequency assignment | US references (AMA, FCC); frequency profiles not India-legal |
| R4 | How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2025-04 (edit history) | beginner | GOOD | The whole map of the hobby; a model of transparent dating | Predates ELRS 4 and Betaflight 2025.12; affiliate links; not India-aware |
| R5 | Joshua Bardwell — YouTube channel and FPV Know-It-All shopping list | https://www.youtube.com/joshuabardwell ; https://www.fpvknowitall.com/ | video / list | 2026-11-13 / 2026-11-12 | beginner–deep | GOOD | The most current product and firmware commentary | US-centric; affiliate and co-branded products; review-heavy |
| R6 | Find a chapter / FPV India chapter — MultiGP | https://www.multigp.com/chapters/view/?chapter=FPV-India | directory | live | beginner | GOOD | Find India's races, dates and organisers; free account | Racing only; listings depend on organisers logging events |
| R7 | Drones and SOP for Drone Racing — Aero Club of India | https://aeroclubofindia.com/airsports/drones ; https://aeroclubofindia.com/documents/ACI-sop-for-drone-racing-sporting.pdf | docs | 2026 | intermediate | GOOD (niche) | Who governs drone sport; FAI licence route; anti-agent notice | No beginner content; no drone events listed; site map empty |
| R8 | IntoFPV Forum — Beginner Questions | https://intofpv.com/forum-beginner-questions | forum | live (Nov 2026 posts) | beginner | GOOD | Searchable archive of answered beginner problems | Tier C; global |
| R9 | Betaflight Discord; ExpressLRS Community Discord | https://discord.betaflight.com/invite ; https://discord.gg/dS6ReFY | chat | live | beginner–deep | GOOD | Fast setup help from about 25,000 and 34,000 members | Volunteer-run; English; search before asking |
| R10 | How to stay safe in groups; About building private, safe, and secure communities — WhatsApp Help | https://faq.whatsapp.com/424124173736394/ ; https://faq.whatsapp.com/458610306367976/ | docs | current | beginner | GOOD | Group-add privacy, reporting, why groups cannot be searched | Not FPV-specific; may open in a regional language (add lang=en) |
| R11 | Telegram FAQ — Telegram | https://telegram.org/faq | docs | current | beginner | GOOD | Groups vs channels, public history, phone-number privacy | Not FPV-specific |
| R12 | ASCI Code and Guidelines (Influencer Advertising in Digital Media) — ASCI | https://www.ascionline.in/wp-content/uploads/guidelines/ASCI_Codes_Guidelines_Book.pdf | docs | guidelines 2021, addendum 2025; file 2026-11 | intermediate | EXCELLENT | The Indian disclosure labels and placement rules | Legalistic; not FPV-specific |
| R13 | Disclosures 101 for Social Media Influencers — FTC | https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers | docs | 2019-11 | beginner | GOOD | How US creators must disclose | US; 2019 |
| R14 | Add paid product placements, sponsorships & endorsements — YouTube Help | https://support.google.com/youtube/answer/154235 | docs | current | beginner | GOOD | What the "paid promotion" label means | Self-declared by creators |
| R15 | Safety Rules and RC Flying Site Procedure — Aero Modelers Association | https://www.amai.in/safety-rules/ ; https://www.amai.in/rc-flying-site-procedure/ | docs | undated | beginner | GOOD (rules) / OUTDATED (site) | Classic club field etiquette and layout | Fixed-wing wording; site news stops in 2016 |
| R16 | FPV Racing Championship rulebook — Dron-O-War (JIIT) | https://www.dronotics.in/FPV-rulebook-DronoWar.pdf | docs | 2026-04 | intermediate | GOOD (example) | What an Indian campus race demands: specs, failsafe, penalties | Student-team format; one event |
| R17 | UTL Ignition Challenge — Drone Racing (FPV Open Class) — Atria/Xcelerator | https://events.xcelerator.in/events/utl-drone-racing | event page | 2026-11 | beginner | GOOD (example) | An Indian open-class race open to hobby teams, with costs | One-off; check for updates |
| R18 | Drone Racing Circuit — TechnoXian | https://www.technoxian.com/drone-race | docs | 2026 | intermediate | GOOD (niche) | Team, coed, self-built analog racing format | RoboClub route; ₹2,950 per challenge |
| R19 | fpvdronesindia.com (forum, "India Drone Racing Cup", Hinglish racing guide) | https://fpvdronesindia.com/ | site | 2025 (last content) | beginner | AVOID | Use only as a vetting case study | Inactive hubs, unsupported "DGCA Sanctioned" claim, dated gear advice, exposed member e-mail |
| R20 | Drone Regulations India 2026: DGCA Rules for Hobbyists — Zbotic (and similar retailer law blogs) | https://zbotic.in/drone-regulations-india-2026-dgca-rules-for-hobbyists/ | blog | 2026-03-11 | beginner | AVOID | Use only as a "2026 is not proof" example | Untraceable "15m" regime and NPNT claims |
| R21 | Indian retailer YouTube channels (Robu.in Labs, insideFPV, Zbotic India) | https://www.youtube.com/@RobuInlabs ; https://www.youtube.com/@insidefpvtech ; https://www.youtube.com/@ZboticIndia | video | 2026 | beginner | AVOID as a course; Robu teardowns OK as product context | Commercial; not a structured beginner path; language not verified |
| R22 | Affiliate Program Policy — Oscar Liang | https://oscarliang.com/affiliate-program-policy/ | docs | current | beginner | GOOD (example) | What transparent affiliate disclosure looks like | — |

**Link or build?**
- **Link** for the global mechanics:
  - Betaflight's "where to get help" (R1).
  - Oscar Liang's channel article, with an India warning (R2).
  - MultiGP's race etiquette (R3).
  - The global help venues (R8, R9).
  - The official disclosure rules (R12–R14).
- **Build our own** for everything India-specific, where nothing good exists:
  - An India community map with dated entries and honest gaps.
  - **India-legal meetup channel planning.** Every existing plan we found uses out-of-band channels.
  - A guide to finding, vetting and behaving in WhatsApp, Telegram and Instagram FPV groups.
  - A date-stamp and bias checklist with Indian examples (ASCI labels, retailer blogs, the
    DigitalSky-to-eGCA change).
  - Inclusion notes.
- **No Hindi or regional-language FPV teaching material could be verified,** so if the site offers a
  Hindi path, it must be built.


## india-fpv-goggles-vlos-legality — Is flying with goggles legal in India? VLOS, spotters and the model-RPAS definition

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India | https://egazette.gov.in/WriteReadData/2021/229221.pdf | docs | 2021-08-25 | deep | GOOD | The primary text. Read Rules 3(1)(n), 5, 6, 13 and 36; the English version starts on page 24 | Bilingual 43-page PDF; amendments are separate; VLOS undefined; not beginner-friendly |
| R2 | Drone Training Circular 01 of 2026 — DGCA | https://dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=eNFRqt%2FjcMq57Lvy9e2v0Q%3D%3D | docs | 2026-05-07 | deep | GOOD (for definitions only) | DGCA's own definitions of VLOS and VLOS operation (paras 2.6 and 2.7) | Written for training organisations; the two definitions conflict |
| R3 | Certification Scheme for Unmanned Aircraft Systems (S.O. 347(E)) — MoCA and QCI | https://egazette.gov.in/WriteReadData/2022/232917.pdf | docs | 2022-01-26 | deep | GOOD (reference) | Definitions of "UAS observer" and "VLOS operation" (Gazette page 125) and the scope note on BVLOS (page 121) | Hundreds of pages of certification detail; later revisions not checked |
| R4 | Drones (UAS) FAQ — EASA | https://www.easa.europa.eu/en/the-agency/faqs/drones-uas | FAQ | undated (page © 2026) | beginner | EXCELLENT (for the observer concept) | Plain answers on whether goggles count as VLOS and what a UA observer must do | EU law, not Indian; national exceptions not covered |
| R5 | The Drone and Model Aircraft Code: Flying safely and responsibly — UK CAA | https://www.caa.co.uk/drones/open-category/drone-code/flying-safely-and-responsibly-points-1-and-2/ | article | Code amended Mar 2026 | beginner | EXCELLENT (for the observer concept) | The clearest short description of an observer's job and why goggles are not "direct sight" | UK law, not Indian |
| R6 | Recreational Flyers & Community-Based Organizations — FAA | https://www.faa.gov/uas/recreational_flyers | docs | 2026-10-29 | beginner | GOOD | The one-line US rule on co-located visual observers | US law; brief |
| R7 | Drone Regime in India Significantly Liberalised — Nishith Desai Associates | https://www.nishithdesai.com/research-and-articles/hotline/technology-law-analysis/drone-regime-in-india-significantly-liberalised-entry-of-foreign-players-permitted-4815 | article | 2021-08-30 | intermediate | GOOD | An accurate reading of the model-RPAS category and of the Rules' silence on BVLOS | 2021; no FPV or goggle discussion; predates the 2025–2026 changes |
| R8 | Drone Regulation 2026: India (Lexology Panoramic) — Sarin & Co. | https://sarinlaw.com/wp-content/uploads/2025/11/India-Drone-Regulation.pdf | article | law stated 2025-10-25 | intermediate | GOOD, with caveats | A recent law-firm overview, including the "VLOS only" view | Narrows the model purposes to "leisure"; the VLOS-only conclusion is contestable; garbled PDF text |
| R9 | Timeline of key drone regulatory developments in India — Sigma Chambers | https://www.sigmachambers.in/post/timeline-of-key-drone-regulatory-and-industry-developments-in-india | article | entries to May 2026 | intermediate | GOOD (history) | How India moved from VLOS-only CAR 2018 to the 2021 Rules, BVLOS exemptions and the draft Bill | Not about FPV; its "last updated" stamp is stale |
| R10 | FAQs on Flying Drones in India 2021 — Fox Mandal | https://foxmandal.in/?p=25682 | article | 2021-11-12 | beginner | OUTDATED | A short, correct note that model drones must stay within VLOS | Registration details from 2021 are stale |
| R11 | FPV Drone Rules in India – Legal Update for 2025 — fpvdronesindia.com forum | https://fpvdronesindia.com/community/dgca-guides/%F0%9F%9A%A8-fpv-drone-rules-in-india-legal-update-for-2025-by-legal-professional-%F0%9F%9A%A8/ | forum post | 2025 | beginner | AVOID | — | Presents unsettled points as settled; says NPNT compliance is mandatory without citing any notification |
| R12 | Drone Regulations India 2026: DGCA Rules for Hobbyists — Zbotic | https://zbotic.in/drone-regulations-india-2026-dgca-rules-for-hobbyists/ | blog | 2026-03-11 | beginner | AVOID | — | Unsupported claims: a 15 m "model aircraft" regime, NPNT mandated since 2024, BVLOS corridors |
| R13 | India DGCA Drone Regulations 2026: Everything You Need to Know — UAVMODEL Insights | https://blog.uavmodel.com/india-dgca-drone-regulations-2026-everything-you-need-to-know/ | blog | 2026-06-06 (updated 2026-11-14) | beginner | AVOID | — | Cites a "DGCA 2026 clarification" that cannot be traced and that the same site contradicts |

**Is existing material good enough? No, so build our own.** No existing resource explains the Indian
position correctly to a beginner: the primary texts are accurate but impenetrable, the law-firm notes
are from 2021 or disagree, and the beginner-facing Indian pages (R11–R13) state contested points as
settled, sometimes with invented authority. The site should build the India explanation itself (the
nano/micro split, the model definition's three conditions, the observer argument and its confidence
levels). It should **link** R5 (UK CAA) and R4 (EASA) as the best plain-language pictures of what a
spotter does, clearly labelled as foreign law that shows good practice, and offer R1 as "read the source
yourself". The sub-areas with no good material at all are how Rule 3(1)(n) interacts with goggles, the
legal minimum for an observer in India, and the effect of the draft Bill.


## india-import-customs — Importing drones and parts into India: the DGFT prohibition, classification, couriers and seizures

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Notification 54/2015-20, ITC(HS) 2022 Import Policy — DGFT | https://content.dgft.gov.in/Website/dgftprod/7d5fd1eb-ad39-4c99-b760-014223657469/Eng-Notification%2054%20dated%209%20Feb%202022%20ITC(HS)%202022%20_with%20Annexures.pdf | docs | 2022-02-09 | deep | GOOD | Page 1 and Annexure I (page 2) are the law itself, with the old and new Policy Condition 03 side by side | 87 pages, mostly unrelated tariff lines; silent on kits, couriers and classification |
| R2 | Public Notice on false Form D-2 declarations — DGCA | https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=9EBi0XAP5QtzfCC7dFgdig%3D%3D | docs | 2025-08-12 | beginner | GOOD | Two pages showing what happens to illegally imported drones even after registration | Registration-focused; link is dynamic (also reachable from DGCA's public-notices list) |
| R3 | FAQ: Courier Mode – Imports and Exports — DHL Express India | https://www.dhl.com/content/dam/dhl/local/in/dhl-express/documents/pdf/KYC%20Norms.pdf | docs | 2025-12-01 | beginner | EXCELLENT | Clear answers on KYC, IEC, gifts, timings, charges and tracking for personal courier imports | One courier's view; duty tables belong to the landed-cost chapter; nothing on drones |
| R4 | Courier Imports and Exports Regulations 2010 — CBIC | https://taxinformation.cbic.gov.in/content/html/tax_repository/customs/regulations/courier_imports_and_export_regulations_2010/active/regulation5_v1.00.html | docs | amended to 2022 | deep | GOOD | Reference for entry forms and the 30-day rule | Legal text, not explanatory |
| R5 | Lithium Battery Guidance Document 2026 — IATA | https://www.iata.org/contentassets/05e6d8742b0047259bf3a700bc9d42b9/lithium-battery-guidance-document.pdf | docs | 2026-01-01 | deep | GOOD | Why LiPos rarely ship: 30% charge and cargo-only rules | Written for shippers; not India-specific |
| R6 | Foreign Drone Imports Restricted: Boost for Make in India — Nishith Desai Associates | https://nishithdesai.com/default.aspx?id=5320 | article | 2022-02-11 | intermediate | GOOD (historical) | Clear before/after explanation, including loss of the nano exemption | 2022; nothing on kits, couriers or later enforcement |
| R7 | Drone Import & Export Rules in India — Sigma Chambers | https://www.sigmachambers.in/post/import-export-regulations-for-drones-in-india | article | 2026-06-03 | intermediate | GOOD with caveats | Current overview linking DGFT, DGCA's Aug 2025 notice and type certification | Written for businesses; contains an unverified "Form UA-8" claim; nothing on couriers or LiPos |
| R8 | CISF seizes high-end drones worth Rs 26.7 lakh at Hyderabad airport — PTI via Siasat | https://www.siasat.com/cisf-seizes-high-end-drones-worth-rs-26-7-lakh-at-hyderabad-airport-3292307/ | news | 2025-11-05 | beginner | GOOD | Short real case for "what enforcement looks like" | Baggage case; no outcome reported |
| R9 | Shipping policy — BetaFPV (similar pages: RadioMaster, iFlight, GEPRC) | https://betafpv.com/policies/shipping-policy | docs | undated (checked 2026-11-15) | beginner | GOOD | Check battery restrictions and carriers before ordering | Change without notice; India is rarely named |
| R10 | Can You Bring a Drone to India? — Evaakil | https://evaakil.com/can-you-bring-a-drone-to-india/ | article | 2026-08-08 | beginner | AVOID | — | Contradicts itself: states the DGFT ban, then claims declared baggage with a WPC licence is not prohibited; cites a ".docx" as the rule |

**Verdict: build our own, and link to the primary documents.** Nothing on the open web gives an Indian beginner the whole picture: the ban, where parts end and drones begin, how couriers and India Post work, why LiPos will not ship, and what happens on seizure. The good material is either primary text (dense: R1, R2, R4, R5), business-oriented (R7), dated (R6), courier-specific (R3) or wrong (R10). Sub-areas with **no good existing material**: the BNF and kit grey zone, classification of FPV electronics, LiPo shipping to India, seizure and redemption explained for individuals, and a dated store list. Link R3 for the courier process, R1 and R2 as "read the source" buttons, R5 for curious readers, and R8 as a case study.


## india-insurance-liability-privacy — Insurance, liability, land and privacy: flying over property, filming people and publishing in India

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Drone Rules, 2021 (Gazette) — Ministry of Civil Aviation | https://egazette.gov.in/WriteReadData/2021/229221.pdf | docs | 2021-08 | deep | GOOD | Read Rule 44 (two sentences), Rule 5 (weight classes) and Rule 36; the primary text behind every insurance claim | Long, legal English; needs our plain-English layer |
| R2 | National Drone Insurance Policy (Retail): product page — National Insurance | https://nationalinsurance.nic.co.in/products/all-products/aviation/national-drone-insurance-policy-retail | docs | 2026-09 (re-posted) | intermediate | GOOD | One page linking the wording, two-page price card, information sheet and proposal form; the most transparent Indian drone-insurance offer | 2022 documents with pre-2021 DGCA categories; ₹36,500 hull deductible not explained |
| R3 | RPAS Insurance Policy wording — Tata AIG | https://www.tataaig.com/s3/remotely_piloted_aircraft_systems_1ec00fb528.pdf | docs | 2022-06 | deep | GOOD | Read the general exclusions to see how insurers view recreational, night, BVLOS, racing and indoor flying | Commercial focus; no prices |
| R4 | DPDP Rules, 2025 Notified (Backgrounder) — PIB | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf | article | 2025-11 | beginner | GOOD | Plain overview of what the DPDP law is and does | Nothing on hobbyists or the household exemption |
| R5 | Enforcement of the DPDP Act and Notification of the DPDP Rules — Shardul Amarchand Mangaldas | https://www.amsshardul.com/wp-content/uploads/2025/11/Regulatory-Alert-Enforcement-of-DPDP-Act-and-Notification-of-DPDP-Rules.pdf | article | 2025-11 | intermediate | GOOD | The clearest table of what starts when (Nov 2025, Nov 2026, May 2027) | Written for companies |
| R6 | YouTube Privacy Guidelines — YouTube Help | https://support.google.com/youtube/answer/7671399 | docs | undated (accessed 2026-11) | beginner | EXCELLENT | What happens if someone identifiable in your video complains; what "uniquely identifiable" means | Platform policy, not law |
| R7 | Understand, find and edit your photos' locations — Google Photos Help | https://support.google.com/photos/answer/6153599 | docs | undated (accessed 2026-11) | beginner | GOOD | Shows that photos can carry location and that landmarks reveal it | Not drone-specific |
| R8 | AMA Member Guide — Academy of Model Aeronautics | https://www.modelaircraft.org/system/files/documents/AMAmemberguide.pdf | docs | 2026-01 | beginner | GOOD (comparison only) | What club liability cover looks like where it exists ($2.5 million) | US-only; does not apply in India |
| R9 | ACI Risk Mitigation Scheme circular — Aero Club of India | https://aeroclubofindia.com/documents/Circular%20ACI%3AP-116%3AAAWAM%3A2026-27.docx | docs | 2026-10 | intermediate | GOOD (niche) | The only Indian club scheme naming hobby drones; shows it is first-party cover only | Contains template placeholders; full terms not yet published; no insurer named |
| R10 | Drone insurance explainer — The Quint | https://www.thequint.com/amp/story/explainers/drone-insurance-india-status-where-why-how-coverage | article | 2023-01 | beginner | OUTDATED | Historical list of insurers | Pre-dates the 2025–2026 changes; no exclusions or prices |
| R11 | Drone Insurance India — TropoGo | https://tropogo.com/insurance/drone | article (sales page) | 2025-01 | beginner | AVOID (as teaching material) | Useful only as data: requirements and "from ₹4,000" | Sales page; misframes the legal duty as commercial-only |
| R12 | The Draft Civil Drone Bill 2025: What It Means — Maheshwari & Co. (Legal500) | https://www.legal500.com/intelligence/india/government-public-sector/the-draft-civil-drone-%28promotion-regulation%29-bill-2025-what-it-means-for-operators-and-businesses-in-india | article | 2026-06 | intermediate | AVOID (for this topic) | Confirms the Bill was still a draft in June 2026 | Misdescribes the draft's fixed no-fault sums |
| R13 | Bringing Data Protection Home? — Lorna Woods, EU Law Analysis | http://eulawanalysis.blogspot.com/2014/12/bringing-data-protection-home-cjeu.html | article | 2014-12 | deep | GOOD (for teachers and reviewers) | Why publishing and filming public space can fall outside a household exemption (EU) | EU law; persuasive only |
| R14 | R. Rajagopal v. State of T.N. — Supreme Court of India | https://indiankanoon.org/doc/501107/ | docs | 1994-10 | deep | GOOD (for teachers) | Root of the Indian civil right against publishing private matters | Long judgment; not drone-specific |
| R15 | The Drone Rules 2021 (ERGO note) — Khaitan & Co | https://www.khaitanco.com/sites/default/files/2021-09/Ergo_06092021.pdf | article | 2021-09 | intermediate | OUTDATED (still accurate on Rule 44) | Short law-firm summary confirming the Rule 44 reading | Pre-dates DPDP Rules, the draft Bill and the registration changes |

No video explainer on Indian drone insurance, liability or privacy for hobbyists could be found and checked in this session, because the search budget ran out (section 7).

**Verdict: build our own.** No existing resource explains, for a beginner in India, what Rule 44 means for a micro hobby drone, what the available policies really cost and exclude for FPV, why home and club cover do not help, whose permission is needed to take off, and how filming and publishing law (BNS, IT Act s.66E, OSA, DPDP) applies to scenic footage. The material that exists is either primary text (accurate but unreadable for a beginner), company-focused legal alerts, outdated (2023), or sales pages. Teachers should build the core lesson and interactives themselves, link R1–R3 for verification, R4–R7 for the privacy side, and R8–R9 for the club comparison, and mark R10–R12 as not recommended.


## india-police-orders-and-security-areas — Police and district orders: city-wide bans, event and border orders, possession rules and counter-drone areas

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Order u/s 163 BNSS, CP/XI(6)/163/(11)/2026 — Mumbai Police | https://mumbaipolice.gov.in/files/PressRelease/4080.pdf | docs (primary) | 2026-11-05 | beginner+ | EXCELLENT | The clearest real example of a city-wide drone order: what is banned, exact times, exceptions, penalty | Mumbai only; scanned PDF; expires 13 Dec 2026 |
| R2 | Press Release page — Mumbai Police | https://mumbaipolice.gov.in/PressRelease | docs (tool) | live | beginner | GOOD | Where Mumbai posts each new prohibitory order | Titles in Marathi; no search; several kinds of order mixed together |
| R3 | Notices: Announcements — District Amritsar | https://amritsar.nic.in/notice_category/announcements/ | docs (tool) | live | intermediate | GOOD | Model of a district notice page; English summaries of border and airport drone orders | PDFs in Punjabi; renewals sometimes posted late |
| R4 | Bharatiya Nagarik Suraksha Sanhita, 2023 (Gazette text) — via PRS Legislative Research | https://prsindia.org/files/bills_acts/bills_parliament/2023/The%20Bharatiya%20Nagarik%20Suraksha%20Sanhita,%202023.pdf | docs (statute) | 2023-12-25 | deep | GOOD | s.163 (orders), s.35 (arrest and notice), s.106, s.497–505 (seized property) | 249 pages of legal text; no commentary |
| R5 | Bharatiya Nyaya Sanhita, 2023 (Gazette text) — via PRS | https://prsindia.org/files/bills_acts/bills_parliament/2023/The%20Bharatiya%20Nyaya%20Sanhita,%202023.pdf | docs (statute) | 2023-12-25 | deep | GOOD | s.223 penalties and the "knowledge" explanation | Legal text only |
| R6 | Section 163 of the BNSS, 2023 — Sudhir Rao, Advocate | https://sudhirrao.com/insights/section-163-of-the-bharatiya-nagarik-suraksha-sanhita-2023-bnss | article | 2024-09-08 | beginner | GOOD | Plain-English walk-through of s.163, including duration and how to challenge an order | Not drone-specific; no current orders |
| R7 | Application for permission to fly a drone — Mumbai Police | https://mumbaipolice.gov.in/Dronepermission?ps_id=0 | interactive form | live | intermediate | GOOD | Shows what police permission involves (documents, location, 100 m cap, informing the station) | Built for commercial shoots; do not submit casually |
| R8 | Lynching over 'drone chor' fears: how UP cops are racing to clamp down on rumours — The Indian Express | https://indianexpress.com/article/cities/lucknow/up-man-drone-chor-hysteria-cops-battling-rumours-10291599/ | article | 2025-10-07 | beginner | GOOD | Best account of UP's police-station drone registers and confiscation drives | News report; policy text not linked |
| R9 | Drone Safety India: Expert Guide to Drone Flying Rules and Regulations — Deccan Herald | https://www.deccanherald.com/india/karnataka/bengaluru/expert-guide-what-to-know-before-flying-drones-3702109 | article | 2025-08-29 | beginner | AVOID | Popular summary of zones and of Bengaluru enforcement | Mis-cites BNS sections (s.207, s.287); says nothing on s.163 orders; mixes opinion with rules |
| R10 | City gets drone and UAV restriction zones — The Times of India | https://timesofindia.indiatimes.com/city/ahmedabad/city-gets-drone-and-uav-restriction-zones/articleshow/126848128.cms | article | 2026-01-21 | beginner | GOOD (local) | Example of a police-made zoning layer on top of the national map | Ahmedabad only; notification itself not linked |

**Is existing material good enough?** No. Nothing on the open web explains, for a beginner, that police and district orders form a separate, dated layer, how long they last, where to find them, or what happens to you and your drone if you break one. Primary sources (R1–R5, R7) are excellent for verification but are scattered, scanned, multilingual and expire monthly; the one popular guide found (R9) is inaccurate. **Build our own:** the three-layer model, a dated metro table and a border-district table with a "re-check" date, the "how to find orders" routine, and a plain-English seizure-and-recovery guide. Link to R1–R5 as the "show me the real thing" layer, and to R6 and R8 for background.


## india-prices-taxes-landed-cost — Dated ₹ price basket and tax arithmetic: GST, customs duty and landed cost

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | FAQs on Imports through Postal mode — Chennai Customs (Postal Appraising Dept.) | https://chennaicustoms.gov.in/wp-content/uploads/2025/10/FAQs-on-Import-through-Postal-Mode.pdf | official FAQ (PDF) | 2025-10 | beginner | GOOD | The clearest official table of the 30.98% personal-import stack, the gift prohibition, KYC and what happens if you refuse duty | Pre-April-2026 gift rates; cites the superseded notification 50/2017; postal only |
| R2 | FAQ – Import of Gifts and Personal Imports through Courier — Chennai Customs | https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf | official FAQ (PDF) | 2025 (pre-22 Sep rates) | beginner | OUTDATED | Courier KYC and the "other charges" list are still useful | Duty figures use IGST 28% (42.08% / 53.6%), wrong since 22 Sep 2025 |
| R3 | Drone Economy Takes Flight (factsheet) — PIB | https://pib.gov.in/FactsheetDetails.aspx?Id=150295 | official factsheet | 2025-09-18 | beginner | GOOD | Plain statement that all drones are 5%, camera or not | Drones only; silent on parts, electronics and imports |
| R4 | Recommendations of the 56th GST Council — PIB (with annexures) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555&reg=48&lang=2 | official release | 2025-09-03 | deep | GOOD (reference) | Authoritative effective date (22 Sep 2025) and every old→new rate, including 9804 IGST 28→18% | Very long; not beginner-friendly |
| R5 | Notification 9/2025-Integrated Tax (Rate), updated — ICAI copy on CBIC courier portal | https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf | legal text (PDF) | 2025-09-17 (corr. 18 Sep) | deep | GOOD (reference) | Look up any HSN's GST rate | Legal text; classification of FPV parts is left to the reader |
| R6 | Personal-import tariff cut to 10% — PIB (Budget 2026-27) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221439&reg=3&lang=1 | official release | 2026-02-01 | beginner | GOOD | One-paragraph confirmation of the 20%→10% cut and the new baggage rules | No arithmetic; no effective date |
| R7 | Customs changes, Annexure I — Budget 2026-27 TRU-I letter | https://www.indiabudget.gov.in/doc/cen/dojstru1.pdf | official letter (PDF) | 2026-02-01 | deep | GOOD (reference) | Exact effective dates: 9804 at 10% from 1 Apr 2026, SWS on all 9804, Baggage Rules from 2 Feb 2026 | 54 pages of trade detail |
| R8 | The Cheapest 5″ FPV Drone Build in 2026 — Oscar Liang | https://oscarliang.com/cheapest-fpv-drone-build/ | article | 2026-10-06 | beginner–intermediate | GOOD | Honest USD reality check ($170.66 floor, $256 branded build, $185 for radio, goggles and charger) | US/global prices; affiliate links (do not reuse them); excludes shipping and import tax by design; not India-aware |
| R9 | Shipping Policy — BetaFPV | https://betafpv.com/pages/shipping-policy | seller policy | current (read 2026-11-15) | beginner | GOOD (primary) | Shipping tiers, battery restriction for India, who pays duty | One seller only |
| R10 | Most Important Terms and Conditions — SBI Card | https://www.sbicard.com/en/most-important-terms-and-conditions.page | issuer fee schedule | current (read 2026-11-15) | intermediate | GOOD (primary) | Forex fee, the DCC fee on ₹ transactions with overseas merchants, non-refund of fees | One issuer; very long page |
| R11 | Customs Services / Optional Services / Surcharges — DHL Express India | https://mydhl.express.dhl/in/en/ship/customs-services.html | courier fee schedule | current (fuel table Nov 2026) | intermediate | GOOD (primary) | Duty processing fee, bond storage, repair export services | DHL only; GST on fees not stated |
| R12 | Centre Rationalises Drone Taxation — LiveLaw | https://www.livelaw.in/tax-cases/centre-rationalises-drone-taxation-uniform-5-gst-igst-customs-duty-relief-for-flight-simulators-312207 | news | 2025-12-05 | beginner | AVOID for learners | Confirms the old 5/18/28% slabs | The headline's "flight simulator" relief is a defence-only customs exemption and misleads hobbyists |

**Verdict: build our own, and link the official sources.** No resource we opened explains landed cost for an Indian FPV buyer end to end with current numbers. The official FAQs are accurate in parts but partly outdated (R2) or narrow (R1, R3). Expert content such as R8 is US-priced and deliberately excludes Indian duty. Fee schedules (R9–R11) are primary but scattered across a seller, a bank and a courier. Teachers should build: (1) a short explainer of the 30.98% stack and the 1.35 rule, (2) the calculator in §3.9 backed by the §4.6 data file, and (3) a dated price table. Link R1, R3, R6 and R8 as "read for verification" with the caveats above. The search budget for this session ran out before Indian community explainers (blogs and YouTube) could be surveyed, so a short follow-up scan is advisable. The gap in this area is unlikely to have closed, given how recent the changes are (Sep 2025, Apr 2026).


## india-protected-places-heritage-wildlife — Monuments, temples, forests and wildlife areas: drone rules at protected places

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Draft Do's and Don'ts for Protected Monuments and Sites — ASI | https://asi.nic.in/pdf/dosanddonts.pdf | docs | 2025-07 | beginner | GOOD | The official two-page visitor code; read the "Don'ts" items on drones and filming | Marked "Draft"; no permission procedure |
| R2 | Filming in Monuments / Filming in Forests / Aerial Filming — India Cine Hub (MIB/NFDC) | https://indiacinehub.gov.in/filming-permissions/filming-monuments ; https://indiacinehub.gov.in/filming-permissions/filming-forests ; https://indiacinehub.gov.in/permission/aerial-filming | docs | 2026-11 (site update) | intermediate | GOOD (with caveats) | Who the nodal officers are; DGCA's 2-month lead time; MoEFCC filming terms | Written for film producers; the monuments page mislinks Railway PDFs; still links the old DigitalSky address |
| R3 | "Want to shoot a film at an ASI monument? New website makes it easier" — ThePrint | https://theprint.in/feature/shoot-film-asi-monument-website-sahmat/2958111/ | article | 2026-06 | beginner | GOOD | What SAHMAT is and its steps | No drone information; 15-day claim ambiguous |
| R4 | The Wild Life (Protection) Amendment Bill, 2021 — PRS Legislative Research | https://prsindia.org/billtrack/the-wild-life-protection-amendment-bill-2021 | explainer | 2022 | intermediate | GOOD | Plain-English penalty table and sanctuary control | Describes the Bill; penalty figures match the Act |
| R5 | Rajasthan High Court on Jawai tourism, night safaris and drones — LiveLaw | https://www.livelaw.in/high-court/rajasthan-high-court/rajasthan-high-court-unregulated-jawai-tourism-night-safari-528117 | article | 2026-03 | intermediate | GOOD | A real Indian court reasoning about drones and wildlife | Interim order; the Sep 2026 final judgment came later |
| R6 | Approaching birds with drones: first experiments and ethical guidelines — Vas et al., Biology Letters | https://pmc.ncbi.nlm.nih.gov/articles/PMC4360097/ | paper | 2015 | deep | GOOD | The vertical-approach finding and the >100 m launch rule | Three waterbird species, one drone; not India |
| R7 | Unmanned aircraft systems as a new source of disturbance for wildlife: a systematic review — Mulero-Pázmány et al., PLOS ONE | https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0178448 | paper | 2017 | deep | EXCELLENT | The best evidence summary and a practical recommendation list | Pre-2017 data; written for researchers |
| R8 | DGCA declares Puri Jagannath Temple as Red Zone for 3 years — OdishaBytes | https://odishabytes.com/dgca-declares-puri-jagannath-temple-as-red-zone-for-3-years-to-bolster-security/ | news | 2025-10 | beginner | GOOD | The dated Puri facts | No map or official notice |
| R9 | ASI FAQ (headquarters) | https://asi.nic.in/HQ/faq/ | docs | undated | beginner | OUTDATED | Filming licence and photography basics | Penalties pre-2010; fees possibly old |
| R10 | How to apply for filming and photography permissions at ASI monuments — Inarch Center | https://www.inarchcenter.com/post/how-to-apply-for-filming-and-photography-permissions-at-the-historic-monuments-of-asi-with-ease | blog | 2026 (dated "Jun 15") | beginner | AVOID (as authority) | SAHMAT steps | Presents site-museum fees as monument filming fees; drone claim unsourced |
| R11 | ASI Shooting Permission guide — Line Producers India | https://lineproducersindia.in/?p=14400 | blog | 2025-12 | intermediate | AVOID | — | Commercial; no official links; fees conflict |
| R12 | Flying Drones at Kedarnath 2026 — Garhwali Traveller | https://garhwalitraveller.com/kedarnath-drone-permission-rules-gear-guide/ | blog | 2026-06 | beginner | AVOID | — | Unverified "80 m" rule and police claims [S49]; may lead beginners to fly where it is banned |

**Is existing material good enough?** No. Nothing on the open web, as found here, explains in one place, for a beginner and with current Indian sources, how monuments, temples, protected forests and pilgrimage routes override the airspace map. The best pieces are fragments: an ASI draft visitor code, government film-permission pages written for producers, court and news reports, and two good but foreign, research-oriented wildlife papers. Popular blogs repeat wrong figures (the ₹50,000 "monument fee", the 100/300 m "drone distance") or unverified local rules. **Build our own** chapter, using §§3–4 and 6, and link out only to R1, R2, R4, R5 and R7 (with R6 for curious readers) as primary references. Sub-areas with no good material at all: the who-to-ask table, the dated enforcement record, the "monument rings" explanation and wildlife etiquette for Indian habitats.


## india-registration-uin-egca — Registering a hobby drone in late 2026: UIN on eGCA, the non-TC suspension, model RPAS, nano and self-built drones

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Registration of Non-Type Certified (non-TC) UAS — DGCA [S10] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Registration%20of%20Non-Type%20Certified%20UAS.pdf | docs (1-page PDF) | 2025-11 (server date; undated) | intermediate | GOOD | The authoritative statement of the suspension and the email-route checklist; check whether it is still live | Undated; written for organisations; no hobby guidance |
| R2 | Public Notice-Drone list — DGCA [S12] | https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?page=5069/4996/servicename | docs index | live (accessed 2026-11-15) | intermediate | EXCELLENT | The page to check monthly for changes (suspension, cancellations, QR codes) | Index only; dynamic site, clumsy on mobile |
| R3 | Public Notice 12.08.2025, false Form D-2 declarations — DGCA [S11] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Public-Notice-Cancellation-of-Registration.pdf | docs (2-page PDF) | 2025-08-12 | intermediate | GOOD | Why "Model RPAS" UINs of imported drones were cancelled; the documents DGCA wanted | Legalistic; cites the repealed Aircraft Act |
| R4 | Drones and AAM page: "UAS Models" and "UIN Details" tabs — DGCA [S16][S17] | https://www.dgca.gov.in/digigov-portal/jsp/dgca/InventoryList/headerblock/drones/RPAS.jsp | interactive database | live | beginner–intermediate | EXCELLENT | Check whether a model is type-certified and a UIN's status before buying new or used | Slow, filter-only, statuses undefined; teach with screenshots |
| R5 | eGCA User Manual: Application for Unique Identification Number — DGCA/TCS [S18] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/eGCA_User%20Manual_%20Application%20for%20Unique%20Identification%20Number.pdf | docs (slides) | 2026-08-12 | intermediate | GOOD | Real D-2 screens; the maker-only rule for TC models | Not written for hobbyists; one stale line about exempt models |
| R6 | eGCA User Manual: Transfer and De-Registration of UIN — DGCA/TCS [S20] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/eGCA_User%20Manual_%20Application%20for%20Transfer%20and%20De-Registration%20Of%20UIN.pdf | docs (slides) | 2025-07-24 | intermediate | GOOD | The used-drone and lost-drone procedure, including what gets blocked | Dummy data in screenshots; awkward English; no advice on evidence |
| R7 | eGCA User Manual: Change in Issued UIN Details — DGCA/TCS [S19] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/eGCA_User%20Manual_%20Application%20for%20Change%20in%20Issued_UIN_Details.pdf | docs (slides) | 2025-07-24 | intermediate | GOOD | What a flight-controller or radio swap requires (Rule 15) | Asks for CRS and test reports with no hobby guidance |
| R8 | The Drone Rules, 2021 and 2022–2024 amendments — MoCA (Gazette, via DGCA) [S1][S2][S3][S4] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/Drone%20Rules%202021.pdf | docs (Gazette) | 2021-08-25 (+2022, 2023, 2024) | deep | EXCELLENT | Primary text of Rules 13–18, 42 and 46 | Not consolidated; reader must apply amendments; still says "digital sky platform" |
| R9 | SOP for public sensitisation on safe and legal use of drones — DGCA [S15] | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf | docs (3 pages) | 2026-01 (server date) | beginner | GOOD (awareness only) | Plain-language list of common violations and permission e-mail addresses | Its "legal requirements" table contradicts Rules 13, 36 and 44; do not use it as a checklist |
| R10 | India's Drone Ecosystem (PIB Backgrounder) — PIB [S8] | https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2228954 | article | 2026-02-17 | beginner | GOOD | Official eGCA/DigitalSky split and UIN count | Context only; no procedure; silent on the suspension |
| R11 | DGCA drone notices summaries — TeamLease RegTech [S32][S33] | https://www.teamleaseregtech.com/updates/article/47681/dgca-initiation-of-proceedings-for-cancellation-of-registration-of-unm/ | article | 2025-10-06 | intermediate | GOOD | Quick neutral summaries of DGCA notices (also the 7 Jul 2025 migration item) | Compliance audience; documents behind a sign-up wall |
| R12 | Drone Registration in India 2026 — LegalRaasta [S35] | https://www.legalraasta.com/blog/drone-registration-in-india/ | article | 2026 | beginner | AVOID | — | Says recreational nano drones are exempt and calls the RPC "Form D-3"; ignores the suspension |
| R13 | DGCA Drone Rules in India (2026) — HobiTech [S36] | https://hobitech.in/blogs/news/dgca-drone-rules-india-2026 | article (retailer) | 2026-07 | beginner | AVOID | — | "Just register on eGCA" with no mention of the suspension; claims NPNT applies to every drone above nano |
| R14 | Drone Laws in India 2026 — QuadX Drones [S37] | https://www.quadxdrones.com/blogs/blogs/drone-laws-india-2026-complete-guide | article (retailer) | 2026-10 | beginner | AVOID | Notes the suspension correctly | Claims nano drones have a UIN exemption |
| R15 | How to Register a Drone in India on the DGCA UAS Portal — IMARC Engineering [S38] | https://www.imarcengineering.com/blog/drone-registration-in-india-on-the-dgca-uas-portal | article | 2026-06-19 | intermediate | AVOID | — | Describes the DigitalSky process as current; wrong Gazette number for the 2022 amendment |
| R16 | DGCA Drone Registration for Defence (2026) — InsideFPV [S39] | https://insidefpv.com/blogs/blogs/dgca-drone-registration-defence-india | article (retailer) | 2026-02-20 | beginner | AVOID | — | Says "apply for UIN on Digital Sky" and that only drones above nano register |
| R17 | Register Drone India UIN — Skyglimps [S40] | https://skyglimps.com/register-drone-india-uin/ | article | 2026 | beginner | AVOID | Mentions the suspension | Vague and business-oriented; implies drones at or below 250 g need no UIN |

**Link or build? BUILD.** No existing explainer is accurate, current, beginner-friendly *and* aimed at hobbyists in India.
- The primary DGCA documents (R1–R8) are authoritative but fragmented, undated in places, and written for manufacturers and organisations.
- Every commercial "2026 guide" we opened gets at least one core fact wrong: nano exemption, portal, form numbers or the suspension (R12–R17).
- We should build our own chapter: the three-gate model, a dated suspension status box, the five-case table, the UIN lifecycle and transfer/deregistration steps, and a "check it yourself" panel.
- That panel should link R2 (notices) and R4 (TC list and UIN register) as live tools, and R1 and R3 as evidence.
- No good material exists anywhere on Rule 15 for FPV pilots who swap parts, or on how a used-drone buyer should verify a UIN.


## india-spares-repairs-used-market — Spares, repairs, supply risk and the used market in India

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | China Puts Big Drone Motors and Props on Its Export License List — DroneXL | https://dronexl.co/2026/10/19/china-drone-export-controls-motors-props-november-18/ | article | 2026-10-19 | intermediate | EXCELLENT | Clear explanation of the 18 Nov 2026 thresholds and why FPV is below them | US-centric framing; nothing on India |
| R2 | China's 48-Volt Drone Motor Rule Is Narrow. Its Propeller Rule Is Not — DroneXL | https://dronexl.co/2026/10/26/china-drone-motor-export-rule-hobbywing-t-motor-propellers/ | article | 2026-10-26 | deep | GOOD | How "rated" values decide coverage; customs holds | Heavy-lift focus; long |
| R3 | MOFCOM Spokesperson's Remarks on Optimizing and Adjusting Export Control Measures for Drone-Related Items — MOFCOM | https://english.mofcom.gov.cn/News/SpokesmansRemarks/art/2026/art_3522f2c8fa074f34a6644192642228b9.html | official statement | 2026-10-19 | intermediate | GOOD | Primary source for the date and official rationale | No thresholds; not beginner-friendly |
| R4 | When to Retire/Dispose LiPo Battery? — Oscar Liang | https://oscarliang.com/when-retire-lipo-battery/ | article | 2020-02-20 (sitemap update 2025-04-24) | beginner | GOOD | IR thresholds, swelling, imbalance: the basis of a used-LiPo check | Written for owners, not buyers; no India heat angle |
| R5 | LiPo Battery Guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | updated 2026-11-03 | beginner | EXCELLENT | Storage voltage and safe storage | Affiliate links |
| R6 | BU-702: How to Store Batteries — Battery University | https://batteryuniversity.com/article/bu-702-how-to-store-batteries | reference | undated | intermediate | GOOD | Why heat and full charge age packs (Table 2) | Li-ion generic, not FPV LiPo specific |
| R7 | After-sales Policy — RadioMaster | https://radiomasterrc.com/pages/after-sales-policy | official policy | live 2026-11 | beginner | GOOD | What a radio warranty really covers (first owner only; service centres) | No India centre listed |
| R8 | Shipping and Delivery / After-sales — iFlight | https://shop.iflight.com/help-center-shipping.html | official policy | updated 2026-10-28 | beginner | GOOD | Real processing and transit times; the 2024 BNF export change | Store-specific |
| R9 | Shipping Policy — BetaFPV | https://betafpv.com/pages/shipping-policy | official policy | live 2026-11 | beginner | GOOD | India battery restriction; Indian KYC needed for customs | No India transit times |
| R10 | After-Sales Service Policies — DJI | https://www.dji.com/global/service/policy | official policy | live 2026-11 | intermediate | GOOD | Region-locked warranty; proof of purchase; what is excluded | Long legal text |
| R11 | Device Info Inquiry — DJI | https://repair.dji.com/device/search | tool | live | beginner | GOOD | Check a used DJI device's activation time and DJI Care before buying | Needs the serial number |
| R12 | How often do you break parts? — IntoFPV forum | https://intofpv.com/t-how-often-do-you-break-parts | forum thread | ~2022 | beginner | GOOD (community) | Real spare-consumption stories that help size a spares stock | Old; US/EU availability context |
| R13 | The Cheapest 5″ FPV Drone Build in 2026 — Oscar Liang | https://oscarliang.com/cheapest-fpv-drone-build/ | article | 2026-10-06 | beginner | GOOD | Shows the 2024→2026 price rise | US prices, affiliate links |
| R14 | FPV Drones India marketplace — FPV Drones India | https://fpvdronesindia.com/listing-category/drones/ | marketplace | live 2026-11 | beginner | AVOID (for now) | — | Nearly empty (one drone listing) |
| R15 | r/IndianDrones — Reddit | https://www.reddit.com/r/IndianDrones/ | forum | live | beginner | AVOID (low value) | — | Tiny, sparse, mixed topics |

**Is existing material good enough?** Partly. For **export-control mechanics**, R1–R3 are current and accurate; link R1 as the readable explainer and R3 as the primary source. For **LiPo health**, R4–R6 are good; link them from our used-LiPo checklist. For **warranty facts**, the makers' own pages (R7–R11) are the authority; link them as "read the source".

**Nothing on the open web that we could find covers** (a) how long spares really take to reach India, (b) which Indian stores actually have props, whoop parts and LiPos, (c) what supply risk means for an Indian beginner in late 2026, (d) used-gear inspection and fair prices in the Indian context (including DJI region and registration traps), or (e) resale values. **We must build those ourselves:** the lead-time and stock-up lesson, the supply-risk explainer, the inspection cards and the resale calculator.


## india-wireless-wpc — India's radio rules for FPV: licence-free bands, power limits, equipment approval and legal settings

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | National Frequency Allocation Plan 2025, Annexure-1 and IND 28 — DoT | https://www.dot.gov.in/static/uploads/2026/02/b110cdc386d3a4e41c8483d7ffd7c410.pdf | docs | 2025 | deep | GOOD | Official list of exempt bands; India's allocations | 230 pages; no FPV guidance |
| R2 | WPC subordinate legislation compilation — DoT | https://www.dot.gov.in/static/uploads/2025/07/84f33f09e137fa81930f44bcd5f2d238.pdf | docs | 2022-05 | deep | GOOD | Primary texts of G.S.R. 45(E), 1047(E), 1048(E) | Predates the 2024 amendment and 2026 rules; scanned in parts |
| R3 | G.S.R. 853(E) 865–868 MHz rules — Gazette copy | https://thc.nic.in/Central%20Governmental%20Rules/use%20of%20low%20power%20Equipment%20in%20the%20frequency%20band%20865%20to%20868%20MHz%20for%20Short%20Range%20Devices%20Exemption%20from%20Licence%20Rules,2021.pdf | docs | 2021-12 | deep | EXCELLENT | Decisive for the 900 MHz question | Legal text only |
| R4 | VTX (vtxtable) guide — Betaflight | https://betaflight.com/docs/wiki/guides/current/VTX | docs | undated (current) | intermediate | EXCELLENT | How to block channels and power levels | Example is for Germany, not India |
| R5 | Firmware Options and Web UI — ExpressLRS | https://www.expresslrs.org/quick-start/firmware-options/ | docs | 2024-01 / 2026-05 | intermediate | GOOD | Where domains are set | Lists IN866 without legal caveats |
| R6 | FPV channels — Oscar Liang | https://oscarliang.com/fpv-channels/ | article | 2026-09 | beginner | EXCELLENT | Channel chart, bandwidths, interference | Not India-aware; its "restricted" plan uses edge channels |
| R7 | ExpressLRS setup guide — Oscar Liang | https://oscarliang.com/setup-expresslrs-2-4ghz/ | article | 2026-10 | beginner | EXCELLENT | Flashing, binding, power | Says "FCC is globally accepted", which is wrong for India |
| R8 | How to set up DJI O4 Pro — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-pro/ | article | 2026-08 | beginner | GOOD | Checking CE vs FCC mode | Recommends the FCC hack "if legal"; not lawful in India |
| R9 | Video transmitter guide — Oscar Liang | https://oscarliang.com/video-transmitter/ | article | 2026-08 | beginner | GOOD | VTX basics, pit mode | Its 200–600 mW outdoor advice is not clearly lawful in India |
| R10 | VTX general (menu, power, channels) — HDZero docs | https://docs.hd-zero.com/vtx-general.html | docs | 2026 | intermediate | GOOD | HDZero settings | Mentions the HAM unlock without India context |
| R11 | Avatar HD Goggles X manual — Walksnail | https://cdn.shopify.com/s/files/1/0036/3921/4169/files/Goggles_X_User_Manual_EN_V1.2.pdf?v=1715932778 | docs | 2024-05 | intermediate | GOOD | Channel table and region modes | Image-only PDF, hard to read |
| R12 | ETA page and ETA list — DoT / Saral Sanchar | https://eservices.dot.gov.in/equipment-type-approval-eta | interactive | undated (live, seen 2026-11) | intermediate | GOOD | ETA rules; checking issued ETAs | Written for businesses |
| R13 | Amateur Services Rules 2024 and FAQ — DoT | https://eservices.dot.gov.in/sites/default/files/circular-notifications/amateur-services-rules-2024.pdf | docs | 2024-10/12 | deep | GOOD | The ASOC route | No band table |
| R14 | TBS Crossfire manual — Team BlackSheep | https://www.team-blacksheep.com/tbs-crossfire-manual.pdf | docs | 2022-08 | intermediate | AVOID (for India region advice) | VTX region logic is useful | Maps Region 3 to 915 MHz |
| R15 | Unlicensed spectrum brief — CIS India | https://cis-india.org/telecom/unlicensed-spectrum-brief.pdf | article | c. 2012 | deep | OUTDATED | History only | Pre-2018 5 GHz regime |

**Verdict:** no accurate, beginner-level explainer of India's FPV radio rules was found; the closest material is either primary law or foreign-centric guides. We must build our own:
- the India legal-settings table (Table A);
- a "two doors" explainer of the 5.8 GHz exemptions;
- the 900 MHz myth-buster;
- the channel-ruler widget.

Link out for mechanics only: Betaflight vtxtable (R4), ExpressLRS flashing (R5, R7), the channel chart (R6) and the DJI mode check (R8), each with an India caveat. Note that the web search for Indian community explainers was cut short by the search budget.


## learning-curve-timeline — How long it really takes to learn to fly, and why people quit or stay

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/rate-acro-horizon-flight-mode-level/ | article | 2026-06 | beginner | GOOD | Realistic expectations for acro ("a few days" to "much longer"); "don't judge by the first packs" | Opinionated acro-first view; no numbers; not India-aware; affiliate links on site |
| R2 | How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2025-04, updated 2026-09 | beginner | GOOD | Simulator hours before a first drone; whoop-first progression; DJI Manual caution | US-centric prices and products; little on timelines beyond the simulator |
| R3 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08, updated 2026-10 | beginner | GOOD | The section on why real flying is harder than the simulator (nerves, wind, latency); practice tips | Simulator choice belongs to `simulators`; not India-aware |
| R4 | Acro Mode for FPV Drones: A Safer Beginner Practice Plan — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method | article | 2026-05 | beginner | GOOD | Gate-based progression ("move on when you can repeat the task"); first real packs on a ducted whoop | Retailer page with product links; UK context; no time figures |
| R5 | FPV Simulator Guide: Practice Before You Fly (2026) — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-simulator-guide-practice-before-you-fly | article | 2026-03 | beginner | GOOD | 10–20 h guideline and readiness signs | Retailer; the 10–20 h figure is not sourced |
| R6 | FPV Skill Deterioration from Lack of Flight Time — GetFPV Learn | https://www.getfpv.com/learn/fpv-essentials/fpv-skill-deterioration-from-lack-of-flight-time/ | article | 2019-12 | intermediate | GOOD | The only practical write-up of what fades after a break and how fast it returns | Dated (2019); one elite racer's experience; racing-oriented |
| R7 | FPV Learning Curve: When to Upgrade Your Gear — GetFPV Learn | https://www.getfpv.com/learn/fpv-essentials/fpv-learning-curve/ | article | 2018-11 | intermediate | OUTDATED | The idea that every gear change costs you a dip still holds | 2018 gear examples; racing focus |
| R8 | DJI FPV Remote Controller 3 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | docs | 2026-03 | beginner | GOOD | What DJI requires before Manual mode; supported simulators | Manufacturer manual (Tier A); no time estimates; DJI route availability in India is a separate question |
| R9 | Recommendations: Good at sim but I can't fly the real thing in acro — IntoFPV | https://intofpv.com/t-recommendations-good-at-sim-but-i-can-t-fly-the-real-thing-in-acro | forum thread | 2024-10 | beginner | GOOD | Reality check on the gap between simulator and real flying, with honest numbers | Community thread (Tier C); forum advice conflicts (angle first or not) |
| R10 | Top 10 Common Mistakes FPV Drone Beginners Should Avoid — Oscar Liang | https://oscarliang.com/common-mistakes-fpv-beginners/ | article | 2023-05 | beginner | GOOD | Frustration and cost-saving habits (simulator first, cheap first quad, battery care) | Dated (2023); some gear advice dated |
| R11 | Trouble Learning FPV – How to Improve my Flying? — Oscar Liang | https://oscarliang.com/learn-fpv-flying-faster/ | article and comments | 2015, updated 2018 | beginner | OUTDATED | Encouragement for early frustration; "fly forward" tip | Old gear (screens, analog-era goggles); community comments |

**Is existing material good enough?** No, not for this topic as a whole. Good pieces exist for single aspects: what acro feels like (R1), simulator hours and readiness (R2, R5), gate-based progression (R4), rust after breaks (R6) and DJI's Manual-mode prerequisites (R8). But no resource gives realistic timelines for both routes with uncertainty ranges, ties them to the Indian seasons and legal access, reviews why people quit or stay, or offers a return-after-a-break routine. **We must build** the timeline tables, the estimator, the season overlay, the quit-proofing checklist and the break-return card. We should **link** R1, R4 and R5 for practice mindset, R6 (with its date caveat) for decay, R8 for DJI-route learners, and R9 as a reassurance read.


## motors-props-escs — Motors, propellers and ESCs: how thrust is made, matched and kept healthy

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Choose FPV Drone Motors, Oscar Liang | https://oscarliang.com/motors/ | article | 2026-08 | beginner to intermediate | EXCELLENT | Motor codes, KV, voltage, stator, poles, bearings, screws | Long; affiliate links; some product picks US/Europe-oriented |
| R2 | FPV Drone Propellers guide, Oscar Liang | https://oscarliang.com/propellers/ | article | 2026-09 | beginner | EXCELLENT | Pitch, blades, mounts, direction, disc loading, thrust-stand caveats | No India stock info |
| R3 | ESC guide, Oscar Liang | https://oscarliang.com/esc/ | article | 2026-06 | beginner | EXCELLENT | ESC types, current ratings, anatomy, firmware overview | Product list is US/EU retail |
| R4 | The End of BLHeli_32, Oscar Liang | https://oscarliang.com/end-of-blheli_32 | article | 2024-06 | beginner | GOOD | What the shutdown means and what to do | Dated June 2024 (comments to 2026); AM32 stability advice may have aged |
| R5 | Bidirectional DShot and RPM filtering explained, blck.mn | https://blckmn.pages.dev/2026/02/bidirectional-dshot-and-rpm-filtering/ | article | 2026-02 | intermediate | GOOD | Clear mechanism with formulas | Code-flavoured; not for first-time readers |
| R6 | RPM Filter in Betaflight, Oscar Liang | https://oscarliang.com/rpm-filter/ | article | 2023-04 (BF 4.4) | beginner | GOOD | Setup steps and checks | Betaflight UI may have changed since 4.4 |
| R7 | Bluejay README, bird-sanctuary | https://github.com/bird-sanctuary/bluejay | docs | 2026 | intermediate | GOOD | Official feature and supported-MCU list | Technical; flashing steps are elsewhere |
| R8 | Check if motor screws touch winding, Oscar Liang | https://oscarliang.com/check-motor-screws-touching-winding | article | 2017, updated 2020 | beginner | GOOD | The continuity test | Short; old date but physics is stable |
| R9 | DShot explained, Oscar Liang | https://oscarliang.com/dshot/ | article | 2016 (comments 2025) | intermediate | OUTDATED in parts | Frame structure and timings | Written 2016; no mention of bidirectional DShot |

**Verdict.** Existing material is good enough for the concepts (motor codes, KV, props, ESC types, the BLHeli_32 story, RPM filtering). What does not exist, as far as we found, is a single beginner-level page that ties these together with India context (stocking, INR prices, heat) and interactive calculators. Recommended: link to R1-R3 as "read this next", but build our own short, visual "matching trio" explainer (motor + prop + voltage), the KV/thrust/headroom calculators in section 8, and a one-page "should I touch ESC firmware?" decision card. We could not find strong video material in this pass; videos were not reviewed.


## mountain-and-long-range-flying — Mountain surfing and longer flights for scenic FPV: technique, links, failsafe and limits

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | A Guide to Long Range FPV Drone Flying: Tips for Safe & Confident Exploration — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07-01 | beginner–intermediate | GOOD | "Not your first drone", line-of-sight advice, battery planning (including the climb back), digital versus analog warning signs, packet rate | Not mountain-specific; generic on legality and not India-aware; affiliate links; two unfinished "[xxx …]" editorial placeholders left in the text |
| R2 | How to Fly FPV Drones in Winter — Oscar Liang | https://oscarliang.com/fly-fpv-winter/ | article | 2026-11-07 | beginner | EXCELLENT | Cold hands (heated gloves, transmitter muffs, warmers), cold packs, fogging, brittle plastics, snow crashes, condensation | Nothing on altitude or AMS; affiliate links |
| R3 | Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver — Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10-13 | beginner | EXCELLENT | Dipole "doughnut", not pointing the tip at the drone, flying above yourself, diversity mounting | Does not discuss terrain directly; the learner must make the link |
| R4 | The Ultimate Guide to Choosing and Using FPV Antennas — Oscar Liang | https://oscarliang.com/best-fpv-antenna/ | article | 2026-08-02 | beginner–intermediate | GOOD | Omni versus directional, patch combos, "don't fly over yourself", dB arithmetic | Product picks date quickly; analog-centred; India legality absent |
| R5 | GPS Rescue (Betaflight 4.4 and later) — Betaflight | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | docs | pre-2026.6 (accessed 2026-11-15) | intermediate–deep | GOOD, partly OUTDATED | Altitude modes (still valid in 2026.6.2), "climb to get video back", home-point warnings, sanity checks | Tuning settings removed in 2026.6; no terrain worked examples |
| R6 | 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (2026.6.1 on 2 Aug 2026) | deep | EXCELLENT (reference) | What the rebuilt rescue changed; trust_mag; Preflight tab | Not a tutorial |
| R7 | Navigation.md, Failsafe.md and Settings.md — INAV | https://github.com/iNavFlight/inav/blob/master/docs/Failsafe.md | docs | master, Nov 2026 | intermediate | GOOD | The six RTH altitude modes; TrackBack; failsafe-distance settings; nav_rth_climb_ignore_emerg, written with mountains in mind | Docs still say a compass is required (see gps-failsafe-recovery); terse |
| R8 | Terrain Following (Copter) — ArduPilot | https://ardupilot.org/copter/docs/terrain-following.html | docs | current (accessed 2026-11-15) | deep | GOOD (for honesty about limits) | Why terrain databases are coarse (100 m grid, about 10 m typical error, 35 m seen at a peak) | ArduPilot-specific; not beginner material |
| R9 | DJI Avata 2 User Manual v1.0 (pp. 26–29 limits and flight environment; pp. 45–46 RTH; AGL statement) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | manual | v1.0 (file Jan 2025) | beginner | EXCELLENT (manufacturer limits) | Braking reserves above 3,000 m, cold notes, height-above-take-off statement, RTH rules | 108 pages; firmware updates may change behaviour |
| R10 | DJI Neo 2 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | manual | v1.2 (Dec 2025) | beginner | GOOD | Advanced RTH, "avoid mountains … blocking GNSS", high-altitude cautions | The 2,000 m rating is on the specs page, not in the manual |
| R11 | High-Altitude Travel and Altitude Illness (CDC Yellow Book 2026) — P. H. Hackett, D. R. Shlim / CDC | https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html | clinical guidance | 2025-04-23 | intermediate | EXCELLENT | Thresholds, ascent rates, symptoms, danger signs, fly-in risk | Written for clinicians; no drone context |
| R12 | 48 hours acclimatization for tourists arriving in Leh — District Leh; Tourism Department advisory (16 Jun 2022) | https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/ | official notice | site updated 2026-06-06 | beginner | GOOD | The binding local rule, with the passes to avoid | Very brief; the road "automatic acclimatisation" claim conflicts with CDC guidance |
| R13 | Global Solar UV Index: A Practical Guide — WHO, WMO, UNEP, ICNIRP | https://iris.who.int/server/api/core/bitstreams/94a908ec-14ee-4bb4-84eb-ace483c9eb51/content | guide (PDF) | 2002 | beginner | GOOD | UV versus altitude, snow reflection, snow blindness | Old layout; stable facts only |
| R14 | Cold Environments: Working in the Cold — CCOHS | https://www.ccohs.ca/oshanswers/phys_agents/cold/cold_working.html | official guidance | revised 2025-01-19 | beginner | GOOD | Wind chill and glove thresholds; warming breaks | Occupational framing; Canadian |
| R15 | Pilot's Handbook of Aeronautical Knowledge, ch. 12 Weather Theory — FAA | https://www.faa.gov/sites/faa.gov/files/14_phak_ch12.pdf | handbook | 2023 file | intermediate | GOOD | Windward and leeward flow and mountain downdrafts, in one diagram | Written for aeroplane pilots |
| R16 | How to Find a Lost FPV Drone: Complete Recovery Guide — Oscar Liang | https://oscarliang.com/find-lost-quadcopter/ | article | 2026-09-11 | beginner | EXCELLENT | Coordinates, DVR, RSSI locator, beepers, AirTag limits | Not mountain-specific; affiliate links |
| R17 | How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang | https://oscarliang.com/betaflight-position-hold/ | article | 2026-01-13 | beginner–intermediate | GOOD | Realistic uses (emergency pause) and limits | Written for 2025.12; some setup details changed in 2026.6 |
| R18 | Signal Health — ExpressLRS | https://www.expresslrs.org/info/signal-health/ | docs | page modified 2026-11-14 | intermediate | EXCELLENT | LQ versus RSSI, sensitivity limits per packet rate | Turn-back thresholds are owned by the radio topic |
| R19 | SIB 2022-02R4, GNSS outage and alterations — EASA | https://ad.easa.europa.eu/ad/2022-02R4 | bulletin | 2026-07-22 | intermediate | GOOD (background) | Authoritative effects of jamming and spoofing | Written for airliners |

**Verdict: both. Build the core lesson and link the components.** Excellent material exists for the *components*: antenna positioning (R3), cold-weather practice (R2), altitude medicine (R11), manufacturer limits (R9) and firmware behaviour (R5–R8). The site should link to these with a "what to look for" note. No resource found ties them together for a mountain flight: none explains terrain-relative return altitude with worked cases, the "height above take-off" trap, the climb-back energy budget at altitude, or GNSS-doubt planning near India's borders. None combines these with Leh's acclimatisation rule and the Neo 2's 2,000 m rating. The teachers should build: (1) a "height above what?" and return-altitude explainer with the RTH-path widget; (2) a mountain link-geometry page (launch high, stay in the bowl, climb when the picture breaks); (3) an altitude planning card (density, battery, braking, UV, drone ratings); (4) the four-part mountain gate; and (5) an India-specific body-at-altitude page. Video tutorials on mountain surfing could not be surveyed in this session (§10), so the verdict on video material is open.


## quadcopter-flight-physics — How a quad flies and stays stable: thrust, tilt, momentum and the control loop

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Newton's Laws of Motion, NASA Glenn Beginner's Guide to Aeronautics | https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/ | article | undated (page moved to new URL) | beginner | GOOD | Plain statement of the three laws with aerodynamic examples; use for momentum and reaction | Written for aeroplanes, not quads |
| R2 | Four Forces on an Airplane, NASA Glenn | https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/ | article | undated | beginner | GOOD | Weight, lift, drag, thrust and the control problem | Aeroplane framing; no multirotor |
| R3 | Airfoil, Bartosz Ciechanowski | https://ciechanow.ski/airfoil/ | interactive | 2024-02-27 | beginner to intermediate | EXCELLENT (as a general aerodynamics explainer; very long) | Interactive flow visualisation of air moving around wings; good for prop-blade intuition | Wings not props; 14,000+ words; no quad control content. (Opened /airfoil, not the older /lift URL, which returned 404.) |
| R4 | What Is PID Control? Understanding PID Control Part 1, Brian Douglas / MathWorks | https://la.mathworks.com/videos/understanding-pid-control-part-1-what-is-pid-control--1527089264373.html | video | undated | beginner to intermediate | GOOD (page opened; I could not watch the video, rating based on description and series reputation) | Clear feedback-control intuition: past, present, future error | Generic plants, not drones; no mention of rates, filtering or Betaflight (not verified) |
| R5 | PID tuning guide, Oscar Liang | https://oscarliang.com/pid | article | updated over years (golf analogy added 2018) | beginner to intermediate | GOOD | Plain explanation of P, I, D, symptoms, and fix mechanics first | Tuning steps belong to another topic; some old firmware references in comments |
| R6 | Acro vs Angle vs Horizon, Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | undated; Last-Modified 2026-11 | beginner | GOOD | Rate vs self-level in plain language | Opinionated toward Acro |
| R7 | Betaflight Signal Flow Diagram, Betaflight docs | https://betaflight.com/docs/development/Signal-Flow-Diagram | docs / diagram | master of 2026-09-16 | intermediate to deep | EXCELLENT as reference | Authoritative picture of the whole control loop | Developer-oriented; too dense for first read |
| R8 | Looptime and flight controller, Oscar Liang | https://oscarliang.com/best-looptime-flight-controller | article | about 2019 | intermediate | OUTDATED for specifics | Clear explanation of looptime vs gyro rate vs filter delay | Pre-Betaflight 4.x numbers |
| R9 | Ground effect flow study, DLR | https://www.dlr.de/en/as/latest/news/using-soap-bubbles-and-high-speed-cameras-flow-research-on-quadcopters | news / research summary | 2026-09 | intermediate | GOOD | Real measurements of quadcopter wake and ground effect | Research news item; no beginner guidance or numbers |
| R10 | Betaflight Filtering 101, Oscar Liang | https://oscarliang.com/betaflight-filtering/ | article | Last-Modified 2026-11 | intermediate | GOOD | Noise, latency and why mechanical cleanliness comes first | Filter tuning is out of scope here |

Verdict: for the physics of flight (Newton, lift, forces) and for generic PID intuition, good enough material exists and we can link to it (R1, R2, R3, R4). The FPV-specific control story (rate vs Angle, PID symptoms, why vibration matters) is well covered by Oscar Liang (R5, R6, R10), so link those for depth. What we must build ourselves, because nothing found ties it together for a beginner: (a) the tilt, thrust and momentum model with live sliders (section 8, widget 1 and 2); (b) a TWR-versus-agility explainer in plain words; (c) a one-page "sense, compare, correct" explainer connecting gyro, stick and motors; (d) a short propwash and descent guidance page that does not overclaim vortex ring state; (e) a simple PID simulator with a noise toggle. No India-specific material is needed.


## radio-control-link-and-transmitters — The radio link and your transmitter: ExpressLRS, versions, failsafe, choosing a radio and EdgeTX

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Signal Health — ExpressLRS | https://www.expresslrs.org/info/signal-health/ | docs | 2025-12-12 | intermediate | EXCELLENT | LQ vs RSSI analogy, sensitivity limits, v3 and v4 RF-mode tables | Terse; no India angle |
| R2 | LQ, RSSI and SNR: RC Link Signal Indicators Explained — Oscar Liang | https://oscarliang.com/lq-rssi/ | article | 2026-05-30 | beginner–intermediate | EXCELLENT | Practical turn-back thresholds, a real range test, alarm settings | Simplified table lists 50 Hz at −117 dBm (2.4 GHz is −115); affiliate links |
| R3 | Choosing the Best Radio Transmitter for Your FPV Drone — Oscar Liang | https://oscarliang.com/radio-transmitter/ | article | 2026-08-10 | beginner | EXCELLENT | What matters in a radio; current picks | US prices and shops; no India; affiliate links |
| R4 | ExpressLRS 4.0.0 release notes — ExpressLRS team | https://github.com/ExpressLRS/ExpressLRS/releases/tag/4.0.0 | docs | 2026-02-06 | deep | EXCELLENT | Authoritative compatibility and feature list | Jargon-heavy |
| R5 | ExpressLRS 4.0 Released: New Features, Compatibility Changes — Oscar Liang | https://oscarliang.com/expresslrs-4/ | article | 2026-02-11 | beginner | GOOD | Plain-English summary of 4.0 | SPI section superseded (Betaflight 2026.6.1 + ELRSV4) |
| R6 | Betaflight 2026.6 Release Notes (ExpressLRS 4.0 SPI Support) — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 (section revised 2026-06-30) | deep | GOOD | The only clear statement of the ELRSV4 opt-in | Developer-oriented; long |
| R7 | Before First Flight — ExpressLRS | https://www.expresslrs.org/quick-start/pre-1stflight/ | docs | 2026-04-04 | intermediate | GOOD | OSD alarms, bench test, telemetry | Does not mention 4.0's optional arming |
| R8 | Hardware Selection — ExpressLRS | https://www.expresslrs.org/hardware/hardware-selection/ | docs | 2025-12-17 | beginner–intermediate | GOOD | 2.4 vs 900 MHz advice; receiver types | Receiver-focused |
| R9 | A Complete Guide to Flashing and Setting Up ExpressLRS 4 — Oscar Liang | https://oscarliang.com/setup-expresslrs-2-4ghz/ | article | 2026-05-11 | intermediate | GOOD | Settings explained (packet rate, telemetry ratio, power, Gemini) | Very long; set-up steps belong to first-day-setup |
| R10 | Check Supported Radios — EdgeTX | https://edgetx.org/supportedradios/ | docs | live (v2.12.5 era) | all | EXCELLENT | Check before buying any radio | Reference list, not a guide |
| R11 | EdgeTX v2.12.0 release notes — EdgeTX | https://github.com/EdgeTX/edgetx/releases/tag/v2.12.0 | docs | 2026-03-29 | deep | GOOD | 3.0 postponement; STM32F2 end of support; new radios | Not beginner-oriented |
| R12 | The Best Beginner FPV Drone Bundles — Oscar Liang | https://oscarliang.com/beginner-fpv-drone-bundles/ | article | 2026-02-13 | beginner | GOOD | The RTF/bundle trap; budget radio advice | US budgets and stores |
| R13 | Review: Radiomaster Pocket — Oscar Liang | https://oscarliang.com/radiomaster-pocket/ | article | 2023-08-02 | beginner | OUTDATED (prices and firmware) | Ergonomics, battery-life measurements | 2023 price and firmware (EdgeTX 2.8, ELRS 3.0.1) |
| R14 | Review: Radiomaster T8L — Oscar Liang | https://oscarliang.com/radiomaster-t8l/ | article | 2025-12-02 | beginner | GOOD | Honest look at the cheapest ELRS radio | Product is not sold by the Indian retailers checked |
| R15 | Review: RadioMaster GX10 — Oscar Liang | https://oscarliang.com/radiomaster-gx10/ | article | 2026-11-10 | beginner | GOOD | Newest compact radio; Zorro comparison | Pre-order product |
| R16 | ExpressLRS vs Crossfire — Oscar Liang | https://oscarliang.com/expresslrs/ | article | rev. 2023-04 | beginner | OUTDATED | Concept-level comparison only | Pre-4.0 hardware details (STM32, 200 Hz 900 MHz cap) |
| R17 | What's ExpressLRS Gemini (or Gemini-X) — Oscar Liang | https://oscarliang.com/expresslrs-gemini/ | article | 2023-09-03 | intermediate | GOOD (concepts) | Why Gemini is not about range | Manual antenna modes now automatic in 4.0 |
| R18 | Failsafe — Betaflight | https://betaflight.com/docs/wiki/guides/current/Failsafe | docs | undated | deep | GOOD | Exactly how link loss is detected | Quad-side behaviour belongs to gps-failsafe-recovery |
| R19 | How to Setup DJI Remote Controller 3 and O4 Air Unit — Oscar Liang | https://oscarliang.com/setup-dji-rc3-o4-betaflight/ | article | 2025-03-24 | intermediate | GOOD | Pros and cons of DJI RC3 versus ELRS | DJI-only audience |
| R20 | On Link Security and Vulnerability Reports — ExpressLRS | https://www.expresslrs.org/blog/2026/10/29/on-link-security-and-vulnerability-reports/ | article | 2026-10-29 | intermediate | GOOD | Why ELRS is unencrypted, and the real risks | Informal tone; not essential for beginners |

**Is existing material good enough?** For the *mechanics* of ExpressLRS (LQ versus RSSI, sensitivity limits, packet rates, settings) the official ELRS documentation and Oscar Liang's 2026 articles are excellent and current, so we should **link** to them (R1, R2, R3, R4). Nothing ties together the November 2026 version situation for a beginner: ELRS 3.6.x versus 4.x, SPI whoops, Betaflight's ELRSV4 opt-in, the new Lua requirements and EdgeTX 2.12 versus 3.0. The best-known explainers are partly superseded (R5, R13, R16). No source is India-aware: there are no ₹ prices, Indian availability, IN866 notes, Indian-heat advice or Indian-retail traps, and turn-back thresholds are scattered and inconsistent. We must **build**: (1) an India radio-buying guide with dated picks; (2) a version-compatibility explainer with the "two languages" decision rules; (3) a one-card turn-back rule plus widget; (4) a bundled-radio-trap explainer. Video material was not assessed in this session (see §10). Link-or-build verdict: **both**.


## rates-stick-modes-angle-vs-acro — Stick modes, rates and expo, and the angle-vs-acro decision

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | FPV Drone Rates and Expo Explained, Oscar Liang | https://oscarliang.com/rates/ | article | 2026-07 | beginner-intermediate | EXCELLENT | Explains Actual rates, guideline ranges, throttle mid/expo and "don't change your rates" | Opinionated; long; no interactive curve; does not give the formula |
| R2 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode, Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | GOOD | Clear case for Acro; also states when Angle is fine; good comments from real beginners | One-sided on Angle-first; no data |
| R3 | Learn How to Fly FPV Drones, Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors | article | undated (current) | beginner | GOOD | LOS drills, practice order, rates and sim links | Partially legacy rate numbers (2019 text) |
| R4 | You're Holding the Sticks Wrong! Thumb, Pinch, or Hybrid-Pinch?, Oscar Liang | https://oscarliang.com/pinch-thumb-stick | article | 2025-01 | beginner | GOOD | Pros and cons of each grip | Expert opinion only |
| R5 | Betaflight Modes Explained, Oscar Liang | https://oscarliang.com/betaflight-modes | article | undated | beginner | GOOD | Plain explanations of Angle, Horizon, Acro Trainer | A tutorial, not the official spec |
| R6 | Acro Mode Feels Wrong Until This One Habit Clicks, UnmannedTechShop | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method | article | 2026-05 | beginner | GOOD | Sim-then-whoop practice order, Acro Trainer table, disarm drill | Retailer blog (sells products); UK |
| R7 | Betaflight docs: Modes | https://betaflight.com/docs/wiki/guides/current/Modes | official docs | current | intermediate | GOOD (official) | Authoritative mode definitions | Terse |
| R8 | Betaflight source: rc.c (rates formulas) | https://github.com/betaflight/betaflight/blob/HEAD/src/main/fc/rc.c | source code | current | deep | EXCELLENT for formulas | Exact formulas for the widget | Code, not for beginners |
| R9 | Understanding Mode 1-4, Campbelltown Hobbies | https://www.campbelltownhobbies.com.au/blog/our-blog/understanding-mode-1-mode-2-mode-3-and-mode-4-a-co/ | article | undated | beginner | GOOD | Clear layout of all four modes | Australian retailer; Mode 1 emphasis |
| R10 | Intro to FPV: Betaflight Rates, AirJacker (Medium) | https://medium.com/intro-to-fpv/intro-to-fpv-betaflight-rates-4f7427a7e19f | article | 2019-04 | beginner | OUTDATED | Legacy rate explanation only | Pre-4.2; Actual rates not covered |
| R11 | IntoFPV thread "What is the point of advising beginners to go near Rate Mode?" | https://intofpv.com/printthread.php?tid=27779 | forum | 2025-02 | beginner | GOOD (community) | Seeing both sides of the Angle debate | Tier C opinions; some humour/bias |

**Verdict.** Existing material is good enough for *explaining* modes, rate concepts and the angle-vs-acro debate: link to Oscar Liang (R1, R2, R4) and the Betaflight docs (R7). We should **build our own** for: (a) an interactive rates visualiser with a simulator-vs-quad comparison (none found, and no source gave the formula in beginner terms); (b) a balanced, evidence-labelled treatment of the Angle-versus-Acro debate for a scenic learner (existing writing is mostly one-sided); (c) cinematic rate/throttle starter sets with honest uncertainty; and (d) a stick-mode picture that is simple and India-neutral. I did not find Joshua Bardwell's own pages for this topic, so those are not rated (section 10).


## reference-builds-2026 — Reference first builds with ₹ parts lists (November 2026)

| # | Resource | URL | Format | Date | Level | Verdict | Why | Gaps |
|---|---|---|---|---|---|---|---|---|
| R1 | The Cheapest 5" FPV Drone Build in 2026 — Oscar Liang | https://oscarliang.com/cheapest-fpv-drone-build/ | article | 2026-10 | beginner | EXCELLENT | Current parts lists and the honest "build vs buy" note | US prices, affiliate links, no India stock |
| R2 | SpeedyBee Bee35 cinewhoop review — Oscar Liang | https://oscarliang.com/speedybee-bee35-cinewhoop | article | 2023-12 | intermediate | GOOD | Weight and flight time of a 3.5-inch cinewhoop | Analog version, 2023 |

Existing material covers parts choice abroad well. Nothing we opened prices a complete first build in ₹ with Indian stock, so we must build the Indian parts lists ourselves.


## rf-antennas-fundamentals — Radio intuition for pilots: line of sight, frequency, power, polarisation and interference

| # | Resource (title - publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Maximizing Range and Penetration: Understanding Decibels (dB) - Oscar Liang | https://oscarliang.com/calculate-fpv-range/ | article + calculator | 2023-04 | beginner-intermediate | GOOD | dB, link budget, range doubling with 6 dB, worked example | 200-to-400 mW "50%" slip; uses dB for dBm; no terrain or Fresnel content; free-space only |
| R2 | Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver - Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10-13 | beginner | EXCELLENT | Radiation pattern, mounting, diversity, tip null, flying above yourself | Own testing only; no polarisation theory |
| R3 | Polarization - Maarten Baert | https://www.maartenbaert.be/antennas/polarization/ | article | 2017-02 | beginner-intermediate | EXCELLENT (still correct) | Linear vs circular, multipath rejection, axial ratio, mixing antennas | 2017; no numbers for mismatch dB |
| R4 | Signal Health (RSSI and LQI) - ExpressLRS docs | https://www.expresslrs.org/info/signal-health/ | docs | 2026-11 | beginner | EXCELLENT | RSSI vs LQ, the cliff, sensitivity limits by packet rate | ELRS-specific; thresholds to be taught in radio-control dossier |
| R5 | How Antenna Gain affects Range in FPV - Oscar Liang | https://oscarliang.com/how-antenna-gain-affects-range/ | article | 2021-05 | beginner | GOOD | Gain as reshaping, omni vs patch, diversity | 2021; no numbers beyond examples |
| R6 | Understanding the Fresnel Zone (excerpt of Wireless Networking in the Developing World) - RF Cafe | https://rfcafe.com/references/electrical/fresnel-zone.htm | article | undated (book CC-licensed) | intermediate | GOOD | Clear derivation and a worked 2 km example with 60% rule | Wi-Fi point-to-point framing, not FPV; no diffraction table |
| R7 | Fresnel Zones and Diffraction - lecture notes, UBC | https://people.ece.ubc.ca/~edc/7860/lectures/lec3.pdf | lecture notes | 2013 | deep | GOOD | The knife-edge formula behind the "ridge" table | Maths-heavy; not beginner |
| R8 | Free-Space Path Loss Calculator demo - USAFA ECE | https://usafa-ece.github.io/ece-495-ew/_sources/block01/L02_FSPLCalculator_Demo.md | interactive | 2026-11 | intermediate | GOOD | Interactive "6 dB per doubling" demo | Radar context (GHz bands); no FPV terms |
| R9 | FPV Antenna Connectors: SMA, RP-SMA, MMCX and U.FL - Oscar Liang | https://oscarliang.com/fpv-antenna-connectors/ | article | undated (edited from 2017) | beginner | GOOD | Connector identification | Cycle figures quoted from Wikipedia |
| R10 | FPV Frequency - Oscar Liang | https://oscarliang.com/fpv-frequency/ | article | undated (current) | beginner | GOOD | Band trade-offs and why 5.8 GHz is short-range | Legality notes are UK/US-centric; India is covered in india-wireless-wpc |

**Verdict.** For decibels, polarisation, antenna positioning and ELRS signal meaning, existing material (R1-R5) is good enough to link: ask the learner to read R2 and R4, and R3 if they want the physics. There is no good beginner-level material in one place on (a) what happens behind ridges and tree lines for FPV (knife-edge diffraction and Fresnel clearance explained for pilots), (b) turning dB into a turn-back margin for scenic flying, (c) the interactive range-vs-power-vs-terrain widget, and (d) an India-focused antenna inspection and urban-interference check. We should build those four and link the rest.


## simulators — Simulators on Indian hardware, plus a practice curriculum

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08 (updated 2026-10-27) | beginner | GOOD | The most current overview: pros and cons of each sim, radio connection steps, what to practise, "is real flying harder?" | USD prices; affiliate links; several stale or inconsistent entries (U9–U11, U13); little on integrated-graphics laptops; not India-aware |
| R2 | USB Joystick — EdgeTX manual (v2.12) | https://manual.edgetx.org/color-radios/model-settings/model-setup/usb-joystick | docs | 2026 | intermediate | GOOD | What Joystick mode sends, why RF goes off, Classic versus Advanced | Reference, not a tutorial |
| R3 | How to Connect Any Radio to FPV Simulators — Oscar Liang | https://oscarliang.com/betaflight-fc-fpv-simulator/ | article | 2023-12 (updated 2026-08) | intermediate | GOOD | Radios without USB joystick support; flight controller as joystick; ExpressLRS Bluetooth; dongles | DIY-heavy; affiliate links |
| R4 | FPV camera angle — Oscar Liang | https://oscarliang.com/camera-angle/ | article | 2026-01 (updated 2026-10) | beginner | EXCELLENT | Why to start at 10–15° and raise it gradually | None significant |
| R5 | How to learn flying FPV drones — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2023-04 | beginner | GOOD | A drill ladder (out-and-back, squares, orbits, figure-8, gaps) that also works in a sim | Aimed at real flying; heavy on line-of-sight; dated 2023 |
| R6 | Acro vs angle vs horizon modes — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | GOOD | Why to learn acro in a sim; expect a poor first few packs | The angle-versus-acro decision belongs to the rates topic |
| R7 | Liftoff tutorial and support FAQ — LuGus Studios | https://www.liftoff-game.com/support | in-game tutorial + docs | undated | beginner | GOOD | Gamepad limitations, beginner tips (easy goals, god mode, reset), performance help | The FAQ's system requirements are out of date (U7) |
| R8 | FPV.SkyDive Flight School — Orqa | https://store.steampowered.com/app/2511190/ | interactive course | 2023-11 | beginner | GOOD (provisional; not tested hands-on) | Five units from angle-mode basics to tricks; unit 1 free, the rest ₹530 | Physics rated "mediocre" [S52] |
| R9 | VelociDrone Mobile manual — VelociDrone | https://www.velocidrone.com/mobile_manual | docs | undated (2025–26) | beginner | GOOD | Phone set-up: OTG, Bluetooth, ExpressLRS Wi-Fi, frame rate and overheating | VelociDrone-specific |
| R10 | DJI FPV Remote Controller 3 User Manual (simulator section) — DJI | https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf | docs | 2026-03 | beginner | GOOD | For P4: practise Manual mode in sims first; tighten the throttle | Still recommends DRL and DCL (U2) |
| R11 | WebFPV — Mathew Harvey | https://webfpv.org/ | interactive | 2026 | beginner | GOOD | Free practice in a browser on modest hardware | Very new; physics still maturing [S52] |
| R12 | FPV drones guide — UAV Coach | https://uavcoach.com/fpv-drones/ | article | 2026-06 | beginner | GOOD (general) | Why to start in a sim; control before tricks | Generic; US-centric; no sim specifics |
| R13 | droneblog simulator articles (2022–2024) | https://www.droneblog.com/best-free-drone-simulators/ (and S65–S67) | articles | 2022–2024 | beginner | AVOID | — | Recommend products that have since stopped working, stopped being maintained or changed (U3–U6) |
| R14 | DJI Virtual Flight — DJI | https://www.dji.com/global/downloads/products/dji-virtual-flight | app | 2024-03 (last update) | beginner | OUTDATED | — | Unmaintained; DJI FPV and first Avata only |

**Link or build?** Link to Oscar Liang's round-up (R1, with our caveats), the EdgeTX joystick page
(R2) and the camera-angle article (R4) for the parts they do well. Nothing on the open web is good
enough for three needs, so **we must build**: (1) a dated ₹ and hardware chooser for Indian devices,
especially integrated-graphics laptops and Android phones, where existing guides give only US prices
and say little about these devices; (2) a criteria-based week-by-week sim curriculum with readiness
tests, since existing material offers drill lists but no pass marks; and (3) DJI-route practice
guidance after the end of Virtual Flight, where blogs still recommend non-working or unmaintained
options.


## size-weight-performance-ladder — Tiny to huge: weights, flight times, ranges and speeds across all drones

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Drones Class 0: basics and height limit of 120 m — EASA | https://www.easa.europa.eu/en/document-library/general-publications/drones-class-0-basics-and-height-limit-120-m | article | 2023-11 | beginner | EXCELLENT | A short, official explanation of why 250 g and 19 m/s were chosen, and the blunt point that a 250 g drone is invisible at 120 m | EU law; not India-specific |
| R2 | Registering to fly drones and model aircraft — UK CAA | https://www.caa.co.uk/drones/open-category/getting-started-with-drones-and-model-aircraft/registering-to-fly-drones-and-model-aircraft/ | official guide | 2026 | beginner | EXCELLENT | Proof that thresholds move: the 100 g Flyer ID from 1 Jan 2026 | UK-specific |
| R3 | Class marks — UK CAA | https://www.caa.co.uk/drones/open-category/getting-started-with-drones-and-model-aircraft/class-marks/ | official guide | 2026 | beginner | GOOD | UK0–UK6 weights "including payload", and the note that modifications can change the category | UK-specific |
| R4 | LiPo battery guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide/ | article | 2026-11 | beginner–intermediate | EXCELLENT | Typical pack sizes from 65 mm whoops to 6S 5-inch quads | FPV only; contains affiliate links |
| R5 | Types of FPV drones — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07 | beginner | GOOD | FPV class names by prop size and purpose | No weights or flight times; FPV-centric; affiliate links |
| R6 | Review: GEPRC Vapor D5 — Oscar Liang | https://oscarliang.com/geprc-vapor-d5-o4/ | review | 2025-03 (updated 2026-02) | intermediate | GOOD | The clearest rated-versus-real example (14–19 min claimed, ≈3 min of freestyle) and the dry/AUW/GoPro weights | A single product; one pilot's style |
| R7 | Review: Flywoo Explorer LR4 with DJI O4 Pro — Oscar Liang | https://oscarliang.com/flywoo-explorer-lr4-o4-pro/ | review | 2025-06 (updated 2026-10) | intermediate | GOOD | Shows that "sub-250 g" depends on the battery (239/266/365 g) | Long-range legality discussed generically |
| R8 | How to improve FPV drone efficiency and flight time — Oscar Liang | https://oscarliang.com/improve-fpv-drone-flight-time-efficiency/ | article | 2023-11 (updated 2024-10) | beginner | GOOD | Hover time versus flight time; why weight, wind and cold cut minutes | No per-class numbers |
| R9 | Long-range FPV guide — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-06 (updated 2026-11) | intermediate | GOOD (with caveat) | Realistic link ranges and DJI's range caps | "Line of sight" means radio LOS, not legal VLOS; not India-aware |
| R10 | DJI Mini 5 Pro specs — DJI | https://www.dji.com/global/mini-5-pro/specs | spec sheet | accessed 2026-11 | beginner–intermediate | GOOD | Learning to read footnotes: maximum versus typical flight time, and the "249.9 g ± 4 g" tolerance | Manufacturer page; marketing framing |
| R11 | DJI Avata 360 review — Tom's Guide | https://www.tomsguide.com/cameras-photography/drones/dji-avata-360-review | review | 2026-03 | beginner | GOOD | Real flight time (≈22 min while recording) and the 455 g weight | Written for US/UK readers; registration advice is not Indian |
| R12 | DJI Agras T100 – First Impressions — Sprayers101 (J. Deveau) | https://sprayers101.com/?p=18810 | field report | 2026-05 | intermediate | EXCELLENT | What a 175 kg sprayer is like: weights, MTOW versus regulations, speeds and battery heat | Canada-centric; its "key takeaways" box is AI-generated (stated on the page), so read the body |
| R13 | Fastest battery-powered RC quadcopter — Guinness World Records | https://guinnessworldrecords.com/world-records/464800-fastest-ground-speed-by-a-battery-powered-remote-controlled-quadcopter | record page | accessed 2026-11 | beginner | GOOD | The authoritative speed record and its history | Terse; may lag new records |
| R14 | Drone Rules, 2021 (Gazette) — Government of India | https://egazette.gov.in/WriteReadData/2021/229221.pdf | primary law | 2021-08 | deep | GOOD (authoritative), not beginner-friendly | Rule 5 categories and the Rule 2 definitions (zones, model RPAS, 500 kg) | Legal prose; no examples or ₹ figures; read with the amendments |
| R15 | MQ-9B SkyGuardian datasheet — GA-ASI | https://www.ga-asi.com/remotely-piloted-aircraft/pdf/mq9b-skyguardian-datasheet-032026.pdf | datasheet | 2026-03 | intermediate | GOOD | The top of the ladder: 5,670 kg, 40 h, 210 KTAS | Military marketing; use for scale only |
| R16 | Blackbird tops 730 km/h, but won't count — DroneXL | https://dronexl.co/2026/05/22/blackbird-biggs-730-kmh-drone-speed-record/ | news | 2026-05 | beginner | GOOD | Why record rules (two directions, witnesses) matter | Editorial tone; cross-check numbers |

**Verdict: build, and link selectively.** No existing resource puts the whole range from 35 g to
5.7 t on one ladder. None uses consistent weight definitions, separates rated from real flight time
and link from legal range, or overlays India's categories with ₹ prices. We must build the
**ladder explorer** with the cited dataset (§4.7), the "same drone, different category" slider and the
KE calculator.
- Link to R1 (EASA C0) and R2 (UK CAA) for the "thresholds and what you can see" lesson.
- Link to R4, R6 and R7 (Oscar Liang) for the FPV rungs.
- Link to R10 for reading a spec sheet, and to R12 for the heavy-drone world.
- Sub-areas with no good existing material: India's Rule 5 categories applied to real products, the
  multi-battery "maximum weight" trap, KE across the landscape, and Indian ₹ bands.


## skill-ladder-and-practice-plan — The first 30 flights and the skill ladder: drills, readiness gates and where to practise

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | 2020-05 (site map 2023-04) | beginner | GOOD | The classic drill ladder: LOS basics, then eight FPV exercises with goals | No pass criteria; no gates; no India context; dated in places |
| R2 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08 | beginner | EXCELLENT | "What to practise in simulators" and "Is IRL flying harder" sections | Prices are US; simulator choice belongs to dossier `simulators` |
| R3 | Pro Tip: When I Lose Video Signal, Should I Disarm or Punch Out? — Oscar Liang | https://oscarliang.com/lose-video-disarm-punch-out/ | article | 2025-07 | beginner | EXCELLENT | A clear decision rule for the scariest moment | Assumes some experience; no drill to practise it |
| R4 | Build an FPV Track at Home Using PVC Pipes — Oscar Liang | https://oscarliang.com/tiny-whoop-racing-gates/ | article | 2026-10 | beginner–intermediate | GOOD | Indoor gate course, timing, consistency target, 50% throttle trick | UK parts and links; racing framing |
| R5 | Preparing for FPV Drone Session: Checklist — Oscar Liang | https://oscarliang.com/fpv-drone-pre-flight-checklist/ | article | 2024-04 | beginner | GOOD | Before-and-after session routine, storage voltage | No legal or site checks for India |
| R6 | How to Setup Betaflight Turtle Mode — Oscar Liang | https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/ | tutorial | 2026-03 | beginner | GOOD | Setting up and using flip-over-after-crash (Betaflight 2025.12) | Setup-heavy |
| R7 | GPS Rescue — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/GPS-Rescue | official docs | current (2025.12 era) | intermediate | EXCELLENT | The authoritative testing procedure and failure modes | Technical; pair with R8 and dossier `gps-failsafe-recovery` |
| R8 | How to Setup GPS Rescue in Betaflight — Oscar Liang | https://oscarliang.com/setup-gps-rescue-mode-betaflight/ | tutorial | 2025-04 | intermediate | GOOD | A field-test walkthrough (8+ satellites, 50–100 m, switch test) | Predates Betaflight 2025.12 and 2026.6 changes |
| R9 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07 | intermediate | GOOD | "Not your first drone", baby steps, battery and headwind planning | Long-range focus; legality varies by country |
| R10 | Acro Mode Feels Wrong Until This One Habit Clicks — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/how-to-fly-fpv-drone-acro-mode-beginner-method | article | 2026-05 | beginner | GOOD | Drill order, the "repeat without reset" rule, landing technique | Retailer page with product links; UK |
| R11 | FPV Simulator Guide: Practice Before You Fly — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-simulator-guide-practice-before-you-fly | article | 2026-03 | beginner | GOOD | Simulator week plan and readiness signs | Retailer page; no numeric pass tests |
| R12 | FPV Shopping List – Micro Whoop — Joshua Bardwell | https://www.fpvknowitall.com/fpv-shopping-list-micro-whoop/ | buyer's guide | 2026-11 | beginner | GOOD | Choosing a first whoop; the indoor-difficulty warning | A shopping list, not a training guide; US links |
| R13 | AMA Document 550: FPV operations — Academy of Model Aeronautics | https://www.modelaircraft.org/system/files/documents/550.pdf | club rule | 2021-03 | beginner | GOOD | Spotter and hand-over protocol; LOS-first rule; separation distances | US club rules; not Indian law |
| R14 | AMA Document 551: indoor FPV — Academy of Model Aeronautics | https://www.modelaircraft.org/sites/default/files/FPVIndoor.pdf | club rule | 2014 | beginner | GOOD (old but sound) | Indoor rules: pets, onlookers, safety glasses, slow speeds | 2014; US; short |
| R15 | FPV Freedom Coalition Safety Guidelines | https://fpvfc.org/safety-guidelines | club guideline | 2023-05 | beginner | GOOD | Site scouting, an emergency list, lost-sight procedure | US regulatory framing |
| R16 | SOP for public sensitization on safe and legal use of drones — DGCA | https://public-prd-dgca.s3.ap-south-1.amazonaws.com/topHeader/drone/SOP%20for%20legal%20operation%20of%20drone.pdf | official guidance | 2026-01 | beginner | GOOD (with caveat) | India's official do's and don'ts: zones, distance, privacy, common violations | Oversimplifies nano exemptions; no practice advice |
| R17 | Universal Time Trial — MultiGP | https://www.multigp.com/universal-time-trial-utt/ | league resource | 2026-11 | intermediate | GOOD | Standard tracks and the 1-lap/3-lap consistency metric | Racing-oriented; needs chapter events to submit times |

**Is existing material good enough?** Partly. For individual techniques, existing material is good and should be linked: Oscar Liang's drill ladder (R1), video-loss rule (R3), home gate track (R4), turtle mode (R6), Betaflight's GPS Rescue testing (R7), and the US club spotter rules (R13–R15). But no existing source gives what this topic needs most: a coherent ladder with measurable pass criteria and readiness gates aimed at scenic flying, a first-30-flights protocol, the Indian legal reality of practice spots (registration suspension, airport zones, city orders), a practice-spot guide by type of Indian city, an Indian seasonal plan, an Indian-home hazard audit, or permission scripts for family, neighbours and RWAs. **Conclusion: both. Build** the ladder, gates, protocol, spot guide, seasonal plan, room audit and scripts, and **link** to the specific technique articles listed above.


## travel-with-gear-and-batteries — Travelling with FPV gear: flights, trains, road trips, and taking your drone abroad and back

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Passengers Travelling with Lithium Batteries — Guidance Document (Revised for the 2026 Regulations) — IATA | https://www.iata.org/contentassets/6fea26dd84d24b26a7a1fd5788561d6e/passengers_travelling_with_lithium_batteries.pdf | docs (PDF) | 2026-03-31 | beginner–intermediate | EXCELLENT | The clearest global summary: Wh formula, Table 1 (what goes where), power-bank limits, gate-check advice | Not India-aware: no BCAS two-spare rule, no overhead-bin ban as law |
| R2 | PackSafe: Lithium Batteries — FAA | https://www.faa.gov/hazmat/packsafe/lithium-batteries | docs | 2026-08-11 | beginner | GOOD | For a friend departing the USA: size and count rules, terminal protection, gate checks | US only; "no quantity limit" does not apply in India |
| R3 | Restricted Baggage & Prohibited Items Guidelines — Air India | https://www.airindia.com/in/en/travel-information/baggage-guidelines/restricted-baggage.html | docs | current (seen 2026-11-15) | beginner | GOOD | The most complete Indian airline page: two-spare rule, MOBIKINS ban, Singapore power-bank rules, drone carriage | Air India's own drone policy differs from BCAS and other airlines; wording partly garbled |
| R4 | INDIGO DGR TABLE-1 — IndiGo | https://www.goindigo.in/content/dam/s6web/in/en/assets/static-pages/baggage/IndiGo-DGR-Table.pdf | docs (PDF) | effective 2026-04-28 | intermediate | GOOD | IATA table with Indian (DGCA/BCAS) overlays marked | Dense; valid only until 31 Dec 2026 |
| R5 | DGCA Dangerous Goods Advisory Circular 01/2025 — DGCA | https://www.dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=It%2B0TP06x06YSOsdpSINLg%3D%3D | docs (PDF) | 2025-11-11 | intermediate | GOOD (as authority) | The primary source for "no in-flight use" and "no overhead bins"; good to print and carry | Written for airlines, not passengers; the link is served through DGCA's portal |
| R6 | BCAS indicative list of permitted/prohibited items (Annexures I–IV) — published by Delhi Airport | https://www.newdelhiairport.in/images/pdfs/list-of-prohibited-items-as-per-bcas-order-2.pdf | docs (scanned PDF) | 2023-12 | intermediate | GOOD (as authority) | The only place found stating the two-spare rule and "drones in hold, without batteries" | Scanned, dated 2023, marked "Restricted"; BCAS's own page was down |
| R7 | Guide for International Travellers (Feb 2026) — CBIC | https://www.cbic.gov.in/content/pdf/CONTENTREPO/International_travellers/guide_for_travellers/travellers_guide/Guide_for_Travellers_25022026_v2.pdf | docs (PDF) | 2026-02-25 | beginner | EXCELLENT | Export Certificate (Q20–Q23, Q70–Q71), Red Channel for drones (Q42), ATITHI screens, penalties | Not legally binding; silent on whether a re-imported drone is cleared |
| R8 | Tips for Traveling Abroad with FPV Drone and LiPo Batteries on Plane — Oscar Liang | https://oscarliang.com/travel-fpv-drone-lipo-plane/ | article | 2023-12-17 | beginner | OUTDATED (for India) | Good on attitude at screening, labels, connector caps and how to describe the drone | Suggests the overhead locker (banned in India); FAA "no limit" framing; predates the 2025–2026 power-bank rules |
| R9 | How to Use LiPo Batteries for FPV Drones — Oscar Liang (travel section) | https://oscarliang.com/lipo-battery-guide/ | article | updated 2026-11 | beginner | GOOD | Nominal voltages, what S and mAh mean, LiPo-bag limits | Travel section is six bullet points |
| R10 | DGCA bans powerbank model after fire on Delhi-Chennai IndiGo flight — Business Standard | https://www.business-standard.com/india-news/dgca-bans-powerbank-model-after-fire-on-delhi-chennai-indigo-flight-126101400385_1.html | article | 2026-10-14 | beginner | GOOD | A short explainer of the MOBIKINS ban and the existing DGCA rules | News; no Wh or count details |
| R11 | Baggage Rules 2026 explained — SCC Online | https://www.scconline.com/blog/post/2026/02/04/customs-baggage-rules-2026-explained/ | article | 2026-02-04 | beginner | GOOD | A plain-language summary of re-import and allowances | Does not cover drones or DGFT prohibitions |

**Is existing material good enough?** No, not for a beginner in India: we must **build** this topic and link selectively. The global rules are explained excellently by IATA (R1), and for US departures by the FAA (R2); link those for the "how big may a battery be" question. But no single resource combines the Indian layers a traveller actually meets: BCAS's two-spare limit and drones-in-the-hold rule, DGCA's overhead-bin and in-flight-use ban, the MOBIKINS ban, airline disagreements, and worked Wh numbers for FPV packs. Nor does any connect the customs side (Export Certificate on ATITHI, "Drones" on CBD-I, the DGFT prohibition) to the question "will I get my drone back in?". Oscar Liang's travel guide (R8), the best-known FPV resource, is outdated for India. Sub-areas with no good material at all: Indian rail, bus, ferry and helicopter-shuttle carriage; Leh and Srinagar screening; drone re-import outcomes.


## troubleshooting-and-tuning-basics — Troubleshooting by symptom, and how much tuning a beginner needs

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why Your Betaflight Drone Won't Arm — Oscar Liang | https://oscarliang.com/quad-arming-issue-fix/ | article | 2026-07 | beginner | EXCELLENT | The clearest arming walkthrough: OSD, Setup, CLI, beeps, endpoints | Flag table stops at 26 (2026.6.2 has 30); "unplug USB" for MSP contradicts Betaflight; affiliate links |
| R2 | Why FPV Drone Motors Get Hot — Oscar Liang | https://oscarliang.com/fpv-drone-motors-get-hot/ | article | 2026-05 | beginner | EXCELLENT | Hot-motor test; mechanical first; "stick with defaults" | Not India-aware (ambient heat) |
| R3 | Tutorial: How to Use a Multimeter — Oscar Liang | https://oscarliang.com/multimeter-fpv/ | article | 2026-09 | beginner | EXCELLENT | Continuity before first power; voltages; what a brief beep means | Affiliate links |
| R4 | Troubleshooting — Betaflight | https://betaflight.com/docs/wiki/getting-started/troubleshooting | docs | 2026-01 | beginner | GOOD | Official symptom list: connection, receiver, video, flips | BLHeli_32 advice outdated; nothing on ELRS 4 or 2026.6 |
| R5 | Arming Sequence & Safety — Betaflight | https://betaflight.com/docs/wiki/guides/current/Arming-Sequence-And-Safety | docs | 2026-10 | beginner–intermediate | GOOD | Flag meanings; beep decoding | Table lacks the four flags added in 2025.12–2026.6 and ARM_SWITCH's new code |
| R6 | How to Fix FPV Drone Flips Over Taking Off — Oscar Liang | https://oscarliang.com/quad-flip-over-issue-fix/ | article | 2023-04 | beginner | GOOD | Full checklist with Motors-tab wizards | Text gives wrong motor positions (motor 1 is rear right in Betaflight); predates 2025.12 alignment change |
| R7 | After 200 Repairs, These Are the FPV Build Mistakes We See Every Week — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-build-mistakes-common-errors-after-200-repairs | article | 2026-05 | beginner | GOOD (as evidence) | Recurring mistakes; five-minute pre-flight inspection | Retailer; self-reported percentages; UK-centric |
| R8 | ExpressLRS Troubleshooting + LED Status — ExpressLRS | https://www.expresslrs.org/quick-start/troubleshooting/ | docs | 2026-11 | beginner–intermediate | EXCELLENT | Bound-but-no-sticks, LED meanings, bootloader-mode trap | ELRS only |
| R9 | How to Fix ExpressLRS Range Issues — Oscar Liang | https://oscarliang.com/fix-expresslrs-range-issues/ | article | 2026-03 | intermediate | GOOD | Packet rate, dynamic power, model settings, bench test | Short; read with his LQ/RSSI guide |
| R10 | Hardware Support and Getting Help — Betaflight | https://betaflight.com/docs/wiki/getting-started/hardware-support | docs | 2026-10 | beginner | EXCELLENT | Who supports what; what to include in a report | Brief; nothing on photos or DVR |
| R11 | PID Tuning Tab — Betaflight | https://betaflight.com/docs/wiki/app/pid-tuning-tab | docs | 2026-04 | beginner–intermediate | GOOD | What each simplified slider does, and its side effects | Filter-slider section did not render; reference, not a method |
| R12 | Firmware Presets README — Betaflight | https://github.com/betaflight/firmware-presets | docs | 2026-11 | intermediate | GOOD | Safe preset steps: backup, options, no undo | Written partly for preset authors |
| R13 | 4.3 Tuning Notes — Betaflight | https://betaflight.com/docs/wiki/tuning/4-3-Tuning-Notes | docs | 2022 | intermediate | GOOD (principles) | "Fly defaults or a preset; back up before saving" | 4.3-era specifics |
| R14 | Betaflight FPV Drone Tuning in 10 Simple Steps — Oscar Liang | https://oscarliang.com/fpv-drone-tuning/ | article | 2022-09 | intermediate | GOOD method / OUTDATED details | Slider tuning without blackbox, by eye and ear | Cites BF 4.3.1 and BLHeli_32 settings; needs flips and rolls |
| R15 | How to Use Blackbox in Betaflight — Oscar Liang | https://oscarliang.com/blackbox/ | article | 2025-12 | intermediate | GOOD | Hardware, logging rate, reading traces, desync example | Predates the in-app viewer (2026.6) |
| R16 | How to Tune Filters & PID with Blackbox — Oscar Liang | https://oscarliang.com/pid-filter-tuning-blackbox/ | article | 2024-06 | deep | OUTDATED (for 2026.6) | The deepest free method guide | Written for 4.5 (D/D-max naming changed in 2025.12); PIDtoolbox GitHub link returned 404 on 15 Nov 2026 |
| R17 | Betaflight 2026.6 New Features — Oscar Liang | https://oscarliang.com/betaflight-2026-6/ | article | 2026-09 | intermediate | GOOD | Autotune procedure and caution; IIM-42652 warning; "no need to update every quad" | Doesn't mention the CHIRP build option; one "ICM" typo for IIM |
| R18 | 2026.6 Release Notes — Betaflight | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026-08 | intermediate–deep | EXCELLENT (reference) | Every 2026.6 change and upgrade warning | Dense; not a tutorial |
| R19 | Freestyle Tuning Principles — Betaflight (Palme, Appel, DusKing, Spatz) | https://betaflight.com/docs/wiki/guides/current/Freestyle-Tuning-Principles | docs | WIP | intermediate | GOOD (later) | Why smoothness over sharpness; 5" starting numbers | "Work in progress"; 5"-specific |
| R20 | PID Tuning Guide — Betaflight wiki (community cheat sheet) | https://betaflight.com/docs/wiki/guides/current/PID-Tuning-Guide | docs | ≤2023 content | — | AVOID | Only the P/I/D intuition is sound | Old starting settings ("8k", notch filters off); a personal cheat sheet |
| R21 | Tuning hub — UAV Tech (Mark Spatz) | https://theuavtech.com/tuning/ | videos / guides | undated (2026 items) | intermediate–deep | GOOD | PID principles; "start with a preset" | 2026 CHIRP/Autotune video behind a US$5 Patreon; presets stop at 2025.12 |
| R22 | Betaflight 2026.06 Tuning (course) — AOS RC / Chris Rosser | https://www.aos-rc.com/course/betaflight-2026.06-tuning | paid course | 2026 | intermediate | GOOD (optional, later) | The only structured course found that covers 2026.06 end to end | US$99.99 (≈₹9,419); assumes you can already fly; free YouTube content exists (not reviewed) |
| R23 | PID Controller Simulator — Joshua Bardwell (FPV Know-It-All) | https://www.fpvknowitall.com/pid-controller-simulator/ | interactive | 2026-10 | beginner | EXCELLENT (concept) | Feel what P, I and D do; see D heat motors with noise on | Conceptual; gains don't map to real quads |
| R24 | Betaflight Autotune vs Slider Tuning — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/betaflight-autotune-vs-slider-tuning-what-actually-works | article | 2026-07 | intermediate | GOOD (with caveats) | Honest early Autotune test; the slider workflow | Pre-release test; slider list incomplete; commercial |

**Link or build?** Existing material is excellent for single faults. Oscar Liang's 2026 arming, hot-motor and multimeter guides, the ExpressLRS troubleshooting pages and Betaflight's help page should be linked as "go read this". But nothing found ties all the common symptoms into one symptom-first path. Much of it lags 2025.12–2026.6: flag numbering, BLHeli_32 advice, UI moves, ELRS 4. None of it is India-aware (spares lead times, heat on the bench, altitude, radio law). **We must build:**
1. the symptom-tree interactive with version-aware flags and beeps and the India layer;
2. a short "how much tuning do I need?" page;
3. the help-request builder.

For tuning, link the Betaflight slider docs, the presets README and Bardwell's simulator now. Point to Oscar's blackbox basics, UAV Tech and the Rosser course "for later". Steer beginners away from the wiki's PID Tuning Guide cheat sheet and from applying Autotune results.
