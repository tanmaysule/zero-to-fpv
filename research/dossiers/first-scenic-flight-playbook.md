# Your first scenic flight: a worked, lawful plan from preparation to review

- **Topic ID:** first-scenic-flight-playbook
- **Part:** J. The scenic dream: places, travel and filming
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

> How to read this dossier. It is a capstone synthesis. Almost every legal, technical and price fact comes from the 25 internal dossiers cited as [D1]–[D25] (listed in §11); each of those carries its own sources. Only permits, connectivity and the sunrise times are new here ([S1]–[S6]). Three inputs named in the topic map did not exist when this was drafted (the files `india-legal-status-matrix`, `destination-atlas-himalaya` and `destination-atlas-rest-of-india` now exist in research/dossiers/ and have not yet been synced into this dossier): `india-legal-status-matrix`, `destination-atlas-himalaya` and `destination-atlas-rest-of-india` (and `starter-paths-and-roadmap`, which this topic must slot into). Places below are therefore candidates for the atlases to vet, never verdicts. Planning costs marked "estimate" are ours, not sourced, and must be replaced by live quotes.

## 1. Beginner summary

A first scenic flight is the end of a chain, not an outing. Five gates must be open before you travel, and if any one is shut the honest plan is a scouting trip without flying.

1. **Legal gate.** Every drone, even a whoop, needs a UIN unless exempted, and DGCA has suspended registration of drones without a type certificate since about 19 Nov 2025; as of 15 Nov 2026 an individual has no routine route to register a hobby drone [D5][D1]. This dossier cannot fix that. It assumes you have resolved it (see §7).
2. **Place gate.** The airspace map must show green at your exact spot (up to 400 ft), and no police order, monument, temple, wildlife area or yatra rule may apply [D2][D3][D4]. Most land within 10 km of a metro centre is red [D2], so you travel out.
3. **Skill gate.** Roughly 6–12 months of practice on the acro route, or weeks on a GPS-assisted goggle drone [D25][D24].
4. **Kit gate.** A drone with failsafe or GPS Rescue you have tested, a buzzer, goggle recording, a spotter and a small repair kit [D11][D12].
5. **Connectivity gate.** Maps, activation, updates and permits finished before you leave coverage, with dated proof in your pocket (§3.7).

The recommended first outing is deliberately modest: a green-zone private clearing, owner's permission, two or three hours of flying in the golden-hour windows, one slow reveal and one orbit, and a spotter beside you. The worked example (§3.9) is a three-day road trip from Bengaluru to the Coorg hills in December 2027, costing about ₹22,000–39,000 for two people (estimate).

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Registration of non-type-certified drones is suspended | DGCA banner "temporarily suspended until further notice"; file dated 19 Nov 2025; live 15 Nov 2026; no UIN exemption exists for hobbyists | VERIFIED | [D5][D1] | 2026-11 |
| K2 | Pre-flight map check is mandatory before every flight | Rule 21; green = up to 400 ft, no permission; red/yellow without permission is cognizable | VERIFIED | [D1][D2] | 2026-11 |
| K3 | A permanent zone change takes effect no sooner than 7 days after the map update | Rule 23. Temporary red zones (up to 96 h) can be live about 35 min after creation (observed) | VERIFIED | [D2] | 2026-11 |
| K4 | Metro land is mostly red | Within 10 km of centre: Mumbai 99%, Pune 100%, Chennai 75%, Delhi 61%; nearest fully green land 3–19 km out | VERIFIED | [D2] | 2026-11 |
| K5 | Zone-only spot checks that were green on 15 Nov 2026 | Munnar, Ooty, Kodaikanal, Madikeri, Gokarna, Varkala, Manali, Kaza, Lonavala, Mahabaleshwar, Panchgani, Mulshi, Bhor, Satara, Nashik (single sample points) | VERIFIED (zone only) | [D2] | 2026-11 |
| K6 | Spot checks that were not green | Leh (airport red + IB zone), Pangong (IB zone), Darjeeling, Tawang, Gangtok (25 km border band), Nainital, Shillong, Shimla (IB red), Dalhousie, Lansdowne, Ranikhet, Jaisalmer (IAF red) | VERIFIED | [D2] | 2026-11 |
| K7 | A green map is necessary, not sufficient | Police s.163 orders, ASI monuments, temples, wildlife areas and yatra bans apply on top (Rule 49(4)) | VERIFIED | [D3][D4] | 2026-11 |
| K8 | Mumbai bans drones city-wide by monthly renewed order | 14 Nov–13 Dec 2026 in force; exemption only by DCP (Operations) written permission | VERIFIED | [D3] | 2026-11 |
| K9 | Nano ≤250 g needs no RPC, type certificate or insurance; micro needs third-party insurance | Insurance for micro: NICL retail 0.50% of sum insured (₹2,500 plus tax for ₹5 lakh), but insurers expect a UIN | VERIFIED | [D1][D21] | 2026-11 |
| K10 | A lost, damaged or inaccessible drone is an "accident" to report within 48 h | Rule 30 says report "through the digital sky platform"; no such function was found after the eGCA move, so [D1] advises an e-mail to drone.dgca@gov.in within 48 h (its own synthesis, not an official procedure) | VERIFIED (rule) / UNCERTAIN (route) | [D1] | 2026-11 |
| K11 | Betaflight default failsafe is Drop after 1.5 s | GPS Rescue needs ≥8 satellites (10 recommended) and must be proved over soft grass first | VERIFIED | [D11][D9] | 2026-11 |
| K12 | Altitude in Betaflight, INAV and DJI is height above the take-off point, not above the ground | A return height must clear the highest ground on the way back, measured from launch | VERIFIED | [D8] | 2026-11 |
| K13 | DJI O4 air units and DJI drones need online activation | Unactivated O4 unit limited to ≤20 mW; do activation and updates at home | VERIFIED | [D16][D17] | 2026-11 |
| K14 | Spare lithium batteries go in the cabin only; Indian airports allow two spares per person | BCAS list; airlines repeat it; drones go in the hold without batteries | VERIFIED | [D6] | 2026-11 |
| K15 | A 4S 850 mAh pack is about 12.6 Wh | 0.85 Ah × 14.8 V; far below the 100 Wh airline limit | VERIFIED (arithmetic) | [D6] | 2026-11 |
| K16 | A 20,000 mAh (~74 Wh) PD power bank recharges about three 4S 1,500 mAh packs | Our scaling: about five 4S 850 mAh packs | PROBABLE | [D10] | 2026-11 |
| K17 | Charge supervised, at 1C, on a non-flammable surface, never overnight | Store at 3.80–3.85 V per cell; call 112 for a pack fire | VERIFIED | [D10] | 2026-11 |
| K18 | Over 3,000 m reserve braking room; Neo 2 is rated only to 2,000 m | Avata 2 5,000 m; all DJI goggle drones −10 to 40 °C | VERIFIED | [D8][D13] | 2026-11 |
| K19 | Fresh 4K O4 Pro footage uses about 58 GB per hour | GB/h = Mbps × 0.45 | VERIFIED | [D15] | 2026-11 |
| K20 | Golden light after sunrise is short at Indian latitudes | Sun rises 0° to 6° in about 24–34 min at 8–34° N | PROBABLE | [D14] | 2026-11 |
| K21 | Ladakh's Inner Line Permit applies only to foreign tourists; Indian visitors pay an environmental (green) fee | ₹400 per person in the LAHDC notice of Oct 2021; the portal says the fee structure continues | VERIFIED (2021 notice) / UNCERTAIN (2026 amount) | [S1][S2][S3] | 2026-11 |
| K22 | Indians need permits for Nathu La, Tsomgo and parts of North Sikkim | Sikkim's tourism site (27 Nov 2026) says domestic permits come through the police check post and a registered travel agency; the QR-coded online system announced 22 Nov 2025 is not described there (launch not confirmed) | VERIFIED (permit needed) / UNCERTAIN (QR launch) | [S5][S7] | 2026-11 |
| K23 | Several north-eastern states require a state-entry permit for domestic visitors | Arunachal issues a tourist e-ILP online; fee not found on its portal | PROBABLE / UNCERTAIN (fee) | [S4][S6] | 2026-11 |
| K24 | In temples and pilgrimage routes there is no realistic route to drone permission | Puri red zone to 25 Sep 2028 (two Tier B reports; official notice not seen); Tirumala, Kedarnath seizures | PROBABLE | [D4][D7] | 2026-11 |
| K25 | Dawn at Madikeri on 11 Dec 2027 is about 06:38 and sunset about 18:02 IST | Our own NOAA-formula calculation, ±3 min | PROBABLE (own calculation) | §3.9 | 2027-12 |
| K26 | A field consumables kit for a 5-inch quad costs about ₹5,730–7,450 | Home spares add about ₹8,760–13,250 | PROBABLE | [D12] | 2026-11 |
| K27 | Dense winter fog and smog affect the north Indian plains in December–January | Peninsula and coasts are best roughly October–March | VERIFIED | [D13] | 2026-11 |
| K28 | Drone Rules do not mention goggles or spotters; the EU, UK and US require an observer | A spotter is the safe default; whether it satisfies VLOS for a goggle-flown micro drone is unsettled | VERIFIED / UNCERTAIN | [D7][D18] | 2026-11 |
| K29 | The 400 ft datum is undefined | Best reading: height above the ground directly below | UNCERTAIN | [D2] | 2026-11 |
| K30 | The Rule 21 check cannot be repeated offline | The map's first load is about 4.7 MB; no offline mode found | VERIFIED (load) / UNCERTAIN (no offline mode) | [D2] | 2026-11 |

## 3. Detailed findings

### 3.1 Gate 0: is the flight lawful for you at all?

Read this before anything else. India treats every drone as an aircraft [D1]. Rule 14 forbids flying without a UIN unless exempted, the only written exemption is for research bodies and companies, and a nano drone has no UIN exemption [D5]. Since about 19 November 2025 DGCA has suspended registration of every drone without a type certificate; the 189 type-certified models include no nano and no FPV drone [D5]. DGCA's August 2025 notice also threatened to cancel registrations made with false "Model RPAS" declarations [D5]. The sibling matrix dossier that should state the learner's exact position is not yet written. Until it is, treat this as an open gate: if you cannot show a registration number for the aircraft you intend to fly, plan a scouting trip (survey, photographs, permissions, a phone-camera recce) and fly in the simulator [D24]. Never tell yourself "it is only 30 g": Rule 14 does not distinguish [D1].

If registration is solved, the rest of the legal stack is lighter for hobbyists. Nano and non-commercial micro pilots need no Remote Pilot Certificate. Nano needs no insurance; micro does [D1][D21]. A micro drone over 250 g without a type certificate must qualify as a "model" (recreational, VLOS), and goggles alone arguably break the VLOS condition; a spotter might rescue the argument but nothing official says so [D18]. That is a reason to keep a first scenic flight on a sub-250 g aircraft.

### 3.2 Which first scenic places are realistic and which to avoid?

Use a four-filter test, in order. Fail any filter and the place is out.

1. **Airspace.** Exact spot green on the DigitalSky map at ≤400 ft; more than 12 km from any airport or in the 8–12 km band only up to 200 ft [D2]. Keep clear of the 25 km land-border band and of large IAF zones: Leh (airport red plus IB zone), Pangong and Nubra (IB zone), Darjeeling, Tawang, Gangtok, Nainital, Shillong, Shimla, Dalhousie, Lansdowne, Ranikhet and Jaisalmer all failed on 15 Nov 2026 [D2]. The big IAF polygons expire between October and December 2027 unless renewed, so this list will shift [D2].
2. **Police and security.** Check the district and commissionerate orders for your dates. Mumbai is banned city-wide on a rolling 30-day basis; Delhi, Bengaluru and others issue event orders; the India Gate dawn shoot of 2 Oct 2026 ended in seizure and an FIR [D3][D14].
3. **Protected places.** ASI monuments, temples, tiger reserves and sanctuaries, yatra routes: no realistic permission for a hobbyist, penalties up to ₹1 lakh (Pilibhit), seizures (Kedarnath, Tirumala), a High Court drone ban at Jawai [D4][D7].
4. **People and land.** Private land needs the owner's written or recorded consent, and nothing in Indian law gives you a right to launch from someone's estate [D21]. Avoid crowds, festivals, funerals and anywhere rumour-driven mobs have attacked strangers (Uttar Pradesh 2025) [D7].

**Candidates the atlases should vet** (zone-only green on one sample point each, 15 Nov 2026) [D2]: Western Ghats and Deccan edge (Mulshi, Bhor, Mahabaleshwar, Panchgani, Lonavala, Satara), Karnataka and Kerala hills (Madikeri, Munnar), Tamil Nadu hills (Ooty, Kodaikanal), coast (Gokarna, Varkala; the over-water part of a beach flight needs its own check, because navy and air-force zones extend offshore) [D2], and Himalayan Himachal (Manali, Kaza in Spiti). Each of these has forest, wildlife or private-estate issues locally: a green sample point is not a site.

**Best first choice for most learners:** a peninsular hill region between October and March, reached by road from Bengaluru, Pune or Chennai, with a landowner's field or a homestay's own clearing. It is low altitude (no thin-air derating, no acclimatisation), warm enough for batteries, and in a season outside the monsoon and the May heat waves [D13]. Himalayan trips (Spiti and similar) come later, after you have flown many ordinary sessions; they add altitude, cold, GPS and RTH hazards, and spotty connectivity [D8].

**Not for a first flight:** Ladakh (red zones; also altitude and a possible Leh–Kargil drone order whose status is unconfirmed [D3]), the Kedarnath and Char Dham corridor (helicopter traffic, bans) [D7], the north-east border states (permits, border bands) and anything inside a city.

### 3.3 Drone and safety setup for a first scenic flight

Pick one of two sensible setups. Setup B and the Neo 2 are under 250 g; the Avata 2 is not.

**Setup A, DJI goggle drone in Normal mode (fastest, most automated).** Neo 2 (151 g; 160 g with the transceiver that goggle flying needs, still nano) or Avata 2 (377 g; micro class, so insurance and the type-certificate question apply) [D18][D22]. Availability in India is a problem: as of Nov 2026 an individual cannot lawfully import either, and dealers sell them only to authorised entities, with no Indian DJI service centre (per [D16]; UNCERTAIN for any given dealer). Check this before you plan around Setup A. Normal mode, Signal Lost Action set to RTH, RTH altitude set above every obstacle at the site, Avata 2 left in Beginner mode (1 m/s) until you have flown a few packs [D25]. Remember Neo 2's 2,000 m ceiling [D8]. DJI RTH needs GNSS, has no obstacle detection during RTH on Avata 2, and on signal loss first flies back 50 m along its route [D8][D11]. DJI activation, linking and updates need internet and an account and must be finished at home [D16][D17].

**Setup B, self-built or bought 3-inch GPS cinewhoop on Betaflight 2026.6.2.** Failsafe: Stage 2 set to GPS Rescue only after you have proved it (≥8 satellites, 10 recommended; test close in over soft grass; heading can be wrong for the first 5–10 s without a compass; strong headwinds can defeat it) [D11]. If not proved, leave the default Drop, which at least is predictable [D11]. Return altitude: Betaflight's default MAX_ALT uses the highest altitude you reached since arming plus 10 m; set a fixed altitude only if you know the terrain [D8]. Switch-test the rescue many times, and rehearse the video-loss drill: trigger rescue to climb, and if video is not back in 20–30 s cancel, disarm and search [D8].

**For both setups:**

- A self-powered buzzer (a 3 g unit lasts up to about 7 h, a 5 g one about 30 h [D11]).
- Goggle DVR recording and an OSD showing coordinates; record the last known position before you walk off [D11].
- Low-battery alarms at Betaflight defaults of 3.50 V (warning) and 3.30 V (critical) per cell, but plan to land at about 3.5–3.6 V per cell [D9].
- A bench failsafe test with props removed and the radio module off, before leaving home [D9].
- Props off for every bench task; never hold an armed quad [D9].
- Conformal-coat and check connectors if the monsoon or salt air is part of the season [D12][D13].
- Keep the radio, video and control gear on India-lawful settings: 2.4 GHz ExpressLRS for control, 5725–5875 MHz for video at 25 mW; avoid 900 MHz and 6 GHz and unlocked "FCC" power hacks [D19]. Check that radio and receiver run the same ExpressLRS major version (3.x and 4.x do not talk) [D22].
- Mode: stay in Angle or the assisted mode until a spotter and a clear field make acro sensible; dives and ridge surfing need acro and many hours [D14].

### 3.4 Checklists (specifications for the printable cards)

Print on A6 cards, laminated, with large type, tick boxes and a pencil. Four cards. Teachers should build these; no good Indian-specific card exists (§9).

**Card 1: pre-trip (T-14 days to T-0)**

- Gate 0 evidence: registration status written down (K1).
- Place: map screenshot at T-14 and T-1 (coordinates, panel visible, date), police orders searched for district and dates, landowner permission obtained and saved (message or written note), local emergency numbers saved (112; DISCOM helpline; railways 139) [D12][D9].
- Kit: props, motors, battery health (internal resistance, no puffing, damaged packs retired), failsafe test passed, GPS Rescue or RTH test passed, buzzer charged, DVR cards formatted, radio and drone same ELRS major version, firmware frozen (do not update the night before) [D9][D12][D22].
- DJI: account, activation and updates done on home Wi-Fi, app logged in, goggles and controller linked [D16][D17].
- Batteries: stored at 3.80–3.85 V until 24 hours before; charge the day before at most; count packs against the transport rule (BCAS two spares by air) [D10][D6].
- Medical and weather: first-aid kit, water, sunscreen; forecast checked; AQI below 300; heat or fog days excluded [D9][D13].
- Money and paper: ID, permits, invoice, insurance (micro), printed cards.

**Card 2: daily (morning of each flying day)**

- Map and police check done in coverage on the day, screenshot saved.
- Weather: wind (gusts matter more than the 10 m average), fog, rain; no flight in lightning or in a thunderstorm (30/30 rule) [D9][D13].
- Packs charged, cool and in a fire-resistant box; charge state noted.
- Site brief with spotter (Card 3).
- Walk the site; locate wires, kite string, nests, animals, helicopters or paragliders [D9][D7].
- Range check and failsafe switch check on the ground; props and screws checked [D9].
- Record plan: shots, packs per window, abort rule.

**Card 3: spotter brief (60 seconds, spoken, then initialled)**

- You watch the drone, not the screen; I fly. Use the clock-face traffic call: "Helicopter, 10 o'clock, high" [D7].
- Stop word "LAND NOW" means I land at once or disarm if over people; you may say it without explaining [D7].
- You also watch people, animals, vehicles and officials; you talk to anyone who approaches while I land first [D7].
- Hand-over: if you lose sight of the drone, say "lost sight"; I climb or disarm per plan [D24].
- Rule for us both: no flying over people; stop if asked by landowner, police or officials [D7].

**Card 4: post-flight and post-trip**

- After each pack: motors and battery temperature, puffing, voltage; storage charge at 3.80–3.85 V per cell once the day ends [D9][D10].
- Evening: back up footage twice (§3.6); note crashes, parts used; count props.
- Post-trip: full inspection, motor and prop swap, battery IR check, firmware log review, spares restock, a written 10-line review (§3.10), and a note of any incident that might count as an accident (K10).

### 3.5 Packs, charging and power on a multi-day trip

**Planning numbers (our estimate).** A 3-inch cinewhoop on 4S 850 mAh flies about 4 minutes of cinematic flying per pack. Two golden-hour windows of 45 minutes each give about 8 packs per window if you swap quickly, so plan 8 packs per window and up to 16 a day. That is about 32 minutes of airtime and about 32 GB of footage per window. A DJI goggle drone with 20–30-minute-class packs needs 3–4 per day (Avata 2 pack 31.7 Wh) [D6]. Check the Wh figures: 12.6 Wh for 4S 850 mAh; whole-bag energy stays modest [D6].

**Transport decides pack count.** By air, Indian airports allow two spare batteries per person plus those in devices; drones go in the hold without batteries; airlines vary; nobody has written down how screeners count FPV packs [D6]. Eight packs on a flight is therefore uncertain: get written confirmation from the airline or go by road or train. Keep all packs in cabin or personal baggage, never in checked baggage or overhead lockers, terminals taped, in a fire-resistant bag, stored at about 3.80–3.85 V per cell [D6][D10]. Trains, buses, ferries and pilgrimage helicopters publish no clear lithium rules; keep packs with you [D6].

**Charging off the grid** (equipment rules from [D10]):

1. Best: carry enough charged packs and skip field charging. Charge at most the day before; keep packs out of a car in the sun (a parked cabin can pass 60 °C [D13]).
2. A USB-C PD power bank (BIS-registered; verify the R-number in BIS Care) driving a PD-input charger: a 20,000 mAh bank refills about five 4S 850 mAh packs (K16) [D10].
3. A large field battery driving a DC charger; ISDT chargers have a minimum-input cut-off (21.5 V for a 6S source) [D10].
4. The car socket only with a charger rated for it, inside the socket rating, and not enough to flatten the car battery [D10].
5. Never charge on a square-wave inverter or UPS; a pure-sine unit sized at 1.2–1.3 times the load only if you must [D10].

Always: balance lead connected, 1C, a hard non-flammable surface, never in a car seat or bed, never unattended, never overnight [D10]. Allow packs to cool first; do not charge below 0 °C (Li-ion permitted charging 0–45 °C; DJI Avata 2 packs 5–40 °C) [D10]. For heat or monsoon trips, store packs in the coolest room you have [D10][D13]. Pack fire: get people out, call 112, do not fight it; toxic gas (hydrogen fluoride) is the danger, so stay out of smoke [D10][D9].

### 3.6 Field repair kit, data backup and the lost-drone protocol

**Field repair kit** (weights are our estimates; ₹ from [D12], Indian retail where listed, otherwise maker-store US$ at ₹94.20, excluding shipping, duty and GST; stock was patchy on 15 Nov 2026 [D12][D23]).

| Item | Quantity | Weight (est.) | ₹ (approx.) |
|---|---|---|---|
| Props for your class | 4 sets (learners) | 4 × 15–20 g for 5-inch; 4 × 5 g for 3-inch | 5-inch ₹189–376 per set; 3.5-inch US$2.99 (₹282) |
| Hex drivers 1.5, 2.0, 2.5 mm; prop tool | 1 set | 80–120 g | tools priced in the build dossier |
| Spare screws and standoffs (M2/M3) | 1 box | 40 g | screw assortment ₹2,542 |
| Battery straps | 5 | 10 g | ₹330–471 |
| XT60 or XT30 connectors | 5 pairs | 20 g | ₹299 |
| 5.8 GHz VTX antenna and RX antenna | 1 each | 10 g | ₹753–1,412 and ₹470 |
| Smoke stopper | 1 | 30 g | ₹753 |
| Portable USB-C soldering iron, solder, flux | 1 | 150–250 g | not captured |
| Pocket multimeter | 1 | 100 g | not captured |
| Zip ties, electrical tape, double-sided tape | 1 each | 60 g | small |
| Spare microSD cards | 2 | 4 g | not captured |
| Cleaning: tissue, 99% isopropyl alcohol (water landings) | 1 | 100 g | small |
| Gloves, torch, closed shoes, a stick for grass | 1 | 300 g | small |
| Whoop or 3-inch: spare motors | 2 | 10 g | whoop motor ₹1,035–1,129 each |
| Total field consumables for a 5-inch quad | — | about 0.9–1.3 kg with tools | ≈ ₹5,730–7,450 (home spares add ≈ ₹8,760–13,250) |

Leave at home what ends the session anyway: spare flight controller, ESC, arms [D12]. Keep a DJI quad's props, a spare battery and the manufacturer's tools; you do not open a DJI drone [D12].

**Data backup.** At 58.5 GB per hour (O4 Pro 4K60), 30 minutes of recording is about 30 GB. One window of 8 packs (about 32 minutes) is about 32 GB, and a full flying day of two windows is about 60 GB. With a short Day 3 window, plan 90–100 GB for the trip [D15]. Plan: two cards per day, copy each card to a laptop and a second SSD each evening, verify by opening a clip, and only then reformat. Keep one copy on a different person. Goggle DVR is your lost-drone insurance (the last frames show where the quad fell) [D11].

**Lost-drone protocol** (our synthesis of [D11][D12][D1]):

1. Keep your eyes on the last known spot; note the compass bearing and landmark; check the OSD coordinates on the DVR.
2. Wait for GPS Rescue or RTH only while you can see a plausible safe path; if video is not back in 20–30 s, cancel, disarm and search [D8].
3. Walk with the spotter in daylight; carry water and phone; turn on the buzzer by powering from a separate switch if fitted; use the coordinates on a map.
4. Never climb, wade or enter private land uninvited to reach it; never touch power lines, transformers or railway wires (railway overhead lines carry 25,000 V); report to the DISCOM or railway helpline [D12].
5. If you cannot recover it, write down the time, place and last altitude. Rule 30 treats a drone that "goes missing or is completely inaccessible" as an accident to be reported within 48 hours through the Digital Sky platform; no working reporting route was found after the eGCA move, so the safest practice is an e-mail to drone.dgca@gov.in within 48 hours, which [D1] recommends as its own synthesis, not an official procedure; and the 2025 Accident Rules add a 24 h notice for approved drones. Report in good faith and keep the written trail (K10) [D1].

### 3.7 Connectivity, offline proof and the Rule 21 check

**Before leaving coverage (T-14 to T-1).**

- **Maps.** Check the DigitalSky map for the exact lat-long at T-14 (planning) and at T-1 (go/no-go). Save screenshots showing the zone panel, coordinates and date. The map is open without login at digitalsky.aai.aero/digital-sky-map; first load is about 4.7 MB [D2]. Do not use the old DGCA address (expired certificate) [D2].
- **Police and district orders.** Search for orders for the district and dates; screenshot them [D3].
- **Permits.** Obtain every permit online first; carry printouts and a phone copy (§3.8).
- **DJI.** Activate, link, update the aircraft, goggles and controller on home Wi-Fi; then stop updating [D16][D17]. Unactivated O4 units are limited to ≤20 mW and goggle menus are locked [D16]. Forum reports suggest DJI Fly logs out after a month offline and that flight-safety data updates need a connection; we could not open an official DJI statement, so UNCERTAIN: test your airplane-mode behaviour at home the week before.
- **Offline copies.** Offline maps for the area (any mapping app), a PDF of this plan, the checklists, emergency numbers, the owner's contact.

**Offline proof pack (paper plus phone, all dated).** Map screenshots (T-14, T-1, morning-of), police-order screenshots, landowner permission, registration evidence and purchase invoice, ID, permits, insurance (micro), the aircraft weight (all-up including battery and camera) written down [D1], DJI activation screenshot, flight plan. None of this is a legal defence by itself; it shows good faith and speeds up any police conversation [D3].

**If the Rule 21 check cannot be repeated on site.** No official guidance exists. Rule 21 requires a check before every operation [D1]. Our recommended decision rule, in order:

1. Do the morning check where you have coverage (the last town, a hotel with Wi-Fi) within a few hours of flying, and write the time. A permanent zone change cannot take effect sooner than 7 days after the map update (Rule 23), so a screenshot at T-1 stays valid for permanent zones [D2]. The residual risks are temporary red zones (up to 96 hours, observed with 35 minutes' notice) and police orders [D2][D3]; these usually follow VIP visits, events and security alerts, which are visible in news and local police pages the day before.
2. If you have no coverage at all and the day's news shows an event or alert nearby, do not fly.
3. If you have no coverage, no event and a T-1 screenshot, the strict legal position is that the check was not repeated; the defence in Rule 49(3) covers breaches caused by weather or other causes beyond your control, not a skipped check [D1]. We therefore classify an unchecked flight as a calculated risk; the conservative course is not to fly. This is not legal advice and is UNCERTAIN.

### 3.8 Permits, entry fees and what they cost

- **Ladakh.** The Inner Line Permit is for foreign tourists; Indian tourists pay an environmental (green) fee, ₹400 per person in the Oct 2021 LAHDC notice, plus Red Cross and wildlife fees mentioned on the portal; local travel agents give a 10% discount on the total [S1][S2][S3]. The fee amount in 2026 was not confirmed (UNCERTAIN). Ladakh is anyway not a first-flight region (§3.2).
- **Sikkim.** Indians need a permit for Nathu La, Tsomgo and parts of North Sikkim; the state announced an online QR-coded system on 22 Nov 2025 (launch unconfirmed) [S5]. Sikkim's tourism site, read on 27 Nov 2026, says domestic permits for Tsomgo and Nathu La are issued through the police check post (vehicle permit) and the Tourism Department, via a registered travel agency; it does not mention the QR system [S7]. This area sits in a restricted drone belt (Gangtok sample failed [D2]).
- **Arunachal and other north-eastern states.** A tourist e-ILP is issued online for Arunachal; the fee was not found on its portal (UNCERTAIN); several north-eastern states require a state-entry permit for domestic visitors [S4][S6].
- **Himachal (Spiti).** Search summaries said Indians need no inner-line permit for Spiti and Kaza beyond ID registration at checkposts, but no official notice was opened (UNCERTAIN) — confirm with the SDM office at Kaza.
- **National park or sanctuary entry:** drones are effectively not permitted, so these are not a first-flight cost [D4].

Permits for drones themselves: none for green zones (Rule 22); yellow or red needs ATC or ministry approval with no published processing time; aerial filming permission needs at least 2 months and applies to production crews [D2][D4].

### 3.9 The worked example: Coorg weekend, Fri 10 – Sun 12 December 2027

**Premises.** Learner has cleared Gate 0, has 20+ real packs of experience and a sub-250 g 3-inch GPS cinewhoop (Setup B) or Neo 2 (Setup A), a friend as spotter, and a homestay owner near Madikeri who has agreed in writing to a launch field. Dates are illustrative; the weekday check is our own (10 Dec 2027 is a Friday). Sunrise at Madikeri on 11 Dec 2027 is about 06:38, sunset about 18:02 (our NOAA-formula calculation, ±3 min). It is outside the monsoon and the May heat wave, and in the peninsula's best season [D13]. Winter mist is possible: plan flexible windows.

**T-14 (Fri 26 Nov 2027).** Map check on the exact field (screenshot); search district orders; confirm the owner's permission; confirm that no ASI monument, temple or sanctuary is within sight of the field; rehearse GPS Rescue over soft grass near home; book the homestay (with a reliable power socket); agree the spotter card.

**T-7 (Fri 3 Dec).** Full bench test with props off; failsafe test; update nothing after today. DJI route: activation and updates done. Pack the field kit (§3.6) and the proof pack (§3.7).

**T-1 (Thu 9 Dec).** Go/no-go: map (zone clear), police orders (none), weather and fog forecast, AQI, packs charged to storage then topped up. Download offline maps; tell a third person your plan, location and return time.

**Day 1 (Fri 10 Dec).** Drive from Bengaluru (about 250 km each way; allow 6–7 hours, estimate). Arrive by early afternoon, meet the owner, walk the site (§3.10), mark launch pad, landing pad, hazards. No flight today unless the survey is complete before 16:30 and the light is good. Evening: charge supervised, back up nothing yet, set the alarm.

**Day 2 (Sat 11 Dec), the flying day.**

- 06:00 morning map and police check on the homestay's data connection; screenshot; weather check; spotter brief; range and failsafe checks.
- 06:45–07:30 first window (sun 0–6° elevation): 8 packs maximum. Shots: slow rising reveal from the field edge, one gentle orbit of a tree at 10–20° uptilt [D14]. Fly the line once at slow speed before recording [D14].
- 07:30–15:30 rest; charge; back up; eat; no flight in midday glare.
- 16:30–17:45 second window: 8 packs; a low push-in toward the valley; a rising top-down over open ground. Land at 3.5–3.6 V per cell [D9].
- 18:00 stop at sunset; storage-charge packs; copy footage twice; log.

**Day 3 (Sun 12 Dec).** Optional short morning window if conditions are good; pack and review; drive home; keep packs in your cabin or personal baggage.

**Abort triggers.** Anyone approaching or filming you; any official; a helicopter or paraglider; GPS below 10 satellites; wind gusts near the drone's rating (10.7 m/s for DJI Avata 2/Neo 2) [D9]; fog; the owner withdrawing consent; smell or heat from a pack.

### 3.10 Site-survey routine and the on-the-day spotter brief

**Survey (20–30 minutes, daylight, with the spotter).**

1. Confirm with the owner: where you may stand, which areas are private, workers, animals, neighbours; ask who else might call the police; take a photo of the owner and agreement.
2. Walk the launch and landing area for wires, poles, kite string (manja), cattle, dogs, monkeys, nests, loose paper or plastic; black kites dive at people near nests [D9].
3. Mark the pad and the abort landing area with bright markers; note the highest ground on the return line (K12).
4. Check the horizon: roads, houses, school, temple, military or police posts, helipads; Kedarnath-like helicopter lanes [D7].
5. Check radio: walk-test link and video at the edge of the planned area; no flying beyond sight (hobby flying stays in sight and below 400 ft) [D8].
6. Sun angle at the two windows; phone compass.
7. Plan the lines: one slow reveal, one orbit; no shots over roads or houses.
8. Decide the quick-exit rule: if in doubt, land.

**On the day:** the spotter reads the brief (Card 3); the pilot calls "arming", "launching", "landing"; the spotter calls hazards. An uninvited visitor means you land first, then talk, show papers and footage, and stop if asked [D7]. In Uttar Pradesh, inform the police station before public flying under the state's 2023 SOP; elsewhere a courtesy call is still sensible, though not required by the Drone Rules [D7].

### 3.11 What usually goes wrong on a first scenic outing

Ranked by our judgement from the dossiers (a synthesis, not a measurement):

1. **Place fails late.** The spot turns out red, covered by a police order, a monument, a sanctuary or a temple; or someone objects. Counter: the four-filter test and a T-1 check [D2][D3][D4].
2. **Video or GPS drops.** Ridges, foliage and few satellites cause link loss; rescue heads the wrong way for the first 50–80 m without a compass [D11][D8].
3. **Not enough packs, or no power.** Power cuts, an unusable inverter, forgotten charger. Counter: pack count and a PD power bank (K16) [D10].
4. **Heat and cold.** DJI gear is rated to 40 °C; a parked car can pass 60 °C; cold packs sag [D13].
5. **Crash on first outing.** Props and motors go first; antennas and wires next [D12].
6. **People.** Curious crowds, suspicion, police, kites, animals [D7][D9].
7. **Paperwork and data.** Forgotten permission, no proof, a card corrupted, footage unbacked-up (§3.6).
8. **Wasted light.** Spending the golden window on setup. Counter: survey the day before (§3.10) [D14].
9. **Rushing.** Flying above skill because the view is beautiful; keep to assisted modes and slow lines [D14][D24].

## 4. Data tables

**Table A. Trip budget, ₹ (estimates unless marked; two people, road trip, December 2027 prices unknown so Nov 2026 assumptions used; replace with live quotes)**

| Item | Scenario A: Coorg 3 days from Bengaluru | Scenario B: Spiti 8 days from Delhi (later trip) |
|---|---|---|
| Transport (hired car with driver, shared) | ₹9,000–14,000 | ₹45,000–70,000 |
| Lodging (rooms with power) | ₹5,000–9,000 (2 nights) | ₹14,000–24,500 (7 nights) |
| Food (2 people) | ₹4,800–7,200 | ₹14,400–22,400 |
| Permits, ILP/PAP, park fees | ₹0 | ₹0–3,000 (Indians: no ILP for Spiti reported, unconfirmed) |
| Landowner thank-you or site fee | ₹0–2,000 | ₹0 |
| Medical and altitude supplies | negligible | ₹500–1,500 |
| Trip consumables top-up (props, antenna, tape) | ₹1,000–2,500 | ₹2,000–5,000 |
| Contingency | +12% | +15% |
| **Total** | **≈ ₹22,000–39,000** | **≈ ₹87,000–1,45,000** |

Not counted: the drone, goggles and radio; the field kit (≈ ₹5,730–7,450 once [D12]); micro-drone insurance (≈ ₹2,500 plus tax for ₹5 lakh third-party cover at NICL, but a UIN is expected [D21]); airfares. Ladakh green fee if you visit as tourists: ₹400 per person at the 2021 rate [S3]. Fees found: only ₹400 (Ladakh); the rest are unverified or unavailable (UNCERTAIN).

**Table B. Per-day pack plan (our estimate)**

| Drone | Pack | Energy | Airtime per pack | Packs per day | Power needed to recharge a day's packs |
|---|---|---|---|---|---|
| 3-inch cinewhoop | 4S 850 mAh | 12.6 Wh | ~4 min | 8–16 | ≈100–200 Wh drawn, so mains or two power banks |
| DJI Avata 2 | 2,150 mAh Li-ion | 31.7 Wh | ~15–20 min | 3–4 | ≈100–130 Wh |
| Whoop 1S | 300–600 mAh | 1.1–2.2 Wh | ~3–4 min | 8+ | small |

**Table C. Offline proof pack**

| Document | Where from | Dated? | Format |
|---|---|---|---|
| Map screenshots (T-14, T-1, morning-of) | DigitalSky map | yes | phone and paper |
| Police-order screenshots | Police or district pages, news | yes | phone |
| Landowner permission | Owner (message or note) | yes | phone and paper |
| Registration, invoice, weight sheet | eGCA, retailer | n/a | paper |
| Permits (e.g., Ladakh fee receipt) | Portals | yes | paper and phone |
| DJI activation screenshot | App | yes | phone |
| Insurance (micro) | Insurer | yes | paper |
| Emergency numbers (112; DISCOM; 139) | [D9][D12] | n/a | paper |

## 5. India-specific notes

- Most of the legal trouble is in the first gate: no registration route for hobby drones [D5].
- Metro skies are red or police-banned; the nearest green land is 3–19 km out [D2]. Weekly practice should therefore be simulator-based [D24].
- Seasons: peninsula October–March; north plains October and February–March; Ladakh May–September; avoid May heat and the monsoon [D13].
- Winter fog in the north is a visibility problem, not a radio problem [D13].
- Crowds and suspicion are a real hazard (UP rumours; temple vigilance) [D7].
- Electricity: 230 V, 50 Hz; power cuts common; do not charge on square-wave inverters [D10].
- Spares are slow to arrive; carry the kit and keep a home stock [D23].
- Airline rules favour two spare batteries per person; plan road trips [D6].
- Language: carry a short note in the local language explaining the flight and the owner's permission (suggestion).
- Dec 2027 is when large IAF zones may expire or renew [D2].

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Green on the map means I may fly." | It is the first check only; police orders, monuments, wildlife and temple rules apply on top [D4][D3]. |
| "My drone is 30 g, so no rules." | Every drone needs a UIN unless exempted; nano is exempt only from type certificate, RPC and insurance [D5][D1]. |
| "I will check the map when I get there." | Hill sites often have no data; the map is heavy to load; temporary red zones can appear in 35 minutes [D2]. |
| "I can carry ten packs on the flight." | Indian airports allow two spares per person; confirm with the airline [D6]. |
| "The DJI drone flies out of the box." | Activation, internet, updates and linking come first [D17]. |
| "GPS Rescue will save me." | It can fail even when set up correctly, and GPS can be jammed or spoofed near borders [D11][D8]. |
| "A power bank on the plane can charge my pack." | Charging power banks on board is banned, and they go in cabin baggage only [D6]. |
| "I'll climb up to fetch it." | Kite and drone retrievals have caused electrocutions and drownings; no drone is worth your life [D12]. |
| "Any beach or lake is fine." | Navy and air-force zones extend offshore; check the over-water part too [D2]. |

## 7. Uncertainty, disagreements, fast-changing items

- **Gate 0 is unresolved:** the registration suspension may be lifted or the Drone Bill may change the rules; the draft Civil Drone Bill 2025 is still a draft [D5][D20].
- **Spotter and goggles:** whether a spotter makes goggle flying a VLOS flight for a micro drone is unsettled [D18].
- **400 ft datum:** undefined [D2].
- **Accident reporting route:** none found after eGCA move [D1].
- **BCAS pack count:** how screeners count FPV packs is not written down [D6].
- **Permits:** Ladakh green fee 2026 amount (the portal still says the existing fee structure continues), Arunachal e-ILP fee, Sikkim online QR launch, Spiti for Indians: not confirmed (§3.8).
- **DJI offline behaviour:** an official rule was not found (§3.7).
- **Rule 21 offline:** no official guidance; our rule is a recommendation (§3.7).
- **Missing inputs:** the legal-status matrix, both destination atlases and the roadmap dossier were not available; this dossier must be re-synced when they land.
- **Prices and zones move:** re-verify ₹ and zone data before the trip; the IAF polygons expire Oct–Dec 2027 [D2].

## 8. Teaching hooks

- **Five gates diagram:** law, place, skill, kit, connectivity; the trip only launches when all five are green.
- **Four-filter site test widget:** inputs are the map colour, police orders, protected-place flag and landowner consent; output is a go/no-go with the reason.
- **Pack-planning calculator:** airtime window ÷ minutes per pack = packs; Wh = Ah × V; cabin count against BCAS two-spare rule; power-bank refill = bank Wh × 0.9 ÷ pack Wh.
- **Golden-window timer:** sunrise plus 30 minutes; show elevation versus time for a chosen latitude.
- **Offline-proof checklist builder:** tick items, produce a printable A6 card.
- **Lost-drone role-play:** the learner has a DVR frame and last coordinates and must choose the next five actions.
- **Budget slider:** distance, nights, group size.
- **Printable A6 cards:** four, as specified in §3.4.

## 9. Best existing learning material (curated)

I did not open these pages in this session; they were rated by the authors of the internal dossiers that cite them, and the links are listed here for convenience. Please re-verify before linking from the site.

| # | Resource | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Preparing for FPV Session: Checklist — Oscar Liang | https://oscarliang.com/fpv-drone-pre-flight-checklist/ | article | 2024-04 | beginner | GOOD (per [D12]) | Pre-flight and field kit list | Not India-aware |
| R2 | The Field Kit That Saved Our Flying Sessions — Unmanned Tech | https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-field-repair-kit-what-to-bring-flying-field | article | 2026-05 | beginner | GOOD (per [D12]) | What to carry for field repairs | UK-based |
| R3 | Field charging — Oscar Liang | https://oscarliang.com/field-charging/ | article | 2023-02 | intermediate | GOOD (per [D10]) | Field LiPo as a charging source | No USB-C PD or power banks; not India-aware |
| R4 | Leh District Tourist Management System | https://www.lahdclehpermit.in/ | official portal | live (opened 2026-11-27) | n/a | official | Ladakh visitor fees and health advisory | Foreign-tourist ILP versus Indian green fee only |

**Is existing material good enough?** For generic pre-flight checks, kit lists and field charging, existing English material is good enough: link it. For everything that makes the trip Indian and lawful — the five gates, the zone and police filters, offline proof, the Rule 21 fall-back, pack counts under Indian airline rules, permits and ₹ budgets, spotter brief with Indian hazards, the lost-drone protocol with railway and DISCOM numbers — no good material exists, so we must build it. The printable cards and the worked example should be built by the teachers.

## 10. Open questions

1. How is an individual meant to register a hobby drone now? (D5 open; not answered here.)
2. Does DGCA or MoCA accept a spotter as meeting VLOS for goggle flying?
3. What does Rule 21 require when the map cannot be loaded?
4. 2026 Ladakh green-fee amount, Red Cross and wildlife fees.
5. Arunachal e-ILP fee and validity; other states' entry permits.
6. Whether Spiti needs any permit for Indian citizens (checkpost ID only reported).
7. DJI Fly offline log-out period and flight-safety data updates (official statement not found).
8. How airport security counts FPV packs under the two-spare rule.
9. Exact rule on landowner consent and trespass for hobby launches; Karnataka police practice.
10. Local status of Madikeri-area forests, estates and any district orders in December 2027 (the example uses an illustrative field).
11. Weights and ₹ of tools (soldering iron, multimeter) and a battery-safe box in India.
12. Whether the destination atlases agree with the candidate list in §3.2.

## 11. Sources

**Internal dossiers (all in research/dossiers/; each carries its own primary sources):**

- [D1] india-drone-law-in-force
- [D2] india-airspace-map-zones
- [D3] india-police-orders-and-security-areas
- [D4] india-protected-places-heritage-wildlife
- [D5] india-registration-uin-egca
- [D6] travel-with-gear-and-batteries
- [D7] flying-among-people-india
- [D8] mountain-and-long-range-flying
- [D9] flight-safety-checklists
- [D10] charging-and-lipo-safety-india
- [D11] gps-failsafe-recovery
- [D12] crashes-maintenance-repair
- [D13] flying-environment-india
- [D14] cinematic-shot-craft
- [D15] hd-cameras-and-stabilisation
- [D16] goggle-drones-and-dji-route
- [D17] first-day-setup
- [D18] india-fpv-goggles-vlos-legality
- [D19] india-wireless-wpc
- [D20] india-drone-law-watch
- [D21] india-insurance-liability-privacy
- [D22] beginner-products-2026
- [D23] india-spares-repairs-used-market
- [D24] skill-ladder-and-practice-plan
- [D25] learning-curve-timeline

**External sources opened in this session:**

[S1] Leh District Tourist Management System (permit portal) — LAHDC Leh / District Administration Leh — https://www.lahdclehpermit.in/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A (TLS certificate expired on fetch; text cross-checked with S2, S3)
     Supports: fees include environmental fee, Red Cross Fund and wildlife fee; payable online; 10% discount via local travel agents; 48 h acclimatisation advisory.

[S2] FAQs — Leh District Permit Tracking System — https://www.lahdclehpermit.in/faq/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: "The inner line permit is applicable only to foreign tourists"; protected-area permits for foreign nationals for Pangong, Nubra, Khardung La, Tso Moriri.

[S3] Notice: Collection of Environmental Fee (Green Fee) — Office of the Deputy Commissioner/CEO, LAHDC Leh — https://www.lahdclehpermit.in/uploads/2021102013.pdf
     Published/updated: 2021-10-14 (file dated 2021-10-20) · Accessed: 2026-11-27 · Tier: A
     Supports: Environmental fee of Rs.400 per person through the online portal; fee in force since 2012 order.

[S4] Tourist eILP — Government of Arunachal Pradesh — https://eilp.arunachal.gov.in/
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: Tourist e-ILP issued online (portal v3.0 rolled out from 17 Nov 2022); fee not stated on the pages read.

[S5] Sikkim Set To Launch QR-Based Permits For High-Altitude Areas Like Nathula And Lachen — Outlook Traveller — https://www.outlooktraveller.com/News/sikkim-set-to-launch-qr-based-permits-for-high-altitude-areas-like-nathula-and-lachen
     Published/updated: 2025-11-24 · Accessed: 2026-11-27 · Tier: B
     Supports: Sikkim preparing online RAP/PAP with QR-coded permits for Nathu La, Tsomgo Lake, Lachen, Lachung and Zuluk; announced 22 Nov 2025.

[S6] From colonial lines to protected zones: why Indian citizens need permits to visit parts of India — Business Today — https://www.businesstoday.in/india/story/from-colonial-lines-to-protected-zones-why-indian-citizens-need-permits-to-visit-parts-of-india-562040-2026-10-17
     Published/updated: 2026-10 · Accessed: 2026-11-27 · Tier: B (only the lead paragraphs loaded)
     Supports: several north-eastern states mandate a full state-entry permit for domestic visitors; other states and UTs restrict border zones or protected habitats.

[S7] Protected Area Permits (PAP) — Tourism & Civil Aviation Department, Government of Sikkim — https://sikkimtourism.gov.in/pap
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A (JavaScript page, read with tools/render.js)
     Supports: domestic permits for Tsomgo and Nathu La issued via police check post and registered travel agency; Nathu La closed to foreigners.

[S8] DJI Avata 2 specs — DJI — https://www.dji.com/avata-2/specs
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: take-off weight about 377 g; max take-off altitude 5,000 m; max wind resistance 10.7 m/s (Level 5); about 23 min.

[S9] DJI Neo 2 specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated · Accessed: 2026-11-27 · Tier: A
     Supports: 151 g (160 g with Digital Transceiver); max take-off altitude 2,000 m; max wind resistance 10.7 m/s (Level 5).

[S10] Drone Rules page — DGCA — https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?page=5068/4998/servicename
     Published/updated: live page · Accessed: 2026-11-27 · Tier: A
     Supports: banner "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until further notice."

[S11] The Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-27 · Tier: A (original text; read with the 2022–2024 amendments in [D1])
     Supports: Rules 5, 13, 21, 23, 24, 30, 36, 44, 49 as cited in this dossier.

[S12] Betaflight releases and Failsafe guide — Betaflight — https://github.com/betaflight/betaflight/releases ; https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: live pages · Accessed: 2026-11-27 · Tier: A
     Supports: release 2026.6.2 listed; failsafe Stage 2 defaults to disarm and drop; failsafe_delay 1.5 s by default in 4.5.

Not opened and therefore not cited: DJI forum and DJI GEO pages (failed to load), search-result summaries for Sikkim fees and Spiti permits, and the Kinnaur government page (no permit text found).

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | Draft-v2, not yet reviewed | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Non-TC drone registration suspended; banner live (K1) | confirmed | Banner re-read on DGCA page on 27 Nov 2026. | [S10] |
| Rule 21 mandatory pre-flight check; Rule 49(2) red/yellow breach cognizable; 49(3) defence; 49(4) other laws apply (K2, K7) | confirmed | None. | [S11] |
| Rule 23: zone change no sooner than 7 days; temporary red zone up to 96 h (K3) | confirmed | None. | [S11] |
| Rule 30: accident incl. missing or inaccessible drone, report within 48 h (K10) | corrected | Rule says report "through the digital sky platform"; added that no such function was found and that [D1] advises e-mail to drone.dgca@gov.in as its own synthesis. | [S11][D1] |
| Nano ≤250 g needs no type certificate, pilot certificate or insurance (K9) | confirmed | None. Rules 13, 36, 44 checked. | [S11] |
| "Both setups under 250 g" (§3.3) | corrected | Avata 2 is about 377 g (micro class). Neo 2 is 151 g, 160 g with the transceiver goggle flying needs. | [S8][S9] |
| Neo 2 2,000 m; Avata 2 5,000 m; 10.7 m/s wind (K18, §3.9) | confirmed | None. | [S8][S9] |
| DJI Setup A availability in India | outdated | Added caveat: individuals cannot lawfully import; dealers sell only to authorised entities; no Indian service centre (per [D16]; not re-opened). | [D16] |
| Betaflight 2026.6.2 current; default failsafe Drop after 1.5 s (K11) | confirmed | None. | [S12] |
| Packs and footage per day (§3.5, §3.6) | corrected | Text said 8 packs a day but the plan and Table B use 8 per window (up to 16). Footage restated: about 32 GB per window, about 60 GB a flying day. | Own arithmetic (58.5 GB/h) [D15] |
| Pack arithmetic: 12.6 Wh; power bank refills 3 or 5 packs (K15, K16) | confirmed | Recomputed; Table A totals also rechecked (₹22,000–39,000; ₹87,000–1,45,000). | Own arithmetic |
| Sunrise 06:38 and sunset about 18:02 at Madikeri, 11 Dec 2027 (K25) | confirmed | Recomputed with the NOAA formula: 06:38 and 18:03, inside the stated ±3 min. | Own calculation |
| BCAS two spare batteries; drones in hold without batteries (K14) | confirmed | Checked against [D6], which quotes the BCAS list and IndiGo and Air India pages; BCAS list itself not re-opened. | [D6] |
| Micro insurance about ₹2,500 for ₹5 lakh at NICL (K9) | confirmed | Matches 0.50% in [D21]; not re-opened. Added nothing; [D21] notes a main online channel does not sell to hobbyists. | [D21] |
| Sikkim permits for Nathu La, Tsomgo; QR system (K22, §3.8) | corrected | Added the official Nov 2026 position: police check post and registered travel agency; QR launch still unconfirmed. | [S7][S5] |
| Ladakh green fee ₹400 (K21) | uncertain | Portal still says the existing fee structure continues; 2026 amount still not shown. | [S1][S3] |
| Puri red zone to 25 Sep 2028 (K24) | uncertain | Confidence lowered from VERIFIED to PROBABLE; [D4] has two Tier B reports and no official notice. | [D4] |
| Draft Civil Drone Bill 2025 still a draft (§7) | confirmed | Per [D20], checked 15 Nov 2026 against Parliament and PRS pages; not re-opened. | [D20] |
| Missing sibling dossiers (header note) | outdated | The legal matrix and both atlases now exist; flagged for a re-sync, not merged here. | research/dossiers/ |
| Not re-verified | uncertain | ₹ prices of the field kit and the US$ rate (₹94.20); the O4 20 mW activation limit; ELRS 3.x/4.x split; these rest on [D12][D16][D22]. | [D12][D16][D22] |
