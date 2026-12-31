# Flight safety: pre- and post-flight checks, bench safety and Indian field hazards

- **Topic ID:** flight-safety-checklists
- **Part:** H. Setup, safety and maintenance
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

Most FPV injuries and lost quads have dull causes: a quad armed on the workbench with its propellers on, or a skipped two-minute check in the field. Spinning props behave like blades, and stiff carbon-fibre props cut slightly deeper and chip into the wound. The first rule is therefore simple: take the props off whenever you work on the bench, and never hold an armed quad. Before every flight, check the props, screws, battery, radio and failsafe, and make sure your goggles are recording. Then check the place: weather, people, power lines, birds and, in India, kite strings, monkeys and dogs. After every flight, check the motors and the battery for heat, damage and voltage.

India adds hazards that Western guides rarely mention. Black kites in cities dive at people who come near their nests. Kite festivals in January–February and on 15 August fill the sky with almost invisible synthetic string (*manja*). Forest-fire season runs from about November to June nationally; Uttarakhand formally treats 15 February to 15 June as fire season. Heat waves peak in May, and winter air in several regions, the north above all, often reaches "Poor" to "Severe".

Your own body is part of the system. Do not fly in the midday sun on heat-wave days, or when the Indian AQI is above 300. Carry water, a small first-aid kit and a way to smother a burning battery. Remember that **112** is India's single emergency number.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Betaflight's first bench-safety rule | Never arm with propellers fitted unless you intend to fly; remove props for first setup, firmware flashing, or "if in any doubt" | VERIFIED | [S2] | 2026-11 |
| K2 | Never hold an armed quad with props on | Betaflight says so in capitals; runaway causes include props on wrongly, wrong motor order or direction, wrong FC orientation | VERIFIED | [S3] | 2026-11 |
| K3 | Betaflight default low-battery warning | 3.50 V per cell (`vbat_warning_cell_voltage = 350`) | VERIFIED (2025.12); UNCERTAIN for 2026.6 | [S6][S5] | 2026-11 (2025.12 CLI reference; 2026.6 not re-checked) |
| K4 | Betaflight default critical battery alarm | 3.30 V per cell (`vbat_min_cell_voltage = 330`) | VERIFIED | [S6][S5] | 2026-11 |
| K5 | Practical landing point for a standard LiPo | Start landing at about 3.5–3.6 V per cell; 3.0 V is a lower limit, not a target | PROBABLE | [S9] | 2026-11 |
| K6 | Betaflight default failsafe | Stage 1 lasts 1.5 s (`failsafe_delay = 15`), then Drop (disarm and fall) | VERIFIED | [S6][S4] | 2026-11 |
| K7 | How to test failsafe on the bench | Props removed; disable the radio's transmitter module; check RXLOSS on the OSD and that motors stop after Stage 1 | VERIFIED | [S4] | 2026-11 |
| K8 | Main injury mechanism of small rotors | Lacerations; stiffer (carbon-fibre) blades cut slightly deeper and can chip carbon into the wound; blade guards stopped cuts until they failed at ≈3.5 ft/s (≈1.1 m/s) equivalent impact | VERIFIED | [S21] | 2021 (tests 2016–17) |
| K9 | Rotor rotational energy scales with diameter | ≈ k·D³ (ASSURE), so a 5-inch prop holds ≈69× the energy of a 31 mm whoop prop | VERIFIED (scaling) + arithmetic | [S21] | stable |
| K10 | Rated wind resistance of DJI Avata 2 and Neo 2 | 10.7 m/s (Level 5, ≈38.5 km/h); both rated −10 to 40 °C | VERIFIED | [S17][S18][S19] | 2026-11 |
| K11 | DJI flight-environment bans | No flying in rain, snow, fog, lightning or winds over 10.7 m/s (Avata 2); not near bird flocks; not where there is a risk of fire | VERIFIED | [S16] | 2025-01 |
| K12 | Lightning 30/30 rule (NDMA) | Go indoors if thunder follows lightning within 30 s; stay in for 30 min after the last thunder | VERIFIED | [S34] | 2018 |
| K13 | Lightning deaths in India | About 2,560 in 2023, which is 39.7% of the 6,444 deaths from forces of nature (NCRB ADSI 2023). NDMA's older figure was "more than 2,500 per year" | VERIFIED | [S62][S34] | 2023 |
| K14 | IMD heat-wave criterion, plains | Max ≥40 °C and departure 4.5–6.4 °C (heat wave) or >6.4 °C (severe); or actual max ≥45 °C (heat wave) / ≥47 °C (severe) | VERIFIED | [S25] | page live 2026-11 |
| K15 | Heat-wave season | March–June, peak in May | VERIFIED | [S25] | 2026-11 |
| K16 | Avoid sun on heat-wave days | Avoid going out 12:00–15:00; newcomers from cooler places need about a week to acclimatise (10–15 days in full) | VERIFIED | [S27][S26] | 2026-05 |
| K17 | Heat-stroke danger signs and action | Core temperature ≥40 °C with confusion, unconsciousness or no sweating: call 112 and cool at once with cold water and fanning | VERIFIED | [S27] | 2026-05 |
| K18 | US heat-index "Danger" band | 103–124 °F (39.4–51.1 °C); full sun can add up to 15 °F (≈8 °C); NDMA says the US chart is not directly applicable in India | VERIFIED | [S29][S26] | 2026-11 |
| K19 | India's National AQI bands | Good 0–50, Satisfactory 51–100, Moderate 101–200, Poor 201–300, Very Poor 301–400, Severe 401–500 | VERIFIED | [S30] | 2026-11 |
| K20 | MoHFW advice at Very Poor and Severe AQI | General public: avoid outdoor physical activity (Very Poor: especially morning and late evening); vulnerable people: stay indoors | VERIFIED | [S31][S32] | 2025-11 |
| K21 | Kite-flying seasons | Makar Sankranti and Basant Panchami (January–February) and Independence Day (15 August) | VERIFIED | [S48][S49] | 2019, 2025 |
| K22 | Delhi drone ban around Independence Day | All drones banned across Delhi 2–16 August 2026 under s.163 BNSS | PROBABLE (order text re-read 27 Nov 2026 in one Tier B source; double-sourced in the police-orders dossier). It was the 2026 order; expect a new order each year | [S50] | 2026-08 |
| K23 | Delhi black kites defend nests against people | Repeated dive-bombing, sometimes striking with open talons; intensifies through the breeding cycle (101 nests, 657 trials, 2013–16) | VERIFIED | [S45] | 2018 |
| K24 | Birds and drones in general | Breeding birds sometimes attack drones; approaching flights provoke more active responses | VERIFIED | [S46][S47] | 2016–17 |
| K25 | Animal-bite first aid in India | Wash with soap and running water for about 15 min, then seek rabies post-exposure treatment; monkeys can transmit rabies | VERIFIED | [S42][S43][S44] | 2026-11 |
| K26 | Burn first aid | Cool with cool running water ≈20 min (within 3 h); no ice, oil, butter, toothpaste or pastes; chemical burns need hospital | VERIFIED | [S36][S37] | 2026 |
| K27 | Uttarakhand fire season | 15 Feb–15 Jun (or until the rains); lighting fires or smoking in forests in this period is a punishable offence | VERIFIED for 2025; UNCERTAIN for 2026 | [S52] | 2025-10 |
| K28 | National forest-fire season | FSI monitors November–June; critical windows: north and central India last week of Feb to 3rd week of Jun, south 1st week of Feb to 1st week of Apr, north-east early Mar to 3rd week of Apr | VERIFIED | [S54][S53] | 2024 (2012 for windows) |
| K29 | Toxic gas from a burning lithium pack | 20–200 mg hydrogen fluoride per Wh, e.g. ≈0.4–4.4 g from a 4S 1,500 mAh (22.2 Wh) pack | UNCERTAIN (numbers not re-matched 27 Nov 2026) + arithmetic | [S57][S56] | 2017 (stable) |
| K30 | India's emergency number | 112 for police, fire, medical and disaster help; the official portal says it is live in all 36 States and UTs. Old helplines such as 108 and 102 still exist in many states: a May 2026 Supreme Court order told states to merge them into 112 within three months, and we could not confirm that this has happened everywhere | VERIFIED (112); UNCERTAIN (108/102 merger) | [S35][S63] | 2026-11 |

## 3. Detailed findings

### 3.1 What should be checked before and after every flight?

**Think in layers.** No single check catches everything, so a good routine has six short layers: the bench (at home), packing (the night before), the site go/no-go, pre-arm (at the launch point), land-now triggers (in the air) and post-flight. The printable cards that implement this are specified in §3.9 and listed item by item in §4 Table L.

**What experienced pilots and manufacturers check.**
- *Oscar Liang's personal list* covers weather (rain or too windy?), charged batteries, props mounted with nuts tight and undamaged, all frame and motor screws present, no play in the arms, and the VTX antenna fitted. It continues with a radio check and a test hover, then goggles on the right channel with an SD card in and **DVR recording**, and finally an action camera that is charged and recording [S1].
- *His new-build checks* add a multimeter continuity test for shorts on the battery connector, threadlocker on motor screws, a wiring inspection, a check that motor screws do not touch the windings, the VTX antenna on before power-up, and a smoke stopper for the first power-up [S1].
- *DJI's Avata 2 checklist* has fully charged goggles, controller, battery and phone; props mounted correctly and securely; the battery firmly connected; port covers closed; the gimbal protector removed; and clean lenses [S16].
- *The UK CAA Drone Code* (a good general model, not Indian law) asks you to:
  - know what your aircraft can and cannot do;
  - check battery levels, including the controller's, and that firmware updated correctly;
  - secure any equipment;
  - not fly if the weather could affect the flight;
  - be fit to fly: no alcohol, no drugs or medicines that affect driving, and not tired or unwell;
  - be ready to land "if a group of people or animals turn up" [S23].
- DJI adds: do not fly a crashed or damaged aircraft, and do not fly if you are dizzy, fatigued or nauseous [S16].

**Radio on first, radio off last.** Betaflight says to keep the radio on and the arm switch in the disarmed position until the quad is powered down [S4]. DJI's landing order matches: power off the aircraft first, then the controller [S16]. The reason is that with some settings (MOTOR_STOP plus a Landing-mode failsafe), switching the radio off near a powered quad can make the props "spin up without warning" [S4].

**Landing voltage.** Betaflight's defaults warn at 3.5 V per cell and sound the critical alarm at 3.3 V per cell [S6]. Oscar Liang (November 2026) advises starting to land at 3.5–3.6 V per cell under normal flying. He calls 3.0 V a lower limit, not a target, and warns that a hard punch can briefly sag a healthy pack to 3.3 V [S9]. Tiny-whoop 1S packs sag much more; judge them by whether they recover to about 3.5–3.6 V after landing [S9]. DJI drones manage this automatically (not covered here).

**Post-flight.**
- *Motors:* touch-check them for heat, especially after any tuning change. Betaflight's tuning guide says "always do a short test flight and check for hot motors" [S8].
- *Battery:* check for dents, punctures, swelling, unusual heat and damaged wires or connectors after any hard crash [S9]. DJI goes further: do not use a battery that was in a crash or heavy impact [S19]. Let packs cool before charging [S9].
- *At home:* put every pack back to storage voltage (3.80–3.85 V per cell), flown or not [S1]. Charging and storage detail belongs to charging-and-lipo-safety-india.

**Legal check.** Every pre-flight list needs one line: "zone map, local orders and permissions checked". The content belongs to india-airspace-map-zones, india-police-orders-and-security-areas and india-legal-status-matrix. It is not repeated here.

### 3.2 How serious are prop injuries, and which bench habits prevent them?

**The best engineering evidence** comes from the FAA-funded ASSURE "UAS Ground Collision Severity Evaluation" (final report posted June 2021) [S21]:
- **For smaller rotors, lacerations become the most critical risk.** Blunt trauma matters more as aircraft get bigger [S21].
- Rotor rotational energy rises roughly with the **cube of diameter** (E ≈ k·D³) [S21]. By that scaling, a 5-inch (127 mm) prop holds (127/31)³ ≈ 69 times the energy of a 31 mm whoop prop, and a 7-inch prop about (177.8/127)³ ≈ 2.7 times a 5-inch (our arithmetic).
- **Stiffer blades cut slightly deeper.** Carbon-fibre blades showed the most consistent trend of more damage at higher tip speed [S21].
- In tests on artificial skin, a stock blade guard **prevented lacerations until the guard itself failed**, at about 3.5 ft/s (≈1.1 m/s) equivalent impact speed. Carbon-reinforced blades then cut through the guard [S21].
- Carbon-fibre blades reached surrogate bone, and their tips chipped, raising "the possibility of carbon fibers entering a wound" [S21].
- Laceration injuries rarely kill, but they "have already caused publicly documented permanent disability injuries" [S21].

**Whole-aircraft energy (our arithmetic, KE = ½mv²).**
- A 30 g whoop at 5 m/s carries about 0.4 J.
- A Neo 2 (151 g) at its 12 m/s Sport speed carries about 11 J [S18].
- An Avata 2 (377 g) at its 27 m/s Manual-mode maximum carries about 137 J [S17].
- An illustrative 650 g 5-inch quad at 30 m/s (108 km/h) carries about 290 J, roughly a 1 kg mass dropped from 30 m (1 × 9.81 × 30 ≈ 294 J).

The 5-inch at speed carries about 780 times the whoop's energy. That is why whoops suit indoor practice and why a 5-inch should never fly near people (see §4 Table A).

**Clinical picture.** Peer-reviewed case series on drone propeller injuries were not retrieved this session (see §10). NHS criteria show why hand and face cuts matter: loss of feeling or movement near a wound, or a bad cut to the face or palm, needs emergency care [S38]. Anything that hits the eye at high speed needs emergency care too [S40].

**Bench habits that prevent injuries** (each is a card item in §4 Table L):
1. **Props off** for all bench work: first setup, firmware flashing, configuration, failsafe tests, and "if in any doubt" [S2][S4]. Oscar Liang lists skipping this as a classic beginner mistake [S12].
2. **Never hold an armed quad with props on** [S3]. DJI likewise says to keep fingers out of the propellers' path and never to grab an aircraft in flight [S19].
3. **Respect runaway takeoff.** Betaflight's Runaway Takeoff Prevention, on by default since 3.3, auto-disarms a "violent and dangerous out-of-control spin" on the first takeoff after power-up. Betaflight says it "cannot be guaranteed" to catch every case [S3]. So, as our practice recommendation, do the first arm after any change on the ground, from a distance, with nothing in reach.
4. **Arm only on a switch**, and test failsafe props-off. The test method is in §2 K7 and in gps-failsafe-recovery §3.4 [S4]. Oscar Liang explains why the default action is to cut throttle and fall, and how to test it, for beginners [S13].
5. **Smoke stopper** for the first power-up of any new or repaired build. It limits current, so a short becomes a lit bulb rather than "magic smoke" [S14]. In India a VIFLY ShortSaver 2 cost ₹1,399 including GST on 15 November 2026 [S58].
6. **Antenna on before power-up**; continuity-check new builds for shorts [S1].
7. **Ventilate when soldering.** Rosin (colophony) solder-flux fume "is a common cause of occupational asthma" and can cause dermatitis [S15]. Soldering technique belongs to first-build-skills-tools-and-time.
8. **Unplug the LiPo when you finish.** Betaflight's failsafe design assumes users sometimes switch the radio off but "forget to remove the lipo" [S4].

### 3.3 Which weather and wind limits apply per class?

**Manufacturer ceilings, which are not comfortable flying winds.**
- DJI rates both the 377 g Avata 2 and the 151 g Neo 2 at **10.7 m/s (Level 5)** maximum wind resistance, and both for −10 to 40 °C [S17][S18][S19].
- The Avata 2 manual forbids flight in winds over 10.7 m/s, snow, thunder and lightning, rain and fog [S16].
- DJI's Neo 2 safety guidelines (January 2026) add hail and say to "operate the aircraft in a windless environment whenever possible" [S19].
- On the Beaufort scale, 10.7 m/s is the top of Force 5, "fresh breeze": 17–21 knots ≈ 8.7–10.8 m/s ≈ 31–39 km/h [S24].

FPV quad makers rarely publish wind ratings. The learning limits per class (whoop calm; Neo-class ≲4–5 m/s; Avata or cinewhoop ≲5–6 m/s; 5-inch ≲8 m/s on open ground; half that near ridges) are a synthesis owned by flying-environment-india (§4 Table E there). This dossier uses them unchanged in the go/no-go card and in §4 Table M. **Plan around the gust figure, not the mean**, as that dossier explains.

**Rain and fog:** do not fly. DJI's goggle drones are not rated for rain [S16][S19], and ordinary FPV quads have exposed electronics (water damage is covered by crashes-maintenance-repair).

**Lightning is one of India's deadliest natural hazards, and its victims are mostly people standing in the open** [S34]:
- NCRB counted about 2,560 lightning deaths in 2023 [S62]. NDMA's 2018 guidelines gave "more than 2,500" a year as an average [S34]. It cites a study attributing about 39% of India's natural-disaster deaths in 1967–2012 to lightning.
- In Maharashtra, 86% of lightning deaths were among people working in fields (IITM data, 2004–09).
- Thunderstorms peak from March to June, with severe pre-monsoon storms in the east and north-east from March to May.
- Thunder can be heard up to about 40 km away.

NDMA's rules [S34]:
- Use the **30/30 rule**: if you can't count to 30 between flash and thunder, go indoors, and stay in for 30 minutes after the last thunder.
- Avoid hilltops, open fields and isolated tall trees, which are exactly where pilots like to stand.
- Rubber soles and tyres give **no** protection.
- A hard-top car is much safer than standing outside.

By physics, 30 s at the speed of sound (≈343 m/s) is ≈10 km.

**Heat and the equipment.** DJI's upper operating limit is 40 °C [S17][S19]. DJI says not to leave batteries in a vehicle on hot days [S19], and Oscar Liang warns that LiPos left in summer sun can swell or catch fire [S9]. Device heat management and parked-car temperatures belong to flying-environment-india. The pilot's own heat limits are in §3.8.

### 3.4 Which wildlife and festival hazards should a pilot in India expect, and when?

#### Raptors and other birds: the evidence, labelled

| Level | Evidence | What it shows | Label |
|---|---|---|---|
| E1 | Kumar et al. 2018, *PLOS ONE*: 101 black-kite nests in Delhi, 657 trials, 2013–16 [S45] | Kites defended nests against approaching people by repeatedly dive-bombing, "sometimes hitting or scratching with open talons". Defence rose through the breeding cycle and with the number of young, and was stronger near ritual-feeding sites and dirty streets. Delhi kites nest in trees and on pylons and towers. | Peer-reviewed, India. Shows aggression towards **people**; that drones are attacked the same way is our inference. |
| E2 | Mulero-Pázmány et al. 2017, systematic review of 36 published studies and 17 unpublished campaigns [S46] | Birds are the animals most sensitive to drones. Breeding individuals "can also react aggressively"; drones approaching an animal provoke more active reactions; predator-like shapes and vertical approaches provoke more. Recommends minimising flights in the breeding period. | Peer-reviewed, global. |
| E3 | ABC News, 17 Nov 2016 [S47] | At a Western Australian gold mine, wedge-tailed eagles brought down 9 of 10 survey drones (over A$100,000 lost). | Reputable news, single report, not India. |
| E4 | DJI Avata 2 manual [S16] | "DO NOT operate the aircraft near bird flocks." | Manufacturer (Tier A). |
| E5 | Indian community videos of kites attacking FPV quads | **Not collected this session** (web search was unavailable). | Gap. See §10. |

**What this means in practice** (our synthesis from E1–E4):
- Assume urban black kites will treat a quad near their nest as a threat.
- Do not launch under nest trees, pylons or towers that kites are using, and do not orbit or chase birds. Approaching flights provoke reactions [S46].
- If a raptor starts circling or stooping at the quad, break away low and land.

The months of the Delhi kite breeding season could not be confirmed from a primary source. It is marked UNCERTAIN in the calendar (§4 Table G) and listed in §10. Guidance on not *disturbing* wildlife belongs to india-protected-places-heritage-wildlife.

#### Kite strings (*manja*) and festival days

- **When:** kite-flying festivals fall on Makar Sankranti and Basant Panchami in January–February, in Gujarat, Telangana, Rajasthan and the rest of north India, and on Independence Day, 15 August [S48]. Maharashtra's electricity distributor notes that kite flying "is at its peak" around Makar Sankranti [S49].
- **What:** cotton string has largely been replaced by cheap, strong "Chinese manja" made of non-biodegradable synthetic fibre, and lines are coated with glass and glue to cut rivals' kites. An AIIMS case series links it to injuries ranging from hand cuts to fatal neck wounds, among kite flyers, pedestrians and two-wheeler riders [S48]. Kites and strings snag on poles, transformers and power lines, and metal-coated strings conduct electricity [S49].
- **Why a pilot cannot see it coming (our arithmetic).** A DJI O4 camera spreads a 155° field of view over a 1080p image [S20], about 0.07° per pixel (155° over a 2,203-pixel diagonal). A 1 mm string fills one pixel only from about 0.8 m away, which at 10 m/s is less than a tenth of a second before impact (§4 Table C). Thin lines are effectively invisible in goggles; you must avoid the *airspace* where kites fly.
- **Law overlays the hazard.** Delhi Police banned drones and all other aerial platforms across the city from 2 to 16 August 2026 under s.163 BNSS [S50]. Similar orders are tracked in india-police-orders-and-security-areas.

#### Monkeys

- Rhesus macaques are a recognised source of human–wildlife conflict in Himachal Pradesh [S51].
- India's National Rabies Control Programme lists monkeys among rabies reservoirs, and human cases have followed monkey bites [S42][S43].
- No verified incident of monkeys grabbing a drone was found this session (§10). The practical risks, by inference, are a troop investigating an unattended landing pad or open gear bag, and a bite while recovering gear.
- Habits: keep bags zipped, land away from troops, never feed them, and treat any bite or scratch as a rabies exposure (§3.5).

#### Stray dogs

- Dogs cause up to 99% of human rabies cases worldwide [S44]. In India about 96% of rabies is associated with dog bites, and the disease is endemic everywhere except the Andaman & Nicobar and Lakshadweep islands [S43].
- A pilot in goggles cannot see an approaching dog, and a low, loud quad may provoke a chase. This is community experience, not verified here.
- The spotter watches the ground as well as the sky. The spotter protocol belongs to flying-among-people-india.

#### Power lines and other thin obstacles

- DJI says to avoid power lines, base stations, substations and broadcast towers (interference), and to keep more than 200 m from radar, microwave relays, mobile base stations and drone-jamming equipment [S16].
- Visually, a 10 mm cable fills one pixel only from about 8 m away (§4 Table C).
- In kite season, lines also carry snagged string [S49].
- Never fly between, under or along wires. Never touch a quad stuck on one: call the electricity company (crashes-maintenance-repair owns that decision).

#### People and crowds

- India's legal distances belong to the law topics. A useful benchmark is the UK CAA rule: at least 50 m horizontally from uninvolved people, and 1 m further for every metre above 50 m (80 m away at 80 m height). Sub-250 g drones may fly closer, but never over crowds [S22].
- **Property:** the CAA's 50 m counts people inside buildings and vehicles. Heavier drones (over 250 g and not in the UK0, UK1, C0 or, until the end of 2027, C1 classes) also keep 150 m from residential, recreational, commercial and industrial areas, and 50 m from an isolated building [S22]. Treat this as a benchmark, not Indian law. Who must give permission to take off from or fly over private land in India belongs to india-insurance-liability-privacy.
- The CAA also says to land when people or animals turn up [S23]. In India a curious crowd can gather within minutes, so landing early is the default. Talking to the crowd and police belongs to flying-among-people-india.

#### Snakes and recovery

Walking into long grass to recover a quad is covered by crashes-maintenance-repair. India records about 3 lakh snakebite cases and about 2,000 deaths a year in hospital data, and an estimated ~50,000 deaths in all [S61].

### 3.5 What first aid applies to prop cuts and LiPo burns?

**Prop cuts** (NHS, reviewed April 2026) [S38]:
1. Press firmly on the wound with a clean folded cloth. If something is stuck in it, do not pull it out; press either side.
2. Raise the limb.
3. If blood soaks through, add more layers; do not lift the first one.
4. Once bandaged, check circulation every 10 minutes.

Go to hospital at once if:
- the bleeding won't stop, or spurts bright red;
- there is loss of feeling or movement near the wound (a possible tendon or nerve cut);
- it is a bad cut to the face or palm, or very large or deep;
- something is stuck in it.

Get urgent care if the wound is dirty with soil, comes from a stray or wild animal bite, is longer than about 5 cm or shows infection [S38]. Wounds with soil need a check of tetanus protection; you may need a vaccine or booster if you are not fully vaccinated (at least 5 doses) or are unsure [S39]. Carbon-fibre prop tips can chip into a wound [S21], so deep cuts from carbon props should be cleaned professionally (our inference from [S21] and [S38]).

**Eye hit by a prop or debris** [S40]:
- Do not rub it, and do not remove anything stuck in it.
- Anything that hit the eye at high speed, any change in vision or severe pain means emergency care.
- For chemicals in the eye, rinse with clean water for at least 20 minutes on the way to care.

**LiPo thermal burns** (WHO, updated November 2026; NHS, reviewed March 2026) [S36][S37]:
1. Stop the burning.
2. Cool the burn under cool running water for about 20 minutes, within 3 hours. If there is no tap, use bottled water or a wet towel [S37].
3. Remove rings and watches early, but not clothing stuck to the burn.
4. Cover with a clean non-adherent dressing (NHS suggests a loose layer of cling film).
5. Keep the person warm.

**Do not** apply ice, oils, butter, *toothpaste*, traditional pastes or creams, and do not burst blisters [S36][S37]. WHO names toothpaste and traditional pastes explicitly.

Seek urgent care for deep or large burns; electrical or chemical burns; burns to the face, hands, feet or genitals; or a possible smoke injury [S36].

**LiPo chemical exposure.**
- DJI warns that battery electrolyte is "highly corrosive". Wash skin or eyes with water and seek medical support [S19].
- WHO's rule for chemical burns is to remove contaminated clothing and irrigate with plenty of water [S36].

**Smoke.** Burning lithium cells release 20–200 mg of hydrogen fluoride per Wh, plus 15–22 mg/Wh of phosphoryl fluoride [S57]. Battery University advises ventilating and leaving the area [S56]. Stay upwind, keep bystanders back, and get medical help for breathlessness, chest tightness or a persistent cough (prudent practice).

**Animal bites and scratches (dogs, monkeys)** [S42][S44]:
1. Wash immediately with soap or detergent and plenty of running water for about 15 minutes. WHO says "at least 15 minutes" and NRCP "up to 15 minutes".
2. Apply an iodine-based antiseptic.
3. Go to a health facility as soon as possible, the same day, for rabies post-exposure treatment [S42]. Once symptoms appear, rabies is "virtually 100% fatal" [S44].

India's rabies helpline **15400** currently serves only Andhra Pradesh, Madhya Pradesh, Assam, Puducherry and Delhi [S43].

**Indian reference and numbers.**
- The *Indian First Aid Manual* (7th edition, 2016) is evidence-based, from St John Ambulance (India) and the Indian Red Cross. It covers bleeding, dry, chemical and electrical burns (including lightning), and heat illness [S41].
- **112** reaches police, fire and ambulance everywhere in India [S35].
- NDMA heat guidance also cites **108/102** for ambulances [S26].

### 3.6 Which cheap habits prevent losing a quad?

The tools themselves (failsafe choice, GPS Rescue, trackers, search technique) belong to gps-failsafe-recovery. These are the **habits** that put them on every flight:

1. **Record every flight.** Turn on automatic DVR recording and check that an SD card is in and recording before takeoff [S1][S11]. Oscar Liang says he "cannot stress this enough". DVR still works after the quad loses power, and it once let him recover a quad from the sea [S11].
2. **Put GPS latitude and longitude on the OSD** if the quad has GPS, so the coordinates are in the recording. Also log telemetry on the radio [S11].
3. **Fit a buzzer and test it each session** [S10].
   - A basic 12 mm buzzer gives ≈89 dB at 20 cm but stops when a crash ejects the battery [S10].
   - Betaflight beeps whenever the link is lost, so after a crash, switching the radio *off* makes a still-powered quad beep. A switch can also trigger the beeper [S7].
   - Expect to hear a buzzer within about 50 m; motor (DShot) beacons only within a few metres [S11].
4. **Add a self-powered buzzer** to anything flown beyond close range. It keeps beeping for hours after power is lost; the VIFLY Finder Mini (3 g) runs up to about 7 h [S10]. It cost ₹1,199 including GST on 15 November 2026 [S59].
5. **Brief the spotter to watch where it goes down**, and note the time and your position before walking anywhere (gps-failsafe-recovery §3.5; flying-among-people-india).
6. **Use several independent methods.** Oscar Liang's preferred set for a valuable quad is a self-powered buzzer plus GPS Rescue, coordinate logging and DVR [S11].

### 3.7 When and where is the dry-season fire risk highest, what should a pilot carry, and what should they do if a crashed pack starts a fire?

**Why a crashed pack can start a fire.**
- ASSURE calls "ignition of a battery upon crash" the main fire concern for all small drones. LiPos can ignite when punctured, crushed or overcharged, and such crash fires are "poorly documented" [S21].
- Thermal runaway can spread cell to cell, so a pack can fail "in a few seconds or over several hours" [S56].
- DJI says never to reuse a battery that was in a crash [S19].
- India's forest fires are mostly human-caused [S53].
- No documented Indian case of a drone-started vegetation fire was found (§10). The risk is mechanistic and plausible, not counted.

**When and where.**
- **Nationally:** FSI monitors a November–June season. Satellite (SNPP-VIIRS) fire detections numbered 2,03,544 in 2023–24, 2,12,249 in 2022–23 and 2,23,333 in 2021–22 [S54].
- **Critical windows** [S53]:
  - north and central India: last week of February to the third week of June;
  - south: first week of February to the first week of April;
  - north-east: first week of March to the third week of April.
- **Uttarakhand** formally treats **15 February to 15 June (or until the rains)** as fire season (*agnikaal*). In this period, lighting fires or smoking in forests is a punishable offence [S52].
  - Chir pine is the most widespread single species, about 15.25% of the forest area under the state Forest Department, and the main source of hill fires [S52].
  - Its extremely flammable needles (*pirul*) fall from mid-April to June and carpet roads and slopes [S52].
- **Uttarakhand fire record** [S52][S54]:
  - 2024: 1,276 fires, 1,772 ha burnt, 13 people killed and 7 injured.
  - 2021: 2,813 fires and 8 deaths.
  - Satellite detections in the state rose from 5,351 (2022–23) to 21,033 (2023–24).
- **Live check:** FSI offers near-real-time fire alerts, a pre-fire danger rating and SMS alert registration [S55].

**Fly smart in fire season** (our recommendation): launch and land over bare ground, water or green fields. Avoid low freestyle over dry grass, chir-pine slopes or forest litter, and remember DJI's rule against operating where there is "risk of a fire" [S16].

**What to carry** (our synthesis):
- At least 2 L of water reserved for fire and burns.
- A metal box, such as an ammo can, for a damaged pack. LiPo bags "may slow down a battery fire" but do not contain it [S9]. A bag still beats nothing (₹1,499 on 15 November 2026) [S60].
- A small trowel or shovel for soil or sand. Battery University recommends sand for a controlled burn-out [S56].
- Leather or heat-resistant gloves.
- Optionally, a small ABC dry-powder extinguisher, which Battery University lists as suitable for small lithium-ion fires [S56].
- A charged phone with 112.

**If a crashed pack smokes or burns:**
1. Disarm, and keep people back and upwind [S56][S57].
2. Do not pick it up bare-handed.
3. If you can do so safely, push it with a stick onto bare soil or rock. Battery University says to move an overheating pack to a non-combustible surface and let it burn out [S56].
4. Wet the ground around it with water and/or bury it in soil or sand. Water is appropriate for lithium-ion and cools neighbouring material [S56].
5. If grass or litter is burning beyond a small patch you can smother, **leave**, call **112** and alert the forest department. Do not fight a spreading fire: in 2024, Uttarakhand fires killed 13 people [S52].
6. Afterwards, isolate the pack in the metal box on bare ground and keep watching it; failure can take hours [S56]. Never charge or fly it again [S19]. Never put it in a car or a bag with good packs.

Household fire response and disposal belong to charging-and-lipo-safety-india.

### 3.8 At what heat-index and AQI levels should a pilot not fly, and how are heat illness and smog exposure recognised and handled?

**Heat: the official signals.**
- **IMD heat-wave definitions** [S25]:
  - plains: maximum ≥40 °C plus a departure from normal of 4.5–6.4 °C (heat wave) or >6.4 °C (severe heat wave);
  - or an actual maximum ≥45 °C (heat wave) or ≥47 °C (severe);
  - hills ≥30 °C; coasts ≥37 °C with a departure ≥4.5 °C.
  - Heat waves run March–June and peak in May, and IMD issues daily heat bulletins from 1 April to 30 June.
- **IMD and NDMA colour codes** [S25]:
  - Green: normal.
  - Yellow: heat wave in isolated pockets persisting 2 days; tolerable for most, a moderate concern for vulnerable people.
  - Orange: severe heat wave for 2 days, or a heat wave for 4 days or more; heat illness more likely in people exposed to sun for long periods or doing heavy work.
  - Red: severe heat wave for more than 2 days, or more than 6 heat-wave days in total; very high likelihood of heat illness and heat stroke "in all the ages".
- **NCDC's 2026 advisory** says to avoid the sun between 12:00 and 15:00, and to limit outdoor activity to mornings and evenings. Travellers from cooler places should allow about a week, with full acclimatisation over 10–15 days [S27]. NDMA's 2019 guidelines likewise advise newcomers not to stay out in the open for the first week [S26].
- **The US heat index** (temperature plus humidity) [S29]:
  - "Extreme caution" at 90–103 °F (32–39 °C).
  - "Danger" at 103–124 °F (39.4–51.1 °C).
  - "Extreme danger" at 125 °F (51.7 °C) or more.
  - Full sun can add up to 15 °F (≈8 °C) to the value.
- NDMA cautions that this chart was built for colder-country acclimatisation and "is not directly applicable in India" [S26]. IMD's own heat-index product could not be verified (§10). Use the US bands as a secondary guide only.

**Recognising heat illness** (NDMA 2019; NCDC 2026) [S26][S27]:
- *Heat cramps:* painful spasms and heavy sweating. Rest in the shade and sip ORS; get medical help if the cramps last more than an hour.
- *Heat exhaustion:* heavy sweating, weakness, cold clammy pale skin, headache, nausea or vomiting, a weak pulse, fainting. Lie down in a cool place, loosen clothing, cool with wet cloths and fanning, and sip water. If vomiting, get medical help.
- *Heat stroke* is a **medical emergency**. Signs: core temperature ≥40 °C, confusion, agitation, seizures or unconsciousness, and hot, red, dry skin or no sweating.
  - Call **112** immediately.
  - Cool the person at once: move them to shade, apply cold water to large areas of skin or clothing, and fan hard.
  - Give **no fluids by mouth to a person who is not conscious** [S26][S27].
- NCDC recommends a "buddy system" because people rarely notice their own symptoms [S27]. A pilot whose eyes are in goggles notices even less, so the spotter is the buddy.

**Smog: the official signals.**
- **CPCB's National AQI** [S30]:
  - Good 0–50; Satisfactory 51–100.
  - Moderate 101–200: breathing discomfort for people with lung disease, asthma, children and older adults.
  - Poor 201–300: discomfort to most people on prolonged exposure.
  - Very Poor 301–400: risk of respiratory illness rises.
  - Severe 401–500: "significant health effects even on healthy individuals".
- **MoHFW's advisory (1 November 2025; table identical to the 2024 edition)** [S31][S32]:
  - Poor: the general public should avoid outdoor physical exertion.
  - Very Poor: avoid outdoor physical activities, "especially during morning and late evening hours". These are exactly the golden hours pilots prefer.
  - Severe: avoid outdoor physical activities; vulnerable people should remain indoors and keep activity low.
  - Symptoms to watch: irritated eyes, nose and throat, cough, breathing difficulty, wheezing, chest discomfort or pain, headache and giddiness.
  - The official CPCB app for the AQI is **Sameer** [S31]. CPCB advises masks when pollution is severe or exposure is unavoidable [S30].
- **Handling smog exposure** (MoHFW advisory, 2024 edition) [S32]:
  - Consult the nearest doctor for breathlessness, giddiness, cough, chest discomfort or pain, or red, watery eyes. People with chronic lung or heart disease should seek immediate advice if symptoms worsen on days above AQI 200.
  - Rinse the eyes with running water and gargle with warm water.
  - On days above AQI 200, consider a close-fitting N95 or N99 mask. Masks help only when worn as instructed and exposure is short.
  - "Paper masks, handkerchiefs, scarves and cloth are not effective."
  - For the pilot this means: stop flying at the first symptom, move indoors or into cleaner air, keep any prescribed inhaler at hand, and use the doctor criteria above.
- **Check which scale an app shows.** The US scale uses different names and bands: 101–150 "Unhealthy for sensitive groups", 151–200 "Unhealthy", 201–300 "Very unhealthy", 301+ "Hazardous" [S33]. A number on one scale cannot be read on the other.

**Pilot go/no-go** (our synthesis of the official signals above, not an official flying rule; full tables in §4 Tables E and F):
- **Heat:**
  - Fly normally on IMD green days.
  - On yellow days, fly only in the morning and evening, in short sessions with shade and water.
  - On orange days, the midday window (12:00–15:00) is a no-go and only short dawn sessions are acceptable, never if you are unacclimatised. Also a no-go whenever the heat index reaches "Danger" (≥39.4 °C).
  - Red alert means no flying.
- **AQI (Indian scale):**
  - Up to 200, go.
  - 201–300, short sessions with no hike to the site; anyone with asthma or a heart or lung condition stays home.
  - 301 and above, no-go.
- **Any symptom:** stop flying at once.

Visibility effects of smog and fog are in flying-environment-india (Table F there).

### 3.9 Printable checklist specification (for teachers and engineers)

**Purpose.** A field-usable set of cards that implements §3.1–3.8. The full item lists are in §4 Table L.

**Format.**
- Eight cards: Bench, Pack, Site go/no-go, Pre-arm, Land-now triggers, Post-flight, Crash & fire, First aid & numbers.
- Each prints at A6 (105 × 148 mm), four to an A4 sheet, and also renders as a phone-width web page.
- At most 10 items per card, each starting with a verb and at most about 8 words, with a tick box.
- Body text at least 10 pt in print.
- Go/no-go items use three states (GO / CAUTION / NO-GO), shown by colour **and** symbol (✓ / ! / ✕) so they work for colour-blind readers and in black-and-white print.

**Content rules.**
- Every threshold shows its unit and source in tiny type: for example "3.5 V/cell (Betaflight default)" or "AQI >300 (CPCB)".
- Volatile items carry an "as of" date and a "check this year" flag: festival dates, police orders, fire-season notices and helplines.
- Class variants: a whoop or Neo-class card and a 5-inch card differ only in the wind and distance lines (wind limits come from flying-environment-india Table E).
- A DJI variant replaces the failsafe and beeper lines with return-to-home altitude and Find My Drone (gps-failsafe-recovery).
- One line points to the legal checklist in india-legal-status-matrix rather than duplicating it.

**India-specific lines are mandatory:** kite or festival day, raptors nesting, monkeys and dogs, fire season, heat colour code, AQI band, and 112/108.

**Language.** English first; a Hindi version is desirable (the card is short enough to translate and review).

**Versioning.** Each card carries a version date (start with 2026-11-15) and a QR code to the online version, so printed copies can be checked for staleness.

## 4. Data tables

**Table A: Energy of a moving quad (our arithmetic; KE = ½·m·v²)**

| Aircraft (mass) | Speed used | Kinetic energy | Equivalent: 1 kg dropped from … |
|---|---|---|---|
| Tiny whoop (30 g, illustrative) | 5 m/s (18 km/h) | 0.4 J | 4 cm |
| DJI Neo 2 (151 g [S18]) | 12 m/s, Sport [S18] | 10.9 J | 1.1 m |
| DJI Avata 2 (377 g [S17]) | 16 m/s, Sport [S17] | 48 J | 4.9 m |
| DJI Avata 2 (377 g) | 27 m/s, Manual [S17] | 137 J | 14 m |
| 5-inch freestyle (650 g, illustrative) | 30 m/s (108 km/h) | 293 J | 30 m (about a 10-storey building) |

Drop height h = KE ÷ (1 kg × 9.81 m/s²).

**Table B: Prop size versus energy and tip speed (scaling from [S21]; arithmetic ours)**

| Prop | Diameter | Rotational energy relative to 5-inch (∝ D³) | Tip speed at an illustrative 10,000 rpm (π·D·rpm/60) |
|---|---|---|---|
| Whoop 31 mm | 0.031 m | ≈ 0.015 (1/69) | 16 m/s |
| 3-inch | 0.076 m | ≈ 0.22 | 40 m/s |
| 5-inch | 0.127 m | 1 | 66 m/s (240 km/h) |
| 7-inch | 0.178 m | ≈ 2.7 | 93 m/s |

Real motors spin faster than this at full throttle (motor speed is covered by motors-props-escs). Read the table for the size trend, not exact figures.

**Table C: Why strings and wires vanish in goggles (our geometry; camera from [S20])**

Pixel pitch ≈ 155° ÷ √(1920² + 1080²) ≈ 0.070° per pixel. An object fills one pixel at distance r ≈ width ÷ tan(0.070°) ≈ 814 × width.

| Object (illustrative width) | Distance at which it fills 1 pixel | Time to impact at 10 m/s | At 20 m/s |
|---|---|---|---|
| Kite string, 0.5 mm | 0.4 m | 0.04 s | 0.02 s |
| Kite string, 1 mm | 0.8 m | 0.08 s | 0.04 s |
| Thin wire, 5 mm | 4.1 m | 0.4 s | 0.2 s |
| Power cable, 10 mm | 8.1 m | 0.8 s | 0.4 s |

Caveats: compression and low contrast hide objects even a few pixels wide, while a sunlit wire against a dark background may show earlier. Analog video has fewer pixels, so it is worse.

**Table D: Betaflight safety-relevant defaults (2025.12 CLI reference; docs as of Nov 2026)**

| Setting | Default | Meaning | Source |
|---|---|---|---|
| `vbat_warning_cell_voltage` | 350 | Low-battery warning at 3.50 V per cell | [S6] |
| `vbat_min_cell_voltage` | 330 | Critical alarm at 3.30 V per cell | [S6] |
| `failsafe_delay` | 15 | Stage 1 lasts 1.5 s | [S6] |
| `failsafe_procedure` | DROP | Disarm and fall after Stage 1 | [S6] |
| Runaway Takeoff Prevention | On (since 3.3) | Auto-disarms an out-of-control first takeoff; "cannot be guaranteed" | [S3] |
| Beeper `RX_LOST` | Enabled sequence | Beeps while the link is lost (radio off makes a powered quad beep) | [S7] |

**Table E: Pilot heat go/no-go (our synthesis of [S25][S26][S27][S29]; not an official flying rule)**

| Signal | What the source says | Pilot action |
|---|---|---|
| IMD green; heat index below 32 °C | Normal | GO; hat, water |
| IMD yellow, or heat index 32–39 °C ("Extreme caution") | Heat illness possible with prolonged exposure | GO mornings and evenings only; shade between packs; NCDC's workplace advice of a cup of water every 20 min [S27] is a sensible pace |
| IMD orange, or heat index ≥39.4 °C ("Danger") | Heat cramps or exhaustion likely; heat stroke possible | NO-GO 12:00–15:00; short dawn session at most; NO-GO if unacclimatised (first week) |
| IMD red, or heat index ≥51.7 °C | Heat stroke very likely in all ages | NO-GO |
| Any heat-illness symptom | Heat stroke is an emergency | Stop; cool; 112 if confused, unconscious or not sweating |
| Air above 40 °C | DJI operating limit [S17][S19] | NO-GO for DJI goggle drones |

**Table F: AQI go/no-go (Indian National AQI; our synthesis of [S30][S31][S32])**

| India NAQI | Category | Official advice (MoHFW/CPCB) | Pilot action |
|---|---|---|---|
| 0–50 | Good | No precautions | GO |
| 51–100 | Satisfactory | Vulnerable: less prolonged or strenuous exertion | GO |
| 101–200 | Moderate | Breathing discomfort for people with lung disease or asthma, children and older adults | GO; sensitive pilots shorten sessions |
| 201–300 | Poor | Avoid outdoor physical exertion; above AQI 200, consider a close-fitting N95 or N99 mask [S32] | CAUTION: short sessions, no hikes, N95 if out for long; asthma or heart/lung conditions: NO-GO |
| 301–400 | Very Poor | Avoid outdoor activity, "especially during morning and late evening hours" | NO-GO |
| 401–500 | Severe | Avoid outdoor activity; vulnerable people stay indoors | NO-GO |

The US AQI is a different scale [S33]: Good 0–50, Moderate 51–100, Unhealthy for sensitive groups 101–150, Unhealthy 151–200, Very unhealthy 201–300, Hazardous 301+. Do not mix the two.

**Table G: Seasonal hazard calendar for festivals, wildlife and the dry season (weather calendar: flying-environment-india)**

| Month | Kites and festivals | Birds | Fire | Heat and storms | Air |
|---|---|---|---|---|---|
| Jan | Makar Sankranti or Uttarayan (mid-January) kite peak; Basant Panchami (Jan/Feb) [S48][S49] | Black-kite nesting season begins (UNCERTAIN, §10) | FSI season under way [S54] | — | Winter AQI frequently Poor to Severe in several regions [S31]; smog detail in flying-environment-india |
| Feb | Basant Panchami kites [S48] | Nesting (UNCERTAIN) | South critical from 1st week [S53]; **Uttarakhand season opens 15 Feb** [S52]; north and central from last week [S53] | — | See flying-environment-india (Table F there) |
| Mar | — | Nesting (UNCERTAIN) | NE critical from early March [S53] | Heat waves begin; thunderstorm season (Mar–Jun) [S25][S34] | — |
| Apr | — | — | Peak; chir needles fall from mid-April [S52]; NE window ends 3rd week [S53] | IMD daily heat bulletins from 1 April [S25]; pre-monsoon storms in east and NE [S34] | — |
| May | — | — | Peak | **Heat-wave peak** [S25]; storms [S34] | — |
| Jun | — | — | Uttarakhand to 15 Jun; north and central to 3rd week, or until the rains [S52][S53] | Heat waves still possible (season March–June, rarely July) [S25]; storms [S34] | — |
| Jul–Sep | **15 Aug** kites [S48]; Delhi drone ban 2–16 Aug 2026 [S50] | — | Off-season | Thunderstorms occur year-round in parts of India [S34]; rain grounds DJI drones [S16] | — |
| Oct–Dec | — | — | FSI season reopens in November [S54] | — | Winter AQI frequently Poor to Severe in several regions [S31]; smog detail in flying-environment-india |

**Table H: Uttarakhand forest fires (Uttarakhand Forest Department, Fire Plan 2025 [S52])**

| Year | Fires | Area burnt (ha) | Deaths | Injured |
|---|---|---|---|---|
| 2016 | 2,074 | 4,434 | 6 | 31 |
| 2019 | 2,158 | 2,982 | 1 | 15 |
| 2021 | 2,813 | 3,944 | 8 | 3 |
| 2022 | 2,186 | 3,425 | 2 | 7 |
| 2023 | 773 | 934 | 3 | 3 |
| 2024 | 1,276 | 1,772 | 13 | 7 |

**Table I: First-aid quick reference (sources as cited)**

| Injury | Do | Don't | Go to hospital if |
|---|---|---|---|
| Prop cut | Firm pressure with a clean cloth; raise the limb; add layers [S38] | Pull out embedded pieces | Bleeding won't stop; numbness or weak movement; face or palm; deep; dirty [S38][S39] |
| Eye strike | Keep still; rinse chemicals ≥20 min [S40] | Rub; remove objects | Any high-speed hit, vision change or severe pain [S40] |
| Thermal burn | Cool running water ≈20 min within 3 h; cover loosely [S36][S37] | Ice, butter, oil, toothpaste, pastes; burst blisters [S36] | Large or deep; face, hands, feet or genitals; electrical or chemical [S36][S37] |
| Electrolyte on skin or in eyes | Flush with plenty of water; remove contaminated clothing [S19][S36] | Delay | Always see a doctor [S19] |
| Pack smoke | Move upwind and away; ventilate [S56] | Stand over a venting pack | Breathless, chest tight, persistent cough (prudent practice) |
| Heat stroke | Call 112; cool with cold water and fanning [S27] | Give fluids by mouth if not conscious [S26] | Always |
| Dog or monkey bite or scratch | Soap and running water ~15 min; antiseptic [S42][S44] | Wait for symptoms | Same day for rabies treatment [S42] |

**Table J: Fluoride gas from a burning pack (20–200 mg HF per Wh [S57]; nominal 3.7 V per cell; arithmetic ours)**

| Pack | Energy | Hydrogen fluoride released |
|---|---|---|
| 1S 450 mAh (whoop) | 1.7 Wh | ≈ 33–333 mg |
| 4S 1,500 mAh | 22.2 Wh | ≈ 0.44–4.4 g |
| 6S 1,300 mAh | 28.9 Wh | ≈ 0.58–5.8 g |

**Table K: Cheap safety and anti-loss items, Indian prices (TujoRC, 15 Nov 2026, incl. GST)**

| Item | Price | Stock | Source |
|---|---|---|---|
| VIFLY Finder Mini self-powered buzzer (3 g) | ₹1,199 | In stock | [S59] |
| VIFLY ShortSaver 2 smoke stopper | ₹1,399 (list ₹1,499) | In stock | [S58] |
| URUAV UR27 LiPo safety bag | ₹1,499 | Out of stock | [S60] |
| Basic 12 mm buzzer | "very cheap"; no ₹ price verified | — | [S10] |

**Table L: Checklist card contents (item lists for the cards in §3.9)**

| Card | Items |
|---|---|
| 1. Bench | Props OFF before plugging in [S2]. Smoke stopper on first power-up of new or repaired builds [S14]. VTX antenna on [S1]. Never hold an armed quad [S3]. Arm on a switch only. Test failsafe props-off: TX module off, RXLOSS shown, motors stop [S4]. Ventilate when soldering [S15]. Unplug the LiPo when done [S4]. |
| 2. Pack (night before) | Packs charged and balanced; radio and goggles charged [S1][S16]. Props checked, spares and prop tool [S1]. SD cards in goggles and camera [S1]. Buzzer tested [S10]. First-aid kit; ≥2 L water; metal box for damaged packs [S9]. Check IMD heat colour, AQI, storms and festival day; legal check (law dossiers). |
| 3. Site go/no-go | Wind gusts within the class limit (flying-environment-india). No thunder, or 30/30 [S34]. No rain or fog [S16]. Heat: not orange or red at midday (Table E). AQI ≤300, ≤200 for sensitive pilots (Table F). No kites flying nearby [S48]. No raptors nesting or circling [S45][S46]. No dry grass under the flight path in fire season [S52]. People: away from the flight area; never over crowds [S22]. Wires and lines mapped and avoided. |
| 4. Pre-arm | Props tight and undamaged; screws; battery strapped, lead clear of props [S1][S9]. Radio on first [S4]. DVR recording [S1][S11]. OSD shows voltage (and GPS coordinates) [S11]. Spotter briefed (flying-among-people-india). Area clear of people, dogs and monkeys. |
| 5. Land now if… | Voltage reaches about 3.5–3.6 V per cell under cruise [S9]. People or animals approach [S23]. A raptor circles or stoops [S46]. Thunder is heard [S34]. Gusts build. You feel dizzy, hot or unwell [S23][S27]. |
| 6. Post-flight | Disarm; quad off, then radio off [S4][S16]. Motors: hot? [S8]. Pack: dents, puffing, heat [S9]. Props and frame. Note DVR issues. At home: storage charge 3.80–3.85 V per cell [S1]. |
| 7. Crash and fire | Disarm. Watch the pack before touching it; no bare hands. Move it to bare ground; wet or bury it in soil or sand [S56]. Fire spreading: leave, call 112, alert forest staff [S35][S52]. Isolate the pack in a metal box; never fly or charge it again [S19]. |
| 8. First aid and numbers | Cut: pressure and raise [S38]. Burn: 20 min cool water [S36][S37]. Bite: 15 min soap and water, then rabies clinic [S42]. Heat stroke: 112 and cold water [S27]. Numbers: 112, 108/102 [S35][S26]; rabies 15400 (five states) [S43]. |

**Table M: Weather go/no-go by class (wind learning limits are from dossier flying-environment-india, Table E there, its own synthesis; the other cells cite sources here)**

| Class (examples) | Forecast-gust limit while learning | Manufacturer wind ceiling | Rain, fog, snow | Thunder or lightning | Air temperature |
|---|---|---|---|---|---|
| Tiny whoop, 65–75 mm (~20–35 g) | Calm, ≲3 m/s (≈10 km/h); otherwise indoors | None published | NO-GO | NO-GO; 30/30 rule [S34] | Keep packs out of direct sun [S9] |
| Neo-class goggle drone (135–160 g) | ≲4–5 m/s | Neo 2: 10.7 m/s, "windless … whenever possible" [S18][S19] | NO-GO [S19] | NO-GO [S19][S34] | −10 to 40 °C [S18][S19] |
| Avata-class or 2.5–3.5-inch cinewhoop (~300–450 g) | ≲5–6 m/s | Avata 2: 10.7 m/s [S17] | NO-GO [S16] | NO-GO [S16][S34] | Avata 2: −10 to 40 °C [S17] |
| 5-inch freestyle (~600–800 g) | ≲8 m/s on open ground; halve near ridges, trees and buildings | None published | NO-GO (exposed electronics; our inference) | NO-GO [S34] | Keep packs out of direct sun [S9]; heat detail in flying-environment-india |

A manufacturer ceiling is the most the drone can resist, not a comfortable flying wind. Plan around the forecast **gust**, not the mean (flying-environment-india §3.4).

## 5. India-specific notes

- **One number:** 112 covers police, fire and medical emergencies in all 36 States and UTs [S35]. NDMA heat guidance also lists 108 and 102 for ambulances; coverage varies by state, and a May 2026 Supreme Court order told states to merge such helplines into 112 within three months (UNCERTAIN whether done everywhere) [S26][S63].
- **Heat:** heat waves are official, defined events with colour codes and daily IMD bulletins from 1 April to 30 June [S25]. The 2026 NCDC advisory is the most current Indian public heat guidance [S27]. Maximums above 45 °C occur mainly over Rajasthan and Vidarbha in May [S25]; travellers arriving from cooler places need about a week to acclimatise [S26][S27].
- **AQI:** use the Indian NAQI and CPCB's Sameer app [S30][S31]. On Very Poor days, MoHFW says to avoid outdoor activity especially in the morning and late evening, which covers golden hour [S31][S32].
- **Lightning** kills about 2,500 Indians a year (2,560 in 2023) [S62], mostly people in open fields [S34]. A ridge-top launch point in a pre-monsoon afternoon is a classic lightning hazard.
- **Black kites** live at high densities in Indian cities, feed on waste and ritual meat offerings, and dive at people near their nests [S45]. Western guides do not cover this.
- **Kite festivals** (Makar Sankranti and Uttarayan, Basant Panchami, 15 August) bring strong synthetic manja [S48]. Around Independence Day, Delhi Police have banned drones citywide (2–16 August 2026) [S50].
- **Rabies** is endemic, and monkeys as well as dogs transmit it [S43]. Bite first aid is a 15-minute wash plus a clinic visit [S42].
- **Fire season** overlaps the best dry flying months in the hills (February–June). Uttarakhand makes lighting fires or smoking in forests a punishable offence in that period [S52].
- **Home remedies:** toothpaste, butter and oil on burns are explicitly rejected by WHO and NHS [S36][S37].

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Props-off is for beginners; I'm careful." | Betaflight's golden rules apply to everyone, and runaway prevention "cannot be guaranteed" [S2][S3]. |
| "A tiny whoop can't hurt anyone." | Far less energy (≈0.4 J vs ≈290 J for a fast 5-inch, Table A), but any spinning blade can cut and eyes are vulnerable. Ducts act as guards, which only help until they fail [S21][S40]. |
| "Failsafe works out of the box, so I don't need to test it." | Betaflight gives a props-off bench test, and its "Just Disarm" behaviour can fool a lazy test [S4]. |
| "Land when the alarm goes off at 3.3 V." | 3.3 V per cell is the *critical* default; the warning is 3.5 V, and landing should start around 3.5–3.6 V [S6][S9]. |
| "It didn't burn at the crash site, so it's fine." | Failure can take seconds to hours; DJI says never to reuse a crashed battery [S56][S19]. |
| "A LiPo bag is fireproof." | Bags may slow a fire but do not contain it; a metal box is better [S9]. |
| "Toothpaste or butter on a burn." | Cool running water for about 20 minutes; no pastes [S36][S37]. |
| "A small monkey scratch doesn't need a doctor." | Wash for 15 minutes and get rabies post-exposure treatment; rabies is "virtually 100% fatal" once symptoms start [S42][S44]. |
| "The AQI in my app is India's AQI." | It may be the US scale, which has different bands and names [S33][S30]. |
| "A handkerchief or cloth over my nose protects me from smog." | MoHFW: "Paper masks, handkerchiefs, scarves and cloth are not effective"; a well-fitted N95 or N99 helps only when worn as instructed [S32]. |
| "I'm only standing, so heat can't hurt me." | NCDC and NDMA advise avoiding the sun from 12:00 to 15:00 on heat-wave days, and people rarely notice their own symptoms [S27][S26]. |
| "Rubber shoes protect me from lightning." | They give no protection [S34]. |
| "I'll see kite string or wires in my goggles." | A 1 mm string fills one pixel only within about 0.8 m (Table C). |
| "The US heat-index chart applies directly here." | NDMA says it is not directly applicable in India [S26]. |
| "Birds ignore drones." | Breeding birds may attack; Delhi kites dive-bomb people near nests [S46][S45]. |

## 7. Uncertainty, disagreements, fast-changing items

- **Raptor attacks on drones in India:** how often they happen is unknown. Evidence for kite aggression is about people, not drones [S45]. The drone-attack evidence is global [S46][S47].
- **Kite breeding months (Delhi):** not confirmed from a primary source (§10).
- **Heat thresholds:** the go/no-go tables are our synthesis. NDMA itself questions the US heat index for India [S26], and IMD's own heat-index product was not verified.
- **Heat-stroke temperature wording differs.** The NDMA material reproduced in IMD's FAQ gives "106+ °F"; NCDC 2026 uses a core temperature of ≥40 °C (104 °F) [S25][S27]. We follow NCDC 2026.
- **Wash time for bites differs slightly.** WHO says "at least 15 minutes"; NRCP says "up to 15 minutes" [S44][S42]. Treat 15 minutes as the minimum.
- **Burn cooling time:** WHO notes the best duration is uncertain, though about 20 minutes is widely advised [S36].
- **Drone-caused vegetation fires:** ASSURE calls battery fire hazards after a crash "poorly documented" [S21]. No Indian case was found.
- **Lightning statistics:** NDMA's "more than 2,500 per year" comes from 2018 guidelines. NCRB's 2023 figure (about 2,560) now confirms the level [S62]; the 2024 figure was not checked.
- **Fast-changing items:**
  - festival dates and police orders (yearly);
  - Uttarakhand fire plans (yearly);
  - NCDC heat advisories (yearly, before summer);
  - MoHFW pollution advisories (yearly, around November);
  - Betaflight defaults (each release). As of 27 Nov 2026 the latest stable release is 2026.6.2 (16 Sep 2026). The defaults in K3, K4 and K6 were confirmed in the 2025.12 CLI reference only; the 2026.6 CLI page was not found, so treat them as UNCERTAIN for 2026.6 and check `get vbat_warning_cell_voltage` in your own Configurator;
  - retail prices (Table K).

## 8. Teaching hooks

- **"Swiss cheese" layers.** Each checklist layer (bench, pack, site, pre-arm, land-now, post-flight) has holes; accidents happen when the holes line up. A diagram of six slices with example failures, such as "forgot DVR" plus "battery ejected" leading to a lost quad.
- **Energy ladder widget.** Inputs: mass in grams and speed in m/s. Outputs: KE = ½mv², and the equivalent 1 kg drop height h = KE/9.81. Presets: whoop, Neo 2, Avata 2 and 5-inch (Table A).
- **"Can you see the string?" widget.** Inputs: object width, distance, camera FOV and horizontal × vertical pixels, and speed. Outputs: pixels covered = width ÷ (r·tan(FOV/diagonal pixels)), and time to impact = distance ÷ speed. The point to teach: avoid the airspace, don't rely on seeing the obstacle.
- **Prop energy versus diameter.** A slider from 31 mm to 7 inches showing relative rotational energy ∝ D³ and tip speed = π·D·rpm/60 (Table B).
- **Go/no-go traffic light.** Inputs: IMD colour, AQI on the Indian scale, forecast gust versus class limit, thunder heard (yes/no), festival day (yes/no), fire season and dry ground (yes/no). Output: GO, CAUTION or NO-GO with the reason, using Tables E and F and flying-environment-india Table E.
- **30/30 lightning counter.** Tap at the flash, tap at the thunder: distance ≈ 0.343 km/s × t; 30 s or less means go to shelter.
- **Seasonal hazard wheel.** Twelve months by state, built from Table G, highlighting today's month.
- **Mnemonics:** "Radio on first, radio off last" [S4][S16]; "Props off on the bench, always" [S2]; "15 for a bite, 20 for a burn" [S42][S37].
- **Crashed-pack flowchart.** Smoke? → keep back, stay upwind → push to bare ground → wet or bury → spreading? → 112. Not spreading? → metal box → watch for hours [S56].

## 9. Best existing learning material (curated)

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

## 10. Open questions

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

## 11. Sources

[S1] Preparing for FPV Drone Session: Checklist Before Flying Your Quad — Oscar Liang — https://oscarliang.com/fpv-drone-pre-flight-checklist/
     Published/updated: 2024-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: pre-flight list (weather, battery, props, screws, VTX antenna, test hover, goggles DVR and SD card); spares; storage charge 3.80–3.85 V; new-build checks incl. smoke stopper.

[S2] Safety — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Safety
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: "NEVER arm your model with propellers fitted unless you intend to fly!"; remove props for first setup, flashing, or if in doubt.

[S3] Runaway Takeoff Prevention — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Runaway-Takeoff-Prevention
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: on by default since 3.3; causes (props wrong, motor order or direction, FC orientation); cannot be guaranteed; never hold an armed craft with props on.

[S4] Failsafe — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: Drop default; bench tests with props removed by disabling the TX module; 300 ms hold; "Just Disarm" quirk; keep the radio on until the quad is powered down; props may spin up without warning.

[S5] Battery Monitoring — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Battery
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: warning and critical cell-voltage settings and their meaning.

[S6] 2025.12 CLI Command Line Reference — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: 2025-12 release reference (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: vbat_warning_cell_voltage = 350; vbat_min_cell_voltage = 330; failsafe_delay = 15; failsafe_procedure = DROP.

[S7] Buzzer — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Buzzer
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: RX_LOST beeps "TX off or signal lost (repeats until TX is okay)"; a TX-AUX beeper helps locate a crashed aircraft; battery alarms.

[S8] PID Tuning Guide — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/PID-Tuning-Guide
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: "always do a short test flight and check for hot motors after raising D gain!"

[S9] How to Use LiPo Batteries for FPV Drones: Beginner's Guide and Recommendations — Oscar Liang — https://oscarliang.com/lipo-battery-guide/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: land at ~3.5–3.6 V/cell; 3.0 V a lower limit; sag to 3.3 V on punch-outs; whoops should recover to 3.5–3.6 V; post-crash inspection; LiPo bags slow but don't contain fire; avoid summer sun.

[S10] Beepers for FPV Drones: Everything You Need to Know — Oscar Liang — https://oscarliang.com/beeper-fpv-drone/
     Published/updated: 2024-10-29 · Accessed: 2026-11-15 · Tier: B
     Supports: basic 12 mm beeper ≈89 dB at 20 cm and stops if the battery disconnects; self-powered Finder Mini 3 g up to 7 h, Finder V2 5 g up to 30 h; test regularly.

[S11] How to Find a Lost FPV Drone: Complete Recovery Guide — Oscar Liang — https://oscarliang.com/find-lost-quadcopter/
     Published/updated: 2026-09-11 · Accessed: 2026-11-15 · Tier: B
     Supports: beeper ~50 m, DShot beacon a few metres; GPS coordinates on OSD and in logs; "always record your flights"; combine methods.

[S12] Top 10 Common Mistakes FPV Drone Beginners Should Avoid — Oscar Liang — https://oscarliang.com/common-mistakes-fpv-beginners/
     Published/updated: 2023-05-14 · Accessed: 2026-11-15 · Tier: B
     Supports: "always remember to remove the propellers" for bench work.

[S13] What's Failsafe and How to Setup on FPV Drone (Betaflight & EdgeTX Radio) — Oscar Liang — https://oscarliang.com/setup-failsafe/
     Published/updated: 2025-06-09 · Accessed: 2026-11-15 · Tier: B
     Supports: beginner explanation of failsafe actions and testing (used in §9 as R3).

[S14] Build a Smoke Stopper for Mini Quad and Drones — Oscar Liang — https://oscarliang.com/smoke-stopper/
     Published/updated: 2018-05-15 · Accessed: 2026-11-15 · Tier: B
     Supports: a smoke stopper limits current at first power-up to prevent "magic smoke".

[S15] Controlling health risks from rosin (colophony)-based solder flux fume (INDG249 rev1) — UK Health and Safety Executive — https://www.hse.gov.uk/pubns/indg249.pdf
     Published/updated: 2015-09 (file 2024-12) · Accessed: 2026-11-15 · Tier: A
     Supports: rosin flux fume "is a common cause of occupational asthma"; can cause dermatitis.

[S16] DJI Avata 2 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: 2025-01-08 · Accessed: 2026-11-15 · Tier: A
     Supports: no flight in winds >10.7 m/s, snow, thunder, lightning, rain, fog; avoid crowds, power lines; ≥200 m from radar, base stations and jammers; not near bird flocks; not where there is fire risk; pre-flight checklist; power off the aircraft before the controller; no crashed aircraft.

[S17] DJI Avata 2 Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: 377 g; speeds 8/16/27 m/s; max wind resistance 10.7 m/s (Level 5); −10 to 40 °C.

[S18] DJI Neo 2 Specs — DJI — https://www.dji.com/global/neo-2/specs
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: 151 g; 12 m/s Sport; max wind resistance 10.7 m/s (Level 5).

[S19] DJI Neo 2 Safety Guidelines v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/SG/20260112/DJI_Neo_2_Safety_Guidelines_v1.2.pdf
     Published/updated: 2026-01-12 · Accessed: 2026-11-15 · Tier: A
     Supports: no strong wind, snow, rain, fog, hail, lightning; −10 to 40 °C; "windless environment whenever possible"; fingers away from props; electrolyte "highly corrosive", wash with water; do not use a battery involved in a crash; no batteries in hot vehicles.

[S20] DJI O4 Air Unit Specs — DJI — https://www.dji.com/global/o4-air-unit/specs
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: FOV 155°; live view 1080p (used for the pixel-pitch estimate).

[S21] UAS Ground Collision Severity Evaluation (A4) Final Report — ASSURE (FAA Center of Excellence) — https://www.assureuas.org/wp-content/uploads/2021/06/A4-Final-Report.pdf
     Published/updated: posted 2021-06 (research 2016–17) · Accessed: 2026-11-15 · Tier: A
     Supports: lacerations most critical for small rotors; E_R ≈ kD³; stiffer carbon blades cut deeper; guards prevented cuts until failure at 3.5 ft/s; carbon tips chip into wounds; permanent-disability injuries; battery ignition on crash "the main fire concern", poorly documented.

[S22] Drone Code: Where you can fly (points 3 to 9) — UK Civil Aviation Authority — https://www.caa.co.uk/drones/open-category/drone-code/where-you-can-fly-points-3-to-9/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: 50 m horizontal from uninvolved people (keep 80 m at 80 m height); never over crowds; sub-250 g exceptions.

[S23] Drone Code: Making every flight safe (points 10 to 20) — UK Civil Aviation Authority — https://www.caa.co.uk/drones/open-category/drone-code/making-every-flight-safe-points-10-to-20/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: fit to fly; battery and firmware checks; weather; no alcohol, drugs or fatigue; land if people or animals turn up.

[S24] Beaufort wind force scale — Met Office (UK) — https://www.metoffice.gov.uk/weather/guides/coast-and-sea/beaufort-scale
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Force 5 "fresh breeze" 17–21 knots.

[S25] Heat Wave FAQ (10 pages) — India Meteorological Department — https://mausam.imd.gov.in/responsive/faq.php
     Published/updated: undated (c. 2020; live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: heat-wave criteria (40/45/47 °C; 4.5–6.4 °C departures; hills 30 °C; coasts 37 °C); March–June, peak May; bulletins 1 Apr–30 Jun; colour-coded warnings with NDMA; NDMA heat-illness first aid.

[S26] National Guidelines for Preparation of Action Plan — Prevention and Management of Heat Wave — NDMA — https://ndma.gov.in/sites/default/files/PDF/Guidelines/heatwaveguidelines.pdf
     Published/updated: 2019-10 · Accessed: 2026-11-15 · Tier: A
     Supports: heat-disorder symptoms and first aid (no oral fluids if unconscious; call 108/102); US heat-index chart "not directly applicable in India"; one week to acclimatise.

[S27] Public Health Advisory: Extreme Heat/Heatwave-2026 — NCDC, Ministry of Health & Family Welfare — https://ncdc.mohfw.gov.in/uploads/pdf/5.%20Public%20Health%20Advisory_Extreme%20HeatHeatwave.pdf
     Published/updated: 2026 (file 2026-05-19) · Accessed: 2026-11-15 · Tier: A
     Supports: avoid sun 12:00–15:00; acclimatisation one week (10–15 days); buddy system; cup of water every 20 min for workers; heat-stroke signs (core ≥40 °C); call 112 and cool with cold water and fanning.

[S28] Centre for Climate Change & Health (NPCCHH) — NCDC — https://ncdc.mohfw.gov.in/includes/About/CentresAndDivision/CEOH.php
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: lists the 2024 emergency-cooling guidelines and annual heat and air-pollution advisories.

[S29] Heat Index — US National Weather Service, Amarillo — https://www.weather.gov/ama/heatindex
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: Caution 80–90 °F; Extreme caution 90–103 °F; Danger 103–124 °F; Extreme danger ≥125 °F; sun adds up to 15 °F.

[S30] About National Air Quality Index (AQI) — Central Pollution Control Board — https://app.cpcbccr.com/ccr_docs/About_AQI.pdf
     Published/updated: undated (live 2026-11) · Accessed: 2026-11-15 · Tier: A
     Supports: NAQI bands and health meanings; advice to limit outdoor activity and use masks when pollution is severe.

[S31] D.O. letter and updated Advisory on Air Pollution and Health (NPCCHH) — Secretary, Department of Health & Family Welfare — https://ncdc.mohfw.gov.in/uploads/pdf/Enclosure%201.%20DO%20letter%20from%20Secretary,%20DoHFW%20to%20CS_AP%20Advisory_2025.pdf
     Published/updated: 2025-11-01 · Accessed: 2026-11-15 · Tier: A
     Supports: winter AQI poor to severe; AQI-level protective measures; symptoms list; Sameer app.

[S32] Air Pollution advisory and letter by Secretary (Health), 2024 — MoHFW/NCDC — https://ncdc.mohfw.gov.in/uploads/pdf/Air%20Pollution%20advisory%20and%20letter%20by%20Sec%20Health-2024.pdf
     Published/updated: 2024-11 (file 2026-04) · Accessed: 2026-11-15 · Tier: A
     Supports: clean text of the AQI advice table (Very Poor: "avoid outdoor physical activities, especially during morning and late evening hours"; Severe: vulnerable "remain indoors"); consult a doctor for breathlessness, giddiness, cough, chest pain or eye irritation; above AQI 200 consider close-fitted N95 or N99; "Paper masks, handkerchiefs, scarves and cloth are not effective".

[S33] AQI Basics — US EPA AirNow — https://www.airnow.gov/aqi/aqi-basics/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: US AQI categories (0–50 … 301+) and names.

[S34] Guidelines for Preparation of Action Plan — Prevention and Management of Thunderstorm & Lightning/Squall/Dust/Hailstorm and Strong Winds — NDMA — https://ndma.gov.in/sites/default/files/PDF/Guidelines/Guidelines-on-TSL-HSW.pdf
     Published/updated: 2018 · Accessed: 2026-11-15 · Tier: A
     Supports: >2,500 deaths per year (NCRB); 86% of Maharashtra lightning deaths among field workers; thunderstorms peak March–June; 30/30 rule; avoid hilltops and open fields; rubber soles give no protection; thunder audible to 40 km.

[S35] Emergency Response Support System (112) — Ministry of Home Affairs — https://112.gov.in/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: single number 112 for police, fire, medical, railway and disaster help; operational in all 36 States/UTs.

[S36] Burns (fact sheet) — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/burns
     Published/updated: 2026-11 (Last-Modified 2026-11-12) · Accessed: 2026-11-15 · Tier: A
     Supports: cool running water ~20 min; remove rings; cover; urgent care criteria; chemical burns irrigate; no ice, oils, butter, toothpaste or traditional pastes.

[S37] Burns and scalds — NHS — https://www.nhs.uk/conditions/burns-and-scalds/
     Published/updated: reviewed 2026-03-31 · Accessed: 2026-11-15 · Tier: A
     Supports: cool for 20 min within 3 h; bottled water or wet towel if no tap; cling film; A&E for chemical or electrical burns; no creams, oils or butter.

[S38] Cuts and grazes — NHS — https://www.nhs.uk/conditions/cuts-and-grazes/
     Published/updated: reviewed 2026-04-02 · Accessed: 2026-11-15 · Tier: A
     Supports: pressure and elevation; embedded objects; circulation checks; A&E and urgent-care criteria.

[S39] Tetanus — NHS — https://www.nhs.uk/conditions/tetanus/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: soil or manure in wounds; get checked if not fully vaccinated (5 doses) or unsure.

[S40] Eye injuries — NHS — https://www.nhs.uk/conditions/eye-injuries/
     Published/updated: reviewed 2026-03-12 · Accessed: 2026-11-15 · Tier: A
     Supports: high-speed impacts need A&E; don't remove pierced objects or rub; rinse ≥20 min for chemicals.

[S41] Indian First Aid Manual 2016 (7th edition) — St John Ambulance (India) & Indian Red Cross Society — https://ircsstoragedev.blob.core.windows.net/wordpresswebsite/2024/03/FA-manual.pdf
     Published/updated: 2016 (file 2024-03) · Accessed: 2026-11-15 · Tier: A
     Supports: evidence-based Indian first-aid guidelines; emphasis on direct pressure for bleeding; chapters on dry, chemical and electrical (including lightning) burns and heat illness.

[S42] FAQ — National Rabies Control Programme (Rabies Free India) — https://rabiesfreeindia.mohfw.gov.in/faq
     Published/updated: updated 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: wash with soap and running water up to 15 min; antiseptic; seek care; monkeys transmit rabies; PEP steps.

[S43] About NRCP — National Rabies Control Programme — https://rabiesfreeindia.mohfw.gov.in/About-NRCP
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: rabies endemic except A&N and Lakshadweep; ~96% from dog bites; monkeys among reservoirs; helpline 15400 in five states.

[S44] Rabies (fact sheet) — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/rabies
     Published/updated: 2026-11 (Last-Modified 2026-11-12) · Accessed: 2026-11-15 · Tier: A
     Supports: dogs cause up to 99% of cases; wash ≥15 min; rabies "virtually 100% fatal" once clinical.

[S45] Offspring defense by an urban raptor responds to human subsidies and ritual animal-feeding practices — Kumar N, Qureshi Q, Jhala YV, Gosler AG, Sergio F; PLOS ONE 13(10): e0204549 — https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0204549
     Published/updated: 2018-10-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Delhi black kites dive-bomb people near nests, sometimes striking with talons; defence rises through the breeding cycle and near ritual feeding; nests on trees, pylons and towers.

[S46] Unmanned aircraft systems as a new source of disturbance for wildlife: A systematic review — Mulero-Pázmány M et al.; PLOS ONE 12(6): e0178448 — https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0178448
     Published/updated: 2017-06-21 · Accessed: 2026-11-15 · Tier: A
     Supports: birds most sensitive; breeding individuals sometimes aggressive to drones; target-oriented flights provoke more active reactions; minimise flights in the breeding period.

[S47] Wedge-tailed eagles do battle with mining giant's drones, knocking nine out of sky — ABC News (Australia) — https://www.abc.net.au/news/2016-11-17/wedge-tailed-eagles-bring-down-drones-in-goldfields/8033056
     Published/updated: 2016-11-17 · Accessed: 2026-11-15 · Tier: B
     Supports: nine of ten survey UAVs at St Ives (WA) taken down by eagles; over $100,000 cost.

[S48] Kite-string injuries: A case series — Muvalia G, Jamshed N, Sinha TP, Bhoi S (AIIMS); Int J Crit Illn Inj Sci 9(3):147–150 — https://pmc.ncbi.nlm.nih.gov/articles/PMC6792401/
     Published/updated: 2019 · Accessed: 2026-11-15 · Tier: A
     Supports: kite festivals on Makar Sankranti and Basant Panchami (Jan–Feb) and 15 August; synthetic "Chinese manja", glass-coated strings; injuries from hand cuts to fatal neck wounds.

[S49] Makar Sankranti 2025: MSEDCL Issues Kite-Flying Safety Advisory To Prevent Electric Mishaps — Free Press Journal — https://www.freepressjournal.in/mumbai/makar-sankranti-2025-msedcl-issues-kite-flying-safety-advisory-to-prevent-electric-mishaps
     Published/updated: 2025-01-11 · Accessed: 2026-11-15 · Tier: B
     Supports: kite flying peaks at Makar Sankranti; kites and strings snag on poles, transformers and lines; metal-coated strings conduct electricity; don't retrieve.

[S50] Delhi Bans Drones, UAVs Ahead Of Independence Day; Restrictions From August 2 to 16 — ETV Bharat — https://www.etvbharat.com/en/bharat/delhi-bans-drones-uavs-ahead-of-independence-day-restrictions-from-august-2-16-enn26080102233
     Published/updated: 2026-08 · Accessed: 2026-11-15 · Tier: B
     Supports: Delhi Police order under s.163 BNSS banning drones and other aerial platforms citywide, 2–16 Aug.

[S51] Moving From Coexistence to Conflict: A Political Ecology Perspective On Human-Rhesus Macaque Conflict in Himachal Pradesh, India — Gopalan R, Radhakrishna S; Human Ecology 50:463–476 — https://link.springer.com/article/10.1007/s10745-022-00331-7
     Published/updated: 2022 · Accessed: 2026-11-15 · Tier: A
     Supports: human–rhesus macaque conflict in Himachal Pradesh (abstract only).

[S52] Fire Plan 2025 — Uttarakhand Forest Department — https://forest.uk.gov.in/uploads/documents/doc-5269_fireplan2025.pdf
     Published/updated: 2025 (file 2025-10-27) · Accessed: 2026-11-15 · Tier: A
     Supports: fire season 15 Feb–15 Jun or until the rains; fire or smoking in forests punishable then; chir pine 15.25% of forest and main hill-fire source; pine needles fall mid-April–June; yearly fires, area, deaths and injuries 2015–2024. (Hindi text in a legacy font, decoded by the researcher.)

[S53] Vulnerability of India's Forests to Fires — Forest Survey of India — https://fsiforestfire.gov.in/libraries/assets/documents/Vulnerability%20of%20Indias%20Forests%20to%20Fires%202012.pdf
     Published/updated: 2012 (file 2025-10) · Accessed: 2026-11-15 · Tier: A
     Supports: regional critical fire windows; Indian forest fires mostly anthropogenic.

[S54] India State of Forest Report 2023, Volume 1 — Forest Survey of India — http://fsi.nic.in/uploads/isfr2023/isfr_book_eng-vol-1_2023.pdf
     Published/updated: 2024 (file 2024-11-23) · Accessed: 2026-11-15 · Tier: A
     Supports: November–June fire season (monthly chart); SNPP-VIIRS detections 2,23,333 / 2,12,249 / 2,03,544 (2021–22 to 2023–24); Uttarakhand 21,033 in 2023–24.

[S55] Forest Fire Alerts System — Forest Survey of India — https://fsiforestfire.gov.in/
     Published/updated: live 2026-11 · Accessed: 2026-11-15 · Tier: A
     Supports: near-real-time fire alerts, pre-fire danger rating, SMS alert registration.

[S56] BU-304a: Safety Concerns with Li-ion — Battery University — https://batteryuniversity.com/article/bu-304a-safety-concerns-with-li-ion
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: move an overheating pack to a non-combustible surface; water, ABC dry chemical or sand for small Li-ion fires; failure over seconds to hours; HF and POF3 gases; ventilate and vacate.

[S57] Toxic fluoride gas emissions from lithium-ion battery fires — Larsson F, Andersson P, Blomqvist P, Mellander B-E; Scientific Reports — https://www.nature.com/articles/s41598-017-09784-z
     Published/updated: 2017-08-30 · Accessed: 2026-11-15 · Tier: A
     Supports: HF 20–200 mg/Wh; POF3 15–22 mg/Wh.

[S58] VIFLY ShortSaver 2 — Smart Smoke Stopper XT60 + XT30 — TujoRC — https://tujorc.com/product/vifly-shortsaver-2-smart-smoke-stopper-xt60-xt30/
     Published/updated: live 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: ₹1,399 incl. GST (list ₹1,499), in stock.

[S59] VIFLY Finder Mini — Micro FPV Drone Buzzer — TujoRC — https://tujorc.com/product/vifly-finder-mini-micro-fpv-drone-buzzer/
     Published/updated: live 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: ₹1,199 incl. GST, in stock.

[S60] URUAV UR27 Fireproof Waterproof Lipo Battery Safety Bag — TujoRC — https://tujorc.com/product/uruav-ur27-fireproof-waterproof-lipo-battery-safety-bag-26x18x13cm-with-label-folder-black/
     Published/updated: live 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: ₹1,499 incl. GST, out of stock.

[S61] Union Health Ministry launches National Action Plan for Prevention and Control of Snakebite Envenoming — Press Information Bureau — https://pib.gov.in/PressReleasePage.aspx?PRID=2013803
     Published/updated: 2024-03-12 · Accessed: 2026-11-15 · Tier: A
     Supports: ~3 lakh snakebite cases and ~2,000 deaths a year (CBHI 2016–20); estimated 50,000 deaths; helpline 15400 piloted in five states; NRCP website launched.

[S62] Accidental Deaths & Suicides in India 2023 (ADSI) — National Crime Records Bureau — https://www.ncrb.gov.in/uploads/files/1ADSIPublication-2023.pdf
     Published/updated: 2025-09-29 · Accessed: 2026-11-27 · Tier: A
     Supports: 6,444 deaths from forces of nature; 39.7% from lightning (about 2,560); top states Madhya Pradesh 397, Bihar 345, Odisha 294, Uttar Pradesh 287, Jharkhand 194. The 2,560 figure is our arithmetic (39.7% of 6,444 is 2,558) and the figure given in a search summary of the NCRB table.

[S63] Supreme Court Orders 112 As One Unified Emergency Response Number, Trauma Rescue Protocol — Republic World — https://www.republicworld.com/india/supreme-court-orders-112-as-one-unified-emergency-response-number-trauma-rescue-protocol-2026-05-28-126036
     Published/updated: 2026-05-28 · Accessed: 2026-11-27 · Tier: B
     Supports: Supreme Court told all States and UTs to merge multiple emergency helplines into 112 within three months. Whether this was done by late August 2026 was not found.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (No review yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K3/K4 Betaflight low-battery warning 3.50 V and critical 3.30 V per cell | confirmed (2025.12 only) | Values match the 2025.12 CLI reference. The dossier said "2026.6 docs checked", but no 2026.6 CLI page exists at the expected address, so K3 is now marked UNCERTAIN for 2026.6 and §7 says so | [S6] |
| K6 failsafe: Stage 1 lasts 1.5 s (`failsafe_delay = 15`), then Drop | confirmed | None. Failsafe page says 1.5 s by default from Betaflight 4.5, 1.0 s in 4.4; `failsafe_procedure = DROP` | [S4][S6] |
| "Latest Betaflight" version (§7) | corrected | Added: latest stable is 2026.6.2 (16 Sep 2026) | github.com/betaflight/betaflight/releases (via tools/github.js) |
| K5 land at 3.5–3.6 V per cell; 3.0 V a lower limit | confirmed | None. Page text matches | [S9] |
| K10 DJI Avata 2 and Neo 2 wind resistance 10.7 m/s (Level 5), −10 to 40 °C | confirmed | None. Both DJI spec pages match | [S17][S18] |
| K11 / Avata 2 manual bans flight in wind over 10.7 m/s, rain, fog, snow, thunder | confirmed | None | [S16] |
| K8 guards held until 3.5 ft/s; carbon blades cut deeper | corrected | Report says stiffer blades cut only "slightly deeper" and that carbon tips chipped (possible carbon in the wound). Wording softened in §1, K8 and §3 | [S21] |
| K9 energy scales with D³, 5-inch about 69× a 31 mm prop | confirmed | Arithmetic re-checked ((127/31)³ = 68.8) | [S21] |
| K12 NDMA 30/30 lightning rule | confirmed | None | [S34] |
| K13 lightning deaths in India (more than 2,500 a year, from 2018) | outdated | Replaced with NCRB 2023: about 2,560 (39.7% of 6,444 forces-of-nature deaths). §3, §5 and §7 updated | [S62] |
| K14 IMD heat-wave criteria (plains 40 °C; departures 4.5–6.4 and >6.4 °C; 45 and 47 °C) | confirmed | None. Checked against IMD's own definition sheet (2021). The cited FAQ page no longer shows these numbers; the same figures sit in that sheet | [S25]; internal.imd.gov.in/section/nhac/dynamic/Definition.pdf |
| K16/K17 avoid sun 12:00–15:00; one week to acclimatise (10–15 days) | confirmed | None | [S27] |
| K19 AQI bands | confirmed | None for 0–50, 51–100, 101–200, 201–300, 301–400 (bands read from the CPCB sheet; 401–500 not re-read) | [S30] |
| K20 MoHFW advice at Very Poor and Severe AQI | confirmed | The 2024 advisory table was re-read (OCR is rough). The 2025 letter was not re-opened | [S32] |
| K22 Delhi drone ban 2–16 Aug 2026 under s.163 BNSS | confirmed | Order text re-read. Still PROBABLE (one Tier B source). Noted that the order is yearly | [S50] |
| K25 bite first aid, K26 burn first aid | confirmed | WHO says "approximately 20 minutes" and no ice, oils, butter or toothpaste; NRCP says wash "up to 15 minutes" | [S36][S42] |
| K27 Uttarakhand fire season 15 Feb–15 Jun | uncertain | The 2025 plan was not re-read. A May 2026 news summary mentions a 2026 plan, but no 2026 notice with the dates was found. Treat as "as of the 2025 plan" | [S52] |
| K29 HF 20–200 mg/Wh | uncertain | Paper opened, but the exact numbers were not matched by the text search. Arithmetic is right (22.2 Wh gives 0.44–4.4 g) | [S57] |
| K30 112 live in all 36 States and UTs | corrected | 112 itself is fine. Added that the 108/102 merger into 112 (Supreme Court order, 28 May 2026) is UNCERTAIN | [S35][S63] |
| Table K prices: ShortSaver 2 ₹1,399 incl. GST, in stock | confirmed | Re-checked 27 Nov 2026; unchanged. The Finder Mini and bag prices were not re-checked | [S58] |
