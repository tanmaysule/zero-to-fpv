# Crashes, maintenance and repairs: keeping a quad flying

- **Topic ID:** crashes-maintenance-repair
- **Part:** H. Setup, safety and maintenance
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

FPV quads crash often, and most crashes are cheap if you are prepared. Propellers break most, then motors, frame arms, antennas, and the wires and connectors that take the impact; electronics fail less often but cost far more. A small field kit (spare props, screws, hex drivers, a prop tool, zip ties, tape, a multimeter, a portable soldering iron) and a home spares kit (motors, arms or a frame, antennas, a receiver, battery connectors) turn most crashes into ten-minute fixes.

Three beginner mistakes do instant or dangerous damage: powering an analog video transmitter without its antenna, wiring a battery lead the wrong way round, and flying on with a dented or puffed LiPo. Turtle mode can flip an upside-down quad, but forcing stuck motors burns them out. Water damage is survivable only if you unplug the battery at once, wash off minerals or salt and dry thoroughly; salt corrodes fast. Soldering becomes unavoidable once a battery lead, motor wire or receiver needs replacing on anything bigger than a plug-in whoop. DJI goggle drones go back to DJI (or are replaced under Care Refresh); you do not open them.

Most important: no drone is worth your life. Never touch or poke at power lines, transformers or railway wires; call the electricity company or railway staff. Never climb or wade to reach a quad, and ask before entering private land. Under India's Drone Rules, a wrecked or unrecoverable drone can be a reportable accident (48 hours).

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Part that breaks most often on an unguarded quad | Propellers ("number one casualty"); then motors, carbon arms, antennas; snapped motor and antenna wires are common field-ending failures | VERIFIED (two Tier B) | [S26][S27] | 2026-11 |
| K2 | A propeller with white crease lines after a crash | Replace it; it can snap in flight, especially at high throttle | PROBABLE | [S42] | 2015 (stable) |
| K3 | Powering a VTX without an antenna | Reflected power can overheat and permanently damage it within moments; use a 50 Ω dummy load if the antenna must come off | PROBABLE (one expert site, two pages) | [S33][S34] | 2023 |
| K4 | Reversed polarity at the battery lead | Keyed XT30/XT60 plugs prevent backward plugging, so reversals come from wrongly soldered pigtails; community says even a split second "can have dire consequences", others say many ESCs survive | COMMUNITY (views differ on severity) | [S37][S39] | 2022–2023 |
| K5 | A swollen (puffed) LiPo | Cannot be repaired; retire and dispose of it; never charge or fly a badly damaged pack | PROBABLE (one expert site, two pages) | [S40][S41] | 2026-11 |
| K6 | IR guide for a 1,500 mAh pack (same charger, same conditions) | <10 mΩ great; 10–15 fine; 15–20 ageing; >20 mΩ retire | PROBABLE | [S41] | 2020 |
| K7 | Oscar Liang's pack-replacement rule of thumb | 200–300 cycles or about 2–3 years, unless damaged sooner | PROBABLE | [S41] | 2020 |
| K8 | Betaflight turtle mode (Flip Over After Crash) requirement | DShot ESC protocol; not available on brushed quads; max arm angle must be 180° | PROBABLE (parameter names verified in source [S18]; requirements from [S17]) | [S17][S18] | 2026-11 |
| K9 | Improved crash flip (Betaflight 2025.12 onward) is off by default | `crashflip_rate` default 0 (range 0–250; value × 10 = deg/s limit); `crashflip_auto_rearm` default OFF; unchanged in 2026.6.2 | VERIFIED (source code) | [S18][S17][S20] | 2026-09 |
| K10 | Latest stable Betaflight release seen | 2026.6.2, published 16 Sep 2026 | VERIFIED | [S19] | 2026-11 |
| K11 | Forcing a stalled or tangled motor (turtle mode, tree) | High current can burn the ESC or motor | PROBABLE (one expert site, two pages) | [S17][S21] | 2026-03 |
| K12 | First action after a water landing | Disconnect the battery immediately; rinse with distilled water and/or 99% isopropyl alcohol; dry at least a day (fan, not rice) | VERIFIED (two Tier B) | [S23][S24][S15] | 2023 |
| K13 | Salt water corrosion | Keeps progressing after a "fix"; steel screws rusted, titanium and aluminium did not in one test | PROBABLE | [S23] | 2018 (stable) |
| K14 | Silicone conformal coating | Water-resistant, not waterproof; keep it off connectors, buttons and camera sensors; re-coat after soldering | VERIFIED (two Tier B) | [S24][S32] | 2026-11 |
| K15 | Blue (medium) threadlocker | Use on metal motor screws; never on plastic parts or the prop shaft/hub | PROBABLE | [S47] | 2023 |
| K16 | Motor screw length rule | About arm thickness + 2 mm (e.g., 7 mm screws for 5 mm arms); longer screws can short or damage windings | PROBABLE | [S48] | 2017 (stable) |
| K17 | Bulb smoke-stopper current limit | I = bulb watts ÷ battery volts; 27 W at 12.6 V ≈ 2.1 A; limits but does not stop current | PROBABLE | [S35] | 2018 (stable) |
| K18 | U.FL antenna connector durability | ~30 mating cycles vs SMA 500+ and MMCX 100+ | PROBABLE | [S46] | 2022 |
| K19 | DJI warranty exclusions relevant to crashes | Pilot-error crashes, unauthorised disassembly or shell opening, unauthorised service providers, flight near high-voltage wires, bad weather (incl. sand or dust storms), missing flight logs | VERIFIED | [S58] | 2026-11 |
| K20 | DJI Care Refresh (Avata 2), DJI US store listing | 2 low-cost replacements; flyaway, water and collision cover; US$69 (1 yr) / US$119 (2 yr); valid only in the country or region of purchase; listed as discontinued in the US store | PROBABLE (US prices and cover read on 15 Nov 2026; on 27 Nov the store page, opened from India, says "Not available in your country/region", so the US$ prices were not re-read) | [S62] | 2026-11 |
| K21 | DJI O4 Air Unit series repairability | Transmission module, camera module and antenna are user-replaceable; O4 Pro camera module US$109, O4 Pro antenna US$19 (DJI US store) | VERIFIED | [S57][S60][S61] | 2026-11 |
| K22 | O4 Air Unit on the ground (low-power mode on, 25 °C) | Standby about 2.5–3 min (O4 / O4 Wide; O4 Pro up to 20 min; DJI's footnote for the Pro only says it keeps "thermal balance" at 25 °C); DJI recommends external cooling when it is well above 25 °C | VERIFIED | [S57] | 2026-11 |
| K23 | Drone Rules 2021, Rule 3(1)(b): an "accident" includes | Fatal or serious injury, or the UAS "sustains significant damage or goes missing or is completely inaccessible" | VERIFIED (2021 text; the 2022 and 2023 amendments do not touch it [S74][S75]; the 2025 Investigation Rules may add a separate duty, see K24) | [S1][S74][S75] | 2021 text, checked 2026-11; see india-drone-law-in-force |
| K24 | Drone Rules 2021, Rule 30 | Remote pilot must report an accident to the DGCA within 48 hours (2021 text: "through the digital sky platform") | VERIFIED (2021 text); UNCERTAIN whether a newer or extra duty now applies: the Aircraft (Investigation of Accidents and Incidents) Rules 2025 (notified Nov 2025) cover unmanned aircraft and reportedly require a report to the AAIB and DGCA within 24 hours, but the May 2025 draft counts only unmanned aircraft with design or operational approval [S76][S77] | [S1][S76][S77] | 2021 text; 2025 rules not read in final form; see india-drone-law-in-force |
| K25 | Indian railway overhead electric (OHE) lines | Carry 25,000 V (25 kV AC traction) | VERIFIED (two Tier B) | [S5][S6] | 2026-01 |
| K26 | DISCOM advice for objects caught in power lines | "A kite in the power lines is a lost kite"; do not climb roofs or transformers or throw rope-tied stones; report on 1912 (Telangana's DISCOM) or your own DISCOM's helpline | VERIFIED (two Tier B) | [S3][S4] | 2025-01 |
| K27 | Indian Railways helpline for reporting | 139 (integrated helpline; Ministry asked public to report on it in Jun 2026) | PROBABLE | [S9][S10] | 2026-06 |
| K28 | Snakebite deaths in India | About 1.2 million in 2000–2019 (≈58,000/yr); half in the rainy season; mostly rural, low altitude | VERIFIED | [S11][S12] | 2020 study; WHO 2026 |
| K29 | Dogs and rabies | Dog bites cause up to 99% of human rabies; prompt post-exposure prophylaxis (wound washing + vaccine) prevents death | VERIFIED | [S13] | 2026-09 |
| K30 | FBIL reference rate used for ₹ conversions in this dossier | ₹94.1997 per US$ (1 pm, 13 Nov 2026); conversions exclude shipping, duty, GST and forex mark-ups | VERIFIED (rate has since moved: ₹92.9139 per US$ at 1 pm on 27 Nov 2026, so the ₹ conversions here run about 1.4% high) | [S63] | 2026-11-13; rechecked 2026-11-27 |

## 3. Detailed findings

### 3.1 What breaks most often per class, and what does it cost in ₹?

**The general pattern.** A motor manufacturer's guide ranks propellers as the most breakable part (they "take the first hit in almost every crash"), followed by motors (bent shafts, damaged bearings, dirt), carbon-fibre frame arms, flight electronics, the camera lens and the receiver and video antennas, which "bend, snap, or even get ripped off" [S26]. A UK shop that runs a repair workshop reports the same from its own field use: props are the number one casualty, motor and antenna wires snap, and a snapped motor wire is "one of the most common field-ending failures" [S27] (repair-shop evidence, Tier B). Expert sources add the less obvious casualties:

- **Battery leads and solder joints.** A crash can pull the XT60 lead off its pads; zip-tying the lead to the frame gives strain relief [S45].
- **Antennas and their connectors.** U.FL (IPEX) connectors are much more fragile than SMA, rated for only about 30+ mating cycles [S46].
- **Motors.** Two-piece bells can separate from the flux ring in a hard crash; an impact that knocks the bell out of line can let a magnet hit the stator; older aluminium shafts bend more easily than hollow titanium or steel-cored shafts [S44].
- **ESCs.** Damaged or slightly bent props add vibration that stresses motors and ESCs over time, and a stalled motor (in a tree or under a gate) can draw enough current to burn the ESC or motor [S49][S21].
- **LiPo packs.** Packs mounted outside the frame get dented or punctured in crashes [S40][S41].

**Why bigger quads break more.** Crash damage tracks the energy the quad carries, and kinetic energy grows with mass and with the square of speed (½mv²). Illustrative arithmetic, with masses and speeds chosen only as examples: a 30 g whoop at 20 km/h (5.6 m/s) carries ½ × 0.030 × 5.6² ≈ 0.46 J; a 650 g 5-inch quad at 80 km/h (22.2 m/s) carries ½ × 0.650 × 22.2² ≈ 160 J, about 350 times more. That is why whoops bounce off walls, while 5-inch quads snap arms and bend motor shafts.

**By class** (what typically breaks; ₹ figures are in §4.1 and §4.2):

- **Tiny whoop (1S, 65–75 mm).** Ducts protect the props, so props, frames and canopies are the cheap, frequent losses. BetaFPV sells replacement frames, canopies, motors, props, AIO boards and cameras as separate spares [S68]. Tiny 0702/0703 motors often run in brass bushings rather than ball bearings, so they get noisy and lose efficiency with wear; oiling can help, otherwise replace them [S50]. The traditional PH2.0 whoop battery connector suffers from high resistance, which is why makers introduced lower-resistance plugs such as BT2.0 and A30 [S55]. The expensive failure is the all-in-one (AIO) board.
- **Toothpicks and 2–3-inch unguarded quads.** Props and motors, and on one-piece (unibody) frames a broken arm means a new frame; frames with separate arms are easier to repair [S26].
- **Cinewhoops and sub-250 g digital quads (2.5–3.5-inch).** Ducted props make cinewhoops "less fragile" [S26], and makers sell replacement-part sets for their cinewhoop frames [S67]. The camera, the coaxial or MIPI cable and the U.FL antennas are vulnerable. DJI warns against folding the O4 camera's coaxial cable beyond 90° [S57], and the O4 camera module alone is US$109 (≈ ₹10,268) [S61].
- **5-inch freestyle.** Props (every session), arms, motors, the XT60 pigtail, antennas, the FPV camera or lens, and sometimes the ESC [S26][S27][S45][S49].
- **7-inch long range.** The same parts as a 5-inch, plus GPS modules and long antennas; GPS and lost-drone recovery are owned by gps-failsafe-recovery.
- **DJI goggle drones (Avata 2, Neo 2).** Props and their screws are user-replaceable (Avata 2 props: 2 pairs plus 8 screws for US$9; DJI says to replace the screws with the props) [S59]. Anything inside the shell is a DJI service job (§3.9).

**What it costs in ₹ (Nov 2026).** Indian retail examples: Gemfan Hurricane 51466 V2 5-inch props ₹189 per set of four, and Amass XT60 connectors ₹299 for five pairs (RC Mumbai) [S64]; a RadioMaster RP1 V2 ELRS receiver ₹2,517 (Robocraze) [S65]. Manufacturer list prices converted at ₹94.20/US$ [S63], before shipping, customs duty, GST and forex mark-ups:

| Repair type | Example parts | ₹ (approx.) |
|---|---|---|
| Prop-only crash, 5-inch | one set of 4 props | ₹189 (Indian retail) to ≈ ₹282–376 (US$2.99–4.00) |
| Motor crash, 5-inch | one 2207 motor | ≈ ₹1,977–2,260 |
| Arm or plate | one replacement frame part | ≈ ₹1,035–1,977 |
| Burnt AIO (toothpick/3.5-inch) | one AIO board | ≈ ₹5,368–7,535 |
| Whoop motor | one, or a set of four | ≈ ₹1,035–1,129 each; ≈ ₹3,767–4,144 per four |
| DJI O4 camera | one camera module | ≈ ₹10,268 |

Sources for the table: [S64][S66][S67][S61]. Landed-cost arithmetic is owned by india-prices-taxes-landed-cost.

### 3.2 Classic beginner damage

**1. A VTX powered without an antenna.** With no antenna, the power the video transmitter sends out "will bounce right back", overheating it and possibly destroying it [S33]. Oscar Liang repeats the rule for radio transmitters and recommends a 50 Ω RF dummy load (a 2 W one for a VTX) whenever an antenna is removed for travel [S34]; his pre-flight list includes checking that the VTX antenna is installed [S28]. Two more traps: an SMA/RP-SMA mismatch in which neither side has the centre pin makes no contact at all, which is the same as having no antenna [S33][S46]; and a crash can tear the antenna or its U.FL lead off [S26][S46].

*The digital-system version is bench heat.* DJI says the O4 Air Unit (with ground low-power mode on, at 25 °C) can sit powered on the ground for only about 2.5–3 minutes, shuts itself down in standby when it overheats, and recommends external cooling when the air is well above 25 °C [S57]. Indian summer rooms are routinely warmer than that 25 °C reference (climate data in flying-environment-india), so keep powered-on bench time short and use a fan.

**2. Reversed polarity.** XT30 and XT60 plugs are keyed, so a battery cannot be plugged in backwards. Reversals happen when the pigtail is soldered to the wrong pads, and a community moderator warns that even a split second "can have dire consequences" [S37]. Another experienced forum member reports that most ESCs have some protection, but a reversed low-ESR capacitor pops at once [S39] (both Tier C: the outcome varies). Prevention:

- Red is conventionally positive [S45].
- Verify polarity and voltage with a multimeter [S31].
- Do a continuity check across the XT60 pins before the first plug-in [S28].
- Use a smoke stopper for the first power-up after any wiring repair [S27][S28]. Oscar Liang's test showed the VIFLY ShortSaver protecting an ESC against reversed polarity [S36]. A bulb-type smoke stopper only limits current: wrongly wired parts can still be damaged by the small current that flows [S35].

**3. Puffed and crash-damaged packs.** After a hard crash, check the pack for dents or punctures, swelling, unusual heat, and damaged wires or connectors. Do not charge or fly a badly damaged pack, and never try to repair a punctured or swollen cell [S40]. Swollen packs cannot be fixed and should be disposed of [S41]. Causes include over-discharge, heat, abuse and long storage at full charge [S40][S41]. One community anecdote: a quad left hanging in a tree for a day came back with "only a puffed out battery" [S69]. A pack left connected in a tree keeps draining. Charging, storage, fire response and disposal belong to charging-and-lipo-safety-india.

**4. Other common self-inflicted damage:**

- **Creased props.** A prop with a white crease line can snap in flight [S42]. Oscar's 2026 prop guide says some durable props can simply be bent back [S43]; the safe reading is that a slight bend may be straightened, but a white crease line means replace.
- **Motor screws that are too long.** They can short to the windings or damage them; check with a multimeter's continuity mode [S48].
- **Props on during bench work** [S54].
- **Threadlocker on plastic.** It can crack plastic, including prop hubs [S47].
- **Turtle mode on stuck motors** (§3.4) [S17][S21].
- **Flying damaged props.** They stress the ESC and motors over time [S49].
- **Wearing out U.FL connectors** by repeated unplugging [S46].
- **Kinking digital camera cables** [S57].

### 3.3 Field kit and home spares kit

**Field kit (carry every session).** Expert lists agree on the core:

- **Oscar Liang's list:** spare microSD cards, hex drivers, a prop-nut spanner, spare battery straps and props, zip ties, electrical tape and rubber bands, scissors and pliers, a portable soldering iron with solder, water and tissues for cleaning, and spare screws and prop nuts [S28]. On a trip abroad, he needed his soldering iron 20 minutes into the first flight [S29].
- **The UK repair workshop's kit** [S27]:
  - at least two full prop sets (four sets while learning);
  - a compact USB-C soldering iron;
  - a smoke stopper for any repair that involves wiring;
  - a pocket multimeter;
  - double-sided mounting tape, electrical tape and zip ties;
  - spare M2 and M3 screws and standoffs;
  - spare 5.8 GHz antennas;
  - a way to power the radio.
- **What stays at home.** The same workshop argues that most pilots over-pack: a spare flight controller, ESC or arms belongs in the home kit, because if those break the session is over anyway [S27].
- **Tool basics.** Hex drivers of 1.5, 2.0, 2.5 (and 3.0) mm, nut drivers of 4.0 mm (M2) and 5.5 mm (M3), and a prop tool [S30]. Joshua Bardwell recommends a temperature-controlled portable iron and points beginners to all-in-one FPV toolkits [S31].
- **India additions** (for the recovery decisions in §3.11): closed shoes and long trousers, a stick for parting grass, a torch, and the local DISCOM helpline and railway helpline saved on your phone.

₹ costs of the consumables are in §4.2. Tool prices belong to first-build-skills-tools-and-time.

**Home spares kit (so a crash doesn't ground you for weeks).** Because restocking can be slow (§5), keep at home what the field kit lacks: motors, arms or a spare frame, antennas, a spare receiver, XT30/XT60 connectors or pigtails, battery straps, and a screw assortment. For digital quads, add a spare antenna and camera cable. Quantities and ₹ by class are in §4.2. Which spares to stock early because of supply risk is decided by india-spares-repairs-used-market; this table covers the contents.

### 3.4 Turtle mode (flip over after crash)

**What it is.** Betaflight's "Flip Over After Crash", still universally called turtle mode, temporarily reverses the direction of some motors so that an upside-down quad can flip itself upright. It needs the DShot ESC protocol, so brushed quads cannot use it [S17]. Setup [S17]:

1. Check that the accelerometer works.
2. Select DShot.
3. Put Flip Over After Crash on a switch.
4. Set the maximum arm angle to 180°.
5. Add the turtle-arrow OSD element.

To use it, disarm, flip the turtle switch, arm, and push the roll or pitch stick gently in the direction of the arrow [S17].

**What changed in 2025–2026.** Betaflight 2025.12 made the mode "smarter and safer". It uses the accelerometer to limit the flip speed, stops the motors automatically once the quad is upright, and can let you resume flying without a full disarm [S20][S17]. **These improvements are off by default.** In the current 2026.6.2 source:

- `crashflip_rate` defaults to 0 (range 0–250). The code turns the value into a rotation-rate limit of value × 10 deg/s, and with a working accelerometer it cuts motor power after roughly a 90° change in attitude.
- `crashflip_auto_rearm` defaults to OFF. Only the "Race Pro" build variant defaults to 30 and ON [S18].

Oscar Liang suggests `set crashflip_rate = 15` as a starting point from whoops to 5-inch, and warns that auto-rearm can launch the quad if you leave turtle mode with the arm switch still on [S17]. A reader comment on his guide (Aug 2026) claims the parameter was renamed `crashflip_motor_percent`. The source shows that both `crashflip_rate` and `crashflip_motor_percent` exist in 2026.6.2 (the latter defaults to 0) [S18], so the claim is not supported.

**Limits and the burn-out risk.** Turtle mode works only if the props are free. It works best on flat ground and less reliably in grass, and should not be used at all when props are tangled. A stalled motor can draw enough current to damage the motor or ESC [S17]. Oscar Liang describes the same failure when pilots try to shake a quad free of a tree [S21]. Betaflight can warn you: the OSD RPM alarm needs ESC telemetry, while the Motor Diagnostics element works with bidirectional DShot and shows "S" for a stalled motor [S21]. In a tree, the new behaviour may stop the motors too soon; setting `crashflip_rate` to 0 restores the old stick-follows-motor behaviour for shaking the quad free [S17], but every extra second against a branch risks the ESC. Practical rule: use short bursts, stop the moment a motor reads "S" or nothing moves, and walk (if it is safe; §3.11).

**DJI.** DJI lists Turtle mode as supported on the Avata 2 [S22].

### 3.5 Recovering a quad from trees, water and tall grass

Physical recovery and personal safety are covered here. Locating a lost quad (buzzer, OSD or telemetry GPS, DVR review) belongs to gps-failsafe-recovery; it is enough to know that the DVR and an EdgeTX telemetry log (a CSV that can include GPS coordinates) often tell you exactly where it fell [S23][S56].

**Trees.**

1. **Look for wires first.** If any power line runs through or near the tree, stop: it is now a power-line case (§3.11). DISCOMs specifically warn against throwing rope-tied stones at entangled objects [S4].
2. **From the ground, try in this order:**
   - give short turtle-mode or throttle bursts, accepting the ESC risk above [S17][S21];
   - throw a weighted line over the branch and shake it; pilots tie a rock to a rope, or use an arborist's throw bag [S69][S70];
   - use a long pole (one pilot used a 16-foot pole) [S69].
3. **Get help rather than climbing.** Community stories show pilots climbing halfway up trees with poles [S69]. One recovered a plane stuck at about 20 m only by hiring a professional tree climber, after the fire brigade's and a tree-cutting firm's equipment could not reach it [S71] (US anecdote, Tier C). An arborist on IntoFPV says tree climbing is not hard to learn with a harness, ropes and prusik knots [S70]; the operative words are *with training and equipment*. A beginner should hire a trained climber or abandon the quad.
4. **Treat the battery as suspect afterwards** (§3.2).

**Water.**

- **Do not go in.** A UK DJI dealer's first rule is not to jump or wade in after a drone, "however much it cost you" [S15]. WHO counts about 300,000 drowning deaths a year, over half in the WHO Western Pacific and South-East Asia regions (India is in the latter) [S14].
- **Recover only from firm ground.** Use a pole or net when the water is shallow, still and clear; one pilot fished his quad out of a dirty pond with a net [S23] (comment, Tier C). Oscar Liang recovered a sea-crashed quad at low tide [S23]; do that only on a beach you know, with tide times checked.
- **The moment you have it:** disconnect the battery [S23][S24]. Treat any pack that has been in water as damaged: DJI's dealer advises disposal at a proper facility [S15].
- **Then clean and dry it** (§3.7).

**Tall grass, crops and scrub.**

- **Snakes.** India had about 1.2 million snakebite deaths in 2000–2019 (≈58,000 a year), mostly at home in rural areas; half occurred in the rainy season and at low altitude [S11]. WHO notes that up to 2 million people a year are envenomed in Asia [S12].
- **Dogs.** Dog bites cause up to 99% of human rabies cases, and prompt post-exposure prophylaxis (wound washing plus a vaccine course) prevents death [S13].
- **Practical precautions** (field practice, not a medical protocol):
  - search in daylight;
  - wear closed shoes and long trousers;
  - part the grass with a stick and never reach where you cannot see;
  - give stray dogs a wide berth;
  - if bitten by a snake or dog, go to hospital the same day.
- **Crops and fields.** Ask the farmer before walking into crops (§3.11). First aid belongs to flight-safety-checklists.

### 3.6 Which maintenance schedule keeps a quad reliable?

The schedule in §4.3 combines expert sources:

- **Before every session:** weather, charged packs, props mounted and undamaged, frame and motor screws present and tight, arms without play, VTX antenna fitted, radio and goggles charged, DVR card in [S28].
- **After every crash:** inspect props (replace creased ones) [S42]; check that motors spin freely by hand (grinding means sand or a damaged bearing) [S25]; check arms for hairline cracks near the motor mounts [S26]; check antennas and connectors [S26][S46]; check the battery [S40]; check the XT60 lead's solder joints and strain relief [S45].
- **After every session:** clean off grass and dust, and return packs to storage voltage (3.80–3.85 V per cell) [S28]. Check motors for heat; a motor guide lists heat, rough bearings, vibration and bent shafts as replacement triggers [S25].
- **Motor cleaning frequency.** A motor maker recommends every 10–15 flights in grass or parks, every session on dirt or race tracks, **every flight on beaches or coasts**, after every use in rain, and immediately after heavy crashes [S25].
- **Periodically:**
  - re-threadlock motor screws when they are refitted (blue, medium strength; metal only) [S47];
  - check screw length after swapping arms or motors [S48];
  - inspect and re-coat conformal coating, especially after any re-soldering [S24];
  - log internal resistance (IR) per pack and retire high-IR packs [S41];
  - oil only bushing-type whoop motors, never sealed ball bearings [S50].
- **DJI.** Replace Avata 2 prop screws together with the props [S59].
- **Firmware updates** belong to flight-controllers-and-firmware.

### 3.7 Drying and cleaning after water, dust, sand or salt

**After a water landing** (open-source quads; for DJI under warranty, see §3.9):

1. Disconnect the battery at once [S23][S24][S15].
2. Take the quad apart, remove heat-shrink, and scrub the electronics with high-percentage (99%) isopropyl alcohol (IPA) and a toothbrush, ideally before the water dries [S23].
3. Rinse in distilled (or at least fresh) water; for salt water, rinsing in fresh water comes before drying [S23][S15]. Remove the camera lens so that no water is trapped to cause fogging [S23].
4. Dry for at least a day with a fan. Oscar Liang calls rice impractical [S24]; an IPA rinse speeds drying [S23].
5. Before powering on, check for shorts with a multimeter and use a smoke stopper [S23].
6. Range-test the receiver and VTX before trusting them [S23].

Expect some losses. In salt water, "corrosion doesn't stop once it starts"; parts that seem fine can fail days later. In Oscar Liang's sea crash, steel bolts rusted while titanium and aluminium hardware did not [S23]. Brushless motors usually survive water, but their bearings may rust and need replacing [S15][S23][S25]. A UK dealer adds that a drone can seem fine and then crash "a few flights later", so do not power it up too soon [S15].

**Dust and sand.** Blow out with compressed air, flush with IPA, and lift stubborn particles off the magnets with tape, because "some sand is slightly magnetic". Sand in the bearings causes grinding. For deep cleaning, remove the bell (C-clip or screw) and clean the stator and bell with IPA and a brush. Avoid WD-40, silicone sprays and high-pressure water [S25]. Magnetic black-sand beaches and dust storms are described in flying-environment-india.

**Salt air and coastal flying.** The same maker rates salt and seawater as the worst contaminant (corroding bearings and magnets) and recommends cleaning motors after every coastal flight [S25]. For saltwater exposure: rinse in fresh water, soak in IPA for 3–5 minutes, blow dry, open and clean the motor, and replace the bearings if they stay rough [S25].

**Monsoon humidity and wet grass (prevention).** Silicone conformal coating protects solder joints against humidity, dew and wet-grass landings. It is water-resistant, not waterproof. Apply it with a brush rather than a spray, keep it off the USB port, buttons, barometer and camera sensor, and re-coat any joint you re-solder [S24]. Joshua Bardwell recommends it to anyone who lands in "dew-soaked grass" [S32]. After flying in rain, dry the quad promptly or it will corrode over time [S24].

**Oiling: a disagreement.** Oscar Liang does not oil sealed ball bearings (oil attracts dust) and oils only the bushings of tiny whoop motors [S50]. A motor maker's cleaning guide both recommends a drop of oil on the bearings and says sealed bearings need no oil [S25]. Follow Oscar: do not oil sealed ball bearings; replace rough bearings or the motor.

### 3.8 First repairs, and when soldering becomes unavoidable

**No soldering needed:**

- props;
- guards and ducts;
- frame plates and arms (screws);
- canopies and mounts;
- battery straps;
- receiver and VTX antennas on U.FL or SMA connectors;
- plug-in modules such as DJI O4 transmission and camera modules and antennas [S57] and the O3 camera (screws, a ribbon connector and a calibration in DJI Assistant 2) [S53];
- on whoops whose AIO has motor plugs, the motors. Whoop and toothpick boards come with either "direct solder or plug and play" motor connections [S51].

**Soldering unavoidable:**

- **A new XT30/XT60 pigtail or a re-joined battery lead.** These are big joints: Oscar Liang uses about 450 °C and a larger tip [S52], and 14 AWG for 5–7-inch XT60 leads [S45].
- **Re-joining a snapped motor wire.** The commonest field repair; a compact USB-C iron fixes it in minutes [S27].
- **Swapping a motor on any board or ESC whose motor wires are soldered to pads.** Oscar Liang notes that toothpick-class boards generally avoid motor plugs because they add resistance, while whoop boards come either way [S51][S73].
- **Replacing a receiver, capacitor, ESC, AIO or FC stack**, and fixing a lifted pad.

**Repair recipes in outline** (the soldering technique itself belongs to first-build-skills-tools-and-time):

- **XT60 pigtail:**
  1. Unplug the battery.
  2. Desolder the old lead.
  3. Tin the pads and wires, and solder red to + and black to −.
  4. Heat-shrink the joints and zip-tie the lead to the frame for strain relief [S45].
  5. Check continuity across the XT60 pins (a short beep is the capacitor charging; a continuous beep is a short) [S38].
  6. Make the first power-up through a smoke stopper [S28].
- **Motor swap:**
  1. Props off.
  2. Desolder the three motor wires and fit the new motor. Wire order does not matter, and the spin direction can be reversed by swapping two wires or in software [S44].
  3. Check the screw length (arm thickness + about 2 mm), then confirm with a continuity test between a screw and a motor wire [S48].
  4. Use blue threadlocker on the metal motor screws [S47].
  5. Re-check the spin direction before fitting props.

### 3.9 DIY repair versus sending DJI gear for service

**What DJI's warranty does not cover** [S58]:

- crashes caused by "non-manufacturing factors, including … pilot errors";
- damage from unauthorised modification, disassembly or "shell opening";
- damage caused by an unauthorised service provider;
- damage from operating near high-voltage wires or substations, or in rain, sand or dust storms;
- "forced flight" with aged or damaged parts;
- cases where flight logs for accident analysis are not provided.

To get service, DJI needs proof of purchase and keeps the right to use your flight logs [S58]. A UK DJI dealer and repair centre adds that opening a DJI drone still under warranty voids it, and that the supplier can read the flight logs to decide whether a crash was a product fault [S15]. A community iFixit guide warns that self-repair may void the warranty, and says to contact DJI first if you hold Care Refresh [S16].

**DJI Care Refresh** (Avata 2 listing, DJI US store, accessed Nov 2026) offers two low-cost replacements with flyaway, water and collision cover, at US$69 for 1 year or US$119 for 2 years. The store says the service is "only valid in the country or region selected at the time of purchase", and the plan was listed as discontinued in the US store [S62]. So a plan bought abroad may not help in India; whether Care Refresh is sold and honoured in India is owned by goggle-drones-and-dji-route.

**Where DIY makes sense with DJI parts:**

- **DJI O3/O4 air units on open-source quads.** DJI designs the O4 series for owner replacement of the transmission module, camera module and antenna [S57], and sells them separately: O4 Pro antenna US$19 and camera module US$109, both out of stock in the US store on 15 Nov 2026 [S60][S61]. An O3 camera swap needs a calibration in DJI Assistant 2 [S53].
- **Avata 2 props and screws** [S59].

**Decision rule:**

1. Under warranty or Care Refresh, and the damage might be covered? Do not open it. Dry it if wet, keep the flight logs, and contact DJI or the dealer [S15][S16][S58].
2. Out of warranty and the part is user-replaceable (props, battery, O3/O4 modules)? Do it yourself.
3. Out of warranty and the damage is internal (gimbal, main board)? Get an authorised quote and compare it with the replacement price. The dealer notes that a rebuilt drone can cost more than a new one [S15].

DJI's service network, turnaround and costs in India are owned by goggle-drones-and-dji-route.

### 3.10 Record keeping

Keep four simple logs:

1. **A pack log.** Label and date each pack, and record its cycles and IR from the same charger, at the same voltage and temperature [S41].
2. **A flight and crash log.** Date, place, conditions, pack, what happened, parts replaced and their cost.
3. **Media.** Record DVR on every flight [S28] (it is how Oscar Liang found his sea-crashed quad [S23]), and keep EdgeTX telemetry logs, which can include GPS coordinates [S56].
4. **Documents.** Receipts and serial numbers.

The records pay off in three ways:

- **Warranty and Care Refresh claims.** DJI needs proof of purchase and flight logs [S58].
- **The legal duty to report an accident within 48 hours** [S1] (§3.11).
- **Restocking spares before you run out**, since Indian restocking can be slow (§5).

### 3.11 When to leave a downed quad, whom to call, and what must be reported

**The principle.** Treat a downed quad the way Indian power utilities tell people to treat a kite: "A kite in the power lines is a lost kite – never try to retrieve it" [S3]. Real retrieval accidents show why:

- A 14-year-old in Chennai died after climbing a stationary train to free a kite caught on the overhead railway line [S7].
- A 13-year-old in Husnabad (Telangana) was critically burnt reaching for a kite caught in live lines (Jan 2026) [S8].
- Railway OHE carries 25,000 V [S5][S6].
- Maharashtra's DISCOM tells people not to retrieve entangled kites or strings, not to climb rooftops or transformers, and not to throw rope-tied stones at wires [S4].

**The decision tree** (this topic is its single owner; a printable version is specified in §8):

0. **Disarm, then pause.** Note where it went down (DVR, OSD or telemetry; tools in gps-failsafe-recovery). If it is smoking, keep away: a crashed quad's ESC or LiPo can catch fire [S49]. Dry-season fire response is in flight-safety-checklists.
1. **Is it on or near anything electrical** (overhead line, pole, stay wire, transformer, substation, railway or metro overhead wire or track)? **Yes → leave it.** Do not touch it, poke it with a stick or pole, throw anything at it or climb. Keep others away. Call the electricity company (1912 where your DISCOM runs it, as Telangana's does, or your DISCOM's own toll-free number, e.g., MSEDCL 1800-233-3435 or 1800-212-3435) or tell railway staff (station master or RPF on site; railway helpline 139) [S3][S4][S9]. Tell them even if you give up the quad: entangled objects can short lines and damage railway equipment, disrupting trains [S4][S5].
2. **Is it on railway land** (tracks, yard, embankment)? **Leave it** and tell station staff or call 139 [S9]. Never cross tracks or climb onto rolling stock [S7].
3. **Is it on land you do not control** (home, farm, temple, housing society, factory, forest, government or defence site)? **Ask first.** Ask the owner, farmer, guard or forest official. If refused, or if the site is sensitive (defence, airport, protected area), leave it or go through the police. Land permission is owned by india-insurance-liability-privacy; restricted sites by india-police-orders-and-security-areas and india-protected-places-heritage-wildlife.
4. **Can you reach it from safe ground, without climbing, wading or leaving a trail?**
   - **Up high** (tree, roof, parapet, sheet roof, bridge, cliff ledge): **never climb.** Try from the ground only if no wire is near (§3.5); otherwise ask building management or hire a trained climber, or leave it [S4][S70][S71].
   - **Water** (pond, lake, river, canal, tank, well, sea): **never wade, swim or enter a well.** Use a pole or net from firm ground only in shallow, still, clear water; otherwise leave it [S14][S15].
   - **Tall grass, crops, scrub:** go in daylight with closed shoes and a stick, and watch for snakes (worst in the monsoon) and dogs. If it is not safe now, come back by day or leave it [S11][S13].
   - **Mountain** (steep slope, scree, cliff, river gorge, snowfield, glacier): **stay on the trail.** Never descend off-trail, cross a torrent, or walk onto snow or a glacier. Glaciers have crevasses ("open fissure[s] in the glacier surface") [S72]. Mark the position and leave it unless a local guide says a route is safe. Mountain technique belongs to mountain-and-long-range-flying.
5. **Afterwards, report and record.**
   - **If anyone was hurt:** help them and get medical help first.
   - **Drone Rules, Rule 30:** within 48 hours of an "accident" the remote pilot must report it to the DGCA [S1]. An accident includes a person fatally or seriously injured, or a drone that "sustains significant damage or goes missing or is completely inaccessible" [S1]. So a quad you abandon in a river or a gorge, or leave on a power line, may be reportable, and the definition makes no exception for small drones. The 2021 text names the "digital sky platform". I read the 2022 and 2023 amendment rules on 27 Nov 2026: neither changes Rules 3 or 30 [S74][S75]. The new Aircraft (Investigation of Accidents and Incidents) Rules 2025 bring unmanned aircraft into scope, and a law-firm summary says remote pilots must report to the AAIB and DGCA within 24 hours [S76]; the May 2025 draft, however, counts only unmanned aircraft with design or operational approval [S77], so UNCERTAIN whether a hobby quad is covered. Treat the 48-hour rule as the safe floor and report early. Whether other changes alter this, and how to report today, is owned by india-drone-law-in-force.
   - **Others to tell:** the property owner, and the utility or railway if their equipment is involved. Insurance claims belong to india-insurance-liability-privacy.

## 4. Data tables

### 4.1 What breaks, by class (summary)

| Class | Most frequent casualties | Expensive casualties | Soldering needed for the usual fixes? | Sources |
|---|---|---|---|---|
| Tiny whoop (1S, 65–75 mm) | Props, frames and canopies (sold as spares), worn motors, high-resistance battery plugs | AIO board, camera | Motors: only if the AIO lacks plugs; AIO swap: usually yes | [S50][S51][S55][S68] |
| Toothpick / 2–3-inch | Props, motors, unibody frame | AIO, digital camera | Motor swap: yes (direct-solder pads) | [S26][S51] |
| Cinewhoop / sub-250 g digital (2.5–3.5-inch) | Props, frame and duct parts (makers sell replacement-part sets), U.FL antennas, camera cable | O3/O4 camera module (≈ ₹10,268 for O4 Pro) | Antenna, camera, module: no (plug-in) | [S26][S67][S57][S61][S46] |
| 5-inch freestyle | Props, arms, motors, XT60 lead, antennas, FPV camera or lens | ESC or AIO stack, action camera | XT60, motor, receiver: yes | [S26][S27][S45][S49] |
| 7-inch long range | Props, arms, GPS, antennas | Total loss (lost drone) | As for 5-inch | [S26] |
| DJI Avata 2 / Neo 2 | Props and screws | Gimbal, shell, main board (DJI service) | Not user-serviceable beyond props and battery | [S58][S59] |

### 4.2 Spares and field-kit price evidence (as of 15 Nov 2026)

Indian retail prices are listed prices; "out of stock" is as shown on the retailer's page that day. USD prices are manufacturer list prices converted at ₹94.1997/US$ [S63], with no shipping, customs duty, GST or forex mark-up.

| Item | Where | Price as listed | ≈ ₹ | Stock | Source |
|---|---|---|---|---|---|
| Gemfan Hurricane 51466 V2 5-inch props (set of 4) | RC Mumbai | ₹189 | 189 | Out of stock | [S64] |
| Gemfan Vannystyle 5136-3 props (2 CW + 2 CCW) | GEPRC store | US$2.99 | 282 | In stock | [S66] |
| iFlight Nazgul F5 tri-blade props (3 sets) | iFlight store | US$11.99 | 1,129 (≈ 376 per set) | In stock | [S67] |
| GEPRC D90-3 3.5-inch props (set) | GEPRC store | US$2.99 | 282 | Out of stock | [S66] |
| 40 mm whoop props ("Tiny7" sets) | RC Mumbai | ₹345 | 345 | Out of stock | [S64] |
| 2207 motor, each (iFlight XING2 / GEPRC SPEEDX2) | Maker stores | US$20.99 / US$23.99 | 1,977 / 2,260 | In stock | [S67][S66] |
| 1404 toothpick motor, each (iFlight XING2) | iFlight store | US$15.99 | 1,506 | Out of stock | [S67] |
| Whoop motor 0802 (single / 4-pack) | GEPRC store | US$11.99 / 43.99 | 1,129 / 4,144 | In stock | [S66] |
| Whoop motor 1102 (single / 4-pack) | GEPRC store | US$10.99 / 39.99 | 1,035 / 3,767 | In stock | [S66] |
| 5-inch frame replacement parts (Nazgul Evoque F5; plates, arm pairs, etc.) | iFlight store | US$10.99–20.99 per part | 1,035–1,977 | In stock | [S67] |
| Complete 5-inch frame kit (GEP-Mark4 HD5) | GEPRC store | US$53.99 | 5,086 | Out of stock | [S66] |
| Toothpick/3.5-inch AIO board (GEPRC Taker F411 12A; Taker G4 35A) | GEPRC store | US$75.99–79.99; US$56.99 | 7,158–7,535; 5,368 | In stock | [S66] |
| Amass XT60 connectors (5 pairs) | RC Mumbai | ₹299 | 299 | In stock | [S64] |
| Smart smoke stopper (XT60/XT30) | iFlight store | US$7.99 | 753 | In stock | [S67] |
| Battery straps (5) | GEPRC store | US$3.50–5.00 | 330–471 | In stock | [S66] |
| Universal screw box (assortment) | GEPRC store | US$26.99 | 2,542 | In stock | [S66] |
| 5.8 GHz VTX antenna (Flywoo Atomic) | RC Mumbai | ₹576–676 | 576–676 | Out of stock | [S64] |
| 5.8 GHz VTX antenna (iFlight Albatross V2 U.FL; GEPRC Momoda SMA) | Maker stores | US$7.99; US$14.99 | 753; 1,412 | In stock | [S67][S66] |
| Receiver antenna (iFlight Defender 25 micro RX) | iFlight store | US$4.99 | 470 | In stock | [S67] |
| ELRS receiver (RadioMaster RP1 V2; GEPRC ELRS Nano PA100) | Robocraze; GEPRC | ₹2,517; US$16.99 | 2,517; 1,600 | Not recorded; in stock | [S65][S66] |
| DJI O3 coaxial camera cable | GEPRC store | US$14.99 | 1,412 | In stock | [S66] |
| DJI O4 Air Unit Pro antenna (each) | DJI US store | US$19 | 1,790 | Out of stock (US) | [S60] |
| DJI O4 Air Unit Pro camera module | DJI US store | US$109 | 10,268 | Out of stock (US) | [S61] |
| DJI Avata 2 props (2 pairs + 8 screws) | DJI US store | US$9 | 848 | Out of stock (US) | [S59] |
| DJI Care Refresh, Avata 2 (1 yr / 2 yr) | DJI US store | US$69 / US$119 | 6,500 / 11,210 | Discontinued (US); region-locked | [S62] |
| 1S whoop LiPo, Tattu 350 mAh / 600 mAh (Molex) | RC Mumbai | ₹562 / ₹626 | 562 / 626 | Out of stock | [S64] |
| 4S 1,300 mAh 75C LiPo (Tattu) | RC Mumbai | ₹2,049.91 | 2,050 | Out of stock | [S64] |

**Suggested kits** (built from the prices above; quantities follow [S27] and [S28]):

| Kit | Contents | Indicative ₹ |
|---|---|---|
| Field consumables, 5-inch | 4 prop sets, 5 straps, 5 XT60 pairs, 1 VTX antenna, 1 RX antenna, smoke stopper, screw box | ≈ 5,730–7,450 (props ₹756–1,504; straps ₹330–471; XT60 ₹299; VTX antenna ₹576–1,412; RX antenna ₹470; smoke stopper ₹753; screws ₹2,542) |
| Home spares, 5-inch | + 2 motors, 2 frame parts, 1 receiver, 6 more prop sets | + ≈ 8,760–13,250 (motors ₹3,954–4,520; frame parts ₹2,070–3,954; receiver ₹1,600–2,517; props ₹1,134–2,256) |
| Home spares, whoop | 1 set of 4 motors, 2 prop packs, 4 × 1S packs; frame and canopy (price not captured) | ≈ 6,700–7,340 + frame and canopy (motors ₹3,767–4,144; props ₹690; packs ₹2,248–2,504) |
| Home spares, digital cinewhoop | 2 prop sets, 2 × 1404 motors, 2 O4 antennas, 1 coax cable; optional O4 Pro camera | ≈ 8,570 (+ ≈ 10,268 for a camera module) |

### 4.3 Maintenance schedule

| When | What | Why | Sources |
|---|---|---|---|
| Before every session | Props secure and undamaged; frame and motor screws present; arms without play; VTX antenna on; radio, goggles and packs charged; DVR card in | Prevents the commonest field failures | [S28] |
| After every crash | Props (replace creased ones); motors spin smoothly by hand; arms for hairline cracks; antennas and connectors; XT60 joints and strain relief; battery for dents or swelling | Hidden damage causes the next crash | [S42][S25][S26][S45][S40] |
| After every session | Clean off dust and grass; packs to storage voltage (3.80–3.85 V/cell); note crashes and repairs in the log | Battery health; records | [S28][S41] |
| Every flight (beach or coast); every session (dirt); every 10–15 flights (grass) | Clean motors (air, IPA, tape for magnetic grit) | Sand and salt destroy bearings | [S25] |
| After rain, dew or a water landing | Dry promptly; full water procedure if submerged | Corrosion | [S24][S23] |
| When refitting motors or arms | Correct screw length; blue threadlocker on metal motor screws only | Shorts; loosening; cracked plastic | [S48][S47] |
| After any re-soldering | Re-apply conformal coating to the reworked joint; continuity check; smoke-stopper power-up | Coating burns off; wiring errors | [S24][S38][S28] |
| Every few months / pre-monsoon | Inspect conformal coating; check bearings for roughness; replace worn U.FL pigtails; check IR trend per pack | Monsoon humidity; wear | [S24][S25][S46][S41] |
| Every 200–300 cycles or 2–3 years | Retire packs (sooner if damaged or swollen) | Rising IR, sag, safety | [S41] |
| DJI Avata 2 | Replace prop screws with props | DJI flight-safety instruction | [S59] |

### 4.4 Whom to call

| Situation | Call | Source |
|---|---|---|
| On or near a power line, pole or transformer | Electricity company: 1912 where your DISCOM runs it (e.g., Telangana) or your DISCOM's toll-free number (MSEDCL 1800-233-3435 / 1800-212-3435) | [S3][S4] |
| On railway OHE, tracks or in a yard | Station staff or RPF on site; railway helpline 139 | [S9][S10] |
| Private home, farm, temple, society or factory | Owner, farmer, security or RWA; ask before entering | Practice; law in india-insurance-liability-privacy |
| Forest or protected area | Forest department | india-protected-places-heritage-wildlife |
| Defence, airport or other sensitive site | Police (do not enter) | india-police-orders-and-security-areas |
| Injury to anyone | Medical help first | — |
| Any "accident" in the Rule 3(1)(b) sense | Report to DGCA within 48 hours (procedure in india-drone-law-in-force) | [S1] |

### 4.5 Recover or leave it: by setting

This table applies the §3.11 decision tree to the four settings.

| Setting | Where quads typically end up | Recover yourself only if… | Otherwise leave it and contact | Key hazards and sources |
|---|---|---|---|---|
| Urban | Terraces and parapets, balconies, roadside trees, overhead lines and transformers, railway corridors, private compounds | You can reach it from ground level or your own terrace, with no wire nearby and the owner's permission | DISCOM (lines, transformers); station staff or 139 (railway); building security or RWA (roofs); police (sensitive sites) | Electrocution, falls [S3][S4][S5][S7][S9] |
| Rural | Fields and crops, tall grass and scrub, trees, farm ponds and wells, lines crossing fields | It is daylight, you have asked the farmer, you wear closed shoes and use a stick, and no line is nearby | DISCOM (lines); the farmer; leave wells and deep ponds alone | Snakes (worst in the monsoon), dogs, power lines [S11][S13][S3] |
| Water | Ponds, tanks, lakes, rivers, canals, wells, the sea | You can reach it from a firm bank in shallow, still, clear water with a pole or net | Nobody can safely retrieve it for you: leave it, note the position, and report if Rule 30 applies | Drowning [S14][S15]; corrosion afterwards [S23] |
| Mountain | Slopes below the take-off point, scree, cliffs, gorges, snowfields, glaciers, forest | It lies on or right beside an existing trail | Local guide (route advice only); forest department in protected areas | Falls, crevasses [S72]; off-trail terrain; legal limits in the protected-places topic |

## 5. India-specific notes

- **Slow, patchy domestic stock.** On 15 Nov 2026, six of seven common spares sampled at an Indian RC store (props, whoop props, 1S and 4S LiPos, an antenna) showed out of stock; only XT60 connectors were available [S64]. This is one retailer on one day, labelled as such. Lead times and supply risk are owned by india-spares-repairs-used-market; the practical consequence here is a deeper home spares kit (§4.2).
- **A weak rupee makes crashes dearer.** The FBIL reference rate was ₹94.20/US$ on 13 Nov 2026 and ₹92.91 on 27 Nov 2026 [S63]; every imported motor or camera module costs more in rupees before duties and GST.
- **Several Indian FPV specialist retailers could not be checked.** Their sites blocked automated access, and several Shopify stores rate-limited it (§10).
- **Heat on the bench.** DJI rates O4 ground standby at 25 °C and recommends external cooling when it is significantly hotter [S57]. Indian summer rooms are far warmer than that reference, so overheating on the bench is a real risk: keep a fan on and power-on time short.
- **Monsoon and coast.** Wet grass, dew and humidity make conformal coating worthwhile [S24][S32]. Coastal flights call for motor cleaning after every flight [S25]. Salt water is often fatal to electronics and keeps corroding afterwards [S23]. Snakebites peak in the rainy season [S11]: search fields in daylight with boots and a stick. Climate background is in flying-environment-india.
- **Overhead hazards are everywhere.** Low distribution lines, transformers on poles and 25 kV railway OHE across electrified routes [S5][S6] are where Indians already lose kites. DISCOMs and railway divisions issue the same "never retrieve, call us" advice every kite season [S3][S4][S5][S6]. Use it unchanged for drones.
- **Service.** DJI Care Refresh is region-locked [S62]; DJI service in India is in goggle-drones-and-dji-route. No Indian independent FPV repair shop's public price list was found (§10).

## 6. Misconceptions & beginner pitfalls

| Myth | Reality | Sources |
|---|---|---|
| "Turtle mode will get me out of anything — just keep trying." | It works only with free props; stalled motors in grass or branches can burn the ESC or motor. Use short bursts and stop if a motor reads "S". | [S17][S21] |
| "The new Betaflight turtle mode works out of the box." | The 2025.12+ improvements need `crashflip_rate` set (default 0). | [S18][S17] |
| "Put the wet drone in rice." | Disconnect the battery, wash with IPA or distilled water, fan-dry for at least a day; rice is impractical. | [S24][S23] |
| "It powered on after the dunk, so it's fine." | Corrosion continues; parts can fail days or flights later. Test before trusting it. | [S23][S15] |
| "A bent prop is fine if it still spins." | Replace any prop with a white crease; only slight bends on durable props can be straightened. | [S42][S43] |
| "Conformal coating makes it waterproof." | Water-resistant only; plugs and buttons stay vulnerable. | [S24] |
| "Oil the motors regularly." | Don't oil sealed ball bearings; only whoop bushings benefit. | [S50][S25] |
| "Threadlock every screw." | Metal motor screws only; never plastic or prop shafts. | [S47] |
| "A VTX is fine for a few seconds without an antenna." | It can be damaged at once; use a dummy load. | [S33][S34] |
| "A smoke stopper makes me bulletproof." | A bulb only limits current; some fuse-type stoppers are too slow (community). Check continuity and polarity first. | [S35][S38] |
| "It's only a ₹5,000 drone — I'll climb up / wade in / unhook it from the wire." | Kite-retrieval electrocutions on Indian power and railway lines keep being reported (e.g., Chennai 2021, Telangana 2026); drowning kills about 300,000 a year worldwide. Walk away and call the utility. | [S7][S8][S3][S14] |
| "A crashed or lost toy drone is nobody's business." | Under Rule 3(1)(b) and Rule 30 (2021 text), significant damage or a missing or inaccessible drone is an "accident" to report within 48 hours; newer 2025 rules may add a 24-hour duty (UNCERTAIN for hobby drones). | [S1][S76] |
| "My Care Refresh from abroad covers me here." | DJI says the service is valid only in the country or region of purchase. | [S62] |
| "DIY-opening my DJI drone is harmless." | Shell opening and unauthorised repair are outside the warranty. | [S58] |

## 7. Uncertainty, disagreements, fast-changing items

- **Accident-reporting law (high importance).** The 2021 Gazette text of Rules 3(1)(b) and 30 is verified [S1]. On 27 Nov 2026 I read the 2022 and 2023 amendment rules: neither changes those rules [S74][S75]. I did not find the final text of the Aircraft (Investigation of Accidents and Incidents) Rules 2025, which cover unmanned aircraft and reportedly set a 24-hour report to the AAIB and DGCA [S76]; the draft limits unmanned cover to aircraft with design or operational approval [S77]. Any 2024 amendment, the Bharatiya Vayuyan Niyam 2026 and the eGCA migration remain unchecked. A draft Civil Drone (Promotion and Regulation) Bill 2025 would replace the Drone Rules but was not found enacted [S76]. india-drone-law-in-force owns the current wording and the reporting channel; the decision tree must be re-checked against that dossier.
- **Reversed polarity.** Community views differ between "dire consequences" from a split-second reversal [S37] and "most ESCs have some protection" [S39]. Treat it as potentially fatal to the electronics.
- **Smoke stoppers.** Oscar Liang's test found the ShortSaver protective [S36]; an IntoFPV moderator calls polyfuse-type stoppers too slow and prefers a bulb [S38]. Both agree that a multimeter continuity check comes first.
- **Oiling bearings.** Oscar Liang [S50] and a motor maker's guide [S25] disagree, and the maker's guide also contradicts itself.
- **Prop straightening.** 2015 advice says replace creased props [S42]; 2026 advice says durable props can be bent back [S43]. Both fit the crease-line rule above.
- **Turtle-mode parameters.** The names are verified for 2026.6.2 [S18], but they may change in later releases. A reader's rename claim [S17] is contradicted by the source.
- **Helplines.** 1912 is confirmed via DISCOM statements [S3]; the Ministry of Power's own page returned 404 on 15 Nov 2026. Railway 139 is confirmed via a 2026 report [S9]; whether the separate RPF number 182 still works is unclear (it was retained in 2020 [S10]). India's single emergency number was not verified this session.
- **Prices.** They are volatile: the rupee fell to ₹94.20/US$ [S63], and many listings were out of stock. Indian retail prices for whoop frames, canopies, cameras and 6S packs were not captured.
- **Consumption rates.** No rigorous data exist on how many props, motors or arms a beginner breaks per session; the budget in §8 rests on stated assumptions.

## 8. Teaching hooks

- **The kite rule.** "A kite in the power lines is a lost kite" [S3] becomes "a drone in the power lines is a lost drone". Every Indian learner already knows the kite version.
- **Recover-or-abandon interactive (core widget; build it).** The learner picks a setting (urban, rural, water, mountain) and answers the questions in §3.11 (electrical? railway? whose land? reachable from safe ground? injury?). The output is RECOVER (with method), ASK FIRST (whom), or LEAVE IT (whom to call), plus a "48-hour report?" flag. Variables: setting, hazard type, height or depth, land owner, injury yes/no, drone missing or significantly damaged yes/no.
- **Crash-energy slider.** KE = ½mv². With mass 20 g–1 kg and speed 10–120 km/h, show joules and the ratio to a whoop at 20 km/h (0.46 J). It explains why 5-inch quads snap arms (worked example in §3.1).
- **Smoke-stopper calculator.** I = P/V: a 27 W bulb on 12.6 V ≈ 2.1 A, a 7 W bulb ≈ 0.56 A [S35]. It shows why a bulb protects but cannot block a miswired board.
- **Pack-health tracker.** Enter the IR per cell after each charge; flag a cell 100% higher than its neighbours, or a 1,500 mAh pack above 20 mΩ [S41].
- **Turtle-mode animation.** Show which motors reverse for a roll flip, how `crashflip_rate` caps rotation (value × 10 deg/s) and how the accelerometer stops the motors after about 90° [S18].
- **Spares-budget estimator (illustrative; assumptions, not data).** Annual ₹ = sessions × prop sets per session × ₹ per set + motors × ₹ per motor + arms × ₹ per part + antennas. Worked example for a learning 5-inch pilot: 40 sessions × 1 set × ₹189–376 = ₹7,560–15,040; plus 2 motors (₹3,954–4,520), 2 frame parts (₹2,070–3,954) and 1 antenna (₹470–1,412). Total ≈ ₹14,000–25,000 a year, excluding batteries [S64][S66][S67]. costs-and-budgets should show the assumptions, not just the total.
- **Water-landing checklist card** (printable): unplug, rinse, IPA, fan-dry for 24 h or more, multimeter, smoke stopper, range test [S23][S24].
- **Diagram ideas:** an "anatomy of a crash" exploded view (props → arms → motors → wires → electronics); a "solder or no solder?" sorter based on §3.8.

## 9. Best existing learning material (curated)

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

## 10. Open questions

1. **Accident reporting today.** Have Rules 3(1)(b) or 30 been amended (2022 and 2023 amendments, Accident Rules 2025, Bharatiya Vayuyan Niyam 2026)? Through which platform (DigitalSky or eGCA) does a hobby pilot report today? Is the duty enforced for nano and micro hobby drones? (Owner: india-drone-law-in-force.)
2. **Missing Indian prices.** Indian retail ₹ prices for whoop frames and canopies, whoop AIOs, analog FPV cameras, 5-inch arms, 6S packs and soldering tools. Robu, Quadkart and Zbotic blocked automated access; several Shopify stores (RC Mumbai, Robocraze, BetaFPV) rate-limited it; Flyrobo uses a JavaScript bot check. (Owner of the price basket: india-prices-taxes-landed-cost.)
3. **DJI in India.** DJI out-of-warranty repair prices for Avata 2 and Neo 2 in India, and whether Care Refresh is sold and honoured in India. (Owner: goggle-drones-and-dji-route.)
4. **Indian repair shops.** Is there an Indian independent FPV repair shop with published prices or common-fault data that could serve as Indian repair-shop evidence?
5. **Helplines.** Official confirmation of the 1912 electricity helpline (the Ministry of Power page returned 404 on 15 Nov 2026), of whether 182 (RPF) still runs separately from 139, and of India's single emergency number. None was confirmed from a primary source this session.
6. **Drowning data.** India-specific drowning figures (NCRB ADSI 2024 files did not load).
7. **Drone-specific cases.** Any Indian report of a person hurt while retrieving a drone (kite cases were used as the analogue).
8. **Consumption data.** Empirical prop, motor and arm consumption per session for beginners by class; the budget in §8 is assumption-based.
9. **Search budget.** The shared web-search budget for this run was exhausted mid-session. Further searching (Joshua Bardwell videos on tree and water recovery, Indian community threads, NCRB, PIB helpline notices) could strengthen §3.5, §3.11 and §5; a follow-up run can continue.

## 11. Sources

[S1] Drone Rules, 2021 (G.S.R. 589(E)), Gazette of India Extraordinary, CG-DL-E-26082021-229221 — Ministry of Civil Aviation — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-26 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 3(1)(b) accident includes "significant damage or goes missing or is completely inaccessible"; Rule 30 report to DGCA within 48 hours "through the digital sky platform".

[S2] Rules pages (current and archive) — Ministry of Civil Aviation — https://www.civilaviation.gov.in/ministry-documents/rules ; https://www.civilaviation.gov.in/index.php/ministry-documents/rules/archive-document
     Published/updated: undated (files uploaded 2023–2026) · Accessed: 2026-11-15 · Tier: A
     Supports: MoCA lists Drone (Amendment) Rules 2022 (11 Feb 2022) and Drone (Amendment) Rules 2023 (the PDFs could not be machine-read in this session).

[S3] 'Be safe while flying kites,' TGSPDCL cautions for safe Sankranti in Telangana — Siasat.com — https://www.siasat.com/be-safe-while-flying-kites-tgspdcl-cautions-for-safe-sankranti-in-telangana-3163562/
     Published/updated: 2025-01-12 · Accessed: 2026-11-15 · Tier: B
     Supports: TGSPDCL MD: "A kite in the power lines is a lost kite – never try to retrieve it"; don't climb electrical equipment; report on 1912.

[S4] Makar Sankranti 2025: MSEDCL Issues Kite-Flying Safety Advisory — Free Press Journal — https://www.freepressjournal.in/mumbai/makar-sankranti-2025-msedcl-issues-kite-flying-safety-advisory-to-prevent-electric-mishaps
     Published/updated: 2025-01-11 · Accessed: 2026-11-15 · Tier: B
     Supports: don't retrieve kites caught on wires (short circuits); don't climb rooftops or transformers; don't throw rope-tied stones; toll-free 1800-233-3435 / 1800-212-3435.

[S5] South Central Railway warns against kite flying near tracks after electrocutions — Telangana Today — https://telanganatoday.com/south-central-railway-warns-against-kite-flying-near-tracks-after-electrocutions
     Published/updated: 2025-12-30 · Accessed: 2026-11-15 · Tier: B
     Supports: threads touching 25 kV OHE threaten life, damage railway infrastructure and disrupt trains.

[S6] Railway warns against flying kites near Tracks-OHE Wires, cites risk to life — Babushahi (Ferozepur) — https://babushahi.com/full-news.php?id=215891
     Published/updated: 2026-01-12 · Accessed: 2026-11-15 · Tier: B
     Supports: Ferozepur Railway Division: OHE lines carry 25,000 volts.

[S7] Boy tries to retrieve kite from high-voltage rly line, electrocuted in New Washermanpet — DT Next — https://www.dtnext.in/amp/story/news/chennai/boy-tries-to-retrieve-kite-from-highvoltage-rly-line-electrocuted-in-new-washermanpet
     Published/updated: 2021-11-24 · Accessed: 2026-11-15 · Tier: B
     Supports: a 14-year-old climbed a stationary train to free a kite from the overhead line and died.

[S8] Teen electrocuted while retrieving kite in Husnabad — Telangana Today — https://telanganatoday.com/teen-electrocuted-while-retrieving-kite-in-husnabad
     Published/updated: 2026-01-23 · Accessed: 2026-11-15 · Tier: B
     Supports: a 13-year-old suffered severe burns touching live lines while retrieving a kite; condition critical.

[S9] Indian Railways strengthens security network, urges passengers to report suspicious activities on Helpline 139 — Security Today (India) — https://www.securitytoday.in/indian-railways-strengthens-security-network-urges-passengers-to-report-suspicious-activities-on-helpline-139/
     Published/updated: 2026-06-04 · Accessed: 2026-11-15 · Tier: B
     Supports: Ministry of Railways asks the public to report on the railway helpline 139.

[S10] Indian Railways to only use integrated Helpline No. 139 from 1st January 2020 — Scroll.in (announcement) — https://scroll.in/announcements/948464/scroll_in
     Published/updated: 2020-01-01 · Accessed: 2026-11-15 · Tier: B
     Supports: 139 (enquiries) and 182 (security) retained from 1 Jan 2020; other helplines discontinued.

[S11] Trends in snakebite deaths in India from 2000 to 2019 in a nationally representative mortality study — Suraweera et al., eLife 9:e54076 — https://elifesciences.org/articles/54076 (abstract read via https://api.elifesciences.org/articles/54076)
     Published/updated: 2020-07-07 · Accessed: 2026-11-15 · Tier: A
     Supports: 1.2 million snakebite deaths (average 58,000/yr) in 2000–2019; mostly rural; half in the rainy season and at low altitude.

[S12] Snakebite envenoming — fact sheet — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming
     Published/updated: 2026-09-17 · Accessed: 2026-11-15 · Tier: A
     Supports: up to 2 million envenomed in Asia yearly; an Indian study estimated 45,900 deaths in 2005.

[S13] Rabies — fact sheet — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/rabies
     Published/updated: 2026-09-17 · Accessed: 2026-11-15 · Tier: A
     Supports: dog bites cause up to 99% of human rabies; PEP (wound washing, vaccine) prevents deaths.

[S14] Drowning — fact sheet — World Health Organization — https://www.who.int/news-room/fact-sheets/detail/drowning
     Published/updated: 2026-05-01 · Accessed: 2026-11-15 · Tier: A
     Supports: ~300,000 annual drowning deaths; over half in the WHO Western Pacific and South-East Asia regions.

[S15] Fixing a Water Damaged Drone: First Response, Repairing & Waterproofing — heliguy (UK DJI dealer and repair centre) — https://heliguy.com/blogs/posts/fixing-water-damaged-drone-repair-waterproofing
     Published/updated: undated (site © 2025) · Accessed: 2026-11-15 · Tier: B
     Supports: don't wade in after a drone; remove the battery; rinse salt with distilled water; don't open in warranty; dispose of a dunked LiPo; a drone may fail flights later.

[S16] DJI FPV Water Damage Recovery Guide — iFixit (community-contributed video guide) — https://www.ifixit.com/Guide/DJI+FPV+Water+Damage+Recovery+Guide/191896
     Published/updated: undated · Accessed: 2026-11-15 · Tier: C
     Supports: self-repair may void the warranty; contact DJI first if covered by warranty or Care Refresh.

[S17] How to Setup Betaflight Turtle Mode (Flip Over After Crash) — Oscar Liang — https://oscarliang.com/setup-turtle-mode-flip-over-after-crash/
     Published/updated: 2026-03-12 (created 2018) · Accessed: 2026-11-15 · Tier: B
     Supports: DShot required; not brushed; arm angle 180°; `crashflip_rate` 15 suggested; auto-rearm risk; stalled motors risk ESC or motor damage; tree tip.

[S18] Betaflight 2026.6.2 source: src/main/cli/settings.c, src/main/flight/mixer_init.c, src/main/flight/mixer.c — Betaflight project (GitHub) — https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/cli/settings.c ; https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/flight/mixer_init.c ; https://raw.githubusercontent.com/betaflight/betaflight/2026.6.2/src/main/flight/mixer.c
     Published/updated: tag 2026.6.2 (2026-09-16) · Accessed: 2026-11-15 · Tier: A
     Supports: `crashflip_rate` 0–250, default 0 (Race Pro 30); `crashflip_auto_rearm` default off; `crashflip_motor_percent` default 0; rate limit = value × 10 deg/s; acc attenuator after ~90°.

[S19] Betaflight releases (GitHub API listing) — Betaflight project — https://api.github.com/repos/betaflight/betaflight/releases?per_page=10
     Published/updated: 2026-09-16 (latest) · Accessed: 2026-11-15 · Tier: A
     Supports: 2026.6.2 released 2026-09-16; 2025.12.5 released 2026-06-28.

[S20] Betaflight 2025.12 (4.6) New Features & Improvements — Oscar Liang — https://oscarliang.com/betaflight-4-6/
     Published/updated: 2025-10-22 · Accessed: 2026-11-15 · Tier: B
     Supports: turtle mode uses the accelerometer to control flip speed, stops motors when upright, allows resuming flight.

[S21] Preventing Motor Burnout From Getting Blocked and Stuck using OSD Warning — Oscar Liang — https://oscarliang.com/prevent-motor-burnout-stuck-osd-warning/
     Published/updated: 2023-01-27 · Accessed: 2026-11-15 · Tier: B
     Supports: arming or turtling a quad stuck in a tree can surge current and burn the ESC or motor; RPM alarm and Motor Diagnostics "S".

[S22] DJI Avata 2 — FAQ — DJI — https://www.dji.com/global/avata-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "Does DJI Avata 2 support Turtle mode? Yes."

[S23] Mini Quad Crashed into Sea | Salt Water = Drone Killer — Oscar Liang — https://oscarliang.com/quadcopter-crash-into-water/
     Published/updated: 2018-09-29 · Accessed: 2026-11-15 · Tier: B
     Supports: disconnect the battery; IPA wash; distilled rinse; remove the lens; dry; multimeter and smoke stopper; corrosion continues; steel rusted, Ti/Al did not; DVR found the quad; low-tide recovery.

[S24] Waterproofing FPV Drone Electronics – Silicone Conformal Coating Tutorial — Oscar Liang — https://oscarliang.com/waterproofing-drone-electronics/
     Published/updated: 2023-05-05 · Accessed: 2026-11-15 · Tier: B
     Supports: water-resistant, not waterproof; what not to coat; brush, not spray; re-coat after soldering; water steps; rice impractical, fan ≥1 day.

[S25] How to Clean FPV Drone Motors — MEPS King (motor manufacturer) — https://www.mepsking.com/blog/how-to-clean-fpv-bldc-motors.html
     Published/updated: 2025-11-25 (modified 2026-07-15) · Accessed: 2026-11-15 · Tier: B
     Supports: cleaning frequency by environment (beach every flight); sand slightly magnetic, use tape; saltwater steps; avoid WD-40; contradictory oiling advice.

[S26] Which Parts of FPV Drone are Most Likely to Break and How to Protect Them? — MEPS King — https://mepsking.com/blog/which-fpv-drone-parts-are-most-likely-to-break.html
     Published/updated: 2025-09-08 (modified 2026-07-15) · Accessed: 2026-11-15 · Tier: B
     Supports: props most susceptible; motors (bent shafts, bearings, dirt); arms (hairline cracks); antennas snap or rip off; separate-arm frames easier to repair.

[S27] The Field Kit That Saved Our Flying Sessions: What to Bring for Quick FPV Repairs — Unmanned Tech (UK shop and workshop) — https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-field-repair-kit-what-to-bring-flying-field
     Published/updated: 2026-05-22 (modified 2026-06-01) · Accessed: 2026-11-15 · Tier: B (repair-shop evidence)
     Supports: props #1 casualty; snapped motor wire common; ≥2 prop sets (4 if learning); USB-C iron; smoke stopper after any repair; no spare FC/ESC/arms needed at the field.

[S28] Preparing for FPV Drone Session: Checklist Before Flying Your Quad — Oscar Liang — https://oscarliang.com/fpv-drone-pre-flight-checklist/
     Published/updated: 2024-04-12 · Accessed: 2026-11-15 · Tier: B
     Supports: pre-flight checks; tools and spares list; storage voltage 3.80–3.85 V; new-build checks (continuity, antenna, smoke stopper).

[S29] Travelling with FPV Drone – My Portable Setup with Charging and Field Repair Kit — Oscar Liang — https://oscarliang.com/fpv-drone-travel-setup/
     Published/updated: 2022-12-31 · Accessed: 2026-11-15 · Tier: B
     Supports: needed to solder 20 minutes into the first flight abroad; field repair kit contents.

[S30] FPV Tools and Materials for Building Drones — Oscar Liang — https://oscarliang.com/fpv-tools/
     Published/updated: 2024-06-20 · Accessed: 2026-11-15 · Tier: B
     Supports: hex sizes 1.5/2.0/2.5/3.0 mm; nut drivers 4.0 mm (M2), 5.5 mm (M3); multimeter and smoke stopper as essentials.

[S31] FPV Shopping List: Must-Have Tools — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/ultimate-fpv-shopping-list-tools/
     Published/updated: 2026-11-12 · Accessed: 2026-11-15 · Tier: B
     Supports: temperature-controlled iron; NewBeeDrone and Flywoo toolkits; multimeter to verify polarity and voltage.

[S32] FPV Shopping List: Supplies — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/fpv-shopping-list-supplies/
     Published/updated: 2026-11-12 · Accessed: 2026-11-15 · Tier: B
     Supports: silicone conformal coating for "dew-soaked grass"; battery pad stops the pack sliding out in crashes.

[S33] Fix Overheat Issue on Video Transmitter – TS5828 — Oscar Liang (guest author Dronebirth) — https://oscarliang.com/fix-overheat-issue-video-transmitter/
     Published/updated: 2016-05-22 · Accessed: 2026-11-15 · Tier: B
     Supports: never power a VTX without an antenna — energy bounces back, overheats, may permanently damage; wrong SMA/RP-SMA pairing = no antenna.

[S34] Why Use RF Dummy Load on VTX, Radio, and Antenna — Oscar Liang — https://oscarliang.com/rf-dummy-load/
     Published/updated: 2023-12-16 · Accessed: 2026-11-15 · Tier: B
     Supports: reflected power damages the output transistor; 50 Ω dummy load protects; get 2 W.

[S35] Build a Smoke Stopper for Mini Quad and Drones — Oscar Liang — https://oscarliang.com/smoke-stopper/
     Published/updated: 2018-05-15 · Accessed: 2026-11-15 · Tier: B
     Supports: current limit = bulb watts ÷ volts (27 W at 12.6 V ≈ 2.1 A); the bulb limits but does not stop current.

[S36] Review: Vifly ShortSaver (Smoke Stopper Alternative) — Oscar Liang — https://oscarliang.com/vifly-shortsaver/
     Published/updated: 2020-07-09 · Accessed: 2026-11-15 · Tier: B
     Supports: protected his ESC against reversed polarity; over-current protection worked.

[S37] IntoFPV forum thread (reversed-polarity damage) — IntoFPV (community) — https://intofpv.com/printthread.php?tid=19827
     Published/updated: 2022-02-05 · Accessed: 2026-11-15 · Tier: C
     Supports: "Reverse polarity for even a micro second can have dire consequences"; XT30 is keyed, so reversal comes from wrong pigtail soldering.

[S38] Smoked my first ESC — IntoFPV (community) — https://intofpv.com/t-smoked-my-first-esc
     Published/updated: 2019-12-13 · Accessed: 2026-11-15 · Tier: C
     Supports: polyfuse smoke stoppers called too slow; continuity check; a short beep is the capacitor charging, a continuous beep is a short.

[S39] Smoke, Fire, and Sparks when I plug in battery — IntoFPV (community) — https://intofpv.com/printthread.php?tid=23047
     Published/updated: 2023-04-03 · Accessed: 2026-11-15 · Tier: C
     Supports: wrong-polarity low-ESR capacitor gives an instant pop; "Most ESC have some protection".

[S40] How to Use LiPo Batteries for FPV Drones: Beginner's Guide — Oscar Liang — https://oscarliang.com/lipo-battery-guide/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: inspect packs after crashes (dents, swelling, heat, wires); don't charge or fly badly damaged packs; never repair swollen or punctured cells.

[S41] When to Retire/Dispose LiPo Battery? — Oscar Liang — https://oscarliang.com/when-retire-lipo-battery/
     Published/updated: 2020-02-20 · Accessed: 2026-11-15 · Tier: B
     Supports: IR thresholds for 1,500 mAh; replace at 200–300 cycles or 2–3 years; label and date packs; swollen packs can't be fixed; causes of swelling.

[S42] Using Props with White Crease Lines After Crash, Bent Propellers — Oscar Liang — https://oscarliang.com/propellers-white-line-bent-broken/
     Published/updated: 2015-06-21 · Accessed: 2026-11-15 · Tier: B
     Supports: replace props with white crease lines; they can break in the air at high throttle.

[S43] How to Choose the Best Propellers for FPV Drone — Oscar Liang — https://oscarliang.com/propellers/
     Published/updated: 2026-09-17 · Accessed: 2026-11-15 · Tier: B
     Supports: durable props can be bent back; polycarbonate props flex rather than break; loose props cause crashes.

[S44] How to Choose FPV Drone Motors — Oscar Liang — https://oscarliang.com/motors/
     Published/updated: 2026-08-14 · Accessed: 2026-11-15 · Tier: B
     Supports: two-piece bells can separate in hard crashes; magnet–stator strikes; shaft materials; swap two wires or use software to reverse direction.

[S45] Everything You Need to Know About Electrical Wires and Connectors in FPV Drones — Oscar Liang — https://oscarliang.com/wires-connectors/
     Published/updated: 2026-09-01 · Accessed: 2026-11-15 · Tier: B
     Supports: 14 AWG XT60 leads for 5–7-inch; zip-tie the battery lead for strain relief; red = positive convention.

[S46] FPV Antenna Connectors: SMA, RP-SMA, MMCX and U.FL — Oscar Liang — https://oscarliang.com/fpv-antenna-connectors/
     Published/updated: 2022-12-04 · Accessed: 2026-11-15 · Tier: B
     Supports: U.FL ~30 mating cycles, more fragile; SMA 500+; MMCX 100+; SMA/RP-SMA mismatch gives no contact.

[S47] How to Use Threadlock (Loctite) to Secure FPV Drone Motor Screws — Oscar Liang — https://oscarliang.com/threadlock/
     Published/updated: 2023-08-14 · Accessed: 2026-11-15 · Tier: B
     Supports: blue (removable) threadlocker on metal; avoid plastic; never on the motor shaft (can crack the prop hub).

[S48] Check if Motor Screws are Touching Motor Windings — Oscar Liang — https://oscarliang.com/check-motor-screws-touching-winding/
     Published/updated: 2017-06-16 · Accessed: 2026-11-15 · Tier: B
     Supports: screw length ≈ arm thickness + 2 mm; long screws short or damage windings; continuity test.

[S49] Why FPV Drone ESC Burn Up and How to Avoid It — Oscar Liang — https://oscarliang.com/esc-on-fire-burn-smoke/
     Published/updated: 2024-08-17 · Accessed: 2026-11-15 · Tier: B
     Supports: smoke and flames at his own crash site; causes (voltage, amp rating, tuning, damaged props).

[S50] Should You Oil Tiny Whoop Motors? — Oscar Liang — https://oscarliang.com/oil-micro-brushless-motors/
     Published/updated: 2020-01-05 · Accessed: 2026-11-15 · Tier: B
     Supports: doesn't oil sealed ball bearings; 0702/0703 whoop motors often use brass bushings that benefit from oil.

[S51] Whoop and Toothpick Flight Controllers Round Up — Oscar Liang — https://oscarliang.com/whoop-toothpick-fc/
     Published/updated: 2022-05-30 · Accessed: 2026-11-15 · Tier: B
     Supports: motor connections are "direct solder or plug and play" depending on the board.

[S52] A Beginner's Guide to Soldering for FPV Drones — Oscar Liang — https://oscarliang.com/soldering-guide/
     Published/updated: 2023-03-12 · Accessed: 2026-11-15 · Tier: B
     Supports: ~390 °C for small joints, ~450 °C for large; larger tip for XT60 leads; practise on a practice board.

[S53] How to Replace and Calibrate the DJI O3 Camera / MIPI Cable — Oscar Liang — https://oscarliang.com/replace-calibrate-dji-o3-camera/
     Published/updated: 2023-06-01 · Accessed: 2026-11-15 · Tier: B
     Supports: O3 camera swap = two screws and a connector, then calibration in DJI Assistant 2.

[S54] Top 10 Common Mistakes FPV Drone Beginners Should Avoid — Oscar Liang — https://oscarliang.com/common-mistakes-fpv-beginners/
     Published/updated: 2023-05-14 · Accessed: 2026-11-15 · Tier: B
     Supports: remove props for bench work.

[S55] Introducing A30 Battery Connector for 1S LiPo — Oscar Liang — https://oscarliang.com/a30-battery-connector/
     Published/updated: 2023-05-20 · Accessed: 2026-11-15 · Tier: B
     Supports: the PH2.0 whoop connector "suffers from high resistance".

[S56] How to Log Telemetry Data in EdgeTX/OpenTX Radios — Oscar Liang — https://oscarliang.com/log-telemetry/
     Published/updated: 2023-01-24 · Accessed: 2026-11-15 · Tier: B
     Supports: radio logs telemetry (incl. GPS coordinates) to CSV on the SD card; helps find a downed model.

[S57] DJI O4 Air Unit Series — FAQ — DJI — https://www.dji.com/global/o4-air-unit/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: transmission module, camera module and antenna replaceable; ground standby 2.5–3 min (low-power, 25 °C); cool above 25 °C; don't fold the coax beyond 90°.

[S58] DJI After-Sales Service Policies — DJI — https://www.dji.com/global/service/policy
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: exclusions (pilot-error crashes, shell opening, unauthorised service, high-voltage areas, bad weather, missing flight logs); proof of purchase; flight-log use.

[S59] DJI Avata 2 Propellers — DJI Store (US) — https://store.dji.com/product/dji-avata-2-propellers
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: US$9; 2 pairs + 8 M2×8.7 mm screws; replace screws with props; out of stock (US).

[S60] DJI O4 Air Unit Pro Antenna — DJI Store (US) — https://store.dji.com/product/dji-o4-air-unit-pro-antenna
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: US$19 each; I-PEX connector; 2.1 g; fits O4 and O4 Pro; out of stock (US).

[S61] DJI O4 Air Unit Pro Camera Module — DJI Store (US) — https://store.dji.com/product/dji-o4-air-unit-pro-camera-module
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: US$109; "for DJI O4 Air Unit Pro repair and replacement"; includes coax cable and screws.

[S62] DJI Care Refresh 1-Year Plan (DJI Avata 2) — DJI Store (US) — https://store.dji.com/product/dji-care-refresh-dji-avata-2
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 2 low-cost replacements; flyaway, water and collision cover; US$69 / US$119; valid only in the country or region of purchase; discontinued (US).

[S63] Reserve Bank of India home page — exchange rates (source: FBIL) — https://www.rbi.org.in/
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: INR / 1 USD 94.1997 as at 1.00 pm, 13 Nov 2026.

[S64] RC Mumbai product pages (Shopify product data) — RC Mumbai — https://rcmumbai.com/products/gemfan-hurricane-51466-v2-3-blade-propeller-mck-edition-set-of-4-tiger-orange ; https://rcmumbai.com/products/xt60-connector-malefemale-1-pair ; https://rcmumbai.com/products/40mm-propellers-sets-tiny7 ; https://rcmumbai.com/products/tattu-1300mah-14-8v-75c-4s1p-lipo-battery-pack-with-xt60-connector ; https://rcmumbai.com/products/tattu-350mah-1s-30c-lipo-molex ; https://rcmumbai.com/products/tattu-600mah-1s-30c-molex ; https://rcmumbai.com/products/flywoo-atomic-5-8ghz-rhcp-fpv-antenna-for-analog-fpv
     Published/updated: listings 2025; prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and availability only)
     Supports: ₹189 (51466 V2, 4 props, OOS); ₹299 (XT60 ×5 pairs, in stock); ₹345 (40 mm props, OOS); ₹2,049.91 (4S 1300, OOS); ₹562 / ₹626 (1S packs, OOS); ₹576–676 (Atomic antenna, OOS).

[S65] RadioMaster RP1 V2 ExpressLRS 2.4 GHz Nano Receiver — Robocraze — https://robocraze.com/products/radiomaster-rp1-v2-expresslrs-2-4-ghz-nano-receiver-for-rc-drone
     Published/updated: undated; price read 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price only)
     Supports: listed at ₹2,517.

[S66] GEPRC official store product pages — GEPRC — https://geprc.com/product/geprc-speedx2-0802-brushless-motor-17000kv-22000kv/ ; https://geprc.com/product/geprc-speedx2-1102-10000kv/ ; https://geprc.com/product/geprc-speedx2-2207-1960kv-2050kv-motor/ ; https://geprc.com/product/gemfan-vannystyle-5136-3-propellers/ ; https://geprc.com/product/d90-3-3-5-propeller/ ; https://geprc.com/product/geprc-battery-strap5pcs/ ; https://geprc.com/product/geprc-elrs-nano-2-4g-pa100-receiver/ ; https://geprc.com/product/geprc-momoda-5-8g-antenna/ ; https://geprc.com/product/dji-o3-coaxial-cable/ ; https://geprc.com/product/universal-screw-box/ ; https://geprc.com/product/mark4-hd5-dji-fpv-freestyle-frame-kits/ ; https://geprc.com/product/geprc-taker-f411-8bit-12a-aio/ ; https://geprc.com/product/gep-taker-g4-35a-aio/
     Published/updated: prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: A (maker's own prices)
     Supports: USD prices and stock status in §4.2.

[S67] iFlight official store product pages and sitemap — iFlight — https://shop.iflight.com/sitemap.xml (lists replacement-part sets, e.g., for the ProTek60 Pro and Defender 20 Lite cinewhoops) ; https://shop.iflight.com/xing2-2207-4s-6s-fpv-motor-unibell-pro1464 ; https://shop.iflight.com/xing2-1404-toothpick-ultralight-build-unibell-pro1482 ; https://shop.iflight.com/nazgul-5140-tri-blades-cw-ccw-propellers-3sets-6-pairs-pro964 ; https://shop.iflight.com/smart-smoke-stopper-xt60-xt30-pro1407 ; https://shop.iflight.com/Nazgul-Evoque-F5-Replacement-Parts-Pro1633 ; https://shop.iflight.com/Albatross-5.8GHz-V2-Antenna-UFL-LHCP-Pro2201 ; https://shop.iflight.com/Defender-25-Micro-Receiver-Antenna-Pro1936
     Published/updated: prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: A (maker's own prices)
     Supports: USD prices and stock status in §4.2 (Evoque F5 parts US$10.99–20.99 by variant).

[S68] BetaFPV product sitemap (spare-part catalogue) — BetaFPV — https://betafpv.com/sitemap.xml (product sitemap linked from it)
     Published/updated: read 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: separate spare whoop frames, canopies, motors, props, AIO boards and cameras on sale (prices not readable: rate-limited).

[S69] Quad Search and Rescue — IntoFPV (community) — https://intofpv.com/archive/index.php/thread-1251.html
     Published/updated: 2016-07-24 · Accessed: 2026-11-15 · Tier: C
     Supports: pilot climbed a tree with a 16 ft pole; quad back after a day "with only a puffed out battery"; rock-on-rope throw advice.

[S70] Rescue-drone / tree-recovery discussion — IntoFPV (community) — https://intofpv.com/archive/index.php/thread-20327-5.html
     Published/updated: 2022-04 · Accessed: 2026-11-15 · Tier: C
     Supports: arborist throw bags; an arborist says climbing is easy with a harness, ropes and training.

[S71] Operation #SaveTheBixler – Rescue RC Plane from a Tree — Oscar Liang (guest story by T-Bone FPV) — https://oscarliang.com/rescue-rc-plane-stuck-in-tree/
     Published/updated: 2016-01-02 · Accessed: 2026-11-15 · Tier: C (anecdote)
     Supports: plane ~20 m up; fire brigade and tree service couldn't reach; a professional climber recovered it.

[S72] Crevasse — Cryosphere glossary — National Snow and Ice Data Center (University of Colorado) — https://nsidc.org/learn/cryosphere-glossary/crevasse
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: crevasse = "open fissure in the glacier surface".

[S73] FPV Drone Maintenance And Repairs: A Simple Guide — insideFPV (Bengaluru) — https://insidefpv.com/blogs/blogs/fpv-drone-maintenance-and-repairs-a-simple-guide
     Published/updated: 2024-10-19 · Accessed: 2026-11-15 · Tier: C (for quality)
     Supports: some motors plug into the FC while others must be soldered; used here mainly as an evaluated local resource (R16).

[S74] Drone (Amendment) Rules, 2022 (G.S.R. 108(E), 11 Feb 2022) — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-11/drone-amendment-rules-2022-dated-11-feb-2022.pdf
     Published/updated: 2022-02-11 · Accessed: 2026-11-27 · Tier: A
     Supports: amends the rule 3(1) definition of remote pilot certificate, rules 16, 34, 35, 53 and the forms; no change to rule 3(1)(b) or rule 30 (scanned PDF, read by OCR).

[S75] Drone (Amendment) Rules, 2023 (G.S.R. 715(E), 27 Sep 2023) — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2023-10/Drone%20%28Amendment%29%20Rules%2C%202023.pdf
     Published/updated: 2023-09-27 · Accessed: 2026-11-27 · Tier: A
     Supports: changes only the identity-proof entry in Form D-4; no change to rules 3 or 30 (scanned PDF, read by OCR).

[S76] Aircraft (Investigation of Accidents and Incidents) Rules, 2025 — Lawrbit (summary) and Shardul Amarchand Mangaldas, Annual India aviation roundup 2025 — https://www.lawrbit.com/article/aircraft-investigation-of-accidents-and-incidents-rules-2025/ ; https://www.amsshardul.com/insight/annual-india-aviation-roundup-2025/
     Published/updated: 2025-11 to 2026-01 · Accessed: 2026-11-27 · Tier: B
     Supports: rules notified under the Bharatiya Vayuyan Adhiniyam 2024 cover unmanned aircraft; remote pilots, operators or owners report to AAIB and DGCA within 24 hours; draft Civil Drone Bill 2025 released 16 Sep 2025.

[S77] Draft Aircraft (Investigation of Accidents and Incidents) Rules, 2025 (G.S.R. 310(E), 14 May 2025) — Ministry of Civil Aviation (copy on thc.nic.in) — https://thc.nic.in/Central%20Governmental%20Rules/Aircraft%20Investigation%20of%20Accidents%20and%20Incidents%20Rules,2025.pdf
     Published/updated: 2025-05-14 (draft) · Accessed: 2026-11-27 · Tier: A (draft only)
     Supports: Note 2 to the accident definition: "only unmanned aircraft which have design or operational approval given by a State to be considered"; notice within 24 hours.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| 0 | — | Initial draft submitted for fact review | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K23 Rule 3(1)(b) accident definition (significant damage, missing, inaccessible) | confirmed | Text re-read. The 2022 and 2023 amendments do not touch it. Note added. | [S1][S74][S75] |
| K24 Rule 30: report within 48 hours | uncertain | 2021 text confirmed and unamended by 2022/2023 rules. New Investigation Rules 2025 cover unmanned aircraft and reportedly set a 24-hour report to AAIB and DGCA. The draft limits cover to approved unmanned aircraft. Marked UNCERTAIN for hobby quads. Report early. | [S1][S76][S77] |
| Draft Civil Drone Bill 2025 would replace the Drone Rules | confirmed | Added: draft, not found enacted. | [S76] |
| K10 Latest stable Betaflight is 2026.6.2 (16 Sep 2026) | confirmed | Still the latest non-prerelease on 27 Nov 2026. | [S19] |
| K9 crashflip_rate default 0, range 0–250; auto_rearm default off | confirmed | Source tag 2026.6.2 re-read. Race Pro preset uses 30 and rearm on. | [S18] |
| K8 Turtle mode needs DShot, not brushed, arm angle 180° | confirmed | None. | [S17] |
| K30 FBIL rate ₹94.1997/US$ | outdated | Rate is now ₹92.9139 (1 pm, 27 Nov 2026). Conversions run about 1.4% high. Note added in K30 and §5. | [S63] |
| K20 Care Refresh (Avata 2): US$69 / 119, region-locked, discontinued in US | uncertain | Store page opened from India now shows "Not available in your country/region". US$ prices not re-read. Downgraded to PROBABLE. India availability still unconfirmed. | [S62] |
| K22 O4 standby 2.5–3 min; Pro up to 20 min | corrected | DJI's footnote gives the Pro only "thermal balance" at 25 °C. Caveat added. | [S57] |
| K21 O4 modules user-replaceable | confirmed | FAQ lists transmission module, camera module and antenna. US store prices not re-read. | [S57] |
| K19 DJI warranty exclusions | confirmed | Pilot error, unauthorised disassembly or shell opening, flight-log use all present. | [S58] |
| K7 pack replacement at 200–300 cycles or 2–3 years | confirmed | None. | [S41] |
| K6 IR bands for 1,500 mAh packs | confirmed | None. | [S41] |
| K5 / storage voltage 3.80–3.85 V per cell; no charging damaged packs | confirmed | None. | [S40] |
| K26 1912 and MSEDCL 1800-233-3435 / 1800-212-3435 | confirmed | Both numbers appear in the 2025 advisories. Official Ministry of Power page still not checked. | [S3][S4] |
| K27 Railway helpline 139 | confirmed | Ministry appeal on 139 re-read. 182 status still unconfirmed. | [S9] |
| K29 Dogs cause up to 99% of human rabies | confirmed | None. | [S13] |
| K3 VTX without antenna can overheat and be damaged | confirmed | Source still says so. Exact "within moments" wording is the dossier's. | [S33] |
