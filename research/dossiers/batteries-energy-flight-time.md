# Batteries and flight-time maths: LiPo, LiHV, Li-ion and the energy budget

- **Topic ID:** batteries-energy-flight-time
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

*Fast-track v1 note: written under a tight budget. Chemistry and voltages are well sourced. The flight-time class examples mix sourced reviewer data with clearly labelled model estimates. No independent source was found for whoop flight times, 7-inch Li-ion flight times, India-specific temperature data or semi-solid FPV packs; these are flagged, not invented.*

## 1. Beginner summary

A drone battery is a tank of energy. Three numbers describe it: the number of cells in series (the "S" count, which sets voltage), the capacity in mAh, and the discharge rating (the "C" number). **Energy is what buys flight time, and energy is measured in watt-hours (Wh), not mAh.** Wh = (mAh ÷ 1000) × cell count × volts per cell. A 6S 1100 mAh LiPo (about 24 Wh) and a 4S 1500 mAh LiPo (about 22 Wh) hold similar energy even though one says "1100" and the other "1500". That is why "bigger mAh means longer flight time" is only a rough guide.

Flight time is usable energy divided by average power: **time = usable Wh ÷ average watts.** Average power depends mostly on weight, propeller efficiency and how hard you fly. A freestyle 5-inch quad draws many times its hover power when flown hard, so the same pack gives 3–4 minutes of freestyle but 12 or more on a long-range cruise with a heavier Li-ion pack [S12]. A cinewhoop gives about 7 minutes [S13]. A DJI Avata 2 is claimed at 23 minutes, but reviewers measured about 16–18 [S16][S17]. (DJI's newer Avata 360, launched March 2026, makes a similar claim [S22].)

Know three voltages: 4.20 V per cell is full (4.35 V for LiHV packs charged with the right setting), about 3.8 V is storage, and around 3.5–3.6 V is where you land a LiPo [S3]. Li-ion packs can be flown lower but deliver less current [S6]. Packs age through heat, deep discharge and rising internal resistance; the practical sign is more voltage sag and a hotter pack [S4]. Heat above about 30 °C shortens life, and cold cuts capacity and punch [S9]. Betaflight 2026.6 lets you store several battery profiles on one flight controller, so LiPo and Li-ion warnings can differ on the same quad [S1][S2][S20]. As of 27 Nov 2026 the latest Betaflight release is 2026.6.2 (16 Sep 2026) [S20].

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Standard LiPo nominal and full-charge voltage per cell | 3.7 V nominal; 4.20 V maximum charge | VERIFIED | [S3][S8] | 2026-11 |
| K2 | LiHV maximum charge voltage per cell | About 4.35 V, only for packs rated for it and a charger set to LiHV | VERIFIED | [S3][S5][S18] | 2026-11 |
| K3 | LiPo storage voltage | 3.80–3.85 V per cell | VERIFIED | [S3] | 2026-11 |
| K4 | LiPo landing guidance | About 3.5–3.6 V per cell under load in flight; do not wait for 3.0 V | PROBABLE | [S3][S6] | 2026-11 |
| K5 | Li-ion (NMC/NCA) nominal and range per cell | 3.6–3.7 V nominal; typical operating range 3.0–4.2 V; discharge cut-off 2.5 V in the lab-style spec | VERIFIED | [S8] | 2026-11 |
| K6 | Li-ion practical lowest flight voltage | About 3.0 V per cell (Oscar Liang); Betaflight article example 2.7 V minimum and 2.9 V warning | PROBABLE | [S6][S2] | 2026-11 |
| K7 | Maximum current rule of thumb | Max current (A) = capacity (Ah) × C rating; advertised C ratings are often exaggerated | VERIFIED | [S3] | 2026-11 |
| K8 | Typical continuous C rating, LiPo vs Li-ion | About 50C vs about 5C | PROBABLE | [S6] | 2026-11 |
| K9 | Pack energy density, Li-ion vs LiPo (pack level) | Li-ion about 2x LiPo at similar weight: 4S 3400 mAh 18650 ~200 g vs 4S 1600 mAh LiPo at nearly the same weight | PROBABLE | [S6] | 2026-11 |
| K10 | Measured Auline 6S Li-ion pack | Rated 4000 mAh, measured about 3650 mAh to 2.7 V at 0.5C; 398 g; about 4 mΩ per cell claimed | PROBABLE | [S7] | 2023-10 |
| K11 | Internal-resistance retirement guide for 1500 mAh LiPo packs | Under 10 mΩ great; 10–15 fine; 15–20 a little old; over 20 retire (smaller packs read higher) | PROBABLE | [S4] | 2026-11 |
| K12 | Cold effect on capacity (Li-ion, general) | 100% at 27 °C becomes about 50% at -18 °C; capacity returns on warming | VERIFIED | [S9] | 2021-10 |
| K13 | Heat effect on cycle life (general) | -20% at 30 °C, -40% at 40 °C, about -50% at 45 °C vs 20 °C | VERIFIED | [S9] | 2021-10 |
| K14 | Storage capacity retention after 1 year (Li-ion) | 40% charge at 40 °C keeps 85%; 100% charge at 40 °C keeps 65% | VERIFIED | [S10] | 2026-11 |
| K15 | Peak-charge voltage vs life (Li-ion) | Each 0.10 V/cell lower peak charge is said to double cycle life; optimal about 3.92 V/cell | VERIFIED | [S10] | 2026-11 |
| K16 | LiHV vs LiPo ageing (one blogger's test) | After 100 cycles, LiHV lost the ability to hold charge faster than LiPo; discharge performance changed little | PROBABLE (single test) | [S5] | 2026-11 |
| K17 | GEPRC Vapor D5 (5-inch, 6S 1100 mAh) real flight time | About 3 min aggressive, about 4 min easy; manufacturer claim 14 min; with 6S 4000 mAh Li-ion 12–13 min | PROBABLE | [S12] | 2026-11 |
| K18 | GEPRC Cinelog30 V3 cinewhoop (4S 850 mAh) | 286 g all-up; 7–7.5 min real; claim 8 min on a 720 mAh pack; hover about 23% throttle | PROBABLE | [S13] | 2026-11 |
| K19 | Flywoo Explorer LR4 O4 Pro current at cruise | About 6–7 A at 50 km/h; 7–8 A at 60 km/h, with a 4S 850 mAh LiPo or a 4S Li-ion pack (Oscar's text says current depends on pack weight) | PROBABLE | [S14] | 2026-11 |
| K20 | DJI Avata 2 battery | 2150 mAh, 14.76 V, 31.7 Wh, about 145 g, listed as Li-ion; about 23 min claimed at 21.6 km/h, windless, to 0%. DJI's own page lists it as out of stock (27 Nov 2026), and the newer Avata 360 (launched March 2026, 2,700 mAh pack, about 23 min claimed) exists [S22] | VERIFIED | [S16][S22] | 2026-11 |
| K21 | Avata 2 real flying time | About 16 min before RTH at 20% (Space.com) | PROBABLE | [S17] | 2026-11 |
| K22 | Betaflight 2026.6 battery profiles | The release notes say only that the app can switch between battery profiles stored on the flight controller [S1]. In the firmware source each profile holds `bat_capacity`, `vbat_max_cell_voltage`, `vbat_full_cell_voltage`, `vbat_min_cell_voltage`, `vbat_warning_cell_voltage`, `cbat_alert_percent` and `force_battery_cell_count`; the CLI command is `battery_profile` [S20] | VERIFIED (corrected 27 Nov: earlier setting names were struct names, not CLI names) | [S1][S20] | 2026-11 |
| K23 | Semi-solid-state "350 Wh/kg" packs | Vendor claim only (Tattu), marketed for commercial drones; no independent FPV test found | UNCERTAIN | [S19] | 2026-11 |

## 3. Detailed findings

### 3.1 Voltages: full, nominal, storage, landing, minimum

A LiPo cell is 3.7 V nominal and charges to 4.20 V; Oscar Liang's beginner table gives 3.80–3.85 V for storage and about 3.5–3.6 V as typical in-flight landing guidance [S3]. He warns against letting packs reach 3.0 V per cell because repeated over-discharge raises internal resistance and shortens life [S3]. LiHV cells charge to about 4.35 V per cell "provided they're rated for it" [S3]. The extra voltage gives more motor RPM and more energy for the same weight, which is why LiHV became the standard for micro quads [S5][S18]. Charging a normal LiPo to 4.35 V is dangerous, so the charger's battery-type setting must match the pack [S18]. Charging procedure belongs to the charging-and-lipo-safety dossier.

Li-ion (the cylindrical 18650 and 21700 cells) has a nominal voltage of 3.6–3.7 V, charges to 4.20 V, and Battery University lists 3.0–4.2 V as the typical operating range with a 2.5 V cut-off [S8]. Oscar Liang says Li-ion can be discharged to about 3.0 V per cell where LiPo should stop near 3.5 V [S6]. The Unmanned Tech write-up of Betaflight 2026.6 gives a sample Li-ion profile of 2.7 V minimum and 2.9 V warning [S2]. Note the gap between lab cut-off, blogger practice and the Betaflight example; the conservative choice for a beginner is the manufacturer's pack datasheet, and for a first Li-ion pack a warning near 3.1 V. (That last number is a suggestion, not a sourced figure.)

### 3.2 What decides punch, and reading internal resistance

Punch is how well the pack holds its voltage while the motors pull hard. The loss is sag = current × internal resistance (IR), and the lost power becomes heat inside the pack. Oscar Liang explains that a pack with poor discharge performance suffers severe sag when you punch the throttle and feels sluggish [S3]. He also stresses that IR is the most useful health indicator, apart from physical damage [S4].

**C ratings are inflated.** The formula "max current = capacity × C" is only a ceiling [S3]. Packs are advertised at 100C, 120C or even 160C, and Oscar tells readers to "take these numbers with a grain of salt" and to trust measured discharge tests instead [S3]. He adds that a very high C rating costs extra metal and weight, which lowers efficiency, so for long flights a moderate C rating is better [S11]. A worked sag example, using the model's own numbers: a 4S pack with 8 mΩ per cell has 32 mΩ total; at 60 A that is 60 × 0.032 = 1.9 V of sag, about 0.48 V per cell. Always state whether a figure is per cell or whole pack.

**Reading IR on a charger.** Many chargers report IR per cell at the end of charging [S7]. Oscar's rule of thumb for typical 1500 mAh packs is under 10 mΩ great, 10–15 fine, 15–20 a little old, over 20 retire; smaller packs read higher and that is normal [S4]. The reading changes with temperature and charge state, so record each new pack's baseline and compare later under the same conditions [S4]. Cells with wildly different IR in one pack end up unbalanced and the weak cell runs hot [S4]. Other websites quote different absolute thresholds, which is why baseline comparison beats a fixed number (community and vendor blogs; not cited).

### 3.3 Heat and cold (the Indian plains summer and Himalayan winter)

Battery University gives the general lithium picture: cold raises internal resistance and lowers capacity, and a cell giving 100% at 27 °C gives about 50% at -18 °C; at -20 °C most batteries are at about 50% performance, and the loss is recovered on warming [S9]. Heat is the opposite trade: warm cells perform better now but age faster. Cycle life is about 20% lower at 30 °C, 40% lower at 40 °C and half at 45 °C compared with 20 °C [S9]. Storage matters too: after a year at 40 °C a cell stored at 40% charge keeps 85% of capacity, at 100% charge only 65% [S10]. Oscar Liang says LiPo packs work best at 25–35 °C and notes that the same pack kept warm in a pocket flies noticeably longer in winter [S11].

Applied to India (this is inference from the general data, not measured on FPV packs): a pack left in a parked car or shade-less field at 40–45 °C in a May plains summer is in the zone where both sag looks good and life is quietly halved. A pack at -10 to -20 °C on a Himalayan morning might deliver only 60–50% of its capacity with heavy sag, and for Li-ion the loss shows up as an early low-voltage alarm. No FPV-specific test data was found for Indian conditions. Field practice (pre-warming, shade) is the flying-environment-india dossier's job.

### 3.4 What degrades packs and when to retire

Causes in the sources: heat and high-voltage storage [S9][S10]; deep discharge, which also raises IR [S3]; heavy current beyond what the pack can supply [S3]; crashes and puffing [S4]. Oscar Liang says a pack with over 500 cycles can still be used "as long as you are satisfied with its performance and there is no visible damage" [S4]. Retire a pack when IR has risen well above its own new baseline, cells are badly unbalanced, it comes off the quad hot, or it puffs [S4]. Battery University also notes that lowering the peak charge voltage extends cycle life (K15) [S10]. LiHV may lose capacity faster than LiPo in use [S5].

### 3.5 Flight-time model

**Core formulas.**
1. Pack energy: E_nom (Wh) = (C_mAh ÷ 1000) × S × V_cell, using V_cell = 3.7 (LiPo), 3.8 (LiHV, approximate typical value, not sourced here) or 3.6 (Li-ion) [S8].
2. Usable energy: E_use = E_nom × k_cap × k_T × u, where k_cap is delivered-vs-rated capacity (the measured Auline Li-ion pack was 3650/4000 = 0.91 [S7]), k_T the temperature factor (section 3.3) and u the fraction you are willing to use before landing (the model default is 0.80 for LiPo; this is an assumption to be calibrated with the OSD "mAh consumed" element, which Oscar recommends watching [S15]).
3. Flight time: t (min) = 60 × E_use ÷ P_avg.
4. Average power from current: P_avg = I_avg × V_pack, where V_pack is the average loaded voltage, typically 3.6–3.8 V per cell. Dividing speed by current gives distance per amp-hour, independent of cell count.

**The weight spiral.** Hover power rises faster than weight: by standard rotor (actuator-disk) theory, ideal hover power is proportional to thrust^1.5, so P_hover ∝ mass^1.5. (This is textbook physics; no page was opened to cite it in this fast-track version.) Practical evidence from sources (all 27 Nov 2026 re-checks confirmed these Oscar Liang numbers): Oscar's Cinelog30 test found that a 4S 1500 mAh pack (hover 33% throttle) flew only about 11 min against 7–7.5 min for 850 mAh (hover 23%), although the capacity is about 1.8 times larger [S13]. A vendor claim that +60 g (1300 to 1800 mAh on 4S) adds only 30–60 s was not opened and is not used. Oscar also warns that an oversized battery makes a quad sluggish and can shorten flight time [S11]. Light weight is the main efficiency lever [S11]. In the other direction, Oscar estimates a 5% weight cut adds about 20–30 s on an LR4 build (from the search summary of his mod article; the page itself was not opened and the figure is not relied on).

**Why aggressive flying costs several times hover power.** Hover throttle is low (about 19% on the Vapor D5 [S12], 23% on the Cinelog30 [S13]); flips, dives and punch-outs go to 80–100% throttle, and motor power rises steeply with throttle. Oscar notes that "hover time" is repeatable but "flight time" depends on how active you are on the throttle [S11]. The Vapor D5 is the clearest sourced example: 14 min claimed (a low-throttle cruising figure) against about 3–4 min measured, a factor of 3.5–4.7 [S12].

**Per-class worked examples.** Inputs are stated; the "model" columns are my arithmetic with u = 0.80 unless stated.

| Class | Pack (inputs) | E_nom (Wh) | Reported / claimed time | Implied average power | Source status |
|---|---|---|---|---|---|
| 1S whoop | 1S 320 mAh LiHV, 8.2 g pack; 3.8 V | 1.2 | No sourced flight time found | Model only: at 8–10 W, usable 0.97 Wh gives about 6–7 min; treat 3–5 min as the realistic expectation (UNVERIFIED) | Pack: [S18]; time: model |
| Cinewhoop | Cinelog30 V3, 4S 850 mAh, 286 g all-up | 12.6 | 7–7.5 min real; claim 8 min with 4S 720 mAh | 0.8 × 12.6 = 10.1 Wh over 7.25 min = about 83 W (about 290 W/kg) | [S13] + model |
| Cinewhoop, heavier | same drone, 4S 1500 mAh | 22.2 | About 11 min | 17.8 Wh over 11 min = about 97 W | [S13] + model |
| 5-inch freestyle | Vapor D5, 6S 1100 mAh | 24.4 | About 3 min aggressive, about 4 min easy; claim 14 min | 19.5 Wh over 3 min = about 390 W; over 4 min = about 293 W | [S12] + model |
| 5-inch with Li-ion | Vapor D5, 6S 4000 mAh Li-ion (measured about 3650 mAh, so E_nom about 79 Wh at 3.6 V) | 79 (measured) | 12–13 min | Using u = 0.85: 67 Wh over 12.5 min = about 320 W | [S12][S7] + model |
| 4-inch long range | Flywoo Explorer LR4 O4 Pro, 4S (850 mAh LiPo or 4S Li-ion) | 850 mAh LiPo about 12.6 Wh; Li-ion size not stated | About 6–7 A at 50 km/h | 50 ÷ 6.5 = about 7.7 km per Ah | [S14] |
| 7-inch Li-ion | 6S 4000 mAh Li-ion class pack, E about 79 Wh; assume 120–200 W cruise | 79 | No independent flight time found | At 85% use: 67 Wh gives about 20–33 min (MODEL ONLY, UNVERIFIED) | Pack: [S7]; time: model |
| DJI Avata 2 | 2150 mAh, 14.76 V, 145 g | 31.7 | 23 min claimed (21.6 km/h, no wind, 0%); 16 min real to 20% RTH | Claimed: 31.7 Wh over 23 min = about 83 W; real: 0.8 × 31.7 = 25.4 Wh over 16 min = about 95 W | [S16][S17] + model |

The Avata 2's claimed and real power are both about 85–95 W; the gap is mostly the test conditions (a gentle 21.6 km/h in no wind, from 100% down to 0%) versus real flying with a 20% reserve [S16][S17]. Other reviewers and forum owners reported 15–20 min; Engadget "18–20 minutes" and ZDNET "about 17" appeared in search snippets but those pages were not opened, so Space.com is the only cited review.

**Pack energy per kilogram (derived).** Oscar's equal-weight pair gives LiPo about 4 × 3.7 × 1.6 ÷ 0.2 = 118 Wh/kg and Li-ion 4 × 3.6 × 3.4 ÷ 0.2 = 245 Wh/kg (nominal) [S6]. The Auline 6S 4000 mAh pack (398 g) is 86 Wh rated (217 Wh/kg) and about 79 Wh measured (about 198 Wh/kg) [S7]. The Avata 2 pack is 31.7 Wh ÷ 0.145 kg = 219 Wh/kg [S16]. A 1S 320 mAh LiHV whoop pack is about 148 Wh/kg at 3.8 V [S18].

### 3.6 How far on one pack, and what limits it first

Range depends on energy per kilometre: distance per amp-hour = speed ÷ current. From the LR4 figures: 50 km/h ÷ 6–7 A gives 7.1–8.3 km per Ah; at 60 km/h and 7–8 A it is 7.5–8.6 km per Ah [S14]. For a 3 Ah usable pack that is about 21–25 km of total path, or a 10–12 km radius out and back before reserve and wind. A 5-inch freestyle build at 3–4 minutes can cover only a few kilometres. For a whoop, energy limits you to roughly a few hundred metres to one or two kilometres of path (model only).

In practice energy is rarely the first limit for a beginner:
- **Law.** In India a model aircraft must be flown "within visual line of sight" (Drone Rules 2021, Rule 3(1)(n)) [S21]; flying with goggles alone almost certainly breaks that, so a spotter beside the pilot is needed (see the india-fpv-goggles-vlos-legality dossier). Nano drones (250 g or less) are exempt from this condition in that dossier's reading, but other rules (airspace, altitude) still apply. Law, not battery, caps distance for most legal beginner flying.
- **Radio.** ExpressLRS advice is 5 km line-of-sight at 250 Hz and 100 mW even with a ceramic-antenna receiver (see radio-control-link-and-transmitters dossier). Range is limited by the weakest of radio link, video link and visual contact, long before a Li-ion 7-inch runs out of energy.
- **Wind and altitude.** Oscar warns that a tailwind outbound can make you misjudge the headwind return, and that climbing back from a descent costs extra [S15]. His advice is a short test flight first and watching mAh consumed on the OSD [S15].

### 3.7 Semi-solid-state packs (independent data vs vendor claims)

Tattu (Grepow) markets a semi-solid line at up to 350 Wh/kg, with silicon-carbon anode and high-nickel cathode, aimed at commercial and industrial drones [S19]. I found only vendor material in my search; no independent bench test or FPV flight test turned up, and the vendor pages I saw are about long-endurance industrial use, not freestyle current draw. Treat as unproven for FPV in 2026 (UNCERTAIN). Re-checked 27 Nov 2026: still only vendor and retailer material; the Gens Ace/Tattu page repeats the 350 Wh/kg claim and a search turned up a report of a higher 380 Wh/kg figure (January 2026) that I could not confirm from Tattu itself. Whether any such pack has a high enough C rating for 5-inch freestyle was not verified (a search summary mentioned a low rating on one product page; it was not opened).

### 3.8 DJI smart batteries vs the open-source pilot, and Betaflight 2026.6 battery profiles

A DJI Intelligent Flight Battery is a sealed pack with its own electronics; the Avata 2 pack is specified at 31.7 Wh, 14.76 V, 145 g and a charging temperature range of 5–40 °C [S16]. The drone reads remaining capacity from the pack and triggers warnings and return-to-home on a percentage; the DJI page I opened does not describe the management logic, so that point is general knowledge, not a cited fact.

An open-source (Betaflight) pilot manages everything else: choosing S count and chemistry, setting the voltage warning and capacity, using a current sensor and watching mAh used. Oscar notes a current sensor matters for long range because voltage alone misleads when low-C packs sag [S14], though sensors can read wrong (the Vapor D5's overestimated, needing the scale set to 195 [S12]). Li-ion packs often have no battery-management system, because a BMS would cut power mid-flight [S7].

Betaflight 2026.6 adds switchable battery profiles. The official notes say the app "now supports switching between multiple battery profiles configured on the flight controller", and that each profile has its own capacity, maximum, minimum, warning and forced-cell-count settings, and `battery_profile <index>` switches in the CLI. Correction (27 Nov 2026): the release-notes page itself says only that the app can switch between battery profiles. The setting names and the command come from the firmware source: `bat_capacity`, `vbat_max_cell_voltage`, `vbat_full_cell_voltage`, `vbat_min_cell_voltage`, `vbat_warning_cell_voltage`, `cbat_alert_percent`, `force_battery_cell_count` [S1][S20]. 2026.6 is now a final release; 2026.6.2 (16 Sep 2026) is the latest, and the Unmanned Tech article was written at release-candidate stage [S2][S20]. A third-party write-up adds that Betaflight can auto-select the profile when cell counts differ (for example 4S Li-ion against 6S LiPo), that same-cell-count packs must be switched manually, and that the profile can be changed from the OSD or a radio switch [S2]. The official notes I read confirm app switching only (the CLI command is confirmed in the firmware source [S20]); the OSD and radio-switch claims are from the blog and are PROBABLE. Reading: with one profile per chemistry you avoid the old choice between early false alarms on Li-ion and late alarms on LiPo [S2]. Check the release notes for any change before relying on it.

## 4. Data tables

**Cell voltages (per cell)**

| Chemistry | Full charge | Nominal | Storage | Land / warn (flight) | Absolute lowest | Sources |
|---|---|---|---|---|---|---|
| LiPo | 4.20 V | 3.7 V | 3.80–3.85 V | about 3.5–3.6 V | avoid 3.0 V | [S3][S8] |
| LiHV | about 4.35 V | about 3.8 V (typical; not sourced here) | not verified | similar to LiPo (not verified) | avoid 3.0 V | [S3][S5] |
| Li-ion (NMC/NCA) | 4.20 V | 3.6–3.7 V | not verified for FPV | about 3.0 V (blogger); 2.9 V warn (example) | 2.5 V cut-off | [S6][S8][S2] |

**Battery types compared**

| | LiPo | LiHV | Li-ion |
|---|---|---|---|
| Best for | Freestyle, racing, 3–5 inch | Micro/whoop (1S), small quads | Long range, cruising, 6–7 inch |
| Punch (continuous C) | High (~50C) | High | Low (~5C) |
| Pack energy density (derived) | ~120 Wh/kg | ~150 Wh/kg (1S) | ~200–245 Wh/kg |
| Ageing note | Normal | May fade faster in use [S5] | Often longer-lasting in Oscar's experience [S6] |

**Temperature effects (general lithium data)**

| Condition | Effect | Source |
|---|---|---|
| -18 °C | About 50% of 27 °C capacity | [S9] |
| 30 °C / 40 °C / 45 °C use | Cycle life -20% / -40% / -50% | [S9] |
| 1-year storage at 40 °C | 85% (40% charged) vs 65% (full) capacity retained | [S10] |

**Price points seen:** Auline 6S 4000 mAh 45 A Li-ion US$69 each (Oct 2023, Oscar Liang) [S7]; DJI Avata 2 battery US$99 (listed out of stock, re-checked 27 Nov 2026) [S16]. The Auline price is over three years old and was not re-checked, so treat it as UNCERTAIN. No ₹ prices were gathered in this fast track; see india-prices-taxes-landed-cost and india-spares-repairs-used-market.

## 5. India-specific notes

- Plains summers (40–45 °C ambient, hotter in a parked car) sit in the zone where life drops 40–50% [S9]; Himalayan winter mornings sit in the zone of about half capacity [S9]. These are inferences from general lithium data (see 3.3).
- DJI's charging window is 5–40 °C [S16], so a pack hot from a summer flight or cold from a mountain morning will not charge until it is within range.
- Air travel and disposal of cells are covered in other dossiers. Import and ₹ prices of Li-ion packs: not researched here.
- No India-specific flight-time or temperature data were found; the learner may be able to supply their own logs.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "mAh is flight time." | Energy in Wh is what counts, and a pack's mAh depends on its S count: 6S 1100 mAh is about 24 Wh, 4S 1500 mAh is about 22 Wh. Flight time = usable Wh ÷ average W [S3]. |
| "A 100C pack is five times better than a 20C pack." | C ratings are often exaggerated and not comparable between brands; measured sag matters [S3]. |
| "Bigger battery always flies longer." | Extra weight raises power faster; a 1500 mAh pack gave about 11 min against about 7 min for 850 mAh on a cinewhoop (1.8x capacity, 1.5x time) and a too-large pack feels sluggish [S11][S13]. |
| "The manufacturer's flight time is what I will get." | Claims are measured at gentle steady cruise. The Vapor D5's claimed 14 min became 3–4 min [S12]; Avata 2's 23 min became about 16 min [S16][S17]. |
| "Li-ion is just better LiPo." | It stores about twice the energy per weight but cannot deliver punch [S6]. |
| "Cold only makes the battery last a little less." | Cold lowers capacity and raises resistance, so sag and low-voltage alarms come early; warming restores it [S9][S11]. |
| "Run it down to 3.0 V to use everything." | For LiPo this shortens life and raises IR [S3]; land at about 3.5–3.6 V. |
| "Retire a pack at a fixed IR." | IR depends on pack size and temperature; compare with that pack's own baseline [S4]. |
| "Semi-solid batteries are the future for FPV today." | Only vendor claims for industrial packs were found [S19]. |

## 7. Uncertainty, disagreements, fast-changing items

- **Li-ion minimum voltage:** 2.5 V (datasheet-style), 2.7–2.9 V (Betaflight article example), 3.0 V (Oscar) differ. Follow the pack's datasheet.
- **IR thresholds:** vary by pack size and source; use baselines.
- **LiHV longevity:** one blogger's 100-cycle test; other opinions mixed [S3][S5].
- **Semi-solid packs:** vendor-only, fast-moving; recheck next iteration.
- **Betaflight 2026.6:** features are described in the release notes page as of November 2026; the final-release details beyond the notes were not read. Betaflight versions move quickly.
- **Real flight times** depend on pilot, weather and weight; the numbers here are single-reviewer data points.

## 8. Teaching hooks

- **Analogy:** the battery is a fuel tank (Wh), the C rating is the fuel hose width (how fast energy can flow), IR is a kink in the hose (sag and heat).
- **Interactive 1: "mAh vs Wh converter."** Inputs: mAh, S, chemistry. Output: Wh = mAh/1000 × S × V_cell. Show that 6S 1100 mAh and 4S 1500 mAh are close in energy.
- **Interactive 2: sag simulator.** Inputs: pack IR per cell (mΩ), S, current (A). Output: sag = I × IR × S, loaded voltage = S × V_cell − sag, and whether the low-voltage alarm trips. Slider for temperature raising IR.
- **Interactive 3: weight spiral.** Inputs: reference AUW and flight time, added pack mass, pack Wh per kg (defaults 120 LiPo, 200 Li-ion). Output: P ∝ (m/m0)^1.5 and the new time. Show the diminishing returns of bigger packs.
- **Interactive 4: range and reserve.** Inputs: speed, current, usable Ah, wind, reserve. Output: total path and one-way radius; show it against VLOS and radio limits.
- **Demo:** log the pack's mAh consumed per minute on a first flight and use it to set the OSD warning.

### Calculator specification (for the build team)

**Inputs and defaults**

| Input | Default | Range | Notes |
|---|---|---|---|
| Chemistry | LiPo | LiPo / LiHV / Li-ion | sets V_cell, u, landing voltage |
| S count | 4 | 1–8 | |
| Capacity C_mAh | 1500 | 100–25,000 | |
| Capacity health k_cap | 0.95 | 0.6–1.0 | Li-ion measured 0.91 example [S7] |
| Usable fraction u | LiPo 0.80, LiHV 0.80, Li-ion 0.85 | 0.5–0.95 | model assumption; user can calibrate |
| Temperature T (°C) | 27 | -20 to 50 | k_T = 1 − 0.5 × (27 − T)/45 for T < 27; 1 for T >= 27 (linear interpolation of [S9]); show a life-loss warning above 30 °C |
| Power method | Measured current | A) measured average amps; B) class preset; C) AUW × W/kg | |
| Average current I_avg | 20 A | 0.5–150 A | |
| Average loaded cell voltage | 3.7 V | 3.3–3.9 | used for P = I × S × V |
| AUW (g) | class preset | 20–2000 | for weight-spiral mode |
| Style multiplier f | 1.0 | 0.4–5 | hover = 1, cruise about 1.2–1.5, freestyle 3–5 (class presets illustrative) |
| Speed (km/h), wind (km/h) | 0, 0 | 0–200 | for range |
| Reserve | 20% | 10–40% | |

**Formulas**
1. E_nom = C_mAh/1000 × S × V_cell.
2. E_use = E_nom × k_cap × k_T × u.
3. P_avg = I_avg × S × V_load (or W/kg × AUW/1000, or P_hover × f).
4. t_min = 60 × E_use / P_avg.
5. Weight spiral: P_new = P_ref × ((m_ref + (E_new/ρ − E_ref/ρ)) / m_ref)^1.5, with ρ = pack Wh/kg (defaults 120 LiPo, 150 LiHV 1S, 200 Li-ion).
6. Distance per Ah = speed ÷ I_avg (km per Ah). Total path = distance per Ah × usable Ah × (1 − reserve). Out-and-back radius with wind w: out ground speed v + w (tailwind), back v − w; time_out = d/(v + w), time_back = d/(v − w); size d so that total time equals the budget; if v ≤ w, show "cannot return".

**Edge cases and checks**
- Whoop 1S: nominal and loaded voltage are wide; warn that 1S flight time is very sensitive to pack IR.
- Li-ion with a high-current style: flag if I_avg > capacity × C (use ~5C Li-ion, ~30–50C LiPo, from [S6]; show peak current vs pack rating).
- LiHV: warn that the charger must be set to LiHV; do not use LiHV voltage with a LiPo profile.
- Parallel packs: capacity adds, S unchanged (the Auline parallel adapter [S7]).
- Cold (T below 0 °C): show a banner about sag and early alarm; k_T clamp at 0.5.
- AUW over 250 g: show a note that 250 g matters for rules (see law dossiers); do not hard-code legal text in the widget.
- Always show the formula steps; present results as a range (u ±10%, I ±20%), and label model output as an estimate.

## 9. Best existing learning material (curated)

| # | Resource | URL | Format | Date | Level | Verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | LiPo battery guide — Oscar Liang | https://oscarliang.com/lipo-battery-guide | article | 2026 (updated) | beginner | GOOD | Voltages, S/P/C, landing and storage voltages, sag | Light on Wh and flight-time maths; affiliate links; no India angle |
| R2 | When to Retire LiPo — Oscar Liang | https://oscarliang.com/when-retire-lipo-battery | article | 2026 (updated) | beginner–intermediate | GOOD | IR thresholds, how to compare | Thresholds for 1500 mAh packs only |
| R3 | Li-ion batteries for long range — Oscar Liang | https://oscarliang.com/li-ion-battery-long-range | article | 2026 (updated) | intermediate | GOOD | Li-ion vs LiPo, 18650 vs 21700 | Product-list heavy |
| R4 | How to improve FPV drone efficiency — Oscar Liang | https://oscarliang.com/improve-fpv-drone-flight-time-efficiency | article | 2026 (updated) | beginner–intermediate | GOOD | Hover vs flight time, weight, props, cold | Qualitative; few numbers |
| R5 | BU-808 / BU-502 / BU-205 — Battery University | https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries | article | 2021–2026 | intermediate | EXCELLENT (for chemistry) | Heat, voltage, storage, cold data | General lithium, not FPV; no drone examples |
| R6 | Betaflight 2026.6 release notes | https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes | docs | 2026 | intermediate | EXCELLENT (for the feature) | Battery profile fields and CLI | Terse; no tutorial |

**Verdict:** Existing material is good for voltages, C ratings, IR and Li-ion basics (link to R1–R5 rather than rebuild them), and the chemistry-vs-temperature data is best linked to Battery University. We must build our own for: the Wh-first flight-time model with per-class worked examples, the weight-spiral and range-vs-law-vs-radio explanation, India heat/cold framing, and the calculator. Nothing found teaches the full energy-budget chain to a beginner, and nothing covers Betaflight 2026.6 battery profiles in a tutorial.

## 10. Open questions

- Whoop (1S) and 7-inch Li-ion real flight times and currents: no sourced figures; the model rows are estimates.
- LiHV nominal and storage voltage: not verified from an opened source.
- Flywoo LR4 O4 Pro: Oscar's page says 4S (850 mAh LiPo or Li-ion); the exact Li-ion pack size and the pack energy are still not stated.
- Independent semi-solid FPV tests; their C ratings: not found.
- Betaflight 2026.6 OSD and radio-switch battery profile switching: blog-only.
- Indian ambient measurements of pack temperatures; ₹ pricing for Li-ion packs.
- Actuator-disk (P ∝ m^1.5) source: not cited.

## 11. Sources

[S1] Betaflight 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (page lists 2026.6) · Accessed: 2026-11-15 · Tier: A
     Supports: switchable battery profiles; per-profile voltage, capacity, cell-count and warning settings; `battery_profile <index>` CLI.

[S2] Betaflight 2026.6 is coming, and it is not a small tidy-up — Unmanned Tech — https://blog.unmanned.tech/betaflight-2026-6-rc-configurator/
     Published/updated: 2026 (RC-stage article) · Accessed: 2026-11-15 · Tier: B
     Supports: separate battery profiles; Li-ion example 2.7 V min / 2.9 V warning; auto-select by cell count; OSD/radio switching claim.

[S3] LiPo Battery Guide — Oscar Liang — https://oscarliang.com/lipo-battery-guide
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: 3.7 V nominal, 4.20 V full, 3.80–3.85 V storage, 3.5–3.6 V landing; max current = capacity × C; C ratings often exaggerated; 4.35 V LiHV.

[S4] When to Retire/Dispose LiPo Battery? — Oscar Liang — https://oscarliang.com/when-retire-lipo-battery
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: IR thresholds for 1500 mAh packs; record baseline; unbalanced high-IR cells run hot.

[S5] LiHV Battery test — Oscar Liang — https://oscarliang.com/lihv-battery
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: LiHV 4.35 V; 100-cycle test shows faster loss of capacity than LiPo; more power early in discharge.

[S6] Li-ion Batteries for Long Range FPV — Oscar Liang — https://oscarliang.com/li-ion-battery-long-range
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: Li-ion about double capacity for similar weight; ~50C vs ~5C; 3.5 V vs 3.0 V lowest; 4S 18650 30 min on 4-inch.

[S7] Review: Auline 6S 4000mAh 45A 21700 Li-ion — Oscar Liang — https://oscarliang.com/auline-6s-4000mah-45a
     Published/updated: 2023-10-30 · Accessed: 2026-11-15 · Tier B
     Supports: measured about 3650 mAh vs 4000 rated; 398 g; IR near 4 mΩ per cell; no BMS on aircraft packs; US$69.

[S8] BU-205: Types of Lithium-ion — Battery University — https://batteryuniversity.com/article/bu-205-types-of-lithium-ion
     Published/updated: undated · Accessed: 2026-11-15 · Tier B
     Supports: NMC 3.6–3.7 V nominal, 3.0–4.2 V range, 2.5 V cut-off.

[S9] BU-502: Discharging at High and Low Temperatures — Battery University — https://batteryuniversity.com/article/bu-502-discharging-at-high-and-low-temperatures
     Published/updated: 2021-10-27 · Accessed: 2026-11-15 · Tier B
     Supports: 100% at 27 °C, ~50% at -18 °C; cycle life -20% at 30 °C, -40% at 40 °C, -50% at 45 °C.

[S10] BU-808: How to Prolong Lithium-based Batteries — Battery University — https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries
     Published/updated: undated · Accessed: 2026-11-15 · Tier B
     Supports: storage retention table; 0.10 V lower peak charge doubles cycle life; above 30 °C is elevated temperature.

[S11] How to Improve FPV Drone Efficiency — Oscar Liang — https://oscarliang.com/improve-fpv-drone-flight-time-efficiency
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: hover time vs flight time; weight; oversized battery; moderate C rating; LiPo best at 25–35 °C.

[S12] Review: GEPRC Vapor D5 O4 — Oscar Liang — https://oscarliang.com/geprc-vapor-d5-o4/
     Published/updated: 2025 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: 3 min aggressive/4 min easy on 6S 1100 mAh; 12–13 min on 6S 4000 mAh Li-ion; 14 min claim; hover throttle about 19%.

[S13] Review: GEPRC Cinelog30 V3 — Oscar Liang — https://oscarliang.com/geprc-cinelog30-v3/
     Published/updated: 2025 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: 4S 850 mAh 286 g, 7–7.5 min, hover about 23%; 4S 1500 mAh about 11 min, hover 33%.

[S14] Review: Flywoo Explorer LR4 O4 Pro — Oscar Liang — https://oscarliang.com/flywoo-explorer-lr4-o4-pro
     Published/updated: 2025 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: 6–7 A at 50 km/h; 7–8 A at 60 km/h; current sensor value for long range.

[S15] Long Range FPV Flying — Oscar Liang — https://oscarliang.com/long-range-fpv-flying-mini-quad/
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: headwind/tailwind return warning; enable mAh consumed in OSD; GPS Rescue.

[S16] DJI Avata 2 Intelligent Flight Battery — DJI Store — https://store.dji.com/product/dji-avata-2-intelligent-flight-battery
     Published/updated: page modified 2026-11 · Accessed: 2026-11-15 · Tier A
     Supports: 2150 mAh, 14.76 V, 31.7 Wh, about 145 g, 23 min at 21.6 km/h windless; charging 5–40 °C; US$99.

[S17] DJI Avata 2 drone review — Space.com — https://space.com/dji-avata-2-drone-review
     Published/updated: undated · Accessed: 2026-11-15 · Tier B
     Supports: "flight times averaged 16 minutes of vigorous flight before Return To Home" at 20%.

[S18] Best LiPo Batteries for Micro FPV Drones — Oscar Liang — https://oscarliang.com/whoop-toothpick-lipo-battery
     Published/updated: 2026 (page current) · Accessed: 2026-11-15 · Tier B
     Supports: LiHV standard for micro quads; 1S 320 mAh LiHV 8.2 g; select the correct charger type.

[S19] Tattu Unveils Revolutionary Semi-Solid State Battery — Gens Ace (Tattu) — https://gensace.de/blogs/news/tattu-unveils-revolutionary-semi-solid-state-battery-powering-the-future-of-commercial-drones
     Published/updated: undated · Accessed: 2026-11-15 · Tier: vendor (A for its own claims only)
     Supports: 350 Wh/kg claim; silicon-carbon anode, high-nickel cathode; commercial-drone positioning.

[S20] Betaflight firmware repository (settings.c, cli.c) and releases list — Betaflight / GitHub — https://github.com/betaflight/betaflight
     Published/updated: releases list read 2026-11-27 (2026.6.2 Latest, 2026-09-16) · Accessed: 2026-11-27 · Tier: A
     Supports: battery profile setting names (`bat_capacity`, `vbat_max_cell_voltage`, `vbat_full_cell_voltage`, `vbat_min_cell_voltage`, `vbat_warning_cell_voltage`, `cbat_alert_percent`, `force_battery_cell_count`); `battery_profile` CLI command; latest release.

[S21] The Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-27 · Tier: A
     Supports: Rule 3(1)(n): a model RPAS is "used for educational, research, design, testing or recreational purpose only and operated within visual line of sight".

[S22] DJI Avata 360 review — DroneXL — https://dronexl.co/2026/03/27/dji-avata-360-review/
     Published/updated: 2026-03-27 · Accessed: 2026-11-27 · Tier: B
     Supports: Avata 360 launched March 2026; 2,700 mAh pack rated about 23 min.

Internal cross-references (project dossiers, not external sources): india-fpv-goggles-vlos-legality; radio-control-link-and-transmitters.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | Not yet reviewed (draft-v1) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| LiPo 3.7 V nominal, 4.20 V full, storage 3.80–3.85 V, land about 3.5–3.6 V (K1, K3, K4) | confirmed | Nothing. Oscar's table matches. | [S3] |
| LiHV charges to about 4.35 V only if rated; charger type must match; overcharging a normal LiPo to 4.35 V is dangerous (K2) | confirmed | Nothing. | [S3][S18] |
| C ratings often exaggerated (100C, 120C, 160C); max current = capacity × C (K7) | confirmed | Nothing. | [S3] |
| Li-ion about 5C vs LiPo about 50C; Li-ion lowest about 3.0 V; about 2x capacity at equal weight (K6, K8, K9) | confirmed | Nothing. Oscar's page also says LiPo can go to 3.5 V "safely". | [S6] |
| IR retirement bands for 1500 mAh packs (K11) | confirmed | Nothing. Source says "1300 to 1500 mAh". | [S4] |
| Cold: 100% at 27 °C is about 50% at -18 °C; cycle life -20/-40/-50% at 30/40/45 °C (K12, K13) | confirmed | Nothing. | [S9] |
| Storage retention 85% vs 65% after 1 year at 40 °C; 0.10 V lower peak doubles life; optimum 3.92 V (K14, K15) | confirmed | Nothing. | [S10] |
| LiHV 100-cycle test: loses ability to hold charge faster (K16) | confirmed | Nothing. Still a single test. | [S5] |
| GEPRC Vapor D5: 3 min hard, 4 min easy, claim 14 min, 12–13 min on 6S 4000 Li-ion, hover about 19% (K17) | confirmed | Nothing. | [S12] |
| Cinelog30 V3: 7–7.5 min on 4S 850, 11 min on 4S 1500, hover 23% and 33% (K18) | confirmed | Nothing. | [S13] |
| Flywoo LR4 current 6–7 A at 50 km/h, 7–8 A at 60 km/h (K19) | corrected | The pack was "not stated". The page says 4S, with an 850 mAh LiPo or a Li-ion pack. Added to K19, the class table and open questions. | [S14] |
| DJI Avata 2 battery: 2150 mAh, 14.76 V, 31.7 Wh, 145 g, 5–40 °C charging, 23 min at 21.6 km/h (K20) | confirmed | Nothing. | [S16] |
| Avata 2 battery price US$99 and availability | confirmed | Still US$99 and listed out of stock on 27 Nov 2026. | [S16] |
| Avata 2 is the current Avata (K20, summary) | outdated | The Avata 360 launched in March 2026 with a 2,700 mAh pack and about 23 min claimed. Added a note; its real-world figures were not studied here. | [S22] |
| Avata 2 real flight time about 16 min before RTH at 20% (K21) | confirmed | Nothing. | [S17] |
| Betaflight 2026.6 battery profile fields and CLI (K22) | corrected | The release notes only say the app can switch profiles. Names such as `vbatmaxcellvoltage` were internal struct names. The real CLI settings are `bat_capacity`, `vbat_max_cell_voltage`, `vbat_min_cell_voltage`, `vbat_warning_cell_voltage` and so on, and the `battery_profile` command exists. | [S1][S20] |
| Betaflight version status (§1, §3.8, §7) | corrected | 2026.6 is a final release; latest is 2026.6.2 (16 Sep 2026). The Unmanned Tech article was written at release-candidate stage. | [S20][S2] |
| Auto-select by cell count, OSD and radio-switch profile switching | uncertain | The blog says it, the official notes do not. Stays PROBABLE and blog-only. | [S2] |
| India: a model RPAS must be flown within visual line of sight; nano exempt from that condition | confirmed | Added the exact rule: Rule 3(1)(n). The nano reading comes from the india-fpv-goggles-vlos-legality dossier and was not re-read here. | [S21] |
| Semi-solid "350 Wh/kg" Tattu packs are vendor-only (K23) | uncertain | Still no independent FPV test. A search also showed a claimed 380 Wh/kg (January 2026), not confirmed from Tattu. | [S19] |
| Auline 6S 4000 mAh price US$69 (K10, price points) | uncertain | The price is from Oct 2023 and was not re-checked; flagged as stale. | [S7] |
| Worked arithmetic: Wh values, implied watts, Wh/kg, sag, LR4 km per Ah, ratios | confirmed | All recomputed and matched. | model |
