# Mountain surfing and longer flights for scenic FPV: technique, links, failsafe and limits

- **Topic ID:** mountain-and-long-range-flying
- **Part:** J. The scenic dream: places, travel and filming
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

"Mountain surfing" means flying close along a mountainside: diving down slopes, skimming ridgelines and following the shape of the land. "Longer flights" means pushing farther from where you stand. Both are where FPV drones are most often lost, so they come after you have mastered the basics. A leading FPV educator says that if you are new to FPV, you are probably not ready for long-range flying [S34].

Three ideas carry most of the safety. First, radio needs a clear line of sight. A ridge between you and the drone cuts video and control, so stay on your side of every ridge, launch from high ground and climb when the picture breaks up [S1][S34]. Second, your drone measures height from where it took off, not from the ground beneath it. A return-to-home altitude must therefore clear the highest ground on the way back, counted from the launch point [S1][S8][S14]. Third, thin air and cold shrink your margins. At 4,000 m the air is about two-thirds as dense as at sea level, cold batteries sag, and the climb back up uses battery you must keep in reserve [S19][S14][S34].

Near India's borders, satellite navigation can be jammed or faked, so automatic return cannot be trusted there [S32][S33]. Your body matters too: rest at least 48 hours after flying into Leh, keep your hands warm and protect your eyes from snow glare [S22][S24][S26]. In India, hobby flying stays in sight and below 400 ft [S20].

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Readiness for long-range flying, per an established FPV educator | New pilots are "likely not ready"; avoid flying to the other side of mountains or below the tree line | PROBABLE | [S34] | 2025-07 |
| K2 | Betaflight GPS Rescue default return-altitude mode | MAX_ALT: the highest altitude reached since arming plus gps_rescue_initial_climb (default 10 m) | VERIFIED | [S1][S2][S3] | 2026-11 (2026.6.2) |
| K3 | Betaflight FIXED_ALT return altitude | gps_rescue_return_alt above the take-off point (default 30 m, range 5–1,000 m); a rescue that starts higher first descends to it | VERIFIED | [S1][S2][S3] | 2026-11 (2026.6.2) |
| K4 | Betaflight rescue defaults that set its timing | Climb 7.5 m/s; ground speed 7.5 m/s; descent starts 20 m from home; minimum start distance 15 m; minimum 8 satellites | VERIFIED | [S2] | 2026-11 (2026.6.2) |
| K5 | What "altitude" means in Betaflight, INAV and DJI | Height above the arming (take-off) point, not above the ground below; the Avata 2 supports neither height above ground (AGL) nor above sea level (AMSL) | VERIFIED | [S1][S8][S14] | 2026-11 |
| K6 | Betaflight's advice when FPV video is lost | Trigger a switch rescue so the quad climbs to regain video; if video is not back within 20–30 s, cancel, disarm and search | VERIFIED | [S1] | 2026-11 |
| K7 | Betaflight 2026.6 rescue without a valid heading | After climbing, it pitches forward in whatever direction the nose points to learn its heading; compass trust is off by default | VERIFIED | [S3][S4] | 2026-11 |
| K8 | Betaflight Stage 1 failsafe defaults | Last values held 0.3 s, then zero throttle with centred sticks until 1.5 s; Stage 2 default DROP; set level mode and hover throttle when Stage 2 is GPS Rescue | VERIFIED | [S5][S2] | 2026-11 (2026.6.2) |
| K9 | INAV default return-to-home altitude | nav_rth_alt_mode = AT_LEAST with nav_rth_altitude = 10 m above launch; climbs first; never descends to reach it | VERIFIED | [S8] | 2026-11 (master docs) |
| K10 | INAV RTH TrackBack | Since 6.0.0 (25 Mar 2023): retraces the flown route for up to 500 m (settable 50–2,000 m), never below the start altitude; off by default | VERIFIED | [S8][S9] | 2026-11 |
| K11 | INAV's option for poor GPS coverage "in the mountains" | nav_rth_climb_ignore_emerg = ON climbs to the RTH altitude before an emergency descent; default OFF descends at once when RTH starts without a GPS fix | VERIFIED | [S8] | 2026-11 (master docs) |
| K12 | INAV height above ground | Rangefinder "surface mode" capped at 10 m (default 2 m); INAV 10.0 RC2 (29 Sep 2026; stable planned for December) adds experimental SRTM1 (30 m grid) map data on an SD card, H7 and F4 boards only | VERIFIED | [S8][S9][S10][S11] | 2026-11 |
| K13 | ArduPilot terrain-relative return | RTL_ALT_TYPE = 1 makes RTL use terrain data, but ArduPilot "currently" does not recommend it; SRTM accuracy about 10 m typical, 35 m error seen at a ski-hill peak | VERIFIED | [S13] | 2026-11 |
| K14 | DJI Avata 2 return to home | No obstacle detection during RTH; beyond 20 m it climbs to the RTH altitude (or keeps a higher current altitude) and flies straight home; on signal loss it first flies 50 m back along its route | VERIFIED | [S14] | 2026-11 (manual v1.0) |
| K15 | DJI Avata 2 high-altitude cautions | Above 3,000 m, reserve at least 20 m vertical and 25 m horizontal braking distance; performance limited above 5,000 m | VERIFIED | [S14] | 2026-11 (manual v1.0) |
| K16 | Rated maximum take-off altitude | Neo 2 2,000 m; Antigravity A1 4,000 m (3,000 m with the high-capacity battery); Avata 360 4,500 m; Avata 2 5,000 m | VERIFIED | [S14][S16][S17][S18] | 2026-11 |
| K17 | Rated operating temperature | −10 to 40 °C for Avata 2, Goggles 3, RC Motion 3, Neo 2, Avata 360 and A1 | VERIFIED | [S14][S16][S17][S18] | 2026-11 |
| K18 | DJI vision positioning limits that matter in mountains | Fails near pure-white or highly reflective surfaces, water and surfaces above 40,000 lux; works best 0.5–10 m above ground | VERIFIED | [S14] | 2026-11 (manual v1.0) |
| K19 | Standard-atmosphere air density | 0.911 kg/m³ at 3,000 m (74% of sea level); 0.865 at 3,500 m (70%); 0.821 at 4,000 m (67%); 0.738 at 5,000 m (60%) | VERIFIED (computed from the NASA model) | [S19] | stable |
| K20 | Ideal hover power at a fixed weight | Scales with 1/√(density): about +16% at 3,000 m, +22% at 4,000 m, +29% at 5,000 m; real losses are larger | PROBABLE (ideal momentum theory) | [S19] | stable |
| K21 | India's green-zone ceiling | 400 ft (120 m) "vertical distance"; above it is yellow zone, needing air traffic control permission; the definition does not say what the 400 ft is measured from | VERIFIED | [S20][S21] | 2026-11 |
| K22 | Visual line of sight (VLOS) in the Drone Rules 2021 | Appears only in the "model remotely piloted aircraft system" definition ("operated within visual line of sight"); the Rules contain no BVLOS provision | VERIFIED | [S20] | 2026-11 |
| K23 | A drone lost in a ravine is an "accident" | Includes a drone that "goes missing or is completely inaccessible"; report on DigitalSky within 48 hours (Rule 30) | VERIFIED | [S20] | 2026-11 |
| K24 | Leh acclimatisation rule | Tourists arriving in Leh "have to undergo atleast 48 hours acclimatization" before higher areas such as Khardung La and Pangong | VERIFIED | [S22][S23] | 2026-11 |
| K25 | CDC altitude-illness thresholds | Risk from a sleeping altitude of 2,450 m; flying in to above 3,400 m gives illness rates approaching 50%; above 3,000 m raise sleeping altitude ≤500 m per night; only mild exercise for 48 hours | VERIFIED | [S24] | 2025-04 (2026 edition) |
| K26 | Acute mountain sickness (AMS) timing | Onset usually 2–12 hours after arrival; resolves within 12–48 hours without further ascent | VERIFIED | [S24] | 2025-04 |
| K27 | UV and snow glare at altitude | UV rises 10–12% per 1,000 m; fresh snow reflects up to 80% of UV and can double exposure | VERIFIED | [S26] | stable (2002) |
| K28 | Cold-work thresholds (ACGIH, via CCOHS) | Warming breaks when wind chill is −7 °C or lower; insulate metal handles in any below-freezing work (0 °C or lower); gloves below 4 °C where fine dexterity is not needed | VERIFIED | [S29] | 2025-01 |
| K29 | Effects of GNSS spoofing (aviation) | Harder to detect than jamming; misleading position and GNSS altitude, uncommanded turns, insufficient terrain clearance | VERIFIED | [S32] | 2026-07 |
| K30 | India–Pakistan border spoofing | Listed as a new GPS-spoofing location in July 2024 (airliner data) | PROBABLE | [S33] | 2024-09 |

## 3. Detailed findings

This dossier covers technique, links, failsafe settings, hold modes, lost-drone tools, skill gates and the pilot's body for mountain and longer scenic flights. It deliberately leans on neighbouring topics, all still in review when this was written: altitude physics, battery warming and wind belong to **flying-environment-india**; GNSS-interference facts, hold-mode requirements and lost-drone electronics to **gps-failsafe-recovery**; turn-back thresholds for link quality (LQ) and signal strength (RSSI) to **radio-control-link-and-transmitters**; how 400 ft is measured over slopes to **india-airspace-map-zones**; goggle legality to **india-fpv-goggles-vlos-legality**; and the recover-or-abandon decision to **crashes-maintenance-repair**.

**What the words mean.** *Mountain surfing* is community slang (no formal definition was found) for flying low along a mountainside: following ridgelines, diving down slopes and cliff faces, and pulling up along the terrain. *Long range* has no fixed distance. Oscar Liang's working definition is flying far enough that a crash would probably mean losing the drone for good; reaching 5 km is a common first milestone [S34]. In India, hobby flying must stay in sight, so "longer flights" here means longer *in time and terrain*, not in distance beyond sight (§3.6).

### 3.1 How do mountain surfers keep link and video behind ridges?

**Short answer: they don't fly behind ridges.** Experienced pilots arrange the flight so that a ridge never comes between their antennas and the drone. Oscar Liang's long-range guide says to keep the drone in line of sight, keep altitude in mind, and avoid "going to the other side of mountains" or flying below the tree line. He also says to study the area for blind spots before take-off and to rehearse the flight path in your head [S34].

**Why a ridge is fatal for the link.** The 5.8 GHz video and 2.4 GHz control links that beginners use need a clear straight line. DJI's own figures for the Avata 2 show the scale: up to 13 km unobstructed (FCC) or 10 km (CE), but only about 0–0.5 km when obstructed by buildings and 0.5–3 km when obstructed by trees [S14]. DJI publishes no figure for terrain. A rock ridge is a solid block, closer to the buildings case than the trees case (inference). The radio physics (diffraction, Fresnel zone) belongs to rf-antennas-fundamentals.

**The techniques mountain pilots use:**

1. **Launch from the highest practical vantage point and fly the bowl in front of you.** From a high point you look *down* on the slope you fly, so the drone stays in your line of sight while it dives. A fixed ground-station antenna helps because it does not move with your head [S34]. The flight should stay inside the area you can see from where you stand (researcher's summary of [S34]).
2. **Aim the antennas.** Directional antennas work like a torch, omnidirectional ones like a bulb. Pairing a directional (patch) antenna with an omni on a diversity video receiver gives range in front plus coverage around you. A patch set suits pilots who stand at the edge of the area and fly out in front. The omni should be long enough that your head does not block it [S37]. Oscar Liang also suggests picking a landmark, aiming the antennas at it and keeping the drone near that line [S34].
3. **Mind the antenna's blind spots when the drone is far below or above you.** A dipole radiates like a doughnut: weakest off its tips, strongest from its sides. Do not point the radio's antenna tip at the drone. When the drone is directly above you, a horizontal radio antenna may work better than a vertical one [S36]. Omni video antennas are also weakest straight up and down; "don't fly over yourself" [S37]. The same geometry applies when you dive far below a summit: turn the antenna so its side faces the drone (researcher's application of [S36]).
4. **Set up the quad's receiver properly.** Use two receiver antennas in different places so the frame, battery or camera cannot block both [S34]. Keep the active elements away from carbon fibre and electronics. For long-range cruising, Oscar Liang found two vertical, parallel antennas on opposite sides gave stronger RSSI and steadier LQ; tilting them back keeps them vertical in forward flight [S36].
5. **Choose link settings for margin, not speed.** Slower ExpressLRS packet rates can hear fainter signals: the sensitivity limit runs from −105 dBm at 500 Hz on 2.4 GHz to −123 dBm at 25 Hz on 900 MHz [S41]. Oscar Liang's example, 500 Hz (−105 dBm) against 50 Hz (−117 dBm), is a 12 dB gain. Since every 6 dB roughly doubles free-space range, that is about four times the range (10^(12/20) ≈ 4.0) [S34]. He also finds 250 mW of transmit power plenty in line of sight, and higher power can add interference to your own video [S34]. He suggests moving from 2.4 GHz to 900 MHz only "if you need even more range or penetration" [S34]; whether India's 865–867 MHz band suits your gear is for india-wireless-wpc. When to turn back on LQ and RSSI is set by radio-control-link-and-transmitters.
6. **Know how your video warns you.** Analog video fades into static gradually, giving early warning, and reconnects almost at once. DJI and Walksnail can show a clear picture one moment and nothing the next, and can take a moment to recover, so watch the bitrate number [S34]. On ExpressLRS, LQ stays near 100% and then falls off a cliff; RSSI in dBm is the early warning [S41].
7. **When the picture breaks up, climb.** Turning round low keeps the ridge in the way. Betaflight's guide says a switch-triggered GPS Rescue "should quickly climb high enough to get video back". If video is not back within 20–30 s, cancel the switch, disarm and start searching, so the quad stays near where video was lost and keeps battery [S1]. A DJI Avata 2 set to RTH on signal loss first flies 50 m back along its route, then returns [S14].
8. **Don't fly from inside a car to stay warm.** The metal body weakens radio and video links, and observer and VLOS rules still apply [S35].

**What this means for you:** stay on your side of every ridge, launch high, keep the drone in the bowl you can see, and climb, not turn, when the picture breaks up.

### 3.2 How should failsafe and return altitude be set relative to terrain?

Basic failsafe behaviour and testing are covered in gps-failsafe-recovery. This section adds what changes when the ground is not flat.

**Principle 1: every altitude number is "above take-off", not "above the ground".**
- Betaflight zeroes its GPS and barometer altitude on arming. FIXED_ALT is "in metres above take-off altitude" [S1].
- INAV's home is where the craft was first armed, and nav_rth_altitude is an altitude "above launch point" [S8].
- The DJI Avata 2 manual is explicit: neither AGL nor AMSL is supported, and the height shown "is the height from the aircraft takeoff point to the aircraft" [S14].
- Two exceptions exist, and neither is for beginners. ArduPilot can fly its return at a height above terrain from a terrain database, but its own documentation says this is "currently ... not recommended" because of an edge case where terrain data is unavailable [S13]. INAV 10.0 adds an experimental height above ground taken from SD-card terrain data; it is still a release candidate [S9][S10].

So if you launch from a summit and fly out over a valley, the screen may show 0 m while the drone is hundreds of metres above the valley floor. If you launch in a valley and fly up a slope, "+150 m" may mean 10 m above the rocks.

**Principle 2: returns fly straight lines and do not see terrain.** Betaflight's rescue climbs, turns towards home and flies straight home [S1]. During RTH the Avata 2 cannot detect or avoid obstacles; beyond 20 m from home it climbs to the RTH altitude and flies back [S14]. Only INAV's **TrackBack** retraces the flown path (for up to 500 m of track by default), never descending below the start altitude, and it is off by default [S8][S9]. DJI's 50 m backtrack on signal loss is a small version of the same idea [S14][S15].

**Principle 3: choose a mode that never starts by descending.**

| System and mode | Target altitude | Can it descend at the start? |
|---|---|---|
| Betaflight MAX_ALT (default) | Highest altitude since arming + initial climb (10 m) | No [S1][S3] |
| Betaflight CURRENT_ALT | Current altitude + initial climb (at least the initial climb) | No [S3] |
| Betaflight FIXED_ALT | gps_rescue_return_alt above take-off (default 30 m) | **Yes**: the climb phase ascends or descends to the target [S1][S3] |
| INAV AT_LEAST (default) | At least nav_rth_altitude (10 m) above launch | No [S8] |
| INAV FIXED ("CONST") | Climbs or descends to nav_rth_altitude | **Yes** [S8] |
| DJI Avata 2 | RTH altitude, or current altitude if higher | No [S14] |

Betaflight says MAX_ALT is useful when the pilot climbs over the highest objects in the flight path before risking a failsafe [S1]. Its own source code confirms that FIXED_ALT can command a descent: if the quad is above the target when the rescue starts, it descends at gps_rescue_descend_rate (default 1.5 m/s) before turning for home [S2][S3].

**The return-altitude rule (researcher's synthesis):**

> Return altitude above launch ≥ (highest ground on any straight line home from where you will fly − launch elevation) + margin.

- *Margin.* Map elevations are not exact: ArduPilot reports about 10 m typical error for SRTM terrain data and 35 m at one ski-hill peak [S13]. GNSS vertical hover accuracy is about ±0.5 m on the Avata 2 [S14], and Betaflight's altitude hold manages 0.5–1 m in good conditions [S6]. A margin of 30–40 m plus tree height is a reasonable starting point for reviewers to challenge.
- *Legal check.* If the rule gives more than 120 m above launch, the flight cannot stay under India's 400 ft green-zone ceiling on any reading (§3.6), because the return arrives over the launch point at that height before it descends. Choose another spot.
- *Mode check.* Use MAX_ALT (Betaflight), AT_LEAST or MAX (INAV), or a DJI RTH altitude set before every flight [S14][S15]. With MAX_ALT, climb to the safe return height early in the flight, near home and within the 120 m limit, so the maximum altitude it records is already a safe one [S1].

Worked cases are in table 4.2. They show that launching *above* your flying area is the safer geometry for failsafe, and launching *below* it with FIXED_ALT is the dangerous one.

**Further terrain-specific settings:**
- **Stage 1 near slopes.** By default Betaflight holds the last stick values for 0.3 s, then drops throttle to zero until Stage 2 at 1.5 s. Betaflight says that with GPS Rescue as Stage 2 you must set a hover or slow-descent throttle and level mode, or the quad "may crash in Stage 1 before the Rescue has time to start" [S5][S1]. Free fall over the 1.2 s of idle is at most ½ × 9.81 × 1.2² ≈ 7 m (ignoring drag and idle thrust), while a quad at 15 m/s coasts about 22 m forward in the 1.5 s. Skimming a slope at 5 m leaves no room.
- **Heading.** In Betaflight 2026.6 the compass is ignored until you set trust_mag = ON, and a compass-free quad needs clean nose-forward flight to learn its heading [S4]. The 2026.6.2 source shows what happens otherwise: after climbing, a rescue without a valid heading pitches the quad forward in whatever direction the nose points to recover its heading [S3]. Over terrain, that forward flight is safe only if the return altitude clears the ground ahead. A calibrated, trusted compass (which Betaflight's developers strongly recommend where a reliable rescue matters [S4]) or a straight run before the risky part of the flight removes the problem.
- **Home point.** Betaflight resets home at every arm unless gps_set_home_point_once is ON. If you disarm in a bad spot and re-arm, the rescue flies to the new arm point [S1]. When you hike to a new vantage point, re-arm there on purpose.
- **Distance-dependent failsafe (INAV).** failsafe_min_distance with failsafe_min_distance_procedure (default DROP) lets an INAV quad drop when close and return when far [S8]. INAV also abandons RTH for an emergency landing if its distance grows by 500 m (meant to catch fly-aways), and lands after a short timeout if the GPS fix is lost during RTH [S8].
- **INAV's mountain option.** By default, an INAV RTH that starts without a GPS fix descends at once. With nav_rth_climb_ignore_emerg = ON it first climbs to the RTH altitude. INAV's documentation says this is for poor GPS coverage "in the mountains": climbing "might improve GPS coverage" and let the craft return instead of landing somewhere it cannot be recovered [S8]. This helps when terrain hides satellites, not when GNSS is jammed or spoofed (§3.4).
- **A rescue from below is slow.** Using Betaflight defaults (7.5 m/s climb and ground speed [S2]): a quad 250 m below a summit launch and 600 m out, whose maximum altitude was +15 m, must climb to +25 m. That is 275 m ÷ 7.5 m/s ≈ 37 s, then 600 m ÷ 7.5 m/s = 80 s of flying, about 117 s before descending. Oscar Liang puts a 5-inch quad's flight at about 6 minutes on a 4S 1,500 mAh pack [S34], so the rescue alone needs about a third of a full pack. In the documented pre-2026.6 checks, a climb rate below half the set rate for a cumulative 10 s fails the rescue and disarms the quad; 2026.6 revised the checks and attempts a controlled descent instead [S1][S4].
- **DJI.** Set the RTH altitude before every flight [S14]. DJI's Neo 2 manual asks for an RTH altitude "higher than all obstacles" where its Advanced RTH cannot bypass them [S15].

**What this means for you:** before a mountain flight, find the highest ground between your launch point and everywhere you plan to fly, set a return altitude above it in a mode that never descends first, check that it stays under 120 m, and test the setup at home first.

### 3.3 How should flights be planned differently at 3,000–5,000 m?

The physics is owned by flying-environment-india, which was not yet written when this dossier was. The numbers below are standard-atmosphere estimates to reconcile with that dossier.

**Thinner air.** NASA's standard-atmosphere model gives the density figures in table 4.4: about 74% of sea level at 3,000 m, 67% at 4,000 m and 60% at 5,000 m [S19]. Lift is proportional to air density at a given speed, and a propeller blade is a rotating wing [S19]. NASA's simple momentum theory gives the ideal thrust of a propeller disc as F = ½ρA(Ve² − V0²) with Vp = ½(Ve + V0) [S19]. In a hover (V0 = 0), Ve = √(2F/ρA), so the ideal power P = F × Vp = F^1.5 / √(2ρA). At the same weight, ideal hover power therefore rises by 1/√(ρ/ρ0): +16% at 3,000 m, +19% at 3,500 m, +22% at 4,000 m and +29% at 5,000 m. Ideal hover time falls to 86%, 84%, 82% and 78% respectively (researcher's derivation; NASA notes that real losses need more detailed theory) [S19].

**What the manufacturers say:**
- DJI's flight times are measured at sea level in still air: Avata 2 about 23 min, Neo 2 about 19 min, Avata 360 about 23 min [S14][S16][S17].
- The **Neo 2 is rated only to 2,000 m take-off altitude**. Its manual says to be careful from 2 km above sea level and "DO NOT fly above the specified altitude" [S15][S16].
- The Avata 2 manual says that above 3,000 m you should reserve at least 20 m of vertical and 25 m of horizontal braking distance, and that performance is limited above 5,000 m [S14].
- Cold compounds thin air. Avata 2 battery capacity is "significantly reduced" between −10 and 5 °C; DJI advises keeping the battery above 20 °C and ending the flight at the first low-voltage warning, and notes that cold reduces wind resistance [S14]. Oscar Liang sees more voltage sag in the cold and advises warm packs, gentler flying and landing earlier [S35]. Battery chemistry belongs to batteries-energy-flight-time and pre-warming practice to flying-environment-india.

**Shorter flights and bigger reserves.**
- *Measure, don't guess.* Oscar Liang's method: fly a short test first; if 1 km out and back uses less than half the battery, about 2 km is the most you can do on a full pack [S34]. At altitude, do this at the site.
- *The climb back is paid at the end.* After flying down a mountain or cliff, Oscar Liang reminds pilots to budget extra battery for climbing back up [S34]. DJI warns that with a large difference between current and RTH altitude, the battery needed "cannot be calculated accurately", because wind differs at different altitudes [S15].
- *Worked example (Avata 2).* The 31.7 Wh battery and 23 min hover give about 82.7 W at sea level (31.7 Wh ÷ 0.383 h) [S14]. At 3,500 m the ideal factor makes that about 98.5 W, or roughly 19 minutes before cold and wind. Climbing 300 m at the 6 m/s Normal-mode maximum takes 50 s: about 1.37 Wh of hover-level power plus 0.31 Wh of lifting work (0.377 kg × 9.81 × 300 m), so at least 5% of the pack [S14][S19]. A 5-inch quad with a 6-minute pack [S34] climbing 300 m at an assumed 10 m/s spends 30 s, about 8% of its whole flight time, and the climb happens on the emptiest, coldest pack.
- *Planning rule (researcher's synthesis for reviewers):* where the return is uphill or upwind, turn back with at least 60% of usable energy left on the first flights at a new site, and refine from measured consumption.

**Gentler manoeuvres.** Less air means less thrust in reserve, longer braking distances [S14] and slower recovery from dives. Oscar Liang advises avoiding full-throttle punch-outs and watching sag in the cold [S35]. Wind adds risk. The FAA explains that air flows smoothly up the windward side of a mountain, but on the leeward side it becomes turbulent and "tends to push an aircraft into the side of a mountain", with severe downdrafts in valleys and canyons [S31]. The Avata 2, Neo 2 and Avata 360 are all rated for winds up to 10.7 m/s [S14][S16][S17]. Wind forecasting is covered in flying-environment-india.

**What this means for you:** plan a flight at 3,500–5,000 m to be about a fifth shorter than at sea level before cold and wind, budget the climb back, give manoeuvres extra room, and do not fly a DJI Neo 2 above 2,000 m.

### 3.4 How should failsafe be planned where GNSS may be jammed or spoofed near borders?

The dated list of reported interference areas is owned by gps-failsafe-recovery. That dossier found airliner data showing daily spoofing on the India–Pakistan border since May 2024 and no reports for any Himalayan destination, which it rightly calls "unknown", not "clear". This session confirmed that OPSGROUP's September 2024 report lists the India/Pakistan border as a new spoofing location in July 2024 [S33].

**What jamming and spoofing do.** EASA defines jamming as intentional radio interference that stops receivers locking on to satellites, and spoofing as counterfeit satellite signals that make receivers compute wrong position, navigation and timing. Jamming is usually obvious at once; spoofing is harder to detect and riskier. EASA's list of effects includes misleading position and GNSS altitude, uncommanded turns and "insufficient terrain/obstacle clearance" [S32]. All three matter for a return-to-home in the mountains.

**The terrain twist.**
- A *spoofed* fix can send a rescue towards a false home at a false height. Betaflight warns that false GPS data "may send the craft the wrong way without any way of knowing" [S1]. In terrain, a wrong altitude can put the return path into the hillside (inference from [S1] and [S32]).
- A *jammed* fix means no return at all. Betaflight disarms (2026.6: attempts a controlled descent), INAV makes an emergency landing, and DJI drones descend and land or drift without GNSS [S1][S4][S8][S14][S15].
- **Valleys hide satellites even without interference.** Betaflight's altitude hold needs many satellites, "some of them must be low to the horizon" [S6], which a deep valley blocks. DJI's Neo 2 manual says to avoid "mountains and trees blocking GNSS signals" [S15]. INAV's climb-before-emergency-descent option exists for this case [S8]. Tell the two causes apart: climbing can restore satellites hidden by terrain, but it cannot fix jamming or spoofing, and near a border it may take the drone higher into an interference source's line of sight (inference).
- **Jamming equipment.** DJI advises keeping more than 200 m from strong interference sources, including "drone jamming equipment" [S14]. Counter-drone deployments in India are covered (non-operationally) by india-police-orders-and-security-areas.

**The safest plan where GNSS cannot be trusted** (researcher's synthesis, consistent with gps-failsafe-recovery):
1. **Use a failsafe that does not depend on satellites.** Betaflight's default DROP; INAV's LAND or DROP rather than RTH; on DJI, Signal Lost Action set to Land rather than RTH [S5][S8][S14][S15]. Accept that in the mountains a drop is probably a lost drone.
2. **Don't rely on hold or rescue switches.** Fly Angle or Acro yourself. This requires that you can fly without satellite help. Many goggle-drone beginners cannot, which by itself makes border areas off limits for them.
3. **Fly close, low and in sight, over ground where a falling drone harms no one.** Keep the drone where a link loss is unlikely in the first place (§3.1).
4. **Watch for symptoms**: satellite count falling, position or altitude jumping, ground speed shown while hovering, a home arrow pointing the wrong way (details in gps-failsafe-recovery). On any symptom, take manual control and land.
5. **Check the law first.** Whether you may fly near a border at all is decided by india-airspace-map-zones, india-police-orders-and-security-areas and destination-atlas-himalaya, not by this dossier.

**What this means for you:** near a border, plan as if GPS will lie to you. Use a drop or land failsafe, fly by hand and keep the drone close.

### 3.5 How do mountain pilots use hold modes, trackers and buzzers, and what are their limits over terrain?

**Hold modes.** Betaflight added Altitude Hold and Position Hold in 2025.12 [S6]; their requirements and failure modes are owned by gps-failsafe-recovery.
- *How pilots use them.* Oscar Liang sees Position Hold as "extremely useful for emergency situations": stopping to talk to someone, or taking off the goggles for a drink. He uses it mainly for emergencies, calls it "not foolproof (yet)", and says it is less aggressive than the DJI Avata 2's brake button [S38]. On a ridge that means a pause while you check your footing, the spotter's call or the sky.
- *Limits over terrain:*
  - Altitude Hold keeps a constant *altitude*, measured from the take-off reference, and adjusts it at 5 m/s at full stick. It does not follow the ground, so a rising slope under a holding quad simply gets closer [S6].
  - Betaflight warns that a barometer can cause altitude errors in gusts and wind, close to the ground, and when temperature or airspeed changes [S6]. Oscar Liang also blames wind and airspeed for barometer errors [S38].
  - Engaging Altitude Hold during a fast drop causes overshoot and a bounce back. Position Hold gives up if it cannot stay within 10 m of its start point, and needs a valid heading [S6].
  - In a lee-side downdraft the quad may not be able to hold at all (inference from [S31]).
  - DJI vision positioning works best 0.5–10 m above ground and fails over pure-white surfaces (snow), reflections, water and very bright surfaces (above 40,000 lux) [S14]. Without GNSS, DJI tells Neo 2 pilots not to fly more than 10 m above the ground; abnormal positioning puts it into ATTI mode, where it drifts [S15]. Flying off a cliff edge removes the ground the vision system was using.
  - INAV's terrain-following "surface mode" uses a rangefinder and is capped at 10 m above ground [S8][S11]. It is a low-altitude tool, not a mountain safety net.

**Trackers.** The word covers two different tools.
- *Lost-model trackers.* An Apple AirTag has no GPS of its own and relies on passing Apple devices. Oscar Liang says it is much less useful after a crash in a remote field, mountain or forest, where nobody passes [S39]. The most dependable "tracker" in the mountains is your own data: GPS coordinates on the OSD (and so in the goggle recording), on the radio's telemetry screen or logged by the radio. Copy them into a map. The coordinates may lag the crash point, and a quad can "tumble" away from the last fix [S39]. DJI adds Camera View Before Loss (the cached 30 s before signal loss), ESC beeping and Find My Drone in the DJI Fly app [S14].
- *Antenna trackers.* These are motorised ground antennas that turn to follow the aircraft using telemetry such as LTM or MAVLink, which INAV can send [S11]. They serve flights far beyond sight and are not needed for lawful VLOS flying in India.

**Buzzers.** A standard flight-controller beeper reaches about 89 dB at 20 cm [S40], and you must be within roughly 50 m to hear it. Motor beeps carry only a few metres [S39]. Both die if the LiPo is thrown out in the crash. Self-powered buzzers keep going: VIFLY Finder Mini (3 g, up to 7 h) and Finder V2 (5 g, up to 30 h), or a stand-alone, motion-triggered beacon (up to 30 h per charge) [S40]. Over terrain, wind, rushing water and snow are likely to cut that ~50 m hearing range, and a quad that rolled down a gully can be far below where the DVR shows it fell (inference). An RSSI locator script on an EdgeTX radio helps close in while the quad still has power [S39].

**After the search.** Do not climb, descend cliffs or step onto snow or ice to reach a quad; that decision belongs to crashes-maintenance-repair. A drone that "goes missing or is completely inaccessible" counts as an accident under the Drone Rules, reportable on DigitalSky within 48 hours [S20]; how this applies to hobby drones is analysed in india-drone-law-in-force.

**What this means for you:** use hold as a pause button, not a safety net. In the mountains, carry a self-powered buzzer and record coordinates and DVR on every flight.

### 3.6 Which skill gates and legal limits (VLOS, 400 ft) apply?

**Legal limits (primary text; interpretation belongs to the law topics).**
- **400 ft.** The green zone extends to "a vertical distance of 400 feet or 120 metre"; the airspace above it is yellow zone, needing permission from air traffic control [S20][S21]. Rule 22 forbids red- or yellow-zone flights without permission, and Rule 21 requires the remote pilot to check the DigitalSky platform for restrictions in the intended area before every flight [S20].
- **What the 400 ft is measured from is not defined.** The definition says "vertical distance" without saying whether it is measured from the ground below or from the take-off point [S20]. Drones cannot help, because they display height above take-off [S1][S14]. india-airspace-map-zones decides this.
- **Conservative practice until then (researcher's suggestion):** stay within 120 m both of the take-off point and of the ground beneath the drone. That rules out launching from a cliff top and flying out over a deep valley, where the ground can be hundreds of metres below.
- **VLOS.** The Drone Rules use "visual line of sight" once, in the definition of a model drone ("operated within visual line of sight"), and contain no BVLOS provision [S20]. How this applies to nano drones and goggle flying is analysed in india-fpv-goggles-vlos-legality. DJI's manuals also say to fly only within visual line of sight [S14][S15].
- **How far is "in sight"?** India gives no distance. As a comparison only, the UK requires that you can see the drone "clearly enough that you can tell which way it's facing", without goggles or screens; FPV pilots there must have an observer with them [S42]. For a small quad against a mountainside, that is a short distance. No measured figure was found (§10).
- **What this rules out.** Long-range FPV in the usual sense (kilometres beyond sight) [S34] has no lawful hobby route in India.
- **General duties.** Rule 26 forbids flying in a way that endangers people or property [S20].

**The "not for beginners" gate.** Oscar Liang says pilots new to FPV are "likely not ready" for long-range flying and should first gain a great deal of general flying experience [S34]. The learning-curve dossier recommends drill-based gates over hour quotas. The gate below is the researcher's synthesis for teachers and reviewers to challenge; skill-ladder-and-practice-plan owns the general ladder and should absorb it as its "first mountain trip" gate. Each item cites its basis.

| Gate | Pass before your first mountain flight | Basis |
|---|---|---|
| **A. Skill** (at your local field, same drone and settings) | 1. Fly full packs smoothly in your normal mode with no crash for about 10 consecutive packs (suggested). 2. Fly and land without satellite help (Angle or Acro on an FPV quad; on a DJI goggle drone, bring it back by hand when it drifts without GNSS). 3. Practise the video-loss drill: climb straight up, then return. 4. Read OSD height, distance and home arrow without thinking. 5. Pass the line-of-sight recovery drill in skill-ladder-and-practice-plan. | [S34][S1][S15] |
| **B. Setup** | 1. Failsafe tested on the bench and in the field (gps-failsafe-recovery). 2. If you use GPS Rescue: a home lock of 8–10 or more satellites, MAX_ALT, Stage 1 level mode with hover throttle, heading solved (trusted compass or a straight run), and many switch tests. 3. OSD shows altitude, distance, home arrow, satellites, LQ/RSSI, voltage and mAh, and coordinates; alarms set (radio topic). 4. Self-powered buzzer; DVR recording every flight. 5. Battery use per minute known for this drone. | [S1][S2][S4][S5][S34][S39][S40] |
| **C. Site and law** | 1. Green zone and local orders checked (Rule 21; the police-orders topic and the destination atlas). 2. The whole flight stays visible from where you and your spotter stand, with no ridge between. 3. The return altitude needed is under 120 m. 4. Not in or near a reported GNSS-interference or military area, or a GNSS-free plan is in place. | [S20][S21][S33] |
| **D. Body and conditions** | 1. At least 48 hours since flying in to Leh (or equivalent acclimatisation) and no AMS symptoms. 2. Hands warm; gear within its rated −10 to 40 °C. 3. Wind and visibility within limits (DJI: do not fly with visibility below 100 m). 4. UV sunglasses for you and the spotter; goggle lenses shaded. | [S22][S24][S14][S26][S35] |

**What this means for you:** mountain surfing is a second- or third-season goal. The gate above, not an hour count, decides when you are ready.

### 3.7 The pilot's body at altitude: acclimatisation, mountain sickness, cold hands and glare

**Acclimatisation and acute mountain sickness (AMS).**
- *Thresholds.* The CDC Yellow Book 2026 says any unacclimatised traveller sleeping at 2,450 m or higher is at risk. Destinations reached by air above 3,400 m put travellers in a high-risk category, "with rates of altitude illness approaching 50%". Above 3,000 m, sleeping altitude should rise by no more than 500 m per night, with an extra night for every 1,000 m gained [S24]. Leh district's own table puts the district at 2,900–5,900 m (its prose says 2,300–5,000 m), so nearly all of it is above the CDC's risk threshold [S22].
- *Indian rules.* Leh district says all tourists arriving in Leh "have to undergo atleast 48 hours acclimatization" before visiting higher areas such as Khardung La and Pangong Lake [S22]. Ladakh's Tourism Department advisory of 16 June 2022 names Khardung La, Chang La, Pangong, Tso Moriri and Penzi La as places to avoid in the first 48 hours [S23].
- *A disagreement.* Leh district's travel page says road travellers are "automatically acclimatized" by the gradual climb [S22]. The CDC's ascent-rate guidance implies this holds only if the journey itself is slow enough [S24]. Treat the road claim with caution.
- *Symptoms.* AMS feels like a hangover, with headache as the cardinal symptom. It usually starts 2–12 hours after arrival and resolves within 12–48 hours if you go no higher. Confusion, unsteadiness or drowsiness (HACE), or breathlessness at rest (HAPE), are danger signs. Never go higher to sleep with symptoms, and descend if they worsen. Take only mild exercise and no alcohol for the first 48 hours [S24]. Preventive medicine (acetazolamide) is a matter for a doctor [S24].
- *Hiking to a vantage point.* A steep climb with a heavy pack on day one is exactly what the CDC's mild-exercise advice rules out [S24].
- *Symptom overlap (researcher's inference).* AMS symptoms (headache, nausea, dizziness, fatigue [S24]) overlap with goggle-induced motion sickness (goggles-fit-comfort-motion-sickness). If you feel unwell, do not put the goggles on.

**Hypoxia and judgement.** The FAA warns that oxygen shortage affects the brain first: "judgment is impaired, so you may not know you are in trouble" [S25]. By NASA's standard atmosphere, air pressure, and with it the oxygen in each breath, is about 65% of sea level at 3,500 m and 53% at 5,000 m [S19] (FAA: half at 18,000 ft [S25]). Keep plans simple, use a written checklist and let the spotter cross-check settings (researcher's suggestion).

**Cold hands.**
- *Why fingers suffer first.* Fingers, toes, ears and nose are at greatest risk because they have no large muscles to make heat, and the body cuts blood flow to them in the cold. Unacclimatised people lose dexterity, and touching cold metal or stone can cause frostbite. CCOHS's first-aid advice: "never ignore numbness" [S29].
- *Frostbite.* It needs skin exposed at 0 °C or below. Early signs are cold, firm, numb, stinging or painful skin; fingers are among the most affected parts [S28].
- *Wind.* Wind multiplies the chill. At 0 °F (−17.8 °C) with a 15 mph (24 km/h) wind, the wind chill is −19 °F (−28.3 °C), and exposed skin can freeze in 30 minutes [S30].
- *Warming breaks.* The ACGIH recommendations reported by CCOHS call for regular warming breaks when wind chill is at or below −7 °C, insulated metal handles in below-freezing conditions, and gloves below 4 °C where fine dexterity is not needed [S29]. Flying does need fine dexterity, which is the pilot's dilemma.
- *Practical answers.* Oscar Liang's: heated or thin grippy gloves; a transmitter glove (an insulated muff around radio and hands); hand warmers between packs. He finds fingerless gloves not warm enough in real cold [S35]. A pilot whose fingers are numb has lost fine stick control: land and warm up.

**Glare and UV.**
- *More UV, more reflection.* UV rises 10–12% for every 1,000 m of altitude, and fresh snow reflects up to 80% of it. WHO says snow can double overall exposure, "especially at high altitude" [S26]. At 4,000 m that means roughly 40–48% more UV than at sea level before any snow reflection (arithmetic from [S26]).
- *Eyes.* Photokeratitis, including "snow blindness", is the acute eye injury. Wraparound sunglasses blocking 99–100% of UV-A and UV-B are WHO's advice [S26][S27]. CCOHS adds that unprotected eyes in a high wind chill risk frozen corneas [S29].
- *Goggles.* DJI says to keep goggle lenses out of direct sunlight to avoid damaging the screens [S14]. Cold goggles fog: pre-warm them and never take off with fogged lenses [S35].
- *The spotter.* Your spotter is the person keeping the drone in sight, so they need sunglasses too (researcher's suggestion). Spotter duties belong to flying-among-people-india.

**Your footing.** Goggles hide the ground at your feet. Launch and fly seated, well back from edges. The DJI Goggles 3's Real View cameras let you see your surroundings without taking the goggles off [S14] (researcher's suggestion).

**What this means for you:** acclimatise first, fly with warm hands and protected eyes, sit well back from edges, and stop if your head, hands or judgement feel wrong.

### 3.8 What this adds to the learner's questions 3 and 14

**Question 3, "How long (and how far) can each type fly?", in the mountains:**
- *How long.* Manufacturer flight times are sea-level, still-air figures: about 19–23 minutes for current goggle drones [S14][S16][S17][S18], and about 6 minutes for a 5-inch FPV quad on a 4S 1,500 mAh pack [S34]. Thin air alone cuts ideal hover time to about 84% at 3,500 m and 78% at 5,000 m [S19]; cold, wind and the climb back cut it further [S14][S34]. Some drones should not fly there at all: the Neo 2 is rated only to 2,000 m [S16].
- *How far.* For an Indian hobby pilot the limit is not the radio but the law and the terrain. The flight must stay within visual line of sight [S20] and below 400 ft [S20][S21]. A ridge cuts the link at almost any distance [S14][S34]. Long-range figures of kilometres [S34] do not apply.

**Question 14, things a newcomer would not think to ask:**
- Your drone's "altitude" is height above where you took off, not above the ground [S1][S14].
- Return-to-home flies straight lines and cannot see the mountain [S1][S14].
- Feeling fine on the first evening in Leh means little, because altitude sickness and hypoxia creep up [S24][S25].
- Losing a drone in a ravine can create a legal reporting duty within 48 hours [S20].
- GPS can be faked near borders [S32][S33].

## 4. Data tables

### 4.1 Return-altitude behaviour by system (as of 15 Nov 2026)

| System (version) | Altitude reference | Default return height | Path home | Sees obstacles? | Terrain awareness | Sources |
|---|---|---|---|---|---|---|
| Betaflight GPS Rescue (2026.6.2, current since 16 Sep 2026) | Arming point | MAX_ALT: maximum since arming + 10 m; FIXED_ALT default 30 m (5–1,000 m) | Climb (or descend) first, rotate, straight line | No | None | [S1][S2][S3][S7] |
| INAV RTH (9.1.0 stable) | Launch point | AT_LEAST 10 m (never descends); MAX and EXTRA modes available | Climb first, straight line; TrackBack optional (off) | No | Rangefinder surface mode ≤ 10 m; 10.0 RC adds experimental map-based AGL | [S8][S9][S10][S11] |
| ArduPilot Copter RTL | Home, or terrain (RTL_ALT_TYPE = 1, not currently recommended) | RTL_ALT_M default 15 m | Straight line (path planning optional) | Only with proximity sensors and object avoidance | SRTM database (about 10 m typical error) or rangefinder | [S12][S13] |
| DJI Avata 2 | Take-off point (no AGL or AMSL) | User-set before each flight | Under 5 m: land; 5–20 m: straight at current altitude; over 20 m: climb to RTH altitude (or keep a higher current one), straight line; 50 m backtrack first on signal loss | No (during RTH) | None | [S14] |
| DJI Neo 2 | Take-off point | User-set | Advanced RTH plans a path with vision if light allows; otherwise 50 m backtrack, then Preset RTH | Only when vision conditions suit | None | [S15] |

### 4.2 Worked failsafe scenarios over terrain (illustrations, researcher's construction from documented behaviour)

| Scenario | Geometry | Betaflight MAX_ALT | Betaflight FIXED_ALT (30 m) | INAV AT_LEAST (10 m) | INAV TrackBack | DJI Avata 2 (RTH altitude 30 m) |
|---|---|---|---|---|---|---|
| **A. Launch high** (summit), link lost while diving | Drone 250 m below launch, 600 m out; maximum altitude reached +15 m | Climbs 275 m to +25 m (about 37 s at 7.5 m/s), then flies 600 m (80 s): safe if the battery lasts | Climbs to +30 m: similar | Climbs to +10 m, then flies home: clears the summit only if nothing on the path is higher than +10 m | Retraces the dive up to 500 m of track, then normal RTH | Backtracks 50 m, climbs to +30 m, flies straight |
| **B. Launch low** (valley), link lost on the slope | Drone at +150 m, 10 m above the slope, 500 m out | Climbs to (≥150) + 10 m and flies straight home over falling ground: generally safe | **Descends towards +30 m at 1.5 m/s: hits the slope within seconds** | Stays at +150 m (never descends), flies home | Retraces | Keeps +150 m (higher than RTH altitude), flies home |
| **C. Around a spur** (the warned-against case) | Pilot in valley; drone at +40 m behind a spur whose crest is +120 m; maximum altitude +60 m | Climbs to +70 m: **straight line hits the spur** | Climbs to +30 m: **hits the spur** | +40 m: **hits the spur** | Retraces around the spur and regains the link | Backtracks 50 m (may or may not clear), then straight: likely to hit |

Lesson: only a retracing return or a return altitude above the spur saves scenario C. A return altitude above +120 m here would also break the 400 ft limit, so the real answer is not to fly behind spurs at all. Behaviours: [S1][S3][S8][S9][S14]; timing arithmetic from defaults in [S2].

### 4.3 Goggle and camera drones in the mountains: manufacturer limits

| Drone | Take-off weight | Rated max take-off altitude | Rated flight time (sea level, still air) | Operating temperature | Wind rating | Sources |
|---|---|---|---|---|---|---|
| DJI Neo 2 | 151 g (160 g with Digital Transceiver) | **2,000 m** | About 19 min | −10 to 40 °C | 10.7 m/s | [S16][S15] |
| Antigravity A1 | 249 g (standard battery) | 4,000 m (3,000 m with the high-capacity battery) | About 22 min (25 °C, below 50 m) | −10 to 40 °C | — | [S18] |
| DJI Avata 360 | About 455 g | 4,500 m | About 23 min | −10 to 40 °C | 10.7 m/s | [S17] |
| DJI Avata 2 | About 377 g | 5,000 m (performance limited above 5,000 m) | About 23 min | −10 to 40 °C | 10.7 m/s | [S14] |
| DJI Goggles 3, RC Motion 3 | — | — | — | −10 to 40 °C | — | [S14] |
| Typical self-built or BNF FPV quad | Varies | No manufacturer rating found | Pack-dependent (5-inch about 6 min on 4S 1,500 mAh) | Set by battery and electronics | — | [S34] |

Whether each drone can lawfully be bought and flown in India is owned by goggle-drones-and-dji-route and india-legal-status-matrix.

### 4.4 Altitude effects (NASA standard atmosphere; ideal theory)

| Altitude (m) | Air density (kg/m³) | Density vs sea level | Pressure vs sea level (≈ oxygen per breath) | Ideal hover power factor 1/√(ρ/ρ0) | Ideal hover-time factor √(ρ/ρ0) | UV vs sea level (10–12% per 1,000 m) |
|---|---|---|---|---|---|---|
| 0 | 1.227 | 1.00 | 1.00 | 1.00 | 1.00 | — |
| 2,000 | 1.008 | 0.82 | 0.79 | 1.10 | 0.91 | +20–24% |
| 3,000 | 0.911 | 0.74 | 0.69 | 1.16 | 0.86 | +30–36% |
| 3,500 | 0.865 | 0.70 | 0.65 | 1.19 | 0.84 | +35–42% |
| 4,000 | 0.821 | 0.67 | 0.61 | 1.22 | 0.82 | +40–48% |
| 4,500 | 0.778 | 0.63 | 0.57 | 1.26 | 0.80 | +45–54% |
| 5,000 | 0.738 | 0.60 | 0.53 | 1.29 | 0.78 | +50–60% |

Method: T = 15.04 − 0.00649h (°C); p = 101.29 × [(T + 273.1)/288.08]^5.256 (kPa); ρ = p/[0.2869 × (T + 273.1)] [S19]. Standard day only: warm days make the air thinner still (flying-environment-india). Power and time factors are ideal momentum-theory values at a fixed weight, before cold-battery and wind losses. UV figures from [S26], before snow reflection (up to about double [S26]).

### 4.5 Lost-drone tools over mountain terrain

| Tool | Works if the LiPo is thrown out? | Typical reach | Mountain limits | Sources |
|---|---|---|---|---|
| Flight-controller beeper (about 89 dB at 20 cm) | No | About 50 m | Wind, water and snow likely shorten it (inference) | [S40][S39] |
| Motor (DShot) beacon | No | A few metres | As above | [S39] |
| Self-powered buzzer (3–5 g) | Yes, 7–30 h | Hearing range | As above; worth its weight for mountain flights | [S40] |
| OSD or radio GPS coordinates; radio log | Yes (recorded before loss) | Anywhere | Last fix may lag; quad can tumble down a slope; valleys reduce satellites | [S39][S6] |
| DVR review; DJI Camera View Before Loss (30 s) | Yes | Anywhere | Best first step before walking anywhere | [S39][S14] |
| EdgeTX RSSI locator | No | Radio range | Terrain reflections may mislead direction (inference) | [S39] |
| AirTag-type tracker | Yes | Where people with phones pass | Little use in remote mountains | [S39] |
| Antenna tracker (motorised ground antenna) | n/a (keeps the link, not a locator) | — | For beyond-sight flying; not needed within VLOS | [S11] |

### 4.6 Human-factor thresholds in one place

| Hazard | Threshold or figure | What to do | Sources |
|---|---|---|---|
| Altitude illness risk | Sleeping altitude 2,450 m or more; flying in above 3,400 m gives rates near 50% | Acclimatise; no ascent with symptoms; descend if worsening | [S24] |
| Leh arrival | At least 48 h acclimatisation before high areas | Rest, mild activity only; no hikes to ridges on days 1–2 | [S22][S23][S24] |
| AMS onset | 2–12 h after arrival; resolves in 12–48 h | Don't judge your fitness on the first evening | [S24] |
| Hypoxia | Judgement impaired first, often unnoticed | Simple plans, written checklist, spotter cross-check | [S25] |
| Frostbite | Skin at 0 °C or below; fingers most affected | Gloves, warmers; never ignore numbness | [S28][S29] |
| Wind chill | 0 °F (−17.8 °C) + 15 mph (24 km/h) → −19 °F (−28.3 °C): skin can freeze in 30 min | Cover skin; shorten exposure | [S30] |
| Cold work | Warming breaks at wind chill −7 °C or lower | Warm-up break between packs | [S29] |
| UV and snow | +10–12% per 1,000 m; snow reflects up to 80% | Wraparound UV sunglasses for pilot and spotter | [S26][S27] |
| Goggles | Direct sun on the lenses can damage the screens; cold lenses fog | Shade the lenses; pre-warm; never fly fogged | [S14][S35] |

## 5. India-specific notes

- **Ladakh's altitude rules are official and specific.** Leh district requires 48 hours of acclimatisation before high areas, and Ladakh's Tourism Department names the passes and lakes to avoid in that period [S22][S23]. Nearly all of Leh district is above the CDC's 2,450 m risk threshold: the district's table gives 2,900–5,900 m and its prose 2,300–5,000 m [S22][S24]. The district warns that air travellers from Delhi, Mumbai, Chandigarh, Jammu or Srinagar "are prone to suffer from altitude sickness" [S22]; this is the rapid ascent by air that the CDC treats as high-risk above 3,400 m [S24] (Leh's exact airport and town altitudes were not verified here, §10).
- **A likely first goggle drone is rated below the Himalaya.** The DJI Neo 2, named as an example in the guardians' P4 starter path, is rated only to 2,000 m take-off altitude [S16]. That is below every part of Leh district [S22]. The Avata 2 (5,000 m), Avata 360 (4,500 m) and A1 (4,000 m) are rated higher [S14][S17][S18]. This matters for starter-paths-and-roadmap and destination-atlas-himalaya.
- **Winter cold is outside every rating.** Leh district lists a temperature range of +26.17 °C to −20.53 °C [S22]. DJI drones, goggles and controllers are rated only down to −10 °C [S14][S16][S17], so winter flying in Ladakh is outside manufacturer limits.
- **Borders are close.** Leh district is bounded by Pakistan-occupied Kashmir to the west and China to the north and east [S22]. GNSS spoofing is documented along the India–Pakistan border [S33], and none was found reported for Himalayan destinations (gps-failsafe-recovery). Treat border districts as "GNSS cannot be trusted" by default (§3.4). Whether flying there is lawful at all is for the airspace, police-orders and Himalayan atlas topics.
- **400 ft over Indian slopes is unresolved in the primary text** (§3.6) [S20]. Until india-airspace-map-zones rules, keep within 120 m of both the launch point and the ground below.
- **Offline planning.** Betaflight 2026.6's new Preflight tab shows density altitude, elevation and weather, and fetches NOTAMs and airspace data from FAA, OpenAIP or EUROCONTROL sources [S4]. It needs an internet connection and does not show India's DigitalSky zones, so it never replaces the Rule 21 map check. Connectivity and offline proof belong to destination-atlas-himalaya and first-scenic-flight-playbook.
- **Snow, lakes and glare defeat DJI vision sensors.** Himalayan snowfields, bright scree and lakes are exactly the "pure white", "reflective" and "water" surfaces DJI lists as vision-positioning failures [S14]. Flying over them means relying on GNSS, which is where §3.4 bites.
- **A drone lost in a ravine can be a reportable accident** under Rule 30 (48 hours, DigitalSky) [S20]; applicability is analysed in india-drone-law-in-force.
- **Monsoon cloud and fog.** DJI says not to fly with visibility below 100 m [S14]. Fog and cloud also end VLOS; seasonal patterns belong to flying-environment-india.

## 6. Misconceptions & beginner pitfalls

- **Myth: "RTH altitude 30 m means 30 m above the ground."** → It is 30 m above the take-off point in Betaflight, INAV and DJI [S1][S8][S14]. Over a valley that can be hundreds of metres above the ground; beside a rising slope it can be underground.
- **Myth: "Return-to-home will fly back the way it came."** → Betaflight and DJI fly straight lines (DJI after a 50 m backtrack). Only INAV's TrackBack retraces, and it is off by default [S1][S14][S9].
- **Myth: "A fixed return height is the safest setting."** → Betaflight's FIXED_ALT, and INAV's FIXED, descend to the set height if the drone starts above it, which can be into a slope [S3][S8]. Prefer modes that never descend first.
- **Myth: "When the video breaks up, turn round."** → Turning low keeps the ridge in the way; climb first [S1].
- **Myth: "Going down the mountain is free, so I have plenty of battery."** → The climb back comes at the end, on the emptiest pack [S34][S15].
- **Myth: "My drone's rated 23 minutes applies in Ladakh."** → Ratings are measured at sea level in still air [S14][S16][S17]. Thin air alone cuts ideal hover time by about 16–22% at 3,500–5,000 m [S19], before cold. The Neo 2 is not rated above 2,000 m take-off at all [S16].
- **Myth: "Cold air is denser, so cold mountain air gives more thrust."** → Cold air is denser than warm air at the *same* altitude, and Oscar Liang notes that cold helps propellers. But battery losses usually outweigh that [S35], and at 4,000 m even a cold day is far thinner than sea level [S19].
- **Myth: "GPS drones can't get lost."** → Valleys hide satellites, DJI vision fails over snow and water, and near borders GNSS may be jammed or spoofed [S6][S14][S15][S32].
- **Myth: "Hold mode keeps it safely above the ground."** → It holds altitude relative to take-off, errs in gusts and does not follow terrain [S6].
- **Myth: "An AirTag will find it."** → Not where no phones pass [S39].
- **Myth: "I feel fine on day one in Leh, so I'm acclimatised."** → AMS usually starts 2–12 hours after arrival, the 48-hour rule exists for this reason, and hypoxia hides its own effects [S24][S22][S25].
- **Myth: "Long range is something to learn early."** → It is not for beginners [S34], and in India it has no lawful hobby route beyond sight [S20].

## 7. Uncertainty, disagreements, fast-changing items

- **How 400 ft is measured over slopes** is not defined in the Drone Rules text [S20]; india-airspace-map-zones owns the answer. The conservative practice in §3.6 is the researcher's suggestion.
- **Betaflight 2026.6 is new.** GPS Rescue was rebuilt in 2026.6 (2026.6.1 on 2 Aug 2026; 2026.6.2 on 16 Sep 2026) [S4][S7]. The forward-pitch heading phase (§3.2) is read from the source code [S3]; no field reports of its behaviour near terrain were found. Betaflight's GPS Rescue guide predates 2026.6, though its altitude-mode descriptions match the 2026.6.2 code [S1][S2][S3].
- **INAV 10.0** is a release candidate (RC2, 29 Sep 2026; stable "planned for December"), and its terrain-height feature is marked experimental [S9][S10]. Re-check before teaching.
- **India's law may change.** The Civil Drone (Promotion and Regulation) Bill, 2025 (draft of 16 Sep 2025) would replace the Drone Rules, 2021. As of 27 Nov 2026 no source found shows it passed, so the 2021 Rules quoted here still apply (UNCERTAIN: no official parliamentary record was opened) [S20][S43]. Re-check india-drone-law-watch before teaching.
- **ArduPilot's terrain-relative return** exists but is "currently" not recommended by ArduPilot [S13].
- **No measured flight-time data at Himalayan altitudes** for FPV quads was found. The table 4.4 figures are ideal theory and must be reconciled with flying-environment-india.
- **Road acclimatisation.** Leh district says road travellers acclimatise "automatically"; the CDC's ascent-rate guidance suggests caution [S22][S24].
- **Leh district's altitude range** differs between its own pages: 2,300–5,000 m in prose, 2,900–5,900 m in the "At a Glance" table [S22]. Ladakh's travel page gives 8,370–25,400 ft (about 2,551–7,742 m) [S22].
- **GNSS interference in the Himalaya** is unreported, not proven absent (gps-failsafe-recovery). DJI does not document behaviour under spoofed (as opposed to weak) GNSS.
- **Community technique evidence is thin in this dossier.** The session's web-search budget ran out before mountain-specific creator material or Indian community threads could be found (§10). The technique advice rests on one expert educator [S34][S36][S37] and manufacturer documentation.
- **Thresholds are syntheses.** The 30–40 m terrain margin, the "turn back with 60% left" first-flight rule and the 10-pack skill item are the researcher's suggestions for reviewers to challenge.
- **How some pages were read.** The CDC chapter [S24] and the DJI Neo 2 and Avata 360 specification pages [S16][S17] block scripted downloads, so they were read through WebFetch, which returns quoted extracts rather than raw text. The Neo 2 and Avata 360 figures match those independently recorded in goggle-drones-and-dji-route. Every other source was read as raw text or PDF text.

## 8. Teaching hooks

- **Analogies.**
  - "Radio is like light": you cannot see round a ridge, and neither can 5.8 GHz video.
  - Antennas as a torch (directional) or a bulb (omni) [S37].
  - "Don't look down the doughnut hole": a dipole is weakest off its tips [S36].
  - Return altitude as "the height of the highest wall between you and the drone, measured from your feet".
  - "Going down is a loan; the climb back is the repayment."
- **Diagram: "Height above what?"** A cliff profile with three arrows: height above take-off (what the OSD shows), height above the ground below (AGL), and height above sea level. Show the OSD reading 0 m while the drone is 300 m above the valley floor [S14][S1].
- **Diagram: radio shadow.** Pilot on a ridge versus in a valley, with lines of sight and the shaded area behind a spur where video and control die. A second panel shows "climb to see over" [S1][S34].
- **Widget 1: "Where will return-to-home fly?"** Inputs: a terrain profile (draggable points), launch elevation E_L, drone position (x, z), maximum altitude reached z_max, firmware and mode, initial climb c, fixed altitude H_f.
  - Target altitude: Betaflight MAX = z_max + c; FIXED = H_f (may descend); CURRENT = max(c, z + c); INAV AT_LEAST = max(z, H_f); DJI = max(z, H_RTH).
  - Path: vertical leg to the target, then a straight line home; TrackBack retraces stored points.
  - Output: the first terrain intersection, if any, plus the climb and fly time at the set rates (Betaflight defaults 7.5 m/s) [S1][S2][S3][S8][S14]. Preset the three scenarios from table 4.2.
- **Widget 2: "Can I get back up?" battery budget.** Inputs: pack energy E (Wh), sea-level hover power P0 (W), altitude h (sets k = 1/√(ρ/ρ0) from table 4.4), cold derate f (user input, 0–30%), outbound time t_out, climb height Δh, climb rate v_c, return distance d and speed v.
  - Energy needed to return ≈ k·P0·(Δh/v_c + d/v) + m·g·Δh, plus a reserve.
  - Output: the latest safe turn-back time.
  - Preset with the Avata 2: E = 31.7 Wh, P0 ≈ 82.7 W, m = 0.377 kg [S14]. Label clearly as an ideal-theory teaching tool [S19].
- **Widget 3: altitude card.** A slider from 0 to 5,500 m shows density, oxygen per breath (pressure ratio), the ideal power and time factors, UV increase, and which drones are rated for that take-off altitude (tables 4.3 and 4.4) [S19][S26][S14][S16][S17][S18].
- **Widget 4: "Mountain gate" checklist.** The four gates from §3.6 as tick-boxes; the output names the failing gate with a link to the drill or setting that fixes it.
- **Demo: Stage 1 drop.** Show d = ½gt² for t = 1.2 s (about 7 m) beside a quad skimming 5 m above a slope [S5].
- **Timeline graphic: first 72 hours in Leh.** Day 0 arrival (AMS window 2–12 h); days 0–2 rest and mild activity only, no alcohol; day 3 onward, short flights near your base if lawful [S22][S24].

## 9. Best existing learning material (curated)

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

## 10. Open questions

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

## 11. Sources

[S1] GPS Rescue (Betaflight 4.4 and later) — Betaflight — https://betaflight.com/docs/wiki/guides/current/GPS-Rescue
     Published/updated: undated (written for 4.4–2025.12; page © 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: MAX_ALT "Useful when the pilot climbs over the highest objects…"; FIXED_ALT "metres above take-off altitude"; GPS altitude "zeroed on arming"; climb to regain video, 20–30 s then disarm; home reset at every arm; false GPS "may send the craft the wrong way".

[S2] Betaflight 2026.6.2 source: settings table, multirotor GPS Rescue defaults and failsafe defaults — Betaflight on GitHub — https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/cli/settings.c ; https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/pg/gps_rescue_multirotor.c ; https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/flight/failsafe.c
     Published/updated: tag 2026.6.2 (2026-09-16) · Accessed: 2026-11-15 · Tier: A
     Supports: alt modes MAX_ALT/FIXED_ALT/CURRENT_ALT; defaults min start 15 m, MAX mode, initial climb 10 m, ascend 750 cm/s, return alt 30 m (5–1,000), ground speed 750 cm/s, descent distance 20 m, descend rate 150 cm/s, min sats 8; failsafe_delay 15 (1.5 s), throttle off, procedure DROP.

[S3] Betaflight 2026.6.2 source: multirotor GPS Rescue logic — Betaflight on GitHub — https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/flight/gps_rescue_multirotor.c
     Published/updated: tag 2026.6.2 (2026-09-16) · Accessed: 2026-11-15 · Tier: A
     Supports: return altitude per mode (FIXED = set value; CURRENT = max(initial climb, current + climb); MAX = max altitude + climb); attain-altitude phase ascends or descends; "apply forward pitch angle to recover IMU" when heading is invalid.

[S4] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (2026.6.1 released 2026-08-02) · Accessed: 2026-11-15 · Tier: A
     Supports: GPS Rescue rebuilt on the position estimator; trust_mag default OFF, compass "strongly recommended"; failed rescue attempts a controlled descent; Preflight tab with density altitude, elevation, FAA/OpenAIP/EUROCONTROL airspace data.

[S5] Failsafe — Betaflight — https://betaflight.com/docs/wiki/guides/current/Failsafe
     Published/updated: undated (written for 4.4/4.5) · Accessed: 2026-11-15 · Tier: A
     Supports: last values held 300 ms; Stage 1 to 1.5 s with throttle zero by default; with GPS Rescue, set hover throttle or "the quad may crash in Stage 1 before the Rescue has time to start"; Drop is the default Stage 2.

[S6] Position Hold 2025.12 — Betaflight — https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12
     Published/updated: 2025.12 guide · Accessed: 2026-11-15 · Tier: A
     Supports: altitude hold within 0.5–1 m in good conditions; GPS needs satellites "low to the horizon"; barometer errors in gusts, near ground, with temperature and speed changes; 5 m/s adjust rate; overshoot if engaged in a fast drop; 10 m position sanity check.

[S7] Releases list — Betaflight on GitHub (API) — https://api.github.com/repos/betaflight/betaflight/releases?per_page=8
     Published/updated: live · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 published 2026-09-16; 2026.6.1 on 2026-08-02; 2025.12.5 and 4.5.5 on 2026-06-28.

[S8] Settings.md, Navigation.md and Failsafe.md — INAV on GitHub — https://github.com/iNavFlight/inav/blob/master/docs/Settings.md ; https://github.com/iNavFlight/inav/blob/master/docs/Navigation.md ; https://github.com/iNavFlight/inav/blob/master/docs/Failsafe.md (read as raw files from raw.githubusercontent.com/iNavFlight/inav/master/docs/)
     Published/updated: master branch, Nov 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: home is the first arming position; six RTH altitude modes ("AT_LEAST … only climb, do not descend"); nav_rth_altitude default 10 m "above launch point"; climb-first ON; trackback settings; failsafe_min_distance (DROP); 500 m abort; emergency landing on GPS loss during RTH; nav_rth_climb_ignore_emerg for poor GPS "in the mountains"; terrain-follow cap 10 m.

[S9] INAV release notes 6.0.0 and 10.0.0-RC2; releases list — INAV on GitHub — https://github.com/iNavFlight/inav/releases/tag/6.0.0 ; https://github.com/iNavFlight/inav/releases/tag/10.0.0-rc2 (read through api.github.com/repos/iNavFlight/inav/releases)
     Published/updated: 6.0.0 on 2023-03-25; 10.0.0-RC2 on 2026-09-29; 9.1.0 on 2026-07-09 · Accessed: 2026-11-15 · Tier: A
     Supports: TrackBack returns along the route, "never allowed below the altitude of the start point", OFF by default; 10.0 stable "planned for December"; "Terrain AGL altitude data" from SD card.

[S10] Pull request #11438 "Terrain AGL" — INAV on GitHub — https://github.com/iNavFlight/inav/pull/11438 (read through api.github.com/repos/iNavFlight/inav/pulls/11438)
     Published/updated: merged 2026-08-26 · Accessed: 2026-11-15 · Tier: A
     Supports: AGL from pre-generated SD-card data plus GPS and baro; H7 and F4 boards with SD slot; SRTM1 (30 m) only; marked EXPERIMENTAL.

[S11] Rangefinder.md and Telemetry.md — INAV on GitHub — https://github.com/iNavFlight/inav/blob/master/docs/Rangefinder.md ; https://github.com/iNavFlight/inav/blob/master/docs/Telemetry.md (read as raw files)
     Published/updated: master branch, Nov 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: rangefinders measure AGL and enable terrain-following "Surface mode" (multirotors); LTM and MAVLink telemetry supported by antenna trackers.

[S12] RTL Mode (Copter) — ArduPilot — https://ardupilot.org/copter/docs/rtl-mode.html
     Published/updated: current docs · Accessed: 2026-11-15 · Tier: A
     Supports: RTL_ALT_M default 15 m; altitude frame "relative to HOME, or Terrain" via RTL_ALT_TYPE; straight-line return unless path planning is enabled.

[S13] Terrain Following (Copter) — ArduPilot — https://ardupilot.org/copter/docs/terrain-following.html
     Published/updated: current docs · Accessed: 2026-11-15 · Tier: A
     Supports: RTL_ALT_TYPE = 1 "Currently … not recommended"; SRTM server 100 m grid; SRTM "Typical accuracy is around 10m", with a 35 m error once seen at a ski-hill peak; suitable at 60 m or more.

[S14] DJI Avata 2 User Manual v1.0 (English, includes DJI Goggles 3 and RC Motion 3) — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: v1.0 (© 2024; file dated 2025-01-08) · Accessed: 2026-11-15 · Tier: A
     Supports: above 3,000 m reserve 20 m vertical and 25 m horizontal braking; limited above 5,000 m; RTH rules and no obstacle sensing; AGL/AMSL "not supported"; cold-battery notes; vision limits; transmission ranges; −10 to 40 °C; 31.7 Wh; lenses away from sunlight.

[S15] DJI Neo 2 User Manual v1.2 (English) — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: v1.2 (2025-12) · Accessed: 2026-11-15 · Tier: A
     Supports: fly within VLOS; "Avoid mountains and trees blocking GNSS signals"; careful above 2 km, "DO NOT fly above the specified altitude"; RTH altitude above all obstacles; battery for large altitude differences "cannot be calculated accurately"; 50 m backtrack.

[S16] DJI Neo 2 – Specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated (© 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: 151 g (160 g with Digital Transceiver); max take-off altitude 2,000 m; about 19 min (sea level, windless); 10.7 m/s wind; −10 to 40 °C.

[S17] DJI Avata 360 – Specs — DJI — https://www.dji.com/avata-360/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: about 455 g; max take-off altitude 4,500 m; about 23 min (sea-level equivalent); 10.7 m/s; −10 to 40 °C; omnidirectional vision plus forward LiDAR.

[S18] Antigravity A1 Drone spec sheet (model DE001) — Antigravity (hosted by Abt Electronics) — https://content.abt.com/documents/175828/Insta360-Antigravity-A1-Drone-DE001-spec-sheet.pdf
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 249 g; maximum take-off altitude 4,000 m with Flight Battery, 3,000 m with High-Capacity Flight Battery; about 22 min at 25 °C below 50 m; −10 to 40 °C.

[S19] Earth Atmosphere Model (metric); Lift Equation; Propeller Thrust — NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/atmosmet.html ; https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/lift-equation/ ; https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/propeller-thrust/
     Published/updated: 2021-05-13 (atmosphere); 2025-07-14 (propeller) · Accessed: 2026-11-15 · Tier: A
     Supports: T = 15.04 − 0.00649h, p and ρ curve fits; lift proportional to density; F = ½ρA(Ve² − V0²), Vp = ½(Ve + V0), ideal values that ignore losses.

[S20] The Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 (amendments tracked in india-drone-law-in-force) · Accessed: 2026-11-15 · Tier: A
     Supports: green zone "upto a vertical distance of 400 feet or 120 metre"; yellow zone above; model RPAS "operated within visual line of sight"; "accident" includes a UAS that "goes missing or is completely inaccessible"; Rules 21, 22, 26, 30.

[S21] Ministry of Civil Aviation releases India's airspace map for drone operations — PIB — https://www.pib.gov.in/PressReleasePage.aspx?PRID=1757850
     Published/updated: 2021-09-24 · Accessed: 2026-11-15 · Tier: A
     Supports: green zone up to 400 ft; yellow zone above 400 ft needs ATC permission; check the latest map before every flight.

[S22] District Leh pages: "48 hours acclimatization for tourists arriving in Leh"; "How to Reach" (acclimatization advisory); "At a Glance"; "About District" — District Administration Leh — https://leh.nic.in/48-hours-acclimatization-for-tourists-arriving-in-leh/ ; https://leh.nic.in/tourism/how-to-reach/ ; https://leh.nic.in/about-district/ataglance/ ; https://leh.nic.in/about-district/
     Published/updated: site "Last Updated: 06.06.2026" · Accessed: 2026-11-15 · Tier: A
     Supports: "atleast 48 hours acclimatization"; air arrivals rest two days, road travellers "automatically acclimatized"; altitude 2,900–5,900 m (table) and 2,300–5,000 m (prose); +26.17 to −20.53 °C; bounded by PoK and China.

[S23] Advisory No. DTL/Advisory-346/805 — Tourism Department, UT of Ladakh — https://cdn.s3waas.gov.in/s3291597a100aadd814d197af4f4bab3a7/uploads/2022/06/2022061788.pdf
     Published/updated: 2022-06-16 · Accessed: 2026-11-15 · Tier: A
     Supports: do not travel to Khardongla, Changla, Pangong Lake, Tsomoriri or Penzela "before 48 hours" from arrival at Leh.

[S24] High-Altitude Travel and Altitude Illness (CDC Yellow Book 2026) — P. H. Hackett and D. R. Shlim, US CDC — https://www.cdc.gov/yellow-book/hcp/environmental-hazards-risks/high-altitude-travel-and-altitude-illness.html
     Published/updated: 2025-04-23 · Accessed: 2026-11-15 · Tier: A
     Supports: risk at sleeping altitude ≥2,450 m; fly-in to >3,400 m "rates of altitude illness approaching 50%"; ≤500 m per night above 3,000 m; onset 2–12 h; mild exercise and no alcohol for 48 h; never ascend with symptoms.

[S25] Hypoxia: The Higher You Fly… The Less Air in the Sky (OK-20-0926) — FAA Civil Aerospace Medical Institute — https://www.faa.gov/pilots/safety/pilotsafetybrochures/media/hypoxia.pdf
     Published/updated: 2020-04-29 · Accessed: 2026-11-15 · Tier: A
     Supports: oxygen starvation affects the brain first; "judgment is impaired, so you may not know you are in trouble"; half sea-level pressure at 18,000 ft.

[S26] Global Solar UV Index: A Practical Guide (WHO/SDE/OEH/02.2) — WHO, WMO, UNEP, ICNIRP — https://iris.who.int/server/api/core/bitstreams/94a908ec-14ee-4bb4-84eb-ace483c9eb51/content
     Published/updated: 2002 · Accessed: 2026-11-15 · Tier: A
     Supports: per 1,000 m of altitude, "UV radiation levels increase by 10% to 12%"; fresh snow reflects up to 80%; snow reflection can double exposure; snow blindness.

[S27] Ultraviolet radiation (fact sheet) — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/ultraviolet-radiation
     Published/updated: 2022-06-21 · Accessed: 2026-11-15 · Tier: A
     Supports: UV rises with altitude; fresh snow increases UV; photokeratitis; wraparound sunglasses with 99–100% UV-A and UV-B protection.

[S28] Frostbite — NHS (UK National Health Service) — https://www.nhs.uk/conditions/frostbite/
     Published/updated: reviewed 2025-06-09 · Accessed: 2026-11-15 · Tier: A
     Supports: frostbite with skin exposed at 0 °C or below; fingers, toes, nose and ears most affected; early signs cold, firm, numb, stinging; gloves or mittens to prevent.

[S29] Cold Environments – Health Effects and First Aid; Cold Environments – Working in the Cold — Canadian Centre for Occupational Health and Safety — https://www.ccohs.ca/oshanswers/phys_agents/cold/cold_health.html ; https://www.ccohs.ca/oshanswers/phys_agents/cold/cold_working.html
     Published/updated: revised 2025-01-19 · Accessed: 2026-11-15 · Tier: A
     Supports: extremities at greatest risk; "loss of dexterity in unacclimatized persons"; "Never ignore numbness"; corneas may freeze; warming regimen at wind chill ≤ −7 °C; insulate metal handles when working below freezing; gloves below 4 °C (light work).

[S30] Understanding Wind Chill — US National Weather Service — https://www.weather.gov/safety/cold-wind-chill-chart
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: at 0 °F and 15 mph the wind chill is −19 °F; "exposed skin can freeze in 30 minutes"; frostbite needs actual air temperature below freezing.

[S31] Pilot's Handbook of Aeronautical Knowledge (FAA-H-8083-25C), Chapter 12 Weather Theory — FAA — https://www.faa.gov/sites/faa.gov/files/14_phak_ch12.pdf
     Published/updated: file 2023-07-10 · Accessed: 2026-11-15 · Tier: A
     Supports: smooth upflow on the windward side; leeward air "tends to push an aircraft into the side of a mountain"; severe downdrafts in valleys and canyons.

[S32] Safety Information Bulletin 2022-02R4: GNSS Outage and Alterations — EASA — https://ad.easa.europa.eu/ad/2022-02R4 (PDF: https://ad.easa.europa.eu/blob/EASA_SIB_2022_02R4_C1.pdf/SIB_2022-02R4_1)
     Published/updated: 2026-07-22 · Accessed: 2026-11-15 · Tier: A
     Supports: definitions of jamming and spoofing; spoofing harder to detect; misleading position and GNSS altitude; "uncommanded turns"; "insufficient terrain/obstacle clearance".

[S33] GPS Spoofing: Final Report published by WorkGroup — OPSGROUP — https://ops.group/blog/gps-spoofing-final-report/
     Published/updated: 2024-09-06 · Accessed: 2026-11-15 · Tier: B
     Supports: "New location: India/Pakistan border – July 2024".

[S34] A Guide to Long Range FPV Drone Flying: Tips for Safe & Confident Exploration — Oscar Liang — https://oscarliang.com/long-range-fpv-flying-mini-quad/
     Published/updated: 2025-07-01 (created 2018) · Accessed: 2026-11-15 · Tier: B
     Supports: 5 km first milestone; "likely not ready" if new; avoid the other side of mountains; account for the climb back; 1 km/50% test; analog versus digital warnings; packet-rate sensitivity; 5-inch about 6 min on 4S 1,500 mAh.

[S35] How to Fly FPV Drones in Winter: Tips for Cold Weather Flying — Oscar Liang — https://oscarliang.com/fly-fpv-winter/
     Published/updated: 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: cold sag; warm packs; conservative flying and landing earlier; heated gloves, transmitter gloves, hand warmers; flying from a car weakens links; pre-warm goggles; brittle plastics.

[S36] Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver — Oscar Liang — https://oscarliang.com/antenna-positioning/
     Published/updated: 2026-10-13 · Accessed: 2026-11-15 · Tier: B
     Supports: dipole weakest off its tips; don't point the TX tip at the quad; flying above yourself; keep elements off carbon; diversity mounting (90° for freestyle, vertical-parallel for cruising).

[S37] The Ultimate Guide to Choosing and Using FPV Antennas for FPV Drone — Oscar Liang — https://oscarliang.com/best-fpv-antenna/
     Published/updated: 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: bulb versus torch; "don't fly over yourself"; omni plus directional on diversity; a patch combo when flying in front; a long omni so the head does not block it.

[S38] How to Setup Position Hold and Altitude Hold in Betaflight — Oscar Liang — https://oscarliang.com/betaflight-position-hold/
     Published/updated: 2026-01-13 · Accessed: 2026-11-15 · Tier: B
     Supports: "extremely useful for emergency situations"; mainly for taking goggles off briefly; "not foolproof (yet)"; wind and airspeed baro errors; less aggressive than the Avata 2 brake button.

[S39] How to Find a Lost FPV Drone: Complete Recovery Guide — Oscar Liang — https://oscarliang.com/find-lost-quadcopter/
     Published/updated: 2026-09-11 · Accessed: 2026-11-15 · Tier: B
     Supports: beeper heard within about 50 m; motor beeps a few metres; coordinates "assuming it did not tumble too far"; DVR; RSSI locator; AirTag "much less useful" in remote mountains.

[S40] Beepers for FPV Drones: Everything You Need to Know — Oscar Liang — https://oscarliang.com/beeper-fpv-drone/
     Published/updated: 2024-10-29 · Accessed: 2026-11-15 · Tier: B
     Supports: standard beeper about 89 dB at 20 cm; VIFLY Finder Mini 3 g up to 7 h; Finder V2 5 g up to 30 h; wireless beacon up to 30 h, motion-triggered.

[S41] Signal Health — ExpressLRS — https://www.expresslrs.org/info/signal-health/
     Published/updated: page modified 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: sensitivity "-123dBm for 25Hz 915MHz up to -105dBm for 500Hz 2400MHz"; alarm 5–10 dB above the limit; LQ can "drop off a cliff".

[S43] Drone Law Brief | Year in Review: 2025 — Sigma Chambers — https://www.sigmachambers.in/post/2025-drone-law-wrap
     Published/updated: 2026-01-05 (page modified 2026-11-23) · Accessed: 2026-11-27 · Tier: B
     Supports: India's draft Civil Drone Bill proposed by MoCA in 2025 as a standalone drone law; still a draft in that review.

[S42] The Drone and Model Aircraft Code: Flying safely and responsibly (points 1 and 2) — UK Civil Aviation Authority — https://www.caa.co.uk/drones/open-category/drone-code/flying-safely-and-responsibly-points-1-and-2/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: see the drone "clearly enough that you can tell which way it's facing", without goggles or screens; FPV requires an observer.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K2–K4 Betaflight GPS Rescue defaults (MAX_ALT, 10 m climb, 30 m return, 7.5 m/s, 20 m, 15 m, 8 sats) | confirmed | Matched the 2026.6.2 source file; 2026.6.2 is still the latest release | [S2][S7] |
| K6 Betaflight advice: climb for video, cancel after 20–30 s | confirmed | None | [S1] |
| K7 2026.6 compass trust off by default | confirmed | None | [S4] |
| K8 Betaflight failsafe timing (0.3 s hold, 1.5 s Stage 1) | confirmed | Wording matches the guide | [S5] |
| K9 INAV RTH default (AT_LEAST, 10 m) | confirmed | None | [S8] |
| K10 INAV TrackBack 500 m, 50–2,000 m, off by default | confirmed | None | [S8] |
| K11 INAV nav_rth_climb_ignore_emerg default OFF | confirmed | None | [S8] |
| K12 INAV rangefinder surface-mode default | corrected | Default is 2 m (200 cm), not 1 m; the cap of 10 m is right | [S8] |
| K12 INAV 10.0 status | confirmed | Only RC2 (29 Sep 2026) is listed; 9.1.0 is still "Latest"; stable still "planned for December" | [S9] |
| K13 ArduPilot RTL_ALT_TYPE not recommended; SRTM 10 m / 35 m | confirmed | None | [S13] |
| K14, K15, K18 DJI Avata 2 RTH, 3,000 m braking, vision limits | confirmed | None | [S14] |
| K16 Max take-off altitude (Neo 2 2,000 m; Avata 360 4,500 m; A1 4,000/3,000 m; Avata 2 5,000 m) | confirmed | None | [S14][S16][S17][S18] |
| K17 −10 to 40 °C ratings | confirmed | None | [S14][S16][S17][S18] |
| K19–K20 Air density and hover power | confirmed | Recomputed from the NASA curve fits: 0.911, 0.865, 0.821, 0.738 kg/m³; 1/√ρ gives +16%, +22%, +29% | [S19] |
| K21–K22 400 ft green zone; VLOS only in model-RPAS definition | confirmed | Re-read in the Gazette text and PIB release | [S20][S21] |
| K23 Lost drone = accident, report within 48 hours | confirmed | Rule 30 text: "forty-eight hours" via DigitalSky | [S20] |
| Drone Rules 2021 still in force (not replaced by the 2025 Civil Drone Bill) | uncertain | Added a §7 note: Bill still a draft in all sources found; no official parliamentary record opened | [S43] |
| K24 Leh 48-hour acclimatisation | confirmed | Still on leh.nic.in; altitude ranges and temperatures match | [S22] |
| K25–K26 CDC thresholds and AMS timing | confirmed | 2,450 m, 3,400 m (about 50%), 500 m a night above 3,000 m, 2–12 h | [S24] |
| K28 Cold-work thresholds | corrected | Metal handles should be insulated in any below-freezing work, not only at −12 °C or lower (−12 °C is where buddy-system and pacing rules start); −7 °C and 4 °C figures right. Fixed in K28, §3.7 and S29 | [S29] |
| K29 / K30 GNSS spoofing, India–Pakistan border | confirmed | EASA SIB 2022-02R4 dated 2026-07-22; OPSGROUP line "India/Pakistan border – July 2024" present | [S32][S33] |
| K1 / 5-inch about 6 min on 4S 1,500 mAh | confirmed | Quote and figure present | [S34] |
