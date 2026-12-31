# How Indian conditions change your drone: altitude, heat, cold, wind, monsoon, dust and salt

- **Topic ID:** flying-environment-india
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

A drone stays up by throwing air downwards. Thinner air (high up, or hot) gives each turn of the propeller less push, so the motors must spin faster and draw more power. At Ladakh-type heights (3,500–4,500 m) a quad needs roughly a fifth to a quarter more power to hover. Flight time falls by about 15–25 %, more with a cold battery, leaving less spare thrust for gusts and braking. Some popular goggle drones are rated only to 2,000 m.

A 45 °C day in the plains is like flying 1,000–1,300 m higher. The bigger problem in heat is temperature limits. Most DJI and FPV gear is rated only up to 40 °C, video units overheat on the ground, and a car parked in the sun can pass 60 °C within half an hour.

Cold works the other way: dense air helps, but cold LiPos sag. Warm your packs, fly gently at first and land early.

Wind forecasts give an average at 10 m height. What matters is the gust, which is stronger higher up and over ridges.

Monsoon humidity, condensation, dust, iron-rich beach sand and salt slowly damage electronics. Prevention is cheap: dry storage, conformal coating and cleaning.

The season decides when you fly:

- **Peninsula and coasts:** roughly October to March, outside cyclone watches.
- **North Indian plains:** October and February–March. December–January fog and smog, and pre-monsoon dust storms, make your own eyesight the limit, not the radio link.
- **Ladakh:** May to September.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Standard-atmosphere air density at 2,000 m | 1.007 kg/m³ (82 % of sea level's 1.225 kg/m³; 2.0 °C, 795 hPa) | VERIFIED | [S1][S2] | stable |
| K2 | Standard-atmosphere air density at 3,500 m | 0.863 kg/m³ (70 % of sea level; −7.8 °C, 658 hPa) | VERIFIED | [S1][S2] | stable |
| K3 | Standard-atmosphere air density at 4,500 m | 0.777 kg/m³ (63 % of sea level; −14.2 °C, 577 hPa) | VERIFIED | [S1][S2] | stable |
| K4 | Standard-atmosphere air density at 5,500 m | 0.697 kg/m³ (57 % of sea level; −20.8 °C, 505 hPa) | VERIFIED | [S1] (computed; [S2] tabulates to 5,000 m: 0.74) | stable |
| K5 | Air density at 45 °C and sea-level pressure | ≈1.11 kg/m³ (−9 % vs standard); density altitude ≈1,000 m (≈1,260 m on a plain 200 m above sea level) | VERIFIED (computed from [S1] formula; concept [S3]) | [S1][S3] | stable |
| K6 | Ideal hover power rises as 1/√(density ratio); flight time falls as √(density ratio) | Hover power +10 / +19 / +26 / +33 %; flight time ×0.91 / 0.84 / 0.80 / 0.75 at 2,000 / 3,500 / 4,500 / 5,500 m (standard atmosphere) | VERIFIED (momentum theory) | [S4][S1] | stable |
| K7 | Measured power penalty at 4,500 m-equivalent, same 7 N thrust, 15 × 5-inch propeller | +40 % mechanical power vs sea level at 20 °C (ideal theory predicts +32 %) | VERIFIED (one lab study) | [S5] | 2020 |
| K8 | At a fixed throttle command, motors spin faster in thin air, so thrust falls less than density | Isolated 15-inch rotor at a 9,000 m-equivalent pressure: thrust up to 55 % of sea-level maximum while density was ~30 % | VERIFIED (one lab study) | [S5][S4] | 2020 |
| K9 | Forced-air cooling at the same temperature falls with altitude | Derating factor 0.89 at 2,000 m, 0.83 at 3,000 m, 0.81 at 3,500 m, 0.78 at 4,000 m; colder ambient air at altitude often compensates | PROBABLE | [S2]; mechanism confirmed [S6] | stable |
| K10 | DJI Avata 2 rated limits | Max take-off altitude 5,000 m; operating −10 to 40 °C; wind resistance 10.7 m/s (Level 5); ≈377 g | VERIFIED | [S8] | 2026-11 |
| K11 | DJI Neo and Neo 2 rated max take-off altitude | 2,000 m (Neo: −10 to 40 °C, 8 m/s wind; Neo 2: −10 to 40 °C, 10.7 m/s wind) | VERIFIED | [S11][S12] | 2026-11 |
| K12 | DJI Avata 360 rated limits | Max take-off altitude 4,500 m; −10 to 40 °C; 10.7 m/s; ≈455 g | VERIFIED | [S13] | 2026-11 |
| K13 | Upper operating temperature of common FPV video and control gear | 40 °C: DJI Goggles 3, Goggles N3, O4 Air Unit / O4 Pro, FPV Remote Controller 3 (all −10 to 40 °C); Walksnail Avatar HD Pro VTX −20 to 40 °C | VERIFIED | [S16][S66][S17][S8][S19] | 2026-11 |
| K14 | DJI altitude handling caution (Avata 2) | Above 3,000 m, reserve ≥20 m vertical and ≥25 m horizontal braking distance; attitude may become unstable when turning in Manual mode above 3,000 m | VERIFIED | [S9] | 2024 manual (file dated 2025-01) |
| K15 | DJI Avata 2 battery temperature rules | Charges only at 5–40 °C (ideal 22–28 °C); charging stops if cells exceed 55 °C; never store outside −10 to 45 °C; long-term storage 22–28 °C | VERIFIED | [S9][S10] | 2024–2025 |
| K16 | DJI Avata 2 cold-battery rules | Unusable below −10 °C; capacity "significantly reduced" from −10 to 5 °C; keep battery above 20 °C for best performance | VERIFIED | [S9] | 2024–2025 |
| K17 | Li-ion capacity in deep cold | A cell giving 100 % at 27 °C typically gives ~50 % at −18 °C; the loss recovers when warm | PROBABLE | [S20] | 2021 |
| K18 | Heat shortens lithium battery life | Cycle life −20 % at 30 °C, −40 % at 40 °C, about half at 45 °C, vs use at 20 °C | PROBABLE | [S20] | 2021 |
| K19 | Parked-car heating (sunny day) | Cabin rises ~1.8 °C per 5 min, ~22 °C in 60 min, 80 % of it in the first 30 min; cracked windows do not help; at 36.8 °C outside, cabins reached 51–67 °C within 15 min | VERIFIED | [S29] | 2005 (physics stable) |
| K20 | DJI O4 air units overheat on the ground | Standby before thermal protection, from cold start at 25 °C: 2.5 min (O4, O4 Wide), 20 min (O4 Pro) | VERIFIED | [S18] | 2026-06 |
| K21 | IMD heat-wave criteria and season | Plains: max ≥40 °C and departure ≥4.5 °C, or actual max ≥45 °C (severe ≥47 °C); March–June, peak in May; >45 °C mainly Rajasthan and Vidarbha | VERIFIED | [S31] | 2026-11 |
| K22 | IMD fog intensity classes (visibility) | Shallow <1,000 m; moderate <500 m; dense <200 m; very dense <50 m | VERIFIED | [S41] | 2021 SOP |
| K23 | Fog days at Delhi IGI Airport (1991–2021 average), visibility <1,000 m / dense <200 m | Nov 17 / 1; Dec 26 / 7; Jan 26.1 / 11.4; Feb 18.5 / 4.0 (Nov–Feb total 87.6 / 23.4 days) | VERIFIED | [S41] | 1991–2021 normals |
| K24 | IMD dust-storm classes | Light: gusts ≤40 km/h, visibility 500–1,000 m; moderate: 41–61 km/h, 200–500 m; severe: 62–87 km/h, 50–200 m; very severe: >87 km/h, <50 m | VERIFIED | [S41] | 2021 SOP |
| K25 | IMD thunderstorm classes by gust | Light <40 km/h (yellow); moderate 41–61 (orange); severe 62–87 (red); very severe >87 (red); the most severe thunderstorms come in the pre-monsoon season (March–May) | VERIFIED | [S41] | 2021 SOP |
| K26 | Normal monsoon dates (IMD) | Onset over Kerala ~1 June; whole country covered 8 July; withdrawal starts from north-west India ~17 September; ends ~15 October | VERIFIED | [S36][S38][S39] | 2025–2026 |
| K27 | 2026 monsoon dates | Kerala onset 4 June; whole country covered 9 July; withdrawal began 19 September (West Rajasthan); withdrawn from the whole country 15 October | VERIFIED | [S37][S38][S39] | 2026 |
| K28 | Cyclone climatology, North Indian Ocean | ~5 tropical cyclones a year; Bay of Bengal to Arabian Sea ≈ 4:1; main peak in November, second peak in May; severe storms in May–June and October–November | VERIFIED | [S32] | 2026-11 |
| K29 | Rain and fog barely weaken FPV radio links | At 5.5–6 GHz, 100 mm/h rain ≈ 0.8–1.1 dB/km; thick fog (0.5 g/m³, visibility ~50 m) ≈ 0.01–0.016 dB/km at 5.8 GHz; at 2.4 GHz both are negligible | VERIFIED (computed from ITU-R models) | [S50][S51] | stable |
| K30 | HIM-Drone-a-thon 2 (Wari La, Ladakh) figures | Claimed by the winning firm: launch at 15,675 ft (4,778 m), flew to 18,225 ft (5,555 m), 5.855 km round trip in 2 min 36 s, "close to 200 km/h", 8 m/s gusts, −5 °C conditions and 4 °C in flight | UNCERTAIN (self-reported claim; internal inconsistencies) | [S60] | post dated 2025-09-19 |

## 3. Detailed findings

### 3.1 What are air densities at 2,000, 3,500, 4,500 and 5,500 m and at 45 °C, and what does each do to thrust and flight time?

**The densities.** NASA's standard-atmosphere model gives temperature and pressure as smooth functions of height up to 11 km. Density then follows from the gas law, ρ = p / (R·T) [S1]. Using the standard constants (T = 288.15 − 0.0065·h K; p = 101,325·(T/288.15)^5.256 Pa), which match NASA's curve fit, the densities are:

- 2,000 m: 1.007 kg/m³
- 3,500 m: 0.863 kg/m³
- 4,500 m: 0.777 kg/m³
- 5,500 m: 0.697 kg/m³

Sea level is 1.225 kg/m³. NASA's own curve fit agrees within 0.2 %. An independent engineering table gives 1.01, 0.86, 0.78 and 0.74 kg/m³ at 2,000, 3,500, 4,500 and 5,000 m [S2].

Pilots call the result **density altitude**. It is the height in the standard atmosphere that has the same density as today's air. Temperature matters most: hot days raise density altitude, cold days lower it, and humidity has a minor effect [S3]. We computed that humid air is 1–1.4 % less dense, for example at 30 °C and 85 % relative humidity.

Real Indian days are far from "standard":

- **45 °C in the plains.** At sea-level pressure, 45 °C air is about 1.11 kg/m³, 9 % thinner than standard. That is a density altitude of about 1,000 m. On a plain about 200 m above sea level, it is ≈1.08 kg/m³, or ≈1,260 m. IMD declares a heat wave at an actual maximum of ≥45 °C, and such temperatures occur mainly over Rajasthan and Vidarbha in May [S31].
- **Leh on a summer afternoon.** Leh's district administration says summer temperatures rarely exceed 30 °C [S55]. At 3,500 m and 25 °C, air density is ≈0.77 kg/m³, a density altitude of about 4,600 m (about 4,750 m at 30 °C). The standard atmosphere expects −8 °C at that height, so a warm afternoon in a high valley adds roughly 1,100 m of "effective" altitude.
- **Ladakh's average elevation** is above 4,500 m, according to the UT's tourism department [S57].

**Why thin air costs power.** Momentum ("actuator disc") theory treats a rotor as a disc that accelerates air. Thrust is T = 2ρA·v², where v is the speed the disc gives the air. Ideal hover power is P = √(T³ / 2ρA) [S4]. So for the same weight (same T), hover power scales with 1/√ρ:

- 2,000 m: +10 %
- 3,500 m: +19 %
- 4,500 m: +26 %
- 5,500 m: +33 %

With a fixed amount of battery energy, ideal hover time scales with √ρ: ×0.91, 0.84, 0.80 and 0.75. Real propellers do worse than ideal. Small props work at low Reynolds numbers (a measure of how "thick" the air feels to a small blade), and lower density lowers it further.

In a climate chamber that can simulate altitude, the Politecnico di Torino/Eurac team measured a 15 × 5-inch rotor [S4][S5]:

- **Power:** it needed **40 % more mechanical power** to make the same 7 N of thrust at 4,500 m as at sea level, at 20 °C [S5]. Ideal theory predicts +32 % for that comparison, because both runs were at 20 °C.
- **Efficiency:** its thrust coefficient varied by about 16 % across the Reynolds range tested, and was lower in thinner and warmer air [S5].

A rough rule from this one test: the real penalty is about 1.2 times the ideal penalty. Treat it as an estimate.

**What happens to maximum thrust.** At a fixed throttle command, thinner air means less load on the blades, so the motor speeds up. At ~10 km-equivalent pressure, thrust fell about 60 % while density fell about 69 % [S4]. In the second study, an isolated rotor at 9,000 m-equivalent still made up to 55 % of its sea-level maximum thrust [S5]. That matches √(density ratio) = √0.30 ≈ 0.54 almost exactly.

NASA's low-pressure rotor tests confirm that, at a fixed rpm, thrust scales roughly with pressure, and therefore with density [S6]. So the best simple model for maximum thrust is the following:

- It lies between the density ratio σ (if the motor cannot spin any faster) and σ^⅓ (if it is limited by power).
- **√σ is a sensible central estimate:** about 0.91 at 2,000 m, 0.84 at 3,500 m, 0.80 at 4,500 m and 0.75 at 5,500 m.

**Worked example 1: flight time of a DJI Avata 2.** DJI rates the 377 g Avata 2 at about 23 min. That figure was measured at sea level, in still air, at 21.6 km/h [S8][S9]. Treat it as a best case. Scaling only for density gives the range in each row below.

| Altitude (standard day) | Ideal hover time | With ~1.2× real penalty | Plus a cold pack (assumed −15 % usable energy) |
|---|---|---|---|
| 2,000 m | 20.8 min | 20.4 min | 17.3 min |
| 3,500 m | 19.3 min | 18.6 min | 15.8 min |
| 4,500 m | 18.3 min | 17.5 min | 14.9 min |
| 5,500 m (above its 5,000 m rating) | 17.4 min | 16.4 min | 14.0 min |

The "cold pack" column is an illustration. DJI says only that capacity is "significantly reduced" between −10 and 5 °C [S9]. Forward flight suffers somewhat less than hover, because drag on the body also falls in thin air; the table is the worst case.

**Worked example 2: thrust margin.** Hover uses a share of the drone's maximum thrust equal to 1 ÷ (thrust-to-weight ratio). Take two illustrative quads, not measured ones:

- **A 5-inch freestyle quad with 8:1 thrust-to-weight** hovers on 12.5 % of its thrust at sea level. At 4,500 m (√σ ≈ 0.80) the ratio is ≈6.4:1 and hover takes ≈16 %. That is still a large reserve.
- **A heavy 3.5-inch cinewhoop carrying an action camera at 3:1** hovers on 33 %. At 4,500 m it becomes ≈2.4:1 and 42 %, and at 5,500 m ≈2.25:1 and 44 %.

The reserve for climbing, braking and fighting gusts shrinks noticeably. The heavy, slow, camera-carrying builds that scenic pilots like are the ones that suffer most. Expect the hover throttle shown on the on-screen display to rise. DJI also warns that braking distance grows with altitude [S9].

**Worked example 3: a 45 °C afternoon in the plains.** The air is 9–12 % thinner (σ ≈ 0.88–0.91). That costs about 5–7 % more hover power, about 5–6 % of flight time and about 5–6 % of maximum thrust. It feels like flying 1,000–1,400 m higher.

Thin air is not the real limit on such a day; temperature is. Every DJI goggle drone, goggle and air unit we checked is rated to 40 °C [S8][S11]–[S13][S16][S17][S66], and so is Walksnail's VTX [S19]. Warm cells deliver power well, but they age faster: Battery University puts cycle life at about half at 45 °C compared with 20 °C [S20].

**Worked example 4: cooling.** Motors, ESCs and video transmitters cool by convection. A low-pressure rotor test at NASA Ames found that convective cooling became less effective as chamber pressure fell, and motor temperatures reached about 66 °C (150 °F) [S6]. An electronics maker's derating table gives cooling at the same temperature as 0.89 of sea level at 2,000 m, 0.81 at 3,500 m and 0.78 at 4,000 m. It notes that colder outdoor air at altitude usually makes up the loss [S2].

A rough model, for illustration only, assumes that temperature rise ∝ power ÷ cooling. It uses the hover-power penalty at each day's density altitude (with the ~1.2× real-prop factor) and the derating table [S2], extrapolated beyond 4,000 m. Start from a motor that runs 40 °C above ambient in a gentle flight on a standard sea-level day:

- **30 °C day in the plains (~200 m):** ≈74 °C.
- **45 °C day in the plains:** ≈92 °C.
- **Leh at 25 °C (3,500 m; density altitude ≈4,600 m):** ≈96 °C (+32 % power, cooling ≈0.74).
- **Leh at 0 °C, early morning:** ≈63 °C.

A summer afternoon in a high valley can therefore be as hard on motors as a 45 °C day in the plains. Early mornings are kinder to both motors and batteries. Oscar Liang's motor-heat article gives a simple field check: if you cannot hold your fingers on the motor bell for more than a few seconds after landing, it is too hot [S26].

**Lab oddities at low pressure.** In the Torino chamber, the ESCs sometimes misbehaved at low pressure: one motor spun visibly slower than the others, and the ESCs needed recalibration. Motor phase wires also came unsoldered, which the authors attribute probably to cold and mechanical stress [S5]. These were lab conditions, but they are a reason to inspect solder joints and test-hover carefully on arrival at altitude.

**The extreme case as an analogy.** Mars's atmosphere is "99 % less dense" than Earth's. NASA's 1.8 kg Ingenuity helicopter therefore needed rotors about 1.2 m across, turning at about 2,400 rpm, "much larger and … much faster" than an Earth helicopter of the same mass [S7][S67]. Altitude is a mild version of the same problem.

### 3.2 Which setup changes help at altitude (props, packs, weight)?

1. **Check the rating first.** Rated take-off ceilings differ a lot between models:

   | Drone | Rated ceiling |
   |---|---|
   | DJI Neo, Neo 2 | 2,000 m [S11][S12] |
   | Avata 360 | 4,500 m [S13] |
   | Avata 2 | 5,000 m [S8] |

   Ladakh's average elevation is over 4,500 m [S57], and passes such as the Wari La event site are higher [S60]. Flying above the rated ceiling means flying where the maker has not validated the aircraft. DJI also writes that Avata 2 "performance … is limited" above 5,000 m [S9].

2. **Take weight off.** Weight is the cleanest lever, because hover power grows faster than weight: ideal power ∝ T^1.5 [S4]. DJI's own figures for the 249.9 g Mini 5 Pro show this [S14]:

   | Mini 5 Pro configuration | Rated ceiling |
   |---|---|
   | Standard battery | 6,000 m |
   | Heavier "Plus" battery | 4,500 m |
   | 360° propeller guard with integrated propellers | 2,000 m |

   We cite it only as an example of a rating. Importing drones is covered in the import topics. For FPV builds, the practical steps are to drop the action camera (use the air unit's recording), remove prop guards if the site allows, and avoid extra-capacity packs that push thrust-to-weight down.

3. **Change props, within the motor's limits.** Bigger or steeper props move more air per turn. DJI's Matrice 350 RTK shows the principle [S15]:

   - 5,000 m with its standard 2110s props at ≤7.4 kg.
   - 7,000 m with "2112 High-Altitude Low-Noise" props at ≤7.2 kg.

   For a similar loss of thrust (flying in rain), Oscar Liang suggests larger or higher-pitch props [S24]. He also warns that props that are too large or too steep overload motors and make them hot [S26]. So go up one pitch step, test-hover, then check motor temperature after 30–60 s. Matching KV, cell count and prop size belongs to motors-props-escs.

4. **Packs.** Keep them warm, because cold air and cold packs come together (§3.3). Bring more packs rather than bigger ones. Plan to land at a higher voltage and with more reserve, because sag is worse when packs are cold and current is higher [S22].

5. **Fly differently.** Make the first flight a gentle hover close by. Leave more room to brake, because DJI recommends ≥20 m vertical and ≥25 m horizontal above 3,000 m [S9]. Expect softer "punch".

6. **Mind the electronics.** Re-check solder joints and motor smoothness on arrival [S5]. Take off promptly once a DJI O4 unit is powered, because it limits itself on the ground [S18].

7. **New in 2026.** Betaflight's 2026.6 app adds a Preflight tab that shows weather, Kp index, **density altitude**, fog probability and elevation for your location [S62]. Its airspace section uses FAA, EUROCONTROL or OpenAIP data and does not mention India's Digital Sky. The legal airspace check is covered in the law topics.

We found no sourced guidance on whether Betaflight PID tuning needs changing at altitude (see §10).

### 3.3 How do LiPos behave below 10 °C and above 40 °C, and how hot do parked cars get?

*Why* batteries behave this way (chemistry) belongs to batteries-energy-flight-time. This section covers what to do in the field.

**Below 10 °C.** Cold raises a pack's internal resistance. The voltage sags more under load and the usable capacity falls; at about −18 °C a typical cell gives about half the capacity it gives at 27 °C [S20]. Oscar Liang flew one course repeatedly at about 10 °C. The pack delivered less power at first, improved as current warmed it, then faded as it emptied [S22].

DJI's Avata 2 rules [S9]:

- Do not use the battery below −10 °C.
- Expect "significantly reduced" capacity between −10 and 5 °C.
- Fully charge before take-off.
- Hover for a while to warm the battery.
- Land at the first low-voltage warning.
- Keep the battery above 20 °C for best performance.
- Cold also reduces wind resistance.

Cold-weather practice from DJI [S9][S10] and Oscar Liang [S22][S23]:

- Keep packs at room temperature until the session. Never leave them overnight in a car or garage. In Leh, winter nights can plunge to about −30 °C by one district page [S55]. UNCERTAIN: another district page gives a range down to about −20.5 °C [S69], so plan for −20 °C or colder.
- At the field, carry spare packs in an insulated bag or an inside pocket. Cover the connectors and keep keys away.
- A heated battery case works; Oscar Liang's review unit is adjustable from 30 to 60 °C. He calls about 30–35 °C ideal and would not heat LiPos to 60 °C [S23].
- Keep the first minute gentle, avoid full-throttle punch-outs until the voltage holds, and land earlier than in summer [S22].
- Never charge a cold LiPo. Below freezing, lithium plating damages cells; let packs warm first [S21][S22]. DJI packs only charge at 5–40 °C [S9].
- Plastics turn brittle in the cold. Nylon prop nuts, TPU mounts and adhesive pads lose grip, so inspect before flying [S22].

**Above 40 °C.** Warm cells deliver power well but age fast. Compared with use at 20 °C, cycle life falls about 40 % at 40 °C and about half at 45 °C [S20].

DJI's rules [S9][S10]:

- Use batteries only between −10 and 40 °C, warning that "high temperatures can cause an explosion or fire".
- Do not charge straight after a flight.
- Charge only at 5–40 °C; the ideal is 22–28 °C. Charging stops if cells exceed 55 °C.
- Never store outside −10 to 45 °C.
- Do not leave batteries in direct sunlight, near heat sources, or "inside a vehicle on a hot day".

**Parked cars.** In a classic study of parked cars in sunny weather [S29]:

- Cabin temperature rose on average 3.2 °F (≈1.8 °C) every 5 minutes, regardless of outside temperature.
- 80 % of the rise came in the first 30 minutes, about 22 °C (40 °F) over an hour.
- Even at 22 °C outside, the cabin reached 47 °C.
- Cracking the windows did not help.
- In an earlier study the paper cites, the cabin reached 51–67 °C within 15 minutes at 36.8 °C outside [S29].
- Dark dashboards, steering wheels and seats are hotter still, often 82 to over 93 °C (180 to over 200 °F) [S30].

We know of no Indian measurement (see §10). By extrapolation, though, a car parked in the sun on a 40–45 °C day in Rajasthan or Delhi should reach about 60–70 °C inside within an hour, and dashboards and boots should run hotter. That is beyond DJI's 45 °C storage limit and its 55 °C charge cut-off, and near the 60 °C upper discharge limit for lithium-ion cells [S21].

**Field practice for heat (India summer).** Each item comes from the sources cited; the timing advice combines them.

- Fly early morning or late afternoon. Convective turbulence peaks on warm afternoons [S3], and gear is more likely to stay within its 40 °C ratings [S8][S16][S17].
- Keep packs, goggles and phone in the shade in an insulated bag. Keep goggle lenses out of direct sun to avoid screen burns [S10].
- Do not cool packs with ice in humid weather. Taking packs below the dew point (about 26–27 °C on a muggy coastal day, §3.5) makes them sweat when they come out. This is our inference from dew-point physics [S3][S53].
- Power up air units only when ready to launch. A DJI O4 lasts about 2.5 min idle from a 25 °C cold start, the O4 Pro about 20 min, before thermal protection cuts in. It enters low-power mode on the ground, and in the air recording stops and quality is reduced if it overheats [S18]. Mount air units in the prop wash, and never in an enclosed space [S18].
- After a flight, let packs cool to near room temperature in the shade before charging [S9][S10]. Never leave gear in a parked car [S10].

### 3.4 How much wind can each class handle, and how should gusts be read in a forecast?

**Manufacturer ratings.** DJI rates its small goggle drones as follows:

| Drone | Rated wind resistance |
|---|---|
| Neo (135 g) | 8 m/s, Level 4 [S12] |
| Neo 2 (151–160 g) | 10.7 m/s, Level 5 [S11] |
| Avata 2 (377 g) | 10.7 m/s, Level 5 [S8] |
| Avata 360 (455 g) | 10.7 m/s, Level 5 [S13] |
| Mini 5 Pro camera drone | 12 m/s [S14] |

On IMD's Beaufort table, 10.7 m/s (38.5 km/h) is the top of Force 5 (31–39 km/h) and 8 m/s (28.8 km/h) is the top of Force 4 (20–30 km/h) [S41].

A rating is the most the drone can resist, not a comfortable flying wind. DJI itself says the aircraft "may not be able to return to the Home Point when the wind speed is too high". It adds that cold batteries reduce wind resistance, and that the attitude may become unstable when turning in Manual mode if the wind exceeds 7.9 m/s [S9].

**Headway arithmetic.** Ground speed into the wind = airspeed − wind.

- A Neo 2 in Normal mode (8 m/s) facing a 10 m/s gust goes backwards at 2 m/s. In Sport mode (12 m/s) it makes only 2 m/s, so 100 m takes 50 s [S11].
- Avata 2 speeds are 8 m/s (Normal), 16 m/s (Sport) and 27 m/s (Manual) [S8]. Avata 360 speeds are 6 m/s (Cine), 12–16 m/s (Normal) and 18 m/s (Sport) [S13].

**FPV classes.** Makers rarely publish wind ratings for FPV quads. Oscar Liang's qualitative guidance:

- **Tiny whoops:** 65 mm whoops are for indoors, and 75 mm suits outdoors "especially in calm weather" [S27].
- **Cinewhoops:** larger ones "handle wind better" and give smoother footage [S28].

5-inch and 7-inch freestyle and long-range quads fly far faster than any wind a beginner should face. In our assessment, their real limits are turbulence near terrain [S3], gusts and the pilot's skill.

Our suggested learning limits, which are a synthesis and **not a manufacturer rating**, appear in §4 Table E.

**Reading a forecast (what the numbers mean).**

- **Mean wind at 10 m.** Forecast surface wind refers to a standard 10 m height; IMD's marine forecasts, for example, are built on model "10M wind" [S41]. Friction with the ground slows wind near the surface, and the effect fades with height over the lowest few thousand feet [S3]. So the wind at 50–120 m is usually stronger than the forecast number, and stronger again on ridges and passes.
- **Gusts.** The aviation definition of a gust is a fluctuation of 10 knots (≈5 m/s) or more between peaks and lulls [S3]. **Plan around the gust figure, not the mean.** For example, "15 km/h, gusting 35 km/h" means peaks of ≈9.7 m/s. That is at the rated limit of a Neo 2 or Avata 2, so it is a no-go for a beginner.
- **Pressure levels in the mountains.** Global apps show wind at pressure levels. In the standard atmosphere, 850 hPa ≈ 1,460 m, 700 hPa ≈ 3,010 m, 600 hPa ≈ 4,210 m and 500 hPa ≈ 5,570 m (our computation from [S1]). At Leh, choose the level nearest your launch height; "950 hPa" is underground there. Windy's forecast service offers wind and gusts at these levels [S63].
- **Thunderstorm gusts.** IMD's thunderstorm classes run from <40 km/h to more than 87 km/h of gusts [S41]. That range covers and exceeds every small drone's rating, so land and pack up when a storm builds.

**Mountain wind patterns.** These follow the US FAA's Aviation Weather Handbook (2026) [S3].

- **By day:** sun-warmed slopes draw air up the valley (valley breeze).
- **At night:** cooled slopes drain air down into the valley (mountain breeze).
- **Thermals:** convective turbulence is strongest on warm summer afternoons with light winds, and barren sand or rock heats most. That describes Ladakh's and Rajasthan's ground.
- **Ridges:** wind flowing over or around ridges makes mechanical turbulence and lee eddies. With winds of 20 knots (≈10 m/s) or more at ridge level, expect moderate or worse turbulence, strong up- and downdrafts and "rotor" zones, made worse by high density altitude.
- **Seasons:** the most severe mountain-wind events come from late autumn to early spring, when large-scale winds are strongest. In other months, thunderstorm outflows are the main hazard.

Practical consequence: in the Himalaya, fly in the calm early morning, stay on the upwind side of ridges and expect gusts to build from late morning. IMD's daily Mountain Weather Bulletin flags gusty winds by region; on 15 November 2026 it warned of 30–40 km/h gusts with a western disturbance [S44]. Terrain technique and links are covered in mountain-and-long-range-flying.

**Coastal wind patterns.**

- **Sea breeze:** on sunny days, cooler sea air pushes inland under the rising warm air over land [S52][S3]. Its front can drop temperatures by 8–11 °C and set off thunderstorms [S52].
- **Land breeze:** at night and in the early morning the flow reverses. It is weaker than the sea breeze [S3][S52].
- **Monsoon:** IMD flags "squally weather" at ports, meaning squalls or persistent gusty winds of at least 20 knots mean speed. It comes with low-pressure systems or with the onset and strengthening of the monsoon. Fishermen are warned not to go to sea when mean winds exceed 45 km/h [S41].
- **Cyclones:** cyclone seasons are covered in §3.6.

So the calmest coastal flying is at dawn, outside the monsoon and outside cyclone watches.

### 3.5 How should gear be protected from humidity, condensation, dust and salt?

**The manufacturer baseline.** DJI's Avata 2 documents [S9][S10] say:

- Operate in a dry environment.
- Do not use the aircraft, goggles, battery or charger near dust, sandstorms, salt spray or fungus.
- Do not use the charger in humid environments.
- Avoid dust and sand on the gimbal "especially in the gimbal motors".
- Do not fly in rain, snow, fog, hail or lightning.
- Store the aircraft, goggles and camera dry, away from humid and dusty places.
- Store goggles at room temperature to protect the lenses from heat and humidity.

Very little FPV gear carries an ingress-protection (IP) rating. DJI lists none for the Avata 2, Neo 2 or Avata 360 [S8][S11][S13]. Its enterprise Matrice 350 is IP55, and DJI notes even that rating degrades with wear [S15].

**Condensation: the Indian twist.** Condensation forms when a surface is colder than the air's dew point [S3]. Using the US National Weather Service formula [S53], typical dew points are:

- **Monsoon day at 30 °C and 85 % humidity:** ≈27 °C.
- **Kerala at 28 °C and 90 %:** ≈26 °C.
- **Air-conditioned room at 22 °C:** ≈14 °C.
- **Dry May afternoon in Delhi (40 °C, 25 %):** ≈16 °C.

In cold climates, condensation bites when cold gear comes indoors. Oscar Liang's fix is to seal the cold drone, radio and goggles in a bag outdoors and open it only after the contents reach room temperature [S22]. In coastal or monsoon India the same physics runs in reverse. A drone, camera or goggles carried from a 22 °C air-conditioned hotel room or car into 30 °C, 85 % air sit below the ≈27 °C dew point, so lenses fog and boards get damp until the gear warms past it.

What to do (our inference from the same physics):

- Bag the gear before leaving the cold room and let it warm up sealed.
- Or switch off the car's air conditioning for the last stretch.
- Never fly with fogged lenses or a fogged camera [S22].
- DJI goggles have a defog setting [S9].
- The sealed-bag trick is for **dry** gear only. Wet gear must be dried first [S22].

**Monsoon storage.**

- Store dry, as DJI requires [S9].
- For a target, the US EPA advises keeping indoor humidity below 60 % (ideally 30–50 %) to stop mould [S54]. We apply that, as an analogy, to the optics in goggles and cameras.
- In practice: an airtight box with desiccant, or a dry cabinet for a larger kit.
- Dry gear completely before boxing it, because trapped moisture corrodes.

Charging and storing LiPos through the monsoon is covered in charging-and-lipo-safety-india.

**Conformal coating.** This is a thin silicone or acrylic film brushed onto circuit boards so that dampness from wet grass, dew, light drizzle or humid storage cannot short exposed joints. Silicone is preferred because video transmitters get hot enough to soften acrylic. Oscar Liang's method [S24]:

- Use a brush, not a spray; spray reaches connectors and buttons.
- Coat only after the build is tested.
- Clean the board with isopropyl alcohol first.
- Plug in the connectors before coating.
- Use a coating with a UV tracer and check coverage with a UV torch.
- Apply one or two coats and let them dry overnight.
- Ventilate well, because the fumes are harmful.

**Do not coat** [S24]:

- the flight controller's boot button, USB port and **barometer**;
- the camera's image sensor;
- the VTX channel button;
- the receiver's bind button.

Two caveats:

- Coating does not make a quad waterproof; plugs and buttons stay exposed [S24].
- One commenter on Oscar Liang's article reports that coated ESCs were twice refused under warranty (community report, Tier C) [S24].

For dry-season beginners, coating is optional. For monsoon, coastal or snow flying, it is worth learning [S22].

**Rain.** DJI drones should not fly in rain [S9][S10]. For coated FPV quads, Oscar Liang lists the costs: water on the lens and fogging goggles, less thrust, possible signal problems and gusty control. Dry the quad immediately afterwards, because wet electronics corrode [S24]. Recovering a quad that fell in water belongs to crashes-maintenance-repair.

**Dust and "magnetic sand".**

- **Why motors attract grit.** FPV motors use strong neodymium magnets, N52 grade in some popular models. Motors with an open base collect dirt inside the bell more easily, though they are also easier to clean [S25]. DJI warns specifically about sand in gimbal motors [S9].
- **India's black sands.** Kerala's Chavara coast has heavy-mineral beach sands along a 23 km belt between Neendakara and Kayamkulam, rich in ilmenite, rutile, zircon and sillimanite [S58]. Ilmenite is an iron–titanium mineral (FeTiO₃) carrying 10–20 % FeO and 12–27 % Fe₂O₃ [S59].
- **What we infer.** Iron-bearing grains on such beaches can be drawn to the magnets and jam or scratch a motor. This is an inference from the physics; we found no FPV-specific test.
- **Practice:** launch and land from a pad, not loose sand [S22]. Keep away from dust devils and sandstorms [S9]. Inspect and clean motors after beach or desert sessions; the cleaning procedure is in crashes-maintenance-repair.

**Salt.** Salt spray is on DJI's "do not use near" list [S9]. Near the surf in Goa, Konkan, Kerala or the Andamans, coat the boards and wipe the airframe down after the session. Keep connectors capped. Store the gear dry. Oscar Liang warns that drones left wet "could cause corrosion over time"; for water landings he advises rinsing electronics with distilled water and drying them for at least a day [S24].

### 3.6 Which months suit flying in each Indian region?

**IMD's seasons:**

- **Winter:** January–February. It is the coldest period for north India (December–January), with cold north-westerly winds from the Himalaya [S42].
- **Pre-monsoon:** March–May. It brings heat waves (March–June, peak in May) [S31] and the year's most severe thunderstorms. Thunderstorms with dust storms occur mostly over north-west India, and intense, frequent thunderstorms over East and Northeast India [S41].
- **South-west monsoon:** June–September.
- **Post-monsoon:** October–December. It brings substantial rain to South Peninsular India [S40].

**Monsoon dates.** The monsoon normally reaches Kerala around 1 June and covers the whole country by **8 July**. It starts withdrawing from west Rajasthan around 17 September and leaves the country around 15 October [S36][S38][S39].

IMD's own onset web page still says the monsoon covers the country "around 15th July" [S35]. IMD's 2025 report and 2026 press releases use 8 July [S36][S38]. Use 8 July.

The 2026 season ran:

| Event | 2026 date | Normal date |
|---|---|---|
| Onset over Kerala | 4 June | ~1 June |
| Whole country covered | 9 July | 8 July |
| Withdrawal begins (west Rajasthan) | 19 September | ~17 September |
| Withdrawn from the whole country | 15 October | ~15 October |

[S37][S38][S39]

**Cyclones.** The Bay of Bengal produces about four times as many cyclones as the Arabian Sea [S32]:

- The main peak is in November and the second in May.
- The most severe storms come in May–June and October–November.
- Andhra Pradesh sees the most severe cyclonic storms and Odisha the most cyclones. On the west coast, Gujarat is the most vulnerable.

On 15 November 2026 IMD had a depression over the Bay with a pre-cyclone watch for Andhra Pradesh and south Odisha [S34]. On 31 October it reported "very strong El Niño conditions" and expected below-normal November rain over the South Peninsula [S40].

**Fog.** IMD's fog chapter [S41]:

- The north Indian plains are "one of the most fog-prone areas in the world". Fog is densest from mid-December to the first week of February.
- Fog also affects Bihar, Assam and Meghalaya, and the coasts of Odisha and West Bengal on some nights.
- Hill stations get hill fog.
- The plains of Maharashtra and Gujarat, most of South India and central India rarely see dense fog.
- West Rajasthan has fewer dense-fog days.

**Ladakh.** It lies in the rain shadow and is "devoid of monsoon"; May–September is the ideal trekking season [S56]. Even so, a cloudburst hit Leh on 6 August 2010 [S41].

From these sources we built the region-by-month calendar in §4 Table D. It is a synthesis of climatology, not an official IMD product. Weather varies year to year, so always check the forecast for your actual day (§3.8).

### 3.7 How do north-Indian winter smog and fog and pre-monsoon dust storms affect visibility, video links, footage and the pilot's health, by region and month?

**Visibility, and so seeing the drone.**

*Fog.* IMD defines fog as suspended droplets, with humidity above 75 %, that cut visibility below 1,000 m. It grades fog as shallow (<1,000 m), moderate (<500 m), dense (<200 m) and very dense (<50 m) [S41]. At Delhi's IGI Airport, fog averages 17 days in November, 26 in December, 26 in January and 18.5 in February. Dense fog averages 1, 7, 11 and 4 days in those months, and very dense fog 0.5, 5, 8 and 2 days [S41]. Across north-west India, IITM counts about 48 fog days a year, mostly December–February [S48].

Large-scale fog in the Indo-Gangetic plain often lasts from evening to late morning for days on end. It lifts only partly by afternoon, and long "episodic fog/smog" spells of 10–30 days have occurred [S41]. Delhi, being more polluted, records more fog days than other plains airports [S41].

*Smog.* By our synthesis, smog's season runs from about October–November into January. On 15 November 2026 at 10:00 IST, Delhi's AQI was 349, "Very Poor" (GRAP stage 2) [S47]. IITM's system models dust from dust storms and smoke from stubble burning, and tracks fire counts over northern India [S48][S47]. IMD describes mid-December to January spells as "episodic fog/smog" [S41]. We did not retrieve month-by-month AQI statistics (see §10).

*Dust storms.* These mostly hit north-west India in the pre-monsoon months. IMD grades them partly by visibility: 500–1,000 m (light), 200–500 m (moderate), 50–200 m (severe) and <50 m (very severe), with gusts from ≤40 km/h to >87 km/h [S41].

*Why the reported visibility overstates what you can see.* "Visibility" is the distance at which an observer can see fixed landmarks [S41]. A drone is far smaller than a landmark.

- **Geometry.** A 5-inch quad is about 0.25–0.3 m across. At 300 m it subtends about 1 milliradian, like a 0.7 mm dot held at arm's length.
- **Research.** Pilots in aircraft found small drones hard to spot even in clear weather [S65].

You will therefore lose sight of a drone well before the reported visibility distance. In dense fog (<200 m) the binding limit becomes your own eyes, so keep the drone close. DJI's Avata 2 manual draws a hard line: "DO NOT fly when it is rainy, smoggy, or the visibility is lower than 100 m" [S9]. Fog can also wet the gimbal and make it fail temporarily [S9].

Note: India's legal visual-line-of-sight duty is covered in india-fpv-goggles-vlos-legality.

**Video and control links.** Fog, smog and rain barely affect 2.4 GHz and 5.8 GHz links over FPV distances:

- **Fog.** ITU-R's model treats fog as typically 0.05 g/m³ of water for medium fog (visibility ~300 m) and 0.5 g/m³ for thick fog (~50 m) [S51]. At 5.8 GHz that gives only about 0.01–0.016 dB/km in thick fog (our computation from [S51]).
- **Rain.** ITU-R's rain model gives about 0.25–0.35 dB/km at 50 mm/h and 0.8–1.1 dB/km at 100 mm/h for 5.5–6 GHz. At 2.5 GHz it is negligible (our computation from [S50]).
- **Dust.** We found no measured source for dust. Dry dust is expected to matter even less than fog droplets (inference; §10).

So a worse picture in the goggles in fog is not the radio. The real effects are the camera's view, moisture or dust on antennas, lenses and boards, and ordinary range limits.

**Footage.** Haze and smog flatten contrast and colour. Fog wets the lens and gimbal [S9]. Dust storms coat lenses and sensors, and DJI says to keep vision sensors clean [S9].

The clearest air usually comes after rain. For north India, that means the post-monsoon weeks of October and early November, before stubble-smoke and winter-fog season, and again in February–March. We could not tie this timing to a single quantitative source (§10).

**The pilot's health.** IITM's AQI bands [S47]:

- **Very Poor (301–400):** "everyone may experience more serious health effects".
- **Severe (401–500):** "health warnings of emergency conditions".

IMD notes that long spells of dense fog harm the health of old people and children, and can keep daytime highs near 10–15 °C for weeks [S41]. Heat waves (IMD criteria in §2) overlap the dust-storm months [S31]. Go/no-go thresholds for AQI and heat illness are set in flight-safety-checklists. Here we only map when and where each hazard occurs (§4 Table F).

### 3.8 Forecast tools usable in India (IMD and others)

India's official forecast tools are strong and free. All the tools below were opened on 15 November 2026; full details are in §4 Table G.

**Official Indian tools:**

- **Mausam app** (IMD) [S46].
- **Mausamgram:** hourly point forecasts with wind in m/s for any location or gram panchayat [S45].
- **District nowcasts and warnings:** nowcasts every three hours, valid for up to about six hours [S41][S33].
- **Radar and satellite pages** [S34].
- **Mountain Weather Bulletin** [S44].
- **Tourism, Highway and Pilgrimage forecasts** [S34].
- **Fog guidance** [S43].
- **AIRWISE-Delhi** air-quality system [S47][S48].
- **NDMA's Sachet alert portal** [S49].
- **Damini lightning app:** listed by IMD, but its Play Store link returned "not found" (§10) [S34].

**Other tools:**

- **Windy:** gusts and wind at pressure levels [S63].
- **meteoblue** [S64].
- **Betaflight's Preflight tab** [S62].

A simple routine (our suggestion):

1. **The day before:** check Mausamgram and a model app at the pressure level nearest your launch height.
2. **The morning of the flight:** check IMD district warnings and nowcasts. In the Himalaya add the Mountain Weather Bulletin; in north-Indian winter add the AQI and fog forecasts.
3. **On site:** land and leave if a thunderstorm nowcast appears, thunder is heard, or gusts approach half your drone's rating (§4 Table E).

### 3.9 The Wari La HIM-Drone-a-thon figures: claims, not tests

The Indian firm InsideFPV says it won "HIM-Drone-a-thon 2", run by the Indian Army with FICCI at Wari La, Ladakh [S60]. Its post claims:

- launch at 15,675 ft (4,778 m) and flight to an "operational altitude" of 18,225 ft (5,555 m);
- a 5.855 km round trip in 2 min 36 s, taking first place;
- top speed "close to 200 km/h";
- 8 m/s gusts;
- "minus five degrees with heavy snowfall at times", but 4 °C "during flight".

Problems with these figures:

- The figures are self-reported in a promotional post.
- The post calls the venue "15,600 feet", yet gives a higher launch altitude.
- It gives two temperatures.
- It names no event date.
- We could not open an Army or PIB record of the event (§10).

**Physics check.** The figures are plausible. At 5,555 m and 4 °C, air density is ≈0.63 kg/m³ (σ ≈ 0.51), a density altitude of ≈6,400 m. Ideal hover power is about 39 % higher than at sea level, and maximum thrust is perhaps 70–75 % of sea level. A racing quad with a high thrust-to-weight ratio keeps plenty of margin. The average speed implied is 5,855 m ÷ 156 s ≈ 37.5 m/s ≈ 135 km/h, which fits a "close to 200 km/h" top speed. The 777 m climb, and therefore the flight to 18,225 ft, was a military trial; India's hobby rules (height limits and line of sight) are covered in the law topics.

**A related 2026 claim.** The Week reported on 7 October 2026 that the Indian Army is acquiring 225 FPV drones from Gurugram-based Aerodrone Robotics. They were "successfully tested at altitudes of up to 17,500 feet" (≈5,334 m), and no performance data were published [S61].

Together these show that FPV quads can fly above 5,000 m. They do not tell a hobbyist anything about flight times or margins.

## 4. Data tables

**Table A: Air density and its effects (standard atmosphere unless stated; our computation from [S1], cross-checked with [S2]; scaling from [S4][S5])**

| Condition | Air density (kg/m³) | Density ratio σ | Density altitude | Ideal hover power | Ideal flight time | Max thrust (range σ … σ^⅓; central √σ) |
|---|---|---|---|---|---|---|
| Sea level, 15 °C | 1.225 | 1.00 | 0 m | ×1.00 | ×1.00 | 1.00 |
| Sea level, 45 °C | 1.110 | 0.91 | ≈1,020 m | ×1.05 | ×0.95 | 0.91 … 0.97 (0.95) |
| Plain at ~200 m, 45 °C | 1.083 | 0.88 | ≈1,260 m | ×1.06 | ×0.94 | 0.88 … 0.96 (0.94) |
| 2,000 m | 1.007 | 0.82 | 2,000 m | ×1.10 | ×0.91 | 0.82 … 0.94 (0.91) |
| 2,000 m, 30 °C | 0.914 | 0.75 | ≈2,950 m | ×1.16 | ×0.86 | 0.75 … 0.91 (0.86) |
| 3,500 m | 0.863 | 0.70 | 3,500 m | ×1.19 | ×0.84 | 0.70 … 0.89 (0.84) |
| 3,500 m, 0 °C (cold morning) | 0.839 | 0.69 | ≈3,780 m | ×1.21 | ×0.83 | 0.69 … 0.88 (0.83) |
| 3,500 m, 25 °C (summer afternoon) | 0.768 | 0.63 | ≈4,600 m | ×1.26 | ×0.79 | 0.63 … 0.86 (0.79) |
| 4,500 m | 0.777 | 0.63 | 4,500 m | ×1.26 | ×0.80 | 0.63 … 0.86 (0.80) |
| 4,500 m, 10 °C | 0.710 | 0.58 | ≈5,330 m | ×1.31 | ×0.76 | 0.58 … 0.83 (0.76) |
| 5,500 m | 0.697 | 0.57 | 5,500 m | ×1.33 | ×0.75 | 0.57 … 0.83 (0.75) |
| 5,555 m, 4 °C (Wari La claim) | 0.630 | 0.51 | ≈6,410 m | ×1.39 | ×0.72 | 0.51 … 0.80 (0.72) |

*Real propellers: add roughly 1.2× to the hover-power increase. That factor comes from one 15-inch prop test at 4,500 m, where the measured increase was +40 % against +32 % ideal [S5]. Humidity lowers density by a further ~1–1.4 % (our computation).*

**Table B: Rated environmental limits of scenic and FPV platforms (manufacturer data, as of 2026-11)**

| Product | Mass | Max take-off altitude | Operating temperature | Rated wind resistance | Notes | Source |
|---|---|---|---|---|---|---|
| DJI Avata 2 | ≈377 g | 5,000 m | −10 to 40 °C | 10.7 m/s (Level 5) | 31.7 Wh pack; 23 min rated; battery charges 5–40 °C | [S8] |
| DJI Avata 360 | ≈455 g | 4,500 m | −10 to 40 °C | 10.7 m/s | ≥38.67 Wh; 23 min rated | [S13] |
| DJI Neo 2 | 151 / 160 g | **2,000 m** | −10 to 40 °C | 10.7 m/s | 11.5 Wh; 19 min rated | [S11] |
| DJI Neo | ≈135 g | **2,000 m** | −10 to 40 °C | 8 m/s (Level 4) | 10.5 Wh; 18 min rated | [S12] |
| DJI Mini 5 Pro (camera drone; import rules elsewhere) | 249.9 g | 6,000 m (standard battery); 4,500 m (Plus battery); 2,000 m (360° prop guard) | −10 to 40 °C | 12 m/s | Shows how weight and guards cut the ceiling | [S14] |
| DJI Matrice 350 RTK (enterprise, for comparison) | — | 5,000 m (standard props); 7,000 m (high-altitude props) | −20 to 50 °C | — | IP55 | [S15] |
| DJI Goggles 3 / Goggles N3 | 470 g / 536 g | — | −10 to 40 °C | — | — | [S16][S66] |
| DJI O4 Air Unit / O4 Air Unit Pro | 8.2 g / 32 g with camera | — | −10 to 40 °C | — | Ground standby 2.5 / 20 min at 25 °C | [S17][S18] |
| DJI FPV Remote Controller 3 | — | — | −10 to 40 °C | — | — | [S8] |
| Walksnail Avatar HD Pro VTX kit | 17.6 g | — | −20 to 40 °C | — | — | [S19] |

**Table C: IMD categories worth knowing [S41][S31][S42]**

| Phenomenon | Categories |
|---|---|
| Fog (visibility) | Shallow <1,000 m; moderate <500 m; dense <200 m; very dense <50 m |
| Dust storm | Light: ≤40 km/h gusts, 500–1,000 m visibility (yellow); moderate: 41–61 km/h, 200–500 m (orange); severe: 62–87 km/h, 50–200 m (red); very severe: >87 km/h, <50 m (red) |
| Thunderstorm (gusts) | Light <40 km/h (yellow); moderate 41–61 (orange); severe 62–87 (red); very severe >87 (red); hail (red) |
| Beaufort (IMD sea-state table) | Force 4: 11–16 kt (20–30 km/h); Force 5: 17–21 kt (31–39 km/h); Force 6: 22–27 kt (41–50 km/h); Force 7: 28–33 kt (52–61 km/h) |
| Heat wave (plains) | Max ≥40 °C and departure 4.5–6.4 °C (heat wave) or >6.4 °C (severe); or actual max ≥45 °C (heat wave) / ≥47 °C (severe) |
| Cold wave (plains) | Min ≤10 °C and departure −4.5 to −6.4 °C (severe below −6.4 °C); or actual min ≤4 °C (cold wave) / ≤2 °C (severe) |
| Warnings | Four levels: no warning, Watch ("be updated"), Alert ("be prepared"), Warning ("take action"). Thunderstorm warnings are colour-coded green → yellow → orange → red |

**Table D: Region-by-month flying calendar for weather (our synthesis of IMD climatology and the cited sources; verify against forecasts)**

Key: ✅ generally good · ⚠️ possible with care · ❌ poor or avoid for beginners. Hazard letters: H heat (≥40 °C common) · D dust storm or dust haze · T thunderstorms or squalls · R monsoon rain · C cyclone risk · F fog · S smog · K cold or snow (≤0 °C) · W wind.

| Region | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ladakh, trans-Himalayan cold desert (average elevation 4,500 m+) [S55][S56][S57][S41] | ❌K | ❌K | ⚠️K | ⚠️K W | ✅ | ✅ | ✅ (rare cloudburst) | ✅/⚠️R | ✅ | ⚠️K | ❌K | ❌K |
| Himalayan hill states, mid-altitude hill areas (J&K valley, Himachal, Uttarakhand, Sikkim, Darjeeling) [S42][S44][S36][S41] | ⚠️K | ⚠️K | ⚠️T | ✅/⚠️T | ✅/⚠️T | ⚠️R | ❌R | ❌R | ⚠️R | ✅ | ✅ (cold) | ⚠️K |
| North Indian plains (Punjab, Haryana, Delhi, UP, Bihar) [S31][S41][S47][S42] | ❌F S K | ⚠️F | ✅/⚠️T | ⚠️H D | ❌H D T | ❌H D → R | ⚠️R | ⚠️R | ⚠️R | ✅/⚠️S | ⚠️/❌S F | ❌F S K |
| Thar, Rajasthan and Kutch [S31][S41][S32][S39] | ✅ | ✅ | ✅/⚠️H | ⚠️H D | ❌H D | ❌H D (Kutch: C) | ⚠️R | ⚠️R | ✅/⚠️ | ✅ | ✅ | ✅ |
| Central India and Deccan (MP, Vidarbha, Telangana, interior Maharashtra and Karnataka) [S31][S41] | ✅ | ✅ | ⚠️H | ⚠️H T | ❌H | ⚠️R | ⚠️R | ⚠️R | ⚠️R | ✅ | ✅ | ✅ |
| West coast and Western Ghats (Konkan, Goa, coastal Karnataka, Kerala; Sahyadri, Coorg, Munnar) [S33][S36][S41][S32][S40] | ✅ | ✅ | ✅ | ⚠️T | ⚠️T C | ❌R W | ❌R | ❌R | ⚠️R | ⚠️R | ✅/⚠️R | ✅ |
| East coast (Odisha, coastal Andhra, Tamil Nadu) [S32][S40][S31] | ✅ | ✅ | ✅/⚠️H | ⚠️H T | ❌H C | ⚠️R | ⚠️R | ⚠️R | ⚠️R | ⚠️R C | ❌C R | ⚠️R C |
| East and Northeast (West Bengal, Assam, Meghalaya, Arunachal foothills) [S41][S37][S32] | ⚠️F | ✅ | ⚠️T | ⚠️T | ❌T (coast: C) | ❌R | ❌R | ❌R | ⚠️R | ✅ (coast: C) | ✅ (coast: C) | ✅/⚠️F |
| Andaman and Nicobar Islands [S36][S32] | ✅ | ✅ | ✅ | ✅ | ❌R C | ❌R | ❌R | ❌R | ❌R | ⚠️R C | ⚠️C | ✅ |

*Bases:*

- Heat-wave season is March–June, peaking in May [S31].
- Thunderstorms are most severe March–May; dust storms come mainly in north-west India [S41].
- Monsoon normals [S36][S38][S39]; the monsoon reached the south Andaman Sea on 13 May 2025, nine days early [S36].
- Kerala's long-period average rain is 556 mm in June, 659 mm in July, 427 mm in August and 252 mm in September (1961–2010 normals) [S33].
- Cyclones peak in November and May [S32]; South Peninsula rain falls in October–December [S40].
- Fog climatology [S41][S48]; smog snapshot [S47].
- Ladakh is in the rain shadow, with May–September its season [S56].
- Spiti and Lahaul are reputed to behave like Ladakh; we did not verify this separately.

**Table E: Suggested wind limits while learning (our synthesis, not manufacturer ratings; check gusts, not means)**

| Class | Manufacturer or expert anchor | Suggested limit for forecast gusts while learning |
|---|---|---|
| Tiny whoop, 65–75 mm, ~20–35 g | 65 mm for indoors; 75 mm outdoors "especially in calm weather" [S27] | Calm, ≲3 m/s (≈10 km/h); indoors otherwise |
| Neo-class goggle drone, ~135–160 g | Rated 8 m/s (Neo) or 10.7 m/s (Neo 2); Normal mode 8 m/s [S11][S12] | ≲4–5 m/s (≈15–18 km/h) |
| 2.5–3.5-inch cinewhoop or Avata-class, ~300–450 g | Rated 10.7 m/s; Normal mode 8 m/s [S8][S13]; "larger cinewhoops handle wind better" [S28] | ≲5–6 m/s (≈18–22 km/h) |
| 5-inch freestyle, ~600–800 g | Much faster than the wind; turbulence near terrain dominates [S3] | ≲8 m/s (≈30 km/h) on open ground; less near ridges, trees and buildings |
| Any class near ridges or passes | ≥20 kt (≈10 m/s) at ridge level means turbulence and rotor [S3] | Halve the open-ground limit; fly the upwind side early in the day |

Basis for the "about half the rating" rule: in Normal mode a DJI goggle drone flies at 8 m/s, so gusts at half its 10.7 m/s rating still leave about 3 m/s of headway (arithmetic).

**Table F: Smog, fog, haze and dust by region and month: effects on flying (synthesis of [S41][S47][S48][S31][S9][S50][S51])**

| Hazard | Where | When | Visibility (and keeping the drone in sight) | Video and control link | Footage | Pilot's health |
|---|---|---|---|---|---|---|
| Radiation and advection fog, often with smog | Indo-Gangetic plain (Punjab, Haryana, Delhi, UP, Bihar); Assam and Meghalaya valleys; some nights on the Odisha and West Bengal coasts; hill fog in hill stations | Peak mid-December to early February; lighter in November and February. Delhi: 26 fog days each in December and January | Often <200 m in the morning; lifts partly by afternoon; spells last days or weeks | Negligible radio loss (thick fog ≈0.01–0.016 dB/km at 5.8 GHz); risk of wet antennas and lenses | Wet lens and gimbal; flat grey light | Cold, plus dense fog affecting old people and children (IMD) |
| Smog and smoke haze | Delhi and the north-west plains | About October/November to January; Delhi AQI 349 "Very Poor" on 15 November 2026 | Haze cuts contrast, so you lose sight of the drone sooner | Negligible | Low contrast, muted colour | Very Poor or Severe AQI bands: serious health effects for everyone |
| Dust storms and dust haze | North-west India (Rajasthan, Punjab, Haryana, Delhi, west UP) | Pre-monsoon, March–June, overlapping the heat-wave peak in May | 50–1,000 m inside a storm; haze for days | Little expected (unmeasured; inference) | Dust on lens and sensors; sand in motors and gimbals | Gusts up to and beyond 87 km/h; heat; PM10 dust |
| Pre-monsoon thunderstorms | East and Northeast India most intense; widespread March–May | Afternoons and evenings | Sudden rain shafts and gust fronts with dust lines | Rain fade small; lightning and gusts are the danger | — | Lightning and gust hazard (land early) |

**Table G: Forecast tools usable in India (all opened 2026-11-15)**

| Tool | Run by | What it gives (verified) | Best use for a pilot | Caveats |
|---|---|---|---|---|
| Mausam app | IMD | Observations, forecasts, radar, warnings [S46] | Day-before and morning checks | Use alongside Mausamgram for exact spots |
| Mausamgram (mausamgram.imd.gov.in) | IMD | Point forecast for any map location, gram panchayat or block: 1-hourly to 1.5 days, 3-hourly to 5 days, 6-hourly to 10 days; wind speed and direction in m/s [S45] | Wind and rain at your exact launch site | Gust detail not confirmed in this session |
| District nowcasts and warnings | IMD meteorological centres | Nowcasts every 3 h, valid up to ~6 h; colour-coded district warnings [S41][S33][S34] | Thunderstorm and dust-storm "go home now" calls | — |
| Radar and satellite pages | IMD; ISRO's MOSDAC (linked) | Doppler radar and satellite imagery [S34] | Watching storm cells approach | — |
| Mountain Weather Bulletin | IMD Himalayan Mountain Meteorology Division | Daily synoptic notes (western disturbances), rain or snow, gusty-wind outlooks by Himalayan division [S44] | Himalayan trips | Not site-specific |
| Tourism, Highway and Pilgrimage forecasts | IMD | Specialised forecasts listed by IMD [S34] | Road trips to scenic spots | Page content loads dynamically |
| Winter weather guidance | IMD with IITM and NCMRWF | Fog forecasts (WiFEx), visibility forecasts, airport fog meteograms, cold-wave outlooks [S43] | North-India winter fog | Airport-centric |
| AIRWISE-Delhi (ews.tropmet.res.in) | IITM / MoES | Live and forecast AQI, AQI bands, fire counts, fog forecasts [S47][S48] | Smog days in Delhi NCR | Delhi only |
| Sachet (sachet.ndma.gov.in) | NDMA | Official multi-hazard CAP alerts by state [S49] | Cyclones, floods, severe weather | — |
| Damini (lightning) | MoES app listed by IMD | Lightning app (listed by IMD) [S34] | Thunderstorm season | IMD's Play Store link returned 404 on 2026-11-15 |
| Windy | Windy.com | Models including GFS and ICON; parameters include wind gusts and wind at pressure levels (surface, 850, 700, 600, 500 hPa …) [S63] | Ridge-level and high-altitude wind | Website features beyond its API docs not verified here |
| meteoblue | meteoblue | Wind in km/h, m/s or Beaufort; gusts in the meteogram; cloud by altitude; radar [S64] | Comparing models; gust timing | Leh page gave no elevation |
| Betaflight App "Preflight" tab (2026.6) | Betaflight | Temperature, wind, visibility, precipitation, Kp index, density altitude, fog probability, elevation [S62] | One-glance check before an FPV session | Its airspace section does not mention India's Digital Sky |

## 5. India-specific notes

- **Altitude is India's special case.** Ladakh's average elevation is above 4,500 m [S57], and its summer afternoons add about 1,000 m of density altitude (Table A).
  - DJI's smallest goggle drones, the Neo and Neo 2, are rated only to 2,000 m [S11][S12]. They are outside their rating in Ladakh and on the high passes.
  - The Avata 360 is rated to 4,500 m and the Avata 2 to 5,000 m [S13][S8]. Most global FPV guides never mention ratings like these.
- **Heat beats ratings for months each year.** Heat waves run March–June, and actual maxima of ≥45 °C occur in Rajasthan and Vidarbha in May [S31]. The common rating ceiling for drones, goggles, air units and Walksnail VTXs is 40 °C [S8][S16][S17][S19]. During heat waves, midday flying in north-west and central India is therefore often outside specification.
- **Cars are ovens.** Parked-car physics is universal [S29][S30]. With 40–45 °C air temperatures, expect cabins near 60–70 °C (extrapolation; no Indian study found).
- **Cold is regional and seasonal.** Leh's winter nights can reach −20 °C or lower (one district page says −30 °C [S55]; another says about −20.5 °C [S69]; UNCERTAIN which), below DJI's −10 °C battery floor [S9]. North-Indian plains winters are mild by comparison, but bring cold waves (minimum ≤4 °C) [S42].
- **Monsoon humidity reverses the condensation problem.** Dew points near 26–27 °C mean gear coming out of air conditioning fogs immediately (§3.5).
- **North India has a winter visibility season.** The Indo-Gangetic fog belt is among the world's foggiest, with "episodic fog/smog" spells [S41]. Smog adds to it from late autumn; for example, Delhi's AQI was 349 on 15 November 2026 [S47].
- **Coasts carry salt, cyclones and, in places, iron-rich black sand.** Kerala's Chavara heavy-mineral sands [S58][S59]; cyclone peaks in November and May, mostly in the Bay of Bengal [S32].
- **India has free, high-quality official tools.** IMD's Mausamgram gives hourly point forecasts anywhere in the country [S45]. IMD also publishes Himalayan mountain bulletins [S44] and NDMA runs Sachet alerts [S49].
- **The legal frame is separate.** The Wari La example flew about 777 m above launch in a military event [S60]. Hobby height, visual-line-of-sight and zone rules are covered in the Indian-law topics.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "Thin air only matters on Everest." | At 2,000 m hover power is already ~10 % higher. At 3,500 m it is ~19 % higher, and ~26 % at a Leh summer afternoon's density altitude (Table A) [S1][S4]. |
| "Cold air is bad for drones." | Cold air is denser, so it gives more thrust and better cooling. The problem is the battery [S22][S4]. |
| "LiPos like heat, so summer is fine." | Warm cells deliver power, but life roughly halves at 45 °C [S20]. Most DJI and FPV gear is rated only to 40 °C [S8][S16][S17][S19], and air units overheat on the ground [S18]. |
| "The car boot or dashboard is a safe place for packs." | Cabins reach 51–67 °C within 15 min at 37 °C outside [S29], and dashboards 82–93 °C or more [S30]. DJI forbids leaving batteries in a hot vehicle [S10]. |
| "Rated for 10.7 m/s means I can fly in a 10 m/s wind." | The rating is the limit. In Normal mode (8 m/s) the drone drifts backwards in 10 m/s gusts, and it "may not be able to return home" [S8][S9][S11]. |
| "The forecast says 15 km/h, so it's calm." | That is the mean wind at 10 m. Gusts, wind higher up and wind on ridges are stronger [S3][S41]. |
| "Fog or smog will kill my video link." | Radio loss in fog is about 0.01 dB/km at 5.8 GHz [S51]. The real limits are your eyes, wet gear and the camera's image. |
| "1 km visibility means I can see my drone at 1 km." | Visibility is defined using landmarks [S41]. A 25–30 cm quad is a dot at a few hundred metres; small drones are hard to spot even for aircraft pilots in clear air [S65]. |
| "Conformal coating makes it waterproof." | It does not. Plugs and buttons stay exposed, and you must not coat the barometer, USB port or camera sensor [S24]. |
| "Sealing gear in a bag with silica gel fixes a wet drone." | The sealed-bag trick is only for dry, cold gear. Wet electronics must be disconnected and dried [S22][S24]. |
| "My Neo or Neo 2 will be fine in Ladakh." | It is rated only to 2,000 m [S11][S12]. |
| "IMD says the monsoon covers India by 15 July." | IMD's current normal date is 8 July [S36][S38], even though its onset page still shows 15 July [S35]. |

## 7. Uncertainty, disagreements, fast-changing items

- **How much worse than ideal real props are at altitude.** We use one large-prop lab study (+40 % against +32 % ideal at 4,500 m) [S5]. Small FPV props work at lower Reynolds numbers and may suffer more. That is plausible from the falling thrust coefficient [S5], but no FPV-specific chamber or field data were found.
- **How maximum thrust scales.** The "√σ" central estimate fits one 9,000 m data point [S5]. The true value depends on whether the motor is limited by rpm or by power, so the range σ … σ^⅓ is honest.
- **Ideal battery temperature differs between sources.** DJI says keep packs above 20 °C [S9]; Oscar Liang suggests ~30–35 °C [S23]; Battery University uses 27 °C as its reference [S20]. A pre-flight target of 20–35 °C satisfies all three.
- **Parked-car figures are US measurements** [S29][S30], extrapolated to Indian heat. Indian sun and higher ambient temperatures probably make them worse, but this is unmeasured here.
- **Product ratings change with new models and firmware.** Table B is dated 2026-11. DJI's US availability and India's import rules (other topics) also affect which of these products a learner can lawfully own. As of 27 Nov 2026, secondary sources say India has restricted drone imports since 2022 and that DJI stock sold here is existing or grey-market stock [S70]. We found no official 2026 DGFT or customs notice, so treat the current import position as UNCERTAIN and check it before any purchase.
- **Forecast-tool links move.** IMD's Damini Play Store link returned 404 on 15 November 2026 [S34]. UAV Forecast's site loads as a JavaScript app, so we could not verify its features and left it out of Table G.
- **Recency of climatology.** The fog tables are 1991–2021 normals [S41]; the Kerala rainfall figures are 1961–2010 normals [S33]. Climate trends, such as IMD's note of decreasing cold-wave frequency [S42], will shift these slowly.
- **Season-specific snapshot.** The 15 November 2026 AQI (349) [S47] and the El Niño outlook [S40] are one-day and one-season facts. Do not generalise from them.
- **Search limitation.** The workflow's shared web-search budget ran out partway through this task. Some recency and India-specific searches were therefore not run, and we relied on directly opened official pages instead. These include news on Indian car-cabin temperatures, CSIR-CECRI's corrosion map and PIB coverage of the HIM-Drone-a-thon. See §10.

## 8. Teaching hooks

- **Analogy: thin air is like thin soup.** A paddle in thin soup must stroke faster to push the same amount; a propeller in thin air must spin faster and burn more power. Mars (Ingenuity: 1.2 m rotors at ~2,400 rpm for 1.8 kg in air "99 % less dense") is the extreme version [S7][S67].
- **Mental model: "Leh at 25 °C is a 4,600 m day."** Teach density altitude as the number to plan with: the place's height plus a heat bonus.
- **Widget 1: density-altitude and flight-time calculator.**
  - Inputs: elevation h (m), air temperature T (°C), optional relative humidity, drone preset (Neo 2, Avata 2, Avata 360, generic whoop, cinewhoop, 5-inch).
  - Formulas: T_std = 288.15 − 0.0065·h (K); p = 101,325·(T_std/288.15)^5.25588 Pa; ρ = p / (287.05·(T + 273.15)); σ = ρ/1.225; density altitude = the h at which the standard ρ(h) equals ρ.
  - Outputs: hover power × 1/√σ (with an optional "real prop" factor of 1 + 1.23·(1/√σ − 1)); flight time × √σ; maximum thrust in the range σ … σ^⅓ (central √σ).
  - Show the drone's rated ceiling as a red line.
- **Widget 2: "Will my quad still have margin?"** Inputs: all-up weight, thrust-to-weight ratio at sea level, density ratio. Output: hover share of maximum thrust = 1/(TW·√σ), shown as a bar against a "gust reserve" zone.
- **Widget 3: parked-car oven timeline.**
  - Model: T_in(t) = T_out + 22·(1 − e^(−t/18.6 min)) °C. This fits "80 % of a ~22 °C rise in 30 min" [S29].
  - Overlay the limits: DJI storage maximum 45 °C, charging cut-off 55 °C [S9], Li-ion discharge maximum 60 °C [S21].
  - Slider for outside temperature from 25 to 48 °C. Label it as a model, not a measurement.
- **Widget 4: headwind and headway.** Ground speed = airspeed − gust. Show time to return 100 m or 300 m upwind for each mode's speed (Neo 2 Normal 8 m/s or Sport 12 m/s; Avata 2 at 8, 16 or 27 m/s) [S8][S11].
- **Widget 5: condensation risk ("Will my lens fog?").** Inputs: outdoor temperature and humidity, gear temperature (AC room or car). Compute the dew point with the NWS formula [S53] and flag when gear temperature is below it. Show both directions: Ladakh winter (cold to warm room) and Mumbai monsoon (AC to outdoors).
- **Widget 6: "Can I see it?"** Show a drone silhouette shrinking with distance (angular size = size/distance), plus a contrast fade that grows with haze.
  - Koschmieder's law, C/C₀ = e^(−3.912·d/V), is the standard meteorological relation. It was **not opened in this session**, so teachers should cite a meteorology text before using it.
  - Mark IMD's fog classes and DJI's 100 m minimum [S41][S9].
- **Widget 7: region × month calendar heat-map** (Table D), with toggles for each hazard (H, D, T, R, C, F, S, K, W). Clicking a cell shows the source note.
- **Diagrams:**
  - valley breeze by day versus mountain breeze by night [S3];
  - sea breeze versus land breeze [S52][S3];
  - "where gusts come from": friction layer, ridge acceleration, lee rotor [S3];
  - fog belt across the Indo-Gangetic plain (Lahore to Dhaka, ~2,500 km) [S41].
- **Demo idea:** weigh the same quad with and without an action camera, then use Widget 2 to show how its Leh-afternoon margin changes.

## 9. Best existing learning material (curated)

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

## 10. Open questions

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

## 11. Sources

[S1] Earth Atmosphere Model – Metric Units — NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html
     Published/updated: 2021-05-13 · Accessed: 2026-11-15 · Tier: A
     Supports: Troposphere curve fits T = 15.04 − 0.00649h, p = 101.29·[(T+273.1)/288.08]^5.256, density from the equation of state; "Aerodynamic forces directly depend on the air density."

[S2] Forced Air Cooling of DC/DC Power Modules at High Altitude (Design Note 025) — Flex Power Modules — https://flex.com/resources/fpm-designnote025-forced-air-cooling-at-high-altitude
     Published/updated: 2017-12 · Accessed: 2026-11-15 · Tier: B
     Supports: Cooling derating factors 0.89 (2,000 m), 0.83 (3,000 m), 0.81 (3,500 m), 0.78 (4,000 m); colder outdoor air at altitude "compensates the loss"; density table 1.01 / 0.86 / 0.78 / 0.74 kg/m³ at 2,000 / 3,500 / 4,500 / 5,000 m.

[S3] Aviation Weather Handbook (FAA-H-8083-28B) — US Federal Aviation Administration — https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf
     Published/updated: 2026-04-02 · Accessed: 2026-11-15 · Tier: A
     Supports: Density altitude (temperature most important, humidity "generally negligible"); dewpoint definition; friction slows wind near the ground; gust = ≥10 kt between peaks and lulls; valley, mountain, sea and land breezes; convective turbulence strongest on warm afternoons; ≥20 kt at ridge level means turbulence and rotor; severe mountain-wind events late autumn to early spring.

[S4] An Experimental Analysis on Propeller Performance in a Climate-controlled Facility — M. Scanavino, A. Vilardi, G. Guglieri, Journal of Intelligent & Robotic Systems — https://staff.polito.it/giorgio.guglieri/Flight_Mechanics_Research_Team/Papers_files/10.1007_s10846-019-01132-9.pdf
     Published/updated: 2020 (accepted 2019-12-04) · Accessed: 2026-11-15 · Tier: A
     Supports: Actuator-disc relations T = 2ρAv², P = √(T³/2ρA); at constant PWM the motor spins faster as pressure falls; thrust about −60 % at the lowest pressure (~10 km); thrust +10–15 % at −34.5 °C; chamber −40 to +60 °C, down to 300 hPa.

[S5] UAS testing in low pressure and temperature conditions (ICUAS 2020) — M. Scanavino, A. Avi, A. Vilardi, G. Guglieri — https://staff.polito.it/giorgio.guglieri/Flight_Mechanics_Research_Team/Papers_files/20_0109.pdf
     Published/updated: 2020-09 · Accessed: 2026-11-15 · Tier: A
     Supports: "a 40% increase in the mechanical power is required to generate 7 N at 4500 m"; at 9,000 m thrust "up to 55% of the maximum thrust available at sea level"; thrust coefficient varies 16 % over Reynolds 40,000–150,000; ESC desync and phase-wire de-soldering at low pressure.

[S6] Isolated Rotor Forward Flight Testing From One Atmosphere Down to Martian Atmospheric Densities — G. A. Ament, W. J. F. Koning (NASA Ames) — https://ntrs.nasa.gov/api/citations/20190001480/downloads/20190001480.pdf
     Published/updated: 2018-01 (AHS conference) · Accessed: 2026-11-15 · Tier: A
     Supports: Thrust "roughly proportional to pressure for a fixed RPM"; measured thrust "near-linear with absolute chamber pressure"; convection cooling less effective at low pressure; motors reached 150 °F.

[S7] 6 Things to Know About NASA's Ingenuity Mars Helicopter — NASA JPL — https://www.jpl.nasa.gov/news/6-things-to-know-about-nasas-ingenuity-mars-helicopter/
     Published/updated: 2020-07-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Mars air "99% less dense than Earth's"; blades much larger and spinning much faster; rotors at around 2,400 rpm.

[S8] DJI Avata 2 – Specs — DJI — https://www.dji.com/avata-2/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈377 g; max take-off altitude 5,000 m; wind 10.7 m/s (Level 5); −10 to 40 °C; 23 min; speeds 8 / 16 / 27 m/s; battery 31.7 Wh, charging 5–40 °C; FPV Remote Controller 3 −10 to 40 °C.

[S9] DJI Avata 2 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: 2024 (file path dated 2025-01-08) · Accessed: 2026-11-15 · Tier: A
     Supports: Do not fly in wind >10.7 m/s, snow, lightning, rain or fog; performance limited above 5,000 m; above 3,000 m reserve 20 m vertical and 25 m horizontal braking; Manual mode unstable above 3,000 m or with wind >7.9 m/s; avoid dust, sandstorms, salt spray, fungus; no flying when visibility <100 m or smoggy; low-temperature notice; storage −10 to 45 °C; goggles defog setting.

[S10] DJI Avata 2 Safety Guidelines v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/SG/20240429/DJI_Avata_2_Safety_Guidelines_5_lan_v1.0_(Fly_More_Combo).pdf
     Published/updated: 2024-04-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Fly below 5,000 m and between −10 and 40 °C; "High temperatures can cause an explosion or fire"; do not leave batteries "inside a vehicle on a hot day"; keep goggle lenses out of direct sunlight; do not use the product in humid environments.

[S11] DJI Neo 2 – Specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: 151 / 160 g; max take-off altitude 2,000 m; wind 10.7 m/s; −10 to 40 °C; 19 min; 8 m/s Normal, 12 m/s Sport; 11.5 Wh.

[S12] DJI Neo – Specs — DJI — https://www.dji.com/neo/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈135 g; max take-off altitude 2,000 m; wind 8 m/s (Level 4); −10 to 40 °C; 18 min; 10.5 Wh.

[S13] DJI Avata 360 – Specs — DJI — https://www.dji.com/avata-360/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈455 g; max take-off altitude 4,500 m; wind 10.7 m/s; −10 to 40 °C; 23 min; Cine 6, Normal 12 (16 adjustable), Sport 18 m/s; ≥38.67 Wh.

[S14] DJI Mini 5 Pro – Specs — DJI — https://www.dji.com/mini-5-pro/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: 249.9 g; max take-off altitude 6,000 m (standard battery), 4,500 m (Plus battery), 2,000 m (360° propeller guard); wind 12 m/s; −10 to 40 °C.

[S15] DJI Matrice 350 RTK – Specs — DJI Enterprise — https://enterprise.dji.com/matrice-350-rtk/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: 5,000 m with 2110s propellers (≤7.4 kg); 7,000 m with 2112 High-Altitude Low-Noise propellers (≤7.2 kg); −20 to 50 °C; IP55, which may decrease with wear.

[S16] DJI Goggles 3 – Specs — DJI — https://www.dji.com/goggles-3/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Operating temperature −10 to 40 °C; ≈470 g.

[S17] DJI O4 Air Unit – Specs — DJI — https://www.dji.com/o4-air-unit/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: O4 and O4 Pro operating temperature −10 to 40 °C; weights 8.2 g and 32 g with camera.

[S18] DJI O4 Air Unit Series User Manual v1.0 — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf
     Published/updated: 2026-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Standby from cold start 20 min (Pro) and 2.5 min (O4, O4 Wide) at 25 °C; shuts down or limits itself when overheated; mount near the propellers for downwash; do not use for long in hot, poorly ventilated places.

[S19] Walksnail Avatar HD Pro Kit — Caddx / Walksnail — https://caddxfpv.com/products/walksnail-avatar-hd-pro-kit
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Operating temperature −20 to 40 °C; VTX weight 17.6 g.

[S20] BU-502: Discharging at High and Low Temperatures — Battery University — https://batteryuniversity.com/article/bu-502-discharging-at-high-and-low-temperatures
     Published/updated: 2021-10-27 · Accessed: 2026-11-15 · Tier: B
     Supports: Cold raises internal resistance; 100 % at 27 °C becomes ~50 % at −18 °C; cycle life −20 % at 30 °C, −40 % at 40 °C, half at 45 °C, vs 20 °C.

[S21] BU-410: Charging at High and Low Temperatures — Battery University — https://batteryuniversity.com/article/bu-410-charging-at-high-and-low-temperatures
     Published/updated: 2022-03-01 · Accessed: 2026-11-15 · Tier: B
     Supports: Li-ion charge 0–45 °C, discharge −20 to 60 °C; "No charge permitted below freezing" (lithium plating); best charged at 10–30 °C.

[S22] How to Fly FPV Drones in Winter: Tips for Cold Weather Flying — Oscar Liang — https://oscarliang.com/fly-fpv-winter/
     Published/updated: 2026-11-07 (modified 2026-11-08) · Accessed: 2026-11-15 · Tier: B
     Supports: Cold raises internal resistance and sag; 10 °C experiment; keep packs warm in an insulated bag or pocket; land earlier; brittle plastics; sealed-bag condensation trick, for dry gear only; landing pad; conformal coating optional for dry-weather beginners; do not charge cold LiPos.

[S23] Review: iFlight Heated Battery Case — Oscar Liang — https://oscarliang.com/iflight-heated-battery-case/
     Published/updated: 2025-08-15 (modified 2026-11-07) · Accessed: 2026-11-15 · Tier: B
     Supports: Adjustable 30–60 °C; "ideal operating temperature for LiPos is around 30°C–35°C"; author would not heat LiPos to 60 °C.

[S24] Waterproofing FPV Drone Electronics – Silicone Conformal Coating Tutorial — Oscar Liang — https://oscarliang.com/waterproofing-drone-electronics/
     Published/updated: 2023-05-04 (modified 2024-07-27) · Accessed: 2026-11-15 · Tier: B
     Supports: Silicone preferred over acrylic; brush, not spray; do not coat the boot button, USB port, barometer, image sensor or VTX/RX buttons; not fully waterproof; rain reduces thrust (consider larger or higher-pitch props); dry quickly or it corrodes; rinse with distilled water and dry for at least a day; commenters report warranty refusals (Tier C).

[S25] FPV Drone Motors guide — Oscar Liang — https://oscarliang.com/motors/
     Published/updated: modified 2026-11-09 · Accessed: 2026-11-15 · Tier: B
     Supports: Strong N52 magnets; naked-bottom motors get dirt inside more easily but are easier to clean; closed-base motors trap less dirt.

[S26] Why FPV Drone Motors Get Hot: Causes and How to Fix/Prevent It — Oscar Liang — https://oscarliang.com/fpv-drone-motors-get-hot/
     Published/updated: 2026-04-30 (modified 2026-10-22) · Accessed: 2026-11-15 · Tier: B
     Supports: Overheating demagnetises magnets and melts winding enamel; finger "pinch test"; props too large or too high-pitch load motors excessively.

[S27] Best Tiny Whoop guide — Oscar Liang — https://oscarliang.com/best-tiny-whoop/
     Published/updated: modified 2026-11-09 · Accessed: 2026-11-15 · Tier: B
     Supports: 65 mm whoops ideal indoors; 75 mm better outdoors "especially in calm weather".

[S28] Cinewhoop guide — Oscar Liang — https://oscarliang.com/cinewhoop/
     Published/updated: modified 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Larger cinewhoops "handle wind better and offer greater stability"; bigger drones cope with wind much better.

[S29] Heat Stress From Enclosed Vehicles: Moderate Ambient Temperatures Cause Significant Temperature Rise in Enclosed Vehicles — C. McLaren, J. Null, J. Quinn, Pediatrics 116(1):e109–e112 — https://www.noheatstroke.org/s/Null-Pediatrics.pdf
     Published/updated: 2005-07 · Accessed: 2026-11-15 · Tier: A
     Supports: Mean rise 3.2 °F per 5 min; 80 % of the rise in the first 30 min; ~40 °F rise over an hour; cabin 117 °F even at the coolest ambient; cracked windows ineffective; cited study: 51–67 °C within 15 min at 36.8 °C ambient.

[S30] Vehicle Heating — NoHeatStroke.org, Jan Null (Department of Meteorology & Climate Science, San José State University) — https://www.noheatstroke.org/vehicle-heating
     Published/updated: 2026 (site updated 2026-11-10) · Accessed: 2026-11-15 · Tier: B
     Supports: Dark dashboard, steering-wheel or seat temperatures "often are in the range of 180 to over 200 degrees F"; cracking windows had little effect.

[S31] Heat Wave FAQ — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/contents/images/faq/heatwavefaq/heatwavefaq-1.jpg (linked from https://mausam.imd.gov.in/responsive/faq.php)
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Heat-wave criteria (≥40 °C plains, ≥30 °C hills; departure 4.5–6.4 °C; actual ≥45 °C, severe ≥47 °C); season March–June, peak in May; >45 °C mainly in Rajasthan and Vidarbha in May.

[S32] Cyclone FAQ (Q23 and following) — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/contents/images/faq/cyclonefaq/cyclonefaq-14.jpg (linked from https://mausam.imd.gov.in/responsive/faq.php)
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: ~5 cyclones a year in the North Indian Ocean; Bay of Bengal to Arabian Sea 4:1; primary peak November, secondary May; severe in May–June and October–November; Andhra Pradesh, Odisha and Gujarat most affected.

[S33] Monsoon FAQ — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/contents/images/faq/monsoonfaq/monsoonfaq-1.jpg (linked from https://mausam.imd.gov.in/responsive/faq.php)
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Kerala long-period average rain June 556 mm, July 659 mm, August 427 mm, September 252 mm; nowcasts for heavy rain valid up to 6 hours.

[S34] Frequently Asked Questions page (with specialised forecasts, apps and press-release ticker) — India Meteorological Department — https://mausam.imd.gov.in/responsive/faq.php
     Published/updated: live (press release dated 2026-11-15 shown) · Accessed: 2026-11-15 · Tier: A
     Supports: Lists Tourism, Highway and Pilgrimage forecasts, Mountain Weather Bulletin, Thunderstorm Prediction, AQEWS, air-quality forecasts, district nowcasts and warnings, radar and satellite, and the Mausam, Meghdoot and Damini apps; 15 November 2026 depression and pre-cyclone watch for Andhra Pradesh and south Odisha.

[S35] Monsoon Information – Onset — India Meteorological Department — https://mausam.imd.gov.in/responsive/monsooninformation_onset.php
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: "normally sets in over Kerala around 1st June … covers the entire country around 15th July" (text outdated against the 8 July normal used elsewhere by IMD).

[S36] Monsoon: A Report 2025 (IMD Met. Monograph ESSO/MOES/IMD/SYNOPTICMET/01(2026)/33) — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/monsoon_report_2025_2.pdf
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: 2025 advance to the south Andaman Sea on 13 May (9 days early); Kerala 24 May (normal 1 June); whole country by 27 June against the "normal date of 8th July"; withdrawal from 14 September (normal 17 September); fully withdrawn 16 October (normal 15 October).

[S37] Press Release listing — India Meteorological Department — https://internal.imd.gov.in/pages/press_release_mausam.php
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: 2026 titles: monsoon "has set in over Kerala today, 4th June 2026"; advanced into the remaining north-eastern states (9 June 2026); covered the entire country (9 July 2026); "withdrawn from the entire country today" (15 October 2026).

[S38] Press release dated 9 July 2026 — India Meteorological Department — https://internal.imd.gov.in/press_release/20260709_pr_5137.pdf
     Published/updated: 2026-07-09 · Accessed: 2026-11-15 · Tier: A
     Supports: Covered the entire country on 9 July 2026 "against the normal date of 08th July".

[S39] Press release dated 19 September 2026 — India Meteorological Department — https://internal.imd.gov.in/press_release/20260919_pr_5326.pdf
     Published/updated: 2026-09-19 · Accessed: 2026-11-15 · Tier: A
     Supports: Monsoon withdrawn from parts of West Rajasthan on 19 September 2026 "against the normal date of 17th September".

[S40] Monthly Outlook for Rainfall and Temperature for November 2026 — India Meteorological Department — https://internal.imd.gov.in/press_release/20261031_pr_5452.pdf
     Published/updated: 2026-10-31 · Accessed: 2026-11-15 · Tier: A
     Supports: South Peninsular India gets substantial rain in October–December; below-normal November 2026 rain likely; "very strong El Nino conditions" prevailing.

[S41] Standard Operation Procedure – Weather Forecasting and Warning — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/contents/pdf/forecasting_sop.pdf
     Published/updated: 2021-03 · Accessed: 2026-11-15 · Tier: A
     Supports: Thunderstorm, dust-storm and lightning categories with colours; most severe thunderstorms in March–May, dust storms mostly in north-west India; fog definition and classes; Indo-Gangetic fog climatology (IGI 1991–2021 table; mid-December to early-February peak; episodic fog/smog; regions rarely foggy); Beaufort table; squally weather; nowcasts every 3 h; 10 m model wind; Leh cloudburst 6 August 2010.

[S42] FAQ on Cold Wave (Winter Weather Guidance) — India Meteorological Department — https://internal.imd.gov.in/section/nhac/dynamic/faq.pdf
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Cold-wave criteria; north-westerly winds from the Himalaya in December–February; minima below 8 °C over much of north India from November to February; December–January coldest; decreasing cold-wave trend.

[S43] Winter Weather Guidance (fog page) — India Meteorological Department — https://internal.imd.gov.in/pages/fogmain_mausam.php
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Links to IITM WiFEx fog forecasts, NCMRWF fog and visibility forecasts, airport fog meteograms, cold-wave outlooks and the mountain bulletin.

[S44] Mountain Weather Bulletin (Mid-day), 15 November 2026 — IMD Himalayan Mountain Meteorology Division — https://internal.imd.gov.in/section/nhac/dynamic/hmc.pdf
     Published/updated: 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Daily bulletin by Himalayan divisions (Kashmir, Ladakh, Himachal, Uttarakhand …); western disturbance noted; "Gusty winds (speed 30-40 kmph) likely".

[S45] Mausamgram – Weather Forecast at your location — India Meteorological Department — https://mausamgram.imd.gov.in/
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Forecasts 1-hourly to 1.5 days, 3-hourly to 5 days, 6-hourly to 10 days; search by location, gram panchayat or block; wind speed in m/s and direction.

[S46] Mausam (iOS app listing) — IMD (seller: India Meteorological Department) — https://apps.apple.com/us/app/id1522893967
     Published/updated: version 4.0.26 (dated "Oct 26") · Accessed: 2026-11-15 · Tier: A
     Supports: Official IMD app giving observed conditions, forecasts, radar images and warnings.

[S47] AIRWISE-Delhi: Air Quality Warning and Integrated Decision Support System — IITM Pune, Ministry of Earth Sciences — https://ews.tropmet.res.in/
     Published/updated: live (15 November 2026 data) · Accessed: 2026-11-15 · Tier: A
     Supports: Delhi AQI 349 "Very Poor – GRAP 2" at 10:00 IST on 15 November 2026; AQI bands with health statements (Very Poor 301–400: "everyone may experience more serious health effects"; Severe 401–500); fire-count and fog-forecast sections.

[S48] AIRWISE / AQEWS – About — IITM Pune, Ministry of Earth Sciences — https://ews.tropmet.res.in/about.php
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Models dust from dust storms and particulates from stubble burning; "Maximum fog occurrence over Northwest India is about 48 days (visibility < 1000m) per year and occurs mostly during the December-February time period."

[S49] Sachet – National Disaster Alert Portal — National Disaster Management Authority — https://sachet.ndma.gov.in/
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Official portal publishing state-wise CAP alerts and IMD forecast alerts.

[S50] Recommendation ITU-R P.838-3: Specific attenuation model for rain — International Telecommunication Union — https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.838-3-200503-I!!PDF-E.pdf
     Published/updated: 2005-03 · Accessed: 2026-11-15 · Tier: A
     Supports: γ = k·R^α with table coefficients (e.g. 2.5 GHz kH 0.0001321, αH 1.1209; 6 GHz kH 0.0007056, αH 1.5900), from which our rain-fade figures were computed.

[S51] Recommendation ITU-R P.840-9: Attenuation due to clouds and fog — International Telecommunication Union — https://www.itu.int/dms_pubrec/itu-r/rec/p/R-REC-P.840-9-202308-I!!PDF-E.pdf
     Published/updated: 2023-08 · Accessed: 2026-11-15 · Tier: A
     Supports: Fog liquid water "about 0.05 g/m3 for medium fog (visibility of the order of 300 m) and 0.5 g/m3 for thick fog (… 50 m)"; fog attenuation significant at ~100 GHz and above; Kl model used for our 5.8 GHz computation.

[S52] The Sea Breeze — NOAA JetStream — https://www.noaa.gov/jetstream/ocean/sea-breeze
     Published/updated: 2023-09-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Daytime sea-breeze mechanism; its front can drop temperatures 8–11 °C and trigger storms; land breezes at night are weaker.

[S53] Wet-bulb Temperature and Dewpoint Temperature from Air Temperature and Relative Humidity — US National Weather Service (El Paso) — https://www.weather.gov/media/epz/wxcalc/wetBulbTdFromRh.pdf
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Dew-point formula Td = 237.3·ln(es·rh/611) / (7.5·ln10 − ln(es·rh/611)), used for our condensation examples.

[S54] A Brief Guide to Mold, Moisture and Your Home — US Environmental Protection Agency — https://www.epa.gov/mold/brief-guide-mold-moisture-and-your-home
     Published/updated: 2026-02-18 · Accessed: 2026-11-15 · Tier: A
     Supports: "keep indoor humidity below 60 percent (ideally between 30 and 50 percent) relative humidity".

[S55] How to Reach (Leh's Climate) — District Administration Leh — https://leh.nic.in/tourism/how-to-reach/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Summer temperature "rarely exceeds 30 degrees Celsius"; winter nights plunge to minus 30 °C.

[S56] Adventures — District Administration Leh — https://leh.nic.in/tourism/adventures/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Ladakh "located in the rain shadow, is devoid of Monsoon"; "May to September is the ideal season for trekking".

[S57] Ladakh Tourism portal — Department of Tourism, UT Ladakh — https://tourism.ladakh.gov.in/
     Published/updated: live (2026 events listed) · Accessed: 2026-11-15 · Tier: A
     Supports: "Avg Elevation 4,500M+"; Khardung La, Chang La and Fotu La among the listed passes.

[S58] Chavara Mineral Division — IREL (India) Limited, Department of Atomic Energy — https://www.irel.co.in/chavara-mineral-division
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Heavy minerals over a 23 km coastal belt between Neendakara and Kayamkulam, rich in ilmenite, rutile, zircon and sillimanite.

[S59] Ilmenite — IREL (India) Limited — https://www.irel.co.in/ilmenite
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Ilmenite (FeTiO₃) with FeO 10–20 % and Fe₂O₃ 12–27 %.

[S60] InsideFPV Wins at HIM-Drone-a-thon 2 in Ladakh — InsideFPV — https://insidefpv.com/blogs/blogs/drone-thon-2-ladakh
     Published/updated: 2025-09-19 · Accessed: 2026-11-15 · Tier: C (self-reported manufacturer claim)
     Supports: Claims a Wari La venue "at an altitude of 15,600 feet"; launch 15,675 ft; operational altitude 18,225 ft; 5.855 km round trip; 2:36; "Close to 200 km/h"; 4 °C during flight; 8 m/s gusts; "minus five degrees with heavy snowfall at times"; organised by the Indian Army with FICCI.

[S61] Indian Army's high-altitude warfare capabilities set for a major boost as force adds 225 FPV drones — The Week (News Desk) — https://www.theweek.in/news/defence/2026/10/07/indian-armys-high-altitude-warfare-capabilities-set-for-a-major-boost-as-force-adds-225-fpv-drones.html
     Published/updated: 2026-10-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Drones from Aerodrone Robotics "successfully tested at altitudes of up to 17,500 feet"; no performance figures given.

[S62] Betaflight 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: New Preflight tab showing weather (temperature, wind, visibility, precipitation), Kp index, battery status, density altitude, civil twilight, fog probability, location elevation; airspace section using FAA, OpenAIP or EUROCONTROL data.

[S63] Point Forecast API documentation — Windy.com — https://api.windy.com/point-forecast/docs
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: Models including GFS and ICON; parameters include windGust ("The speed of wind gusts"), visibility and CAPE; wind at levels from surface, 1000h … 150h (including 850h, 700h, 600h, 500h).

[S64] Weather Leh – 7-day forecast — meteoblue — https://www.meteoblue.com/en/weather/week/leh_india_1264976
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: Wind in km/h, m/s, Beaufort, mph or knots; gusts shown in the meteogram; cloud cover by altitude layer; radar and satellite.

[S65] Seeing the Threat: Pilot Visual Detection of Small Unmanned Aircraft Systems in Visual Meteorological Conditions — J. M. Loffi, R. J. Wallace, J. D. Jacob, J. C. Dunlap, International Journal of Aviation, Aeronautics, and Aerospace 3(3) — https://commons.erau.edu/ijaaa/vol3/iss3/13/
     Published/updated: 2016 · Accessed: 2026-11-15 (abstract page; PDF blocked) · Tier: A
     Supports: "The small size, unusual configurations, and diverse operational applications of unmanned systems make UAS platforms difficult to visually identify."

[S66] DJI Goggles N3 – Specs — DJI — https://www.dji.com/goggles-n3/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Operating temperature −10 to 40 °C; 536 g with battery and headband.

[S67] Ingenuity Mars Helicopter (mission page) — NASA Science — https://science.nasa.gov/mission/mars-2020-perseverance/ingenuity-mars-helicopter/
     Published/updated: 2026-09-22 · Accessed: 2026-11-15 · Tier: A
     Supports: Mass "3.97 pounds (1.8 kilograms)"; rotors "approximately 4 feet (approximately 1.2 meters) tip to tip"; atmosphere "less than 1 percent as dense as Earth's".

[S68] About District — District Administration Leh — https://leh.nic.in/about-district/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: District Leh "altitude ranging from 2300 mtrs to 5000 mtrs above sea level".

[S69] District at a Glance — District Administration Leh — https://leh.nic.in/about-district/ataglance/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Altitude "2900 Mts to 5900 Mts"; temperature "+26.17 to –20.53 degree Celsius".

[S70] India prohibiting drone imports, effectively blocks a giant (DJI) — Business Standard (2022-02-10), plus 2026 consumer-media summaries — https://www.business-standard.com/article/economy-policy/india-prohibiting-drone-imports-effectively-blocks-a-giant-in-china-122021001637_1.html
     Published/updated: 2022-02-10 · Accessed: 2026-11-27 (seen via search result snippet only; page not opened) · Tier: B
     Supports: India banned drone imports in 2022 (R&D, defence and security exempt). No official 2026 notice found.

[S71] Southwest Monsoon Withdraws From India on October 15; Northeast Monsoon Sets In Over South India — The Bridge Chronicle / Deccan Chronicle — https://www.thebridgechronicle.com/pune/southwest-monsoon-withdrawal-northeast-monsoon-south-india-2026-agn97
     Published/updated: 2026-10-15 · Accessed: 2026-11-27 (search snippet) · Tier: B
     Supports: IMD said the monsoon withdrew from the whole country on 15 October 2026.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (No review rounds yet) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K10 Avata 2: 5,000 m, −10 to 40 °C, 10.7 m/s | confirmed | None | [S8], re-fetched 27 Nov |
| K11 Neo and Neo 2: 2,000 m ceiling, −10 to 40 °C, wind 8 / 10.7 m/s | confirmed | None | [S11][S12] |
| K12 Avata 360: 4,500 m, 10.7 m/s, ≈455 g, −10 to 40 °C | confirmed | None | [S13] |
| K13 40 °C ceiling on Goggles 3 and O4 units | confirmed | None | [S16][S17] |
| K15 Avata 2 charging only at 5–40 °C | confirmed (spec page); 55 °C cut-off and 22–28 °C ideal not re-checked, manual fetch was truncated | None | [S8][S9] |
| K14 Avata 2 braking margins above 3,000 m | uncertain (not re-verified; manual fetch truncated) | None; stays as sourced from [S9] | [S9] |
| K20 O4 standby before overheating: 2.5 min / 20 min | confirmed | None | [S18] |
| K17 Li-ion about 50 % at −18 °C | confirmed | §3.3 said "−20 °C"; changed to −18 °C to match the source | [S20] |
| K18 Cycle life −20 / −40 / −50 % at 30 / 40 / 45 °C | confirmed | None | [S20] |
| K19 Parked-car heating (3.2 °F per 5 min, 80 % in 30 min, 51–67 °C in 15 min) | confirmed | None | [S29] |
| K6 Hover-power numbers vs altitude, and the beginner summary | corrected | Summary said "a fifth to a third more power" at 3,500–4,500 m. Own table gives +19 to +26 %, so now "a fifth to a quarter" | [S1][S4] |
| K26 / K27 Monsoon: 2026 whole-country cover 9 July (normal 8 July); withdrawal began 19 Sept (normal 17 Sept) | confirmed | None | [S38][S39] |
| K27 Withdrawal from whole country 15 Oct 2026 | confirmed | Added a news source; the IMD listing page had rolled past that entry | [S71] |
| K30 Wari La claims (15,600 ft venue, 18,225 ft, 8 m/s, close to 200 km/h) | confirmed as claims only | None; stays UNCERTAIN (self-reported) | [S60] |
| Leh winter minimum −30 °C | uncertain | The two Leh district pages disagree (−30 °C vs about −20.5 °C). Text now says so and advises planning for −20 °C or colder | [S55][S69] |
| Ladakh average elevation 4,500 m+ | confirmed | None | [S57] |
| DJI Mini 5 Pro 6,000 m ceiling (standard battery) | confirmed | None | [S14] |
| Indian import position for DJI products (money and legality of buying) | uncertain | Added a dated UNCERTAIN note in §7: imports restricted since 2022, no official 2026 notice found | [S70] |
| K22–K25 IMD fog, dust and thunderstorm classes; K21 heat-wave criteria | uncertain (not re-checked; PDF fetch truncated, FAQ is an image) | None | [S41][S31] |
