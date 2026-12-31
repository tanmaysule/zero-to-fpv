# Tiny to huge: weights, flight times, ranges and speeds across all drones

- **Topic ID:** size-weight-performance-ladder
- **Part:** A. The drone landscape
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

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

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | India classifies every drone by "maximum all-up weight including payload" (Rule 5) | nano ≤250 g; micro >250 g to ≤2 kg; small >2 kg to ≤25 kg; medium >25 kg to ≤150 kg; large >150 kg. The 2022 and 2023 amendments leave Rule 5 unchanged | VERIFIED | [S1][S2][S3] | 2026-11 |
| K2 | The Drone Rules do not apply to UAS of India's armed forces, and the Aircraft Rules 1937 apply to UAS only above 500 kg maximum all-up weight | Rule 2(2) and 2(3). In 2021 the Rules' coverage was raised from 300 kg to 500 kg | VERIFIED | [S1][S4] | 2026-11 |
| K3 | India's recreational "model RPAS" is capped at 25 kg all-up weight and must be flown within visual line of sight (VLOS) | Rule 2(1)(n) | VERIFIED | [S1] | 2026-11 |
| K4 | India's green-zone ceiling | 400 ft (120 m); 200 ft (60 m) in the band 8–12 km from an operational airport | VERIFIED | [S1][S5] | 2026-11 |
| K5 | EU class C0 requirement | MTOM <250 g including payload; maximum level speed 19 m/s; height limited to 120 m | VERIFIED | [S10][S12] | 2026-11 |
| K6 | EU/UK class C1 requirement | Less than 80 J transmitted to a human head at terminal velocity, or MTOM <900 g including payload; maximum level speed 19 m/s | VERIFIED | [S13][S10] | 2026-11 |
| K7 | UK registration rules from 1 Jan 2026 | Flyer ID for drones of 100 g and above; Operator ID also for 100–250 g drones with a camera, and for all drones of 250 g and above | VERIFIED | [S15][S16] | 2026-01 |
| K8 | US registration rule and Part 107 limit | Register unless ≤0.55 lb (about 250 g) and flown under the recreational exception; Part 107 covers drones under 55 lb (24.95 kg) | VERIFIED | [S17][S18][S19] | 2026-10 |
| K9 | FAA injury thresholds for flights over people | Category 2: no worse than a rigid object transferring 11 ft-lb (14.9 J); Category 3: 25 ft-lb (33.9 J) | VERIFIED | [S20][S21] | 2026-11 |
| K10 | DJI Mini 5 Pro weight and flight time | 249.9 g ±4 g; maximum 36 min (52 min with Plus battery) versus DJI's own "typical" 21 min (33 min) | VERIFIED | [S23] | 2026-11 |
| K11 | DJI Lito 1 and Lito X1 (launched 23 Apr 2026) | Standard take-off weight about 249 g; maximum take-off weight about 340 g; 36/52 min maximum; 23/37 min typical | VERIFIED | [S24][S25][S74] | 2026-04 |
| K12 | DJI Neo 2 | 151 g (160 g with Digital Transceiver); 19 min; 12 m/s | VERIFIED | [S26][S65] | 2025-12 |
| K13 | DJI Avata 360 weight (conflict resolved) | About 455 g (DJI spec page, Tom's Guide); the launch-day "roughly 400 grams" is superseded. Micro in India either way | VERIFIED | [S29][S63][S66] | 2026-03 |
| K14 | DJI Avata 2 | 377 g; 23 min; 27 m/s in Manual mode (no faster than 19 m/s in the EU) | VERIFIED | [S28] | 2026-11 |
| K15 | Tiny whoop: BetaFPV Meteor65 Pro II | 22.6 g listed plus a 12.6 g 1S pack gives about 35 g AUW; 5 min 50 s claimed | VERIFIED (maker) | [S38][S40] | 2026-09 |
| K16 | Real tiny-whoop flight time | About 3.5–5 min indoors (Meteor75 Pro O4, 450–550 mAh packs) | PROBABLE | [S55] | 2026-08 |
| K17 | 5-inch FPV, rated versus real (GEPRC Vapor D5) | 698 g with 6S 1,100 mAh; 865 g with a GoPro; maker claims 14–19 min, reviewer measured about 3 min of freestyle | PROBABLE | [S57] | 2026-02 |
| K18 | A sub-250 g FPV quad stays sub-250 g only with the right battery (Flywoo Explorer LR4 O4 Pro) | 239 g (4S 720 mAh) versus 266 g (4S 850 mAh) versus about 365 g (18650 Li-ion pack, about 30 min) | PROBABLE | [S56] | 2026-10 |
| K19 | Cinelifter: iFlight Taurus X8 Pro Max V2 | 6.2 kg with batteries; up to 4.5 kg payload; 13 min cruising with 2.5 kg; 170 km/h | VERIFIED (maker) | [S43] | 2026-11 |
| K20 | DJI Matrice 400 | Maximum take-off weight 15.8 kg; 59 min maximum; 25 m/s; 40 km (FCC) link | VERIFIED | [S33] | 2026-11 |
| K21 | Endurance power sources | Hybrid Skyfront Perimeter 8: 5 h without payload, MTOW 23 kg. Hydrogen Doosan DS30W: 120 min, MTOW 24.9 kg. Tethered Elistair Khronos: 24 h | VERIFIED (maker) | [S48][S47][S49] | 2026-11 |
| K22 | DJI FlyCart 30 delivery drone | MTOW 95 kg; 18 min and 16 km with 30 kg of cargo | VERIFIED | [S34] | 2026-11 |
| K23 | DJI Agras T100 MTOW (conflict resolved) | 175 kg (2 nozzles) or 177 kg (4 nozzles); empty 75 kg. 149.9 kg is DJI's cap for Australia and Turkey and the China-launch figure | VERIFIED | [S35][S69][S68][S67] | 2026-11 |
| K24 | Top of the ladder: MQ-9B SkyGuardian | Maximum gross take-off weight 5,670 kg; 40 h; 210 KTAS (389 km/h) | VERIFIED | [S50] | 2026-03 |
| K25 | Official speed record for a battery-powered RC quadcopter | 657.59 km/h, Luke and Mike Bell, Cape Town, 11 Dec 2025 | VERIFIED | [S70] | 2026-11 |
| K26 | Unofficial faster runs | Biggs' Blackbird: 730 km/h downwind, 685 km/h two-way average (May 2026), no accredited witnesses | PROBABLE | [S71][S72] | 2026-09 |
| K27 | Endurance record for a small electric multirotor | 4 h 21 min 39 s (Luke Maximo Bell, 2026, witnessed attempt) | PROBABLE | [S73] | 2026-07 |
| K28 | DJI's rated flight times are laboratory figures | Windless wind tunnel at sea level, constant speed (21.6 km/h for the Mini 5 Pro standard battery, 25.2 km/h for its Plus battery), flown until a forced landing at battery depletion | VERIFIED | [S23][S29] | 2026-11 |
| K29 | VLOS reality for small drones | EASA: a 250 g drone probably cannot be seen beyond a few tens of metres, and not at 120 m | VERIFIED | [S11] | 2023-11 |
| K30 | Energy stored per kilogram | DJI Mini 5 Pro pack about 274 Wh/kg; hydrogen 33.3 kWh/kg as fuel alone, about 120 times more | VERIFIED (derived) | [S23][S77] | 2026-11 |

## 3. Detailed findings

### 3.0 Direct answers to the learner's questions 2, 3 and 4 (and a pointer for question 1)

**Question 1 (how many types).** The honest count depends on which axis you sort by, and
`drone-taxonomy` owns that answer. This dossier sorts by **size and weight**, which gives the 14-rung
ladder in §4.1.

**Question 2 (what are the tiny ones, what are the bigger ones).** These figures are take-off or
all-up weights as of November 2026.
- *Tiny (under 100 g):* FPV tiny whoops with 65–75 mm ducted frames weigh about 35–60 g with battery
  [S38][S39][S40]. A toy such as the Ryze Tello weighs 80 g [S36]. Military nano-reconnaissance drones
  such as the Black Hornet 4 weigh 70 g [S37].
- *Small consumer drones (100–500 g):* palm and selfie drones weigh 135–160 g (DJI Neo, Neo 2)
  [S27][S26]. Folding camera drones are built to about 249 g (Mini 5 Pro, Lito) [S23][S25]. Goggle
  drones weigh 377–455 g (Avata 2, Avata 360) [S28][S29].
- *Hobby FPV:* sub-250 g long-range micros weigh about 239 g [S56]. A 5-inch freestyle quad weighs
  about 0.7 kg, or about 0.87 kg with a GoPro [S57]. A 7-inch long-range quad weighs about 1.6 kg [S42].
  A cinelifter carrying a cinema camera weighs 6–11 kg [S43].
- *Big:* professional camera drones weigh 1–4.3 kg [S31][S32]. Enterprise multirotors reach up to
  15.8 kg [S33], and long-endurance hybrid and hydrogen multirotors 23–25 kg [S48][S47]. Cargo drones
  reach a 95 kg MTOW [S34] and crop sprayers 175–177 kg [S35]. A military MALE aircraft such as the
  MQ-9B has a maximum take-off weight of 5,670 kg [S50].

**Question 4 (how much do they weigh).** See the dataset in §4.7. One caution matters more than any
single number: **always ask which weight is quoted**. FPV makers usually list the quad without its
battery, DJI lists take-off weight with the battery, and enterprise and agricultural makers list a
maximum take-off weight (§3.2).

**Question 3 (how long and how far each type flies).** The figures below, as of November 2026, mix
maker ratings and measured reality, and §3.3 explains the gap.
- Tiny whoops fly 5–6 min (maker) and about 3.5–5 min in practice [S38][S39][S55].
- Palm drones fly 18–19 min (maker); about 20 min of indoor hovering has been measured [S26][S27][S65].
- 249 g camera drones fly 36 min (maker maximum) but 21–23 min by DJI's own "typical" profile
  [S23][S25].
- Goggle drones fly 23 min (maker); about 22 min has been measured while recording [S28][S29][S63].
- A 5-inch FPV quad is claimed at 14–19 min, but about 3 min is measured when flown freestyle [S57].
- Sub-250 g FPV long-range quads cruise for about 10 min on a sub-250 g pack, or about 30 min on a
  heavier Li-ion pack [S56].
- 7-inch long-range quads hover for 25 min (maker) [S42]. Cinelifters manage about 13 min of cruising
  with a 2.5 kg camera [S43].
- The Mavic 4 Pro is rated at 51 min [S31], the Inspire 3 at 26–28 min [S32] and the Matrice 400 at
  59 min [S33].
- The FlyCart 30 manages 18 min with 30 kg [S34]. Hybrid and hydrogen multirotors reach 2–5 h
  [S48][S47]. A tethered drone can fly 24 h [S49], and the MQ-9B 40 h [S50].
- *How far* splits into three different numbers (§3.5). Radio links are rated at 6–40 km [S26][S33].
  Battery range runs from 7 km (Neo 2) to 49 km (Matrice 400) [S26][S33]. The *legal* range for an
  Indian recreational pilot is what the pilot can see, under a 400 ft ceiling [S1].

### 3.1 The ladder: 14 rungs and their verified examples

The rungs are ordered roughly by maximum all-up weight, and some of them overlap (§4.1 has the full
table). There are three FPV rungs (2, 6 and 8), as the brief requires. `fpv-size-classes` owns the
per-class detail, and its ranges govern if the two dossiers ever differ. Goggle drones (rung 5) are
FPV in the viewing sense but are sold as consumer camera drones. That distinction belongs to
`fpv-vs-camera-drones` and `goggle-drones-and-dji-route`.

1. **Toys and nano-reconnaissance (≈70–80 g).** The Tello weighs 80 g, flies 13 min, reaches 100 m and
   8 m/s, and is limited by its maker to 30 m altitude [S36]. The Black Hornet 4 weighs 70 g and flies
   for more than 30 min over more than 3 km. It is a military product, and its maker notes that US
   export controls (ITAR/EAR) may apply [S37].
2. **FPV I: tiny whoops (≈35–60 g AUW).** The analog Meteor65 Pro II and the digital Meteor75 Pro II O4
   are typical [S38][S39]. They fly on 1S packs of 1.8–2.6 Wh [S40].
3. **Palm and selfie drones (135–160 g).** The DJI Neo flies 18 min [S27]. The Neo 2 flies 19 min, or
   17 min with its propeller guards [S26].
4. **Sub-250 g folding camera drones (≈249 g standard; up to ≈296–340 g heavier).** Examples are the
   Mini 5 Pro and the Lito X1 [S23][S25].
5. **Goggle (immersive) camera drones (377–455 g).** Examples are the Avata 2 and the Avata 360
   [S28][S29].
6. **FPV II: micro long-range, cinewhoops and 5-inch (≈0.15–0.9 kg).** Examples are the Explorer LR4
   O4 Pro (239–365 g) and the GEPRC Vapor D5 (698–865 g) [S56][S57]. Typical 5-inch BNFs weigh
   391–490 g before a battery and camera are added [S58].
7. **Prosumer and professional camera drones (≈0.7–4.3 kg).** The Air 3S weighs 724 g [S30], the
   Mavic 4 Pro 1,063 g [S31] and the Inspire 3 has a 4,310 g MTOW [S32].
8. **FPV III: 7-inch long-range and cinelifters (≈1.6–10.7 kg).** The Chimera7 Pro V2 weighs 1,621 g
   [S42]. The Taurus X8 Pro Max V2 weighs 6.2 kg and can carry up to 4.5 kg of camera [S43]. A lighter
   cinelifter, the Centurion X8, weighs 2,695 g with its battery and hovers about 6 min [S44].
9. **Fixed-wing VTOL mapping drones (≈4.8 kg MTOW).** The WingtraOne GEN II flies up to 59 min at
   16 m/s and was superseded by the WingtraRAY in 2025 [S46].
10. **Heavy enterprise multirotors (≈10–16 kg).** The Matrice 400 weighs 9.74 kg with batteries and
    has a 15.8 kg MTOW [S33].
11. **Long-endurance multirotors: hybrid, hydrogen, tethered (≈20–26 kg).** Examples are the Skyfront
    Perimeter 8 (23 kg) and the Doosan DS30W (24.9 kg). The tethered Elistair Khronos is a related
    case [S48][S47][S49].
12. **Cargo and delivery (≈65–95 kg).** The FlyCart 30 weighs 65 kg with batteries and has a 95 kg MTOW
    [S34]. Zipline's delivery drones fly at up to 70 mph (113 km/h) and up to 155 miles (≈250 km) per
    round trip, but its technology page gives no weight [S53].
13. **Agricultural sprayers (≈25–177 kg).** Examples are the DJI Agras T100 [S35] and the Indian
    Marut AG 365, which its maker describes as DGCA-certified. It carries an 11 L payload and flies
    22 min, but its MTOW is not published [S51].
14. **MALE military aircraft (≈5.7 t).** The MQ-9B SkyGuardian has a 24 m wingspan and a turboprop
    engine, and flies 40 h [S50].

### 3.2 How weight and size are defined in each world

Weight definitions differ between these worlds, which is the main source of beginner confusion.

- **Hobby FPV makers usually list the quad without its battery.** The Meteor65 Pro II is listed at
  22.6 g, and the 480 mAh pack it is designed for weighs 12.6 g [S38][S40]. BetaFPV's page does not
  say whether the battery is included. A reviewer weighed the earlier Meteor75 Pro O4 at 37.2 g
  without its battery and 51.4 g with a 550 mAh pack [S55], so this dossier adds the pack to BetaFPV's
  figures. Reviewers give three figures for a 5-inch: 488.4 g dry, 698 g with a 6S 1,100 mAh pack and
  865 g with a GoPro Hero 13 [S57]. iFlight lists both figures, for example 725 g and "Takeoff Weight:
  Approx. 1621±5g (With Battery)" [S42].
- **Consumer camera-drone makers (DJI) list "take-off weight" with the battery fitted,** often with a
  tolerance. The Mini 5 Pro is "approximately 249.9 g ± 4 g" [S23]. When accessories matter, DJI adds
  a maximum. The Lito's standard take-off weight is about 249 g, but its maximum take-off weight is
  about 340 g. DJI says this figure includes the propeller guards, the battery and a microSD card,
  plus an ND filter on the X1, and that with the Plus battery "the aircraft will weigh more than
  249 g" [S24][S25].
- **Enterprise, agricultural and cargo makers list a maximum take-off weight (MTOW)** and warn that it
  falls with altitude and conditions. The Matrice 400's payload capacity "decreases as altitude
  increases" [S33], and DJI's agricultural app recommends a load from the aircraft's state and the
  environment [S35].
- **Military datasheets** give a maximum gross take-off weight, for example 12,500 lb (5,670 kg) for
  the MQ-9B [S50].
- **The law counts the whole aircraft as flown.** India uses "maximum all-up weight including payload"
  [S1]. The EU and UK use an MTOM "including payload" [S12][S14]. The FAA counts "everything that is
  on board or otherwise attached to the aircraft at the time of takeoff" [S22].

**Size naming** is just as mixed.
- **FPV classes are named by propeller diameter in inches.** Tiny whoops use 1–2″ props, cinewhoops
  2–3″, micro freestyle 2–3.5″, freestyle quads 5″ and long-range quads 4–7″ [S54].
- **Whoops are named by wheelbase**, the diagonal motor-to-motor distance in millimetres, and the name
  is only nominal. The "75 mm" Meteor75 Pro II has an 80 mm wheelbase [S39], a point Oscar Liang makes
  about the earlier Meteor75 Pro O4 [S55].
- **Typical wheelbases** are 210 mm for a 5-inch quad [S93], 327 mm for a 7.5-inch [S42] and 610 mm for
  an 11-inch X8 cinelifter [S43].
- **Camera drones are described by folded and unfolded dimensions in mm** [S23].
- **Large drones are described by diagonal wheelbase and prop size:** 1,070 mm with 25-inch props
  (Matrice 400), 2,330 mm with 62-inch props (Agras T100) [S33][S35].

### 3.3 Rated versus real flight time, and why they differ

- **What the rated number means.** DJI measures maximum flight time "in a controlled wind tunnel
  environment … windless operation and sea-level altitude". The aircraft flies at a constant speed (21.6 km/h for the Mini 5 Pro standard battery, 25.2 km/h for the Plus)
  until "a forced landing due to battery depletion" [S23][S29]. Larger DJI models are tested at
  32.4 km/h [S30][S31]. The Matrice 400 is tested at 10 m/s with a specific payload [S33].
- **DJI's own "typical" numbers are much lower.** DJI now also publishes a **typical flight time**
  for some models, measured in a breezy environment while recording 4K/60, climbing to 120 m, flying out 1 km
  and returning when the low-battery prompt appears. That gives 21 min against 36 min for the Mini 5
  Pro, and 23 min against 36 min for the Lito [S23][S24][S25]. Typical is therefore **58–71 % of the
  maximum** (21/36, 33/52, 23/36 and 37/52, derived).
- **Reviewers can approach the rated figure in gentle conditions.** Tom's Guide got about 35 min from
  a Mini 5 Pro on a windless day [S64] and about 20 min of indoor hovering from a Neo 2 [S65]. An
  Avata 360 recording 8K/60 lasted about 22 min before it returned home on its own [S63].
- **FPV claims are hover or cruise numbers, and freestyle is far shorter.** GEPRC claims 14–19 min for
  the Vapor D5. Oscar Liang got "only about 3 minutes" with a typical 6S 1,100 mAh pack, blaming air
  resistance, weight and high-KV motors [S57].
- **Whoops fall short too.** BetaFPV claims 5:50–6:00 [S38][S39]. Oscar measured about 5 min indoors
  on a 550 mAh pack and about 3.5 min on 450 mAh with the earlier Meteor75 Pro O4 [S55].
- **"Flight time" and "hover time" are different things** [S59]. Hover time is repeatable. Flight time
  depends on speed and throttle activity.
- **Payload collapses endurance on big drones.**
  - FlyCart 30: 29 min hovering empty, 18 min with 30 kg, 8–9 min with 40 kg on one battery [S34].
  - Skyfront Perimeter 8: 5 h without payload but 1 h with 7.5 kg [S48].
  - Taurus X8: 25 min hovering unloaded, 16 min with 2.5 kg, and 13 min cruising at 80 km/h with
    2.5 kg [S43].
- **Why real is shorter.** Real flight time is cut by climbs, speed changes, wind (headwinds on the way
  back), cold batteries, heavier batteries, ageing packs and the landing reserve [S59][S62].
  `batteries-energy-flight-time` owns the arithmetic. This topic only needs the ratios above.

### 3.4 Why some drones fly for minutes and others for hours (power sources)

Two physical facts explain most of the ladder.

1. **A multirotor holds itself up with nothing but downwash.** NASA's momentum theory gives propeller
   thrust as F = ½·ρ·A·(Ve² − V0²), where A is the disc area and Ve the speed of the air pushed out
   [S75]. A wing instead gets lift from forward motion: lift grows with the square of airspeed and
   with wing area [S76]. Hence Oscar Liang's summary that multirotors "aren't the most efficient
   aircraft compared to planes and fixed wings" and have short flight times [S59]. The same equation
   implies that a larger disc can make the same thrust while speeding the air up less, which wastes
   less energy (derived; `quadcopter-flight-physics` owns the full argument). That is why large, slow
   propellers win on endurance. The 2026 endurance-record quad used 40-inch propellers, cruised at
   about 5.5 m/s and drew about 450–500 W [S73]. Sprayer researchers describe heavy multirotors as
   "pushing hard off the ground" [S69].
2. **What is carried as energy matters as much as the airframe** (§4.4).
   - LiPo whoop packs store about 144–159 Wh/kg [S40].
   - DJI's Li-ion smart batteries store about 207–287 Wh/kg [S23][S26][S29][S31][S33].
   - The semi-solid-state pack behind the 2026 endurance record was rated around 380 Wh/kg [S73].
   - Hydrogen holds 33.3 kWh/kg [S77], about 120 times a Mini 5 Pro pack, but the tank and fuel cell
     eat much of that advantage: the Doosan DS30W weighs 21.9 kg with its tank and flies 120 min
     [S47].
   - Petrol holds about 8.7–9.0 kWh per litre (derived from AFDC's 112,114–116,090 Btu/gal lower
     heating value) [S77].
   - AFDC estimates that a battery the size of a gallon of petrol stores about 15 % of its energy
     [S77].

**The power sources found on the ladder:**

| Power source | Where it appears | What it buys |
|---|---|---|
| LiPo / LiHV | Whoops and 5-inch FPV | High current for punchy freestyle; packs are swapped every few minutes [S40][S61] |
| Li-ion (18650/21700 cells or smart packs) | DJI consumer and enterprise drones; FPV long-range builds | More energy per gram but less current, so FPV pilots use it to cruise [S60][S45] |
| Gasoline-electric hybrid | Skyfront Perimeter 8 | 5 h without payload; a battery-only mode for up to 1.5 h [S48] |
| Petrol generator (ground) | Agras T100 | Recharges the 14.7 kg flight batteries in the field; the aircraft itself flies on batteries [S35] |
| Hydrogen fuel cell | Doosan DS30W | 120 min, 3 kg payload, 24.9 kg MTOW [S47] |
| Tether | Elistair Khronos; DJI's tethered-battery option for the Matrice 400 | 24 h on a 70 m tether, but the drone must stay within reach of the tether [S49][S33] |
| Turboprop fuel | MQ-9B | 2,722 kg of fuel and wings give 40 h [S50] |

**Why some large drones fly longer.** They fly longer only when they have **wings** or **fuel**. A
large battery multirotor flies about as long as a small one: 59 min for the Matrice 400 against
36–52 min for a Mini 5 Pro [S33][S23]. Once loaded, a large multirotor flies less than a small one, as
the FlyCart 30 and the crop sprayers show [S34][S69].

### 3.5 Link range, battery range and legal range

- **Link range (radio).** DJI quotes one-way maximums in an unobstructed, interference-free test.
  - Neo 2: 10 km under FCC rules and 6 km under CE rules [S26].
  - Mini 5 Pro and Avata 360: 20 km FCC, 10 km CE [S23][S29].
  - Mavic 4 Pro: 30 km FCC [S31]. Matrice 400: 40 km FCC [S33].
  - DJI's own tables shrink this to 1.5–4 km in urban interference [S23][S29], and to 0–0.7 km when
    buildings block the path [S29].
  - FPV digital links: Oscar Liang "can easily get 10km+" from DJI O4 Pro, and reports that DJI caps
    O4 at about 26 km by design [S62]. FPV makers quote 15 km (FCC) and 8 km (CE) for O4 air units
    [S42][S43].
- **Battery range (how far one charge carries the aircraft).**
  - Neo 2: 7 km [S26]. Mini 5 Pro: 21 km, or 32 km with the Plus battery [S23]. Avata 360: 13.5 km
    [S29]. Mavic 4 Pro: 41 km [S31]. Matrice 400: 49 km [S33].
  - FlyCart 30: 28 km empty, 16 km with 30 kg [S34]. Skyfront Perimeter 8: 177 km [S48]. Zipline:
    about 250 km per round trip [S53]. MQ-9B: 6,000 nmi [S50].
  - A sub-250 g FPV long-range quad covers about 7 km in total on its legal-weight pack [S56].
  - Any out-and-back flight has only half of this as radius, and less against the wind [S62].
- **Legal range.**
  - India: green zones end at 400 ft (120 m), or 200 ft in the 8–12 km band around airports, and a
    recreational model RPAS must stay within visual line of sight [S1][S5].
  - EU: VLOS and below 120 m in the open category [S11]. US: recreational flyers keep VLOS and stay at
    or below 400 ft [S18].
  - EASA puts the gap bluntly: a 250 g drone probably cannot be seen beyond "a few tens of meters", and
    at 120 m "you are not able to see it" [S11].
  - So for small drones **the legal radius is tens to a few hundreds of metres, while the radio is
    rated for tens of kilometres.** Whether goggles are compatible with VLOS in India belongs to
    `india-fpv-goggles-vlos-legality`. Oscar's "maintain line of sight" in his long-range guide means
    *radio* line of sight, not the legal VLOS [S62].

### 3.6 Speed reference points

All speeds are maker maximums unless stated.

| Speed | Example |
|---|---|
| 28.8 km/h | Tello [S36] |
| 36 km/h | Black Hornet 4 [S37] |
| 43 km/h | Neo 2 [S26] |
| 65–68 km/h | Mini 5 Pro, Lito X1, Avata 360 [S23][S25][S29] |
| 68 km/h (19 m/s) | Design cap for EU class C0 and C1 [S12][S13] |
| 72 km/h | FlyCart 30 with cargo [S34]; Agras T100 maximum spraying speed (DJI figure as reported) [S69] |
| 76 km/h | Air 3S [S30] |
| 90 km/h | Mavic 4 Pro, Matrice 400 [S31][S33] |
| 94 km/h | Inspire 3 [S32] |
| 97 km/h | Avata 2 in Manual mode [S28] |
| 113 km/h | Zipline [S53] |
| 140 km/h | 7-inch Chimera7 [S42] |
| 160–170 km/h | Cinelifters [S44][S43] |
| 185–190 km/h | 5-inch O4 BNFs (maker claims) [S93][S41] |
| 389 km/h | MQ-9B [S50] |
| **657.59 km/h (408.60 mph)** | **Guinness record, Luke and Mike Bell, Cape Town, 11 December 2025** [S70] |

- **The record has been rising fast.** The Bells set 480 km/h in 2024 and 580 km/h in June 2025
  [S70]. Benjamin Biggs' Blackbird held the record at 626.42 km/h from 8 Dec 2025 until the Bells
  reclaimed it three days later [S72].
- **Unofficial claims run higher.** In May 2026 the Blackbird logged 730 km/h downwind and a self-
  computed 685 km/h two-way average. It had no accredited witnesses or certified timing, so it is not
  a record [S71]. Guinness notes that records change daily and are not immediately published [S70],
  so re-check before teaching.

### 3.7 Where the legal thresholds fall on the ladder, and why 250 g is not a permanent safe harbour

§4.2 overlays India, the EU, the UK and the US on the ladder. These are the lines a beginner's
drones cross:
- **100 g:** UK Flyer ID [S15][S16].
- **250 g:** India nano/micro; EU C0; UK UK0; FAA registration and Category 1 [S1][S10][S14][S17][S22].
- **900 g:** EU/UK C1 [S13][S14].
- **2 kg:** India micro/small [S1].
- **25 kg:** India small/medium and the model-RPAS cap; EU/UK open-category ceiling; US Part 107
  (55 lb) [S1][S10][S14][S19].
- **150 kg:** India medium/large [S1].
- **500 kg:** above this, India's Aircraft Rules 1937 also apply [S1][S4].

250 g is not a permanent safe harbour, for six reasons:

1. **The weight is the whole aircraft as flown.**
   - A Mini 5 Pro with the Plus battery is about 295.7 g (249.9 − 71.2 + 117, derived) [S23].
   - DJI says a Lito with the Plus battery "will weigh more than 249 g", and its maximum take-off weight
     is about 340 g [S24][S25].
   - The same Explorer LR4 weighs 239 g, 266 g or about 365 g depending on the pack [S56].
   - Under India's "maximum all-up weight including payload" [S1], that can move a drone from nano to
     micro.
2. **Manufacturing tolerance cuts both ways.** DJI's "249.9 g ± 4 g" means some Mini 5 Pro units
   weigh up to about 253.9 g as delivered [S23]. Weigh your own unit as you fly it.
3. **Thresholds move.** The UK began requiring a Flyer ID for drones of 100 g and above from
   1 January 2026 [S16][S15]. In the EU, C0 drones still need operator registration if they carry a
   camera and are not toys [S10]. In the UK, EU C-class marks count as the matching UK class only until
   31 Dec 2027; from 1 Jan 2028 such a drone is treated by weight alone [S14]. In the US, the sub-250 g exemption applies only to recreational
   flying; a sub-250 g drone flown under Part 107 must be registered [S17].
4. **Categories relax some Indian duties but not the airspace rules.** India exempts nano and
   non-commercial micro pilots from the pilot licence (now certificate), and lets nano drones fly
   without third-party insurance (Rules 36 and 44) [S1][S4]. Zones, the 400 ft ceiling and local orders
   still apply, and `india-legal-status-matrix` owns the full list.
5. **Physics does not stop at 250 g** (§3.9). A 249.9 g drone at 18 m/s carries about 40 J. The EU
   caps C0 at 19 m/s precisely because below that speed such drones "pose a limited risk to persons"
   [S11].
6. **Even registration-free drones carry duties.** India's accident definition includes a drone that
   "goes missing or is completely inaccessible" [S1]. `india-drone-law-in-force` owns what that means
   for a lost whoop.

### 3.8 How products are engineered around thresholds (249.9 g, 24.9 kg, 149.9 kg)

- **249.9 g and 249 g.** DJI builds the Mini 5 Pro to 249.9 g and the Lito to about 249 g, then sells
  heavier "Plus" batteries for markets where that is allowed. The Mini 5 Pro's Plus battery "is not
  sold in Europe", and the Lito 1 does not support it in the EU or the UK [S23][S24]. The Lito X1 Fly
  More Combo Plus is marked C1 (EU) and UK1, while the standard Lito is C0 and UK0
  [S24][S25][S74]. FPV makers chase the same line: the Explorer LR4 reaches 239 g only with a 4S
  720 mAh pack [S56].
- **19 m/s.** The Avata 2's Manual mode reaches 27 m/s, but "no faster than 19 m/s … in the EU",
  matching the C0/C1 speed cap [S28][S12][S13].
- **24.9 kg.** Doosan's DS30W hydrogen drone has an MTOW of exactly 24.9 kg [S47]. That is under India's
  25 kg small/medium line and model-RPAS cap, the EU/UK 25 kg open-category ceiling and the US Part 107
  limit of 55 lb (24.95 kg) [S1][S10][S19]. Skyfront offers a 23 kg Perimeter 8 alongside a 26 kg
  Perimeter 8+ whose MTOW "will exceed 25 kg" [S48].
- **149.9 kg.**
  - At the China launch in November 2024 the Agras T100 was described with a 149.9 kg MTOW and a 75 L
    tank [S68].
  - DJI's current global specification (accessed November 2026) lists 175 kg with two nozzles and
    177 kg with four, with a 100 kg payload. DJI's footnote tells users in Australia and Turkey to
    "keep the maximum takeoff weight at 149.9kg" [S35].
  - Canada's medium-RPA category, in force since November 2025, also stops at 150 kg, so a full T100
    there needs a special certificate [S69].
  - India's medium/large line is likewise 150 kg [S1].

### 3.9 Kinetic energy and injury potential on each rung

Kinetic energy is KE = ½·m·v². Doubling the speed multiplies it by four, and doubling the mass by two.
§4.3 tabulates the energy for each example. Three reference lines help:
- The FAA's Category 2 and 3 thresholds are the injury caused by a rigid object transferring
  11 ft-lb (14.9 J) and 25 ft-lb (33.9 J) [S20][S21].
- The EU/UK C1 design option requires that less than 80 J reach a human head at terminal velocity
  [S13].
- The FAA's Category 1 additionally requires "no exposed rotating parts that would cause lacerations"
  [S22]. That is why ducts and prop guards matter as much as joules.

Indicative values, all derived:

| Rung | Example | Energy |
|---|---|---|
| Whoops and toys | — | 2–4 J |
| Palm drones | Neo 2 at 12 m/s | ≈11 J |
| 249 g camera drones | at 18 m/s | ≈40 J |
| Goggle drones | Avata 360 at 18 m/s | ≈74 J |
| Goggle drones | Avata 2 in Manual at 27 m/s | ≈137 J |
| 5-inch FPV | at 100 km/h with a GoPro | ≈330 J |
| 5-inch FPV | at the maker's 190 km/h | ≈1 kJ |
| 7-inch | 140 km/h | ≈1.2 kJ |
| Matrice 400 | at MTOW and 25 m/s | ≈4.9 kJ |
| Cinelifter | at 170 km/h | ≈6.9 kJ |
| FlyCart 30 | full | ≈19 kJ |
| Agras T100 | full at 20 m/s | ≈35 kJ |
| MQ-9B | — | ≈33 MJ |

These are comparisons, not injury predictions. A drone is not a rigid object, and the FAA and EU tests
are certification methods, not formulas for flight energy. The orders of magnitude are still the
lesson. **5-inch and larger FPV quads carry hundreds to thousands of joules**, which is why
`flight-safety-checklists` and `flying-among-people-india` treat 5-inch quads with respect.

### 3.10 Conflicting figures, resolved

- **Avata 360: about 400 g or about 455 g?** DJI's spec page says "Approx. 455 g", including a 149 g
  battery [S29], and Tom's Guide's review says 455 g [S63]. DroneXL's launch-day report said
  "roughly 400 grams" [S66]. **Use 455 g.** The point is moot for India: both figures are micro.
- **Agras T100 MTOW: 149.9 kg or 175 kg?** Both are real figures, but they come from different
  contexts.
  - 149.9 kg is the China-launch figure with a 75 L tank (DroneDJ, November 2024) [S68]. DroneXL
    repeated it in its global-launch story of July 2025 [S67].
  - 175/177 kg is DJI's current global specification with a 100 L tank. Sprayers101's May 2026 field
    report confirms it, and DJI's footnote applies 149.9 kg only in Australia and Turkey [S35][S69].
  - DroneXL's "payloads of up to 75 kg" appears to confuse the 75 kg aircraft weight with the payload
    [S67][S35].
  - **Use 175 kg (2 nozzles) as the design MTOW.** That is large in India's terms, and medium only if
    the drone is loaded to 150 kg or less.
- **Record date.** Guinness gives 11 December 2025 [S70]. A DroneXL article says "January 2026" [S73],
  while another DroneXL article agrees with Guinness [S72]. **Use the Guinness date.**
- **FAA 0.55 lb versus 250 g.** 0.55 lb is 249.5 g (derived), and FAA pages use "0.55 pounds or less
  (less than 250 grams)" and "250 grams (0.55 lbs) or more" interchangeably [S17][S18]. For teaching,
  say "about 250 g". `flying-abroad-rules` owns the US detail.

## 4. Data tables

### 4.1 The ladder (as of November 2026)

Weights are maximum all-up weights in the sense of India's Rule 5. Prices come from Indian retailer
listings on 15 Nov 2026 unless they are marked as a conversion. Conversions use ₹94.24 per US$, the
cross rate from ECB reference rates of 13 Nov 2026 [S78], and exclude shipping, duty and GST.

| # | Rung | Max AUW band | Examples | Power | Rated → real flight time | Radio link (spec) | Battery range (maker) | Top speed | ₹ band | India category (Rule 5) | Obtainable in India (observed) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Toys and nano-reconnaissance | 70–80 g | Tello; Black Hornet 4 | Battery | 13 min; >30 min (military) | 0.1 km; >3 km | Not published | 29–36 km/h | Toys from about US$20 (≈₹1,900, conversion) [S54]; the Black Hornet is a military product with no public price | Nano (military UAS outside the Rules) | Toys: not checked. Black Hornet: military only [S37] |
| 2 | FPV I: tiny whoops | 35–60 g | Meteor65 Pro II; Meteor75 Pro II O4 | 1S LiHV | 5:50–6:00 → ≈3.5–5 min | Not published (indoor use) | Not published | Not published | US$100–239 (≈₹9,400–22,500, conversion) | Nano | Import of complete drones banned since Feb 2022 [S5]; retail not verified |
| 3 | Palm and selfie | 135–160 g | Neo; Neo 2 | Li-ion | 18–19 → ≈20 min hover | 10 km FCC / 6 km CE | 7 km [S26][S27] | 29–43 km/h | ₹27,999–50,238 (drone only) [S79][S85] | Nano | Listed by Indian retailers |
| 4 | Sub-250 g camera drones | 249 g (≈296–340 g with Plus/accessories) | Mini 5 Pro; Lito X1 | Li-ion | 36 (52) → 21–23 typical; ≈35 measured | 20 km FCC / 10 km CE; 15 km IC (Lito) | 21–32 km [S23][S25] | 65–68 km/h | ₹93,499–1,51,999 [S81][S82][S84][S94] | Nano as standard; micro with Plus battery (interpretation) | Listed by Indian retailers |
| 5 | Goggle drones | 377–455 g | Avata 2; Avata 360 | Li-ion | 23 → ≈22 min | 13–20 km FCC | 13–13.5 km [S28][S29] | 65–97 km/h | ₹95,238–1,55,000 [S80][S83] | Micro | Listed by Indian retailers |
| 6 | FPV II: micro LR, cinewhoops, 5-inch | 0.15–0.9 kg | Explorer LR4 O4 Pro; Vapor D5 | 4S–6S LiPo; Li-ion for LR | 14–19 claimed → ≈3 min freestyle; ≈10–30 min LR cruising | 10 km+ practical (O4 Pro) | ≈7 km (sub-250 g LR pack) [S56]; 5 km (CineFlow 5) [S41] | 185–190 km/h (5-inch maker claims) | ₹41,276–58,615 (Indian listings, sold out) [S91][S92]; US$610–680 (≈₹57,500–64,100, conversion) | Nano (≤250 g builds) to micro | Listings exist but were sold out |
| 7 | Prosumer and professional camera drones | 0.7–4.3 kg | Mavic 4 Pro; Inspire 3 (Air 3S also) | Li-ion | 45–51 (prosumer); 26–28 (Inspire 3) | 15–30 km FCC | 32–41 km (Air 3S, Mavic 4 Pro) [S30][S31] | 76–94 km/h | ₹1,78,999 (Air 3S) to ₹15,30,000 (Inspire 3) [S86][S87][S88] | Micro (Inspire 3: small) | Listed by Indian retailers |
| 8 | FPV III: 7-inch LR and cinelifters | 1.6–10.7 kg | Chimera7 Pro V2; Taurus X8 Pro Max V2 | 6S Li-ion; 2×8S LiPo | 25 hover; 13 min cruising loaded; Centurion 6 min hover | 15 km FCC / 8 km CE | Not published | 140–170 km/h | US$710–3,400 (≈₹66,900–3,20,400, conversion) | Micro (7-inch) to small (cinelifters) | Not verified |
| 9 | Fixed-wing VTOL mapping | ≈4.8 kg | WingtraOne GEN II | Battery | Up to 59 min | Not captured | Not published | 58 km/h cruise | Not captured | Small | Not verified |
| 10 | Heavy enterprise multirotors | 10–16 kg | Matrice 400 | Li-ion (977 Wh); tethered option | 59 min max; 53 min hover | 40 km FCC / 20 km CE | 49 km [S33] | 90 km/h | ₹12,94,999 [S89] | Small | Listed by an Indian retailer |
| 11 | Long-endurance multirotors | 20–26 kg | Perimeter 8 (hybrid); DS30W (hydrogen); Khronos (tether) | Petrol-electric; H₂ fuel cell; tether | 5 h; 2 h; 24 h | 10–100 km telemetry (Skyfront) | 177 km (Perimeter 8) [S48] | 57–70 km/h (Skyfront) | Not verified | Small (P8 23 kg, DS30W 24.9 kg); medium (P8+ 26 kg) | Not verified |
| 12 | Cargo and delivery | 65–95 kg | FlyCart 30 (Zipline as a second, weight-unpublished case) | Battery | 29 min empty → 18 min with 30 kg | 20 km FCC / 8 km CE | 28 km empty, 16 km with 30 kg [S34]; Zipline ≈250 km round trip [S53] | 72 km/h (113 km/h Zipline) | Not verified | Medium | Not verified |
| 13 | Agricultural sprayers | 25–177 kg | Agras T100; Marut AG 365 (India) | Battery (petrol generator for charging) | T100 not published; AG 365 22 min | 2 km flight radius (T100); 2 km operating range (AG 365) | Not published (T100 flight radius configurable to 2 km) [S35] | 72 km/h spraying (T100); 22 km/h working (AG 365) | ≈₹10 lakh class for Indian Kisan drones (implied by subsidy caps) [S6][S7]; refurbished Agras ₹10.62–13.35 lakh [S90] | Small/medium (Indian 10–11 L class, MTOW unpublished); large (T100 at 175 kg) | Indian-made and subsidised; T100 not observed |
| 14 | MALE military | ≈5,670 kg | MQ-9B SkyGuardian | Turboprop | 40 h | Satellite | 11,112 km (6,000 nmi) [S50] | 389 km/h | Not applicable | Large by weight, but armed-forces UAS are outside the Drone Rules | Government only |

Legal range for every civil rung in India: within visual line of sight for a recreational model
RPAS, and no higher than 400 ft (120 m) in green zones [S1][S5]. Row sources: specifications as cited
in §3.1. FPV real flight times come from [S55][S56][S57], and camera-drone real flight times from
[S63][S64][S65].

### 4.2 Legal thresholds overlaid on the ladder

| Weight line | India | EU (EASA) | UK (CAA, from 1 Jan 2026) | US (FAA) | Ladder examples on either side |
|---|---|---|---|---|---|
| 100 g | — | — | Flyer ID required at 100 g and above; Operator ID if 100–250 g with a camera [S15] | — | Tello 80 g below; Neo 135 g above |
| 250 g | Nano ≤250 g / micro above [S1] | C0 <250 g including payload, 19 m/s, 120 m; registration only if it has a camera and is not a toy [S10][S12] | UK0 <250 g including payload [S14] | Registration exemption ≤0.55 lb for recreational flying only; Category 1 over people ≤0.55 lb with everything attached [S17][S22] | Mini 5 Pro 249.9 ± 4 g; Lito 249 g / 340 g; Explorer LR4 239 / 266 g |
| 900 g | — | C1 <900 g, or <80 J head-impact energy [S13] | UK1 <900 g [S14] | — | Air 3S 724 g (C1) [S30]; Avata 360 455 g (C1) [S29] |
| 2 kg | Micro ≤2 kg / small above [S1] | — | Unmarked "legacy" drones <2 kg may fly near people with an A2 certificate [S14] | — | 7-inch 1.6 kg below; cinelifters above |
| 4 kg | — | C2 <4 kg [S10] | UK2 <4 kg [S14] | — | Mavic 4 Pro (C2) [S31]; Inspire 3 4.31 kg (C3) [S32] |
| 25 kg | Small ≤25 kg / medium above; model RPAS capped at 25 kg [S1] | C3/C4 <25 kg, the open-category ceiling [S10] | UK3–UK6 <25 kg [S14] | Part 107 covers drones under 55 lb (24.95 kg) [S19] | DS30W 24.9 kg; Perimeter 8 23 kg / 8+ 26 kg |
| 150 kg | Medium ≤150 kg / large above [S1] | — | — | — | Agras T100 175 kg (149.9 kg cap in Australia and Turkey) [S35]; Canada's medium RPA also ends at 150 kg [S69] |
| 500 kg | The Aircraft Rules 1937 also apply above 500 kg; the Drone Rules' coverage was raised from 300 kg to 500 kg in 2021 [S1][S4] | — | — | — | MALE aircraft (military ones are outside the Drone Rules) |

### 4.3 Kinetic energy (KE = ½·m·v², derived from the cited mass and speed)

| Example | Mass used | Speed | KE | Compared with the reference lines (14.9 J / 33.9 J / 80 J) |
|---|---|---|---|---|
| Meteor65 Pro II (speed assumed for illustration) | 35 g [S38][S40] | 36 km/h (assumed) | 1.8 J | Below all three |
| Tello | 80 g [S36] | 28.8 km/h | 2.6 J | Below all three |
| Black Hornet 4 | 70 g [S37] | 36 km/h | 3.5 J | Below all three |
| Neo 2 | 151 g [S26] | 43.2 km/h | 10.9 J | Below 14.9 J |
| Mini 5 Pro | 249.9 g [S23] | 64.8 km/h | 40.5 J | Above 33.9 J, below 80 J |
| Lito X1 at maximum take-off weight | 340 g [S25] | 64.8 km/h | 55.1 J | Above 33.9 J |
| Avata 360 | 455 g [S29] | 64.8 km/h | 73.7 J | Near 80 J |
| Avata 2 (Manual mode) | 377 g [S28] | 97.2 km/h | 137 J | Above 80 J |
| Mavic 4 Pro | 1,063 g [S31] | 90 km/h | 332 J | Far above |
| 5-inch with GoPro (Vapor D5) | 865 g [S57] | 100 km/h (illustrative) | 334 J | Far above |
| 5-inch at the maker's top speed (CineFlow 5) | 741 g [S41] | 190 km/h | 1,032 J | Far above |
| 7-inch (Chimera7) | 1,621 g [S42] | 140 km/h | 1,226 J | Far above |
| Inspire 3 at MTOW | 4.31 kg [S32] | 94 km/h | 1,469 J | Far above |
| Matrice 400 at MTOW | 15.8 kg [S33] | 90 km/h | 4,938 J | Far above |
| Cinelifter, unloaded (Taurus X8) | 6.2 kg [S43] | 170 km/h | 6,913 J | Far above |
| FlyCart 30 at MTOW | 95 kg [S34] | 72 km/h | 19,000 J | Far above |
| Agras T100 at MTOW | 175 kg [S35] | 72 km/h [S69] | 35,000 J | Far above |
| MQ-9B | 5,670 kg [S50] | 389 km/h | ≈33 MJ | Far above |

Reference lines: 14.9 J and 33.9 J are the FAA's Category 2 and 3 thresholds [S20][S21]; 80 J is the
EU/UK C1 head-impact criterion [S13]. These are certification yardsticks, not injury predictions.

### 4.4 Energy stored per kilogram (derived from maker figures)

| Energy store | Energy | Mass | Wh/kg |
|---|---|---|---|
| BetaFPV LAVA II 1S 480 mAh LiHV [S40] | 1.82 Wh | 12.6 g | 144 |
| BetaFPV LAVA II 1S 680 mAh LiHV [S40] | 2.58 Wh | 16.2 g | 159 |
| DJI Agras T100 DB2160 (41,000 mAh × 52 V) [S35] | 2,132 Wh | 14.7 kg | 145 |
| iFlight Fullsend 6S 4000 mAh Li-ion (21700) [S45] | 88.8 Wh | 430 g | 207 |
| DJI Matrice 400 TB100 [S33] | 977 Wh | 4.72 kg | 207 |
| DJI Avata 2 [S28] | 31.7 Wh | 145 g | 219 |
| DJI Neo 2 [S26] | 11.5 Wh | 46 g | 250 |
| DJI Air 3S [S30] | 62.5 Wh | 247 g | 253 |
| DJI Avata 360 [S29] | 38.67 Wh | 149 g | 260 |
| DJI Mini 5 Pro [S23] | 19.52 Wh | 71.2 g | 274 |
| DJI Mavic 4 Pro [S31] | 95.3 Wh | 332 g | 287 |
| Semi-solid-state NMC pack, 2026 endurance record [S73] | ≈1.9 kWh (derived: ≈5 kg × ≈380 Wh/kg; ≈87 Ah) | ≈5 kg | ≈380 (rated) |
| Hydrogen, fuel only, lower heating value [S77] | 33.3 kWh per kg | — | 33,300 |
| Petrol, lower heating value [S77] | ≈9.0 kWh per litre (derived from 116,090 Btu/US gal) | — | — |

High-power packs, such as a sprayer's or a whoop's, store less energy per kilogram than cruise packs.
`batteries-energy-flight-time` owns why.

### 4.5 Weight terms used in this dossier

| Term | Meaning | Who uses it |
|---|---|---|
| Dry weight / "weight" (FPV) | The quad without its battery | BetaFPV, iFlight, reviewers [S38][S42][S57] |
| AUW (all-up weight) | Everything that flies: battery, camera, mounts, filters | FPV reviewers [S56][S57] |
| Take-off weight | Aircraft with its standard battery | DJI consumer spec pages [S23][S29] |
| Max take-off weight (MTOW) | The heaviest permitted configuration, including payload | DJI Lito, enterprise, agriculture, cargo [S25][S33][S34][S35] |
| Maximum all-up weight including payload | India's legal basis for nano to large (Rule 5) | Drone Rules 2021 [S1] |
| MTOM including payload | EU/UK legal basis for class marks | EASA, UK CAA [S10][S14] |

### 4.6 Dataset specification (for the landscape-explorer interactive)

**Format.** CSV, UTF-8, comma-separated, with a header row. Fields that contain commas are
double-quoted. One row per ladder example: 24 rows. A JSON version should be the same records as an
array of objects with the same keys. Numbers stay numbers, and "n/v" becomes `null`.

| Field | Type | Unit or values | Rule |
|---|---|---|---|
| id | string | snake_case | Unique key |
| rung, rung_name | integer, string | 1–14 | As in §4.1 |
| fpv_rung | enum | yes / no | Only rungs 2, 6 and 8 are yes |
| example, maker, airframe | string | — | — |
| weight_g | number or n/v | grams | The as-listed or as-flown weight; definition in weight_definition |
| max_auw_g | number or n/v | grams | The heaviest configuration; used for india_category. Derived values are marked in max_auw_basis |
| india_category | string | nano / micro / small / medium / large plus a qualifier | Rule 5 applied to max_auw_g; interpretations flagged |
| size, power_source | string | mm, inches, Wh | — |
| rated_flight_min, rated_basis | string | minutes | The maker's number and test basis |
| real_flight_min, real_basis | string | minutes | Independent or maker-"typical" figure; n/v if none |
| link_range_km | string | km | The maker's one-way, unobstructed figure (FCC/CE) |
| battery_range_km | string | km | The maker's maximum flight distance |
| legal_range_india | string | — | Same for all civil rows (Rule 2 zones plus VLOS for model RPAS) |
| speed_kmh, speed_basis | number, string | km/h | speed_basis says what kind of speed it is (maximum, cruise or working) |
| ke_j | number or n/v | joules | Derived: 0.5 × (weight_g/1000) × (speed_kmh/3.6)² |
| price_inr | string | ₹, dated | Indian retail listing, or a conversion at ₹94.24/US$ (ECB cross rate, 13 Nov 2026) |
| india_availability | string | — | An observation on 15 Nov 2026, not a legal finding |
| sources | string | field=S#; … | A source for every non-empty cell; "derived" names its inputs |
| as_of | date | 2026-11-15 | — |

**Every-cell-cited rule.** The `sources` column maps each field to the source IDs in §11. Cells with
the value "n/v" (not verified) need no source. Teachers and engineers must not fill an "n/v" cell
without adding a source.

### 4.7 The dataset (CSV)

```csv
id,rung,rung_name,fpv_rung,example,maker,airframe,weight_g,weight_definition,max_auw_g,max_auw_basis,india_category,size,power_source,rated_flight_min,rated_basis,real_flight_min,real_basis,link_range_km,battery_range_km,legal_range_india,speed_kmh,speed_basis,ke_j,price_inr,india_availability,sources,as_of
tello,1,Toy and nano-reconnaissance drones,no,Ryze Tello,Ryze Tech,quadcopter,80,takeoff weight incl. propellers and battery,80,as listed,nano,98 x 92.5 x 41 mm; 3-inch props,"battery 1.1 Ah, 3.8 V",13,max flight time (maker),n/v,no independent test found,0.1,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS; maker height limit 30 m",28.8,max speed (maker),2.6,"n/v (toy drones start near US$20, about Rs 1,900)",not checked,"weight=S36; max_auw=S36; category=S1; size=S36; power=S36; rated=S36; link=S36 (max flight distance 100 m); legal=S1,S5,S36; speed=S36; ke=derived; price=S54,S78",2026-11-15
black_hornet_4,1,Toy and nano-reconnaissance drones,no,Black Hornet 4,Teledyne FLIR,nano UAV (military),70,aircraft weight as stated by maker (system 1.3 kg),70,as listed,nano by weight; armed-forces UAS are outside the Drone Rules,palm-sized (dimensions not published on page),battery,>30,maker,n/v,military; no independent data,>3,n/v,Drone Rules do not apply to armed-forces UAS (Rule 2(3)),36,ground speed up to (maker),3.5,military product; maker notes ITAR/EAR export controls may apply,military/government only,weight=S37; category=S1; power=S37; rated=S37; link=S37; legal=S1; speed=S37 (ground speed up to 10 m/s); ke=derived; price=S37,2026-11-15
meteor65_pro_ii,2,FPV I: tiny whoops,yes,Meteor65 Pro II (analog),BetaFPV,ducted quadcopter (whoop),35.2,AUW with LAVA II 1S 480 mAh pack (derived: 22.6 g listed + 12.6 g pack),35.2,derived,nano,"70 mm wheelbase (65 mm class), 1S",1S LiHV 480 mAh (1.82 Wh),5.8,"maker, 4.35-3.3 V",3.5-5,class reference: Meteor75 Pro O4 measured indoors (S55),n/v,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",n/v,not published,n/v,"US$99.99 (about Rs 9,400 before shipping, duty and GST)",retail not verified; complete-drone imports prohibited since Feb 2022,"weight=S38,S40; max_auw=S38,S40; category=S1; size=S38; power=S40; rated=S38; real=S55; legal=S1,S5; price=S38,S78; availability=S5",2026-11-15
meteor75_pro_ii_o4,2,FPV I: tiny whoops,yes,Meteor75 Pro II O4 (DJI O4 Wide),BetaFPV,ducted quadcopter (whoop),57.7,AUW with LAVA II 1S 680 mAh pack (derived: 41.5 g listed + 16.2 g pack),57.7,derived,nano,"80 mm wheelbase (sold as 75 mm class), 1S",1S LiHV 680 mAh (2.58 Wh),6.0,"maker, 680 mAh pack",about 5,"Oscar Liang, previous Meteor75 Pro O4 with 550 mAh, indoors",n/v,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",n/v,not published,n/v,"US$238.99 (about Rs 22,500 before shipping, duty and GST)",retail not verified; complete-drone imports prohibited since Feb 2022,"weight=S39,S40; max_auw=S39,S40; category=S1; size=S39,S55; power=S40; rated=S39; real=S55; legal=S1,S5; price=S39,S78; availability=S5",2026-11-15
dji_neo,3,Palm and selfie drones,no,DJI Neo,DJI,ducted quadcopter,135,takeoff weight,135,as listed,nano,130 x 157 x 48.5 mm,Li-ion battery,18,max flight time (maker),n/v,no independent test opened,10 (FCC) / 6 (CE),7,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",28.8,"max horizontal speed, Sport (maker)",4.3,"Rs 27,999-30,499 (drone only)",listed by Indian retailers (Nov 2026),"weight=S27; max_auw=S27; category=S1; size=S27; power=S27; rated=S27; link=S27; range=S27; legal=S1,S5; speed=S27 (8 m/s Sport); ke=derived; price=S79,S85; availability=S79,S85",2026-11-15
dji_neo_2,3,Palm and selfie drones,no,DJI Neo 2,DJI,ducted quadcopter,151,takeoff weight without Digital Transceiver,160,with Digital Transceiver,nano,147 x 171 x 41 mm with guards,"Li-ion 1,606 mAh, 11.5 Wh (46 g)",19 (17 with guards),"maker, constant 4 m/s, windless",about 20 (indoor hover),Tom's Guide review,10 (FCC) / 6 (CE); 1.5-3 urban,7,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",43.2,"max horizontal speed, Sport (maker)",10.9,"Rs 42,499-50,238 (drone only); Rs 84,999-85,999 (Motion Fly More Combo)",listed by Indian retailers (Nov 2026),"weight=S26; max_auw=S26; category=S1; size=S26; power=S26; rated=S26; real=S65; link=S26; range=S26; legal=S1,S5; speed=S26 (12 m/s Sport); ke=derived; price=S79,S85; availability=S79,S85",2026-11-15
dji_mini_5_pro,4,Sub-250 g folding camera drones,no,DJI Mini 5 Pro,DJI,folding quadcopter,249.9,"takeoff weight, standard battery; maker states 249.9 g +/- 4 g",295.7,derived with Plus battery (249.9 - 71.2 + 117 g),nano only if the unit as flown is <=250 g; micro with Plus battery (interpretation),157 x 95 x 68 mm folded; 304 x 380 x 91 mm unfolded,Li-ion 19.52 Wh (71.2 g); Plus 33.51 Wh (117 g),36 (52 with Plus),"maker, constant 21.6 km/h, windless, to forced landing","21 typical (maker); about 35 (Tom's Guide, windless)",DJI 'typical flight time' and review,20 (FCC) / 10 (CE); 1.5-4 urban,21 (32 with Plus),"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",64.8,"max horizontal speed, Sport, standard battery (maker)",40.5,"Rs 1,09,524 (aircraft only) to Rs 1,51,999 (Fly More Combo Plus)",listed by Indian retailers (Nov 2026),"weight=S23; max_auw=S23 (derived); category=S1; size=S23; power=S23; rated=S23; real=S23,S64; link=S23; range=S23; legal=S1,S5; speed=S23 (18 m/s, standard battery); ke=derived; price=S81,S84; availability=S81,S84",2026-11-15
dji_lito_x1,4,Sub-250 g folding camera drones,no,DJI Lito X1,DJI,folding quadcopter,249,standard takeoff weight incl. battery,340,"maker 'max takeoff weight' (DJI: includes propeller guards, battery, ND filter, microSD); the Plus battery alone takes it above 249 g",nano as standard; micro at maximum configuration (interpretation),144 x 94 x 62 mm folded; 183 x 251 x 79 mm unfolded,Li-ion 19.52 Wh; Plus 33.51 Wh,36 (52 with Plus),"maker, constant 21.6 km/h",23 typical (37 with Plus),DJI 'typical flight time',15 (IC) / 8 (CE),21 (32 with Plus),"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",64.8,"max horizontal speed, Sport (maker)",40.3,"Rs 1,12,999 (Fly More Combo, RC 2); Lito 1 Fly More Combo Rs 93,499",listed by Indian retailers (Nov 2026),"weight=S25; max_auw=S25; category=S1; size=S25; power=S25; rated=S25; real=S25; link=S25; range=S25; legal=S1,S5; speed=S25 (18 m/s); ke=derived at 340 g gives 55.1 J; price=S82,S84; availability=S82",2026-11-15
dji_avata_2,5,Goggle (immersive) camera drones,no,DJI Avata 2,DJI,ducted quadcopter (goggle drone),377,takeoff weight,377,as listed,micro,185 x 212 x 64 mm,"Li-ion 2,150 mAh, 31.7 Wh (145 g)",23,"maker, constant 21.6 km/h",n/v,no independent test opened,13 (FCC) / 10 (CE),13,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",97.2,"max horizontal speed, Manual (maker; 19 m/s cap in EU)",137,"Rs 95,238 (aircraft only) to Rs 1,35,999 (Fly More Combo)",listed by Indian retailers (Nov 2026),"weight=S28; max_auw=S28; category=S1; size=S28; power=S28; rated=S28; link=S28; range=S28; legal=S1,S5; speed=S28 (27 m/s Manual; 19 m/s in EU); ke=derived; price=S80; availability=S80,S83",2026-11-15
dji_avata_360,5,Goggle (immersive) camera drones,no,DJI Avata 360,DJI,ducted quadcopter (360 goggle drone),455,takeoff weight (maker); ~400 g launch reports superseded,455,as listed,micro,246 x 199 x 55.5 mm,"Li-ion 2,700 mAh, 38.67 Wh (149 g)",23,"maker, constant 21.6 km/h","about 22 (8K/60 recording, to auto-RTH)",Tom's Guide review,20 (FCC) / 10 (CE); 1.5-4 urban,13.5,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",64.8,"max horizontal speed, Sport (maker)",73.7,"Rs 1,08,499 (with RC 2) to Rs 1,55,000 (Motion combo)",listed by Indian retailers (Nov 2026),"weight=S29,S63 (conflict S66); max_auw=S29; category=S1; size=S29; power=S29; rated=S29; real=S63; link=S29; range=S29; legal=S1,S5; speed=S29 (18 m/s Sport); ke=derived; price=S80,S83; availability=S80,S83",2026-11-15
flywoo_explorer_lr4_o4pro,6,"FPV II: micro long-range, cinewhoops and 5-inch",yes,Flywoo Explorer LR4 (DJI O4 Pro),Flywoo,4-inch deadcat quadcopter,239,AUW with 4S 720 mAh LiHV (171 g without battery),365,AUW with 4S 18650 Li-ion pack (266 g with 4S 850 mAh LiPo),nano with the 720 mAh pack; micro with larger packs,4-inch props,4S LiHV/LiPo; or 4S 18650 Li-ion,n/v,maker page not opened,"about 10 cruising (sub-250 pack); about 30 (Li-ion, previous version)",Oscar Liang review,10+ practical with O4 Pro (reviewer),about 7 (sub-250 pack),"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",n/v,top speed not published; efficient cruise 50-60 km/h,n/v,"Rs 58,615 (O3 HD PNP version, sold out)","Indian FPV retailer listing, sold out (Nov 2026)","weight=S56; max_auw=S56; category=S1; size=S56; power=S56; real=S56; link=S62; range=S56; legal=S1,S5; speed=S56 (efficient cruise 50-60 km/h; top speed not published); price=S91; availability=S91",2026-11-15
geprc_vapor_d5,6,"FPV II: micro long-range, cinewhoops and 5-inch",yes,"GEPRC Vapor D5 (DJI O4 Pro), 5-inch",GEPRC,5-inch deadcat quadcopter,698,"AUW with 6S 1,100 mAh LiPo (488.4 g without battery)",865,"AUW with GoPro Hero 13 and 6S 1,100 mAh",micro,5-inch props,"6S LiPo 1,100-1,800 mAh",14-19,maker claim (reported by reviewer),"about 3 (freestyle, 6S 1,100 mAh)",Oscar Liang review,10+ practical with O4 Pro (reviewer),n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",n/v,not published,n/v,"n/v; comparable iFlight 5-inch O4 BNF US$609.99 (about Rs 57,500)",not verified,"weight=S57; max_auw=S57; category=S1; size=S57; power=S57; rated=S57; real=S57; link=S62; legal=S1,S5; speed=n/v (class reference 185-190 km/h claimed for iFlight 5-inch O4 BNFs, S41); ke=derived at 100 km/h gives 334 J; price=S41,S78",2026-11-15
dji_mavic_4_pro,7,Prosumer and professional camera drones,no,DJI Mavic 4 Pro,DJI,folding quadcopter,1063,takeoff weight,1063,as listed,micro,257.6 x 124.8 x 106.6 mm folded,Li-ion 4S 95.3 Wh (332 g),51,"maker, constant 32.4 km/h",n/v,no independent test opened,30 (FCC) / 15 (CE),41,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",90,"max horizontal speed, Sport (maker)",332,"Rs 2,43,999 (Standard)",listed by Indian retailers (Nov 2026),"weight=S31; max_auw=S31; category=S1; size=S31; power=S31; rated=S31; link=S31; range=S31; legal=S1,S5; speed=S31 (25 m/s Sport); ke=derived; price=S87; availability=S87",2026-11-15
dji_inspire_3,7,Prosumer and professional camera drones,no,DJI Inspire 3,DJI,"quadcopter, two batteries, cinema gimbal camera",3995,"aircraft weight incl. gimbal camera, two batteries, lens, SSD, props",4310,maker max takeoff weight,small,695 mm diagonal,2 x Li-ion 98.8 Wh (470 g each),28 (gear down) / 26 (gear up),maker,n/v,no independent test opened,"15 (FCC, FPV camera) / 8 (CE)",n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",94,max horizontal speed (maker),1362,"Rs 15,30,000",listed by Indian retailer (Nov 2026),"weight=S32; max_auw=S32; category=S1; size=S32; power=S32; rated=S32; link=S32; legal=S1,S5; speed=S32; ke=derived; price=S88; availability=S88",2026-11-15
iflight_chimera7_pro_v2_o4,8,FPV III: 7-inch long-range and cinelifters,yes,iFlight Chimera7 Pro V2 (DJI O4 Pro),iFlight,7.5-inch deadcat quadcopter,1621,takeoff weight with battery (725 g without),1621,as listed,micro,327 mm wheelbase; 7.5-inch props,6S Li-ion packs (maker options),"25 (hover, no load)",maker,n/v,no independent test opened,15 (FCC) / 8 (CE) video,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",140,max speed (maker),1226,"US$709.99 (about Rs 66,900 before shipping, duty and GST)",not verified,"weight=S42; max_auw=S42; category=S1; size=S42; power=S42,S45; rated=S42; link=S42; legal=S1,S5; speed=S42; ke=derived; price=S42,S78",2026-11-15
iflight_taurus_x8_pro_max_v2,8,FPV III: 7-inch long-range and cinelifters,yes,iFlight Taurus X8 Pro Max V2 (cinelifter),iFlight,X8 coaxial octocopter,6200,"takeoff weight with 2 batteries, no cinema camera (3,800 g without)",10700,"derived: 6,200 g + 4.5 kg max payload",small,610 mm wheelbase; 11-inch props,2 x 8S batteries,25 hover unloaded; 13 cruising with 2.5 kg,maker,n/v,no independent test opened,15 (FCC) / 8 (CE) video,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",170,max speed (maker),6913,"US$3,399.99 (about Rs 3,20,400 before shipping, duty and GST)",not verified,"weight=S43; max_auw=S43 (derived); category=S1; size=S43; power=S43; rated=S43; link=S43; legal=S1,S5; speed=S43; ke=derived at 6.2 kg gives 6,913 J; price=S43,S78",2026-11-15
wingtraone_gen2,9,Fixed-wing VTOL mapping drones,no,WingtraOne GEN II,Wingtra,tailsitter VTOL fixed-wing,4800,maximum take-off weight,4800,as listed,small,n/v,battery,59,maker 'up to',n/v,maker knowledge base not opened,n/v,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",57.6,flight (cruise) speed (maker),614,n/v,not verified; superseded by WingtraRAY (2025),"weight=S46; max_auw=S46; category=S1; power=S46; rated=S46; legal=S1,S5; speed=S46 (flight speed 16 m/s); ke=derived; availability=S46",2026-11-15
dji_matrice_400,10,Heavy enterprise multirotors,no,DJI Matrice 400,DJI,quadcopter,9740,takeoff weight with batteries,15800,maker max takeoff weight (6 kg payload),small,"1,070 mm diagonal wheelbase; 25-inch props",TB100 battery 977 Wh (4.72 kg); tethered battery option,59,"maker, 10 m/s with H30T payload (10.67 kg total)",n/v,no independent test opened,40 (FCC) / 20 (CE); 1.5-6 urban,49,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",90,max horizontal speed (maker),3044,"Rs 12,94,999",listed by Indian retailer (Nov 2026),"weight=S33; max_auw=S33; category=S1; size=S33; power=S33; rated=S33; link=S33; range=S33; legal=S1,S5; speed=S33 (25 m/s); ke=derived; price=S89; availability=S89",2026-11-15
skyfront_perimeter_8,11,"Long-endurance multirotors (hybrid, hydrogen, tethered)",no,Skyfront Perimeter 8,Skyfront,"octocopter, hybrid",23000,maximum takeoff weight (Perimeter 8+ is 26 kg),23000,as listed,small (Perimeter 8+ at 26 kg would be medium),2 m x 1.9 m ready to fly,gasoline-electric hybrid (petrol engine plus LiPo buffer),300 (no payload); 60 with 7.5 kg,"maker, sea level, 10-24 C",n/v,no independent test opened,10-100 (telemetry),177,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",57,absolute max speed (maker); cruise 35 km/h,2883,n/v,not verified,"weight=S48; max_auw=S48; category=S1; size=S48; power=S48; rated=S48; link=S48; range=S48; legal=S1,S5; speed=S48; ke=derived",2026-11-15
doosan_ds30w,11,"Long-endurance multirotors (hybrid, hydrogen, tethered)",no,Doosan Mobility DS30W,Doosan Mobility Innovation,"multicopter, hydrogen fuel cell",21900,system weight with 10.8 L tank,24900,maker max takeoff weight,"small (24.9 kg, just under the 25 kg line)",n/v,hydrogen fuel cell (10.8 L or 7 L tank),120 (no payload),maker,n/v,no independent test opened,n/v,n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",n/v,not published,n/v,n/v,not verified,"weight=S47; max_auw=S47; category=S1; power=S47; rated=S47; legal=S1,S5",2026-11-15
dji_flycart_30,12,Cargo and delivery drones,no,DJI FlyCart 30,DJI,coaxial octocopter (4 arms),65000,weight with two DB2000 batteries (42.5 kg without),95000,"maker max takeoff weight with cargo, sea level",medium,"2,200 mm diagonal wheelbase",2 x DB2000 batteries,18 with 30 kg (29 hovering empty),"maker, 15 m/s, windless",n/v,no independent test opened,20 (FCC) / 8 (CE),16 with 30 kg (28 empty),"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",72,max horizontal speed with 30 kg payload (maker),13000,n/v,not verified,"weight=S34; max_auw=S34; category=S1; size=S34; power=S34; rated=S34; link=S34; range=S34; legal=S1,S5; speed=S34 (20 m/s); ke=derived",2026-11-15
dji_agras_t100,13,Agricultural spraying drones,no,DJI Agras T100,DJI,coaxial octocopter,75000,weight for spraying incl. battery (2 nozzles),175000,"maker max takeoff weight, spraying, 2 nozzles (177 kg with 4); capped at 149.9 kg in Australia and Turkey",large at 175 kg; medium if loaded to <=150 kg,"2,330 mm diagonal wheelbase; 62-inch props; 3.22 x 3.22 m unfolded","DB2160 battery 41,000 mAh, 52 V (14.7 kg); optional petrol generator for charging",n/v,not published by maker,n/v,not found,2 (max configurable flight radius),n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",72,max spraying speed per DJI as reported by Sprayers101,15000,"not listed in India; refurbished Agras T50 from Rs 13,35,000",T100 not observed in India; older Agras models listed refurbished,"weight=S35,S69; max_auw=S35,S69 (149.9 kg at China launch: S68); category=S1; size=S35; power=S35; link=S35; legal=S1,S5; speed=S69 (20 m/s max spraying speed per DJI as reported; reviewers flew 15-18.5 m/s; obstacle avoidance effective to 13.8 m/s per S35); ke=derived; price=S90; availability=S90",2026-11-15
marut_ag365,13,Agricultural spraying drones,no,Marut AG 365 (Indian Kisan drone),Marut Drones,multicopter sprayer,n/v,not published (11 L max payload),n/v,not published,small or medium; check the DGCA type certificate,n/v,battery,22,maker,23 'real-world' (maker claim for AG 365H),"maker claim, not independent",2 (operational range),n/v,"Green zone ceiling 400 ft (120 m), 200 ft (60 m) in the 8-12 km airport band; VLOS for model RPAS",21.6,"operation speed (maker), not top speed",n/v,about Rs 10 lakh class (implied by subsidy caps: 80% up to Rs 8 lakh; 100% up to Rs 10 lakh),"Indian-made, DGCA-certified (maker claim); subsidised schemes","weight=S51; category=S1; rated=S51; real=S52; link=S51; legal=S1,S5; speed=S51 (operation speed 6 m/s); price=S6,S7; availability=S51,S6,S7",2026-11-15
ga_asi_mq_9b,14,MALE (medium-altitude long-endurance) aircraft,no,MQ-9B SkyGuardian,General Atomics Aeronautical Systems,fixed-wing turboprop,5670000,max gross takeoff weight,5670000,as listed,large by weight; armed-forces UAS are outside the Drone Rules; civil UAS above 500 kg also fall under the Aircraft Rules 1937,24 m wingspan; 11.6 m long,"Honeywell TPE331-10 turboprop (fuel 2,722 kg)",2400 (40 h),maker,n/v,n/a,satellite (beyond line of sight),"11,112 (6,000 nmi)",Drone Rules do not apply to armed-forces UAS (Rule 2(3)),389,max airspeed 210 KTAS (maker),33101469,n/a (government programmes),government/military only,weight=S50; max_auw=S50; category=S1; size=S50; power=S50; rated=S50; link=S50; range=S50; legal=S1; speed=S50 (210 KTAS); ke=derived,2026-11-15
```

## 5. India-specific notes

- **The legal yardstick is Rule 5.** "Maximum all-up weight including payload" sets the nano, micro,
  small, medium and large lines at 250 g, 2 kg, 25 kg and 150 kg [S1]. The 2022 and 2023 amendments,
  checked in this session, leave Rule 5 unchanged: they replace "licence" with "certificate" and change
  the identity documents in Form D-4 [S2][S3][S5]. `india-drone-law-in-force` owns any later changes.
- **Three more Indian weight lines.**
  - Recreational model RPAS are capped at 25 kg and must stay within VLOS (Rule 2(1)(n)) [S1].
  - The Aircraft Rules 1937 apply to UAS only above 500 kg (Rule 2(2)). The 2021 Rules raised the
    Drone Rules' coverage from 300 kg to 500 kg, which PIB said would also cover drone taxis [S1][S4].
  - Armed-forces UAS are outside the Drone Rules altogether (Rule 2(3)) [S1].
- **Indian category for each rung.** Rungs 1–3 are nano. Rung 4 is nano in standard trim but can be
  micro, and Rung 5 is micro. The FPV rungs run from nano (whoops and sub-250 g builds) through micro
  (5-inch and 7-inch) to small (cinelifters). Rungs 9–11 are small, except the Skyfront Perimeter 8+
  at 26 kg, which is medium. Rung 12 is medium. Rung 13 is medium or large, and Rung 14 is large but
  outside the Rules if military (§4.1).
- **Interpretation flag for `india-legal-status-matrix`.** Rule 5 says "maximum". For consumer drones
  with two battery sizes and accessories, the conservative reading is the heaviest configuration you
  actually fly, or the maker's maximum take-off weight. On that reading a Lito X1 (340 g maximum) or a
  Mini 5 Pro with the Plus battery (≈296 g) is micro [S24][S25][S23]. This dossier found no DGCA
  statement on the point, which is listed as an open question.
- **₹ prices, as of 15 Nov 2026, from Indian retailer listings.**
  - Neo: ₹27,999–30,499. Neo 2 drone only: ₹42,499–50,238 [S79][S85].
  - Mini 5 Pro: ₹1,09,524 aircraft only, up to ₹1,51,999 for the Fly More Combo Plus [S81][S84].
  - Lito 1 Fly More Combo: ₹93,499. Lito X1 Fly More Combo: ₹1,12,999 [S94][S82].
  - Avata 2: ₹95,238 aircraft only. Avata 360: ₹1,08,499–1,55,000 [S80][S83].
  - Air 3S Fly More Combo: ₹1,78,999. Mavic 4 Pro: ₹2,43,999. Inspire 3: ₹15,30,000.
    Matrice 400: ₹12,94,999 [S86][S87][S88][S89].
  - Indian Kisan sprayer packages sit around ₹10 lakh. The Namo Drone Didi scheme pays 80 % of the
    package cost up to ₹8 lakh (its approved outlay covers 2023-24 to 2025-26 only; whether it was extended
    past March 2026 is UNCERTAIN), and SMAM pays institutes 100 % up to ₹10 lakh per drone [S7][S6].
  - GST on drones was cut to a uniform 5 % in September 2025 [S8]. PIB says this applies to all drones, with or without a camera [S8]. One retailer's "incl. GST" figure
    implies 18 % (₹50,238 → ₹59,281, derived) [S79], so `india-prices-taxes-landed-cost` should
    verify the tax treatment.
- **Availability is not legality.**
  - India banned imports of foreign drones and freed drone components from 9 Feb 2022 [S5]. That is PIB's 2023 wording; the current DGFT text and its exceptions were not re-opened in this pass, so treat exceptions as UNCERTAIN.
  - DGCA's portal states that registration of non-type-certified drones "has been temporarily
    suspended until further notice" [S9]. The banner was still showing on 27 Nov 2026.
  - Indian retailers nonetheless list many DJI drones, and FPV retailers list BNF and PNP quads, often
    sold out [S79]–[S92].
  - Whether a given purchase can be imported, registered and flown lawfully belongs to
    `goggle-drones-and-dji-route`, `india-import-customs` and `india-registration-uin-egca`.
- **Indian makers' published data.** Marut's AG 365 is described as DGCA-certified, with an 11 L
  payload, 22 min of flight, a 6 m/s working speed and a 2 km operating range. Marut does not publish
  its MTOW, so its Indian category cannot be stated from the maker's page [S51][S52].
- **Heat and altitude limits on spec sheets matter in India.**
  - Most DJI consumer drones are rated to operate up to 40 °C [S26][S28][S29]. The Agras T100 is rated
    for 0–40 °C [S35], and the Skyfront hybrid for 45 °C, or 50 °C with an upgrade [S48].
  - Maximum take-off altitudes vary widely: Neo 2 2,000 m [S26]; Chimera7 3,200 m [S42]; Avata 360
    4,500 m [S29]; Mini 5 Pro 6,000 m on the standard battery but 4,500 m with the Plus [S23]; Matrice
    400 7,000 m [S33].
  - A Leh trip needs a check, and `flying-environment-india` owns the field practice.

## 6. Misconceptions and beginner pitfalls

| Myth | Reality |
|---|---|
| "Under 250 g means no rules." | Zones, the 400 ft ceiling and local orders still apply in India [S1]. The UK requires a Flyer ID from 100 g [S15]. The EU requires registration for a C0 drone with a camera [S10]. The US exemption covers only recreational flying [S17]. |
| "My 249 g drone is always nano." | Plus batteries, guards, ND filters and cameras push it over (Lito ≈340 g maximum; Mini 5 Pro with Plus ≈296 g), and DJI's own tolerance is ±4 g [S23][S25]. |
| "The flight time on the box is what I will get." | DJI's own typical figure is 58–71 % of the maximum [S23][S25]. A 5-inch FPV claimed at 14–19 min gave about 3 min of freestyle [S57]. |
| "The range on the box is how far I can fly." | The radio spec is 10–40 km [S23][S33]. The legal limit is what you can see, and EASA says a 250 g drone is invisible beyond a few tens of metres [S11]. |
| "Bigger drones always fly longer." | Only wings or fuel buy hours (MQ-9B 40 h, hybrid 5 h) [S50][S48]. A loaded cargo drone flies 18 min [S34]. |
| "A '75 mm' whoop is 75 mm across." | Class names are nominal; the Meteor75 Pro II has an 80 mm wheelbase [S39][S55]. |
| "My sub-250 g FPV build stays sub-250 g." | The same Explorer LR4 weighs 239, 266 or ≈365 g depending on the pack [S56]. |
| "The Avata 360 is about 400 g." | About 455 g per DJI and the reviewers; 400 g was a launch-day figure [S29][S63][S66]. |
| "The Agras T100's MTOW is 149.9 kg." | 175/177 kg is the global specification; 149.9 kg is a regional cap and the China-launch figure [S35][S68][S69]. |
| "The fastest drone does about 480 km/h." | That was 2024. The official record has been 657.59 km/h since 11 Dec 2025, and unofficial runs reached 730 km/h in 2026 [S70][S71]. |
| "A small drone can't hurt anyone." | A 250 g drone at 18 m/s carries ≈40 J, and a 5-inch FPV quad at full speed ≈1 kJ (§4.3). |

## 7. Uncertainty, disagreements and fast-changing items

- **The meaning of "maximum all-up weight" for multi-battery consumer drones** has not been
  interpreted by DGCA in anything found this session (§5). Treat the categories in §4.1 for rungs 4
  and 6 as conservative readings until `india-legal-status-matrix` confirms them.
- **Speed and endurance records are moving.**
  - The 657.59 km/h record could fall at any accredited attempt, and the Guinness page may lag
    [S70][S71].
  - The 4 h 21 min endurance record comes from one Tier B source; it was not found on the Guinness
    site in this session [S73].
- **Real-world flight times are thin and style-dependent.** FPV figures come from one expert
  reviewer [S55][S56][S57], and camera-drone figures from single reviews [S63][S64][S65]. The
  dataset marks these as "real", but they are single observations.
- **Spec pages change silently.** The T100 went from 149.9 kg (2024 China launch) to 175 kg globally
  [S68][S35]. Re-check DJI pages before publishing. Maker pages carry no dates, so access dates are
  given.
- **Prices are volatile.** The Indian listings are single-day snapshots (15 Nov 2026), and conversion
  prices exclude shipping, duty and GST (`india-prices-taxes-landed-cost`).
- **Consistency with `fpv-size-classes`.** The three FPV rungs here use maker and reviewer numbers. If
  `fpv-size-classes` publishes different class ranges, its ranges govern, and the examples here should
  sit inside them.
- **The KE comparisons are indicative.** The FAA and EU thresholds are certification yardsticks, not
  injury predictions (§3.9).
- **DroneXL reliability on details.** It misstated the T100 payload and gave inconsistent record dates
  [S67][S73]. Use it for news and context, and cross-check numbers.

## 8. Teaching hooks

1. **Log-scale "ladder explorer" (the core widget).**
   - The x axis runs from 10 g to 10 t on a log10 scale. Each dataset row is a dot coloured by rung,
     with FPV rungs highlighted.
   - Vertical threshold lines can be toggled per jurisdiction: India 250 g / 2 kg / 25 kg / 150 kg /
     500 kg; EU 250 g / 900 g / 4 kg / 25 kg; UK 100 g / 250 g / 900 g / 4 kg / 25 kg; US 250 g /
     24.95 kg.
   - A card for each dot shows weight_g against max_auw_g, rated against real flight time, link,
     battery and legal range, speed, KE and the ₹ band, with source IDs.
   - Lesson: the ladder spans five orders of magnitude, and FPV sits in the 30 g–10 kg band.
2. **"Same drone, different category" slider.** The inputs are the base take-off weight (g), a
   battery choice (standard or Plus) and accessories (guards, ND filter, action camera, each in g).
   The output is AUW = base − standard pack + chosen pack + accessories, with the India, EU, UK and US
   categories shown live. Presets: Mini 5 Pro (249.9; 71.2 → 117 g pack); Explorer LR4 (171 g + 68,
   95 or ≈194 g packs, derived from [S56]); Lito (249 → 340 g).
3. **Rated-versus-real bars.** Paired bars for each product show the maker's maximum, the maker's
   typical figure and the measured figure: Mini 5 Pro 36/21/35; Lito 36/23; Vapor D5 14–19/—/3;
   Meteor75 6/—/≈5 (the measurement is of the earlier version on a smaller pack). A tooltip explains
   the test conditions (21.6 km/h, windless, to forced landing).
4. **KE calculator.** The inputs are mass (g to kg) and speed (km/h). The output is KE = ½mv² in J,
   on a log bar with 14.9 J, 33.9 J and 80 J marked. A "double the speed" button shows ×4. Pick from
   the dataset rows.
5. **Link versus legal map.** Draw concentric circles: the radio's 20 km (FCC) and 1.5–4 km urban
   figure, against a VLOS radius of tens to a few hundreds of metres, under a 120 m ceiling. Overlay
   them on a generic Indian city map with no real addresses.
6. **Energy-density bar (log scale).** Whoop LiPo about 144 Wh/kg, DJI Li-ion about 274, semi-solid
   about 380, hydrogen 33,300 (fuel only). Use it to show why fuel and wings buy hours.
7. **Analogies.** A multirotor is a hovering hummingbird that must flap to stay up, and a winged drone
   is a gliding kite or eagle. The 250 g line works like an airline baggage allowance: everything you
   bring counts.
8. **Diagram idea.** Three side-by-side weights for the same 5-inch quad (dry, with battery, with
   GoPro: 488 → 698 → 865 g) [S57]. It teaches "which weight?" in one picture.

## 9. Best existing learning material (curated)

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

## 10. Open questions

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

## 11. Sources

[S1] Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 5, classification "based on the maximum all-up weight including payload" (nano ≤250 g to large >150 kg); Rule 2(1)(l) green zone 400 ft/120 m; Rule 2(1)(n) model RPAS ≤25 kg within VLOS; Rule 2(2) the Aircraft Rules apply above 500 kg; Rule 2(3) military exclusion; Rule 3(1)(b) accident includes "goes missing"; Rule 36 licence exemption for nano and non-commercial micro; Rule 44 nano without third-party insurance.

[S2] Drone (Amendment) Rules, 2022 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-11/drone-amendment-rules-2022-dated-11-feb-2022.pdf
     Published/updated: 2022-02-11 · Accessed: 2026-11-15 · Tier: A
     Supports: The amendments substitute "certificate" for "licence" and touch the training provisions; Rule 5 is not amended (checked).

[S3] Drone (Amendment) Rules, 2023 — Gazette of India (CG-DL-E-04102023-249145) — https://egazette.gov.in/WriteReadData/2023/249145.pdf
     Published/updated: 2023-10 (PIB gives the notification date as 27 Sep 2023) · Accessed: 2026-11-15 · Tier: A
     Supports: The amendment substitutes entries in Form D-4 (identity documents); Rule 5 is not amended (checked).

[S4] Ministry of Civil Aviation notifies liberalised Drone Rules, 2021 — PIB — https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1749154
     Published/updated: 2021-08-26 · Accessed: 2026-11-15 · Tier: A
     Supports: "Coverage of drones under Drone Rules, 2021 increased from 300 kg to 500 kg. This will cover drone taxis also"; no licence for nano and non-commercial micro.

[S5] Reform measures to facilitate drone manufacturing and operations — PIB (MoCA) — https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1986162
     Published/updated: 2023-12-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Drone import policy of 9 Feb 2022 "banning import of foreign drones and freeing up import of drone components"; nearly 90 % of airspace is green zone up to 400 ft; the 2022 and 2023 amendments described.

[S6] Use of Drones in Agriculture Sector — PIB (Ministry of Agriculture) — https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1884233
     Published/updated: 2022-12-16 · Accessed: 2026-11-15 · Tier: A
     Supports: SMAM assistance of 100 % up to ₹10 lakh per drone for institutes; 40 % up to ₹4 lakh for custom hiring centres; 50 % up to ₹5 lakh for eligible individual farmers.

[S7] Implementation of Drone Didi Scheme — PIB (Ministry of Agriculture) — https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2149706
     Published/updated: 2025-07-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Central financial assistance "@ 80% of the cost of drone package up to a maximum of Rs. 8.00 lakhs"; 15,000 drones; ₹1,261 crore outlay for 2023-24 to 2025-26.

[S8] Drone Economy Takes Flight (factsheet) — PIB — https://www.pib.gov.in/FactsheetDetails.aspx?id=150295
     Published/updated: 2025-09-18 · Accessed: 2026-11-15 · Tier: A
     Supports: GST on drones reduced from 18 %/28 % to a uniform 5 % at the 56th GST Council meeting (3 Sep 2025).

[S9] DGCA eGCA portal home page (banner) — Directorate General of Civil Aviation — https://www.dgca.gov.in/digigov-portal/
     Published/updated: undated banner · Accessed: 2026-11-15 · Tier: A
     Supports: "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until further notice."

[S10] Open Category — Low Risk — Civil Drones — EASA — https://www.easa.europa.eu/en/domains/civil-drones/drones-regulatory-framework-background/open-category-civil-drones
     Published/updated: undated (table applicable since 1 Jan 2024) · Accessed: 2026-11-15 · Tier: A
     Supports: C0 <250 g, C1 <900 g, C2 <4 kg, C3/C4 <25 kg; C0 registration "No, unless camera / sensor on board and a drone is not a toy"; 120 m limit.

[S11] Drones Class 0: Basics and height limit of 120 m — EASA — https://www.easa.europa.eu/en/document-library/general-publications/drones-class-0-basics-and-height-limit-120-m
     Published/updated: 2023-11-20 · Accessed: 2026-11-15 · Tier: A
     Supports: Below 19 m/s, C0 drones "pose a limited risk to persons"; a 250 g drone is probably not visible beyond "a few tens of meters"; at 120 m "you are not able to see it".

[S12] Regulation (EU) 2019/945 Part 1 — Requirements for a class C0 UAS (UK retained text) — UK CAA Regulatory Library — https://regulatorylibrary.caa.co.uk/2019-945/Content/Regs/PART%201%20-%20Requirements%20for%20a%20class%20C0%20Unmanned%20aircraft%20system.htm
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: C0: "MTOM of less than 250 g, including payload"; "maximum speed in level flight of 19 m/s"; height limited to 120 m.

[S13] Regulation (EU) 2019/945 Part 2 — Requirements for a class C1 UAS (UK retained text) — UK CAA Regulatory Library — https://regulatorylibrary.caa.co.uk/2019-945/Content/Regs/PART%202%20-%20Requirements%20for%20a%20class%20C1%20Unmanned%20aircraft%20system.htm
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: C1: energy transmitted to a human head at terminal velocity "less than 80 J", or MTOM <900 g including payload; 19 m/s.

[S14] Class marks — UK Civil Aviation Authority — https://www.caa.co.uk/drones/open-category/getting-started-with-drones-and-model-aircraft/class-marks/
     Published/updated: undated (2026 content) · Accessed: 2026-11-15 · Tier: A
     Supports: UK0 <250 g, UK1 <900 g, UK2 <4 kg, UK3–UK6 <25 kg "including payload"; new models need a UK class mark from 1 Jan 2026; EU marks are honoured until 31 Dec 2027; a modification can change the MTOM subcategory.

[S15] Registering to fly drones and model aircraft — UK Civil Aviation Authority — https://www.caa.co.uk/drones/open-category/getting-started-with-drones-and-model-aircraft/registering-to-fly-drones-and-model-aircraft/
     Published/updated: undated (2026 content) · Accessed: 2026-11-15 · Tier: A
     Supports: 100 g to <250 g: Flyer ID required, plus Operator ID if the drone has a camera; ≥250 g: both IDs; <100 g: no Flyer ID required.

[S16] Drone regulations news and updates — UK Civil Aviation Authority — https://www.caa.co.uk/drones/drone-regulations/news-and-updates/
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: "From 1 January 2026 … anyone flying a drone over 100g [must] have a Flyer ID"; Remote ID introduced.

[S17] Register your drone — FAA — https://www.faa.gov/uas/getting_started/register_drone
     Published/updated: 2024-03-18 · Accessed: 2026-11-15 · Tier: A
     Supports: "All drones must be registered, except those that weigh 0.55 pounds or less (less than 250 grams) and are flown under the Exception for Limited Recreational Operations."

[S18] Recreational Flyers & Community-Based Organizations — FAA — https://www.faa.gov/uas/recreational_flyers
     Published/updated: 2026-10-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Register if 250 g (0.55 lb) or more; keep within visual line of sight; fly at or below 400 feet in Class G airspace.

[S19] Certificated Remote Pilots including Commercial Operators — FAA — https://www.faa.gov/uas/commercial_operators
     Published/updated: 2025-03-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Part 107 applies to "a small drone that is less than 55 pounds".

[S20] 14 CFR § 107.120 Category 2 operations — eCFR — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-14?part=107&section=107.120
     Published/updated: current text · Accessed: 2026-11-15 · Tier: A
     Supports: Category 2 aircraft must not cause injury equivalent to a rigid object transferring 11 foot-pounds of kinetic energy.

[S21] 14 CFR § 107.130 Category 3 operations — eCFR — https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-14?part=107&section=107.130
     Published/updated: current text · Accessed: 2026-11-15 · Tier: A
     Supports: The Category 3 threshold is 25 foot-pounds of kinetic energy from a rigid object.

[S22] Operations Over People General Overview — FAA — https://www.faa.gov/uas/commercial_operators/operations_over_people
     Published/updated: 2022-11-10 · Accessed: 2026-11-15 · Tier: A
     Supports: Category 1 is ≤0.55 lb "including everything that is on board or otherwise attached … at the time of takeoff", with "no exposed rotating parts that would cause lacerations".

[S23] DJI Mini 5 Pro — Specs — DJI — https://www.dji.com/global/mini-5-pro/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Take-off weight 249.9 g ("249.9 g ± 4 g"); the Plus battery is not sold in Europe; 36/52 min maximum at 21.6/25.2 km/h; 21/33 min typical; 18/19 m/s; 21/32 km; 20 km FCC/10 km CE; batteries 19.52 Wh/71.2 g and 33.51 Wh/117 g; maximum take-off altitude 6,000/4,500 m.

[S24] DJI Lito 1 — Specs — DJI — https://www.dji.com/global/lito-1/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Standard take-off weight ≈249 g; maximum ≈340 g; "With the Intelligent Flight Battery Plus, the aircraft will weigh more than 249 g"; Plus battery not supported in the EU/UK; 36/52 min maximum; 23/37 min typical; 18 m/s; C0.

[S25] DJI Lito X1 — Specs — DJI — https://www.dji.com/global/lito-x1/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈249 g standard; ≈340 g maximum, including guards, Plus battery, ND filter and microSD; C0/C1 (EU); 15 km (IC)/8 km (CE); 19.52/33.51 Wh Li-ion; 21/32 km.

[S26] DJI Neo 2 — Specs — DJI — https://www.dji.com/global/neo-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 151 g (160 g with transceiver); 19 min (17 with guards) at 4 m/s; 18 min hover; 12 m/s; 7 km; 10 km FCC/6 km CE; Li-ion 11.5 Wh, 46 g; maximum take-off altitude 2,000 m; −10 to 40 °C; C0.

[S27] DJI Neo — Specs — DJI — https://www.dji.com/global/neo/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈135 g; 18 min; 8 m/s (Sport); 7 km; 10 km FCC/6 km CE; C0.

[S28] DJI Avata 2 — Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈377 g; 27 m/s Manual, "No faster than 19 m/s with the Manual mode in the EU regions"; 23 min; 13 km; 13 km FCC/10 km CE; Li-ion 31.7 Wh, 145 g.

[S29] DJI Avata 360 — Specs — DJI — https://www.dji.com/global/avata-360/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Take-off weight "Approx. 455 g"; 246×199×55.5 mm; 18 m/s; 23 min at 21.6 km/h; 22 min hover; 13.5 km; 20 km FCC/10 km CE, 1.5–4 km urban; 38.67 Wh, 149 g; C1 (EU); maximum take-off altitude 4,500 m.

[S30] DJI Air 3S — Specs — DJI — https://www.dji.com/global/air-3s/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 724 g; 21 m/s; 45 min at 32.4 km/h; 32 km; 20 km FCC; battery 62.5 Wh, ≈247 g; C1.

[S31] DJI Mavic 4 Pro — Specs — DJI — https://www.dji.com/global/mavic-4-pro/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈1,063 g; 25 m/s; 51 min; 45 min hover; 41 km; 30 km FCC/15 km CE; Li-ion 4S 95.3 Wh, ≈332 g; C2.

[S32] DJI Inspire 3 — Specs — DJI — https://www.dji.com/global/inspire-3/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈3,995 g including gimbal camera, two batteries, lens, SSD and props; MTOW ≈4,310 g; 94 km/h; 28/26 min; 25 min hover; FPV link 15 km FCC; 695 mm diagonal; batteries 98.8 Wh, 470 g; C3.

[S33] DJI Matrice 400 — Specs — DJI Enterprise — https://enterprise.dji.com/matrice-400/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: MTOW 15.8 kg; 9,740 g with batteries; 6 kg payload ("decreases as altitude increases"); 1,070 mm wheelbase; 25-inch props; 25 m/s; 59 min; 53 min hover; 49 km; 40 km FCC/20 km CE; TB100 977 Wh, 4.72 kg; TB100C tethered battery; maximum take-off altitude 7,000 m.

[S34] DJI FlyCart 30 — Specs — DJI — https://www.dji.com/global/flycart-30/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 42.5 kg without battery and 65 kg with two batteries; MTOW 95 kg; 2,200 mm wheelbase; 20 m/s; hover 29 min empty; 18 min/16 km with 30 kg; 8–9 min with 40 kg on one battery; 20 km FCC/8 km CE.

[S35] DJI Agras T100 — Specs — DJI Agriculture — https://ag.dji.com/t100/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Weight for spraying 75 kg; MTOW 175 kg (2 nozzles)/177 kg (4); "in Australia and Turkey … keep the maximum takeoff weight at 149.9kg"; 100 kg operating payload; 2,330 mm wheelbase; 62-inch props; DB2160 41,000 mAh, 52 V, 14.7 kg; obstacle-avoidance speed ≤13.8 m/s; 2 km maximum flight radius; 0–40 °C; petrol generator.

[S36] Tello — Specs — Ryze Tech — https://www.ryzerobotics.com/tello/specs
     Published/updated: undated (© 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈80 g with propellers and battery; 98×92.5×41 mm; 3-inch props; 100 m maximum flight distance; 8 m/s; 13 min; 30 m maximum height; 1.1 Ah/3.8 V battery.

[S37] Black Hornet 4 — Teledyne FLIR — https://www.flir.com/products/black-hornet-4/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "At just 70 grams … fly for more than 30 minutes, over three kilometers"; wind-tolerant to 12 m/s; ground speed up to 10 m/s; ITAR/EAR notice.

[S38] Meteor65 Pro II Brushless Whoop Quadcopter — BetaFPV — https://betafpv.com/products/meteor65-pro-ii-brushless-whoop-quadcopter
     Published/updated: 2026-09-10 (store listing) · Accessed: 2026-11-15 · Tier: A
     Supports: 70 mm wheelbase; weight 22.60 g; 5:50 flight time on a LAVA II 1S 480 mAh pack; ELRS 2.4G; US$99.99.

[S39] Meteor75 Pro II O4 Brushless Whoop Quadcopter — BetaFPV — https://betafpv.com/products/meteor75-pro-ii-o4-brushless-whoop-quadcopter
     Published/updated: 2026-07-09 (store listing) · Accessed: 2026-11-15 · Tier: A
     Supports: 80 mm wheelbase; 41.50 g; 5:00 (580 mAh)/6:00 (680 mAh); DJI O4 Wide; US$238.99.

[S40] LAVA II 1S Battery — BetaFPV — https://betafpv.com/products/lava-ii-1s-battery
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 480 mAh: 12.6 g, 1.82 Wh; 680 mAh: 16.2 g, 2.58 Wh; LiHV, 4.35 V maximum.

[S41] CineFlow 5 6S HD — iFlight — https://shop.iflight.com/CineFlow5-6S-HD-Pro2264
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 499 g; take-off weight ≈741 g with a 6S 1,400 mAh pack; maximum speed 190 km/h; ≈12 min hover; 5 km maximum flight distance; US$609.99.

[S42] Chimera7 Pro V2 6S O4 HD — iFlight — https://shop.iflight.com/Chimera7-Pro-V2-6S-O4-HD-Pro2259
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 327 mm wheelbase; 7.5-inch props; 725 g; "Takeoff Weight: Approx. 1621±5g (With Battery)"; 140 km/h; ≈25 min hover; 15 km FCC/8 km CE video; maximum take-off altitude 3,200 m; US$709.99.

[S43] Taurus X8 Pro Max V2 — iFlight — https://shop.iflight.com/Taurus-X8-Pro-Max-V2-Pro3808
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 610 mm wheelbase; 11-inch props; 3,800 g; ≈6,200 g with 2 batteries; 170 km/h; 25 min hover unloaded, 16 min with 2.5 kg; 13 min cruising with 2.5 kg at 80 km/h; 4.5 kg maximum payload; US$3,399.99.

[S44] Centurion X8 O4 6S HD — iFlight — https://shop.iflight.com/Centurion-X8-O4-6S-HD-Pro2360
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 384 mm wheelbase; 1,837 g without battery; ≈2,695 g with a 6S battery; 160 km/h; ≈6 min hover (no load); US$1,999.99.

[S45] Fullsend 6S 4000mAh Li-Ion Battery — iFlight — https://shop.iflight.com/Fullsend-6S-4000mAh-Li-Ion-Battery-EVE-Pro2242
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 21700-cell 6S1P; 88.8 Wh; 430 g; intended for long-range quads such as the Chimera7.

[S46] WingtraOne GEN II technical specifications — Wingtra — https://wingtra.com/mapping-drone-wingtraone/technical-specifications/
     Published/updated: undated (2026 content) · Accessed: 2026-11-15 · Tier: A
     Supports: Tailsitter VTOL; maximum take-off weight 4.8 kg; flight speed 16 m/s; up to 59 min; flagship 2017–2025, succeeded by WingtraRAY.

[S47] Hydrogen drone DS30W — Doosan Mobility Innovation — https://www.doosanmobility.com/en/products/drone-ds30
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: System weight 21.9 kg (10.8 L tank); maximum take-off weight 24.9 kg; maximum payload 3 kg; 120 min without payload.

[S48] Perimeter 8 — Skyfront — https://skyfront.com/perimeter-8/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Gasoline-electric hybrid; 5 h without payload; 1 h with 7.5 kg (P8); MTOW 23 kg (P8)/26 kg (P8+, "MTOW will exceed 25 kg"); 177 km range; 57 km/h maximum, 35 km/h cruise; battery-only mode up to 1.5 h; 45 °C (50 °C with an upgrade).

[S49] Khronos Tethered DroneBox — Elistair — https://elistair.com/solutions/tethered-dronebox-khronos/
     Published/updated: undated (2026 content) · Accessed: 2026-11-15 · Tier: A
     Supports: "24 hours of uninterrupted flight time"; 70 m (230 ft) tether.

[S50] MQ-9B SkyGuardian datasheet — General Atomics Aeronautical Systems — https://www.ga-asi.com/remotely-piloted-aircraft/pdf/mq9b-skyguardian-datasheet-032026.pdf
     Published/updated: 2026-03 · Accessed: 2026-11-15 · Tier: A
     Supports: Maximum gross take-off weight 12,500 lb (5,670 kg); fuel 2,722 kg; wingspan 24 m; endurance 40 h; 210 KTAS; range 6,000 nmi; Honeywell TPE331-10 turboprop.

[S51] AG 365 Kisan drone — Marut Drones — https://marutdrones.com/kisan-drones/ag-365/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (maker claims)
     Supports: "DGCA-certified agriculture spraying drone"; 11 L maximum payload; 22 min flight time; 2 km operating range; 6 m/s working speed.

[S52] AG 365H — Marut Drones — https://marutdrones.com/kisan-drones/ag-365h/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A (maker claims)
     Supports: 11 L payload; "23-Minute Real-World Flight"; Li-ion battery.

[S53] Technology — Zipline — https://www.zipline.com/technology
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "flies up to 70 mph"; "up to 155 miles roundtrip on a single charge"; hovers up to 300 ft for delivery.

[S54] Types of FPV drones — Oscar Liang — https://oscarliang.com/types-of-drones/
     Published/updated: 2025-07-06 (updated 2025-07-17) · Accessed: 2026-11-15 · Tier: B
     Supports: Tiny whoop 1–2″, cinewhoop 2–3″, micro freestyle 2–3.5″, 5-inch freestyle, long range 4–7″; toy drones "can cost as little as $20".

[S55] Review: BetaFPV Meteor75 Pro O4 — Oscar Liang — https://oscarliang.com/betafpv-meteor75-pro-o4-whoop/
     Published/updated: 2025-02-20 (updated 2026-08-10) · Accessed: 2026-11-15 · Tier: B
     Supports: 37.2 g, or 51.4 g with a 1S 550 mAh pack; "not strictly a 75mm whoop—the diagonal motor distance is actually over 80mm"; about 5 min indoors (550 mAh), about 3.5 min (450 mAh).

[S56] Review: Flywoo Explorer LR4 with DJI O4 Pro — Oscar Liang — https://oscarliang.com/flywoo-explorer-lr4-o4-pro/
     Published/updated: 2025-06-04 (updated 2026-10-23) · Accessed: 2026-11-15 · Tier: B
     Supports: 171 g without battery; 239 g with 4S 720 mAh; 266 g with 4S 850 mAh; ≈10 min cruising and ≈7 km on the largest sub-250 g pack; ≈30 min with a 4S 18650 pack at ≈365 g; 6–8 A at 50–60 km/h.

[S57] Review: GEPRC Vapor D5 (O4 Pro) — Oscar Liang — https://oscarliang.com/geprc-vapor-d5-o4/
     Published/updated: 2025-03-11 (updated 2026-02-12) · Accessed: 2026-11-15 · Tier: B
     Supports: 488.4 g without battery; 698 g with 6S 1,100 mAh; 865 g with GoPro Hero 13; GEPRC claims 14–19 min; "I got only about 3 minutes of flight time".

[S58] 5-inch BNF DJI O4 Pro comparison (Feb 2025) — Oscar Liang — https://oscarliang.com/5inch-bnf-dji-o4-pro-comparison-feb-2025/
     Published/updated: 2025-02-15 · Accessed: 2026-11-15 (via WebFetch) · Tier: B
     Supports: Seven 5-inch BNFs weigh 391–490 g, excluding battery and GoPro.

[S59] How to improve FPV drone efficiency and flight time — Oscar Liang — https://oscarliang.com/improve-fpv-drone-flight-time-efficiency/
     Published/updated: 2023-11-24 (updated 2024-10-11) · Accessed: 2026-11-15 · Tier: B
     Supports: Multirotors "aren't the most efficient aircraft compared to planes and fixed wings"; flight time versus hover time; weight, wind and cold reduce flight time.

[S60] Li-ion batteries for long-range FPV — Oscar Liang — https://oscarliang.com/li-ion-battery-long-range/
     Published/updated: 2023-04-11 (updated 2026-09-12) · Accessed: 2026-11-15 · Tier: B
     Supports: Li-ion offers about double the capacity of LiPo for the same weight but a lower discharge rate; 30 min on a 4-inch with a 4S 18650 pack.

[S61] LiPo battery guide — Oscar Liang — https://oscarliang.com/lipo-battery-guide/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: Typical packs: 65 mm whoop 1S 280–380 mAh; 75 mm whoop 1S 450–680 mAh; 3-inch 4S 650–1,000 mAh; 5-inch 6S 1,000–1,500 mAh.

[S62] A guide to long-range FPV drone flying — Oscar Liang — https://oscarliang.com/long-range-fpv-flying-mini-quad/
     Published/updated: 2025-06-30 (updated 2026-11-07) · Accessed: 2026-11-15 · Tier: B
     Supports: 5 km is a first long-range milestone; "easily get 10km+ range out of the latest O4 Pro"; DJI caps O3 at about 23–24 km and O4 at about 26 km; headwind on the return leg.

[S63] DJI Avata 360 review — Tom's Guide — https://www.tomsguide.com/cameras-photography/drones/dji-avata-360-review
     Published/updated: 2026-03-26 · Accessed: 2026-11-15 · Tier: B
     Supports: Weight 455 g; rated 23 min; flew ≈22 min shooting 8K/60 before automatic return-to-home.

[S64] DJI Mini 5 Pro review — Tom's Guide — https://www.tomsguide.com/cameras-photography/drones/dji-mini-5-pro-review
     Published/updated: 2025-10-03 · Accessed: 2026-11-15 · Tier: B
     Supports: 249.9 g; about 35 min on a windless day, flying away and back, on the standard battery.

[S65] DJI Neo 2 review — Tom's Guide — https://www.tomsguide.com/cameras-photography/drones/dji-neo-2-review
     Published/updated: 2025-12-11 · Accessed: 2026-11-15 · Tier: B
     Supports: 151/160 g; hovered ≈20 min indoors before returning home (rated 19 min).

[S66] DJI Avata 360 launch — DroneXL — https://dronexl.co/2026/03/26/dji-avata-360-launch/
     Published/updated: 2026-03-26 · Accessed: 2026-11-15 · Tier: B
     Supports: "At roughly 400 grams, the Avata 360 falls above the 250g registration threshold" (the conflicting figure); 23 min rated.

[S67] DJI unveils Agras T100 drone — DroneXL — https://dronexl.co/2025/07/15/dji-agras-t100-drone-precision-agriculture
     Published/updated: 2025-07-15 · Accessed: 2026-11-15 · Tier: B
     Supports: Reports a maximum take-off weight of 149.9 kg and "payloads of up to 75 kg" (both conflict with DJI's current specification).

[S68] DJI new agriculture drones in China (T100/T70) — DroneDJ — https://dronedj.com/2024/11/25/dji-new-agriculture-drone-china/
     Published/updated: 2024-11-25 · Accessed: 2026-11-15 · Tier: B
     Supports: China launch: "maximum takeoff weight of 149.9 kg, a spraying capacity of 75 liters"; flight speed 13.8 m/s; 85 kg lifting capacity.

[S69] DJI Agras T100 – First Impressions — Sprayers101 (Jason Deveau) — https://sprayers101.com/?p=18810
     Published/updated: 2026-05-25 · Accessed: 2026-11-15 · Tier: B
     Supports: Empty 75/77 kg; MTOW 175/177 kg; Canada's medium RPA (>25 kg to 150 kg, in force since Nov 2025); DJI's 149.9 kg cap for Australia; T100 maximum spraying speed 20 m/s per DJI; trials at 15–18.5 m/s; rotary drones "pushing hard off the ground".

[S70] Fastest ground speed by a battery-powered remote-controlled (RC) quadcopter — Guinness World Records — https://guinnessworldrecords.com/world-records/464800-fastest-ground-speed-by-a-battery-powered-remote-controlled-quadcopter
     Published/updated: record dated 2025-12-11 · Accessed: 2026-11-15 · Tier: A (record keeper)
     Supports: 657.59 km/h (408.60 mph), Luke Bell and Mike Bell, Cape Town, 11 Dec 2025; previously 480 km/h (2024) and 580 km/h (June 2025).

[S71] Benjamin Biggs' Blackbird tops 730 km/h, but the 685 km/h average won't count — DroneXL — https://dronexl.co/2026/05/22/blackbird-biggs-730-kmh-drone-speed-record/
     Published/updated: 2026-05-22 · Accessed: 2026-11-15 · Tier: B
     Supports: 730 km/h downwind, 640 km/h upwind, a self-computed 685 km/h average; no accredited observers; the official record stays with Peregreen V4.

[S72] Ben Biggs built the 626 km/h Blackbird — DroneXL — https://dronexl.co/2026/09/21/ben-biggs-blackbird-626-kmh-build-video/
     Published/updated: 2026-09-21 · Accessed: 2026-11-15 · Tier: B
     Supports: Certified 626.42 km/h on 8 Dec 2025; "Three days later the Bells took the record back at 657.59 km/h"; unofficial 690 km/h (Jan 2026).

[S73] Luke Maximo Bell beats SiFly's Guinness drone endurance record — DroneXL — https://dronexl.co/2026/07/02/luke-maximo-bell-guinness-drone-endurance-record/
     Published/updated: 2026-07-02 · Accessed: 2026-11-15 · Tier: B
     Supports: 4 h 21 min 39 s, witnessed; previous mark 3 h 11 min (SiFly Q12, July 2025); 40-inch props; cruise ≈5.5 m/s; ≈450–500 W; semi-solid-state pack ≈380 Wh/kg, ≈87 Ah, ≈5 kg. (Gives the Peregreen record date as January 2026, which conflicts with [S70].)

[S74] DJI Lito X1 vs DJI Lito 1 — heliguy — https://www.heliguy.com/blogs/posts/dji-lito-x1-vs-dji-lito-1/
     Published/updated: 2026-04-23 · Accessed: 2026-11-15 · Tier: B
     Supports: Lito series launched 23 Apr 2026; UK0 class-marked; the X1 in the Fly More Combo Plus is UK1-marked and can use the Plus battery (52 min).

[S75] Propeller Thrust — NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/propth.html
     Published/updated: 2021-05-13 · Accessed: 2026-11-15 · Tier: A
     Supports: Momentum theory: F = 0.5 · r · A · (Ve² − V0²); thrust depends on disc area and the velocity added to the air.

[S76] The Lift Equation — NASA Glenn Research Center — https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Lift depends on air density, "the square of the velocity" and the surface area.

[S77] Fuel Properties Comparison — US DOE Alternative Fuels Data Center — https://afdc.energy.gov/fuels/properties
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Hydrogen 33.3 kWh/kg (lower heating value); gasoline 112,114–116,090 Btu/gal; a battery the size of a gallon of gas stores about 15.3 % of the energy in one gasoline gallon equivalent.

[S78] Euro foreign exchange reference rates (daily XML) — European Central Bank — https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: EUR/USD 1.1052 and EUR/INR 104.1575, giving a cross rate of ₹94.24 per US$ (derived).

[S79] DJI Neo 2 (Drone Only) — Everse (Indian retailer) — https://everse.in/product/dji-neo-2-drone-only
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price/availability only)
     Supports: Neo 2 ₹50,238 (shown as "₹59,281 incl. GST"); Neo 2 Fly More Combo ₹61,999; Motion Fly More Combo ₹84,999; Neo Standard ₹27,999.

[S80] DJI Avata 2 Smart Combo — Everse — https://everse.in/product/dji-avata-2-smart-combo-fly-more-combo
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Avata 2 Smart Combo ₹1,25,000; aircraft only ₹95,238; Fly More Combo ₹1,35,999; Avata 360 Motion Combo ₹1,55,000.

[S81] Insta360 Antigravity A1 listing, with related products — Everse — https://everse.in/product/insta360-antigravity-a1-standard-bundle
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Mini 5 Pro (aircraft only) ₹1,09,524; Mini 5 Pro Fly More Combo ₹1,23,809.

[S82] DJI Lito X1 Fly More Combo (DJI RC 2) — Jetayu Gadgets (Indian retailer) — https://jetayugadgets.com/products/dji-lito-x1-fly-more-combo-dji-rc-2
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Sealed new ₹1,12,999.

[S83] DJI Avata category — Jetayu Gadgets — https://jetayugadgets.com/categories/dji-avata
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Avata 360 with RC 2 ₹1,08,499; Fly More Combo ₹1,38,499; Motion Fly More Combo ₹1,48,499; Avata 2 Fly Smart Combo ₹98,999.

[S84] DJI Mini series category — Jetayu Gadgets — https://jetayugadgets.com/categories/dji-mini-series
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Mini 5 Pro Fly More Combo ₹1,41,999; Fly More Combo Plus ₹1,51,999.

[S85] DJI Neo category — Jetayu Gadgets — https://jetayugadgets.com/categories/dji-neo
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Neo 2 drone only ₹42,499; Neo 2 Motion Fly More Combo ₹85,999; Neo Standard ₹30,499.

[S86] DJI Air series category — Jetayu Gadgets — https://jetayugadgets.com/categories/dji-air-series
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Air 3S Fly More Combo (RC 2) ₹1,78,999.

[S87] DJI Mavic series category — Jetayu Gadgets — https://jetayugadgets.com/categories/dji-mavic-series
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Mavic 4 Pro Standard ₹2,43,999.

[S88] Cinematic drones category — Jetayu Gadgets — https://jetayugadgets.com/categories/cinematic-drones
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: DJI Inspire 3 ₹15,30,000.

[S89] Inspection drones category — Jetayu Gadgets — https://jetayugadgets.com/categories/inspection-drones
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: DJI Matrice 400 ₹12,94,999; Matrice 4E ₹5,56,999; Matrice 4T ₹6,68,999.

[S90] Agriculture drones category — Jetayu Gadgets — https://jetayugadgets.com/categories/agriculture-drones
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Refurbished DJI Agras T50 from ₹13,35,000 and T25 from ₹10,62,000; no T100 listed.

[S91] Flywoo Explorer LR 4 HD DJI O3 Sub250 PNP — RC Mumbai (Indian FPV retailer) — https://rcmumbai.com/products/flywoo-explorer-lr-4-hd-dji-o3-sub250-4k-1080p-micro-long-range-pnp
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Rs. 58,614.75; sold out; 168.4 g listed.

[S92] Axisflying Kolas 6 Long Range BNF — RC Mumbai — https://rcmumbai.com/products/axisflying-kolas-6-long-range-6-bnf-hd-foldable-drone-w-phoenix-hd-vista-elrs-rx-6s
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: Rs. 41,276.12; sold out; claimed flight time up to 15 min.

[S93] Afterburner Sport O4 6S HD — iFlight — https://shop.iflight.com/Afterburner-Sport-O4-6S-HD-Pro2275
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 5-inch, 210 mm wheelbase; 492 g; ≈734 g with 6S 1,480 mAh; maximum speed 185 km/h; ≈11–12 min hover (no load); US$679.99.

[S94] Consumer drones category — Jetayu Gadgets — https://jetayugadgets.com/categories/consumer-drones
     Published/updated: listing seen 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: DJI Lito 1 Fly More Combo (DJI RC-N3) ₹93,499; DJI Avata 360 ₹1,49,499.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (No review rounds yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

Checked on 27 Nov 2026 with about 25 fetches. Law text was read in the Gazette PDF itself. No web-search
tool was available in this pass, so for items that move (prices, Indian import policy, any 2025-26 change to
the Drone Rules) only the sources already in the list were re-opened.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1 Rule 5 weight classes (nano ≤250 g to large >150 kg) | confirmed | Text matches the Gazette | [S1] |
| K2 Aircraft Rules 1937 apply only above 500 kg; military excluded | confirmed | None | [S1] |
| K3 Model RPAS ≤25 kg, VLOS only | confirmed | None | [S1] |
| K4 Green zone 400 ft; 200 ft in the 8–12 km band | confirmed | None | [S1] |
| Rule 36 (no licence for nano, non-commercial micro) and Rule 44 (nano needs no third-party insurance) | confirmed | None | [S1] |
| Accident definition includes "goes missing" | confirmed | None | [S1] |
| GST on drones cut to a uniform 5 % (3 Sep 2025) | confirmed | Added that PIB applies it to all drones; effective date not checked | [S8] |
| Import ban on foreign drones (9 Feb 2022) | uncertain | Marked that the current DGFT text and exceptions were not re-checked | [S5] |
| Non-type-certified drone registration suspended | confirmed | Banner still live on 27 Nov 2026; date noted | [S9] |
| Namo Drone Didi: 80 % up to ₹8 lakh | uncertain | Rate confirmed, but the approved outlay ends 2025-26; extension not found | [S7] |
| K7 UK Flyer ID from 100 g; Operator ID rules | confirmed | None | [S15][S16] |
| UK class marks and EU C marks | corrected | Added that EU C marks work as UK classes only until 31 Dec 2027, then legacy-by-weight rules apply | [S14] |
| K8 US registration at 250 g and recreational rules | confirmed | None | [S18] |
| K9 FAA Category 2 and 3 thresholds (11 and 25 ft-lb) | confirmed | None | [S20][S21] |
| K10 Mini 5 Pro 249.9 g ±4 g; 36/52 min max; 21/33 min typical | confirmed | None | [S23] |
| K28 Test speed behind rated flight time | corrected | Plus battery is tested at 25.2 km/h, not 21.6 km/h; both places fixed | [S23] |
| K11 Lito 1: 249 g standard, 340 g max, 36 min max, 23 min typical | confirmed | Launch date 23 Apr 2026 not re-checked (secondary source) | [S24][S74] |
| K12 Neo 2: 151 g (160 g with transceiver), 19 min | confirmed | None | [S26] |
| K13 Avata 360 about 455 g | confirmed | None | [S29] |
| K14 Avata 2 about 377 g | confirmed | None | [S28] |
| K20 Matrice 400: 15.8 kg MTOW, 9.74 kg with batteries | confirmed | None | [S33] |
| K23 Agras T100: 175/177 kg MTOW | confirmed | None | [S35] |
| K25 Speed record 657.59 km/h, 11 Dec 2025 | confirmed | Still the listed record on 27 Nov 2026 | [S70] |
| ₹ retail prices (15 Nov 2026) | uncertain | Not re-checked; remain single-day snapshots | [S79]–[S94] |
