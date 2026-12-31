# The drone map: definitions, classification axes and where FPV sits

- **Topic ID:** drone-taxonomy
- **Part:** A. The drone landscape
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

> Fast-track v1. Seventeen sources were opened (listed in section 11). Where a claim rests on a page I did not open, it is placed in section 10 (Open questions) and is not cited. The "axes" framework in section 3 is my own synthesis of the cited material, and is labelled as such.

## 1. Beginner summary

"How many types of drones are there?" has no single honest number: it depends on which question you ask about the drone. Ask "what shape is it?" and you get about four or five airframe families (multirotor, helicopter-style, fixed-wing, VTOL hybrid, plus exotics). Ask "how heavy is it?" and India's Drone Rules 2021 give exactly five weight classes: nano, micro, small, medium, large [S1]. Ask "how does the pilot see?" or "who is flying?" and you get different, smaller sets of answers. The classes on each axis are independent, so one drone has one answer per axis.

The word "drone" is an everyday word. India's Drone Rules 2021 define it simply as an "unmanned aircraft system" [S1]. ICAO, the international aviation body, prefers "unmanned aircraft" and, for a piloted-from-the-ground aircraft, "remotely piloted aircraft system" (RPAS) [S5].

FPV (first-person view) is not an airframe. It is mostly a way of seeing (live video to goggles) combined with a way of controlling (manual "acro" flying, no computer holding the drone level). In practice the FPV hobby is also a culture of building and tuning your own quadcopters. Most FPV drones are multirotors, and that is why this site's main map is the multirotor one [S8][S9]. Since 2025 there are also hybrid products: camera drones you can fly through goggles [S11][S13]. This dossier gives the vocabulary, the axes, the airframe families, a "you are here" map, and a dated timeline so the learner can tell when a piece of advice was written.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | India's Drone Rules 2021 define "drone" | "an unmanned aircraft system" | VERIFIED | [S1] | 2026-11 |
| K2 | Rules define an unmanned aircraft system (UAS) | "an aircraft that can operate autonomously or can be operated remotely without a pilot on board" | VERIFIED | [S1] | 2026-11 |
| K3 | Rules define a remotely piloted aircraft system (RPAS) | a remotely piloted aircraft, its remote pilot station, the command-and-control links and other components in the type design | VERIFIED | [S1] | 2026-11 |
| K4 | Rules define a "model RPAS" | RPAS with all-up weight not exceeding 25 kg, used only for educational, research, design, testing or recreational purposes, flown within visual line of sight | VERIFIED | [S1] | 2026-11 |
| K5 | India's legal airframe categories (Rule 4) | 3: aeroplane, rotorcraft, hybrid UAS; each sub-divided into RPAS, model RPAS, autonomous UAS | VERIFIED | [S1] | 2026-11 |
| K6 | India's weight classes (Rule 5), by maximum all-up weight including payload | Nano ≤ 250 g; Micro > 250 g to 2 kg; Small > 2 to 25 kg; Medium > 25 to 150 kg; Large > 150 kg | VERIFIED | [S1] | 2026-11 |
| K7 | Drone Rules apply to drones up to what weight | Up to 500 kg. Above 500 kg the older Aircraft Rules, 1937 apply instead (Rule 2(2)). The earlier UAS Rules 2021 stopped at 300 kg | VERIFIED (500 kg and Rule 2(2)); the 300 kg figure is from a secondary source | [S1][S6][S2] | 2026-11 |
| K8 | Drone Rules 2021 date | Notified and in force 25 Aug 2021 (Rule 1: in force on the date of Gazette publication); they replaced the UAS Rules 2021 of 12 Mar 2021 | VERIFIED for 25 Aug 2021; the March 2021 date is from a secondary source | [S1][S7][S2] | 2021-08 |
| K9 | Rules text I opened has been amended | Three amendments: 11 Feb 2022 (abolished the drone pilot licence; a Remote Pilot Certificate from an authorised training school is enough), 27 Sep 2023 (GSR 715(E); passport no longer mandatory in Form D-4) and 21 Aug 2024 (passport no longer mandatory in Forms D-2 and D-3). Rule 5 weight bands in K6 are from the 2021 text; none of the listed amendments mentions them | PROBABLE (no amendment to Rule 5 is listed, but the amendment texts were not all read) | [S7][S6][S16] | 2026-11 |
| K10 | ICAO: RPA vs UA | RPA is "an aircraft where the flying pilot is not on board"; a subcategory of unmanned aircraft | VERIFIED (via SKYbrary quoting ICAO Cir 328) | [S5] | 2026-10 |
| K11 | ICAO: RPAS | A set of configurable elements: remotely piloted aircraft, remote pilot station(s), command-and-control links and other elements | VERIFIED (via SKYbrary) | [S5] | 2026-10 |
| K12 | India's drone import policy (HS 8806) | Imports of drones in CBU, CKD, SKD form "Prohibited" with exceptions for R&D, defence and security; components "Free"; DGFT notification 54/2015-2020 dated 9 Feb 2022 | VERIFIED | [S4][S3] | 2022-02 |
| K13 | The old nano drone import carve-out | Before the notification nano drones (below 15 m altitude) could be imported without a licence; the notification removed this, so even nano drones are largely prohibited | PROBABLE | [S3] | 2022-02 |
| K14 | Registration and certification systems | Registration (UIN), remote pilot certificates, type certification and training-organisation authorisation moved from Digital Sky to DGCA's eGCA; Digital Sky keeps flight plans and the airspace map | VERIFIED | [S6] | 2026-02 |
| K15 | Registered drones in India | 44,577 UINs, 178 type-certified models, 54,156 remote pilot certificates, 294 training organisations as of 17 Oct 2026 | VERIFIED | [S7] | 2026-10 |
| K16 | GST on drones | Reduced to a uniform 5% in Sept 2025 (earlier 18% and 28%) per PIB backgrounder | VERIFIED (price pages may differ, owned by another dossier) | [S6] | 2025-09 |
| K17 | Common FPV size classes by propeller diameter | Tiny Whoop 1-2 in; Cinewhoop 2-3 in; Micro freestyle 2-3.5 in; 5-inch freestyle 5 in; Long range 4-7 in. Note: "65 mm" and "75 mm" whoop names are the distance between opposite motors, not the prop size [S9] | VERIFIED (one expert source; table is in [S8]) | [S8][S9] | 2025-07 |
| K18 | FPV systems on the market | 4: analog, DJI, Walksnail, HDZero | VERIFIED (re-read: the guide lists exactly these four as common options) | [S9] | 2025 |
| K19 | DJI Neo 2 take-off weight | 151 g (160 g with its digital transceiver); about 19 min rated flight time (about 17 min with propeller guards) | VERIFIED (re-read 2026-11-27) | [S12] | 2026-11 |
| K20 | DJI Avata 360 take-off weight and time | About 455 g; about 23 min rated (windless wind tunnel) | VERIFIED | [S11] | 2026-11 |
| K21 | Antigravity A1 | 249 g with standard battery, 291 g with high-capacity battery; sold from 4 Dec 2025 starting at US$1,599 with goggles and controller | VERIFIED | [S13] | 2025-12 |
| K22 | First consumer-ready GPS-hold quadcopter | DJI Phantom, January 2013 [S10]. Parrot AR.Drone was unveiled at CES in January 2010 as a Wi-Fi quadcopter flown from an iPhone [S19]; calling it the "first mass-market quadcopter" is UNCERTAIN (the sources I read do not say so) | PROBABLE (Phantom); UNCERTAIN ("first mass-market") | [S10][S19] | 2026-11 |
| K23 | Typical definitional hobby jargon: acro mode | Acro mode does not level the drone; stick movement sets how fast it rotates. Beginners are told to practise it in a simulator first | VERIFIED (re-read 2026-11-27) | [S9] | 2025 |

## 3. Detailed findings

### 3.1 The one-sentence answer to "how many types of drones are there?"

There is no single number; each classification axis has its own count. A defensible answer is: about 4-5 airframe families, 5 Indian weight classes, 3 ways of seeing, 3 ways of controlling, and several purposes (agriculture, survey, filming, racing, defence and more), and a given drone sits at one point on each axis. The sources agree that guides split the topic differently: Oscar Liang sorts consumer drones into FPV, camera and toy drones [S8], while Indian law sorts by weight and airframe [S1]. The count therefore reflects the question, not the drone.

### 3.2 What is a "drone"? Everyday speech, ICAO and India

- **Everyday speech.** SKYbrary calls "drone" an informal, popular and generic substitute for an RPA or UA [S5]. In FPV, Oscar Liang notes that in RC flying a "drone" typically means a quadcopter, also called a "quad" [S9].
- **ICAO.** An unmanned aircraft (UA) is any aircraft intended to be flown without a pilot on board, either remotely controlled or pre-programmed. A remotely piloted aircraft (RPA) is the subset whose flying pilot is not on board. An RPAS adds the remote pilot station, the command-and-control links and other elements [S5]. (I could not open the ICAO circular itself; the wording is as quoted by SKYbrary.)
- **India.** Drone Rules 2021 use plain wording: drone means unmanned aircraft system; a UAS can fly autonomously or be operated remotely without a pilot on board; an RPAS is the aircraft plus its pilot station, links and other parts [S1]. Legally, then, "drone" in India includes autonomous drones and remotely piloted ones alike, which is broader than the hobbyist's "quad". The category "model RPAS" (up to 25 kg, recreational or educational use, visual line of sight only) is the one that most hobby flying falls into on paper [S1]. Whether goggle flying satisfies "visual line of sight" is a separate legal question owned by the india-fpv-goggles-vlos-legality dossier.

### 3.3 The classification axes (my synthesis)

Every row is a separate question; a drone gets one answer per axis.

| # | Axis | Classes (defensible count) | Where it comes from |
|---|---|---|---|
| A1 | Airframe (how lift is made) | 4-5: multirotor, single-rotor (helicopter), fixed-wing, VTOL hybrid, exotics (flapping, balloon, ducted) | Guides [S8]; law uses 3 (aeroplane, rotorcraft, hybrid) [S1] |
| A2 | Size / weight | 5 legal classes in India (nano to large) [S1]; hobby uses prop diameter instead (1 in to 13 in) [S8] | [S1][S8] |
| A3 | Purpose / sector | Open-ended: hobby, filming, survey and mapping, agriculture, inspection, delivery, defence | [S6][S8] |
| A4 | How the pilot sees | 3: line of sight with the naked eye; screen on the controller; FPV goggles | My synthesis of [S8][S9][S11] |
| A5 | Who or what controls | 3: manual (acro), assisted (GPS hold, auto-level), autonomous | India's law uses RPAS / model RPAS / autonomous [S1]; acro is "manual mode" [S9] |
| A6 | Product tier | 3 common: toy, consumer camera drone, DIY/FPV build; plus professional/enterprise | [S8] |
| A7 | Power source | 3: electric battery, combustion engine, hybrid-powered; most hobby drones use batteries | [S14] shows an engine-plus-electric design (see 3.4) |
| A8 | Legal class | India: 5 weight bands × 3 sub-categories (RPAS, model RPAS, autonomous) × 3 airframe categories [S1] | [S1] |

The "Mondaq" law-firm summary says "four categories" and then lists five weight bands [S2]; the Gazette text lists five [S1]. A reminder that law-firm summaries should not be copied without checking the rules.

### 3.4 Airframe families: how each makes lift, trade-offs, examples

Physics note (textbook, not sourced here): a hovering craft must produce thrust ≥ its weight, so hovering costs power continuously, while a wing produces lift from forward speed at much lower power.

| Family | Lift and control | Strengths | Weaknesses | Hobby example | Commercial example | Indian example |
|---|---|---|---|---|---|---|
| Multirotor (quad, hex, octo) | Several fixed-pitch rotors; control by changing each motor's speed | Hovers, takes off anywhere, mechanically simple; octo layouts add redundancy | Short endurance; draws power just to stay up | 5-inch FPV quad [S9] | DJI Avata 360, about 455 g [S11] | Quad builds by Indian hobbyists use the same parts; certified Indian commercial models: 178 type-certified models registered nationally [S7] (names not opened) |
| Single-rotor (helicopter) | One main rotor plus a tail rotor | Efficient for heavy lifts, can carry bigger payloads | Complex, dangerous large blades | Not covered by my sources | Not covered | Not covered |
| Fixed-wing | Wing lifts at forward speed; control surfaces | Long endurance, efficient cruise [S14 for 2 h endurance claim] | Needs a runway, catapult or hand launch; cannot hover | Hobby planes (not opened) | Surveying planes (not opened) | ideaForge SWITCH advertised with a two-hour endurance guarantee [S14] |
| VTOL hybrid | Rotors for take-off and landing, wing for cruise; India's Rules call this "hybrid UAS": VTOL aircraft using powered lift for lift in some phases and a non-rotating airfoil in horizontal flight [S1] | Needs no runway yet flies long | More parts, more weight and complexity | ArduPilot "QuadPlane" support lets hobbyists build one [S15] | Survey and defence VTOLs | SWITCH is described by its maker's coverage as a fixed-wing with swappable payloads [S14]; its VTOL mode is in search snippets I did not open (section 10) |
| Exotics (flapping wing, ducted, balloons, Mars helicopters) | Various | Niche | Niche | Ducted "tiny whoops" are small FPV quads with ducts [S8] | NASA research aims to fly drones "of all types and sizes", including Mars helicopters [S17] | None needed |

I did not find a trustworthy source in this pass that gives measured trade-off numbers (endurance, landing space) per family. The size-weight-performance-ladder dossier owns numeric ranges; here the point is the qualitative trade-off.

### 3.5 Is FPV a type, a viewing method, a control style or a culture? Where FPV sits on every axis

FPV is all of the following, in different proportions, which is exactly why beginners are confused:

| Axis | Where FPV sits |
|---|---|
| A1 Airframe | Overwhelmingly multirotor (quadcopters); there are FPV wings and planes, not covered here. Size is described by propeller diameter, from 1-inch tiny whoops to X-class frames of 800-1200 mm with 9-13 inch props [S8] |
| A2 Weight | Whoops are around 20 g [S8]; typical 5-inch builds are bigger. Where each lands in India's classes is a matter of arithmetic against 250 g / 2 kg [S1] (example in section 8) |
| A3 Purpose | Freestyle, racing, cinematic, long range [S8][S9] |
| A4 Viewing | Defining feature: live video from the drone's camera to goggles, "the thrilling sensation of being in the cockpit" [S8] |
| A5 Control | Traditionally fully manual: "unlike traditional GPS drones, FPV drones are fully manual" [S8]; but see the hybrids below |
| A6 Product tier | DIY or BNF (bind-and-fly) [S8]; the DJI-style ready-to-fly route is separate (section 3.7) |
| A7 Power | Battery electric |
| A8 Legal | Typically a micro or small UAS, and model RPAS if used for recreation within visual line of sight [S1] |

Verdict (my synthesis): FPV is a **viewing method** first, a **control style** second (acro), and a **culture** third. It is not an airframe. The accurate phrase "FPV drone" means "a drone flown with first-person video", and that is why DJI's goggle-flown camera drones are also called FPV drones even though they fly differently (section 3.7).

### 3.6 Fixed vocabulary for the whole site

Definitions below are the site's recommended wording; sources are cited where I opened one.

| Term | Meaning | Source |
|---|---|---|
| UAV / UA | The aircraft alone, flown without a pilot on board | [S5] |
| UAS | The aircraft plus everything needed to fly it | [S1][S5] |
| RPAS | UAS where a pilot flies it from a remote station | [S1][S5] |
| Model RPAS | Indian legal term: up to 25 kg, recreational or educational, visual line of sight | [S1] |
| Multirotor | Aircraft lifted and steered by several rotors; quadcopter = four | [S9] |
| FPV | First Person View: the pilot sees the camera's live view in goggles | [S8][S9] |
| Acro (manual) mode | Flight mode with no self-levelling; the pilot controls rotation rates | [S9] |
| AUW / "all-up weight" | Total weight at take-off including battery and payload; India's legal weight class is by maximum all-up weight including payload | [S1] |
| MTOW / MTOM | Maximum take-off weight; the manufacturer's maximum. Not defined in my sources; used in EU labelling by DJI (EU "C1 MTOM 455 g" is quoted by another dossier, unverified here) | section 10 |
| RTF | Ready-to-fly: drone, controller and everything required in the box; term not defined by my sources | section 10 |
| BNF | Bind-and-fly: pre-built drone you bind to your own radio and goggles | [S8] |
| Type certificate, UIN | Indian approvals: per-model certificate and per-drone registration number | [S2][S1] |

### 3.7 Where the 2025-26 "hybrid FPV" products fit

A new family appeared in 2025-26: small camera drones that you can fly through goggles with a motion controller, without the acro skill barrier.

- **DJI Neo 2:** 151 g (160 g with transceiver), about 19 min rated [S12].
- **DJI Avata 360:** about 455 g, about 23 min rated, an omnidirectional vision system with forward LiDAR, two 1/1.1-inch sensors for 8K 360° video, and speed modes Cine 6 m/s, Normal 16 m/s, Sport 18 m/s [S11].
- **Antigravity A1:** 249 g, sold from 4 Dec 2025 at US$1,599 including its Vision goggles and Grip controller; head tracking lets the viewer look around while the drone holds its path, which separates viewing from flying [S13].

These hit different cells of axes A4 and A5: viewing = goggles, control = assisted. This is the exact reason the "viewing × control" grid (owned by fpv-vs-camera-drones) is needed. A key India caveat from another dossier, not verified here: some of these products are not sold to ordinary buyers in India (section 5 and 10).

### 3.8 The "you are here" master diagram (specification)

**Purpose:** a reusable one-image map on which every later page places a marker, so the learner always knows where a topic sits.

**Layout:** a horizontal "strip chart" with eight horizontal lanes (A1-A8). Each lane shows its classes as pills left to right. A coloured dot marks "FPV drone (5-inch DIY)" in each lane; a hollow dot marks "DJI Avata-type" and a square marks "fixed-wing survey drone". Pages show the same diagram with that page's topic highlighted and everything else greyed.

**Lanes and pills:**

1. A1 Airframe: multirotor | helicopter | fixed-wing | VTOL hybrid | exotic.
2. A2 Weight (India): nano ≤250 g | micro to 2 kg | small to 25 kg | medium to 150 kg | large >150 kg, with a secondary scale in propeller inches.
3. A3 Purpose: hobby | filming | survey | agriculture | defence | racing.
4. A4 Viewing: naked eye | screen | goggles.
5. A5 Control: manual (acro) | assisted (GPS) | autonomous.
6. A6 Tier: toy | consumer camera | DIY / BNF FPV | enterprise.
7. A7 Power: battery | engine | hybrid.
8. A8 Legal: India sub-category (model RPAS | RPAS | autonomous).

**Interactions (optional widget):** hover a lane to show a definition and the sources; click a drone preset (e.g. "tiny whoop", "Neo 2", "SWITCH-type fixed-wing") to move the dots.

## 4. Data tables

### 4.1 India's weight classes (Drone Rules 2021, Rule 5) [S1]

| Class | Maximum all-up weight including payload |
|---|---|
| Nano | ≤ 250 g |
| Micro | > 250 g to ≤ 2 kg |
| Small | > 2 kg to ≤ 25 kg |
| Medium | > 25 kg to ≤ 150 kg |
| Large | > 150 kg |

### 4.2 Examples placed in India's classes (arithmetic from cited weights)

| Product | Weight | India class | Source |
|---|---|---|---|
| DJI Neo 2 | 151 g (160 g with transceiver) | Nano (≤ 250 g) | [S12][S1] |
| Antigravity A1, standard battery | 249 g | Nano (just under the 250 g line) | [S13][S1] |
| Antigravity A1, high-capacity battery | 291 g | Micro (> 250 g) | [S13][S1] |
| DJI Avata 360 | about 455 g | Micro | [S11][S1] |
| Tiny whoop | around 20 g | Nano | [S8][S1] |

### 4.3 FPV size classes by propeller diameter [S8]

| Class | Propeller | Use |
|---|---|---|
| Tiny Whoop | 1-2 in | Indoor, training; ducted, around 20 g |
| Cinewhoop | 2-3 in | Cinematic, around people and indoors |
| Micro freestyle | 2-3.5 in | Backyard, tight spaces |
| 5-inch freestyle | 5 in | General purpose, HD camera capable |
| Long range | 4-7 in | Exploration, mountain, long flights |
| X-class | 9-13 in props, 800-1200 mm frame | Expensive, not for beginners |

### 4.4 Milestone timeline (for date-stamping advice)

Rows marked "(unverified)" are in section 10, not cited.

| # | Date | Milestone | Source |
|---|---|---|---|
| T1 | 1917-18 | First true powered pilotless aircraft (British "Aerial Target"; US Sperry work) | [S10] |
| T2 | 1982 | Israel uses unmanned aircraft to win an air battle over Lebanon's Bekaa Valley | [S10] |
| T3 | 2006 | DJI founded by Frank Wang (flight-controller work began in a Hong Kong university dorm; the company is based in Shenzhen) | [S10] |
| T4 | 2007 | DIY Drones community builds the open-source ArduPilot | [S10] |
| T5 | Jan 2010 | Parrot AR.Drone unveiled at CES: a Wi-Fi quadcopter flown from an iPhone ("first mass-market" is UNCERTAIN) | [S19] |
| T6 | Jan 2013 | DJI Phantom: ready-to-fly quad with GPS position hold | [S10] |
| T7 | 2015-2016 | Phantom 3 with 4K camera and digital downlink (2015); Phantom 4 obstacle avoidance and Mavic Pro (2016) | [S10] |
| T8 | 2018 | Digital Sky platform (named "Digital Sky, 2018" in the PIB backgrounder) | [S6] |
| T9 | 12 Mar 2021 | India's UAS Rules 2021 released | [S2] |
| T10 | 25 Aug 2021 | India's Drone Rules 2021 in force; Drone Rules cover up to 500 kg; categories nano-large | [S1][S7] |
| T11 | 2021-22 | Drone PLI scheme (outlay ₹120 crore) | [S6][S3] |
| T12 | 9 Feb 2022 | DGFT prohibits import of drones in CBU/CKD/SKD form (components free) | [S4][S3] |
| T13 | 11 Feb 2022, 27 Sep 2023, 21 Aug 2024 | Drone (Amendment) Rules 2022 (pilot licence abolished, certificate enough), 2023 and 2024 (passport no longer mandatory in forms) | [S7][S6][S16] |
| T14 | Sept 2025 | GST on drones cut to a uniform 5% | [S6] |
| T15 | Aug 2022 / 31 Oct 2026 | DJI Phantom 4 Pro V2.0: production suspended Aug 2022; DJI service and support ended 31 Oct 2026. (The earlier "last Phantom 4 ships in 2025" line could not be found again in [S10] and is dropped as UNCERTAIN) | [S18] |
| T16 | 4 Dec 2025 | Antigravity A1 (249 g, 8K 360, with goggles) goes on sale | [S13] |
| T17 | by Feb 2026 | Registration, pilot certificates and type certification migrated from Digital Sky to eGCA (exact cut-over date not found) | [S6] |
| T18 | 2026 | DJI Avata 360 (about 455 g) and DJI Neo 2 on DJI's pages (launch dates not opened here) | [S11][S12] |
| T19 | 17 Oct 2026 | 44,577 registered drones (UINs) in India | [S7] |
| T20 | not dated by me | DJI FPV (2021), Avata (2022), Avata 2 (2024): unverified | section 10 |

## 5. India-specific notes

- **Definitions and classes are Indian law's, not ICAO's.** The five weight classes (nano ≤ 250 g to large > 150 kg) and the "model RPAS" label are in the Drone Rules 2021 [S1]. The class depends on the maximum all-up weight including payload, so a nano drone with an add-on camera could cross 250 g.
- **Import is the hard India fact for the taxonomy.** Under DGFT notification 54/2015-2020 (9 Feb 2022) drones in CBU/CKD/SKD form are "Prohibited" except for R&D, defence and security (with a DGFT authorisation) while components are "Free" [S4][S3]. The nano exemption was removed [S3]. This is why the FPV hobby in India is a *parts* culture, and why an assembled Avata or Neo 2 is not a normal retail item. I found no 2025-26 change to this import rule. Whether a given dealer sells a legal, imported unit is UNCERTAIN; the learner should not assume a finished DJI drone can be bought and cleared through customs. Dealers' own claims about who they sell to are researched elsewhere (goggle-drones-and-dji-route, india-import-customs).
- **Registration moved platform.** UIN and certificates are now on eGCA; Digital Sky stays for flight plans and the airspace map [S6]. As of 17 Oct 2026 there are 44,577 registered drones [S7].
- **Airspace zones.** The drone airspace map (Red, Yellow, Green zones) was published on 24 Sep 2021; no permission is needed in Green Zones [S7]. Check the live map on Digital Sky before every flight.
- **Indian commercial example.** ideaForge SWITCH, a fixed-wing UAV marketed with a two-hour endurance guarantee, built by a company founded by three IIT alumni [S14].
- **Prices and GST** for individual products are not in scope here; GST on drones was reduced to a uniform 5% in Sept 2025 per PIB [S6], but Indian dealer pages may differ.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "There are exactly N types of drones." | The count depends on the axis. India's law has 3 airframe categories and 5 weight classes [S1]; consumer guides use 3 product types [S8]. |
| "FPV is a kind of drone." | It is mainly a viewing method (goggles) plus a manual control style; the airframe is usually a multirotor [S8][S9]. |
| "A drone under 250 g is automatically unregulated." | In India, nano (≤ 250 g) is a legal class, not an exemption from the rules; some obligations are relaxed for nano: no type certificate to operate (Rule 13), no third-party insurance (Rule 44) and, in the 2021 text, no remote pilot licence (Rule 36) [S1]. The Rules still apply to the aircraft, and the nano import carve-out was removed in 2022 [S3]. Whether the Rule 36 exemption reads the same after the 2022 licence-to-certificate change is UNCERTAIN: check the current rules before a chapter quotes it. |
| "Drone and UAV and UAS mean the same." | UAV is the aircraft; UAS adds the control station and links; ICAO prefers UA/UAS/RPAS [S5]. |
| "Weight class is the weight on the spec sheet." | India classifies by maximum all-up weight including payload [S1]; a battery or camera change can move the class (Antigravity A1: 249 g vs 291 g with the bigger battery) [S13]. |
| "The 2021 rules were the last word." | They were amended in 2022, 2023 and 2024, and registration moved to eGCA [S6][S7][S16]. A draft replacement law exists (section 7). |
| "Any goggle drone is FPV acro." | Hybrid products are assisted, not acro; check the mode list [S11][S13]. |

## 7. Uncertainty, disagreements, fast-changing items

- Secondary sources disagree on small details of the Rules (for example "less than 250 g" versus "250 g or less", "four categories" listing five) [S2] versus the Gazette text [S1]. Use the Gazette text.
- eGCA cut-over date and the status of non-type-certified registration are unclear in my sources; another page snippet says non-TC registration is suspended, which I did not open (section 10).
- The hybrid FPV category (Neo 2, Avata 360, A1) is moving quickly; specs, firmware and availability change month to month.
- **Draft law.** The Ministry of Civil Aviation released a draft Civil Drone (Promotion and Regulation) Bill, 2025 on 16 Sep 2025. If passed, it would replace the 2021 Rules for drones up to 500 kg [S20]. I found no sign it has been enacted as of 27 Nov 2026 (a June 2026 article still calls it a draft), so the Drone Rules 2021 remain the working rules. UNCERTAIN: check before publishing. Details belong to india-drone-law-watch.

## 8. Teaching hooks

- **Analogy:** classification axes are like describing a vehicle: body type (airframe), weight, purpose, who drives, where you sit. "Car, truck, bus" is only the first axis.
- **Interactive 1, "weight classifier".** Inputs: frame, motors, battery, camera masses in grams. Formula: AUW = Σ component masses (battery and payload included); class = nano if AUW ≤ 250; micro if ≤ 2000; small if ≤ 25 000; medium if ≤ 150 000; else large [S1]. Show Antigravity A1's 249 g to 291 g battery swap as a preset [S13].
- **Interactive 2, "you are here".** The eight-lane map from section 3.8 with presets and a "date-stamp" slider using the timeline T1-T19.
- **Interactive 3, "why wings win on endurance".** Hover thrust requirement T ≥ m·g versus fixed-wing lift L = ½·ρ·V²·S·C_L at cruise; ideal hover power P = √(T³ / (2·ρ·A)) (textbook formulas, not sourced here; check in the physics dossier). Slider for mass and rotor area; show hover power for the same mass on a wing at cruise.
- **Demo idea:** put four real drones on a desk (tiny whoop, 5-inch, camera drone, glider) and have the learner fill the eight-lane sheet.
- **Diagram idea:** a Venn of "FPV", "multirotor", "manual control", with DJI Neo 2 and Avata 360 in the overlap-minus-manual area.

## 9. Best existing learning material (curated)

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones | article | 2025-07-07 | beginner | GOOD | Plain-English split into FPV, camera and toy drones, with size table | No India law; consumer-only; has affiliate links |
| R2 | FPV Drone Guide (beginner) — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | updated 2025-26 (undated on page) | beginner | GOOD | Size classes, FPV systems, acro, simulator-first advice | Gear and links lean US/global; check India availability |
| R3 | Introduction to RPAS — SKYbrary | https://skybrary.aero/articles/introduction-remotely-piloted-aircraft-systems-rpas | article | 2026-10-28 | intermediate | GOOD | Quotes ICAO definitions (RPA, RPAS, UA, UAS) | Aviation-safety audience; not for hobby |
| R4 | The Drone Rules, 2021 — Government of India (copy on thc.nic.in) | https://www.thc.nic.in/Central%20Governmental%20Rules/Drone%20Rules,%202021.pdf | primary law | 2021-08 | deep | EXCELLENT for definitions | Rule 2 definitions, Rule 4 categories, Rule 5 weight classes | Legal prose; amended 2022 and 2023 |
| R5 | History of drones — DroneXL | https://dronexl.co/guides/history-of-drones/ | article | 2025-26 | beginner | GOOD | Narrative from 1917 to DJI Phantom | US-centric; little on FPV or India |
| R6 | India's Drone Ecosystem (PIB backgrounder) | https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf | government explainer | 2026-02 | beginner | GOOD | eGCA move, GST 5%, registration counts, rules changes | Government view; no hobby/FPV content |

**Verdict:** Existing material is good enough to link for (a) the consumer split between FPV, camera and toy drones (R1, R2), (b) ICAO terminology (R3), (c) Indian definitions and classes (R4) and (d) history (R5). We must build our own for: the eight-axis "you are here" map, the India-specific overlay placing FPV on every axis, the weight-class calculator, and the airframe trade-off explainer. I found no beginner material that does the axis framework or the India weight-class arithmetic.

## 10. Open questions

- Exact ICAO Circular 328 and Annex 2 text: ICAO's site returned 403; wording is via SKYbrary.
- "MTOW", "MTOM", "RTF" definitions were not found in an opened source.
- Launch dates of DJI FPV (2021), Avata (2022), Avata 2 (2024), Neo 2 (2025) and Avata 360 (2026): search snippets only; not opened, so not cited. The DJI spec pages I opened give specs but not launch dates [S11][S12].
- Whether Avata 360 and Neo 2 have a true manual mode: not verified here (see goggle-drones-and-dji-route).
- Whether ideaForge SWITCH is VTOL (search snippet said so; the page I opened only said "fixed wing" and "2 hour endurance") and its weight and range [S14].
- eGCA cut-over date and the "non-TC registration suspended" notice: seen only in search snippets.
- Single-rotor (helicopter) hobby and commercial Indian examples were not researched in this fast-track.
- Whether the Rule 5 weight bands were changed by an amendment: the Ministry's milestone list for 2022, 2023 and 2024 mentions only the licence, passport and form changes [S7], but I did not read the 2022 and 2024 amendment texts.
- Indian multirotor commercial example (company/product name) not verified in this pass.

## 11. Sources

[S1] The Drone Rules, 2021 (Gazette text, copy hosted by Tripura High Court site thc.nic.in) — Ministry of Civil Aviation, Government of India — https://www.thc.nic.in/Central%20Governmental%20Rules/Drone%20Rules,%202021.pdf
     Published/updated: 2021-08 (file dated 2023-10-18) · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 2 definitions (drone, UAS, RPAS, model RPAS, hybrid UAS); Rule 4 categories; Rule 5 weight classes nano to large.

[S2] The Drone Rules 2021: Summary And Key Takeaways — Mondaq (law-firm article) — https://www.mondaq.com/india/aviation/1114708/the-drone-rules-2021-summary-and-key-takeaways
     Published/updated: 2021 (undated page) · Accessed: 2026-11-15 · Tier: B
     Supports: Rules apply to drones up to 500 kg; replaced UAS Rules 2021 of March 2021; no type certificate for nano or model RPAS; insurance not for nano.

[S3] Foreign Drone Imports Restricted: Boost for Make in India — Nishith Desai Associates — https://www.nishithdesai.com/default.aspx?id=5320
     Published/updated: 2022-02-11 · Accessed: 2026-11-15 · Tier: B
     Supports: DGFT notification of 9 Feb 2022 prohibits import in CBU/CKD/SKD; nano carve-out removed; PLI scheme recently launched.

[S4] Notification No. 54/2015-2020, 9 Feb 2022, ITC(HS) 2022 — DGFT — https://content.dgft.gov.in/Website/dgftprod/7d5fd1eb-ad39-4c99-b760-014223657469/Eng-Notification%2054%20dated%209%20Feb%202022%20ITC(HS)%202022%20_with%20Annexures.pdf
     Published/updated: 2022-02-09 · Accessed: 2026-11-15 · Tier: A
     Supports: "Import policy of drones in CBU/CKD/SKD form under HS Code 8806 is 'Prohibited' with exceptions provided for R&D, Defence and Security purposes."

[S5] Introduction to Remotely Piloted Aircraft Systems (RPAS) — SKYbrary — https://skybrary.aero/articles/introduction-remotely-piloted-aircraft-systems-rpas
     Published/updated: 2026-10-28 · Accessed: 2026-11-15 · Tier: B
     Supports: Quotes ICAO Cir 328 definitions of RPA and RPAS; ICAO UA definition; "drone" is informal substitute.

[S6] India's Drone Ecosystem: From Policy to Public Service Transformation (PIB backgrounder) — Press Information Bureau — https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026217793801.pdf
     Published/updated: 2026-02-17 · Accessed: 2026-11-15 · Tier: A
     Supports: Registration, pilot certification, type certification and RPTO authorisation migrated to eGCA; GST uniform 5% Sept 2025; PLI outlay ₹120 crore; 500 kg limit; amendments 2022 and 2023.

[S7] Skill Development & Information Technology Divisions — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sdit-section
     Published/updated: page states data as of 2026-10-17 · Accessed: 2026-11-15 · Tier: A
     Supports: "294 DGCA-approved RPTOs, 178 type-certified drone models, 44,577 registered drones (UINs) and 54,156 ... RPCs." Also: Drone Rules notified 25 Aug 2021; airspace map 24 Sep 2021; amendments of 11 Feb 2022, 27 Sep 2023 and 21 Aug 2024.

[S8] The Types of Drones Explained: Which One is Right for You? — Oscar Liang — https://oscarliang.com/types-of-drones
     Published/updated: 2025-07-07 · Accessed: 2026-11-15 · Tier: B
     Supports: FPV, camera and toy drone split; FPV is fully manual; "cockpit" wording; DIY vs BNF; size table by propeller; tiny whoop about 20 g; X-class 800-1200 mm with 9-13 inch props.

[S9] FPV Drone Guide for Beginners — Oscar Liang — https://oscarliang.com/fpv-drone-guide/
     Published/updated: undated (2025-26) · Accessed: 2026-11-15 · Tier: B
     Supports: FPV definition; acro mode does not self-level; four video systems (analogue, DJI, Walksnail, HDZero); whoop size names are motor-to-motor distance.

[S10] History of drones — DroneXL — https://dronexl.co/guides/history-of-drones/
     Published/updated: 2025-26 (undated) · Accessed: 2026-11-15 · Tier: B
     Supports: First powered drones 1917-18; Bekaa 1982; DJI 2006; ArduPilot 2007; AR.Drone 2010; Phantom Jan 2013; last Phantom 4 shipped 2025.

[S11] DJI Avata 360 Specs — DJI — https://www.dji.com/avata-360/specs
     Published/updated: undated (accessed) · Accessed: 2026-11-15 · Tier: A
     Supports: Take-off weight approx. 455 g; max flight time approx. 23 min; two 1/1.1-inch sensors; omnidirectional vision plus forward LiDAR.

[S12] DJI Neo 2 Specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated (accessed) · Accessed: 2026-11-15 · Tier: A
     Supports: 151 g (160 g with transceiver); approx. 19 min flight time.

[S13] Antigravity A1 Launches: World's First 8K 360 Drone Starts at $1,599 — DroneXL — https://dronexl.co/2025/12/04/antigravity-a1-launches-8k-360-drone
     Published/updated: 2025-12-04 · Accessed: 2026-11-15 · Tier: B
     Supports: 249 g standard battery, 291 g high-capacity; on sale 4 Dec 2025; goggles and controller included; head tracking.

[S14] This Indian Drone is "Built Like a Bird, Tested Like a Tank": IdeaForge SWITCH — DroneLife — https://dronelife.com/2022/10/10/this-indian-drone-is-built-like-a-bird-tested-like-a-tank-ideaforge-switch/
     Published/updated: 2022-10-10 · Accessed: 2026-11-15 · Tier: B
     Supports: "super-light fixed wing, offering a 2 hour flight endurance guarantee"; swappable payloads; IIT-founded Indian company.

[S15] QuadPlane Setup and Operation — ArduPilot documentation — https://ardupilot.org/plane/docs/quadplane-support.html
     Published/updated: page modified 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: ArduPilot Plane supports QuadPlanes (VTOL hybrids), with building, flying, tuning and mission guides.

[S16] Drone (Amendment) Rules, 2023 (GSR 715(E), 27 Sep 2023) — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2024-04/Drone%20%28Amendment%29%20Rules%2C%202023.pdf
     Published/updated: 2023-09-27 · Accessed: 2026-11-15 · Tier: A
     Supports: A 2023 amendment to the Drone Rules exists and amends Form D-4 (the OCR was poor; only title and form number were read).

[S17] Drones & You — NASA Aeronautics — https://www.nasa.gov/aeronautics/drones-and-you/
     Published/updated: page lists items to 2026-02 · Accessed: 2026-11-15 · Tier: A
     Supports: NASA research covers drones "of all types and sizes", including air taxis and Mars helicopter designs.

[S18] Another Popular DJI Drone Set to Be Sunsetted as Support for the Phantom 4 Pro V2.0 to End Soon — No Film School — https://nofilmschool.com/dji-phantom-4-pro-v2-0-support-ended
     Published/updated: 2026-10-12 · Accessed: 2026-11-27 · Tier: B
     Supports: Phantom 4 Pro V2.0 production suspended Aug 2022; service suspended 31 Oct 2026.

[S19] CES 2010: Parrot AR.Drone iPhone-Controlled Quadricoptor — MacRumors — https://www.macrumors.com/2010/01/11/ces-2010-parrot-ar-drone-iphone-controlled-quadricoptor/
     Published/updated: 2010-01-11 · Accessed: 2026-11-27 · Tier: B
     Supports: AR.Drone introduced at CES 2010 as a Wi-Fi quadcopter flown from an iPhone or iPod Touch.

[S20] The Draft Civil Drone (Promotion and Regulation) Bill, 2025 — Mondaq / Legal 500 (law-firm article) — https://www.mondaq.com/india/constitutional-administrative-law/1799264/the-draft-civil-drone-promotion-regulation-bill-2025-what-it-means-for-operators-and-businesses-in-india
     Published/updated: 2026-06 · Accessed: 2026-11-27 · Tier: B
     Supports: Draft released 16 Sep 2025 by MoCA; if enacted, supplants the 2021 Rules; covers drones up to 500 kg; still described as a draft.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| - | - | Not yet reviewed (draft-v1) | - | - |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Rule 5 weight classes (nano 250 g to large 150 kg) | confirmed | Re-read the Gazette text; no change | [S1] |
| Model RPAS definition (25 kg, VLOS, recreational) and 3 airframe categories | confirmed | None | [S1] |
| Drone Rules cover drones up to 500 kg | corrected | Added that above 500 kg the Aircraft Rules 1937 apply (Rule 2(2)) | [S1][S6] |
| Drone Rules in force 25 Aug 2021 | confirmed | Upgraded from PROBABLE; Rule 1 and the Ministry page agree | [S1][S7] |
| Amendments: only 2022 and 2023 | corrected | A 21 Aug 2024 amendment exists; 2022 abolished the pilot licence (certificate now enough) | [S7] |
| Nano exemptions (type certificate, insurance) cited to a law-firm summary | corrected | Re-cited to the Rules (Rules 13, 44); added Rule 36 no-licence exemption, with its post-2022 wording marked UNCERTAIN | [S1] |
| Import of CBU/CKD/SKD drones "Prohibited", components "Free" | confirmed | Added a plain warning that finished DJI drones should not be assumed buyable; no 2025-26 change found | [S4][S3] |
| Nano import carve-out removed in 2022 | confirmed | Stays PROBABLE (secondary source only) | [S3] |
| 44,577 UINs, 178 type-certified models, 54,156 RPCs, 294 RPTOs (17 Oct 2026) | confirmed | None | [S7] |
| eGCA migration; GST uniform 5% from Sept 2025 | confirmed | None | [S6] |
| DJI Neo 2: 151 g / 160 g, about 19 min | confirmed | Added 17 min with propeller guards | [S12] |
| DJI Avata 360: about 455 g, 23 min, speed modes, sensors | confirmed | None | [S11] |
| Antigravity A1: 249 g / 291 g, US$1,599, 4 Dec 2025 | confirmed | None | [S13] |
| Last Phantom 4 shipped in 2025 | outdated | Not found again in the cited page; Phantom 4 Pro V2.0 production stopped Aug 2022, service ended 31 Oct 2026 | [S18] |
| AR.Drone "first mass-market quadcopter", 2010 | uncertain | Date and phone control confirmed (CES, Jan 2010); "first mass-market" not supported, marked UNCERTAIN | [S19] |
| DJI founded in Shenzhen, 2006 | corrected | Founded 2006 in a Hong Kong university dorm; based in Shenzhen | [S10] |
| Whoop 20 g, X-class sizes, "cockpit" quote credited to the FPV guide | corrected | These are in the types-of-drones article, not the FPV guide; citations moved to [S8] | [S8][S9] |
| FPV systems: analog, DJI, Walksnail, HDZero | confirmed | Upgraded from PROBABLE | [S9] |
| Draft Civil Drone Bill 2025 (was "not researched") | uncertain | Added: draft released 16 Sep 2025, no enactment found by 27 Nov 2026 | [S20] |
| Neo 2 / Avata 360 sale in India | uncertain | Not verified; import rule unchanged; added caution | [S4] |
