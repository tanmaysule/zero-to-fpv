# Research summaries (all dossiers)


## batteries-energy-flight-time — Batteries and flight-time maths: LiPo, LiHV, Li-ion and the energy budget

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 19 · Key facts: 23

### Beginner summary
A drone battery is a tank of energy. Three numbers describe it: the number of cells in series (the "S" count, which sets voltage), the capacity in mAh, and the discharge rating (the "C" number). **Energy is what buys flight time, and energy is measured in watt-hours (Wh), not mAh.** Wh = (mAh ÷ 1000) × cell count × volts per cell. A 6S 1100 mAh LiPo (about 24 Wh) and a 4S 1500 mAh LiPo (about 22 Wh) hold similar energy even though one says "1100" and the other "1500". That is why "bigger mAh means longer flight time" is only a rough guide.

Flight time is usable energy divided by average power: **time = usable Wh ÷ average watts.** Average power depends mostly on weight, propeller efficiency and how hard you fly. A freestyle 5-inch quad draws many times its hover power when flown hard, so the same pack gives 3–4 minutes of freestyle but 12 or more on a long-range cruise with a heavier Li-ion pack [S12]. A cinewhoop gives about 7 minutes [S13]. A DJI Avata 2 is claimed at 23 minutes, but reviewers measured about 16–18 [S16][S17].

Know three voltages: 4.20 V per cell is full (4.35 V for LiHV packs charged with the right setting), about 3.8 V is storage, and around 3.5–3.6 V is where you land a LiPo [S3]. Li-ion packs can be flown lower but deliver less current [S6]. Packs age through heat, deep discharge and rising internal resistance; the practical sign is more voltage sag and a hotter pack [S4]. Heat above about 30 °C shortens life, and cold cuts capacity and punch [S9]. Betaflight 2026.6 lets you store several battery profiles on one flight controller, so LiPo and Li-ion warnings can differ on the same quad [S1][S2].

### Open questions
- Whoop (1S) and 7-inch Li-ion real flight times and currents: no sourced figures; the model rows are estimates.
- LiHV nominal and storage voltage: not verified from an opened source.
- Whether the Flywoo LR4 O4 Pro test used 4S or 6S, and its pack size: not stated in the text read.
- Independent semi-solid FPV tests; their C ratings: not found.
- Betaflight 2026.6 OSD and radio-switch battery profile switching: blog-only.
- Indian ambient measurements of pack temperatures; ₹ pricing for Li-ion packs.
- Actuator-disk (P ∝ m^1.5) source: not cited.


## beginner-products-2026 — Beginner FPV kits, whoops and quads on sale in late 2026

- Status: in-review · Last verified: 2026-11-15 · Sources: 44 · Key facts: 30

### Beginner summary
In November 2026 a beginner can start FPV with three kinds of product. A **ready-to-fly (RTF) kit** puts a small drone, a radio and goggles in one box. A **bind-and-fly (BNF) tiny whoop** is a 16–60 g drone with its propellers inside protective rings ("ducts"); you pair it with your own radio and goggles. Later, a **sub-250 g 2–3.5-inch digital quad** is the usual tool for outdoor scenic flying. On makers' own stores an analog whoop costs about US$100 (≈₹9,400) and a whoop or small cinewhoop with a DJI O4 camera costs US$205–365 (≈₹19,300–34,400). Those prices exclude goggles, radio, shipping and Indian taxes.

Three 2026 changes matter. **ExpressLRS 4.0** (February 2026), the latest version of the radio-control link most FPV drones use, cannot talk to version 3.x, which almost every whoop and kit radio still ships with, so the radio and the drone must run the same major version. DJI's **O4 Wide** camera (June 2026) is replacing the original O4 on new whoops. And "Walksnail" now means two incompatible systems: **Avatar** and the cheaper **Ascent**.

In India, current whoops are hard to find. On 15 November 2026 Zbotic listed five BetaFPV drones and kits at ₹12,968–49,063, but only one was in stock, and Robu listed none. Most models here can only be had by importing (for legality, see india-import-customs). Avoid kits with toy or FrSky radios; buy a standard ExpressLRS radio you can keep.

### Open questions
1. Which ELRS version do EMAX's E8 radio and EMAX's SPI whoops ship with, and will EMAX publish Betaflight 2026.6+ ELRS 4 builds for the Tinyhawk III Plus and Tinyhawk Lite boards?
2. Will BetaFPV release ELRS 4 firmware for the LiteRadio 2 SE, 3, 4 and 4 SE? None was listed as of the configurator's 13 Aug 2025 release [S6].
3. What receiver hardware is in the Aquila16 and Aquila20, and can they move to ELRS 4 at all?
4. Do Quadkart, Amazon.in, Flipkart or other Indian FPV specialists stock any of these models? Quadkart was blocked by bot verification, and the marketplaces were not checked.
5. Is the DJI O4 Wide sold in India through official channels? It was not seen at Zbotic, which stocked the O4 and O4 Pro.
6. The Hummingbird V4.1's weight, receiver type and stand-alone BNF price; only the bundle price was found [S20].
7. Whether the Curve Micro 16's "48 g" and the Protos's "104.4 g" include the battery [S19].
8. Specifications of the Flywoo Flytimes 85 and Firefly 20PRO/25MINI (Flywoo's site blocked automated access).
9. After-sales and repair support in India for BetaFPV and EMAX products bought from Indian retailers beyond the retailer's 15-day warranty; this may belong to india-spares-repairs-used-market.
10. The radio-equipment approval status in India of ArtLynk, Walksnail Ascent and HDZero transmitters belongs to india-wireless-wpc and is not assessed here.


## brand-landscape-reviews — Brands and reputations, fairly sourced

- Status: draft-v1 (unreviewed) — FAST TRACK. Evidence depth is uneven; section 2 and section 7 say where it is thin. · Last verified: 2026-11-15 · Sources: 23 · Key facts: 21

### Beginner summary
There is no single "best FPV brand". Reputation is made of different things: how good the product is, how often units arrive faulty, how well the company answers when they do, and whether it keeps updating its firmware. Independent tests exist for some of these and not for others. In this dossier, a claim comes from a named source, and community opinion is labelled as opinion.

Five things matter most for a beginner in India.

1. **Warranty is weak almost everywhere.** The two FPV makers whose policies we opened give a 30-day defect warranty, and only on products bought from the maker itself [S10][S11]. For a buyer in India, the practical protection is the seller's return window, not the brand.
2. **DJI is the quality benchmark for digital video, but it is a special case in India.** The best FPV reviewer we read still puts DJI first [S4]. But India has banned imports of complete foreign-built drones since 9 February 2022 [S8], and DJI's warranty covers only products bought from its authorised retailers [S9].
3. **Brands change status fast.** Autel quit consumer drones in 2025 [S2]. The US added foreign-made drones and key parts to its Covered List in December 2025 [S1][S20]. This is a US rule and does not bind India, but it affects which products exist and what stock costs.
4. **Reviews are mostly written by people who earn money when you buy.** Even the best-known reviewers say so on the page [S3][S13]. One long-term review of a self-flying drone was offered a sponsorship by the maker [S15]. Learn the checklist in section 3.6.
5. **Batteries and chargers are where a bad brand choice can start a fire.** Buy from brands with independent test records, and buy from sellers who can prove they are genuine.

### Open questions
1. Official Indian distributors or service for BetaFPV, iFlight, GEPRC, RadioMaster, HappyModel, Flywoo, EMAX, SpeedyBee, Caddx and HDZero.
2. Brand-level QC and support evidence for EMAX, HappyModel, Flywoo, GEPRC and RadioMaster.
3. Does Autel still sell any consumer drone? Potensic and Jumper status.
4. Primary FCC list and any 2026 changes after January.
5. Counterfeit prevalence by brand in India, and each brand's authenticity-check method.
6. Independent Indian FPV makers for hobbyists, if any.


## buying-abroad-friend-import — What a friend abroad can and cannot bring: Baggage Rules 2026, the FCC action and where to shop

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 55 · Key facts: 30

### Beginner summary
A friend flying into India can usually carry FPV *parts and accessories* (goggles, a radio transmitter,
motors, flight controllers, frames, a charger) in their baggage. Two separate gates apply.

**Gate 1 is import policy.** Since 9 February 2022, a *complete* drone of any size, from a 25 g
"bind-and-fly" tiny whoop to a DJI Neo, is a prohibited import for private individuals. Drone
*components* are "free" to import [S15].

**Gate 2 is tax.** Under the Baggage Rules 2026, in force since 2 February 2026, an Indian resident, an NRI
or an OCI cardholder flying in may bring ₹75,000 of goods duty-free. A foreign tourist may bring ₹25,000
[S1][S2]. Above that, duty is 35% of the excess. The 38.5% still quoted in many guides has been out of
date since 2 February 2025 [S6][S8].

The allowance only matters at Gate 2. No allowance, receipt or declaration makes a complete drone a legal
import [S3]. A drone must be declared at the Red Channel, where customs can detain it. Hiding one risks
confiscation and penalties for your friend, and such a drone may not be registrable or may lose its registration afterwards
(DGCA has begun cancelling such UINs) [S2][S3][S17].

Finally, "just buy it in the US" is no longer a safe assumption. Since 22 December 2025, new
foreign-made drones and drone components cannot get FCC approval [S22]. On 15 November 2026, DJI's US
store listed the Goggles N3 and both O4 air units as out of stock [S37]. Singapore, the UAE and the EU refund
sales tax to departing tourists; Great Britain does not [S44][S46][S47][S48].

### Open questions
1. Do customs officers ask passengers for WPC/ETA paperwork for RC transmitters, video transmitters or
   goggles? No published instruction was found. Community reports were not collected because the
   session's search budget was exhausted; `india-wireless-wpc` may resolve this.
2. When does a set of parts become a CKD drone? Is there any customs ruling, CESTAT order or revision order
   involving FPV parts in baggage? (Owner: `india-import-customs`.)
3. Would a camera-less toy quad bought abroad be classified as heading 9503 (toy) or 8806 (drone) at an
   Indian airport?
4. How is baggage valued when there is no invoice, and which exchange rate applies (CBIC-notified or
   another)? Not stated in the 2026 Rules, Regulations or master circular. The Customs Act's valuation
   section (s.14) was not opened.
5. What are the penalty amounts? The Regulations cite s.158(2)(ii), and the master circular mentions
   redemption fines and penalties, but amounts were not verified. Are there published outcomes for single
   hobby drones declared at the Red Channel (detention versus confiscation)?
6. Mains voltage and plug types for the UAE, Singapore, the UK, the EU, Thailand and the US could not be
   verified from an authoritative source this session (the IEC World Plugs site refused automated access).
   Teachers should verify them before publishing any country table, and meanwhile use the
   "check the INPUT label" rule.
7. Minimum spend and fees for UAE tourist VAT refunds; Thailand's tourist refund conditions; US sales tax
   treatment for foreign visitors. Not verified.
8. A systematic price comparison of the same FPV items across the UAE, Singapore, the UK or EU, Thailand
   and the US was not done. Only four list prices (RadioMaster's own store and DJI's US store) and one
   Indian price were captured.
9. Did the FCC adopt either import/marketing proposal (DA 26-742, DA 26-758) after the comment periods? No
   final decision was found up to the 29 Oct 2026 trade-press report. Re-check before publishing.
10. Which payment modes (card, UPI) are accepted for baggage duty at Indian airports? Not verified.


## charging-and-lipo-safety-india — Charging and living safely with LiPos in an Indian home

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 46 · Key facts: 30

### Beginner summary
An FPV battery is a small, very energetic fuel tank. Treated well, it is safe; damaged, overcharged or overheated, it can burst into a fierce fire with toxic smoke that cannot simply be switched off. Most e-bike battery fires happen during charging, and most LiPo fires could be stopped by someone present at the charger, so charging habits matter most.

What you must walk away knowing:

- **Buy a "smart" balance charger** and charge at **1C** (for a 1,500 mAh pack, 1.5 A), which takes about an hour. A charger's watts only set a ceiling on speed.
- **Always charge with the balance lead connected, on a hard non-flammable surface, in a fire-resistant container, while you are awake and in the room.** Never overnight or when you go out.
- **Store packs half-full (3.80–3.85 V per cell)** in the coolest dry spot at home. Indian summer heat plus a full pack is the worst combination.
- **A swollen, dented or crash-damaged pack is finished**, even if it still flies.
- **If a pack smokes or burns: get everyone out and call 112.** Do not stand there fighting it.
- **Never throw packs in household waste.** Indian law (Battery Waste Management Rules 2022) makes you hand them to a collection, refurbishment or recycling channel.
- **A BIS registration mark on an adapter, power bank or power supply is a useful sign, not a guarantee:** check its R-number in the BIS Care app.

### Open questions
1. **₹ prices** for smart chargers, PSUs, 1S chargers, LiPo bags, steel boxes, sand buckets and smoke alarms were not verified: Indian retailers returned bot challenges (HTTP 403) to automated access. Hand to india-prices-taxes-landed-cost.
2. **Which Indian cities' collection centres, drop points or municipal e-waste drives accept hobby LiPos, especially swollen ones,** is not documented. CPCB's "Registration Issued" list could not be opened, and no producer take-back page for FPV battery brands was checked.
3. **Are RC LiPo packs within IS 16046's "portable applications" CRS category, and are hobby balance chargers covered by any CRS category?** How is enforcement applied to them in practice?
4. **Charger behaviour after a mains interruption** (does it resume, restart or stay off?) and whether an unpowered charger drains a connected pack through the balance lead: not documented in the ISDT 608AC or ToolkitRC M7AC manuals.
5. **12 V accessory-socket ratings in common Indian cars** were not verified.
6. **Measured indoor temperatures of Indian flats** (top floors, April to June) are not quantified here; see flying-environment-india.
7. **Indian incident data** on lithium-battery fires in homes (e-bikes, power banks, hobby packs) was not gathered.
8. **India's fire number 101** was not re-verified this session; 112 (ERSS) was verified via the Ministry of Home Affairs.
9. **India's nominal 230 V** rests on one Tier B source (an Indian inverter maker) plus CEA's 50 Hz. The plug type letters commonly used for India (D and M) were not verified from a primary source, because the IEC World Plugs page refused automated access.
10. **Video and Indian-language resources** (e.g., Joshua Bardwell's LiPo videos, Hindi-language guides) were not assessed because the web-search budget was exhausted.
11. **ISDT 608AC AC input range** (110–220 V vs 100–240 V) should be confirmed from the power-supply label or ISDT.
12. **Later BWMR amendments** after 24 Feb 2025: none listed on the CPCB portal at access, but a gazette search was not possible this session.
13. **Refrigerator storage in Indian summers:** sometimes suggested by hobbyists; none of the sources opened addresses it for LiPos, and condensation on removal into humid air is a plausible risk. Needs a reliable source before teachers mention it.


## cinematic-shot-craft — Cinematic FPV shot craft: shots, smooth flying, scouting and one-take planning

- Status: in-review · Last verified: 2026-11-15 · Sources: 57 · Key facts: 30

### Beginner summary
Cinematic FPV is less about tricks than about **smoothness**: steady speed, small and gentle stick
movements, a camera angle that suits your speed, good light, and a planned line that shows something
worth seeing. The classic shots are the reveal, orbit, dive, ridge surf, chase, fly-through, top-down
and one-take tour. They are built from a few basic skills you can practise cheaply in a simulator.

Beginners can get real cinematic results from gentle shots: slow push-ins, rising reveals, wide orbits
of a tree or rock, and top-downs over empty ground. Fly them on a GPS "goggle drone" in its
stabilised Normal mode, or on a small whoop or cinewhoop. Dives, ridge surfing, fast chases and close
fly-throughs need **Acro** (manual) flying and many hours of practice.

Smooth footage comes from settings and habits:

- **Settings:** a softer stick centre (lower centre sensitivity and more expo), a throttle curve
  flattened around hover, and the same rates every time you fly.
- **Habits:** coordinated roll-and-yaw turns, and never stopping abruptly.

Camera tilt must match speed: about 10–20° for slow cinewhoop work, more when faster.

In India, the warm low-sun light lasts only about half an hour after sunrise and before sunset.
Northern winters bring fog and smog. Scenic spots are crowded and often legally restricted:
monuments, temples, parks, city-wide police bans. Plan like a professional: check the law and the
DigitalSky map, scout on maps and on foot, rehearse in a simulator, then fly the line slowly once
before the real take.

### Open questions
1. **Search was unavailable.** The session's web-search budget was exhausted, so discovery was
   limited to links from opened pages and URLs found by other researchers. Not verified as a result:
   cinematic tutorials by Joshua Bardwell and other established creators; paid cinematic FPV courses;
   Indian cinematic FPV creators and communities. A follow-up search is recommended before teachers
   decide link versus build for "video tutorials".
2. **No documented professional one-take case study** was opened (for example, a widely publicised
   2021 one-take inside a bowling alley is known but unverified here). Its planning details (takes,
   rehearsal time, crew) remain unsourced.
3. **Golden-hour durations** (Table 4.7) are derived and need cross-checking against a published sun
   table or app, including the effect of terrain.
4. **Drag area (Cd·A) of real FPV quads** is unsourced; Table 4.6 is illustrative only. A calibration
   experiment (constant GPS speed, logged pitch angle) could produce real values.
5. **Easy ACRO and recording:** can Easy ACRO manoeuvres be recorded if the mode is enabled first?
6. **Current Betaflight cinematic guidance** on feedforward and RC smoothing for 2025.12/2026.6 was
   not found; only the 4.2-era guide.
7. **Indian law on indoor one-takes** (VLOS indoors, private property) and on event permissions
   across districts. Owned by the Part B dossiers; not settled here.
8. **Simulator maps of Indian locations:** none found. Do any community Workshop maps exist?
9. **Satellite or 3D mapping tools** for line planning (and any India-specific limits on them) were
   not opened this session.


## crashes-maintenance-repair — Crashes, maintenance and repairs: keeping a quad flying

- Status: in-review · Last verified: 2026-11-15 · Sources: 73 · Key facts: 30

### Beginner summary
FPV quads crash often, and most crashes are cheap if you are prepared. Propellers break most, then motors, frame arms, antennas, and the wires and connectors that take the impact; electronics fail less often but cost far more. A small field kit (spare props, screws, hex drivers, a prop tool, zip ties, tape, a multimeter, a portable soldering iron) and a home spares kit (motors, arms or a frame, antennas, a receiver, battery connectors) turn most crashes into ten-minute fixes.

Three beginner mistakes do instant or dangerous damage: powering an analog video transmitter without its antenna, wiring a battery lead the wrong way round, and flying on with a dented or puffed LiPo. Turtle mode can flip an upside-down quad, but forcing stuck motors burns them out. Water damage is survivable only if you unplug the battery at once, wash off minerals or salt and dry thoroughly; salt corrodes fast. Soldering becomes unavoidable once a battery lead, motor wire or receiver needs replacing on anything bigger than a plug-in whoop. DJI goggle drones go back to DJI (or are replaced under Care Refresh); you do not open them.

Most important: no drone is worth your life. Never touch or poke at power lines, transformers or railway wires; call the electricity company or railway staff. Never climb or wade to reach a quad, and ask before entering private land. Under India's Drone Rules, a wrecked or unrecoverable drone can be a reportable accident (48 hours).

### Open questions
1. **Accident reporting today.** Have Rules 3(1)(b) or 30 been amended (2022 and 2023 amendments, Accident Rules 2025, Bharatiya Vayuyan Niyam 2026)? Through which platform (DigitalSky or eGCA) does a hobby pilot report today? Is the duty enforced for nano and micro hobby drones? (Owner: india-drone-law-in-force.)
2. **Missing Indian prices.** Indian retail ₹ prices for whoop frames and canopies, whoop AIOs, analog FPV cameras, 5-inch arms, 6S packs and soldering tools. Robu, Quadkart and Zbotic blocked automated access; several Shopify stores (RC Mumbai, Robocraze, BetaFPV) rate-limited it; Flyrobo uses a JavaScript bot check. (Owner of the price basket: india-prices-taxes-landed-cost.)
3. **DJI in India.** DJI out-of-warranty repair prices for Avata 2 and Neo 2 in India, and whether Care Refresh is sold and honoured in India. (Owner: goggle-drones-and-dji-route.)
4. **Indian repair shops.** Is there an Indian independent FPV repair shop with published prices or common-fault data that could serve as Indian repair-shop evidence?
5. **Helplines.** Official confirmation of the 1912 electricity helpline (the Ministry of Power page returned 404 on 15 Nov 2026), of whether 182 (RPF) still runs separately from 139, and of India's single emergency number. None was confirmed from a primary source this session.
6. **Drowning data.** India-specific drowning figures (NCRB ADSI 2024 files did not load).
7. **Drone-specific cases.** Any Indian report of a person hurt while retrieving a drone (kite cases were used as the analogue).
8. **Consumption data.** Empirical prop, motor and arm consumption per session for beginners by class; the budget in §8 is assumption-based.
9. **Search budget.** The shared web-search budget for this run was exhausted mid-session. Further searching (Joshua Bardwell videos on tree and water recovery, Indian community threads, NCRB, PIB helpline notices) could strengthen §3.5, §3.11 and §5; a follow-up run can continue.


## drone-sectors-and-india-ecosystem — Who flies drones and why: sectors worldwide and India's drone ecosystem in 2026

- Status: in-review · Last verified: 2026-11-15 · Sources: 58 · Key facts: 29

### Beginner summary
"Drones" are not one hobby. They are a dozen industries built on the same basic machine: a battery, motors, a
flight controller and a radio link. The job decides everything else: size (from a 20 g "whoop" to a 175 kg crop
sprayer), flight time (5 to 60 minutes), price, who flies it and which rules apply. Most professional drones are
flown by software. Crop sprayers, survey and delivery drones, and light-show swarms follow planned routes while a
certified operator supervises. Camera drones hold their position by GPS while you frame the shot. Hobby FPV sits in
the opposite corner: small, cheap, repairable aircraft flown entirely by hand through goggles. Its closest
neighbours are drone racing and FPV filmmaking.

In India the visible drone story is agriculture, village mapping, light shows, early delivery services and
defence. On 17 October 2026 the government counted 44,577 registered drones, 54,156 certified remote pilots,
294 approved drone schools and 178 type-certified models. Hobby flying barely features officially.

One change affects you directly. In May 2025, the government says, drones and missiles were aimed at military
targets across northern and western India, and the debris included "quadcopters and commercial drones". In 2025 the
Army trained about 50,000 personnel to fly drones, and it is now buying FPV drones. Police and the public now tend
to see a small quadcopter, and a person in goggles, as a possible security issue first and a hobby second. This map
shows your corner, and why you will be noticed.

### Open questions
1. **SVAMITVA after December 2025.** No 2026 update was found; the official dashboard needs JavaScript and could
   not be read.
2. **Namo Drone Didi deliveries beyond 1,094**, including the 14,500 drones allocated to states in 2025, are not
   verified [S5].
3. **Aerodrone Robotics order.** Contract value, delivery schedule and Indian content are unknown; only one Tier B
   report was found [S21]. Reports of Army "drone platoons" (October 2025) were not verified.
4. **Delivery authorisations.** Under what specific authorisation does each Indian delivery operator, including
   Skye Air, fly, given DGCA's notice of 4 July 2026? [S15][S23]
5. **Indian drone racing (2025–2026)**: leagues, events and the size of the community were not verified.
6. **Indian makers of ready-to-fly hobby FPV quads** beyond Botlab's components were not found.
7. **Light-show drones.** Weight and endurance per drone are not verified from a maker's spec sheet.
8. **Rumour-driven bans in Uttar Pradesh (August 2025).** Guardian notes mention FIRs and arrests linked to drone
   rumours; this was not verified in this session.
9. **Community experience of goggles and police.** Not gathered: the shared WebSearch budget ran out early in this
   session, and Reddit and the Indian forums were not searched.
10. **Status of May 2025 bans** (e.g., Leh "until further notice") in November 2026. Owner:
    *india-police-orders-and-security-areas*.
11. **Garuda Aerospace's listing** after SEBI's observations (Aug 2026), and any successor to the ₹120 crore drone
    PLI, were not verified.
12. **Enterprise and agricultural prices** are single-dealer listings. Refurbished DJI Agras prices could not be
    matched to individual models with certainty.


## drone-taxonomy — The drone map: definitions, classification axes and where FPV sits

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 17 · Key facts: 23

### Beginner summary
"How many types of drones are there?" has no single honest number: it depends on which question you ask about the drone. Ask "what shape is it?" and you get about four or five airframe families (multirotor, helicopter-style, fixed-wing, VTOL hybrid, plus exotics). Ask "how heavy is it?" and India's Drone Rules 2021 give exactly five weight classes: nano, micro, small, medium, large [S1]. Ask "how does the pilot see?" or "who is flying?" and you get different, smaller sets of answers. The classes on each axis are independent, so one drone has one answer per axis.

The word "drone" is an everyday word. India's Drone Rules 2021 define it simply as an "unmanned aircraft system" [S1]. ICAO, the international aviation body, prefers "unmanned aircraft" and, for a piloted-from-the-ground aircraft, "remotely piloted aircraft system" (RPAS) [S5].

FPV (first-person view) is not an airframe. It is mostly a way of seeing (live video to goggles) combined with a way of controlling (manual "acro" flying, no computer holding the drone level). In practice the FPV hobby is also a culture of building and tuning your own quadcopters. Most FPV drones are multirotors, and that is why this site's main map is the multirotor one [S8][S9]. Since 2025 there are also hybrid products: camera drones you can fly through goggles [S11][S13]. This dossier gives the vocabulary, the axes, the airframe families, a "you are here" map, and a dated timeline so the learner can tell when a piece of advice was written.

### Open questions
- Exact ICAO Circular 328 and Annex 2 text: ICAO's site returned 403; wording is via SKYbrary.
- "MTOW", "MTOM", "RTF" definitions were not found in an opened source.
- Launch dates of DJI FPV (2021), Avata (2022), Avata 2 (2024), Neo 2 (2025) and Avata 360 (2026): search snippets only; not opened, so not cited. The DJI spec pages I opened give specs but not launch dates [S11][S12].
- Whether Avata 360 and Neo 2 have a true manual mode: not verified here (see goggle-drones-and-dji-route).
- Whether ideaForge SWITCH is VTOL (search snippet said so; the page I opened only said "fixed wing" and "2 hour endurance") and its weight and range [S14].
- eGCA cut-over date and the "non-TC registration suspended" notice: seen only in search snippets.
- Single-rotor (helicopter) hobby and commercial Indian examples were not researched in this fast-track.
- Whether the Rule 5 weight bands were changed by the 2022 amendment: I found no sign of it, but I could only read the 2023 amendment and the 2022 PDF did not render.
- Indian multirotor commercial example (company/product name) not verified in this pass.


## editing-colour-music — From footage to film in India: editing tools, grading, music licensing and time

- Status: in-review · Last verified: 2026-11-15 · Sources: 83 · Key facts: 30

### Beginner summary
Flying gives you raw clips; editing turns them into a film people want to watch. The pipeline is
the same on a phone or a laptop: copy every memory card twice, stabilise the shaky clips, cut them
to music, make the colours look natural, then export for YouTube or Instagram.

CapCut, the app many tutorials assume, is not available in India: on 15 November 2026 it was missing
from India's Google Play store and App Store [S4][S5]. Good legal alternatives exist. On a computer,
DaVinci Resolve is free, and its paid Studio version costs ₹24,900–₹25,980 [S19][S24]. On a phone,
YouTube Create, Instagram's Edits and Adobe Premiere are free and export 4K [S10][S11][S12].

"Flat" footage such as DJI's D-Log M looks grey until you correct it and apply the camera maker's
free conversion file (a LUT, "look-up table"). Then copy the same grade to every clip [S28][S47].

Music is the easy trap. On YouTube, a film song in your video usually triggers an automatic "claim"
that sends the advertising money to the song's owner, and a Short of 1–3 minutes with any claim is
blocked [S63][S67]. Formal takedowns ("strikes") can end a channel [S65]. Safe sources are YouTube's
free Audio Library, Instagram's in-app library on a personal account, and paid libraries from ₹1,499
a year [S66][S74][S78].

At first, expect several hours of editing per finished minute (our estimate), and budget for two
portable SSDs at about ₹14,000–₹27,000 per terabyte (November 2026) [S55].

### Open questions
1. **What blocked CapCut in India, and when?** It is not on the PIB lists of 29 Jun, 2 Sep or 24 Nov
   2020 [S1][S2][S3]. Possible routes are a Section 69A order that was never published as a PIB list,
   or a withdrawal by ByteDance. WebSearch was exhausted for this session, so news coverage, Lok
   Sabha and Rajya Sabha answers, and any unpublished 2020 lists were not checked.
2. **Legal position of users who side-load blocked apps or use VPNs** — not researched. We advise
   against both on security grounds alone.
3. **Does free Resolve 21.2 play O4 Pro 10-bit D-Log M H.265?** Separate answers are needed for
   Windows and for Apple-silicon Macs, and only a hands-on test will settle it.
4. **What "Encoding … ≥ 4K is only supported with DaVinci Resolve Studio" means** — UHD or only DCI 4K
   and above [S25].
5. **Official Windows minimum requirements for Resolve 21** — not found on Blackmagic's public pages;
   the support forum blocks scripts.
6. **GST treatment of Blackmagic India's ₹25,980**, and whether its reduced prices are temporary
   [S24].
7. **Instagram's current maximum Reel length and upload-quality settings** for ordinary posts. The help
   centre needs JavaScript, so only the ads specification was verified [S75].
8. **Whether Instagram's licensed library in India includes Indian film songs for creator and business
   accounts**, and whether Edits offers licensed songs. Not verified.
9. **Artlist's price in India** — its site blocked automated access.
10. **A real benchmark for hobby FPV editing time** (hours per finished minute). None found; a survey of
    Indian FPV community members would settle it.
11. **Whether the November 2026 SSD and laptop prices are a temporary spike** — re-sample several
    retailers (Croma, Reliance Digital, Amazon.in) before teaching.
12. **Which Ookla India figure set is which** (the page shows two) [S59].
13. **Availability of DJI LightCut in India**, and DJI Mimo on Android — not checked.
14. **The confidentiality rule for Section 69A blocking orders** (IT Blocking Rules, 2009) — MeitY's
    site could not be rendered, so the rule was not cited.


## electricity-essentials — Electricity for FPV pilots: voltage, current, power, energy and sag

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 21 · Key facts: 26

### Beginner summary
An FPV drone is a battery, a few electronic boards and four motors joined by wires. Five ideas explain almost everything the pilot sees.

1. **Voltage (volts, V)** is the electrical "push". A LiPo cell is 3.7 V nominal and 4.2 V full; the **S** number counts cells in series, so a 6S pack is 22.2 V nominal and 25.2 V full [S1].
2. **Current (amps, A)** is the flow. The motors, not the battery, decide how much flows: more throttle, more amps.
3. **Power (watts, W) = volts x amps.** Power is what makes thrust. The same power needs fewer amps on a higher-voltage pack: 1000 W is about 60 A on 4S but under 40 A on 6S [S17].
4. **Resistance (ohms) wastes power as heat.** Every battery, wire, solder joint and connector has some. The voltage lost is V = I x R and the heat is P = I^2 x R. That is why thin wires and small plugs get hot, and why a battery's voltage dips when you punch the throttle: **voltage sag** [S1][S12].
5. **A short circuit is a path with almost no resistance**, so the current is huge. Carbon fibre conducts, exposed pads touch the frame, and a reversed plug can kill an ESC. Two cheap habits prevent most damage: a **continuity check** with a multimeter before the first power-up [S3] and a **smoke stopper** (or a commercial equivalent) on the first connection [S4][S19].

Land by about 3.5 V per cell under load (roughly 10% charge left), and remember that sag makes the on-screen number look lower than the resting voltage [S2].

### Open questions
1. Measured hover and full-throttle current for a typical 5-inch 6S freestyle build and for 1S/2S whoops from an authoritative bench source.
2. A manufacturer datasheet for genuine XT30 (rating) and BT2.0/A30; I only found XT60 from Amass [S5].
3. Authoritative statement of carbon fibre electrical conductivity for builders (Tier A/B).
4. Typical pack internal resistance by size and age from an opened, credible source.
5. Per-device current and voltage limits for HD VTXs and cameras (for the rail table).
6. Whether the PhET Ohm's law page is worth linking (could not read it).


## first-build-skills-tools-and-time — Your first build: soldering, tools, wiring, first power-up and how long it takes

- Status: in-review · Last verified: 2026-11-15 · Sources: 67 · Key facts: 30

### Beginner summary
Building an FPV drone is mostly careful assembly plus one craft skill: soldering. You need a temperature-controlled iron (not the plain ₹90–430 irons sold for household repairs), leaded rosin-core solder, flux, a multimeter and a "smoke stopper" that cuts the power if you have made a short circuit. A sensible starter toolkit cost about ₹5,900–9,700 in India in November 2026.

An expert assembles a plug-together micro drone in about half an hour. For a first 5-inch drone, a UK shop says two to three hours if you can already solder; Oscar Liang warns it "may take hours, or even days". Plan 6–15 hours at the bench over 2–5 sessions, after 2–3 practice sessions.

The first power-up is a fixed ritual: inspect the joints, check for shorts with the multimeter, remove the propellers, and connect the first battery through a smoke stopper. Most first-build failures are the same few mistakes: weak battery-pad joints, swapped receiver wires, motors or propellers turning the wrong way, a video transmitter powered without its antenna, and motor screws that are too long.

In India the calendar matters more than the workbench. Parts in stock at Indian shops arrive in 1–7 days; imports take one to seven weeks plus customs paperwork, and batteries must be bought locally. A first build takes about 2–4 weeks if everything is in stock in India and 2–11 weeks with imports, and a part replaced from abroad can add up to two months.

### Open questions
1. **Search limits.** The session's shared web-search budget ran out at the first query. All pages were reached by direct navigation (site maps, catalogue pages and links from opened pages), so some good resources may have been missed. Reddit was not used: its archive search tool would have counted as a workaround of the search limit.
2. **Indian retailers not assessed.** Robu.in and Zbotic returned bot-verification pages and were not assessed; no attempt was made to bypass them. Amazon.in and Flipkart were not checked. Their tool prices and stock are unknown.
3. **Measured first-build and learning times.** No systematic data were found on first-build hours or on how long a beginner needs to learn to solder. A small learner survey or log would let us replace the planning estimates in §3.1 and the practice plan in §3.3.
4. **63/37 solder in India.** No 63/37 listing was found at the shops checked, and the TBS solder's alloy was not checked.
5. **Cheap Indian flux pastes.** Whether the low-cost "soldering paste" products (e.g., ₹19–40) are acid-free electronics fluxes was not verified.
6. **USB-C PD chargers and bench supplies** in India were not priced.
7. **Indian customs holds.** Typical hold durations for FPV parts and the frequency of KYC requests were not quantified. No Indian community evidence was gathered.
8. **Soldering practice boards** were not found at the Indian shops checked.
9. **Electronic smoke stoppers.** No independent lab test of trip speed was found.
10. **The 4.5 V receiver pad.** Whether it is powered from USB on common FCs (so a receiver can be bound without a battery) was not verified across boards.


## first-day-setup — Day one: from box to first hover

- Status: in-review · Last verified: 2026-11-15 · Sources: 67 · Key facts: 30

### Beginner summary
Day one is not really about flying. It is about proving, on the bench, that drone, radio and goggles
agree with each other, and that the drone shuts down safely when something goes wrong. Four facts
matter most:

1. **Both ends of each link must speak the same version.** ExpressLRS 4 radios cannot talk to
   ExpressLRS 3 receivers, and many whoops sold in late 2026 still ship with ExpressLRS 3 and Betaflight
   4.5. Indian shop listings may not say which version is inside, so check on day one.
2. **"Update everything to the latest" is the classic day-one mistake.** Betaflight's manual says to
   inspect a ready-made drone before flashing it, and one popular whoop's maker says not to flash
   standard Betaflight at all. Back up first; update only what makes the two ends match.
3. **Propellers come off for every bench test**: motor tests, failsafe tests and firmware work.
4. **Failsafe is trustworthy only once you have watched it work** with the props off.

Every checklist starts with "check that you have a device that works". Betaflight needs a computer
with a suitable browser or an Android phone (an iPhone alone is not enough); the DJI route needs a
phone running DJI Fly and internet. Each path also applies India's legal radio settings from the
india-wireless-wpc dossier. Make the first hover short, low and self-levelling while watching the
drone directly, then repeat it in goggles, seated, with a spotter beside you.

### Open questions
1. **India's legal radio values** (ELRS domain and maximum power; VTX channels and power; DJI region
   mode in India) are pending the india-wireless-wpc dossier. Step R is written to consume its table.
2. **Lowest firmware the Betaflight App 2026.6 connects to.** One Tier B source says 4.3 [S41]; the
   official page states this only for App 2025.12.1 [S4]. Not verified from a Betaflight document.
3. **ELRS version on new radios sold in India.** RadioMaster states it only for the GX10 (3.6.3) [S63],
   not for the Pocket. Indian listings do not state versions [S67]. Per-unit checking remains necessary.
4. **Whether official Betaflight 2026.6 targets now support the Air65 II's substitute IMUs.** The
   changelog adds drivers [S1]; BetaFPV still says do not flash [S59].
5. **Stability of ELRS 4 on SPI whoops (ELRSV4 builds) for beginners.** Little field evidence was found.
6. **What non-Betaflight RTF kits (e.g., Aquila20) do on signal loss.** Not stated in the manual [S60].
7. **Whether the Failsafe tab is still hidden without Expert Mode in App 2026.6.** Reported for 2025.12
   only [S42].
8. **Arming-beep codes on 2025.12 and 2026.6** are derived from source code [S8][S9]. A bench
   confirmation on real hardware would be ideal.
9. **Community view on LOS versus straight-into-goggles.** Not sampled. This session's shared WebSearch
   budget was exhausted early. Sources were found through the publishers' own sitemaps, links inside
   opened pages and URLs listed in neighbouring dossiers, and every cited page was opened directly.
10. **DJI activation from India** (DJI account region, app availability, service region) is owned by
    goggle-drones-and-dji-route. Not tested here.


## flight-controllers-and-firmware — Flight controllers, firmware, update tools and the devices you need (as of Nov 2026)

- Status: in-review · Last verified: 2026-11-15 · Sources: 84 · Key facts: 30

### Beginner summary
The flight controller (FC) is the small circuit board that keeps an FPV drone stable. It carries a processor, a gyro that senses rotation, and solder pads called UARTs where the radio receiver, the video system and a GPS connect. Almost every ready-made FPV quad runs **Betaflight** firmware. INAV is for GPS-navigation fans and fixed wings, ArduPilot is an autopilot for experts, and DJI's own drones run closed DJI software.

A drone actually carries several firmwares that must agree: Betaflight on the FC, ESC firmware (Bluejay or AM32), ExpressLRS in the receiver and in the radio, EdgeTX on the radio, and the video system's own firmware. On 15 November 2026 the current versions were Betaflight 2026.6.2, ExpressLRS 4.1.0, EdgeTX 2.12.5, AM32 2.21 and Bluejay 0.21.0.

Betaflight changed a lot in 2025–2026. Version numbers became dates (4.5 was followed by 2025.12, then 2026.6), the setup program became a web app at app.betaflight.com, and the blackbox log viewer moved inside it. Many tutorials are now wrong in their details.

The beginner rule: do not update a quad that flies well. When you must update, save a backup first, read the release notes, use a data-capable USB cable and Chrome or Edge, and update matching parts together. A personal Windows or Mac laptop can do every job. An Android phone can now do most Betaflight jobs. An iPhone can only make small changes in the field.

### Open questions
1. Is the Betaflight Android app published on Google Play? A Play pipeline exists [S2], but we only confirmed the APK on downloads.betaflight.com [S5].
2. Does Betaflight's web app flash (DFU) successfully in Chrome on ChromeOS, and in Chrome for Android 148+ without the native app? Not documented; untested by us.
3. Which current boards ship with the IIM-42652 gyro? We found no list.
4. HDZero has published no VTX-to-goggle firmware compatibility table, and its official download page (Goggle 2 Rev 20250715) lags the open-source releases (v9.6.0-rc1). We could not establish which build HDZero recommends in November 2026.
5. Can EdgeTX's SD-card method or Walksnail's card method be done from a phone with a card reader? Plausible, but not documented by either project.
6. Exact scope of the "ExpressLRS Configurator" feature in the SpeedyBee Android app (build files, or flash too?) [S54].
7. Indian retailers rarely state firmware versions; we sampled only a few listings, so we could not quantify how old typical shop stock is.
8. The shared web-search budget ran out during this session. Discovery relied on official sites, GitHub, linked pages and archives. Some video material (e.g. Joshua Bardwell's 2026.6 walkthroughs beyond R19) was not evaluated.


## flight-modes-across-ecosystems — Flight modes across Betaflight, INAV, ArduPilot, DJI and other makers

- Status: in-review · Last verified: 2026-11-15 · Sources: 69 · Key facts: 30

### Beginner summary
"Mode" is a slippery word in drones. It can mean your **stick mode** (which stick controls height), a **flight mode** (how much the drone's computer helps you), DJI's **N/S/C/M letters** (bundles of speed and safety settings), or Betaflight's **Modes tab** (a page of radio switches, most of which are not flight modes at all). Keep them apart.

Every flight mode from every maker fits on one ladder. To place a mode, ask: *what does the drone do when I let go of the sticks?* At the top, it flies itself: missions, follow-me, return home. Next is **position hold**: it brakes and stays over one spot, using satellites (GPS) or a downward-looking camera (optical flow). Then **altitude hold**: it keeps its height but drifts with the wind. Then **self-levelling (Angle)**: it levels itself but keeps sliding; height is yours. At the bottom is **Acro** (also called Rate or Manual): it keeps whatever tilt you left it at, and you fly every moment.

DJI, Antigravity and HoverAir drones live in the top half. FPV freestyle quads live at the bottom: Betaflight starts in Acro unless you switch Angle on. Of DJI's current goggle drones, only the Avata 2 and Neo 2, flown with DJI's FPV Remote Controller 3, have a true Manual mode. The Avata 360 and Antigravity A1 have none. Beginner kits use the same ladder under other names: BetaFPV's N/S/M, and EMAX's three levels. Remember: **Angle mode does not hold position.**

### Open questions
1. **Avata 2 Manual mode with the FPV Remote Controller 2.** Does Manual mode work with the FPV Remote Controller 2 (via Goggles 2 or Integra) after firmware V01.00.0300? DJI's manual names only the FPV Remote Controller 3 [S21][S22]. Not verified.
2. **Antigravity A1 firmware and the new controller.** What are the A1's firmware version numbers, and does the October 2026 stick controller enable any non-self-levelling mode? Antigravity's page is silent on both [S40].
3. **EMAX firmware.** Which Betaflight version and switch layout do the Tinyhawk 3 Plus and Tinyhawk Lite / Lite Adventure ship with? Not published [S53].
4. **GEPRC TinyGO firmware.** Do late-2026 TinyGO units still ship with the June 2023 Betaflight 4.4.0 configuration [S55]?
5. **HoverAir details.** Firmware versions, which of the 21 named modes each model supports, and whether a return-to-home exists. Not established; the comparison page uses icons [S42].
6. **Neo 2 Manual-mode firmware.** Which version actually introduced Manual mode, V01.00.0300 or V01.00.0400? DJI's own documents disagree [S28][S29].
7. **Aquila20 N-mode sensors.** Does N mode use a barometer, LiDAR, optical flow, or all three [S50][S52]?
8. **Availability in India.** Indian availability of the HoverAir, the Tello and the Antigravity stick controller was not checked. FPV-kit availability is left to *beginner-products-2026*.
9. **Tello status.** Whether the Ryze Tello is still sold was not checked; its manual dates from 2018 [S46].
10. **Search budget.** The session's web-search budget was exhausted before research began. Sources were found by following links from official sites and from URLs already cited in sibling dossiers. A fresh search could add more recent explainers, especially **video** (for example Joshua Bardwell's) and any GetFPV Learn article; none was evaluated here.


## flight-safety-checklists — Flight safety: pre- and post-flight checks, bench safety and Indian field hazards

- Status: in-review · Last verified: 2026-11-15 · Sources: 61 · Key facts: 30

### Beginner summary
Most FPV injuries and lost quads have dull causes: a quad armed on the workbench with its propellers on, or a skipped two-minute check in the field. Spinning props behave like blades, and stiff carbon-fibre props cut deepest. The first rule is therefore simple: take the props off whenever you work on the bench, and never hold an armed quad. Before every flight, check the props, screws, battery, radio and failsafe, and make sure your goggles are recording. Then check the place: weather, people, power lines, birds and, in India, kite strings, monkeys and dogs. After every flight, check the motors and the battery for heat, damage and voltage.

India adds hazards that Western guides rarely mention. Black kites in cities dive at people who come near their nests. Kite festivals in January–February and on 15 August fill the sky with almost invisible synthetic string (*manja*). Forest-fire season runs from about November to June nationally; Uttarakhand formally treats 15 February to 15 June as fire season. Heat waves peak in May, and winter air in several regions, the north above all, often reaches "Poor" to "Severe".

Your own body is part of the system. Do not fly in the midday sun on heat-wave days, or when the Indian AQI is above 300. Carry water, a small first-aid kit and a way to smother a burning battery. Remember that **112** is India's single emergency number.

### Open questions
1. **Research method limit.** WebSearch was unavailable this session (the shared search budget was exhausted). Sources were found by browsing official sites, their sitemaps and internal links, references in Wikipedia articles (used only to find sources, never cited) and URLs already cited in project dossiers. A follow-up search pass should look for:
   - 2025–2026 news of drone-caused grass or forest fires in India;
   - Indian community videos and reports of black kites or other raptors attacking FPV quads;
   - monkey or dog incidents involving drones;
   - IMD's experimental heat-index product;
   - NCRB ADSI 2024 lightning deaths;
   - 2027 festival dates.
2. **Black-kite breeding months (Delhi).** The primary papers (Kumar et al. 2014, *Bird Study*; Desai & Malhotra 1979, *Ibis*) were blocked by publisher bot checks. An encyclopedia summary suggests laying mainly in January–February with young fledging before the monsoon; this is unverified, so it is marked UNCERTAIN.
3. **Clinical data on drone propeller injuries** (case series, emergency-department databases, any Indian data) were not retrieved.
4. **Frequency of raptor attacks on hobby drones in India:** no data found.
5. **No verified case of a drone or LiPo starting a vegetation fire** in India was found; the risk rests on mechanism [S21][S56].
6. **IMD heat index:** whether IMD publishes an operational or experimental heat index, and its bands, could not be verified (its heat-wave guidance page returned server errors and the bulletin page needs a login).
7. **Lightning deaths:** a newer national figure (NCRB ADSI 2022–2024) was not retrieved, because the report page loads by script.
8. **Rock bees (*Apis dorsata*)** on cliffs and monuments are a plausible hazard if disturbed by a drone; no documented incident was verified.
9. **Exact 2027 dates** of Makar Sankranti and Basant Panchami were not verified (the DoPT holiday list could not be reached).
10. **Legal status of synthetic or "Chinese" manja** (national and state bans) was not verified this session; the police-orders dossier records a 2025 Chennai order banning drones and manja together.
11. **NCDC's 2024 "Guidelines on Emergency Cooling for Severe Heat Related Illnesses"** are listed on the NPCCHH page [S28] but were not opened; cooling advice here rests on the 2026 public advisory.
12. **Prices** of a basic buzzer and of small ABC extinguishers in India were not verified.
13. **108/102 ambulance numbers** vary by state; NDMA cites them, but state coverage was not checked.


## flying-abroad-rules — Flying FPV abroad: the UK, EU, US and destinations popular with Indian travellers

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 22 · Key facts: 21

### Beginner summary
Your Indian rules do not travel with you. Every country regulates drones on its own terms, and almost none recognise an Indian registration or Indian training. Treat "can I fly there?" as a separate question for every trip, and answer it before you pack the drone.

The big Western jurisdictions are workable for a visitor with a small quad, but not casual. The UK has required a free Flyer ID for any drone of 100 g or more since 1 January 2026, and it does not accept overseas qualifications [S1][S5]. The EU requires a non-EU visitor to register with the first EU country they fly in and to complete the EU training, because no mutual recognition exists [S10]. The US asks recreational flyers to pass the free TRUST test and to fly with Remote ID (or inside a recognised FRIA site), and international flyers have "extra steps" [S11][S12].

Goggle flying is the catch everywhere. UK and US rules both say that when you fly through goggles, a spotter must stand beside you [S3][S11]. Poland gave FPV pilots a temporary exemption from this, but its stated end date (12 October 2026) has passed and I could not confirm a renewal [S6].

For popular Asian destinations the picture is stricter. Bhutan is effectively closed to tourists [S18]. The UAE's new platform is for residents only [S16]. Nepal, Sri Lanka and the Maldives need advance permits [S17][S19][S20]. Japan lets visitors register but has a radio-certification trap for 5.8 GHz video [S21][S22]. Default plan: leave the drone at home unless you have done the paperwork, weeks ahead.

### Open questions
- Was Poland's FPV observer exemption renewed after 12 October 2026? (ULC/BIP decision text not opened.)
- What are the FAA's steps for international recreational visitors? (Detail page not reachable.)
- UK: does the CAA state visitor rules explicitly, and what is the Operator ID position for a sub-250 g camera quad?
- Thailand current CAAT/NBTC requirements (TAT page blocked by bot check).
- Maldives: MCAA registration and resort-permission requirements (not opened).
- Nepal: sub-250 g permit position (sources conflict).
- Japan: MIC's wording on the 90-day exemption and 5.8 GHz.
- Insurance requirements per country; radio rules for FPV video in countries other than Japan.
- Not researched in this fast track: Singapore, Indonesia, Vietnam, Turkey, Switzerland, Canada.


## flying-among-people-india — Spotters, crowds, culture and police: flying among people in India

- Status: in-review · Last verified: 2026-11-15 · Sources: 56 · Key facts: 30

### Beginner summary
With FPV goggles on, you see only what the drone's camera sees. You cannot see the sky behind the
drone, the child walking towards you or the policeman crossing the field. That is why the EU, the UK
and the US all require a second person, an observer or "spotter", standing beside an FPV pilot and
watching the drone with their own eyes. India's Drone Rules never mention a spotter, but India's
drone certification scheme defines the role, and a spotter is the safe default for every flight.

In India the spotter has a second job: people. Since 2025 a drone can draw suspicion as well as a
crowd. In Uttar Pradesh, false rumours that thieves used drones to scout homes led to mob attacks on
strangers, at least two lynchings, arrests for night flying and police registers of drone owners. At
Puri, Tirumala and Kedarnath, temple and police staff treat a drone overhead as a breach of both
security and sanctity; they intercept, seize and file cases. Helicopter shuttles and paragliders share
the scenic valleys you want to fly.

The habits that keep you safe are simple. Make sure your drone may legally fly at all. Ask before you
fly. Fly in daylight, away from homes, roads, temples, funerals, festivals and soldiers. Give way to
every helicopter and paraglider. When anyone in uniform, or any crowd, approaches: land first, then
talk, show your papers and your footage, and stop if asked.

### Open questions
1. **Experienced Indian pilots' norms (preferred source, not collected).** How Indian FPV pilots handle
   crowds, police, villagers and homestay hosts in practice. Reddit and Team-BHP blocked automated
   reading and web search was exhausted; a follow-up round should gather labelled first-hand accounts.
2. **Bir-Billing.** Is there any written or customary drone rule at the Billing launch and Bir landing
   fields (from the paragliding association, operators or Kangra district), and when do gliders fly?
3. **Army convoys.** No official Indian advisory on filming army convoys or troop movements was located.
4. **Puri 2023.** Beyond the June 2023 Rath Yatra advisory, was there a specific dated drone incident at
   Puri in 2023? None was found.
5. **UP in late 2026.** Are the 2023 state drone SOP (inform police before public use) and the district
   permission orders still enforced?
6. **Translations.** Native-speaker review of the Hindi, Tamil and Marathi scripts; which further
   languages (Kannada, Malayalam, Bengali, Odia, Ladakhi) the site should add.
7. **Indian police guidance.** Does any Indian police force have written guidance for officers meeting
   hobby drone pilots, like the FAA card?
8. **Other places of worship.** Drone or filming rules at major mosques, gurdwaras and churches were not
   researched.
9. **Other helicopter routes.** Vaishno Devi, Yamunotri and Gangotri shuttle procedures were not
   researched.
10. **Scope of the Kedarnath ban.** Does the April 2026 ban on "YouTubers and bloggers" cover every
    hobbyist? Only one report was found [S35].
11. **Legal effect of a spotter for micro drones** remains unsettled (owned by
    `india-fpv-goggles-vlos-legality`).


## flying-environment-india — How Indian conditions change your drone: altitude, heat, cold, wind, monsoon, dust and salt

- Status: in-review · Last verified: 2026-11-15 · Sources: 69 · Key facts: 30

### Beginner summary
A drone stays up by throwing air downwards. Thinner air (high up, or hot) gives each turn of the propeller less push, so the motors must spin faster and draw more power. At Ladakh-type heights (3,500–4,500 m) a quad needs roughly a fifth to a third more power to hover. Flight time falls by about 15–25 %, more with a cold battery, leaving less spare thrust for gusts and braking. Some popular goggle drones are rated only to 2,000 m.

A 45 °C day in the plains is like flying 1,000–1,300 m higher. The bigger problem in heat is temperature limits. Most DJI and FPV gear is rated only up to 40 °C, video units overheat on the ground, and a car parked in the sun can pass 60 °C within half an hour.

Cold works the other way: dense air helps, but cold LiPos sag. Warm your packs, fly gently at first and land early.

Wind forecasts give an average at 10 m height. What matters is the gust, which is stronger higher up and over ridges.

Monsoon humidity, condensation, dust, iron-rich beach sand and salt slowly damage electronics. Prevention is cheap: dry storage, conformal coating and cleaning.

The season decides when you fly:

- **Peninsula and coasts:** roughly October to March, outside cyclone watches.
- **North Indian plains:** October and February–March. December–January fog and smog, and pre-monsoon dust storms, make your own eyesight the limit, not the radio link.
- **Ladakh:** May to September.

### Open questions
1. **Wari La event.** We could not verify:
   - the date and the official organisers (the post says the Indian Army with FICCI);
   - the Wari La venue elevation (the post says 15,600 ft but gives a 15,675 ft launch);
   - any independent record of results.

   The shared web-search budget ran out before a PIB or Army search could be made.
2. **No field or chamber data for FPV-class props at altitude.** We found none for 2–5-inch props at 3,500–5,500 m: hover current, flight time or thrust. Our numbers come from momentum theory and one 15-inch-prop lab study [S4][S5].
3. **PID tuning at altitude.** Whether Betaflight tunes should change at altitude, for example because aerodynamic damping is lower in thin air, is unsourced.
4. **Magnetic sand.** No FPV-specific evidence or test was opened showing beach sand attracted into motors. Other Indian beaches with magnetite or ilmenite-rich sands (beyond Kerala's Chavara belt [S58]) were not verified.
5. **Dust storms and radio.** We found no measured attenuation of 2.4 or 5.8 GHz signals in Indian dust storms; we infer it is negligible.
6. **Parked cars in India.** No Indian car-cabin temperature measurements were found; the figures are extrapolated from US studies [S29][S30].
7. **Seeing a small drone from the ground.** No study was opened on how far a ground observer can see an FPV-size quad, in clear air or haze. The numeric results of the aircraft-pilot study [S65] could not be opened (PDF blocked).
8. **Elevations of specific places.** Leh town and the passes were not pinned with an official source. Leh district pages give inconsistent district ranges (2,300–5,000 m on one page, 2,900–5,900 m on another) [S68][S69], so worked examples use reference altitudes rather than named-town elevations.
9. **Smog statistics.** Month-by-month counts of "Severe" and "Very Poor" AQI days for 2025 and 2026 were not retrieved; only a single-day snapshot [S47].
10. **IMD's 2020 normal-date revision.** The revision document itself was not opened. The 8 July "normal" is confirmed from IMD's 2025 report and 2026 press releases [S36][S38].
11. **Apps.** We could not confirm Damini's current store listing (IMD's link returned 404), UAV Forecast's features, or whether Mausamgram shows gusts.
12. **Koschmieder's law** (contrast fading with haze) is suggested for a widget but was not opened in this session.


## fpv-size-classes — FPV size classes in real use, frames included

- Status: in-review · Last verified: 2026-11-15 · Sources: 76 · Key facts: 30

### Beginner summary
FPV drones come in a ladder of sizes, and each rung behaves differently. The smallest are **tiny whoops**: palm-sized, about 25–75 g, with their propellers inside protective rings. They fly 3–7 minutes indoors and almost never hurt anyone or anything. Next come **micro quads** of 1.6–4 inches. With the right battery most of these stay at or below **250 g**, and they fly 4–10 minutes (up to about 30 minutes on a long-range Li-ion pack). **5-inch** quads, the classic size, weigh 600–800 g, reach about 150 km/h and fly only 5–6 minutes. **7–10-inch** long-range quads weigh 0.9–1.9 kg. Tested 7-inch quads cruised for 14–20 minutes; makers claim 30–40 for 10-inch. **Cinelifters** weigh 6–9 kg and carry cinema cameras.

The names are confusing. "65 mm" is the diagonal distance between motors; "5-inch" is the propeller diameter; "6S" is the number of battery cells.

Three things matter most in India. First, the law classifies a drone by its **maximum all-up weight including payload** (Rule 5). A 245 g quad becomes "micro" (more than 250 g) the moment you fit a bigger battery or a camera. Second, the flight time and range printed on the box are best-case lab figures. Real flights are shorter, and the law and your eyesight, not the radio, decide how far you may fly. Third, bigger and faster means louder and far more dangerous: impact energy grows with the square of speed.

### Open questions
1. **Top speeds of 65–85 mm whoops and 1.6–2.5-inch toothpicks.** No measured figures were found. A GPS-logged test or a reviewer's OSD speed would settle this.
2. **Measured noise (dB at a stated distance) per class.** Only DJI's unqualified 81 dB for Avata 2 was found. NASA or university acoustic studies of small multirotors were not reachable without web search.
3. **Independent flight tests of current 8–10-inch long-range quads and X8 cinelifters**, to compare with makers' hover and cruise claims.
4. **Carbon-fibre grade.** Does "T700" or "3K" on a frame listing predict crash survival? No authoritative source was found.
5. **₹ prices for a GoPro HERO13, an Osmo Action 6 and a DJI O4 Pro camera module in India.** GoPro India's pages showed no rupee price to automated fetching. Hand to *india-prices-taxes-landed-cost*.
6. **Whoop frames, AIO flight controllers and branded 5-inch arms in Indian stock.** Only BetaFPV frames, clone Mark4 kits and generic props were found. Hand to *india-spares-repairs-used-market*.
7. **Whoop crash energy.** No measured impact data for whoops were found. The only statement is qualitative: brushless whoops hit harder than the older brushed ones [S76].
8. **Community flight-time reports from Reddit** were not collected. Reddit is reachable only through archive services, and the session's search budget was exhausted. A follow-up session could add labelled community data, especially from Indian pilots.
9. **GetFPV Learn's size-class articles** could not be evaluated (Cloudflare bot check).


## fpv-subgenres — FPV flying styles, including FPV wings, and which fit scenic flying

- Status: in-review · Last verified: 2026-11-15 · Sources: 62 · Key facts: 30

### Beginner summary
FPV is not one hobby but a family of flying styles that share goggles and a radio. Racers fly 5-inch quads around gated tracks. Freestyle pilots do flips and dives. Cinematic pilots fly slowly and smoothly to film a place or a subject. Long-range pilots cruise far over mountains. Tiny-whoop pilots fly 20-gram ducted drones indoors. FPV-wing pilots fly small foam planes for 20 minutes or more. A few corners are professional or niche: chase drones that follow cars and athletes, "cinelifters" that carry cinema cameras, and giant "X-class" racers.

For your dream of filming beautiful places, the best fit in India in late 2026 is a camera-carrying quad that weighs 250 g or less with its battery: a small digital cinewhoop (a drone with ducts around its propellers) or a 3–4-inch "micro cruiser" carrying a DJI O4 Pro camera. At 250 g or less a drone is "nano" in Indian law, which means no type certificate, no pilot certificate and no third-party insurance. Heavier hobby drones without a type certificate can fly only as "model" drones, and the rules define those as flown within visual line of sight (VLOS: someone can see the drone with the naked eye). That makes far-away long-range and mountain-surfing flights a legal problem, and registering such drones is currently suspended.

FPV wings are lovely scenic machines, but they need open fields, launch-and-landing skill and different software (INAV). Treat them as a second hobby. Ignore racing, bando, X-class, chase and cinelifters for now.

### Open questions
1. **Indian FPV communities and events.** Are there active FPV racing or freestyle meets, Discord or Facebook groups, or campus FPV races (IITs, NITs) in 2025–2026? Have any Indian pilots competed at FAI events? Not verified: the shared web-search budget was exhausted, and campus fest pages showed engineering challenges and aeromodelling instead.
2. **Indian commercial cinematic FPV.** Which Indian studios or creators do FPV real-estate, wedding, ad or film work, and what do they charge? Not verified.
3. **X-class status and footage.** No 2025–2026 X-class event or example video was found.
4. **Drone Racing League (DRL) status in 2025–2026.** Its websites were unreachable from both fetch paths.
5. **FPV wings in India.** Do any Indian retailers stock FPV wing airframes or INAV wing controllers? Is a PNP foam airframe treated as a drone (prohibited) or a part (free) at import (india-import-customs)?
6. **Sub-250 g wing in practice.** Can a ZOHD Drift-class wing carry a legal FPV system and GPS and stay ≤250 g? Only the arithmetic (82 g budget) is verified.
7. **Weights of cinelifters and X-class quads**, and therefore their Indian weight class.
8. **The 400 ft rule over mountains**, i.e. the reference point for height (india-airspace-map-zones).
9. **FAI F9U technical rules**, read only via ACI's summary; FAI blocked access.
10. **ACI sanction.** Is it legally required for informal club races, or only for ACI or FAI-affiliated events?
11. **2025–2026 FPV-wing product launches.** None verified.


## fpv-system-architecture — Inside an FPV drone: the control, video and power chains, and what to learn how deeply

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 16 · Key facts: 24

### Beginner summary
An FPV drone is three separate systems that share one frame. Think of them as three chains, each with its own way of failing.

1. **Control chain** (your hands to the propellers). Sticks on the transmitter are read by the radio, sent over the air as small packets to a receiver on the drone, passed to the flight controller (the drone's small computer), which reads its own gyroscope many thousands of times a second and tells four ESCs how fast to spin four motors. The flight controller is what makes a quadcopter flyable at all; without it a quad cannot hover.
2. **Video chain** (the drone's eyes to your eyes). A camera feeds a video transmitter (VTX), which sends the picture over the air to your goggles. The flight controller often adds an on-screen display (battery voltage, link quality) on the way.
3. **Power chain.** One battery feeds the motors through the ESCs (that is most of the energy) and feeds small regulated supplies for the flight controller, receiver, camera and VTX.

Each chain fails differently. Lose the control link and the flight controller must decide what to do (drop, descend, or fly home on GPS). Lose video and you are flying blind. Lose power and everything stops.

Packaging changes who does the thinking. A DIY or ready-to-fly 5-inch drone leaves almost everything to you. A DJI-style drone such as the Avata 2 automates stabilisation, positioning, return-to-home and battery management, and hides the settings behind an app. That is a good trade for a first flight and a poor one if you later want to understand failures.

For the learner's question 10 (what to read up on), the short answer is in section 3.6: learn the three chains and their failure behaviour well; learn batteries and safety to a working level; know the rest only by name until after your first build.

### Open questions
- GetFPV Learn pages (e.g. the cinewhoop vs 5" vs 7" comparison) returned HTTP 403 here; not opened, not cited.
- Joshua Bardwell's and UAV Tech's beginner curricula were not opened; the "essential vs optional" ranking therefore rests mainly on [S7] and [S14].
- Repair-shop evidence on what actually breaks (the brief's preferred source) was not collected in this fast pass.
- Independent measured stick-to-motor latency was not found.
- Whether Avata 2 Failsafe RTH triggers on video loss alone is unresolved.
- Avata 2 takeoff weight with or without battery not verified.
- Typical weights and battery sizes for each class are only partly sourced (whoop about 20 g [S7]; 5-inch 4S 1500 mAh [S7]); full ranges belong to fpv-size-classes and size-weight-performance-ladder.
- No India-specific frequency or legality check was done here.


## fpv-video-systems-2026 — Video systems and goggles in 2026: analog, DJI, Walksnail, HDZero and newcomers

- Status: in-review · Last verified: 2026-11-15 · Sources: 62 · Key facts: 29

### Beginner summary
Your goggles show what a small camera on the drone sees. A video transmitter (VTX; in digital systems the camera and VTX together are an "air unit") sends the picture to a receiver in the goggles. In 2026 there are three families:

- **Analog** sends the camera's old TV-style signal straight over the air. Cheap, light and quick, but grainy; it fades *gradually* into static as the signal weakens.
- **Compressed digital** (DJI O4, Walksnail Avatar, and budget newcomers such as Walksnail Ascent, BetaFPV ArtLynk and HGLRC Draco) sends a compressed HD picture. Far clearer but slightly slower; when the signal fails, the picture blocks up or freezes.
- **HDZero** is digital *without* compression: fixed, very low delay and analog-like "sparkles". Racers love it.

The systems do not talk to each other, so **the goggles you buy decide which drones you can fly**, and goggles outlive many drones. DJI O4 has the best picture and signal. But on 15 November 2026 it was not listed at the Indian retailer Robu.in, and DJI FPV hardware is no longer sold new in the US. Robu.in did stock Walksnail Avatar goggles (Goggles L ₹33,969; Goggles X ₹84,049).

**Analog is not obsolete:** it is still the cheapest way to learn on a tiny whoop.

Two safety rules: **never power a VTX without its antenna**, and **don't let it cook on the bench**. Legal channels and power levels in India are covered in `india-wireless-wpc`.

### Open questions
1. Which DJI region mode (FCC, CE, SRRC or other) does DJI software assign in India, and is the 5.1 GHz band enabled there? Not verified. The legality of whatever applies belongs to `india-wireless-wpc`.
2. Is the standard DJI O4 Air Unit discontinued or being phased out globally? Sources conflict (§7).
3. Are DJI Goggles 2 and Integra discontinued worldwide, or only in some channels?
4. Can DJI O4 air units, Goggles 3 or Goggles N3 be bought through any authorised Indian channel, and at what ₹ price? Not found at Robu.in or Reliance Digital. Amazon.in, DJI's Indian dealer list and smaller FPV shops were not checked. Some Indian FPV shops (for example quadkart.in) were behind bot-verification pages and were not accessed. Cross-check with `goggle-drones-and-dji-route`.
5. HGLRC Draco: weight, latency and range have no independent measurement. Specifications are published only as images on HGLRC's page.
6. Walksnail Ascent: no independent latency measurement found, only the maker's 32–35 ms and Oscar Liang's qualitative "higher than Avatar".
7. Does Artosyn cross-brand pairing (ArtLynk ↔ Draco, possibly Ascent, Skyzone or StartRC) work in practice?
8. What is the exact announcement date of HDZero Goggle 2? We infer mid-2025 from open-source firmware commits (Jul–Aug 2025) and an October 2025 guide listing it.
9. What are Indian prices for HDZero, ArtLynk P1/VR04 HD, Ascent and DJI O4? There are no Indian listings; Table 4.4 gives derived estimates only.
10. **Research limit.** The session's shared web-search budget ran out partway through research. Items 4–7 could benefit from further targeted searches in a revision round.


## fpv-vs-camera-drones — What "FPV" really means: how you see × who controls

- Status: in-review · Last verified: 2026-11-15 · Sources: 55 · Key facts: 30

### Beginner summary
"FPV" (first-person view) describes **how you see**: a camera on the drone sends live video to a screen
in front of your eyes, usually goggles, so you see what the drone sees. On its own it says nothing about
**who is flying**. Control is a separate ladder: the drone can fly itself, hold still
with GPS whenever you let go, follow a motion controller that you point like a torch, level itself while
you steer, or, in acro (manual) mode, do exactly what your thumbs say and nothing more. In the hobby,
"FPV" usually means goggles plus acro, but since 2025 the two have come apart. DJI's Neo 2 can be flown
from your palm, a phone or goggles, with or without a manual mode. The Antigravity A1 and DJI Avata 360
let you look around a 360° view while software keeps the drone level. Some camera drones can even be
flown through goggles.

**What this means for you:** make two separate choices: how you want to see (your dream says goggles)
and how much of the flying you want to do yourself. If beautiful scenic footage is the main goal, a
camera drone beats FPV on quality per rupee and per hour of practice. If you want to fly like a bird,
diving and threading gaps, you need acro, and that path starts with a simulator. In India, the 250 g
line, the ban on importing complete drones and the visual-line-of-sight question decide which options
are realistic.

### Open questions
1. Can each grid product (Neo 2, Avata 2, Avata 360, Mini 5 Pro, Lito, A1, HoverAir, BNF whoops) be
   lawfully bought, registered, activated and serviced in India in November 2026? Not researched here;
   owners: goggle-drones-and-dji-route, india-import-customs, india-legal-status-matrix.
2. Indian ₹ prices for every option (owner: india-prices-taxes-landed-cost). Section 4.2 gives
   conversions only.
3. Current official price of the DJI Avata 2 and of the Neo 2 Motion or FPV combos: not verified in this
   session.
4. Does the DJI Mini 5 Pro (or the Lito) support DJI goggles or RC Motion 3? No DJI statement found
   either way.
5. How the Cetus X kit's "position hold" (proprietary Cetus FC version) works and which sensors it uses
   (owner: flight-modes-across-ecosystems).
6. How DGCA treats manufacturer weight tolerances such as 249.9 g ± 4 g for the nano class (owner:
   india-registration-uin-egca).
7. Whether goggle flying of a nano or micro drone in India requires a visual observer, and whether goggle
   flying keeps a drone inside the model-RPAS definition (owner: india-fpv-goggles-vlos-legality).
8. HoverAir X1 PROMAX price, maximum takeoff altitude and obstacle sensing were not captured.
9. A1 and Avata 360 goggle latency: no manufacturer figures found (the A1 figure is a reviewer's
   observation).
10. Typical takeoff weight and price range of current FPV wings: only one example (a 2023 review, [S37])
    is cited; fpv-subgenres should confirm with current models.
11. No quantitative crash-rate data were found for any category; §3.5 is qualitative.
12. Video explainers and generic "FPV vs camera drone" articles were not assessed for §9 because the
    shared web-search budget ran out; worth a reviewer's check before the link-or-build decision is final.


## goggle-drones-and-dji-route — Goggle and 360 camera drones, and whether the DJI route works in India

- Status: in-review · Last verified: 2026-11-15 · Sources: 47 · Key facts: 30

### Beginner summary
Since late 2025, ready-to-fly "goggle drones" have blurred the line between camera drones and FPV. You wear
goggles and steer by pointing a motion controller or with sticks, while GPS, sensors and software keep the
drone steady. The main models are DJI's Neo 2 (151 g), Avata 2 (377 g) and Avata 360 (455 g; it films the
whole sphere so you choose the camera angle afterwards), and Antigravity's A1 (249 g, also 360°). DJI's Lito
and HoverAir's selfie drones are ordinary camera drones without goggles.

They are a wonderful first taste of immersive flight, but two facts matter in India. First, since
February 2022 India has prohibited importing complete drones of any weight, except by government, recognised
educational and R&D bodies, or for defence. The Indian dealers we checked sell these products only to such
"authorised entities", DJI lists no service centre in India, and DJI's warranty works only in the region of
purchase. As of November 2026 we found no lawful way for a private hobbyist to buy one new. Second, most do
not teach real FPV flying: only the Avata 2, and the Neo 2 with DJI's FPV Remote Controller 3, have a true
manual (acro) mode, and the Neo 2 is too weak for freestyle. The lawful route to DJI-quality video is a DJI
air unit (a component, which may be imported freely) on a quad you build or buy in India, subject to the
registration and radio rules covered in other chapters.

### Open questions
1. **Search budget.** This session's shared web-search budget ran out part-way. Later checks used direct
   fetches of known official and retailer pages only. Not done: Joshua Bardwell's views, Indian community
   threads on owning DJI goggle drones, and Indian news on DJI availability in 2026.
2. Does any DJI model hold an Indian type certificate, and does the reported suspension of registrations for
   drones without one block UINs for micro-class Avatas? (Owner: `india-registration-uin-egca`.)
3. Could a recreationally flown Avata 2 or 360 count as a "model RPAS", which needs no type certificate,
   given that the definition requires operation within visual line of sight and goggle flying relies on a
   spotter for that? (Owners: `india-registration-uin-egca`, `india-fpv-goggles-vlos-legality`.)
4. Is onward sale to individuals of drones imported under the institutional or R&D exceptions lawful, and do
   the dealers enforce their notices? (Owners: `india-import-customs`, `india-buying-new-safely`.)
5. Does importing a complete set of quad parts count as a prohibited "CKD" drone, and does a BNF quad with
   an O4 count as "CBU"? (Owner: `india-import-customs`.)
6. Are the O4 air units and DJI goggles (5.1/5.8 GHz) legal as configured in India, and is equipment type
   approval needed? (Owner: `india-wireless-wpc`.)
7. Is DJI Care Refresh purchasable or usable for India-bought units? No DJI statement found; the India
   web route redirects to the general policy [S46].
8. How does DJI's GEO database cover Indian airports and red zones compared with Digital Sky?
9. Is the DJI Fly app distributed in India's Android and iOS stores? (Apple's store rate-limited our check.)
10. Antigravity's "List of Countries and Regions with Restrictions" (activation blocked in conflict zones)
    could not be opened. Is any part of India on it?
11. The A1's obstacle-sensing coverage: omnidirectional (maker, 2026) or front and bottom (review, Dec 2025)?
12. DJI publishes no Manual-mode top speed for the Neo 2.
13. Are Jetayu Gadgets and Everse on DJI's official authorised-dealer list? DJI's dealer API was not
    accessible.
14. The correct GST rate on drones (5% or 18%). (Owner: `india-prices-taxes-landed-cost`.)
15. Does India's weight classification ("maximum all-up weight including payload") put drones such as the
    Lito, whose maximum take-off weight is about 340 g, into the micro class? (Owners:
    `india-registration-uin-egca`, `size-weight-performance-ladder`.)
16. Will DJI discontinue the Avata 2 when its software-update guarantee ends on 31 Dec 2026?


## goggles-fit-comfort-motion-sickness — Goggles and your body: glasses, IPD, heat, fogging and motion sickness

- Status: in-review · Last verified: 2026-11-15 · Sources: 45 · Key facts: 30

### Beginner summary
FPV goggles put two tiny screens (or one larger one) a few centimetres from your eyes, magnified by
lenses. Answer three questions about your body **before** spending ₹30,000 or more on them.

**1. Can my eyes use them?** Most slim "binocular" goggles have a focus (dioptre) dial for short or long
sight, typically about −6 to +2 D. A dial does **not** correct astigmatism. Box-style goggles such as
DJI's Goggles N3 are made to be worn over your own glasses. Other options are prescription lenses cut by
an optician, or maker inserts. Binocular goggles must also match the distance between your pupils
(IPD), about 56–72 mm on most models.

**2. Will I feel sick?** FPV shows your eyes fast motion while your body sits still. That mismatch can
cause dizziness, sweating, headache or nausea. It is common: in research studies, on average about
1 in 6 people drop out of virtual-reality experiments because of it. But flying it yourself is gentler
than watching someone else's flight, and studies find that people adapt with **short, repeated, calm
sessions**. We suggest building up over two to four weeks. Stop at the first symptom. Never "push
through". Never fly on drowsy travel-sickness tablets.

**3. Can I wear them in Indian weather?** Heat, humidity and sweat fog the lenses and wear out the foam.
Fans, shade and letting cold gear warm up help. Never leave goggle lenses facing the sun: the lenses
focus sunlight and can burn the screens.

### Open questions
1. **Search limit.** This session's shared web-search budget was exhausted before research started.
   We could not run searches for:
   - Indian opticians or companies making FPV or VR prescription inserts;
   - Indian community reports (Facebook or Discord groups, Indian forums);
   - 2023–2026 cybersickness reviews;
   - Fat Shark, Skyzone and Orqa manuals.

   The Reddit tool was not used because it relies on third-party archives. A follow-up pass with search
   available should fill these.
2. Do Indian optical chains or local opticians cut lenses for DJI Goggles 3 corrective frames (edge
   under 1.8 mm), or make FPV goggle inserts? At what ₹ price and turnaround?
3. What customs duty and GST apply when an individual imports prescription goggle lenses (for example
   CaddxFPV's) by post or courier? (See `india-import-customs`.)
4. What is the Indian adult IPD distribution (mean and SD by sex)? It would replace the US-based
   estimates in §4.2.
5. How common are astigmatism and myopia among Indian adults? This would size the "dial isn't enough"
   group.
6. Is there any survey of motion sickness or quitting among FPV pilots?
7. Does camera uptilt, or the mismatch between camera FOV (about 155°) and goggle FOV (about 50°),
   measurably change FPV sickness?
8. What do Antigravity's Vision-goggle safety guidelines say about age, seizures and sunlight? Its
   support pages render only by script and showed no manuals.
9. Are DJI and Walksnail replacement foams and face plates sold in India?
10. What is Meta's minimum account age (the warnings page refers to it but did not show it)? It was not
    needed for the adult learner.
11. Do common anti-fog sprays or wipes damage goggle lens coatings? No maker guidance was found beyond
    "no alcohol" [S3].


## gps-failsafe-recovery — GPS, failsafe and recovery: what your drone does when things go wrong

- Status: in-review · Last verified: 2026-11-15 · Sources: 46 · Key facts: 30

### Beginner summary
Your drone hears your radio many times a second. When it stops hearing it (you flew behind a hill, a wire came loose, something jammed the radio), its *failsafe* decides what happens next. On a standard Betaflight FPV quad the default is blunt: after about 1.5 seconds without signal the motors stop and the quad falls roughly where it is [S1][S4]. That is deliberate: a falling quad is predictable, while one that keeps flying without you is not. You can instead choose a gentle landing or *GPS Rescue*, which flies the quad home, but only with a working GPS, enough satellites, a correct sense of direction and a clear path. Betaflight's own guide warns that a rescue can fail even when everything is set up correctly [S6]. Betaflight added Altitude Hold and GPS Position Hold in 2025.12 and rebuilt GPS Rescue in 2026.6 (August 2026) [S2][S3]; INAV and DJI have older, more mature return-to-home systems. All of them trust the satellites. If the signals are jammed, the drone cannot navigate; if they are faked (*spoofed*), it may confidently fly the wrong way [S6][S28]. Airliners have logged spoofing along the India–Pakistan border since 2024 [S30]. India's own NavIC system is not received by hobby GPS modules, and in 2026 that does not matter [S21][S24]. Finally, plan for losing the quad: a self-powered buzzer, GPS coordinates on screen and recorded goggle video find most lost quads [S35].

### Open questions
1. **Ministry of Civil Aviation figures (must verify before teaching).** The brief says replies in Parliament reported GNSS interference near Amritsar and Jammu since late 2023. In this session the web-search budget ran out before the replies could be found. The researcher recalls, but did not open, a reply giving a count of incidents for a period from late 2023 to early 2025; no number is given here. Verify on sansad.in (Rajya Sabha and Lok Sabha questions, Ministry of Civil Aviation, sessions from 2024 to 2026; terms such as "GNSS interference" and "GPS spoofing"), with PIB copies.
2. Whether the government has reported GNSS interference at other Indian locations (for example around major airports) in 2025–2026. Not checked.
3. Official reports of interference in the Thar or Rann of Kutch border areas, which the rest-of-India atlas brief expects. None found.
4. Measured GNSS interference at drone heights near the Indian border. No data found.
5. Whether NVS-03 has entered navigation service, and whether any hobby GNSS chip will add NavIC L1.
6. Manufacturer confirmation of VIFLY buzzer specifications (site unreachable), and Indian availability and ₹ prices of self-powered buzzers and M10 GPS modules (prices are owned by the price topics).
7. Android "Find My Device"-network trackers as an India-friendly alternative to AirTag. Not researched.
8. Field reliability of Betaflight 2026.6 GPS Rescue, and whether the official GPS Rescue and Position Hold guides will be updated.
9. DJI behaviour under spoofed (not weak) GNSS. Undocumented.
10. The 2025.12 CLI reference lists failsafe_landing_time = 60 while the Failsafe guide describes a 1 s default landing time; the units and current default were not confirmed.
11. Whether INAV's developers regard compass-free RTH on multirotors as fully supported (release notes) or not (docs).


## growth-paths-and-paid-work — Beyond year one: growth paths, paid FPV work and drone careers in India

- Status: in-review · Last verified: 2026-11-15 · Sources: 47 · Key facts: 30

### Beginner summary
After a year of flying, most pilots pick a direction: freestyle tricks, racing, smooth cinematic
filming, long flights over open country, foam FPV wings, building and 3D printing, or (rarely)
heavy "cinelifters" that carry cinema cameras. In India the extra money needed ranges from about
₹11,000 for a racing whoop to roughly ₹45,000–₹60,000 for a digital 5-inch or 7-inch build, and
lakhs for a cinelifter. The paths differ even more in legal room. Sub-250 g drones keep almost every
door open; heavier hobby quads sit in a registration limbo; long range is cut short by the
visual-line-of-sight rule; anything over 2 kg needs a pilot certificate even for fun.

Being paid changes the picture sharply. For a drone of 250 g or less, the drone rules ask for
nothing extra. For anything heavier, paid flying needs a Remote Pilot Certificate **and** a
type-certified drone, and no FPV drone holds a type certificate, so paid FPV work with a
250 g–2 kg quad has no lawful route today. Tax, contracts, copyright, venue and police permissions
apply on top. The market is real but narrow: traders estimated 46 lakh weddings in India's 2025
winter season, and the cricket board tenders drone cameras, but only to companies with ₹10 crore
turnover. Drone jobs exist (pilot, instructor, technician, assembler), mostly in agriculture,
survey and defence, where orders grew after 2025 but startup funding slumped in 2026. Keep FPV a
hobby first.

### Open questions
1. **FPV-specific Indian rates.** What do Indian FPV pilots charge for a wedding add-on, a hotel or
   real-estate one-take, or tourism-board work in 2025–26? Not verified (search budget exhausted;
   several marketplaces bar AI agents). A pre-research search summary suggested wedding drone
   add-ons of about ₹15,000–₹25,000 per half-day and ₹25,000–₹45,000 per full day, and FPV goggle-
   drone rentals of ₹3,500–₹6,000 a day; we could not open those listings, so they are unverified.
2. **Salaries.** Typical monthly pay for remote pilots, technicians and instructors in India was
   not verified from a source we could use.
3. **GST.** Current CGST Act s.22 text for the services threshold; Rule 14A eligibility; whether
   renting a drone without an operator now follows the 5% drone rate.
4. **Wedding calendar.** The 2026–27 auspicious-date calendar and the size of the spring season.
5. **Defence employment.** Whether civilian staff at defence drone makers need security vetting,
   and how many people the sector employs (beyond the PLI's 2,650).
6. **Indian sports and film FPV.** Who won BCCI's dronecam tender, and whether Indian leagues (IPL,
   ISL, Pro Kabaddi) use FPV broadcast cameras.
7. **Indian 3D printer prices** (Bambu Lab A1 Mini and similar) at Indian retailers.
8. **ITI drone trade duration** and fees.


## hd-cameras-and-stabilisation — Recording cameras, settings and stabilisation, including 360 capture

- Status: in-review · Last verified: 2026-11-15 · Sources: 64 · Key facts: 30

### Beginner summary
With DJI's O4-series air units, the camera you fly with also records 4K video onboard, the lightest way to film. The alternatives are a separate action camera (GoPro HERO13 Black or DJI Osmo Action, about 145–160 g), a tiny camera (Osmo Nano 52 g, RunCam Thumb 2 about 28 g), a 360° camera (about 183 g), or a drone with a 360° camera built in. In India the camera, any filter and the battery all count towards the drone's weight, and above 250 g it is no longer "nano".

Smooth footage depends on two things. The first is stabilisation: in-camera (DJI RockSteady, GoPro HyperSmooth) or afterwards on a computer with the free Gyroflow app. The second is exposure: shutter speed and ND ("sunglasses") filters. They pull against each other: a slow shutter (an ND filter in daylight) gives natural motion blur but stabilises badly, while a fast shutter stabilises cleanly but can look jerky. For most FPV flying, a shutter of about 1/(4 × frame rate) with a lighter ND is a safe default. Keep 1/(2 × frame rate) for slow, smooth cruising.

In 2026 many new O4 Pro units shipped with a different gyro chip, and their stabilised footage judders. Gyroflow 1.7.0 (7 Nov 2026) added "Optical correction", which measures the camera's movement from the picture itself; its developers say this rescues that footage. Plan your storage too: 4K uses about 45–60 GB per hour, and 8K 360° about 75–100 GB per hour.

### Open questions
- **₹ prices** for the O4 Pro, O4 Wide, HERO13, Action 6, Osmo 360 and ND sets. Indian retailer and GoPro India prices were inaccessible to automated fetching, and the web-search budget was exhausted. Hand to india-prices-taxes-landed-cost.
- **Insta360 X5 / X6** specs: insta360.com blocked access.
- **Specs not found this session:** GoPro MAX2 weight; GoPro Mission 1 launch date; HERO13 bitrate; Osmo 360 II launch date.
- **Independent tests** of Gyroflow 1.7.0 Optical correction on Gyrogate footage.
- **The I5686 O4 Pro gyro version**: leaks only, and its performance is unknown.
- **The exact day code** in O4 Pro serial numbers.
- **India availability** of the O4 Wide and Avata 360 (belongs to fpv-video-systems-2026 and goggle-drones-and-dji-route).
- **Insta360 Studio** system requirements.
- **Naked (de-housed) HERO11–13 kits**: current availability, weights and prices in 2025–2026, including in India.
- **Video tutorials** (Joshua Bardwell and others) were not reviewed.


## india-airspace-map-zones — India's drone airspace map: zones, distances, permissions and the pre-flight check

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 34 · Key facts: 30

### Beginner summary
India divides the sky above the country into three colours. **Green** means you may fly without asking anyone, up to 400 ft (about 120 m), provided you check the official map first. **Yellow** means you need permission from air traffic control. **Red** means only the Central Government can allow a flight; for a hobbyist, treat red as "no". These colours are defined in Rule 3 and governed by Rules 19–25 of the Drone Rules, 2021; we found no amendment to them from 2021 to November 2026.

The official map is now run by the Airports Authority of India at **digitalsky.aai.aero/digital-sky-map**. It needs no login and works on a phone, although the first load is slow. The old DGCA address shows an expired-certificate warning, so don't use it.

Every airport has the same pattern: red within 5 km, yellow from 5 to 8 km, and from 8 to 12 km you may fly up to 200 ft. Beyond 12 km the sky is green unless something else is marked. In practice, most land within 10 km of a big-city centre is red, so plan to travel out: the nearest fully green land was 3–19 km from the centres we measured.

The map changes every week. Police can add a temporary red zone for up to 96 hours, sometimes with only half an hour's notice. So check the map on the day, at the site, and keep screenshots. Green on the map is necessary but not sufficient: other laws and local orders still apply.

### Open questions
1. When exactly did DigitalSky move to AAI's digitalsky.aai.aero, and will the old DGCA domain's certificate be renewed or the domain retired?
2. Has DGCA or MoCA issued any guidance on measuring the 400 ft and 200 ft limits over sloping terrain, cliffs or water? None was found, but the search was cut short by the shared search budget.
3. What are real processing times and approval rates for yellow-zone flight plans filed by individuals on the new DigitalSky? No official SLA exists, and community reports were not gathered.
4. Do the interface texts ("typically 48 hrs", "minimum 30 days processing", "72 hrs before flight") reflect any actual policy?
5. What does the "is_active: false" flag on displayed permanent zones mean, and does Rule 23's 7-day lead apply anywhere in practice?
6. What is the current national green share and red-zone count after the 2025–2026 additions? Not recomputed.
7. How did the 14 May–13 Jun 2025 north-west India red zone appear on the map, and under what legal instrument?
8. Will the large IAF zones be renewed when they expire (Oct–Dec 2027)?
9. Is there a documented public API for third parties (Rule 20)? A Swagger path exists in the site code, but the "Interactive Maps API" page was empty.
10. Which other Indian third-party apps claim to show DigitalSky zones, and how accurate are they? Does DJI's GEO database include any DigitalSky red zones in India? Not checked (search budget).
11. Are there good current video tutorials on using the AAI map? Not evaluated.


## india-buying-new-safely — Buying new in India: retailers, counterfeits, scams, warranty and consumer rights

- Status: in-review · Last verified: 2026-11-15 · Sources: 51 · Key facts: 30

### Beginner summary
Buying FPV gear in India is mostly safe if you control three things: **who** you buy from, **how** you pay, and **what evidence** you keep.

**Who.** A handful of Indian online shops appear on manufacturers' own dealer lists (for example, Quadkart is listed by iFlight, GEPRC, Team BlackSheep and ToolkitRC). Being on such a list is the best authenticity signal you can check yourself. Shop policies are strict: several give only **24–48 hours** to report a dead-on-arrival (DOA) item, many ask for an **unboxing video**, and one says all sales are final. The law is stronger than those pages: an online seller may not refuse to take back or refund goods that are defective, fake or not as advertised.

**How.** With a **credit card**, the card issuer can dispute a purchase that never arrives or arrives defective. A UPI payment you approve yourself is treated as *authorised*, so getting money back from a fake seller is hard. Never pay "customs clearance" or "delivery" fees through links or calls; couriers say they never ask for your PIN or OTP.

**Evidence.** Keep the invoice (with the seller's GSTIN), the order page, chats and the unboxing video.

If a seller refuses a valid claim, complain to the National Consumer Helpline (**1915**, or WhatsApp 8800001915). If that fails, file online on **e-Jagriti**, which replaced e-Daakhil in January 2025. Filing is **free for claims up to ₹5 lakh** and you need no lawyer. For fraud, call **1930** at once.

### Open questions
1. Policies of **Quadkart, FPVStore.in, Robu, Zbotic and DRKStore** (warranty, DOA window, LiPo shipping, GSTIN, grievance officer). All were blocked by Cloudflare or a CAPTCHA on 15 Nov 2026; a human should read them in a browser.
2. **Indian Robo Store's** official domain and policies (not confirmable without web search).
3. **Community reputation** of each shop (r/IndianFPV-type threads, Facebook and WhatsApp groups, Indian YouTube). No community source could be reached. Also, are there Indian-language buying-safety guides worth linking?
4. **Dated drone-specific scam cases in India** (fake DJI or FPV shops on Instagram, OLX drone frauds, fake customs calls about drone parcels): news or police reports from 2024–2026.
5. **NPCI rules** for UPI merchant (P2M) disputes such as "goods not delivered": do remitter banks raise chargebacks, and within what windows? (NPCI's site refused scripted access.)
6. **Amazon.in A-to-z Guarantee** terms and claim windows, and whether drones or FPV parts are commonly "non-returnable" on Amazon.in and Flipkart.
7. **OLX India's** official safety guidance (site unreachable).
8. **Courier refusals by region or pin code** for lithium batteries (Andaman and Nicobar, Lakshadweep, Ladakh, north-eastern states), for Delhivery, DTDC, Blue Dart Surface and India Post.
9. Status of **RBI's 6 Mar 2026 draft** on fraud liability and small-value compensation: finalised, and from when?
10. Whether Consumer Commissions have ruled on FPV or drone retailers' **"no warranty / all sales final"** clauses, or on DOA windows under 48 h.
11. Whether a sole-proprietor web shop is an **"e-commerce entity"** given Rule 4(1)(a)'s company requirement (legal interpretation).
12. **Prevalence of counterfeit LiPos and chargers** in India (any BIS, police or industry data).
13. The **Legal Metrology advisory of 9 Oct 2026** on imported pre-packaged goods (a Hindi image PDF the OCR could not read): does it change importer-label requirements relevant to grey-market detection?
14. **Debit-card** merchant-dispute windows at major Indian banks.
15. What the GST portal's **Search Taxpayer** result shows: legal name, trade name, status and so on (not run; the tool uses a CAPTCHA).
16. DJI's **Indian authorised-dealer list** (DJI's directory loads by script; owned by `goggle-drones-and-dji-route`).


## india-commercial-line-and-rpc — When hobby becomes commercial, and the Remote Pilot Certificate route

- Status: in-review · Last verified: 2026-11-15 · Sources: 47 · Key facts: 28

### Beginner summary
In India you need no course or certificate to fly a drone of 250 g or less (a "nano" drone),
whatever you use it for. You need none for a "micro" drone (over 250 g, up to 2 kg) either, if the
flight is non-commercial. That is Rule 36 of the Drone Rules, 2021, unchanged as of November 2026.
Anything over 2 kg always needs a Remote Pilot Certificate (RPC).

The catch: "commercial" is defined nowhere in the drone rules. DGCA, India's aviation regulator, has
issued no guidance, and no court has ruled. The closest official wording covers flights for a
commercial "or any other remunerative purpose". So treat a flight as commercial if you are paid in
money or kind, or if it makes footage for a sponsor, a business or a monetised channel. For a micro
drone that changes two things. You need an RPC, and the drone stops counting as a recreational
"model", so it needs a type certificate. A self-built FPV quad has none.

An RPC comes from a 5–8-day course at one of about 300 DGCA-authorised schools (RPTOs). Published
2024–26 prices run from about ₹30,000 to ₹65,000. It is issued on DGCA's eGCA portal for ₹100 and
lasts 10 years. The course teaches rules and basic flying on type-certified training drones, not FPV
or acro. A hobbyist does not need one today. The draft Civil Drone Bill 2025 could change that, but it
is not law.

### Open questions
1. Has DGCA or any court ever interpreted "non-commercial purposes" in Rule 36(b)? None was found.
   Searching for case law and RTI replies was limited (§7).
2. Does monetising content (ads, sponsorship, affiliate links) or later selling stock footage make
   the original flight "commercial"? No official answer exists.
3. Does a Small-class rotorcraft RPC cover micro drones, or is a separate micro endorsement needed?
4. Does any RPTO offer a Micro-class RPC course, or an RPC course that uses FPV or acro flying? None
   was found.
5. Is a refresher course or re-test needed to renew an RPC (Rule 35 proviso)? No DGCA refresher
   syllabus was found.
6. What exactly did DTC 01/2026 change compared with DTC 01/2022? The 2022 text was not available.
7. What is the exact text of ss.23–24 and the exemption powers of the draft Civil Drone Bill 2025?
   Was it 5 or 16 September 2025? The official draft was not opened; see india-drone-law-watch.
8. Will the "aerial work" definition (Aircraft Rules 1937, r.3(1A)) survive in the replacement
   aircraft rules (Bharatiya Vayuyan Niyam 2026, per the topic map), and how will Drone Rules r.3(2)
   read then? (Owned by india-drone-law-in-force.)
9. Do pilots who received RPCs on DigitalSky before July 2025 need to create an eGCA ID to see,
   renew or endorse them?
10. Is DGCA's list of authorised RPTOs (digitalsky.dgca.gov.in/training-organizations) reachable and
    current? It could not be reached from here on 15 Nov 2026.


## india-drone-law-in-force — Indian drone law in force as of November 2026: a primary-text walkthrough for hobby pilots

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 34 · Key facts: 30

### Beginner summary
India treats every drone, even a 25 g whoop, as an aircraft. As of 15 November 2026 a hobby pilot's rulebook is the **Drone Rules, 2021**, amended in 2022, 2023 and 2024. Since 1 January 2025 those Rules sit under a new parent law, the **Bharatiya Vayuyan Adhiniyam, 2024**. Two newer instruments matter at the edges: the **Aircraft (Investigation of Accidents and Incidents) Rules, 2025** and the **Bharatiya Vayuyan Niyam, 2026**. The Niyam replaces the 1937 aircraft rules on 1 January 2027; its official summary says nothing about drones.

Key points:

- Your drone's class depends on its all-up weight, including battery and camera. **Nano** is 250 g or less; **micro** is above 250 g and up to 2 kg. Nano and non-commercial micro pilots need no Remote Pilot Certificate. Nano drones also need no type certificate or insurance.
- No class escapes the airspace rules. Check the zone map before every flight. Green zones (up to 400 ft, less near airports) need no permission; flying in a red or yellow zone without permission is a cognizable offence.
- A quad that is badly damaged, lost, or stuck out of reach can count as an "accident". You must report it to DGCA within 48 hours, nano included.
- Saying you "do R&D" exempts nothing; the research exemption covers only institutions and registered businesses.
- Much online advice is stale: the "50 ft rule", "register on DigitalSky", "passport required" and "Drone Rules 2022".

### Open questions
1. **The Niyam's application clause.** Does the Gazette text of the Bharatiya Vayuyan Niyam, 2026 exclude unmanned aircraft of 500 kg or less, as Rule 2(2) of the Drone Rules does for the 1937 Rules? Do any of its provisions (photography from aircraft, dropping objects, restricted areas) reach drones from 1 Jan 2027? Also confirm the G.S.R. number and the 31 Oct 2026 date.
2. **The Rule 30 channel after eGCA.** Is there a channel today (an eGCA module, a DGCA e-mail, a DigitalSky function behind the login)? Has DGCA issued any notice on drone accident reporting since July 2025?
3. **"Operational approval" for hobby drones.** What does it mean in the explanation to Rule 2(1)(a) of the Accident Rules 2025? Does a UIN, an RPC or a yellow-zone permission count? Does the "incident" limb apply to unapproved hobby drones?
4. **Enforcement.** Has any person ever been penalised for failing to report a drone accident under Rule 30? Look for RTI replies, DGCA enforcement data and court orders.
5. **The 2024 amendment in the Gazette.** Confirm the G.S.R. 515(E) number and the publication date (21 or 23 Aug 2024).
6. **Amendments since 2024.** Was any Drone Rules amendment gazetted from 1 Jan 2025 to 15 Nov 2026? Run an eGazette search by ministry and subject; this was not possible in this session.
7. **The Accident Rules amendment.** Was the First Amendment (draft G.S.R. 136(E)) made final?
8. **Old offence provisions under the new Act.** How do Rule 49(2) ("non-compoundable") and the punishment for Rule 22 offences map onto Adhiniyam ss.25(4), 30 and 31? Is there any court ruling?
9. **The 2018 rules.** What was the exact wording of the 2018 DGCA rules (CAR Section 3 Series X Part I) on nano drones and operation from moving vehicles? Was that CAR formally withdrawn? It was a DGCA requirement issued under the aircraft rules of the time, and Rule 2(2) now disapplies the 1937 Rules to drones of 500 kg or less, so it should have no force; this needs confirming. It matters only for documenting the stale claims precisely.
10. **DGCA FAQs or SOPs.** Has DGCA published any FAQ or SOP on night operations, flying over people or operating from moving platforms under the 2021 Rules?


## india-drone-law-watch — What may change: the draft Civil Drone Bill, Rule 12 safety features and how to track Indian drone law

- Status: in-review · Last verified: 2026-11-15 · Sources: 50 · Key facts: 30

### Beginner summary
Two things could change India's rules for hobby drones. **Neither has happened yet** (as of 15 November 2026).

**1. The draft Civil Drone (Promotion and Regulation) Bill, 2025.** The Ministry of Civil Aviation (MoCA) published it for comment on 16 September 2025 [S1]. It is **pending, not law**. It has not been introduced in either House of Parliament [S5][S7], and no revised draft or Cabinet approval has been made public. If it passed as drafted, you would need a registration number (UIN) just to *own* a drone, a type certificate to *assemble* one, a pilot certificate for *every* pilot, compulsory insurance and built-in "safety and security features" [S1]. It has no hobby, model or nano category. Every exemption is left to rules that have not been written. Breaking those duties would be a crime: up to one year in jail or a ₹1 lakh fine. Flying into a red or yellow zone without permission could bring up to three years [S1].

**2. Rule 12 of today's Drone Rules, 2021.** It lets the government require three features: "No Permission – No Takeoff" (NPNT), a live tracking beacon and geofencing. Owners must get at least six months' notice [S2]. It has never been used. Today geofencing is compulsory only for type-certified (factory-approved) drones [S4][S3].

**What this means for you:** fly by today's rules, which other chapters explain. Treat this chapter as a weather forecast. Before you build or buy, and every month after that, run the five-minute check in §3.9.

### Open questions
1. Did MoCA prepare a revised draft or send the Bill to Cabinet after 15 October 2025? There is no public trace. A Right to Information (RTI) request to the SDIT division, or a PIB search for Cabinet decisions, would settle it.
2. What are the dates and the bill list for Winter Session 2026? Watch the Lok Sabha and Rajya Sabha bulletins and the PRS session alert, published about a week before the session.
3. Was any Rule 12 notification, Drone (Amendment) Rules or Certification Scheme revision gazetted between 1 January 2025 and 15 November 2026? An eGazette search by ministry and date was not run.
4. The full texts of the IAMA representation, DFI's submission and NASSCOM's detailed PDF were not obtained. NASSCOM's attachment appears to need a login.
5. Where does DFI's "criminals-in-waiting" phrase come from? It is reported by Sigma; the original was not found.
6. How would the courts read "assemble" (s.7) for hobby builds? And what does "authorized manipulation" (s.3(1)(n)) mean?
7. Will the promised BVLOS framework (end-2026) include Remote ID or tracking duties, and would they reach VLOS hobby flying?
8. What did India's FPV community say about the draft (Reddit, IntoFPV, Indian FPV groups)? Not collected because of the search limit; it would be Tier C.
9. Cross-topic: is the eGCA migration date 15 July or 21 July 2025 (owner: india-registration-uin-egca)?


## india-fpv-community-and-getting-help — The Indian FPV community, the best resources, and how to get unstuck

- Status: in-review · Last verified: 2026-11-15 · Sources: 54 · Key facts: 30

### Beginner summary
India's FPV community is small, young and scattered, but it is real and you can find it. The most
active organised group is **FPV India**, a Secunderabad-based chapter of the US racing league MultiGP.
Since late 2023 it has run about a dozen races, almost all at college tech festivals, each drawing
9 to 49 pilots. Day-to-day chat mostly happens in **WhatsApp groups**. WhatsApp has no search for
groups, so you join them through people, organisers and event pages. The **Aero Club of India (ACI)**
is the official national air-sports body and governs competitive drone racing for the FAI.
Aeromodelling associations run a few club fields. None of these yet runs an FPV programme for
beginners.

As a beginner you can watch a race, offer to spot, and ask the organisers for the local group.
Learn the field etiquette:
- Never switch on your video transmitter in the pits.
- Ask which channels are in use before powering up.
- Use only India-legal channels at 25 mW. In practice that means **about three pilots in the air
  at once**.

When stuck, ask in the right place: the shop or maker for faulty hardware, the Betaflight or
ExpressLRS Discord for setup questions. Judge every tutorial by its date, the software versions on
screen and its sponsorship disclosures. We could not verify any good Hindi or regional-language FPV
teaching, so that material must be built.

### Open questions
1. **Search-budget gap.** WebSearch was unavailable for this whole topic. No search engine could be
   queried, so discovery relied on organiser pages and sibling dossiers. A follow-up round with
   search should re-run everything below.
2. **Mahindra University race (Mar 2026).** Did FPV India run an "Indian National Open" there?
   - Not on MU's site or in MultiGP seasons; the original news source is offline.
   - Check FPV India's and MU's Instagram, and ask the organisers.
3. **Jain University championship (20–21 Nov 2026).** Is there a separate event, or was the lead a
   conflation with UTL at Atria University? Jain's own listing shows nothing.
4. **Unverified leads from project planning notes.** These were not reachable without search:
   - "Whoop Masters India" (reportedly 16+ national races under MultiGP-style rules).
   - The "Indian Drone Racing League" (reportedly 15,000+ pilots; also named on fpvdronesindia.com).
   - "Hyderabad Drone Day".
   - An NIT Delhi challenge.
   - Racing at IIT Kharagpur's Kshitij (ktj.in rendered no content).
5. **Hindi and regional-language creators.** No accurate, current channel verified.
   - Candidates should be found by search, then checked with the §3.7 rubric (versions, dates,
     disclosures, India-legal channels and power, legal flying shown).
6. **City groups for Pune, Kolkata, Kochi and Chandigarh.** None verified. Neither were city
   WhatsApp, Telegram or Instagram groups anywhere: Instagram needs a login, and WhatsApp groups
   cannot be searched.
7. **ACI sanction.** Does ACI's SOP sanction requirement apply to non-FAI hobby races? Has any Indian
   FPV race in 2025–26 sought ACI sanction or used FAI licences?
8. **IAMA and AMA.** Are the Indian Aeromodellers Association (IAMA, per the TOI report) and the Aero
   Modelers Association (amai.in) the same body? Where is IAMA based, and does it publish anything?
9. **AMA third-party insurance.** Is the member privilege current? Who is the insurer, and what is
   the cover? This conflicts with india-insurance-liability-privacy §3.8; refer to that topic's owner.
10. **Results.** Did Dron-O-War 1.0 run on 2–3 May 2026 as planned? Results for UTL (after 21 Nov
    2026) and for VIT's race venue.
11. **Frequencies at Indian races.** Which channels and powers do Indian organisers actually assign?
    MultiGP's defaults are out of band; one ATMoS listing shows R3.
12. **Field validation of Table 4.5.** Real-world tests of three-pilot India-legal plans and of mixed
    analog and digital groups.
13. **Participation data.** No data on women, disabled pilots or age in Indian FPV.
14. **r/fpv and other Reddit rules.** Not read; Reddit required a login.
15. **Narration language** of Robu.in Labs' FPV videos: not verified.


## india-fpv-goggles-vlos-legality — Is flying with goggles legal in India? VLOS, spotters and the model-RPAS definition

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 36 · Key facts: 28

### Beginner summary
India's drone law does not ban FPV goggles, but it was not written with goggle flying in mind, and one
definition matters a great deal. The Drone Rules 2021, still in force on 15 November 2026, mention
"visual line of sight" (VLOS: seeing the drone with your own eyes) only once, in the definition of a
"model" drone: one of up to 25 kg, flown only for education, research, design, testing or recreation
and "operated within visual line of sight". Model drones and nano drones (250 g or less, everything
included) need no type certificate, the official approval every other drone needs before it may fly.

So weight decides the answer:

- **Nano (250 g or less):** its exemption does not depend on VLOS, and no rule requires VLOS. Flying a
  nano with goggles is not prohibited. A spotter is still the wise default.
- **Over 250 g with no type certificate** (typical of heavier self-built and imported quads): the drone may fly
  only as a "model". Goggles alone almost certainly break the VLOS condition. With a spotter beside you
  who keeps the drone in plain sight, there is a reasonable but unconfirmed argument that the flight
  still counts, because two government documents say a "VLOS operation" can rely on an observer.
  Separately, DGCA has suspended registration of drones without a type certificate (a notice first reported in November 2025; the DGCA site banner was still up on 15 November 2026).

No DGCA FAQ, circular or clarification on goggles was found, and the draft Drone Bill 2025 (still a draft; no evidence of introduction in Parliament found in November 2026) would
replace these rules with new ones not yet written.

### Open questions
1. **RTI replies and court orders** on FPV, goggles or VLOS were not searched: the shared web-search
   budget ran out mid-session. A targeted search (Indian Kanoon, RTI archives, news) should be run
   before this dossier is final.
2. **DigitalSky FAQs and public notices** could not be read because the site's TLS certificate had
   expired (seen 15 Nov 2026). An old FAQ might mention model drones or VLOS.
3. **Do the Aircraft Rules 1937 define "visual line of sight"?** Rule 3(2) of the Drone Rules imports
   their definitions [S1]. The 1937 Rules gained drone definitions in 2017 [S20], but DGCA's online
   copy is script-rendered and could not be read. If they define VLOS the way the Certification Scheme
   does (remote pilot or observer), reading B gains statutory force. Note also that Rule 2(2) of the Drone Rules says the Aircraft Rules 1937 do not apply to a UAS of 25 kg-class unless it exceeds 500 kg [S1], which makes this route weak. The Bharatiya Vayuyan Niyam 2026 replaces the 1937 Rules from 1 January 2027 [S36]; whether it defines VLOS was not checked (`india-drone-law-in-force`).
4. **DGCA's view** on observer-assisted goggle flight for model RPAS: no statement was found.
5. **The scope of the non-TC registration suspension**: whether it covers every "Model" registration
   and when it began (`india-registration-uin-egca`; the linked notice PDF loads dynamically and could
   not be retrieved).
6. **Whether nano drones need a UIN** (`india-registration-uin-egca`). This affects the "most
   defensible practice" in Q6.
7. **Draft Bill status** (introduced, revised or shelved) as of November 2026 (`india-drone-law-watch`).
8. **Revisions of the Certification Scheme** after January 2022, for example a BVLOS certification
   standard. Not checked.
9. **An official DGCA-hosted copy of the 12 August 2025 notice** was not located; the text used is a
   forum-hosted copy corroborated by a compliance publisher [S9][S10].
10. **The 2024 amendment** (G.S.R. 515(E)) was verified only through a secondary summary [S4]; no
    2025–2026 amendment was found, but the search was limited.
11. **Whether any DJI goggle drone holds an Indian type certificate** (`goggle-drones-and-dji-route`).
12. **Community and aeromodeller practice**: attributable statements from Indian aeromodelling clubs or
    experienced FPV pilots were not collected (Reddit blocks automated reading; no club page found).


## india-import-customs — Importing drones and parts into India: the DGFT prohibition, classification, couriers and seizures

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 37 · Key facts: 30

### Beginner summary
Since 9 February 2022 India has prohibited the import of complete drones. A notification from the Directorate General of Foreign Trade (DGFT) bans drones whether they arrive fully built, partly assembled or as a complete kit of parts. Weight is no escape: the old rule that let sub-250 g "nano" drones in was removed. Exceptions exist only for government bodies, recognised educational and research institutions, drone manufacturers and defence or security users, and even they need a DGFT licence. No exception covers a private hobbyist. We found no change to this rule up to 15 November 2026, and in August 2025 the DGCA began proceedings to cancel the registrations of drones that had been imported illegally.

Drone components stay "Free" to import. Frames, propellers, motors, flight controllers, video transmitters, cameras, receivers, radios and goggles can be ordered from abroad as separate items. The danger is the grey zone: a bind-and-fly (BNF) tiny whoop is a complete drone, and one parcel holding every part of a quad can be treated as a drone in kit form.

Parcels arrive by express courier or by post. You give the courier identity documents (Aadhaar, PAN, voter ID or passport) and pay duty before delivery. LiPo batteries are the hardest item: none of the ten foreign stores we checked clearly ships them to India. If customs finds a prohibited drone it can seize and confiscate it and fine you up to the drone's value or ₹5,000, whichever is greater. Getting it back is not guaranteed.

### Open questions
0. **Method limit.** This session's web-search budget was exhausted after the first few queries. Verification relied on direct navigation of official sites (DGFT, DGCA, CBIC, IATA, PIB, WTO), news-site sitemaps and store pages. Community sources could not be gathered: Reddit and Team-BHP refused automated access, Facebook groups are closed, and IntoFPV and RCGroups ask AI agents not to fetch their pages (respected). Court databases could not be searched. **The must_cover item "community customs experiences, labelled" is therefore unmet** and needs a follow-up round.
1. Has any Indian authority (Customs Authority for Advance Rulings, CESTAT, a High Court) ruled on whether FPV whoops, toy quads or FPV kits fall under 8806? None found.
2. What does the live ITC(HS) policy column say for each relevant Chapter 85 line (8525, 8526, 8528, 8504, 8537, 8507)? The DGFT tool returned blank fields.
3. Have the Postal Imports Regulations 2025 been brought into force, and on what date?
4. Does the AliExpress website ship FPV parts and batteries to Indian addresses in 2026, and has the 2020 app block been modified?
5. Do iFlight's and GEPRC's battery lines, or Banggood, deliver LiPos to India in 2026? Their pages do not say.
6. How does India Post handle inbound lithium batteries and FPV parcels from China (acceptance, fees, delays)?
7. Is BIS compulsory registration (for example for portable lithium-ion batteries and chargers) enforced on *personal* courier imports?
8. Can a complete drone that was lawfully in India be re-imported after foreign repair (RMA), given the prohibition?
9. What was the outcome of the two Hyderabad cases (adjudication, fines, prosecution)?
10. Community reports from 2024–2026 of courier holds on FPV component parcels (DHL, FedEx, UPS, Aramex, India Post): not gathered.
11. How do Indian retailers import the BNF whoops they sell (authorisation, local assembly, other route)?
12. How many UINs did DGCA cancel after its 12 Aug 2025 notice?


## india-insurance-liability-privacy — Insurance, liability, land and privacy: flying over property, filming people and publishing in India

- Status: in-review · Last verified: 2026-11-15 · Sources: 46 · Key facts: 30

### Beginner summary
India treats drone insurance like car insurance. Rule 44 of the Drone Rules 2021 applies the motor-vehicle law on third-party insurance to drones and exempts only nano drones (250 g or less, everything attached). A 251 g–2 kg hobby quad therefore needs third-party cover even though it needs no pilot certificate. Buying that cover is the hard part. The clearest retail policy, from the state-owned National Insurance Company, prices a micro drone's third-party cover at 0.5% of the sum insured (₹2,500 a year plus tax for ₹5 lakh of cover). But insurers and their main distributor expect a registered drone with a UIN. Many policies exclude recreational, night, beyond-line-of-sight, racing or indoor flying unless you pay extra, and hull (crash) cover carries a ₹36,500 deductible that makes it pointless for a small FPV quad. Home and gadget policies do not cover drone crashes. The only Indian club scheme that names hobby drones (Aero Club of India, from October 2026) pays for your own injuries, not for harm you cause to others.

If you injure someone or damage property, you can be sued for negligence and, if the carelessness is serious, prosecuted. Taking off from someone's land without asking is the clearest trespass risk. Filming in public is mostly lawful, but filming private acts or private body areas is a crime, defence sites are "prohibited places", and publishing identifiable people may fall under the DPDP Act once its main duties start in May 2027.

### Open questions
1. **Puri 2023:** the posted-footage case named in the brief was not found (search budget exhausted). Needs a dated news or court source.
2. **Rule 44 enforcement:** has any hobby pilot been penalised (Rule 50) or prosecuted for flying an uninsured micro drone? None found.
3. **Scope of "mutatis mutandis":** do MV Act s.164 (no-fault sums), claims-tribunal jurisdiction and s.196 (penalty) apply to drones? When did the 2019 substitution of the MV Act's insurance chapter commence? Not re-checked.
4. **Products:** what are the terms, eligibility and price of Bajaj General's Drone Insurance (approved 12 Aug 2025)? What does New India Assurance currently sell, and have HDFC ERGO and ICICI Lombard withdrawn their drone products?
5. **Real quotes:** will NICL or Tata AIG issue recreational cover to an individual for (a) a registered, manufacturer-made micro drone and (b) a self-built FPV quad without a UIN, and at what price? This needs written quotes, which require submitting personal data, so the learner or a team member would have to request them deliberately.
6. **GST:** what GST rate applies to these premiums as of November 2026? The prospectus says only "taxes extra".
7. **Goggles and VLOS for insurance:** would an insurer treat goggles flight with a spotter as within visual line of sight? NICL does not define VLOS; Tata AIG requires "direct unaided visual contact" by the pilot or an observer. The legal question belongs to india-fpv-goggles-vlos-legality.
8. **Overflight:** is there any Indian judgment on drone overflight as trespass or nuisance? The English case Bernstein v Skyviews (1977) is a lead to verify; it was not opened.
9. **Housing societies:** what is the Tier A legal basis (RERA's definition of common areas, state apartment-ownership laws, model bye-laws) for the managing committee's control of terraces and common areas?
10. **Railways:** which Railways Act 1989 provisions make unauthorised entry onto railway land an offence, and with what penalty? Not opened.
11. **Official Secrets Act:** confirm s.2(8), s.2(9) and s.3 against the current consolidated text (India Code was unreachable).
12. **ACI scheme:** what are the detailed terms of the Risk Mitigation Scheme, is it underwritten by an IRDAI-registered insurer, and does "Aeromodelling / RC Drones (Hobby)" require an ACI licence or rating for cover?
13. **DPDP:** will the Board or MeitY issue guidance on the household exemption? An independent tracker reports a 2026 "Removal of Difficulties" order (S.O. 5458(E)) affecting s.9(1) and s.10; it was not checked in the Gazette [S32].
14. **Draft Bill status:** any revision, Cabinet approval or introduction in Parliament (owned by india-drone-law-watch).


## india-police-orders-and-security-areas — Police and district orders: city-wide bans, event and border orders, possession rules and counter-drone areas

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 89 · Key facts: 30

### Beginner summary
The drone airspace map is only the first layer of Indian drone law. On top of it, a District Magistrate or a city Police Commissioner can issue a written order under **section 163 of the Bharatiya Nagarik Suraksha Sanhita (BNSS)** banning drones across a city, district or border belt, usually for 30 or 60 days [S1]. Such an order can make a park that is "green" on the map illegal. Disobeying it is an offence under **section 223 of the Bharatiya Nyaya Sanhita (BNS)**: up to six months' jail, a ₹2,500 fine or both, or up to one year or ₹5,000 where life or safety is endangered [S2].

Some places live under these orders almost permanently. Mumbai Police renews a city-wide ban every month; today's runs from 14 November to 13 December 2026 [S3][S4]. Amritsar keeps renewing two-month bans on private drones within 25 km of the Pakistan border [S50][S52]. Elsewhere, short orders appear around national days, summits, VIP visits, festivals, elections and security scares, and they are announced mainly through newspapers.

If you are caught, expect an FIR, seizure of the drone and controller, and release on a notice to appear (Table C in §4). Getting the drone back is a legal process through the police or a Magistrate [S1]. The habit to learn: before every session in a city or a border district, check the map **and** the local police and district orders for that date.

### Open questions
1. **Ayodhya, August 2025** (named in the brief): no order found on the Ayodhya district website or in July–September 2025 coverage by Deccan Herald, Indian Express, Hindustan Times, Times of India city pages, New Indian Express or ETV Bharat's UP edition.
2. **South Goa and Jodhpur, May 2025** (named in the brief): no source found.
3. **Other J&K district orders of 2021** (deposit, possession, sale; for example Rajouri, Kathua, Baramulla) not verified; whether Srinagar's 2021 order was ever renewed or formally withdrawn is unknown.
4. **Delhi:** the BRICS order's start date and text; the content of the 20 Aug 2026 order cited in the India Gate FIR; whether a Republic Day 2026 order was issued.
5. **Hyderabad, Chennai, Kolkata, Pune, Bengaluru, Ahmedabad:** whether any drone order is in force on 15 Nov 2026 (none found).
6. **Amritsar:** text and dates of the renewal after 6 Nov 2026.
7. **Uttar Pradesh Drone Prachalan Suraksha Niti-2023:** official text, legal status and current enforcement.
8. **Recovery times:** no data on how long seized hobby drones take to come back through s.106(3), s.497 or s.503.
9. **Mumbai's 13 Nov 2026 gap:** covered by another order or not.
10. **Judicial view of indefinite back-to-back s.163 drone orders:** not researched.
11. **Airport anti-drone roll-out:** which airports have working systems as of November 2026 (only the November 2025 decision, naming five airports to go first, was found).
12. **Search coverage:** this session's web-search budget ran out early, so most findings came from official websites and publishers' own article archives. A second pass with open web search should target items 1–5 and 11.


## india-prices-taxes-landed-cost — Dated ₹ price basket and tax arithmetic: GST, customs duty and landed cost

- Status: in-review · Last verified: 2026-11-15 · Sources: 34 · Key facts: 28

### Beginner summary
Four things set what FPV gear costs you in India: the foreign price, the rupee, Indian taxes, and the cost of getting goods here. On 13 November 2026 one US dollar cost ₹94.20, against about ₹84.5 two years earlier [S14][S15].

Indian shop prices already include GST. Since **22 September 2025** complete drones and drone-specific parts are taxed at **5%**. Most electronics (motors, batteries, chargers, radios, cameras, goggles, memory cards, tools) stay at **18%** [S2][S3].

Order from abroad for your own use and customs charges **30.98%** of the value including shipping: 10% basic duty, a surcharge of one tenth of that duty, and 18% IGST on the total. Before 22 September 2025 it was 42.08% [S11][S12]. Add your card's forex fee (typically 4.13% with GST [S16]), shipping and courier fees (DHL charges at least ₹1,100 [S17]). An import costs **at least 1.35 times** the foreign price.

In our 15 November 2026 snapshot, Indian prices were 0.9 to 1.7 times the makers' prices (median about 1.3). For the Pocket radio, DJI air units, frames, LiPos and simulators, buying in India wins. Many foreign stores cannot ship batteries to India [S20], and Steam charges Indians half the US price or less [S33]. Importing saves money only on a few whoops and motors, and complete drones face a separate import prohibition.

Prices move fast: the cheapest 5-inch parts list rose from about $100 in 2024 to $171 in October 2026 [S22].

### Open questions
1. What is the duty rate on baggage above the free allowance under Baggage Rules 2026 (heading 9803): 35% or 38.5%? Owned by buying-abroad-friend-import; needed as a calculator input.
2. What is the CBIC-notified import exchange rate for USD in November 2026 (ICEGATE)? Not captured.
3. Did the postal waiver for duty ≤ ₹1,000 (notification 50/2017, S. No. 610) carry over into notification 45/2025-Customs?
4. Did the enacted Finance Act 2026 keep the Third Schedule (9804 at 10% from 1 Apr 2026) unchanged? Check the gazetted text.
5. What do India Post, FedEx, UPS and Aramex India charge to receivers for processing duty? Does DHL add GST to its fees?
6. How are warranty repairs and replacements taxed on re-import (exemption notification and conditions) for individuals using courier or post?
7. How should FPV electronics sold as "drone parts" (radios, FCs, ESCs, motors, cameras) be classified: 8807 at 5% or their own Chapter 85 headings at 18%? Is there any CBIC or AAR ruling?
8. What are the Indian prices for DJI Goggles 3 and N3, DJI Neo 2 and Avata 360 (where lawfully sold), Walksnail Goggles L, BetaFPV VR04 and a LiPo safety bag? Also, what do Quadkart, FPVStore.in, Robu and Zbotic charge? Their sites blocked automated reading; a manual check is needed.
9. What are the base courier freight rates India ↔ China/Hong Kong for a 0.5–1 kg warranty return (DHL quote engine only)?
10. Do Steam's Indian prices include GST on online services?
11. Do LRS/TCS rules apply to hobby-sized international card or forex-card spends in 2026? Not verified.
12. What are the heading-specific BCD rates retailers pay on commercial imports of 8501/8507/8525/8526/8528/8807 goods in 2026?
13. What are the variant-level BetaFPV prices (Pavo20 Pro II with O4 Pro; Meteor75 Pro II O4 with O4 Lite)? Rate-limited in this session.
14. Do card networks' settlement rates differ from the FBIL reference rate on hobby-sized transactions? Not measured.


## india-protected-places-heritage-wildlife — Monuments, temples, forests and wildlife areas: drone rules at protected places

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 49 · Key facts: 30

### Beginner summary
Many of India's most beautiful places — forts, temples, tiger reserves, bird lakes and Himalayan shrines — are protected by laws that have nothing to do with the drone airspace map. The Drone Rules say they apply *in addition to* every other law, so a green zone on the map is only your first check, never a permission slip [S1]. Four other rule-books decide most scenic places: the Archaeological Survey of India (ASI) for national monuments; temple administrations, police and district officials for religious sites; the Wild Life (Protection) Act and forest departments for parks, sanctuaries and tiger reserves; and state governments for pilgrimage routes in yatra season.

For a hobby pilot the honest answer is short: inside an ASI monument, a protected wildlife area, a temple complex or a pilgrimage route in season, there is no realistic route to permission. Permission systems are built for film crews, take weeks to months, and India's standard wildlife-filming terms say aircraft will not be permitted [S4][S14]. Enforcement is real: a ₹1 lakh penalty in Pilibhit Tiger Reserve (Aug 2025), a YouTuber detained at Tirumala (Apr 2025), drones seized at Kedarnath (Apr 2026), a red zone over Puri's Jagannath Temple until 25 Sep 2028, and a High Court drone ban at Jawai, Rajasthan (2026). The famous 100 m and 200 m zones around monuments are building controls, not drone buffers. Where flying *is* lawful, keep away from wildlife: launch at least 100 m away, never drop vertically towards animals, and avoid nests.

### Open questions
1. The text of DGCA's 25 Sep 2025 Puri red-zone notice (exact area, altitude, permission route); DigitalSky could not be checked on 15 Nov 2026.
2. ASI's current fee schedule and lead time for filming at monuments, including whether SAHMAT covers drone flights and whether it replaced the 3-month Form IX rule.
3. Whether flying a drone over a protected monument from outside its limits is a "filming operation" or "misuse" under the AMASR Act; no case found.
4. The penalty for breaching the AMASR Rules (as opposed to s.30 of the Act); the Rules' text could not be opened (ASI circle sites refused connections).
5. Whether ASI's draft visitor code (Jul 2025) has been finalised.
6. State-wise fees and lead times for Chief Wild Life Warden filming permits, and whether any state has ever permitted a private drone flight in a protected area.
7. Whether the WLPA's definition of "hunting" (s.2(16)) covers disturbing the nests or eggs of birds and reptiles, and so could apply to drone disturbance at nests and turtle beaches; the Act's text could not be opened (India Code was unreachable).
8. The commencement date of the Wild Life (Protection) Amendment Act 2022 (assent 19 Dec 2022).
9. Which WLPA section was used for the Pilibhit ₹1 lakh penalty (compounding under s.54 is likely, not confirmed).
10. Who issued Tirupati district's May 2025 drone ban, and whether the Centre acted on TTD's no-flying-zone request.
11. Kedarnath: the permitting office, documents and timeline, and whether the 80 m no-device radius claimed by a travel blog exists [S49].
12. Drone rules at Badrinath, Gangotri, Yamunotri, Hemkund Sahib, Vaishno Devi, Sabarimala, the Golden Temple and the Kumbh melas.
13. Drone-specific rules for reserved forests outside protected areas, for any eco-sensitive zone, and for Odisha's turtle-nesting beaches.
14. The exact wording and drone scope of the 5 Sep 2026 Jawai judgment.
15. The 2026 Amarnath order's device list, exemptions and number (one travel site cites "Order No. 321-HOME of 2026", unverified).
16. Which monuments (for example the Taj Mahal) sit inside red or yellow zones on the airspace map (owned by dossier india-airspace-map-zones).
17. State-protected monuments under state archaeology laws: whether any state regulates drones.


## india-registration-uin-egca — Registering a hobby drone in late 2026: UIN on eGCA, the non-TC suspension, model RPAS, nano and self-built drones

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 41 · Key facts: 30

### Beginner summary
In India a drone is registered much like a car. It gets a Unique Identification Number (UIN), which DGCA's own manual compares to a number plate [S18]. The Drone Rules, 2021 forbid flying any drone without a UIN unless a rule exempts it [S1]. The only exemption written into the Rules (Rule 42) covers research and testing by institutions, recognised start-ups, testing bodies and manufacturers. Rule 48 also lets the Central Government exempt a class of persons by written order, but we found no such order for hobbyists (UNCERTAIN, none found as of Nov 2026) [S1]. The Rules do not exempt hobbyists, and there is no exemption for nano drones of 250 g or less [S1]. Nano and "model" drones are excused from type certification (a model-level safety approval), and nano drones from the pilot certificate and insurance. None of this removes the UIN [S1].

Since 15 July 2025 registration has been on DGCA's eGCA portal, not on DigitalSky [S6]. DigitalSky, now run by the Airports Authority of India, keeps the airspace map and flight-plan approvals [S7][S8].

The big blocker is this. On or about 19 November 2025, DGCA "temporarily suspended" registration of every drone that is not type-certified [S9][S10]. That covers tiny whoops, sub-250 g FPV quads, self-built 5-inch quads and DJI drones, and the notice was still live on 15 November 2026. Only 189 models are type-certified. None is nano and none is a hobby or FPV drone, and only their manufacturer can apply for their UINs [S16][S18].

What this means for you: today an individual has no routine way to register a new hobby drone. Treat registration as an unresolved legal gate, not a form, and check DGCA's drone notices before you buy [S12].

### Open questions
1. When, and on what conditions, will DGCA lift the non-TC suspension? Is there any draft hobby or "model aircraft" registration route? Re-check the DGCA banner and notices monthly. `india-drone-law-watch` tracks the draft Bill.
2. Does DGCA accept the email route from an *individual*, and for a quad assembled in India from imported parts? No public statement or case found. Our web-search budget ran out mid-research, so community reports (Reddit, Team-BHP, Indian FPV groups) of email-route outcomes were **not** searched.
3. What does "In Active" mean in the UIN register, and how many UINs were cancelled under the 12 Aug 2025 notice in total? DGCA has published no count.
4. Is flying a nano drone indoors (for example a tiny whoop at home) an "operation" needing a UIN? There is no indoor exemption in the text, and DGCA has not said.
5. How should one radio used with several quads be handled under Rule 15 and eGCA's one-serial-one-UIN rule? What counts as the "serial number" of an FPV flight controller without one?
6. Does eGCA still require a passport number for individual "Drone Operator" sign-up despite the 2024 amendment?
7. Are transfers (D-3) and parts changes (D-2) processed for existing "EX" UINs during the suspension? What is the fee for the unblocking service?
8. Retail availability and ₹ prices of the seven type-certified micro models for private buyers. Is any Indian-made nano or FPV product sold to individuals with registration support? Not verified, because search was unavailable.
9. Cost and turnaround of an NABL-traceable weighing certificate for a small drone in Indian cities.
10. Is anyone enforcing Rule 14 against nano or hobby drones (fines, seizures for "no UIN")? Hand to `india-police-orders-and-security-areas` and `india-drone-law-in-force`.


## india-spares-repairs-used-market — Spares, repairs, supply risk and the used market in India

- Status: in-review · Last verified: 2026-11-15 · Sources: 59 · Key facts: 30

### Beginner summary
Almost every FPV part is made in China. In India the hard part is usually not what a spare costs but how long you wait for it. If an Indian shop has the part in stock, it reaches you in about 3–7 days. If not, you are importing: roughly 1–3½ weeks by express courier, or 2–8½ weeks by standard post, before Indian customs, Chinese New Year or Diwali delays.

On 15 November 2026 the parts beginners use up fastest were the hardest to find in India: propellers, tiny-whoop motors, frames and canopies, and FPV LiPo batteries. Motors and frames for 5-inch quads were easy to buy. LiPos are the worst case, because several makers will not post batteries to India. So buy a season's worth of propellers, plus your whoop's own frame, canopy and motors, at the same time as the quad itself, and enough batteries for a few months.

China's new export licences, which start on 18 November 2026, cover heavy-lift motors, very large propellers and long-endurance drones, far above hobby FPV sizes. Even so, tighter Chinese customs checks, fewer shipping routes, military demand for the same parts, and rare-earth politics make delays and price rises more likely.

Repairs are mostly do-it-yourself. Manufacturer warranties are short (often 15–30 days), exclude crash damage, and usually mean posting the item to China at your own cost. The used market is small and informal. Never buy used LiPos. With DJI gear, check its activation, the region its warranty belongs to, and whether it can be registered. Most gear loses value quickly; current radios and DJI kit hold value best.

### Open questions
1. **Search-budget gap.** The shared web-search budget was exhausted before this topic began, so discovery relied on navigation and sibling-dossier leads. A follow-up session with search could find: Indian community threads on actual import delivery times; OLX, Facebook and Instagram used-price listings; independent FPV repair shops in Indian cities; and Indian news on defence buying from hobby retailers.
2. **Indian customs clearance time** for courier and postal parcels of FPV parts (days), and how often KYC or valuation queries delay them. This overlaps with india-import-customs.
3. **Cost and duty of an RMA from India.** International courier rates from India to China or Hong Kong for a radio or goggles (lithium battery inside), and how re-import duty applies to repaired goods.
4. **Are FPV flight controllers "autopilots" under China's 7A103.b?** Will Chinese customs hold FC or AIO parcels under Announcement No. 52?
5. **DJI account binding.** Does any DJI FPV product (Avata 2, Goggles 3/N3, O4) bind to the first owner's account in a way a buyer cannot clear without the seller? We found no DJI document; community claims were not reachable.
6. **iFlight battery air post to India.** Does it work in practice, and does Indian customs accept such parcels?
7. **Robu's LiPo subcategories and Zbotic's motor, frame and receiver stock** were not checked (script access limits). Neither was "Drkstore" (Kerala), which a community post mentions.
8. **Indian defence procurement rules on Chinese components** (if any), and whether they shift Indian makers away from Chinese hobby parts, easing or worsening hobby stock.
9. **What exactly the suspended October 2025 Chinese measures (2025 Nos. 55–58, 61, 62) cover**, beyond DroneXL's description as rare-earth curbs. In particular, whether any covers lithium batteries relevant to FPV packs.
10. **Measured resale data:** sold prices for radios, goggles and BNF quads in India after one year.


## india-wireless-wpc — India's radio rules for FPV: licence-free bands, power limits, equipment approval and legal settings

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 56 · Key facts: 30

### Beginner summary
Every FPV drone is a bundle of radio transmitters. Your handheld radio sends stick commands, and the drone's video transmitter (VTX) sends pictures to your goggles. In India these radios fall under the Department of Telecommunications' Wireless Planning and Coordination (WPC) wing, separately from the drone rules. You need no radio licence if every transmitter stays inside a licence-free ("delicensed") band and its limits. For FPV that means 2.4 GHz for control (for example ExpressLRS 2.4 GHz) and 5725–5875 MHz for video.

Gear ships with US or European defaults, so some things must change:
- **900 MHz control is out.** ExpressLRS 915/868 and even its "IN866" setting, and TBS Crossfire, do not meet India's 865–868 MHz conditions.
- **Other video bands are out.** 1.2/1.3 GHz and 3.3 GHz video are not licence-free, and 6 GHz is expressly banned for drones.
- **Power at 5.8 GHz:**
  - 25 mW (radiated) is the clearly lawful power for any video transmitter.
  - Up to 1 W is clearly allowed only for Wi-Fi-type digital systems. Nobody has yet ruled whether FPV systems count.
- **Channels:** use only channels that sit fully inside 5725–5875 MHz.

Since 23 June 2026, possessing radio equipment needs an authorisation or an exemption under the Telecommunications Act 2023; compliant licence-free gear is exempt. Prefer models with an Indian Equipment Type Approval (ETA). An amateur ("ham") licence exists but rarely helps a scenic FPV pilot.

### Open questions
1. Would DoT/WPC treat FPV video links (analog or digital) as "wireless access systems" under G.S.R. 1048(E)? No guidance was found.
2. Does frequency hopping meet G.S.R. 45(E)'s "spread of 10 MHz or higher", and does the rooftop antenna-height clause apply to airborne or handheld transmitters?
3. Which region mode do DJI goggles adopt in India, is 5.1 GHz enabled, and what are DJI's Race-Mode channel frequencies?
4. Do customs ask individuals for an ETA for personal imports of radios and VTXs, and how often? (Not verified; community evidence not gathered because of the exhausted search budget.)
5. Do the FPV radios and VTXs sold by Indian retailers hold ETAs? (Not checked model by model on the Saral Sanchar list.)
6. What band, emission and power specification currently applies to ASOC General and Restricted holders under the 2024 rules? Are FM television (F3F) or digital video permitted?
7. Are the Act's adjudication provisions (ss.31–41) in force, so that Third Schedule penalties can be imposed? Has s.60 (the repeal) commenced? The official FAQ cites the amateur rules as "GSR 657(E)" while the Gazette says G.S.R. 675(E); which is the typo?
8. Has any enforcement action against FPV radio gear in India been reported (2024–2026)?


## learning-curve-timeline — How long it really takes to learn to fly, and why people quit or stay

- Status: in-review · Last verified: 2026-11-15 · Sources: 44 · Key facts: 30

### Beginner summary
There is no single answer to "how long does it take to learn to fly?", but there are honest ranges.

On a DJI goggle drone in its normal, GPS-assisted mode, the drone holds its own position. You can hover and fly gentle circuits in your first session and film a smooth shot within weeks. That speed comes from automation, not skill: DJI's own manuals say full-manual flying is for experienced pilots and must be practised in a simulator first.

On the open-source "acro" route, which most long-term FPV pilots fly, experts suggest 5–20 hours in a simulator before your first real flight. Community reports suggest that most beginners then need dozens to a few hundred short battery packs before they fly smoothly enough for cinematic footage. A realistic plan for a working adult is a 20–30-minute simulator session on most weekdays plus one or two real sessions at the weekend. On that plan, the first scenic flight is typically 6–12 months away. These later figures are our estimates from the sources below, not measurements.

Skills fade slowly: after a few months off, expect to be rusty for a few packs, not to start from zero.

People who quit tend to stop at predictable points: the jump from simulator to real drone, the repair grind, a plateau, or nowhere legal to fly. Each has a known counter-measure. In India, the monsoon and May heat make the simulator and a small indoor whoop your year-round training ground.

### Open questions
1. **First-year drop-out data.** No FPV survey or poll on attrition was found. The web-search budget ran out mid-session, and Reddit, YouTube and some publishers block automated access, so a survey may exist that we could not see. Leads to verify by hand:
   - Tezza, Laesker and Andujar, "The Learning Experience of Becoming a FPV Drone Pilot", HRI '21 Companion (DOI 10.1145/3434074.3447167). Search snippets attribute to it a finding that 89% of surveyed pilots recommend simulators; this is **not opened, so not used**.
   - Tezza and Andujar, HCII 2022 chapter "First-Person View Drones and the FPV Pilot User Experience" (DOI 10.1007/978-3-031-06509-5_28). Snippets report that about 59% learned in angle mode first and that most fly 1–5 h a week; this is **not opened, so not used**.
2. **Joshua Bardwell's own time estimates** in his beginner video series could not be accessed; only his written whoop page was used.
3. **Spaced versus massed practice for motor skills and skill-decay meta-analyses** (Donovan & Radosevich 1999; Shea et al. 2000; Arthur et al. 1998). Their abstracts were blocked. The spacing advice currently rests on sleep consolidation [S22], expert practice [S10] and our reasoning.
4. **India-specific failure modes not quantified:** how often police or bystanders confront hobby pilots; spares lead times; family attitudes; Indian community polls on learning time. These should come from part B, `india-spares-repairs-used-market` and `india-fpv-community-and-getting-help`.
5. **The widely quoted claim that 90% of new guitarists quit in their first year** (attributed to Fender) could not be opened, so it is not used.
6. **Steam achievement denominators.** Whether Steam counts owners or players, and when Liftoff's and DRL's achievements were introduced; both affect how §4.6 should be read.
7. **Rows A3b–A8 and D2–D8 are syntheses.** A small structured poll of Indian learners, run by the project or partner communities, would improve them.
8. **Whether flying after the monsoon or in winter is actually limited by fog or smog in specific cities** belongs to `flying-environment-india`; the overlay in §5 should be updated once that dossier is final.


## motors-props-escs — Motors, propellers and ESCs: how thrust is made, matched and kept healthy

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 17 · Key facts: 24

### Beginner summary
Every FPV drone makes lift the same way: a battery feeds an **ESC** (electronic speed controller), the ESC switches power into the three wires of a **brushless motor** thousands of times a second, and the motor spins a **propeller** that throws air downwards. Three decisions have to agree with each other: the motor (its size and KV), the propeller (diameter, pitch, blades), and the battery voltage (cell count). Get them to agree and the drone is smooth, efficient and cool. Get them wrong and you get hot motors, short flights or burnt parts.

Key ideas for a newcomer:

- **Motor code** such as 2207 is the stator size: 22 mm wide, 7 mm tall. Bigger stator means more torque and more weight.
- **KV** is "rpm per volt with no propeller". It is NOT a quality score. Higher KV is not "better". The right KV falls as battery voltage or propeller size rises. A 5-inch drone typically uses roughly 1600-2100 KV on 6S or 2300-2800 KV on 4S.
- **Prop numbers** such as 5x4.3x3 mean 5 in diameter, 4.3 in pitch, 3 blades. Lower pitch is usually smoother and more efficient; higher pitch loads the motor more.
- **Thrust tables** are measured on a stand, not in flying air, so treat them as a way to compare, not as a promise.
- **ESC**: the amp rating is a ceiling, not what the motors will draw. Most builds today use a 4-in-1 ESC board on the flight controller stack.
- **ESC firmware**: BLHeli_32 stopped being developed in June 2024. Today's choices are **Bluejay** (for older-style BLHeli_S ESCs) and **AM32** (for 32-bit ESCs). A beginner should buy an ESC that already has the firmware it needs and not flash it.
- **Check your motor screws.** Too-long screws can touch the motor windings and wreck the motor.

### Open questions
- Current AM32 supported-hardware list and whether Hobbywing XRotor and other 4-in-1s ship AM32 as standard in 2026 (only the Oscar Liang product list was read).
- Whether Bluejay and AM32 have known beginner-relevant bugs as of late 2026 (no recent review read).
- Official Betaflight documentation on bidirectional DShot and RPM filter (the docs page we tried returned 404; we relied on a Betaflight developer's blog [S9] and Oscar Liang [S8]).
- Indian retail availability and INR prices for 2806.5/7 in motors, 1204/1404 motors, 3-blade and 2-blade 5 in props, and AM32-ready ESCs; Robocraze price not captured. Robu.in and other pages returned 403.
- Manufacturer thrust tables were not opened in this pass; no manufacturer spec sheet is cited for specific thrust or current figures.
- ESC failure statistics (which modes are most common) were not found; failure modes above are from guidance, not data.
- Exact power-draw margin to leave on ESC rating: no source gives a number.


## mountain-and-long-range-flying — Mountain surfing and longer flights for scenic FPV: technique, links, failsafe and limits

- Status: in-review · Last verified: 2026-11-15 · Sources: 42 · Key facts: 30

### Beginner summary
"Mountain surfing" means flying close along a mountainside: diving down slopes, skimming ridgelines and following the shape of the land. "Longer flights" means pushing farther from where you stand. Both are where FPV drones are most often lost, so they come after you have mastered the basics. A leading FPV educator says that if you are new to FPV, you are probably not ready for long-range flying [S34].

Three ideas carry most of the safety. First, radio needs a clear line of sight. A ridge between you and the drone cuts video and control, so stay on your side of every ridge, launch from high ground and climb when the picture breaks up [S1][S34]. Second, your drone measures height from where it took off, not from the ground beneath it. A return-to-home altitude must therefore clear the highest ground on the way back, counted from the launch point [S1][S8][S14]. Third, thin air and cold shrink your margins. At 4,000 m the air is about two-thirds as dense as at sea level, cold batteries sag, and the climb back up uses battery you must keep in reserve [S19][S14][S34].

Near India's borders, satellite navigation can be jammed or faked, so automatic return cannot be trusted there [S32][S33]. Your body matters too: rest at least 48 hours after flying into Leh, keep your hands warm and protect your eyes from snow glare [S22][S24][S26]. In India, hobby flying stays in sight and below 400 ft [S20].

### Open questions
1. **Mountain-specific creator material (videos and articles) and Indian community experience were not surveyed.** The shared web-search budget for this session ran out before searching began; sources were found by navigating official sites, sitemaps and URLs recorded in sibling dossiers. A follow-up session should search for established mountain-FPV tutorials (e.g., by Joshua Bardwell and other long-standing creators) and Indian pilots' experience in Ladakh, Spiti and Uttarakhand (Tier C, labelled).
2. **How the 400 ft limit is measured over sloping ground** (above the ground below, or above take-off): owned by india-airspace-map-zones; not defined in the Drone Rules text [S20].
3. **Real flight-time loss at 3,000–5,000 m for FPV quads and DJI goggle drones.** No measured data was found; table 4.4 is ideal theory. Reconcile with flying-environment-india.
4. **Behaviour of Betaflight 2026.6's forward-pitch heading recovery near terrain** (inferred from source code [S3]); no field reports found.
5. **INAV 10.0 final release and the status of its experimental terrain-height feature** (stable planned for December 2026) [S9][S10].
6. **Practical VLOS distances for small FPV quads against mountain backgrounds.** No measured visual-detection study was opened. India defines no distance; the UK test is orientation-based [S42].
7. **A peer-reviewed or institutional figure for the hand or finger temperature at which stick dexterity degrades.** Only occupational glove thresholds (CCOHS) and practitioner advice were found [S29][S35].
8. **Whether the reported GNSS interference near Amritsar and Jammu** (Ministry of Civil Aviation figures) and any Himalayan border interference are officially documented: owned by gps-failsafe-recovery, unresolved there.
9. **DJI behaviour under spoofed (rather than weak) GNSS** is undocumented in the manuals opened [S14][S15].
10. **Leh town's official altitude.** District pages give inconsistent ranges for the district (2,300–5,000 m in prose; 2,900–5,900 m in the table) [S22].
11. **The reported border belt (about 25 km) treated as red zone**: not verified here; owned by destination-atlas-himalaya and india-airspace-map-zones.
12. **Whether ArduPilot's terrain-relative RTL will become recommended**, and whether Betaflight will add terrain data: no roadmap was found.


## quadcopter-flight-physics — How a quad flies and stays stable: thrust, tilt, momentum and the control loop

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 20 · Key facts: 26

### Beginner summary
A quad has four propellers fixed to the frame. They cannot swivel, and nothing on the frame steers like a rudder. Every movement comes from making some motors spin faster than others. All four faster: the quad climbs. Two on one side faster: it tilts toward the slower side. Because the thrust always points "up" relative to the frame, tilting the frame points the thrust partly sideways, and that is how the quad moves. To turn (yaw), the two clockwise props and the two counter-clockwise props are given slightly different speeds, which uses the reaction torque of the spinning props.

Once tilted, the quad is a heavy object in motion. It does not stop when you centre the sticks; it keeps sliding until drag or a tilt the other way slows it down.

A quad is also unstable. Left alone it would tumble within a fraction of a second. So a small computer (the flight controller) reads a gyro thousands of times a second, compares what the quad is doing with what your stick asks, and adjusts motor speeds. That loop is the PID controller. P pushes against the current error, I removes a steady drift, D damps fast motion. In Acro (rate) mode your stick sets a rotation speed and the quad holds whatever angle you leave it at; in Angle mode your stick sets a tilt angle and the quad levels itself.

Two practical rules: more thrust than weight means more agility but also more twitchiness, and bent props, loose parts or vibration must be fixed before you touch any tuning number.

### Open questions
- Current Betaflight default PID loop and gyro rates (the looptime article is about 2019) and the current default Angle-mode limit (45 degrees came from a vendor blog snippet I did not open).
- Typical hover throttle per class (whoop, 5-inch, 7-inch, cinewhoop): no sourced table found; only one measured example [S1].
- Whether vortex ring state occurs in small multirotors: a search summary of an ArduPilot forum thread says it does not; I opened the thread page but the text came back almost empty, so this is not verified.
- Measured lift gain in ground effect for 5-inch FPV quads: not found.
- The Brian Douglas video content was not watched.
- Full class-by-class weights from [S4] were only partly read.


## radio-control-link-and-transmitters — The radio link and your transmitter: ExpressLRS, versions, failsafe, choosing a radio and EdgeTX

- Status: in-review · Last verified: 2026-11-15 · Sources: 74 · Key facts: 30

### Beginner summary
Your radio (the hand-held transmitter) is the FPV item you will keep longest: it flies your simulator, your first whoop and every quad after it. In November 2026 the default control link is ExpressLRS (ELRS), an open-source, fast, long-range system that many brands make hardware for. Buy a radio that has a built-in ELRS 2.4 GHz module and runs EdgeTX, the free radio operating system, on a model that EdgeTX still supports in its current 2.12 series.

ELRS has two live generations. Version 4 (February 2026; 4.1 in July 2026) cannot talk to version 3 at all, so your radio and every receiver must share a major version. Many tiny whoops have the receiver built into the flight controller (an "SPI" receiver). These speak version 3 unless the flight controller is re-flashed with Betaflight 2026.6.1 or later using a special ELRSV4 option.

In flight, watch two numbers: RSSI (signal loudness, in dBm) and LQ (the share of control packets arriving, in %). LQ stays near 100% and then collapses suddenly; RSSI warns earlier. Start heading back when RSSI is within about 15 dB of your packet rate's limit; turn back at once at 10 dB (−98 dBm at 250 Hz) or when LQ drops below about 70%.

Default picks in India (15 Nov 2026): RadioMaster Pocket ELRS (about ₹10,600), Boxer ELRS (about ₹25,200) or Zorro ELRS (about ₹15,500). Avoid toy, legacy-protocol and end-of-support radios, even when cheaper.

### Open questions
1. Which ELRS major version (3.6.x or 4.x) BNF whoops and radios currently in Indian stock ship with, model by model, was not verified (relevant to beginner-products-2026 and ecosystem-compatibility-lock-in).
2. Indian prices and availability at Robu.in (blocked by a bot-check page) and Amazon.in (not checked) are unknown; the Pocket's ₹ price rests on one retailer.
3. Whether the TX15, T8L or GX10 are sold by any Indian retailer, and at what ₹ price, is unknown.
4. Whether BetaFPV will offer ELRS 4 firmware for the LiteRadio 4 is unknown.
5. When (or whether) a Betaflight 2025.12.x release will include the merged ELRS 4 SPI back-port is unknown.
6. The actual EdgeTX 3.0 release date is unknown (milestone 20 Dec 2026).
7. Legality in India of 2.4 GHz power levels, the IN866 domain, FCC versus EU-LBT firmware, and equipment approval for imported radios was not researched (owned by india-wireless-wpc and india-import-customs).
8. The factory default *packet rate* of new ELRS 4.x modules was not verified (default *power* levels were, from ELRS hardware files).
9. The FlySky FS-i6's gimbal type and the TX12 Mark II's battery and bay details were not verified in this session.
10. Video tutorials (for example Joshua Bardwell's ELRS and radio videos) were not assessed: the shared web-search budget was exhausted during this session, so only directly known first-party URLs and sitemaps could be opened.
11. No Indian-climate field data on transmitter-module overheating were found; only a manufacturer caution (BetaFPV, at 500 mW) exists.


## rates-stick-modes-angle-vs-acro — Stick modes, rates and expo, and the angle-vs-acro decision

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 21 · Key facts: 19

### Beginner summary
Your radio has two sticks, and a "stick mode" decides which stick does what. Mode 2 puts throttle (up/down) and yaw (turn left/right) on the left stick, and pitch (forward/back) and roll (tilt left/right) on the right stick. It is the factory default on nearly all modern FPV radios, simulators and tutorials, so pick Mode 2 and never think about it again [S13][S14].

"Rates" are how your stick movement becomes rotation speed. In Betaflight (the firmware on almost every FPV quad) the default system is called Actual rates. It has three numbers: Center Sensitivity (how fast the quad turns for small stick movements, in degrees per second), Max Rate (turn speed at full stick), and Expo (how much to soften the middle of the stick) [S1][S6]. Betaflight's own factory setting is 70 / 670 / 0 [S7]. For a beginner, the single best rule is to use the same rates in the simulator and on the real quad, and not to fiddle with them in your first hours [S1][S2].

Angle mode makes the quad level itself when you let go of the sticks. Acro mode (also called Rate mode) does not: the quad keeps whatever tilt you gave it. Almost every expert says Acro is where you must end up. They disagree on whether you should start in Angle. There is no controlled study; it is expert opinion and community experience, and I present both sides in section 3. My recommended path for a scenic-flying learner: learn in a simulator in Acro (with Angle as a safety switch), take your first real flights on a small, cheap 1S whoop, and practise a little line-of-sight hovering, but only a little.

### Open questions
- **Joshua Bardwell's** position on Angle versus Acro: search found only secondhand mentions (a forum summary and a reader comment, not opened). Needs his own video or article.
- **Which current simulators accept Actual rates directly** (Liftoff, Uncrashed, VelociDrone, DRL): not verified from official sources; only an older community report and the VelociDrone manual's Betaflight option were opened.
- **How to change stick mode on EdgeTX radios** (menu path): not verified.
- **Controlled studies** of Angle-first learning: search found none; the manned-aviation transfer-of-training papers were not opened.
- **Cinematic numbers beyond Oscar Liang:** other guides gave different ranges (expo 0.4-0.55; max 200-500 deg/s) but I did not open those pages.
- **Default values in the latest tagged Betaflight release** (2026.6.2): I checked the development source, not the tag.
- **Time to learn Acro:** no evidence beyond anecdotes.


## reference-builds-2026 — Reference first builds with ₹ parts lists (November 2026)

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 24 · Key facts: 27

### Beginner summary
This dossier gives three worked first-build parts lists, priced in rupees on 15 November 2026 from Indian shops that were open to us (TujoRC, FPV Guru, Robocraze, Indian Robo Store).

- **Build A, 5-inch analog freestyle.** Parts in India cost about ₹29,800 with one battery, or about ₹34,500 with a second battery and spare props. The drone weighs roughly 550 g with a battery.
- **Build B, 5-inch digital (DJI O4 Air Unit Pro) for scenic flying.** Parts cost about ₹57,200 with two batteries. It weighs roughly 575 g.
- **Build C, 3.5-inch digital cinewhoop.** This is an outline, not a verified list. We could not confirm a stack and motors for it at Indian shops. It lands at about ₹48,000 (O4 Wide) to ₹58,500 (O4 Pro) for parts, and about 500 g or more with a battery.

Both 5-inch builds are "micro" drones under India's weight classes (more than 250 g, up to 2 kg), not "nano" (250 g or less) [S21].

The drone is only part of the bill. A first-time learner also needs a radio (₹7,504–10,559), goggles, a charger, a tool kit and a simulator. Realistic all-in totals are **about ₹59,000–74,000 for A** and **about ₹1.16–1.32 lakh for B**, before spares. Goggles are the big swing: ₹11,499 for analog against ₹41,000–48,000 for DJI digital.

Importing rarely wins. The $256 branded 5-inch list from Oscar Liang costs about ₹32,600 landed, against about ₹29,800 in India for a comparable list [S1]. The 5-inch is a smaller bill than it looks, but the "$100 build" is gone: Oscar Liang's cheapest list is now $170.66 [S1].

### Open questions
1. Is there a priced, verified motor/ESC/FC set for a 3.5-inch Bee35 in Indian stock?
2. Can a light 3-inch analog frame be bought in India?
3. What do the VTX, camera, receiver and props actually weigh?
4. The Pocket price at Robocraze (re-check).
5. Do Quadkart, Robu and Zbotic stock the same parts at lower prices (they blocked automated reading)?


## rf-antennas-fundamentals — Radio intuition for pilots: line of sight, frequency, power, polarisation and interference

- Status: draft-v1 (unreviewed) · Last verified: 2026-11-15 · Sources: 20 · Key facts: 23

### Beginner summary
Your quad talks to you over radio, and radio behaves like light that you cannot see. Video at 5.8 GHz travels in a nearly straight line and is stopped or smeared by anything solid: a ridge, a tree line, a building, even your own body between the antenna and the quad. Control links on lower frequencies (868/915 MHz, 2.4 GHz) bend and leak around obstacles a bit better, so they usually outlast the video. [S5][S17]

Signal strength is counted in decibels (dB). Every 3 dB doubles or halves the power, and every 6 dB doubles or halves the free-space range. So doubling transmitter power buys only about 1.41 times the range, and quadrupling it buys 2 times. [S1] Antennas, placement and a clear path are worth far more than extra watts. [S3][S17]

The most important idea for scenic flying: a link does not fade gently behind an obstacle. Receivers decode perfectly until the signal falls just below a threshold, and then they fail fast. [S16] A ridge edge can add roughly 6 dB at the instant it touches your line of sight and 15-25 dB a few metres deeper in its shadow (our calculation from the standard knife-edge model, section 4). That is why the margin you keep must be a margin against terrain, not against distance.

Match antenna polarisation (RHCP with RHCP, LHCP with LHCP), keep antenna tips and carbon fibre out of the signal path, check connectors and coax after every crash, and test range in steps on the ground and in the air before trusting a link. [S3][S7][S6]

### Open questions
- No measured source for urban Wi-Fi load or power-line noise against FPV links, and no India measurements.
- No controlled test of digital video failure behaviour (freeze vs artifacts) per system.
- The ITU single-knife-edge approximation in the widget spec was written from memory and must be checked against an opened source (ITU-R P.526) before the widget is built; the table of J(v) values is from our own numeric integration of the standard Fresnel integral and agrees with the textbook values 6 dB at v = 0 and about 20 dB near v = 2.4.
- How far a small FPV quad is visible in Indian conditions (haze, bright skies) has no opened source; the arc-minute estimate is ours.
- A pilot-friendly measurement of RSSI change when a bad or damaged antenna is fitted would improve the checklist; we only found a single community anecdote.
- How much extra loss leafy (monsoon) trees add at 5.8 GHz and 2.4 GHz has no opened source.
- ELRS official bench-test page was not opened (the URL we tried returned 404); do not cite the official procedure until it is found.


## simulators — Simulators on Indian hardware, plus a practice curriculum

- Status: in-review · Last verified: 2026-11-15 · Sources: 68 · Key facts: 30

### Beginner summary
An FPV simulator ("sim") is a computer or phone program that lets you fly a virtual drone, ideally
with the same hand-held radio you will later use on a real one. It is the cheapest place to crash,
which is why expert guides tell beginners to start there [S52][S56][S59].

As of 15 November 2026 the best-supported choices are Liftoff (₹899 on Steam India), Uncrashed
(₹690), TRYP FPV (₹770, still unfinished "Early Access"), VelociDrone (sold directly for £16.99,
about ₹2,100), the free FPV.SkyDive, and two newcomers: The Zone (₹650) and the free,
browser-based WebFPV [S11][S22][S24][S32][S27][S31][S38]. Steam's Indian prices already include
GST and are roughly half the US prices [S44][S11][S46].

Your computer matters more than reviews. Liftoff now needs a gaming graphics card on Windows and
does not support Intel "integrated" graphics (graphics built into the processor rather than a
separate card). VelociDrone, The Zone and WebFPV are designed to run without a separate card
[S11][S32][S31][S40]. On a phone, VelociDrone Mobile (₹799–₹850) and FPV.SkyDive (free) are the
realistic choices [S36][S37][S42].

Connect your radio with a USB cable and choose "Joystick" [S48][S52]. A game controller is fine
for a first taste, not for real training [S17][S52]. DJI stopped maintaining its FPV simulator,
DJI Virtual Flight, on 21 March 2024; its newer DJI Simulator app is for camera drones only
[S1][S3][S4].

Simulator hours do not convert one-to-one into real skill [S52]. Decide when you are ready with
pass criteria, not hours.

### Open questions
1. Must a DJI FPV Remote Controller 2 or 3 be linked or activated to an aircraft before it works as
   a PC game controller? (Liftoff says the original DJI FPV controller must be [S17].)
2. When did DJI first publish the Android APK of DJI Simulator, and will the app reach Google Play or
   add goggle drones (Avata 2, Avata 360, Neo 2)? [S3]
3. What frame rates do VelociDrone, The Zone, WebFPV and FPV.SkyDive actually reach on Intel UHD,
   Iris Xe and AMD Radeon integrated graphics? Not measured here.
4. Does ExpressLRS 4.x keep the Wi-Fi joystick connection VelociDrone documents for ExpressLRS 3.4
   (needed by iPhone users)? [S34]
5. Is there a controlled study of human FPV simulator-to-real transfer? None was located; this
   session's web-search budget ran out early, so a targeted literature search is still needed.
6. Is DRL Simulator permanently dead, or will its servers return? [S52][S30]
7. What do Tiny Whoop GO and FPV.SkyDive (iOS) cost in India now? Neither could be verified.
8. Which payment methods does Steam accept in India, and do Indian card issuers add cross-border
   fees to Steam's rupee transactions? Not verified.
9. Will WebFPV's Steam build launch in November 2026, and how will it perform? [S40]
10. What does the "Virtual Flight" feature inside the DJI Store app cover? [S10]


## size-weight-performance-ladder — Tiny to huge: weights, flight times, ranges and speeds across all drones

- Status: in-review · Last verified: 2026-11-15 · Sources: 94 · Key facts: 30

### Beginner summary
Drones span about five orders of magnitude in weight. At the light end are toy drones and military
nano-drones of 70–80 g, and FPV "tiny whoops" that weigh about 35–60 g ready to fly. In the middle are
palm drones (135–160 g), the 249 g class of folding camera drones, goggle drones (377–455 g), 5-inch FPV
quads (about 0.7–0.9 kg with an action camera) and professional camera drones (1–4.3 kg). At the heavy
end are 10–25 kg enterprise and long-endurance machines, 95 kg delivery drones, crop sprayers with a
maximum take-off weight of up to 175 kg, and military aircraft of 5.7 tonnes.

Flight time does not simply grow with size. Battery-powered multirotors fly for about 3–6 minutes when
an FPV quad is flown hard, and about 20–60 minutes when a camera or enterprise drone is flown gently.
Heavy loaded multirotors manage only 10–20 minutes. Petrol hybrids reach about 5 hours and winged
military drones 40 hours. The number on the box is a best case measured in still air, so expect less.

The "range" on a spec sheet (10–40 km of radio range) says nothing about how far you may fly. Indian
recreational pilots must keep the drone in sight and, in green zones, below 400 ft. India sorts every
drone by maximum all-up weight including payload: nano up to 250 g, micro up to 2 kg, small up to
25 kg, medium up to 150 kg and large above that. Treat 250 g as a design target, not a safe harbour:
batteries, guards and cameras push the same drone over it, and the UK already sets a rule at 100 g.

### Open questions
1. What is the Agras T100's hover or flight time at full load? DJI does not publish it on the spec
   page [S35].
2. What are the Marut AG 365's MTOW and DGCA category, and those of other Indian 10–16 L Kisan drones?
   The makers do not publish MTOW, and the DGCA type-certificate list was not reachable in this
   session.
3. Does DGCA classify a consumer drone sold with two battery sizes by the configuration actually
   flown or by the maker's maximum take-off weight (Lito X1 340 g; Mini 5 Pro with Plus about 296 g)?
   For `india-legal-status-matrix`.
4. Does Guinness confirm the 4 h 21 min 39 s electric-multirotor endurance record? It was not found on
   the Guinness site; only DroneXL was opened [S73].
5. Indian retail prices and availability of BNF tiny whoops (Meteor65/75) in November 2026 were not
   verified. This is for `beginner-products-2026` and `india-prices-taxes-landed-cost`.
6. Independent real-world flight times are missing for the Avata 2, Mavic 4 Pro, Inspire 3,
   Matrice 400, the 7-inch and cinelifter quads, and the Lito (one review was blocked).
7. What do Zipline's delivery drones weigh? Zipline publishes speed and range but no weight [S53].
8. Is there a Tier A source giving VLOS visibility distance as a function of drone size? Only EASA's
   qualitative statement was found [S11].
9. India's own MALE programmes and procurement numbers were not researched (out of scope, and sources
   were not opened). Indian-made VTOL mapping drones (for example ideaForge) also lack verified specs,
   because their site did not render.
10. A cricket-ball KE comparison for teaching needs the ball's mass from MCC Law 4. The source site
    was unreachable this session.
11. No pure-petrol unmanned aircraft (for example Yamaha's crop-spraying helicopters) could be verified
    for the power-source list, because Yamaha's product page returned "404 Not found". Petrol appears
    here only in a hybrid (Skyfront), a ground generator (Agras T100) and turboprop fuel (MQ-9B).


## skill-ladder-and-practice-plan — The first 30 flights and the skill ladder: drills, readiness gates and where to practise

- Status: in-review · Last verified: 2026-11-15 · Sources: 49 · Key facts: 30

### Beginner summary
Learning to fly FPV works like learning to drive: you climb one step at a time, and move up only when you can prove the step below. This dossier turns that idea into a ladder of drills, each with a pass test you can check yourself, for example "five figure-eights in a row, in both directions, without touching down". The drills come from expert guides and flying-club rules. The pass thresholds are our proposal, because no official standard exists.

The ladder runs from the simulator to line-of-sight basics, then first goggle flights on a tiny ducted "whoop", precise acro control, emergency drills (disarm, flip-over, video loss, landing by eye), a bigger quad outdoors, GPS rescue, a scenic site and finally the mountains. Every step up has a readiness gate with a safety reason.

India adds two hard facts. The first is the law. Every drone, even a 26 g whoop, needs a registration number (UIN) under Rule 14. There is no indoor exemption, and since November 2025 DGCA has suspended registration of drones without a type certificate. So, as of 15 November 2026, the simulator is the only practice that raises no legal question. The second is the map. Most land near big-city centres is red or yellow airspace, and Mumbai's police ban drone flying across the city by order. Weekly practice therefore means simulator and skills work during the week, plus planned trips to verified green-zone land, with the landowner's permission, once outdoor flying is lawful for you.

### Open questions
1. Does DGCA treat flying a nano drone inside a private home as an "operation" that needs a UIN? No clarification, FAQ or enforcement case was found (§3.5).
2. Do broadly worded city orders, such as Mumbai's ban on "flying activities of drone", apply inside private homes and halls? Untested [S8].
3. What is the Tier A legal basis for a housing society's control of terraces (RERA's definition of common areas, state apartment-ownership laws, model bye-laws)? Not opened in this session; also open in `india-insurance-liability-privacy`.
4. Do Indian indoor sports venues (badminton halls, futsal and box-cricket cages) rent space to drone hobbyists, and on what terms? Not verified; open-web search was unavailable.
5. Are there Indian club fields or RPTO training grounds where hobbyists may practise lawfully? Not researched; belongs partly to `india-fpv-community-and-getting-help`.
6. How strongly do ceiling-fan downdrafts and AC drafts affect a 25–35 g whoop? No measurements found; the guidance in §4.10 is precautionary.
7. Are there published wind limits for 65 mm and 75 mm whoops? None were found. The "light breeze of about 3 m/s" in gate G2 is a proposal. For comparison, DJI rates the 377 g Avata 2 at 10.7 m/s (Level 5) [S48].
8. What do injury data say about ducted whoop propellers and eyes? Not found; open-web search was unavailable. AMA's safety-glasses recommendation [S39] is the only source used.
9. Kite-season hazards (strings, festival dates) for terrace flying in Indian cities were not sourced beyond Oscar Liang's general mention of kites as obstacles [S27].
10. The pass thresholds in §4.1 have not been validated with learners; whether they are too hard or too easy is unknown.


## travel-with-gear-and-batteries — Travelling with FPV gear: flights, trains, road trips, and taking your drone abroad and back

- Status: v1-checked · Last verified: 2026-11-15 · Sources: 44 · Key facts: 28

### Beginner summary
Every FPV trip is also a dangerous-goods trip, because lithium batteries can catch fire. The flight rule is the same almost everywhere: spare lithium batteries and power banks travel only in your cabin bag, never in checked baggage, with each battery's contacts covered so it cannot short-circuit. What counts is each battery's energy in watt-hours (Wh = volts × amp-hours). Up to 100 Wh needs no permission; 100–160 Wh needs the airline's approval, with two spares at most; above 160 Wh is not allowed as baggage at all. Almost every FPV pack is far below 100 Wh: a 6S 1,300 mAh LiPo is about 29 Wh.

India adds three things. First, DGCA bars using or charging power banks during a flight and storing power banks or spare batteries in overhead bins, and since October 2026 one model (MOBIKINS MK-PB-04) is banned outright. Second, India's airport-security list (BCAS) allows each person only **two spare batteries** and says drones go in the hold, without batteries. Airlines apply this differently, so confirm before you fly. Third, India prohibits importing complete drones. If you take your own drone abroad, get a customs **Export Certificate** before you leave (CBIC calls it "advisable", and it is what lets you bring the drone back duty-free) and declare the drone at the **Red Channel** when you return. Even then, getting it back in is not guaranteed. Trains, buses, ferries and pilgrimage helicopters publish no clear lithium rules. Keep your packs with you, at storage charge, in a protective container.

### Open questions
1. **BCAS's current list.** BCAS's website (permitted-prohibited API) returned server errors on 15 Nov 2026. Is the 2023 list [S11] still the version in force, and is there a newer AvSec order on lithium batteries or drones?
2. **Two spares plus what?** How do CISF screeners apply "batteries emptied from their electronic device" to FPV packs, and can airline approval raise the BCAS count? No community reports could be gathered (search quota exhausted), so travellers' experiences are unknown.
3. **Re-import of drones.** Does customs routinely clear an Indian-bought drone covered by a CBD-III Export Certificate, or detain it under the DGFT prohibition? Is there a CBIC instruction or case law?
4. **The MOBIKINS order.** Order number, date and exact text (not found on DGCA's announcement pages). The Times of India report cited by Business Standard was not opened.
5. **The May 2026 review outcome.** Did DGCA issue any later instruction (e.g., a power-bank count or Wh cap) not yet visible on its circulars page?
6. **Railways.** Which instrument "prescribes" dangerous goods under s.67, and does it cover lithium batteries in passengers' personal luggage? Has any zone issued an advisory after the October 2026 Mumbai fire?
7. **Leh and Srinagar.** Do these airports apply extra checks on drones or batteries? Is the Leh district order of 8 May 2025 still in force (owned by destination-atlas-himalaya and india-police-orders-and-security-areas)?
8. **Export policy.** Does taking a hobby drone out of India need any export authorisation? FTP para 2.45 allows bona fide personal baggage except items restricted for export [S27]; the ITC(HS) export entry for drones was not checked.
9. **Alliance Air, Akasa Air and Air India Express on drones and battery counts beyond power banks.** Akasa refers restricted items to its Conditions of Carriage, which was not read.
10. **Vaishno Devi helicopter baggage allowance.** Not found on the shrine board's pages checked.
11. **Gulf and other foreign carriers.** Many friends fly to India via Gulf hubs. Those airlines' own power-bank and spare-battery rules were not checked (only IATA, the FAA and Singapore departures as reported by Air India).


## troubleshooting-and-tuning-basics — Troubleshooting by symptom, and how much tuning a beginner needs

- Status: in-review · Last verified: 2026-11-15 · Sources: 73 · Key facts: 30

### Beginner summary
Most "my drone won't fly" problems are not broken parts. They are a switch in the wrong position, a propeller on the wrong motor, a wire on the wrong pad, or a setting changed by a firmware update. Betaflight, the flight software on most FPV quads, helps you find them. The on-screen display (OSD) and the app's Setup tab name the reason a quad will not arm, and typing `status` in the app's command line prints a health report. The Receiver and Motors tabs show whether sticks and motors respond. Beeps are codes, and a cheap multimeter finds short circuits before you plug in a battery. Check the most common, cheapest cause first, change one thing at a time, and take the propellers off before testing motors.

A beginner rarely needs to tune. Bind-and-fly quads ship with a working tune, and Betaflight's defaults fly well on most quads of 5 inches and smaller. Shaking and hot motors usually come from a bent prop, a loose screw or a worn motor, which no setting fixes. If you change the tune, save a backup, then use a preset for your firmware version or move the simplified sliders one notch at a time. Blackbox logging and Betaflight 2026.6's experimental Autotune can wait.

In India, spares can take weeks to arrive, so a correct diagnosis saves money and flying days. When stuck, ask for help with your versions, a `diff all`, photos and a video clip.

### Open questions
1. Does the Autotune "Apply zeroed the pitch gains" behaviour from a July 2026 pre-release test still occur in 2026.6.1 or 2026.6.2? Not verified [S57].
2. Which commands does "Submit Support Data" run (the list is fetched from Betaflight's build server at run time), and how long is the data kept? Not verified [S13].
3. AM32 start-up and fault beep meanings: no official table was found in the AM32 wiki.
4. Where has PIDtoolbox gone? Its GitHub repository returned HTTP 404 on 15 Nov 2026, and no replacement link was verified.
5. Which tune presets does the app actually list for 2026.6, given that the repository index was last regenerated in June 2026?
6. Unmanned Tech's statistics: method, sample and time window not published.
7. No Indian repair shop's published fault list was found. Web search was unavailable this session, and a targeted search could change this.
8. Common Indian budget kits that use non-ELRS receivers (e.g. FlySky iBUS) were not researched; their no-stick-response steps differ.
9. Will BetaFPV withdraw its "don't flash official Betaflight" note for the Air65 II now that 2026.6 supports two of the substitute IMUs?
10. Betaflight 2026.12: what will change in the app tabs, Autotune and arming flags? Re-check this dossier when it ships.
11. Walksnail regional channel sets (FCC versus CE) as a cause of "no link" were not verified here: the manual URL used elsewhere now serves a one-page quick-start.
12. Free tuning videos by Joshua Bardwell and Chris Rosser from 2025–2026 were not opened, because they could not be found without search; they may deserve link verdicts.
