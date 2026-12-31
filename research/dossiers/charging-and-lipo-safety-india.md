# Charging and living safely with LiPos in an Indian home

- **Topic ID:** charging-and-lipo-safety-india
- **Part:** H. Setup, safety and maintenance
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

An FPV battery is a small, very energetic fuel tank. Treated well, it is safe; damaged, overcharged or overheated, it can burst into a fierce fire with toxic smoke that cannot simply be switched off. Most e-bike battery fires happen during charging, and most LiPo fires could be stopped by someone present at the charger, so charging habits matter most.

What you must walk away knowing:

- **Buy a "smart" balance charger** and charge at **1C** (for a 1,500 mAh pack, 1.5 A), which takes about an hour. A charger's watts only set a ceiling on speed.
- **Always charge with the balance lead connected, on a hard non-flammable surface, in a fire-resistant container, while you are awake and in the room.** Never overnight or when you go out.
- **Store packs half-full (3.80–3.85 V per cell)** in the coolest dry spot at home. Indian summer heat plus a full pack is the worst combination.
- **A swollen, dented or crash-damaged pack is finished**, even if it still flies.
- **If a pack smokes or burns: get everyone out and call 112.** Do not stand there fighting it.
- **Never throw packs in household waste.** Indian law (Battery Waste Management Rules 2022) makes you hand them to a collection, refurbishment or recycling channel.
- **A BIS registration mark on an adapter, power bank or power supply is a useful sign, not a guarantee:** check its R-number in the BIS Care app.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Default LiPo charge rate | 1C (current in A = capacity in Ah) unless the maker states otherwise; if the C rating is unknown, set below 1C | VERIFIED | [S1][S25] | 2026-11 |
| K2 | Charge time at 1C from empty | About 60–70 min; time is at least 60 min ÷ C rate | VERIFIED | [S25][S1] | 2026-11 |
| K3 | Charger power needed for a LiPo | W ≈ charge current (A) × 4.2 V × cell count; e.g., 6S 1,300 mAh at 1C ≈ 33 W | VERIFIED (physics, P = V × I) | [S2] | stable |
| K4 | AC (built-in supply) power is often far below the DC rating | ISDT 608AC: 50 W on AC vs 200 W on DC; ToolkitRC M7AC: 100 W AC vs 300 W DC; SkyRC B6neo: 200 W DC vs 80 W over USB-C PD | VERIFIED | [S25][S26][S27] | 2026-11 |
| K5 | USB Power Delivery power levels | Up to 100 W (20 V, 5 A-rated cable) before PD 3.1; PD 3.1 adds 28/36/48 V for 140/180/240 W | VERIFIED | [S29] | 2026-11 |
| K6 | LiPo storage voltage | 3.80–3.85 V per cell; charger "storage" modes typically target 3.85 V; store if not flying for more than about a week | VERIFIED | [S1][S2][S11] | 2026-11 |
| K7 | Storage loss after one year (Li-cobalt cells) | 25 °C: 96 % (40 % charge) vs 80 % (full); 40 °C: 85 % vs 65 % | PROBABLE (one Tier B publisher, lab estimates) | [S11][S12] | stable |
| K8 | Lithium-ion permitted charging temperature | 0–45 °C (best 10–30 °C); DJI rates the Avata 2 and Neo 2 batteries for charging at 5–40 °C | VERIFIED | [S13][S20][S22] | 2026-11 |
| K9 | DJI long-term storage temperature (Neo 2 manual) | 22–28 °C for storage over 3 months; never outside -10 to 45 °C | VERIFIED | [S23] | 2025-12 |
| K10 | Parallel-charging rules | Same cell count only; voltages within 0.1 V per cell; main plug first, then balance plug; fused board; current = sum of capacities × C | PROBABLE (single Tier B) | [S3] | 2023-04 |
| K11 | Some 1S whoop chargers charge only to 4.35 V (LiHV) | e.g., BetaFPV BT2.0 Charger V2: unsuitable for 4.20 V LiPo packs | PROBABLE | [S8] | 2026-11 |
| K12 | Charging regular lithium-ion to 4.35 V | Roughly halves cycle life; many cells must not exceed 4.20 V for safety | PROBABLE | [S12] | stable |
| K13 | Supervision rule | Charger manuals say never charge unsupervised; London Fire Brigade adds "or while you're asleep" | VERIFIED | [S25][S26][S16] | 2026-11 |
| K14 | LiPo "safe" bags | May slow a fire but do not stop or contain it; a vented metal box is preferred | PROBABLE (single Tier B, consistent across his pages) | [S1][S3] | 2026-11 |
| K15 | CPCB storage guidance for waste and damaged batteries | Tape terminals; metal container with non-conductive lining, not airtight; lithium-ion at about 30 % charge, at or below 35 °C | VERIFIED | [S39] | 2026-07 |
| K16 | If a battery smokes or burns | Get out, raise the alarm, call the emergency number, do not tackle it; India's national emergency number is 112 (Emergency Response Support System) | VERIFIED | [S16][S43] | 2026-11 |
| K17 | Small lithium-ion fires, if tackled at all | Water is appropriate (little lithium metal); sand allows a controlled burn-out; Class D extinguishers are for lithium-metal only | PROBABLE | [S15] | 2022-02 |
| K18 | Toxic gas from burning lithium-ion cells | 20–200 mg hydrogen fluoride per Wh of capacity; higher charge state gives higher peak release | VERIFIED (peer-reviewed) | [S17] | stable |
| K19 | Swollen, leaking, crash-damaged packs | Do not use; swelling cannot be fixed; dispose | VERIFIED | [S24][S4][S1][S16] | 2026-11 |
| K20 | Deep over-discharge | Discard lithium-ion kept below 2.0 V per cell for more than a week | PROBABLE | [S11] | stable |
| K21 | Battery Waste Management Rules 2022: scope | Apply to all batteries regardless of chemistry, size or use; "consumer" means the end user | VERIFIED | [S36][S40] | 2026-11 |
| K22 | Consumer duty under BWMR Rule 5 | Discard waste batteries separately from household waste; hand them to an entity engaged in collection, refurbishment or recycling | VERIFIED | [S36] | 2026-11 |
| K23 | BWMR amendment chain | Principal rules 24 Aug 2022; amended 25 Oct 2023, 14 Mar 2024, 20 Jun 2024, 3 Dec 2024, 24 Feb 2025; the amendment texts opened do not change the consumer duty; MoEFCC still administering them (Aug 2026) | VERIFIED | [S37][S38][S40] | 2026-11 |
| K24 | BIS CRS scope relevant to FPV | Power adaptors (IT and audio/video), household adapters, standalone SMPS with output ≤48 V, power banks, UPS/inverters ≤10 kVA, IS 16046 sealed cells/batteries for portable applications | VERIFIED | [S30] | 2026-10 |
| K25 | What a CRS registration is | Licence by registration on the maker's self-declaration, backed by a third-party lab test of samples; BIS *may* sample from the market; licence granted initially for 1 to 2 years, renewable for 1 to 5 [S31] | VERIFIED | [S31][S32] | 2026-11 |
| K26 | How to check a CRS mark | BIS Care app, "Verify R-Number under CRS"; the mark carries the IS number, the R-number and a bis.gov.in reference | VERIFIED | [S34][S32] | 2026-11 |
| K27 | Indian home wiring rules relevant to chargers | Domestic installations must have an RCD of ≤30 mA; new or renovated sockets must be 3-pin with an earthed third pin | VERIFIED | [S41] | 2026-11 |
| K28 | Indian mains supply | Nominal 230 V AC, 50 Hz | PROBABLE (230 V from one Tier B; 50 Hz Tier A) | [S44][S41] | stable |
| K29 | Single cells can cause serious injuries | US: 195 e-cigarette battery fires/explosions 2009–2016, 133 injuries (38 severe, 29 %); 62 % in a pocket or in use (all figures re-found in the PDF on 2026-11-27) | VERIFIED | [S18] | 2017-07 |
| K30 | Lithium batteries in household waste | Can be crushed in collection and start fires; tape terminals and bag them separately | VERIFIED | [S19][S39] | 2026-03 |

## 3. Detailed findings

### Which charger should a beginner buy, and what does wattage mean for charge time?

**The four kinds of charger a beginner meets**

1. **AC/DC "smart" chargers with a built-in power supply.** You plug them into the wall. Their catch is that the built-in supply is usually much weaker than the charger's headline rating: Oscar Liang says typically one half to one third [S2]; Joshua Bardwell makes the same point [S10]. Manufacturer figures confirm it: the ISDT 608AC gives 50 W on mains but 200 W from a DC source [S25]; the ToolkitRC M7AC gives 100 W on mains and 300 W on DC [S26]. Oscar Liang recommends this type for a first charger for convenience: you just plug it into the wall [S2].
2. **DC-only chargers plus a separate power supply (PSU).** Lighter, cheaper, more powerful, but you must buy a PSU whose wattage exceeds what the charger will draw and whose voltage sits inside the charger's input range; an undersized PSU can overheat [S2].
3. **USB-C Power Delivery (PD) chargers.** Small chargers such as SkyRC's B6neo family accept both a DC (XT60) input and a USB-C PD input. On PD they are limited by the PD source: 80 W for B6neo and B6neo 2, 126 W for the PD 3.1 B6neo+, versus 200–300 W on DC [S27]. USB PD itself tops out at 100 W unless the source, cable and charger all support PD 3.1 (up to 240 W) [S29].
4. **Dedicated 1S (whoop) chargers.** Multi-port USB-powered chargers with BT2.0/A30/PH2.0 sockets. Oscar Liang recommends a dedicated 1S charger for tiny whoops [S1]; some can storage-charge and set each port separately (e.g., Vifly WhoopStor V3, up to 1.3 A per port; GEPRC WooPower) [S8]. **Caution:** some cheap ones charge only to 4.35 V (LiHV); BetaFPV's BT2.0 Charger V2 is "only compatible with LiHV packs" [S8].

The DJI route (path P4) uses DJI's own charging hubs fed by a USB-C PD adapter or a DJI car charger [S20][S22].

**Features worth paying for** (all are standard on current smart chargers [S2]): balance charging; LiPo, LiHV and Li-ion settings; a storage mode; a discharge mode; internal-resistance (IR) readout; an adjustable minimum-input-voltage cut-off for field use [S25]. Avoid "fast charge" modes that ignore cell balance; Oscar Liang notes they are "deemed unsafe" for LiPo and does not recommend them [S2]. The ToolkitRC manual warns that the wrong battery type or wrong cell count can overcharge a pack and become a fire hazard, and that balancing happens only when the balance plug is connected [S26].

**What wattage means**

Power (W) = voltage (V) × current (A). For a LiPo at full charge (4.2 V per cell) the power a charger must supply is current × 4.2 × cells [S2]. The charger delivers whichever limit it hits first, its current limit or its power limit [S2]. Worked examples (arithmetic shown in section 4, Table A):

- One 4S 1,500 mAh pack at 1C: 1.5 A × 16.8 V = 25 W.
- One 6S 1,300 mAh pack at 1C: 1.3 A × 25.2 V ≈ 33 W [S2].
- Six 6S 1,500 mAh packs in parallel at 1C: 9 A × 25.2 V = 227 W; on a 200 W charger you get only 7.9 A, i.e., 0.88C [S3].
- An ISDT 608AC running on its own mains supply (50 W in the manual [S25]; Oscar Liang reports a 55 W auto-limit with the bundled 60 W supply [S7]) can push only about 2 A into a 6S pack (50–55 W ÷ 25.2 V), so one 6S 1,300 mAh pack charges at 1C but two in parallel cannot.

**Why more watts do not mean a much shorter wait.** Lithium cells charge in two stages: constant current until the cell reaches 4.2 V, then a constant-voltage "saturation" stage while the current tapers to a few per cent of capacity. Raising the current shortens the first stage but lengthens the second, so it "does not hasten the full-charge state by much" [S14]. ISDT's manual gives the practical rule: charge time is at least 60 minutes divided by the C rate, about 60–70 minutes at 1C [S25]. Manufacturer claims such as "a 6S 1,300 mAh in about 10 minutes" [S27] mean charging at roughly 6C, six times the 1C default recommended for FPV packs, with more heat and stress [S1][S2].

**What to buy, by starter path** (paths as fixed in the topic map; product names are examples of a type, not endorsements):

- **P1/P2 (whoop first):** a multi-port 1S charger that lets you choose LiPo (4.20 V) or LiHV (4.35 V) and has a storage function [S8]. Later, a 1–6S smart charger and a 1S serial board can also charge and storage-charge whoop packs [S9].
- **P3/P5 (sub-250 g cinematic quad, then a build):** a 1–6S AC/DC smart charger. At 1C, 50 W on mains covers one 6S pack and 100 W covers two or three (Table A). A DC/PD-input charger is a good second charger for the field [S2].
- **P4 (DJI goggle drone):** DJI's hub plus a PD adapter of adequate wattage. For the DJI Neo 2 hub, a charger above 45 W charges three batteries at once, 30–45 W charges two, and below 30 W charges them one by one [S22]. DJI notes that charging takes longer at higher ambient temperatures or with mains-voltage variation [S22].

**Charging whoop, goggle and radio cells**

- **Whoop 1S packs:** most whoop packs sold are LiHV [S8]. Match the charger's end voltage to the pack (4.35 V only for LiHV) [S8][S26]. Serial-charging boards turn up to six 1S packs into one "6S" pack on a normal balance charger, which can then storage-charge them; all packs must be the same type [S9].
- **Goggle batteries:** DJI Goggles 3 use a 3,000 mAh, 2-cell Li-ion pack (21.6 Wh), charged at up to 20 W, at 0–50 °C; Goggles N3 use a 2,450 mAh, 2-cell pack (17.6 Wh), charged at 5 V/3 A, at 5–45 °C [S21]. These are not tiny: each holds about as much energy as a 4S 1,500 mAh flight pack (22 Wh). A goggle pack with a balance lead can be charged on a balance charger like any 2S pack with the right chemistry setting [S26].
- **Radio batteries:** RadioMaster's Pocket takes two 18650 cells (not included) and charges them through USB-C (QC3) [S28]; the Boxer takes a 2S LiPo or two 18650 cells and charges at up to 2.0 A [S28]. Insert cells with correct polarity, never carry loose cells where keys or coins can short them [S18], and treat unknown-brand 18650 cells with suspicion: Battery University calls such cells among the most accident-prone [S15].

### What are the rules for balance, storage and parallel charging?

**Balance charging (always).** Plug in both the main lead and the balance lead so the charger can watch and equalise each cell [S1][S2]; without the balance plug, no balancing happens [S26]. Charge at 1C unless the maker allows more [S1][S25]. Let packs cool after flying before charging [S1][S16]. A pack that gets noticeably warm while charging at 1C has a problem: stop immediately [S4].

**Storage charging.** If you will not fly within about a week, bring LiPo cells to 3.80–3.85 V per cell; it is fine to charge the day before a session, but if plans change, return packs to storage rather than leave them full [S1]. Smart chargers' storage modes target 3.85 V [S2]. Battery University explains why: lithium-ion is ideally stored at about 40 % charge (about 3.82 V per cell) and loses more capacity if stored full [S11]; a cell above 4.10 V is "high voltage" and a cell above 30 °C is at "elevated temperature", and sitting full at high temperature "can be more stressful than cycling" [S12]. DJI's smart batteries do this automatically: a full battery left idle discharges itself, and DJI asks owners to charge it fully at least every three months [S23]. In Indian summer conditions (above 30 °C indoors), the "about a week" allowance should be shortened, since both stress factors apply at once (reasoning from [S12]).

**Parallel charging (advanced; not for your first months).** Oscar Liang does not recommend it to beginners [S1]. If you do it later [S3]:

1. Use a parallel board with fuses.
2. Connect only packs of the **same cell count**; a 6S pushes current into a 4S and overcharges it.
3. Check every pack's voltage first; keep them **within 0.1 V per cell**.
4. Plug the **main lead first**, then the balance lead, because balance wires are not rated for the inrush current.
5. Use packs of similar capacity; set the current to the **sum** of the capacities × C.
6. Never parallel-charge a damaged or puffy pack; never leave it unattended.

A multi-channel charger (several independent outputs) avoids most of these risks [S3].

### Where and how should LiPos be charged and stored in an Indian flat, including in heat and humidity?

**Why charging gets the most attention.** The London Fire Brigade states that most e-bike and e-scooter fires happen while the battery is charging [S16], and Oscar Liang notes that most LiPo fires could have been avoided if someone had been present to stop the charge [S3].

**Charging spot.** Every authoritative source converges on the same picture: a hard, flat, heat-resistant, non-flammable surface [S16][S25]; away from combustible materials and away from escape routes and the main exit [S1][S16]; never on a car seat, carpet or similar [S25]; a smoke alarm in the charging area [S16]; and a person present and awake throughout [S16][S25][S26]. In an Indian flat that typically means a tiled or stone floor or counter in the room you are sitting in, at least an arm's length from curtains, bedding, sofas, paper and cardboard, and well away from the kitchen and LPG cylinder and from the path to the front door (applying [S1][S16]). Unplug the charger when finished [S16][S26].

**Containment.** No container makes charging risk-free [S1].

- **LiPo bags** are cheap and portable but "not effective at stopping or containing fire" [S1]; Oscar Liang adds that "many tests" found them ineffective [S3].
- **Metal ammo-type boxes** are the budget favourite, but remove the rubber lid seal and add small vent holes so pressure cannot build up [S1].
- **Purpose-built enclosures** such as the Bat-Safe add protection [S1].
- **India-specific benchmark:** CPCB's July 2026 guidelines for collection centres specify metal containers with a non-conductive lining for damaged batteries, containers that are **not airtight**, and non-combustible cushioning such as vermiculite [S39]. A steel box or lidded steel bucket with a loose lid and a bed of dry sand follows the same logic.
- **Keep a bucket of dry sand** nearby. Battery University calls sand in a fire-proof bucket "readily-available and effective": a flaming battery can be moved into it and covered for a controlled burn-out [S15].

**Storing through Indian heat.** Heat and full charge are the two conditions that age and stress lithium cells fastest [S12]. Battery University's one-year storage estimates show the scale: at 40 °C a cell kept at 40 % charge retains about 85 % capacity, but one kept full retains about 65 % [S11]. DJI's Neo 2 manual recommends 22–28 °C for storage longer than three months and never outside -10 to 45 °C [S23]; Battery University suggests about 15 °C [S11]; CPCB's waste-battery guideline stores lithium-ion at or below 35 °C [S39]. DJI warns never to leave batteries in a vehicle on hot days [S24]; LFB and Oscar Liang warn against direct sunlight [S16][S1]. Practical translation for an Indian summer: keep packs at storage voltage, in a vented metal box, in the coolest, shaded, dry indoor place you have (an interior cupboard near floor level, away from sun-facing walls, roofs and kitchens). Never use a sunny balcony, a parked car or a hot top-floor loft. Charge in the coolest hours or in an air-conditioned room, because a room above 40 °C is outside DJI's and ISDT's rated charging/working ranges [S20][S22][S25]. How hot Indian rooms actually get is quantified in flying-environment-india.

**Monsoon humidity.** Lithium packs are not waterproof; water can cause short circuits and corrosion; dry a wet battery before charging; a battery that has been submerged "should not be used" [S16]. DJI says to store batteries, chargers and drones in a dry environment, and if a battery contacts liquid, to move it to a dry open area away from flammable materials and contact support [S23][S24]. Chargers too must be kept away from humidity and rain [S25][S26].

**Mains, sockets and plugs in India.** Indian domestic supply is nominally 230 V AC [S44] at a nominal 50 Hz [S41]. Two Indian wiring rules matter: every domestic installation must be protected by an RCD (RCCB) of no more than 30 mA, and in new or renovated installations up to 250 V every plug socket must be 3-pin with an effectively earthed third pin [S41]. So: plug a charger or PSU that has an earth pin into an earthed 3-pin socket on an RCCB-protected circuit, and use an Indian mains lead rather than a travel adapter that drops the earth. Two-pin, double-insulated ("Class II") adapters are designed without an earth and are exempt from the earthing rule [S41]. In 2015 BIS began requiring that BIS-registered chargers and adapters carry pins that fit Indian sockets [S35] (current enforcement not re-verified). The current drawn is small (200 W ÷ 230 V ≈ 0.9 A), so the risk lies in the battery and in poor-quality adapters, not in the socket's rating.

**Counterfeit and unsuitable power supplies.** The open-frame "12 V 30 A" style supplies often used with DC chargers are components meant to be built into equipment: Mean Well, a widely used PSU brand, says its supplies are "intended for professional use only" and warns that counterfeit Mean Well products are on the market [S46]. LFB lists the warning signs of unsafe chargers: unusually low prices, missing or counterfeit safety markings, poor packaging and no clear manufacturer details [S16]. A standalone SMPS with output up to 48 V sold in India falls under BIS's Compulsory Registration Scheme [S30], so a beginner should buy an enclosed, BIS-registered PSU from a reputable seller and verify its R-number (see the BIS section below). Oscar Liang cautions that converting server or computer PSUs needs real skill [S2]. Spotting counterfeits at purchase is covered in india-buying-new-safely.

### Is charging through inverters or UPS units safe, and how do power cuts and voltage swings affect chargers?

**What a power cut does.** A charger that loses power simply stops. That does not harm the pack: Battery University notes that lithium-ion charging "can be intermittent" and needs no full saturation [S14]. Neither the ISDT nor the ToolkitRC manual says what their chargers do when power returns [S25][S26], so do not assume a charge will either stop or resume safely. The safe habit: when the power goes, end the session, disconnect the packs and restart only when you are present (open question 4).

**Charging on an inverter or UPS.** The charger cares about the waveform and the capacity, not about where the electricity comes from.

- **Waveform.** A pure-sine inverter or UPS delivers power "closer to mains supply"; square-wave inverters can make electronics hum, run hot or fail [S44]. A UPS maker describes sine-wave output as the ideal waveform for electronics with active power-factor correction [S45]. If your inverter or UPS is a square-wave type, or you do not know its waveform, do not charge on it.
- **Capacity.** Size the UPS so its *watt* output is 20–30 % above the load [S45]: a 100 W charge draws somewhat more than 100 W at the wall, so allow at least about 130–150 W (arithmetic from [S45]).
- **Certification.** UPS units and inverters up to 10 kVA are themselves in BIS's compulsory registration list [S30].

The simplest rule for a beginner is therefore: **don't start a charge on battery backup**, and if the power fails during a charge, stop.

**Voltage swings and surges.** Modern chargers and adapters use universal-input switch-mode supplies (ToolkitRC M7AC: AC 100–240 V [S26]), so a supply that sags or drifts within that range is handled by design; DJI notes only that charging may slow with mains-voltage variation [S22]. One quirk: the English page of the ISDT 608AC manual lists AC 110–220 V while its Chinese page lists 100–240 V [S25]. Check the rating label on your own power supply for "100–240 V~" before using it on 230 V mains. Over-voltage spikes and lightning are a different matter: a UPS with automatic voltage regulation (AVR) smooths fluctuations without switching to battery [S45], and a good surge-protected strip is cheap insurance. During thunderstorms, unplug the charger (practical recommendation; not sourced to a specific Indian authority).

### When must a pack be retired, and how should a LiPo fire be handled?

**Retire immediately (safety triggers)**, whatever its age:

- **Swelling.** It cannot be fixed; dispose of it [S4]. LFB calls swelling or bulging "a strong sign that it is failing" [S16]; DJI says do not use swollen, leaking or damaged batteries [S24].
- **Physical damage** after a crash: dents, punctures, damaged wires or connectors [S1]. DJI goes further: do not use a battery that has been in a crash or heavy impact [S24].
- **Heat:** unusually hot in normal use, or warm while charging at 1C, which can indicate an internal short [S1][S4].
- **Cell imbalance:** one cell consistently very different from the others [S1][S4].
- **Submersion** in water [S16].
- **Deep over-discharge:** a cell left below about 2 V for more than a week should be discarded, because recharging it can make it unstable [S11]; DJI says to dispose of a battery immediately if it cannot be powered on after over-discharge [S23].
- **Hissing, cracking or chemical smells** [S16].

Oscar Liang's test applies: "If you ever ask yourself this question, the answer is likely no" [S4].

**Retire on performance (not urgent).** IR rising, sag worsening and flight time shrinking with age are covered by batteries-energy-flight-time. For orientation, Oscar Liang replaces packs after 200–300 cycles or 2–3 years, and treats over 20 mΩ on a 1,500 mAh pack as "time to retire" [S4]. DJI rates the Neo 2 battery for 200 cycles [S23].

**When a pack misbehaves during charging (warning stage: hot, swelling, hissing, smell).** If it is safe to do so, switch the charger off at the wall. Disconnecting may not stop a runaway that has already started [S15], so do not handle a hot pack with bare hands. Move it to a non-combustible place or into the sand bucket only if you can do so without risk [S15].

**When it is smoking or on fire.** The default is LFB's: get out immediately, raise the alarm, call the emergency number, and do not tackle it yourself [S16]. In India, call **112**, the national Emergency Response Support System [S43]. Closing the door behind you to slow the smoke is standard fire-escape practice (not from a source opened here). Why flee rather than fight:

- Lithium fires "spread rapidly and produce toxic smoke" [S16].
- Burning lithium-ion cells release 20–200 mg of hydrogen fluoride per Wh of capacity [S17]. A single 4S 1,500 mAh pack (22 Wh) could therefore release roughly 0.4–4.4 g, an extrapolation from cell tests shown in Table E.

**Only for a very small, contained fire with a clear exit behind you:** Battery University says a small lithium-ion fire can be fought like any combustible fire. Water is appropriate (lithium-ion contains little metallic lithium) and also cools neighbouring cells; sand allows a controlled burn-out; Class D extinguishers are for lithium-*metal* batteries only [S15]. Water mist temporarily raised the peak rate of HF release in the Larsson tests without changing the total [S17], one more reason to ventilate and stay out of the smoke. Packs can fail cell by cell over seconds to hours [S15]; by inference, leave the remains outdoors in sand and do not handle them for several hours.

### How can damaged LiPos be disposed of in Indian cities?

**The law.** The Battery Waste Management Rules 2022 (MoEFCC, S.O. 3984(E), 24 Aug 2022) apply to "all types of batteries regardless of chemistry, shape, volume, weight, material composition and use" [S36][S40]. A hobby LiPo is a "portable battery" (sealed, under 5 kg, not industrial, EV or automotive) [S36]. As the consumer (end user), you must discard waste batteries separately from domestic and mixed waste, and give them to an entity engaged in collection, refurbishment or recycling [S36]. Municipal bodies ("Public Waste Management Authorities": panchayats, municipalities, municipal corporations and their agencies) must hand collected waste batteries to producers or registered recyclers [S36]. "Producers" include importers and brand owners, who carry Extended Producer Responsibility and may run deposit-refund, buy-back or take-back schemes [S36][S39][S40].

The rules have been amended five times (Oct 2023, Mar 2024, Jun 2024, Dec 2024, Feb 2025) [S37]; the Feb 2025 amendment, for example, lets producers print a QR or barcode carrying their EPR registration number [S37]. The 2023, March 2024, June 2024 and 2025 texts do not touch the consumer's duty (the Dec 2024 text itself was not opened), and the CPCB portal lists no amendment after 24 Feb 2025 [S37][S40]. In August 2026 MoEFCC was still administering the 2022 rules, extending producers' annual-return deadline to 30 Nov 2026 [S38].

**What the system looks like on the ground (CPCB, July 2026)** [S39]:

- **Producers' take-back.** Producers may collect through dealers, collection centres and drop points, and are told to publish how: website, helpline, drop-point details, and any incentive.
- **Collection centres.** Only producers, recyclers and refurbishers may set them up, and each needs State Pollution Control Board authorisation.
- **Drop points.** Collection centres may place them in RWAs, libraries, community centres, government offices, malls and supermarkets.

So the routes open to an Indian hobbyist are: (1) the seller's or brand's take-back (an importer is a producer); (2) a drop point or collection centre linked to an authorised recycler; (3) your municipality's hazardous-waste or e-waste collection, where one exists (Rule 6 requires municipal bodies to pass collected batteries on to producers or recyclers [S36]). The cities and outlets that accept *damaged* hobby LiPos could not be verified in this session (open question 2). Call ahead and say the pack is swollen.

**Preparing a pack for disposal.**

- **Make it short-proof.** Tape the connectors and loose wires with non-conductive tape and bag each pack separately [S39][S19].
- **Store it safely while it waits.** Use a non-airtight metal container with a non-conductive lining and sand or vermiculite, kept cool and away from heat [S39].
- **Discharge (healthy but retired packs only).** Sources disagree on how far (see section 7). The conservative course: if the pack is not swollen, hot or punctured, run it down with the charger's own discharge or storage function while you watch. DJI says to dispose of batteries only after a complete discharge [S23]; CPCB notes that portable batteries "may not require discharge" at collection centres [S39].
- **Damaged packs.** Do not charge, fly or deliberately short a damaged or swollen pack [S1]. Isolate it and hand it over.
- **Never** put a LiPo in household waste or dry-waste recycling. It can be crushed in transport and start a fire [S19]; BWMR Rule 5 forbids mixing it with domestic waste [S36].

### What do BIS Compulsory Registration Scheme marks guarantee, and what do they not?

**The scheme and its scope (verified 15 Nov 2026).** The Compulsory Registration Scheme (CRS) is BIS's "Scheme II", run under the BIS (Conformity Assessment) Regulations 2018 to protect consumers "from spurious and substandard products" [S33]. Products enter it through MeitY's Electronics and IT Goods (Requirements for Compulsory Registration) Order, now the 2021 Order, amended most recently in 2026 [S30]. BIS's list (updated 26 Oct 2026) includes these FPV-relevant categories [S30]:

- power adaptors for IT equipment, and for audio, video and similar apparatus;
- adapters for household and similar appliances (IS 302 Part 1);
- **standalone switch-mode power supplies with output up to 48 V**;
- **power banks**;
- **UPS units and inverters up to 10 kVA** (IS 16242 Part 1);
- **sealed secondary cells and batteries "for use in portable applications" (IS 16046)**.

Most electronics categories migrated to IS/IEC 62368-1:2023 under S.O. 4997(E) of 4 Nov 2025 [S30]. RC balance chargers do not appear as a category, and whether hobby LiPo packs count as "portable applications" under IS 16046 is unclear (open question 3).

**What the mark does tell you** [S31][S32]:

- The manufacturer applied for that specific brand and model, had samples tested against the Indian Standard by a BIS-recognised third-party laboratory, and signed an undertaking and affidavit of conformity. A foreign maker must nominate an Indian representative.
- BIS reviewed the test results and the maker's capability before granting the licence.
- The mark must show the Standard Mark, the IS number, the registration ("R-") number and a bis.gov.in reference so that consumers can verify it.
- The licence is granted initially for one to two years and can be renewed for one to five years [S31].
- BIS investigates complaints about marked products and "may" draw samples from the market or in transit for testing.

**What it does not guarantee:**

1. **Not that every unit is tested, nor regular factory inspection.** It is "registration based on self-declaration of conformity" built on a sample test; the Scheme II process (selection, determination, review, decision, attestation, surveillance) contains no routine factory inspection step, and market surveillance is discretionary ("may") [S31].
2. **Not that the mark is genuine.** Counterfeit safety markings exist [S16]. Verify the R-number in the BIS Care app ("Verify R-Number under CRS") and check that the brand and model it returns match the item in your hand [S34]; BIS Care also takes complaints about misuse of marks [S34].
3. **Not performance claims.** The standards named (IS/IEC 62368-1, IS 16046) are safety requirements [S30]; they say nothing about whether a power bank's advertised capacity is honest.
4. **Not suitability for your use.** A registered 65 W adapter is safe as a 65 W adapter; it does not make an overloaded charger set-up, a damaged LiPo or a hobby charger safe.
5. **Not coverage of hobby gear.** Many FPV chargers and LiPos are outside the listed categories or of unclear status [S30]. A missing mark on a hobby charger is not proof of danger, and a mark on its PSU is not proof that the whole set-up is safe.

### Field charging: car 12 V and power banks (single owner; the first-scenic-flight-playbook uses this section)

**Options, in order of preference for a beginner:**

1. **Carry enough charged packs** and skip field charging. Oscar Liang notes that 2 hours of 5-minute flights would need about 24 packs, which is why a portable charger is worth having for longer sessions [S2]. Charge them shortly before flying (the day before at most) and keep them out of the car's sun [S1][S24].
2. **A USB-C PD power bank driving a PD-input charger or DJI hub.** The B6neo accepts 12–20 V PD at up to 80 W [S27]; the Neo 2 hub accepts PD at 5–20 V, and a power source above 45 W charges three batteries at once [S22]; whoop chargers such as BetaFPV's HexaCharger run from USB-C [S8]. Power banks sold in India fall under BIS CRS [S30], so verify the R-number. The rules for carrying power banks on flights belong to travel-with-gear-and-batteries.
3. **A large "field battery"** (e.g., a 6S Li-ion or LiPo) feeding a DC charger. ISDT chargers have a minimum-input-voltage cut-off that stops charging before the source pack is over-discharged [S25]; Oscar Liang sets 21.5 V for a 6S source, about 3.6 V per cell [S7]. He prefers this route for field charging [S5].
4. **The car.** Oscar Liang avoids the car battery because over-discharge could leave the car unable to start [S5]. If you use a car socket, use a charger designed for it (DJI lists a 65 W car charger for the Avata 2 [S20]) and stay inside the socket's rating, which the car's owner's manual should state (Indian car models not verified; open question 5).

**Field charging safety, the same as at home:**

- a heat-resistant, non-flammable surface, never a car seat [S25];
- someone attending the charge [S25][S26];
- packs allowed to cool between flying and charging; Oscar Liang rests them at least a few minutes [S5][S1];
- shade, and never a closed car in the sun [S24];
- on dry grass or forest litter, be aware of the extra fire risk (dry-season fire guidance is owned by flight-safety-checklists).

**Energy budgets** (Table F) show what to expect. A typical 20,000 mAh (≈74 Wh) PD power bank recharges about three 4S 1,500 mAh packs, or a few dozen 1S whoop packs. A 6S 10,000 mAh field LiPo recharges about ten 4S 1,500 mAh packs. These are estimates; the assumptions are stated in the table.

### Household safety checklist (printable; teachers should turn this into a one-page card)

**Set up once**

1. Choose one charging spot: a tiled, stone or concrete surface, an arm's length from curtains, bedding, sofa, paper and cardboard; not in the kitchen or near the LPG cylinder; not on the route to the main door [S1][S16].
2. Get a container: a steel box with its seal removed and vent holes, or a steel bucket with a loose lid and dry sand. A LiPo bag is the bare minimum, not a solution [S1][S39].
3. Keep a bucket of dry sand within reach; fit a smoke alarm in the room; know your way out; save **112** [S15][S16][S43].
4. Check your electrics: an earthed 3-pin socket, an RCCB (≤30 mA) on the distribution board, no overloaded multi-plug adapters; adapters, PSUs and power banks BIS-registered with a verified R-number [S41][S30][S34].
5. Learn your charger: chemistry (LiPo 4.20 V, LiHV 4.35 V, Li-ion), cell count, 1C current, storage and discharge modes [S1][S2][S26].

**Every charge**

6. Inspect each pack: no swelling, dents, punctures or damaged leads; cool to the touch [S1][S16].
7. Balance lead always connected; never a "fast charge" or non-balance mode on LiPo [S2][S26].
8. No parallel charging until you are experienced; then only the same cell count, within 0.1 V per cell, on a fused board [S1][S3].
9. Stay awake and in the room; never overnight or while out [S16][S25].
10. Stop at once if a pack warms at 1C, swells, hisses or smells [S4][S16].
11. When done: unplug the charger and disconnect the packs [S16][S26].

**Storage**

12. Storage voltage (3.80–3.85 V per cell) if not flying within about a week; sooner in hot weather [S1][S12].
13. Keep packs in the coolest, shaded, dry indoor spot, ideally below 30 °C and never above 45 °C; never in a car or on a sunny balcony [S23][S24][S12].
14. In the monsoon, keep everything dry; never charge a wet pack; retire packs that have been submerged [S16].

**Power cuts**

15. If the power fails, end the session and disconnect. Don't start charges on inverter or UPS power; if you must, use only pure-sine output sized at least 1.2–1.3 × the load [S44][S45].

**Retire and dispose**

16. Retire swollen, crash-damaged or hot-charging packs; isolate them in the sand container; tape the connectors; take them to a take-back, drop point or collection centre; never put them in household waste [S1][S24][S36][S39].

**Emergency**

17. If a pack smokes: switch off at the wall if safe; get everyone out and call 112 [S16][S43] (closing the door behind you is standard fire-escape practice); don't fight it unless it is tiny and your exit is behind you, and then use water or sand [S15]; stay out of the smoke and ventilate afterwards [S16][S17].

## 4. Data tables

**Table A. Charge power and time at 1C (arithmetic: P = I × V_full × S)**

| Pack(s) | Charge current at 1C | Full-charge voltage | Power needed | Notes |
|---|---|---|---|---|
| 1S 300 mAh LiHV | 0.3 A | 4.35 V | 0.3 × 4.35 ≈ 1.3 W (6 ports ≈ 7.8 W) | Within typical 1S chargers' per-port limits (e.g., up to 1.3 A) [S8] |
| 1S 450 mAh LiHV | 0.45 A | 4.35 V | ≈ 2.0 W | |
| 4S 1,500 mAh LiPo | 1.5 A | 16.8 V | 25.2 W | |
| 6S 1,300 mAh LiPo | 1.3 A | 25.2 V | 32.8 W (≈33 W [S2]) | |
| 4 × 6S 1,300 mAh in parallel | 5.2 A | 25.2 V | 131 W (≈132 W [S2]) | Advanced only |
| 6 × 6S 1,500 mAh in parallel | 9.0 A | 25.2 V | 226.8 W [S3] | On 200 W: 200 ÷ 25.2 = 7.9 A = 0.88C [S3] |
| DJI Avata 2 battery (Li-ion, 31.7 Wh) | n/a | 17 V max | Hub 60 W: 0–100 % ≈ 45 min; direct 30 W: ≈ 88 min | Maker's figures [S20] |
| DJI Neo 2 batteries (11.5 Wh each) | n/a | 8.6 V max | 65 W hub: three batteries ≈ 68 min | >45 W adapter charges three at once [S22] |

Time rule: at 1C a full charge from empty takes about 60–70 min [S25]; extra current shortens it less than you would expect because of the constant-voltage stage [S14].

**Table B. Example charger input limits (manufacturer data; examples of each type, not recommendations)**

| Charger | Mains (AC) input / power | DC input / power | USB-C PD input | Other relevant specs | Source |
|---|---|---|---|---|---|
| ISDT 608AC | AC 110–220 V (English page) or 100–240 V (Chinese page); 50 W | 10–30 V; 200 W | none | 0.1–8 A; balance 1 A; working temperature 0–40 °C; minimum-input-voltage cut-off 10–24 V | [S25] |
| ToolkitRC M7AC | AC 100–240 V; 100 W | 7–28 V; 300 W | n/a in manual | "Never leave charging batteries unattended" | [S26] |
| SkyRC B6neo / B6neo+ / B6neo 2 | none built in | 10–28 V / 5–30 V / 7–28 V; 200 / 240 / 300 W | 80 W (PD 3.0) / 126 W (PD 3.1) / 80 W | Balance current 500 / 600 / 550 mA | [S27] |
| DJI Avata 2 two-way hub | via adapter | 5–20 V, max 3 A | yes | Charges three batteries in sequence | [S20] |
| DJI Neo 2 two-way hub | via adapter | 5–20 V PD profiles | yes | >45 W: 3 at once; 30–45 W: 2; <30 W: one by one | [S22] |

**Table C. Temperature limits that matter in Indian summers**

| Item | Charging | Storage / operation | Source |
|---|---|---|---|
| Lithium-ion (general) | 0–45 °C; best 10–30 °C | Recommended storage about 15 °C | [S13][S11] |
| DJI Avata 2, Neo 2 drone batteries | 5–40 °C | Operate -10–40 °C; Neo 2 manual: store 22–28 °C (>3 months), never outside -10–45 °C | [S20][S22][S23] |
| DJI Goggles 3 / Goggles N3 batteries | 0–50 °C / 5–45 °C | Operate -10–40 °C | [S21] |
| ISDT 608AC charger | Working 0–40 °C | Storage -20–60 °C | [S25] |
| CPCB waste lithium-ion storage | n/a | About 30 % charge, at or below 35 °C | [S39] |
| "Elevated temperature" threshold for lithium-ion ageing | n/a | Above 30 °C | [S12] |

**Table D. Estimated recoverable capacity after one year of storage (Li-cobalt cells) [S11]**

| Storage temperature | At 40 % charge | At 100 % charge |
|---|---|---|
| 0 °C | 98 % | 94 % |
| 25 °C | 96 % | 80 % |
| 40 °C | 85 % | 65 % |
| 60 °C | 75 % | 60 % (after 3 months) |

**Table E. Energy in common packs and potential hydrogen fluoride if burnt (extrapolated from cell tests [S17]; for scale only)**

| Pack | Energy (V_nominal × Ah) | HF at 20–200 mg/Wh |
|---|---|---|
| 1S 450 mAh LiHV (3.85 V nominal [S26]) | 3.85 × 0.45 ≈ 1.7 Wh | ≈ 35–350 mg |
| 4S 1,500 mAh LiPo | 14.8 × 1.5 = 22.2 Wh | ≈ 0.4–4.4 g |
| 6S 1,300 mAh LiPo | 22.2 × 1.3 ≈ 28.9 Wh | ≈ 0.6–5.8 g |
| DJI Goggles 3 pack | 21.6 Wh [S21] | ≈ 0.4–4.3 g |
| DJI Avata 2 battery | 31.7 Wh [S20] | ≈ 0.6–6.3 g |

**Table F. Field energy budgets (estimates; the assumptions are stated, not sourced facts)**

- *Assumptions:* packs are refilled from about 3.7 V per cell rested, which is roughly 30 % charge [S11], so about 70 % of capacity goes back in. The bank delivers about 80 % of its labelled Wh at the output. The charger is about 90 % efficient for multi-cell packs and about 80 % for small 1S chargers.
- **20,000 mAh (≈74 Wh) PD power bank → 4S 1,500 mAh packs:** 74 × 0.8 ≈ 59 Wh available. Each pack needs 0.7 × 22.2 ≈ 15.5 Wh, or 15.5 ÷ 0.9 ≈ 17 Wh from the bank. Result: about **3 packs**.
- **Same bank → 1S 450 mAh whoop packs:** each needs 0.7 × 1.73 ≈ 1.2 Wh, or 1.2 ÷ 0.8 ≈ 1.5 Wh from the bank. Result: about **35–40 packs**.
- **6S 10,000 mAh field LiPo (222 Wh), stopped at 21.5 V (about 3.6 V per cell) [S7]:** assume about 80 % usable, so ≈ 178 Wh; × 0.9 ≈ 160 Wh delivered. Result: about **10 × 4S 1,500 mAh packs**. Large field packs may not be allowed on aircraft; see travel-with-gear-and-batteries.
- **Car socket:** a 100 W charge draws ≈ 100 ÷ 0.9 ≈ 111 W, which is ≈ 9 A at 12.5 V. An hour of that is about 26 % of a nominal 35 Ah × 12 V = 420 Wh car battery (example capacity; read your battery's label), which is why Oscar Liang avoids it [S5].

**₹ prices.** Indian retailer pages (Robu, Quadkart, FPVStore, Zbotic) refused automated access during this session (HTTP 403 bot challenges), so no ₹ price is given here. Dated prices for chargers, PSUs, LiPo bags, steel boxes and smoke alarms should come from the india-prices-taxes-landed-cost basket (open question 1).

## 5. India-specific notes

- **Heat.** Lithium-ion stress starts above 30 °C [S12], and DJI's charging range ends at 40 °C [S20][S22]. Pre-monsoon heat in many regions can push rooms, and especially parked cars and sunny balconies, past those limits, so storage voltage, shaded indoor storage and charging in the cool hours or in an air-conditioned room are essential in summer [S11][S23][S24]. Measured temperatures by region belong to flying-environment-india.
- **Monsoon.** Keep packs and chargers dry; never charge a wet pack; retire submerged packs [S16][S24][S25].
- **Flats.** Small homes put the charging spot close to beds, sofas, kitchens and the only exit. The LFB principle of keeping charging off escape routes [S16] matters even more where windows have grilles and the front door is the only way out. Keep charging away from the kitchen and the LPG cylinder.
- **Wiring.** India's CEA Safety Regulations 2023 require 30 mA RCD protection for domestic installations and earthed 3-pin sockets in new or renovated wiring [S41]. Many older homes may not comply (not quantified), so check your distribution board for an RCCB. The March 2026 amendment to these regulations concerns grid battery-storage installations (above 650 V, from 1 April 2027) and changes nothing for home charging [S42].
- **Power cuts and inverters.** Many Indian homes run on inverter or UPS backup during outages (prevalence not quantified here); Indian inverter makers market sine-wave models for sensitive electronics [S44]. Treat backup power as "not for charging" unless it is pure sine and adequately sized [S44][S45].
- **BIS marks.** Adapters, standalone low-voltage SMPS, power banks, UPS units and inverters, and portable lithium cells and batteries are in CRS scope [S30]. In 2015 BIS began requiring Indian-socket pins on registered chargers and adapters (current enforcement not re-verified) [S35]. Verify R-numbers in the BIS Care app [S34].
- **Disposal.** BWMR 2022 makes separate disposal a legal duty of the end user [S36]. CPCB's July 2026 guidance envisages producer take-back and drop points in RWAs, malls and government offices [S39], but where a hobbyist can actually hand in a damaged LiPo in a given city is not documented (open question 2).
- **Emergency.** 112 is India's national emergency number (Emergency Response Support System) [S43].
- **Prices.** ₹ figures were not verifiable this session (section 4).

## 6. Misconceptions & beginner pitfalls

- **Myth: "Store them full so they're ready to fly."**
  Reality: a full pack ages fastest, and in heat dramatically so. One year at 40 °C leaves about 65 % capacity if stored full versus 85 % at storage charge [S11]; sitting full at high temperature can stress a cell more than cycling it [S12]; leaving packs full too long can make them puff [S1]. DJI's smart batteries discharge themselves when left idle for this reason [S23]. Fires are also more violent at high charge: peak HF release rises with state of charge [S17], and partly charged cells are "less volatile" in shipment [S11].
- **Myth: "A puffed pack is fine if it still flies."**
  Reality: swelling means the cell is failing [S16]; it cannot be repaired and should be disposed of [S4]. DJI forbids using swollen, leaking, damaged or crash-impacted batteries [S24]. Puffy packs have higher internal resistance and heat up more during charging and discharging, and, as Oscar Liang puts it, "Heat is the primary cause of LiPo fires" [S3].
- **Myth: "Tiny 1S packs are harmless."**
  Reality: a single cell can burn or explode. US records show 195 e-cigarette battery fires or explosions (2009–2016) causing 133 injuries, 38 of them severe; 62 % happened in a pocket or in use, including cases where loose cells' terminals touched keys or coins [S18]. A charger full of six whoop packs holds about 10 Wh, half a 4S pack. And a 4.35 V-only whoop charger will overcharge a 4.20 V LiPo [S8][S12].
- **Myth: "A LiPo bag makes charging safe."**
  Reality: it may slow a fire but does not contain it [S1][S3]. A vented metal container on a non-flammable surface, plus your presence, is the safety system [S1][S16].
- **Myth: "Overnight is fine if the charger is smart."**
  Reality: both charger manuals and LFB say never charge unattended, and LFB adds never while asleep [S16][S25][S26].
- **Myth: "More watts means I can charge in ten minutes."**
  Reality: watts are a ceiling. Charge at 1C unless the pack is rated otherwise [S1][S25]; ten-minute marketing figures imply about 6C [S27].
- **Myth: "A BIS mark means it's genuine and safe for my LiPos."**
  Reality: it is a self-declared registration backed by a sample test [S31], marks can be faked [S16], and it says nothing about your battery or hobby charger (section 3).
- **Myth: "A power cut mid-charge ruins the battery."**
  Reality: lithium-ion charging can be intermittent [S14]. The risk is the human one: an unattended session or an unexpected restart.
- **Myth: "My home inverter can run anything."**
  Reality: square-wave inverters can make electronics hum, run hot or fail [S44]; use pure sine, adequately sized [S45], or simply wait for mains.
- **Myth: "Douse it in saltwater, then bin it."**
  Reality: Oscar Liang calls saltwater discharge "slow and ineffective", and connector corrosion can stop it [S6]. Under Indian law the pack must go to a collection channel, not the bin, whatever you do first [S36].
- **Pitfall: a full charge on a hot pack straight after flying.** Let it cool first [S1][S16].
- **Pitfall: the wrong chemistry or cell count set on the charger.** This can overcharge the pack and is a fire hazard [S26].

## 7. Uncertainty, disagreements, fast-changing items

- **Fight or flee.** LFB tells the public not to tackle lithium-battery fires at all [S16]. Battery University describes how small lithium-ion fires can be fought with water, foam, CO2, ABC powder or sand [S15]. This dossier follows LFB as the default and allows Battery University's options only for a tiny, contained fire with a clear exit. Teachers should keep that hierarchy.
- **Discharging before disposal.** DJI: dispose only after a complete discharge [S23]. Oscar Liang (2023): discharge to about 0 V with a halogen bulb or resistor [S6]. Oscar Liang (Nov 2026): do not puncture or deliberately short packs; ask the recycler first about damaged packs [S1]. CPCB: portable batteries "may not require discharge" [S39]. EPA: tape the terminals and bag them [S19]. These are not strictly contradictory, but there is no single authoritative Indian instruction for hobby LiPos. This dossier recommends charger-based discharge only for intact packs, and isolation plus hand-over for damaged ones.
- **Containers.** Oscar Liang's view that LiPo bags fail is based on "many tests" he does not cite [S3]; no independent lab test of hobby LiPo bags was opened this session.
- **CRS scope for hobby gear.** Balance chargers are not a listed category, and whether RC LiPo packs are "portable applications" under IS 16046 is unresolved [S30]. Volatile: the CRS list changed in Nov 2025, Mar 2026 and Sep 2026 [S30].
- **BWMR.** Amended five times between 2023 and 2025 [S37]; the EPR portal listed no later amendment on 15 Nov 2026 [S40], but unlisted changes cannot be ruled out.
- **ISDT 608AC specifications.** The manual's English and Chinese pages give different AC input ranges, and its 50 W AC figure differs from Oscar Liang's 60 W supply with a 55 W auto-limit [S25][S7].
- **Swelling chemistry.** Oscar Liang's retirement page attributes swelling to "excess oxygen" from electrolyte decomposition [S4]. That simplified chemistry was not verified here and should be checked by batteries-energy-flight-time before teachers repeat it.
- **IR retirement thresholds** (over 20 mΩ for 1,500 mAh packs) are one reviewer's rule of thumb on his own charger [S4].
- **Storage-loss table** values are Battery University estimates for Li-cobalt cells, not tests of hobby LiPos [S11].
- **Fast-changing items:** charger models and PD capabilities (e.g., B6neo 2 and the PD 3.1 B6neo+) [S27]; DJI hub behaviour by model [S20][S22]; CRS categories [S30]; BWMR guidance (CPCB July 2026) [S39].

## 8. Teaching hooks

- **Analogies.**
  - A LiPo is "a fuel tank that can catch fire by itself": you would not leave a petrol can on the stove, and you do not leave a charging LiPo alone.
  - Storage voltage is "keeping milk half full in a cool place": warm and full spoils fastest (Table D).
  - Charger watts are "the width of the pipe", not "how hard to push": 1C is the safe flow for most packs.
- **Widget 1: charge-time and wattage calculator.**
  - Inputs: chemistry (LiPo 4.20 / LiHV 4.35 / Li-ion 4.20 V per cell); cells S (1–6); capacity (mAh); number of packs N (parallel); C rate (default 1); charger limits (max A, max W); input source (AC built-in W, DC PSU W, USB PD W).
  - Formulae: I_target = C × (mAh ÷ 1000) × N; P_needed = I_target × V_full × S; P_limit = min(charger W, source W × 0.9); I_actual = min(I_target, I_max, P_limit ÷ (V_full × S)); effective C = I_actual ÷ (mAh × N ÷ 1000); time ≈ 60 min × refill fraction ÷ effective C, plus a 10–15 min constant-voltage tail (label this tail as an approximation; see [S14][S25]).
  - Edge cases: mixed S in parallel (block with an explanation); C above 1 with no maker rating (warn); LiHV setting on a LiPo (warn).
- **Widget 2: storage-loss explorer.** Sliders for temperature (0–60 °C) and state of charge (40 % / 100 %), interpolating Table D, with a marker at "a typical Indian summer room". Teaches heat × full charge.
- **Widget 3: field energy budget.** Inputs: power bank Wh (or mAh × 3.7 V ÷ 1,000), output efficiency (default 0.8), charger efficiency (0.9 multi-cell, 0.8 for 1S), pack S and mAh, landing voltage per cell (default 3.7 V, about 30 % charge). Output: packs per bank (Table F).
- **Decision tree: "Is this pack safe to charge?"** Swollen? Dented or punctured? Crashed hard? Wet or submerged? Hot? Cell imbalance? Any yes leads to retire and isolate.
- **Diagram: an Indian 2BHK floor plan** with green zones (a tiled corner in the room you sit in) and red zones (kitchen and LPG, bed, sofa, curtains, the path to the main door, a sunny balcony, a parked car).
- **Diagram: India's disposal path** (BWMR): you → producer take-back / drop point / collection centre / municipal collection → authorised recycler.
- **Fire-response card:** "Smoke? Switch off if safe → Out → Close door → 112." Printable, in English and Hindi.
- **BIS check walkthrough:** photograph of a Standard Mark (IS number and R-number) → BIS Care app → "Verify R-Number under CRS" → brand and model must match.

## 9. Best existing learning material (curated)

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

## 10. Open questions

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

## 11. Sources

[S1] How to Use LiPo Batteries for FPV Drones: Beginner's Guide and Recommendations — Oscar Liang — https://oscarliang.com/lipo-battery-guide/
     Published/updated: 2026-11-03 · Accessed: 2026-11-15 · Tier: B
     Supports: 1C charging (~1 h); storage at 3.80–3.85 V per cell if unused for more than 1 week; safety rules (never unattended, non-flammable surface, away from escape routes, cool before charging); LiPo bags "not effective at stopping or containing fire"; ammo box with seal removed and vents; retirement signs; disposal (no household trash, protect connectors, don't deliberately short); don't parallel-charge as a beginner; heat warnings.

[S2] Choosing the Best LiPo Battery Charger and Power Supply for FPV Drones — Oscar Liang — https://oscarliang.com/choose-lipo-battery-charger-power-supply/
     Published/updated: 2025-07-03 (modified 2026-10-06) · Accessed: 2026-11-15 · Tier: B
     Supports: Watts = A × 4.2 V × cells (6S 1,300 mAh ≈ 33 W; four packs ≈ 132 W); limit reached first applies; built-in supplies often 1/2–1/3 of rated power; PSU must exceed demand; storage mode targets 3.85 V; fast-charge mode unbalanced and not recommended; ~24 packs for 2 h of 5-min flights.

[S3] Mastering LiPo Parallel Charging: The Safety Guide for FPV Drone Pilots — Oscar Liang — https://oscarliang.com/parallel-charging-multiple-lipo/
     Published/updated: 2023-04-16 (page metadata modified 2026-06-08) · Accessed: 2026-11-15 · Tier: B
     Supports: fused board; same cell count; within 0.1 V per cell; main plug first then balance; similar capacity; current = sum × C; six 6S 1,500 mAh need 226.8 W, 200 W gives 0.88C; LiPo bags found ineffective in "many tests"; puffy packs heat more ("Heat is the primary cause of LiPo fires"); most LiPo fires avoidable if someone is present to stop the charge; multi-channel alternative.

[S4] When to Retire/Dispose LiPo Battery? — Oscar Liang — https://oscarliang.com/when-retire-lipo-battery/
     Published/updated: 2020-02-20 (revised 2023-02; modified 2025-04-24) · Accessed: 2026-11-15 · Tier: B
     Supports: warning signs (swelling, damage, imbalance, heat); swollen packs can't be fixed; warm at 1C means stop immediately; 200–300 cycles or 2–3 years; IR above 20 mΩ for 1,500 mAh = retire; "If you ever ask yourself this question, the answer is likely no."

[S5] Field charging — Oscar Liang — https://oscarliang.com/field-charging/
     Published/updated: 2023-02-15 · Accessed: 2026-11-15 (via WebFetch) · Tier: B
     Supports: does not recommend the car battery "in case you discharge it too much and your car might not start"; prefers a 6S/4S field pack; rest packs between discharging and charging.

[S6] How to Safely Dispose LiPo Batteries — Oscar Liang — https://oscarliang.com/dispose-lipo-battery-safely/
     Published/updated: 2023-02-25 · Accessed: 2026-11-15 (via WebFetch) · Tier: B
     Supports: saltwater discharge "not the most recommended method as it is slow and ineffective", corrosion risk; suggests discharging to about 0 V with a halogen bulb or resistors, then recycling.

[S7] Review: iSDT 608AC LiPo Charger — Great for Beginners? — Oscar Liang — https://oscarliang.com/isdt-608ac-lipo-charger/
     Published/updated: 2020-02-02 (modified 2023-02-15) · Accessed: 2026-11-15 · Tier: B
     Supports: bundled PSU 60 W, 100–240 V, 19 V 3 A; charger 200 W on 10–30 V DC; auto-limit 55 W and 17 V minimum input on the bundled PSU; field 6S 10,000 mAh with minimum input 21.5 V.

[S8] Best Tiny Whoop (chargers section) — Oscar Liang — https://oscarliang.com/best-tiny-whoop/
     Published/updated: 2025-08-01 (modified 2026-11-09) · Accessed: 2026-11-15 · Tier: B
     Supports: most whoop batteries are LiHV; WhoopStor V3 storage and 1.3 A per port; HexaCharger USB-C input; BetaFPV BT2.0 Charger V2 charges to 4.35 V, "only compatible with LiHV packs".

[S9] What is Serial Charging of LiPo Batteries — Oscar Liang — https://oscarliang.com/serial-charging/
     Published/updated: 2023-02-26 · Accessed: 2026-11-15 · Tier: B
     Supports: serial boards join 1S packs into one multi-cell pack; needs a balance charger; enables storage charging; most 1S chargers lack storage.

[S10] FPV Shopping List: Charging — Joshua Bardwell (FPV Know-It-All) — https://www.fpvknowitall.com/fpv-shopping-list-charging/
     Published/updated: 2019-10-28 (modified 2026-11-03) · Accessed: 2026-11-15 · Tier: B
     Supports: built-in PSUs in most chargers are "significantly smaller than the charger's rated capacity" on external power; AC vs DC rationale.

[S11] BU-702: How to Store Batteries — Battery University — https://batteryuniversity.com/article/bu-702-how-to-store-batteries
     Published/updated: 2021-10-27 · Accessed: 2026-11-15 · Tier: B
     Supports: recommended storage 15 °C; Li-ion stored "ideally at 40 percent", ~3.82 V ≈ 40 % charge; higher losses if stored full; one-year recoverable-capacity table (Table D); discard Li-ion below 2.0 V per cell for over a week; partly charged cells "less volatile" in shipment; 3.70 V ≈ 30 %.

[S12] BU-808: How to Prolong Lithium-based Batteries — Battery University — https://batteryuniversity.com/article/bu-808-how-to-prolong-lithium-based-batteries
     Published/updated: 2023-10-11 · Accessed: 2026-11-15 · Tier: B
     Supports: above 30 °C is elevated temperature, above 4.10 V per cell is high voltage; full charge at heat "can be more stressful than cycling"; at 4.35 V cycle count is cut in half; many cells cannot exceed 4.20 V for safety.

[S13] BU-410: Charging at High and Low Temperatures — Battery University — https://batteryuniversity.com/article/bu-410-charging-at-high-and-low-temperatures
     Published/updated: 2022-03-01 · Accessed: 2026-11-15 · Tier: B
     Supports: Li-ion charge 0–45 °C; fast charge 5–45 °C; best 10–30 °C; no charging below freezing.

[S14] BU-409: Charging Lithium-ion — Battery University — https://batteryuniversity.com/article/bu-409-charging-lithium-ion
     Published/updated: 2021-10-25 · Accessed: 2026-11-15 · Tier: B
     Supports: constant-current then saturation stages; higher current "does not hasten the full-charge state by much"; Li-ion cannot absorb overcharge; charging "can be intermittent".

[S15] BU-304a: Safety Concerns with Li-ion — Battery University — https://batteryuniversity.com/article/bu-304a-safety-concerns-with-li-ion
     Published/updated: 2022-02-22 · Accessed: 2026-11-15 · Tier: B
     Supports: overheating, hissing or bulging pack: move to a non-combustible surface; disconnecting may not stop runaway; small fires: water, foam, CO2, ABC, sand bucket; Class D for lithium-metal only; propagation over seconds to hours; unknown-brand 18650 cells among the most accident-prone.

[S16] E-bikes and e-scooters: lithium-ion battery fire-safety pages — London Fire Brigade — https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/how-to-charge-e-bikes-and-e-scooters-safely/ ; https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/what-to-do-if-there-s-a-fire-caused-by-an-e-bike-or-e-scooter/ ; https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/spot-the-warning-signs-could-your-e-bike-or-e-scooter-start-a-fire/ ; https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/heat-cold-and-rain-how-weather-conditions-affect-e-bikes-and-e-scooters/ ; https://www.london-fire.gov.uk/safety/e-bikes-and-e-scooters/buying-safe-e-bikes-batteries-and-chargers/
     Published/updated: undated (live pages) · Accessed: 2026-11-15 · Tier: A (public fire authority)
     Supports: most fires happen while charging; hard flat surface; away from exits; smoke alarm where you charge; cool before charging; "Never leave a battery charging unattended or while you're asleep"; fire: get out, raise alarm, call 999, don't tackle; swelling = failing; submerged = don't use; counterfeit markings exist.

[S17] Toxic fluoride gas emissions from lithium-ion battery fires — Larsson, Andersson, Blomqvist, Mellander; Scientific Reports 7:10018 — https://pmc.ncbi.nlm.nih.gov/articles/PMC5577247/
     Published/updated: 2017-08-30 (correction 2018) · Accessed: 2026-11-15 · Tier: A (peer-reviewed)
     Supports: HF "ranging between 20 and 200 mg/Wh"; seven commercial cell types; higher state of charge, higher peak HF release; water mist raised the peak rate 35 % with similar total.

[S18] Electronic Cigarette Fires and Explosions in the United States 2009–2016 — U.S. Fire Administration (FEMA) — https://www.usfa.fema.gov/downloads/pdf/publications/electronic_cigarettes.pdf
     Published/updated: 2017-07 · Accessed: 2026-11-15 · Tier: A
     Supports: 195 incidents, 133 injuries, 38 severe; 62 % in a pocket or in use; spare-battery terminals shorted by keys or coins.

[S19] Used Lithium-Ion Batteries — U.S. Environmental Protection Agency — https://www.epa.gov/recycle/used-lithium-ion-batteries
     Published/updated: 2026-03-20 · Accessed: 2026-11-15 · Tier: A
     Supports: take to separate recycling or hazardous-waste points; tape terminals and/or bag separately; crushed batteries in trash or recycling create a fire hazard.

[S20] DJI Avata 2 — Specs — DJI — https://www.dji.com/avata-2/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: battery 2,150 mAh Li-ion, 31.7 Wh, max 17 V; charging temperature 5–40 °C; hub 60 W ≈ 45 min, direct 30 W ≈ 88 min; recommended DJI 65 W portable and car chargers, USB PD; hub input 5–20 V max 3 A; operating -10–40 °C.

[S21] DJI Goggles 3 — Specs; DJI Goggles N3 — Specs — DJI — https://www.dji.com/goggles-3/specs ; https://www.dji.com/goggles-n3/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Goggles 3 battery 3,000 mAh, 5.6–8.4 V, Li-ion, 21.6 Wh, charge 0–50 °C, max 20 W; N3 battery 2,450 mAh, 6.33–8.4 V, 17.64 Wh, charge 5–45 °C, 5 V/3 A; operating -10–40 °C.

[S22] DJI Neo 2 — Specs — DJI — https://www.dji.com/neo-2/specs
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: battery 1,606 mAh, 11.5 Wh, charge 5–40 °C; 65 W hub: three batteries ≈ 68 min; over 45 W three at once, 30–45 W two, under 30 W sequential; charging may take longer with higher ambient temperature or mains-voltage variation.

[S23] DJI Neo 2 User Manual v1.2 (English) — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: 2025-12 (v1.2) · Accessed: 2026-11-15 · Tier: A
     Supports: storage 22–28 °C for over 3 months, never outside -10 to 45 °C; idle full battery self-discharges; charge fully every 3 months; rated 200 cycles; dispose after a complete discharge; dispose immediately if it won't power on after over-discharge; store in a dry environment.

[S24] DJI Neo 2 Safety Guidelines v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/SG/20260112/DJI_Neo_2_Safety_Guidelines_v1.2.pdf
     Published/updated: 2026-01 · Accessed: 2026-11-15 · Tier: A
     Supports: do not use swollen, leaking or damaged batteries; do not use after a crash or heavy impact; not near heat sources "such as inside a vehicle on hot days"; liquid contact: move to a dry open area away from flammables.

[S25] ISDT 608AC Smart Charger user manual — ISDT — https://www.isdt.co/down/pdf/608AC.pdf
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "Never use the charger without supervision"; heat-resisting non-flammable surface, not car seats or carpet; away from humidity, rain, sun; AC 110–220 V (English) / 100–240 V (Chinese); AC 50 W / DC 200 W; working 0–40 °C; below 1C if rating unknown; charge time ≥60 min ÷ C; input-voltage cut-off protects a source battery.

[S26] ToolkitRC M7AC Manual V1.0 — ToolkitRC — https://download.toolkitrc.com/wp-content/uploads/2024/09/M7AC-Manual-V1.0.pdf
     Published/updated: ©2022 (uploaded 2024-09) · Accessed: 2026-11-15 · Tier: A
     Supports: input DC 7–28 V or AC 100–240 V; AC 100 W / DC 300 W; "Never leave charging batteries unattended"; unplug input power when not in use; avoid hot or humid environments; wrong type or cell count = fire risk; balancing only with balance plug; LiHV 3.85 V nominal, 4.35 V full.

[S27] B6neo Series — SkyRC — https://www.skyrc.com/b6neo
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: B6neo DC 10–28 V, 200 W, PD 80 W; B6neo+ PD 3.1, 126 W; B6neo 2 DC 300 W, PD 80 W; balance currents; maker's charge-time claims for 6S 1,300 mAh (about 6.5–20 min).

[S28] RadioMaster Pocket (M2), Boxer (M2) and 18650 cell product pages — RadioMaster — https://radiomasterrc.com/products/pocket-radio-controller-m2 ; https://radiomasterrc.com/products/boxer-radio-controller-m2 ; https://radiomasterrc.com/products/18650-3200mah-3-7v-battery-2pcs-for-tx16s-boxer-tx12-mt12-radios
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: Pocket: two 18650 cells, built-in USB-C QC3 charging; Boxer: 2S LiPo or two 18650 cells, QC3.0 charging 2.0 A max; 18650 3,200 mAh 3.7 V cells.

[S29] USB Charger (USB Power Delivery) — USB Implementers Forum — https://www.usb.org/usb-charger-pd
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: PD previously limited to 100 W at 20 V with 5 A cables; PD 3.1 adds 28, 36, 48 V for 140, 180, 240 W.

[S30] Scheme – II (Registration Scheme): list of Electronics and IT Goods under CRS — Bureau of Indian Standards — https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-ii-registration-scheme/?lang=en
     Published/updated: 2026-10-26 · Accessed: 2026-11-15 · Tier: A
     Supports: CRS "for Self Declaration of conformity"; categories incl. power adaptors, household adapters (IS 302-1), standalone SMPS ≤48 V output, power banks, UPS/inverters ≤5/≤10 kVA (IS 16242-1), IS 16046 sealed cells/batteries for portable applications; migration to IS/IEC 62368-1:2023 (S.O. 4997(E), 4 Nov 2025); amendments 2026.

[S31] BIS (Conformity Assessment) Regulations, 2018 — Scheme II (Gazette of India) — Bureau of Indian Standards — https://www.crsbis.in/BIS/app_srv/tdc/gl/docs/BIS_Conformity_Assessment_Regulation_2018_Gazette_Notification.pdf
     Published/updated: 2018 · Accessed: 2026-11-15 · Tier: A
     Supports: licence "through registration based on self-declaration of conformity"; third-party lab test report; undertaking and affidavit; Indian representative; Bureau "may draw samples from market or in-transit"; complaints within 90 days.

[S32] Marking requirement as per self-declaration of conformity (circular 06.09.2019, with Scheme II para 6–9 and e-labelling guideline) — BIS Registration Department — https://www.crsbis.in/BIS/app_srv/tdc/BISDesign/docs/StandardMarkGuidelines.pdf
     Published/updated: 2019-09-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Standard Mark with licence (R-) number and IS reference; bis.gov.in reference so consumers can verify; licence granted initially for not less than one and up to two years, renewable for one to five years (corrected 2026-11-15 against the Gazette text).

[S33] About CRS; Registration — BIS CRS portal — https://www.crsbis.in/BIS/about-crs.do ; https://www.crsbis.in/BIS/registration-page.do
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: CRS under Scheme II of the 2018 Regulations to protect consumers "from spurious and substandard products"; steps: test at a BIS-recognised lab, apply within 90 days.

[S34] BIS Care App — Bureau of Indian Standards — https://www.bis.gov.in/bis-apps/?lang=en
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: "Check the authenticity of electronic products with R-Number by using 'Verify R-Number under CRS'"; complaints about misuse of marks.

[S35] Department of Electronics and IT upset with BIS's abrupt enforcing of technical standards — Economic Times (PTI) — https://economictimes.indiatimes.com/industry/cons-products/electronics/department-of-electronics-and-it-upset-with-biss-abrupt-enforcing-of-technical-standards/articleshow/47003345.cms
     Published/updated: 2015-04-21 · Accessed: 2026-11-15 · Tier: B
     Supports: BIS norm that pins on devices like mobile chargers "should be as per Indian sockets", enforced from 13 Aug 2015.

[S36] Battery Waste Management Rules, 2022 (S.O. 3984(E), 24 Aug 2022) — MoEFCC, hosted by CPCB — https://eprbattery.cpcb.gov.in/upload/adminDoc/Battery-WasteManagementRules-2022.pdf
     Published/updated: 2022-08-24 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 2 (all batteries regardless of chemistry, size, use); definitions (consumer = end user; portable battery; producer incl. importer; PWMAs); Rule 4 (EPR; deposit-refund or buy-back); Rule 5 (consumer duties); Rule 6 (PWMAs hand over to producers or recyclers).

[S37] Battery Waste Management Amendment Rules, 2025 (S.O. 958(E), 24 Feb 2025) — MoEFCC, Gazette of India — https://egazette.gov.in/writeReadData/2025/261281.pdf
     Published/updated: 2025-02-24 · Accessed: 2026-11-15 · Tier: A
     Supports: QR or barcode carrying the EPR registration number; lists prior amendments (25 Oct 2023, 14 Mar 2024, 20 Jun 2024, 3 Dec 2024).

[S38] Office Memorandum: extension of timeline for annual returns till 30 Nov 2026 under BWMR 2022 — MoEFCC (HSM Division) — https://eprbattery.cpcb.gov.in/upload/adminDoc/BATTERY%20WASTE-08272026172005.pdf
     Published/updated: 2026-08-27 · Accessed: 2026-11-15 · Tier: A
     Supports: MoEFCC administering BWMR 2022 in Aug 2026; producers' FY 2025-26 returns extended to 30 Nov 2026.

[S39] Guidelines for Collection, Handling, Storage, and Transportation of Waste Batteries — Central Pollution Control Board — https://eprbattery.cpcb.gov.in/upload/adminDoc/Guidelines%20for%20Collectio,%20Handling,%20Storage%20and%20Transportation%20of%20Waste%20Batteries.pdf
     Published/updated: 2026-07 · Accessed: 2026-11-15 · Tier: A
     Supports: producer take-back via dealers, collection centres, drop points (RWAs, malls, government offices), publicised; collection centres only by producers, recyclers, refurbishers with SPCB authorisation; tape terminals; metal containers with non-conductive lining for damaged batteries; not airtight; vermiculite; Li-ion ~30 % at ≤35 °C; portable batteries "may not require discharge".

[S40] EPR Portal for Battery Waste Management (rules list) and FAQs (General) — CPCB — https://eprbattery.cpcb.gov.in/ ; https://eprbattery.cpcb.gov.in/upload/adminDoc/Frequently%20Asked%20Questions%20(General).pdf
     Published/updated: live portal; FAQ undated · Accessed: 2026-11-15 · Tier: A
     Supports: latest rules listed are 24 Feb 2025; all types of batteries covered; importers are producers and must register.

[S41] Central Electricity Authority (Measures relating to Safety and Electric Supply) Regulations, 2023 — CEA — https://cea.nic.in/api/regulation-report/download/en/fe2884dd-924d-4874-be69-79a4c8518af3
     Published/updated: 2023-06-08 · Accessed: 2026-11-15 · Tier: A
     Supports: Reg. 44 domestic RCD "not exceeding 30 milliampere"; Reg. 43 new or renovated installations ≤250 V: "all plug sockets shall be of the three pin type", third pin earthed; nominal frequency 50 Hz (EV-charging provisions).

[S42] CEA (Measures relating to Safety and Electric Supply) Amendment Regulations, 2026 — CEA — https://cea.nic.in/api/regulation-report/download/en/b5807b16-6c30-4b06-ad3b-f5066c1a4e7a
     Published/updated: 2026-03-27 (in force 2027-04-01) · Accessed: 2026-11-15 · Tier: A
     Supports: adds battery-energy-storage-system chapter for installations above 650 V; no change to domestic RCD or socket rules.

[S43] Disaster Management Division (initiatives list: "Dial 112' Emergency Response Support System (ERSS)") — Ministry of Home Affairs — https://www.mha.gov.in/en/divisionofmha/disaster-management-division
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A
     Supports: 112 is the national Emergency Response Support System number.

[S44] Difference Between Sine Wave and Square Wave Inverters; Pure Sine Wave Inverter: Benefits, Uses, Working — Luminous Power Technologies — https://www.luminousindia.com/blogs/difference-between-sine-wave-and-square-wave-inverters ; https://www.luminousindia.com/blogs/pure-sine-wave-inverter-benefits-uses-working
     Published/updated: 2026-09-02 · Accessed: 2026-11-15 · Tier: B (manufacturer's general guidance)
     Supports: pure sine "closer to mains supply", suited to sensitive electronics; square wave can harm microprocessor electronics, hum, add heat; home inverters turn 12/24 V DC into "230V AC power for your home".

[S45] CyberPower PFC Sinewave UPS; UPS buying guide — CyberPower — https://www.cyberpowersystems.com/promotions/pfc-sinewave-ups/ ; https://www.cyberpower.com/global/en/knowledge/buying-guide/ups
     Published/updated: 2016 (modified 2026-05-05); guide undated · Accessed: 2026-11-15 · Tier: B (manufacturer's general guidance)
     Supports: sine-wave output ideal for active-PFC electronics; UPS output watts "20–30% higher" than connected load; AVR regulates fluctuations without battery.

[S46] Product S/N Check; Product Liability Disclaimer — MEAN WELL — https://www.meanwell.com/serviceSN.aspx ; https://www.meanwell.com/serviceDisclaimer.aspx
     Published/updated: undated (live) · Accessed: 2026-11-15 · Tier: A (for its own products)
     Supports: "there are some counterfeit products of MEAN WELL" on the market; buy from authorised distributors; power supplies "intended for professional use only".

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| v1 | v1 critical-claims check (2026-11-15) | Confirmed against sources: BWMR 2022 Rule 2 scope and Rule 5 consumer duty (S36); no BWMR amendment after 24 Feb 2025 found by search; CEA 2023 regulations: RCD of 30 mA or less for domestic installations (reg 44) and 3-pin earthed sockets in new or renovated installations (S41); LFB unattended/asleep and most fires while charging (S16); CPCB July 2026 storage guidance: about 30 %, at or below 35 C, lined metal containers, not airtight, vermiculite, portable batteries may not require discharge (S39); BIS CRS list includes IS 16046 (S30; other categories not re-read); 112 ERSS (S43); USB PD 100 W/240 W (S29); DJI Avata 2 charging 5-40 C, Neo 2 storage 22-28 C (S20, S23); HF 20-200 mg/Wh (S17); US e-cigarette 195 incidents, 62 % (S18); Class D for lithium-metal only (S15). Changed: K25 and matching text and S31 note: licence validity is one to two years initially (not exactly two), renewable one to five years. UNCERTAIN: K29 injury counts (133 / 38 severe). Not re-checked in this fast pass: K4, K7, K10, K12, K14, K20, K26. | Medium | 1 claim corrected, 1 marked UNCERTAIN |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K29: 195 e-cigarette incidents, 133 injuries, 38 severe, 62 % in pocket or in use | corrected (UNCERTAIN removed) | All figures found in the PDF (38 severe = 29 %); K29 now VERIFIED | [S18] |
| K23/BWMR: no amendment after 24 Feb 2025; MoEFCC still administering | confirmed | Search found no 2026 BWMR amendment (only a June 2026 Ecomark draft, a different rule). Still cannot rule out unlisted changes | [S37][S40] |
| K24/K15: BIS CRS list includes IS 16046 cells, power banks (IS/IEC 62368-1:2023); list updated 26 Oct 2026 | confirmed | None | [S30] |
| DJI Neo 2: battery 11.5 Wh; charging 5-40 C; 65 W hub ~68 min for three; >45 W charges three at once, 30-45 W two, <30 W one by one | confirmed | None | [S22] |
| DJI Neo 2 storage 22-28 C over 3 months, never outside -10 to 45 C; charge fully every 3 months | confirmed | None | [S23] |
| DJI Avata 2: 31.7 Wh, charging 5-40 C, 60 W hub 0-100 % ~45 min, 30 W direct ~88 min | confirmed | None | [S20] |
| DJI Goggles 3: 3,000 mAh, 21.6 Wh, charging 0-50 C, 20 W | confirmed | None | [S21] |
| SkyRC B6neo series: up to 300 W DC, 80 W PD (B6neo/B6neo 2), 126 W PD 3.1 | confirmed | SkyRC page now lists 126 W for the series as a whole; check the exact model before quoting | [S27] |
| Neo 2 sold in India (availability, Nov 2026) | uncertain | Dossier quotes no price. Search found only third-party Indian listings (about 24,000 for the drone alone, late 2025), no official DJI India release; do not quote prices | WebSearch (retail listings) |
| K27: CEA 2023 RCD 30 mA, 3-pin earthed sockets | uncertain | Not re-found this pass (PDF text did not match the search); v1 check (15 Nov) stands. Tell learners to ask an electrician | [S41] |
| K18: HF 20-200 mg/Wh | uncertain | Not re-found by text search this pass; v1 check stands | [S17] |
| K16: 112 is India's emergency number | not re-checked | v1 check stands | [S43] |
| K4: ISDT 608AC 50 W AC / 200 W DC; K7, K10, K12, K14, K20, K26 | uncertain | Not re-checked (fetch budget used); unchanged | [S25] |
