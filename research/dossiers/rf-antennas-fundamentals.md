# Radio intuition for pilots: line of sight, frequency, power, polarisation and interference

- **Topic ID:** rf-antennas-fundamentals
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** low

## 1. Beginner summary

Your quad talks to you over radio, and radio behaves like light that you cannot see. Video at 5.8 GHz travels in a nearly straight line and is stopped or smeared by anything solid: a ridge, a tree line, a building, even your own body between the antenna and the quad. Control links on lower frequencies (868/915 MHz, 2.4 GHz) bend and leak around obstacles a bit better, so they usually outlast the video. [S5][S17]

Signal strength is counted in decibels (dB). Every 3 dB doubles or halves the power, and every 6 dB doubles or halves the free-space range. So doubling transmitter power buys only about 1.41 times the range, and quadrupling it buys 2 times. [S1] Antennas, placement and a clear path are worth far more than extra watts. [S3][S17]

The most important idea for scenic flying: a link does not fade gently behind an obstacle. Receivers decode perfectly until the signal falls just below a threshold, and then they fail fast. [S16] A ridge edge can add roughly 6 dB at the instant it touches your line of sight and 15-25 dB a few metres deeper in its shadow (our calculation from the standard knife-edge model, section 4). That is why the margin you keep must be a margin against terrain, not against distance.

Match antenna polarisation (RHCP with RHCP, LHCP with LHCP), keep antenna tips and carbon fibre out of the signal path, check connectors and coax after every crash, and test range in steps on the ground and in the air before trusting a link. [S3][S7][S6]

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | dBm converts to mW by dBm = 10·log10(mW) | 1 mW = 0 dBm; 25 mW = 14.0 dBm; 100 mW = 20 dBm; 200 mW = 23.0 dBm; 1 W = 30 dBm | VERIFIED | [S1][S13] | 2026-11 |
| K2 | +3 dB doubles power, +10 dB is ten times the power | Applies to dB of any power ratio | VERIFIED | [S13][S1] | 2026-11 |
| K3 | Free-space range changes by 2x for every 6 dB of link budget | Range ratio = 10^(ΔdB/20); 3 dB = 1.41x; 6 dB = 2x; 10 dB = 3.16x; 20 dB = 10x | VERIFIED | [S1][S12] | 2026-11 |
| K4 | Doubling transmitter power gives about 1.41x the free-space range, not 2x | 200 mW to 400 mW = +3 dB = +41% (S1 states "+50%" in one sentence and "1.4 times" in another; arithmetic gives 41%) | VERIFIED (arithmetic); S1 internally inconsistent | [S1][S12] | 2026-11 |
| K5 | Free-space path loss formula | FSPL (dB) = 32.44 + 20·log10(f in MHz) + 20·log10(d in km); doubling distance or frequency adds 6 dB | VERIFIED | [S1][S12] | 2026-11 |
| K6 | 5.8 GHz loses 7.7 dB more than 2.4 GHz and 16.5 dB more than 868 MHz over the same free-space distance | 20·log10(5800/2400) = 7.7 dB; 20·log10(5800/868) = 16.5 dB (6.7x range difference on paper) | VERIFIED (arithmetic from K5) | [S12] | 2026-11 |
| K7 | Lower frequency means better range and better obstacle penetration | Oscar Liang: 5.8 GHz "poor" penetration, flying mostly restricted to line of sight | VERIFIED (qualitative) | [S5][S1] | 2026-11 |
| K8 | First Fresnel zone radius at the midpoint of a link | r1 = 17.3·sqrt(d_km / (4·f_GHz)) metres; keep at least 60% of r1 clear | VERIFIED | [S9][S10][S11] | 2026-11 |
| K9 | Obstacle just touching the line of sight costs about 6 dB; 60% clearance costs about 0 dB | Deeper into the shadow, loss rises steadily (knife-edge model) | VERIFIED (6 dB, 0 dB); one lecture says "half the signal" at grazing | [S9][S11] | 2026-11 |
| K10 | Linear-to-circular polarisation mismatch costs about 3 dB | Half the power; independent of rotation | VERIFIED | [S4][S7][S8] | 2026-11 |
| K11 | RHCP-to-LHCP mismatch costs about 20 dB in practice | Theory says total loss; real antennas leak (axial ratio never perfect); two sources use "20 dB" as a practical value | PROBABLE | [S1][S7][S8] | 2026-11 |
| K12 | Two linear antennas rotated 90 degrees: about 20 dB loss | Oscar Liang: up to 20.7 dB at 90 degrees for linear; 0.33 dB for circular | PROBABLE | [S4][S1][S8] | 2026-11 |
| K13 | A reflection flips circular polarisation (RHCP to LHCP) | A same-hand circular antenna largely rejects the reflected (multipath) wave | VERIFIED | [S7] | 2026-11 |
| K14 | Dipole antennas radiate weakest along their tips | Doughnut pattern; typical omni FPV antennas have 0-3 dBi gain; patch antennas about 5-9 dBi | VERIFIED | [S2][S3][S9] | 2026-11 |
| K15 | Antenna gain does not create power; it reshapes the pattern | +3 dBi gain doubles power in the main direction and narrows the beam | VERIFIED | [S2] | 2026-11 |
| K16 | A human body in the path adds roughly 10-20 dB at 2.4 GHz | 10 dB (concrete building measurement), 10-20 dB (simulation near the body), 9-18 dB (scooter rider) | PROBABLE (several papers; not FPV-specific) | [S14][S15] | 2026-11 |
| K17 | ELRS receivers fail abruptly at their sensitivity limit | "Could happen extremely fast" as RSSI reaches the limit; LQ is the percentage of packets arriving | VERIFIED | [S16] | 2026-11 |
| K18 | ELRS limits: 500 Hz 2.4 GHz is -105 dBm; 250 Hz is -108 dBm; 25 Hz 915 MHz is -123 dBm; alarm 5-10 dB above the limit | Cross-reference only; thresholds belong to the radio-control dossier | VERIFIED | [S16] | 2026-11 |
| K19 | Carbon fibre blocks, attenuates and can detune antennas | Keep the active element in free air, away from carbon, battery, ESC, big metal | VERIFIED | [S3] | 2026-11 |
| K20 | SMA is the sturdy connector; U.FL is fragile | SMA about 500+ mating cycles; U.FL about 30+; MMCX 100+ (figures quoted from Wikipedia by Oscar Liang) | PROBABLE | [S6] | 2026-11 |
| K21 | SMA and RP-SMA look alike but do not mate | RP-SMA reverses the gender of the interface; no signal-quality difference | VERIFIED | [S6] | 2026-11 |
| K22 | Digital video systems degrade differently from analog | HDZero: blocky artifacts; DJI/others: reports of freeze then drop; evidence is mostly vendor and anecdotal | UNCERTAIN | [S18] | 2026-11 |
| K23 | Obstructed flying tests penetration, not range | A failsafe behind a building at 200 m is not a 200 m range result | COMMUNITY | [S19][S17] | 2026-05 |

## 3. Detailed findings

### 3.1 Decibels: the only arithmetic you need

A decibel is a ratio on a logarithmic scale. dBm means "decibels compared with 1 milliwatt", so 0 dBm = 1 mW, 10 dBm = 10 mW and 20 dBm = 100 mW; the conversion is dBm = 10·log10(mW) [S1][S13]. Because logarithms turn multiplication into addition, a whole radio link becomes a sum: transmitter power in dBm, plus antenna gains in dBi, minus losses in dB, equals received power in dBm [S1].

Rules of thumb worth memorising [S13][S1]:

- **+3 dB = double the power; -3 dB = half.**
- **+10 dB = ten times the power; -10 dB = one tenth.**
- **+6 dB = four times the power = double the range** in free space.
- Typical numbers: 25 mW is 14 dBm, 100 mW is 20 dBm, 200 mW is 23 dBm, 1 W is 30 dBm.

Signal strengths at a receiver are tiny, so they are negative dBm: -90 dBm is one billionth of a milliwatt (0.000000001 mW) [S1]. A more negative number is a weaker signal, but a more negative receiver sensitivity is better.

dBi measures antenna gain compared with an imaginary antenna that radiates equally in all directions; dBd compares with a dipole, and 0 dBd is about 2.2 dBi [S13]. Always check which one a spec sheet uses.

### 3.2 Why doubling power gives only about 1.41x the range

In open air the power spreading out from a transmitter falls with the square of distance (the surface of a growing sphere). In decibels that is the free-space path loss formula: FSPL = 32.44 + 20·log10(f in MHz) + 20·log10(d in km) [S1][S12]. The "20" in front of the logarithm means that doubling the distance adds about 6 dB of loss, and doubling the frequency also adds about 6 dB [S12].

So if you add 3 dB (double the power) the extra loss you can afford corresponds to a distance ratio of 10^(3/20) = 1.41. You need +6 dB (four times the power) to double the range [S1]. Oscar Liang's own worked example makes the point: a 25 mW (14 dBm) VTX with 2 dBi antennas at both ends and a -90 dBm receiver, with a 10 dB margin, reaches about 0.32 km at 5.8 GHz; adding 6 dB (a 100 mW VTX or a roughly 8 dBi patch antenna) doubles that to about 0.64 km [S1]. We re-checked the arithmetic: 14 + 2 + 2 + 90 = 108 dB; minus the 10 dB margin = 98 dB; distance = 10^((98 - 32.44 - 75.27) / 20) = 0.327 km. That agrees.

Oscar Liang's text says that going from 200 mW to 400 mW raises the range "by 50%", and a few lines later "3 dB increase = 1.4 times the range" [S1]. The second statement is the correct one (+41%). We flag this so teachers do not copy the 50% figure.

Penetration and range are the same thing in a useful sense: an obstacle is just a stronger "air", so every dB you add helps with both, and every dB an obstacle removes costs you range [S1].

Practical consequence: the best way to buy 6 dB is rarely "four times more power" (more heat, more battery drain, legal limits; see india-wireless-wpc). Better antennas, better placement and a clean path come first [S2][S17].

### 3.3 Why 5.8 GHz needs a clear line of sight and lower frequencies reach further

Two separate effects stack up:

1. **Free-space loss rises 6 dB per doubling of frequency** (K5, K6). Between 868 MHz and 5.8 GHz that is 16.5 dB, about 6.7 times in range on paper, for the same power and antenna gain. Some of this is because a small antenna "captures" less of the passing wave at a higher frequency (this is a property of the receiving antenna's size, not of empty space itself); the practical result is the same [S12].
2. **Obstacles block short wavelengths more.** The wavelength at 5.8 GHz is 5.2 cm; at 2.4 GHz it is 12.5 cm; at 868 MHz it is 34.6 cm (c/f). Waves bend (diffract) more around objects when the object is not much larger than the wavelength, and leaves, branches and walls absorb more at higher frequencies. Oscar Liang states the rule in the form: lower frequency means better range and better penetration, and 5.8 GHz is therefore mostly a line-of-sight band [S5].

Control and video links also differ in design. An ELRS packet is tiny and heavily protected, so it decodes at far lower signal levels than a video frame can (ELRS 250 Hz works down to about -108 dBm, [S16]). That is why the control link on 868/915 MHz or 2.4 GHz often outlasts 5.8 GHz video, and why many pilots lose picture first and keep control. One retailer notes that on a current ELRS build video or battery is often the first limit, and that the ELRS project's own claim of 5 km with a ceramic 2.4 GHz receiver at 250 Hz and 100 mW applies to clear line of sight only, "not behind trees, carbon or local Wi-Fi" [S17] (Tier B retailer, relaying ELRS guidance).

### 3.4 The Fresnel zone: why "I can see it" is not enough

Radio waves spread out. The energy that reaches the receiver travels through an ellipsoid (a rugby-ball shape) around the straight line, not along a thin string. Paths through the edge of that ellipsoid are exactly half a wavelength longer and arrive out of step; anything that reflects or blocks inside the zone can cancel part of the direct wave [S9][S10][S11].

The first Fresnel zone has radius r1 = sqrt(λ·d1·d2 / (d1 + d2)); at the middle of the link this becomes r1 = 17.3·sqrt(d_km / (4·f_GHz)) metres [S9][S10][S11]. The rule of thumb for fixed links is to keep at least 60% of that radius clear [S9][S10][S11]. At 60% clearance there is no significant extra loss; with 40-60% clearance, 0-3 dB; with the obstacle just touching the line of sight (0% clearance), about 6 dB [S9]. One university lecture describes the grazing case as "half the signal power" lost [S11]; a half-amplitude (field) loss is 6 dB, so the sources are compatible only if "half" means amplitude. We use 6 dB.

Why this matters for a pilot: the zone is widest in the middle of a link and shrinks towards each end; it is wider at lower frequencies (K8 table in section 4). Over 1 km, 5.8 GHz needs about 2 m of clear space around the straight line to the quad at the midpoint, 868 MHz about 5.6 m. Ground, tree tops and rooftops all poke into that. The ground counts: a quad skimming 1 m above a field in front of a pilot standing at head height is deep inside the zone, which is one reason pilots fly higher on the way out [S19 (Tier C)].

### 3.5 What happens behind a ridge, tree line or building

Behind an obstacle you are in its radio shadow. The standard model is single knife-edge diffraction [S11]: loss depends on one number, v = h·sqrt(2·(d1 + d2) / (λ·d1·d2)), where h is how far the obstacle's top is above (+) or below (-) the straight line between the antennas. When the edge is below the line the loss is small; at h = 0 it is about 6 dB; and "as h increases the diffraction loss increases" [S11]. This loss is added to the free-space path loss [S11].

We evaluated the exact Fresnel-integral form of that model (our calculation; formulas from [S11]) for a ridge exactly midway along a 1 km path:

| Ridge top above the line of sight | 868 MHz | 2.4 GHz | 5.8 GHz |
|---|---|---|---|
| 5 m below | about 0 dB | about 0 dB | about 0-1 dB |
| 0 m (grazing) | 6 dB | 6 dB | 6 dB |
| 5 m above | 12 dB | 15 dB | 19 dB |
| 10 m above | 17 dB | 21 dB | 25 dB |
| 20 m above | 23 dB | 27 dB | 30 dB |

Reading it: at 5.8 GHz you go from "no problem" to about 19 dB lost over a vertical change of only 5-10 m at the obstacle. 19 dB is the loss you would otherwise get only by flying about 9 times further (K3). Real ridges are rounded, trees are lossy and leafy, and ground reflections add or cancel, so real numbers scatter widely; the shape of the curve (fast rise over a few Fresnel-zone widths, higher frequencies worse) is what to teach, not the exact dB.

Buildings add a second problem, multipath: signals reflect off walls and arrive from several directions with different delays, producing nulls that move as you move; same-hand circular antennas help because each reflection flips the polarisation [S7].

**What to do about it (pilot's rules):**

- Stay where you can see the quad and the line from your antenna to it is clear; fly the quad so that it is higher than the obstacles between you and it, rather than flying low behind them [S17].
- Move your own position, not only the quad's: walking a few metres to the crest of a slope or round the corner of a building changes h by more than anything you can do with the quad.
- Do not fly behind a ridge, trees or a building and expect a warning. Plan turn-backs while the quad is still in clear sight.

### 3.6 Why link and video fail suddenly, and what that means for turn-back margin

Three effects combine:

1. **Terrain loss rises fast** with a few metres of movement (section 3.5).
2. **Receivers have a threshold.** ExpressLRS tells pilots that LQ (the percentage of packets received) stays high and then "could happen extremely fast" falling off a cliff once RSSI hits the sensitivity limit; RSSI is the early warning [S16]. ELRS documents the limit per packet rate (for example -108 dBm at 250 Hz, -105 dBm at 500 Hz on 2.4 GHz) and suggests alarms 5-10 dB above it [S16]. The thresholds themselves belong to radio-control-link-and-transmitters.
3. **Digital video has a fixed bandwidth need.** Sources are mixed: one retailer says HDZero "breaks into blocky artifacts rather than freezing" [S18]; pilot reports elsewhere describe DJI picture freezing then dropping. We could not open a controlled test, so we mark this UNCERTAIN (section 7). Analog is commonly said to give more warning because snow builds up before the picture is lost, but we did not open a source that measures this.

**Turn-back margin in plain terms.** A 10 dB margin above the receiver limit is worth only 3.2 times in free-space distance (K3). But a ridge, a tree line or the pilot's own body can take 10-25 dB in a single step (K9, K16, table above). So margin is insurance against terrain steps, not against distance. The rule for scenic flying is: if the next few seconds of flight could put anything between you and the quad, turn back now, while there is still more than about 10-20 dB of spare signal. Use the ELRS alarm to turn back, not to keep going.

### 3.7 The pilot's own body

A human body in the path is a strong blocker at 2.4 GHz: roughly 10 dB in a measured concrete building with one person; 10-20 dB in simulations when the antenna is within about 1 m of the body, and about 6 dB at 4 m; 15 dB with two people close together [S14]. A study of scooter-to-vehicle links measured 9-18 dB average attenuation when the rider's body blocked the line of sight [S15]. These are not FPV measurements; they show that the number is large (about 10-20 dB) and depends on antenna height and position.

Practical rules for a pilot:

- Face the quad. Do not stand with the transmitter or goggle antenna behind you or pressed against your body, and keep your goggle video antenna clear of your head and hat.
- Do not stand with your back to the quad on a slope or between the quad and a wall.
- Walk to a spot where the line to the quad is not blocked by you, by a spectator, a car or a wall.
- Point the transmitter antenna's side, not its tip, at the quad (3.9 below) [S3].

### 3.8 Polarisation and mismatch

Polarisation is the way the electric field of the wave is oriented. Linear antennas (a simple dipole or whip) produce a field that stays in one plane; circular antennas (patch, clover-leaf, pagoda, helix) produce a field that rotates, either right-handed (RHCP) or left-handed (LHCP) [S7].

- **Why circular for video:** it works in any orientation (no loss when the quad rolls) and rejects reflected waves, because a reflection reverses the rotation [S7]. In reality the rejection is partial: reflections at shallow angles do not fully reverse, and every real antenna's axial ratio is not exactly 1 [S7].
- **Why linear for the radio link:** linear antennas are smaller and lighter; circular antennas at 2.4 GHz or 868/915 MHz are bulky. Diversity receivers with two linear antennas at 90 degrees cover misalignment. [S4]
- **Mismatch costs [S1][S4][S7][S8]:**

| Transmit / receive | Penalty | Note |
|---|---|---|
| Same hand circular, or same linear alignment | 0 dB | Reference |
| Linear to circular (either way) | about 3 dB | Half the power, orientation does not matter |
| RHCP to LHCP | about 20 dB in practice | Theory: total loss; the antennas leak [S7][S8] |
| Linear, rotated 45 degrees | about 3 dB | [S1] |
| Linear, rotated 90 degrees | about 20 dB (20.7 dB quoted) | Circular: only 0.33 dB at 90 degrees [S4] |
| Two linear antennas with tips pointing at each other | about 30 dB | Weakest direction of both [S1] |

A 20 dB penalty is the same as a tenfold range cut (K3), so an RHCP VTX antenna with an LHCP goggle antenna is the single most damaging beginner mistake that costs nothing to avoid [S1][S17]. The rule: whichever hand the VTX antenna is, buy the same hand for every antenna on the goggles; check labels, not colours.

### 3.9 Antenna gain and radiation patterns

Gain (dBi) measures how strongly an antenna radiates in its best direction compared with an ideal point source; it is not amplification [S2]. A typical omni antenna on a quad has 0-3 dBi and a doughnut pattern with weak signal straight above and below; a patch antenna has about 5-9 dBi and concentrates the signal in a cone; the 8 dBi patch in Oscar Liang's example needs to be pointed at the aircraft [S2][S1]. A balloon analogy works: squeezing it makes it longer and thinner, but the volume (total power) is the same [S2]. Every antenna receives with the same gain and pattern as it transmits [S2].

Practical combination used by pilots: an omni antenna (wide coverage) plus a directional antenna (range) on a diversity video receiver [S2].

For dipole-style receiver and radio antennas the weakest direction is along the antenna's ends. Don't point the tip of your transmitter antenna at the quad; if the quad is flying directly overhead (for example around a tall building), tilt the transmitter antenna sideways [S3].

### 3.10 Antenna placement on the quad and on the radio

From Oscar Liang's October 2026 guide [S3]:

- Keep the active element in free air, away from carbon fibre, battery, ESC and flight controller, large metal parts, high-current wires, and the VTX and its antenna. Carbon is conductive and can block, attenuate and detune the antenna.
- Keep the receiver antenna similarly aligned to the transmitter antenna: vertical is a good default; many builders tilt it slightly backwards so it is more vertical when the quad pitches forward.
- A horizontal receiver antenna with a vertical transmitter antenna is cross-polarised; harmless at short range, costly near the limit.
- Diversity receivers: roughly 90 degrees apart for freestyle; for long-range cruising Oscar's own testing found both vertical and parallel on opposite sides of the quad gave stronger RSSI and steadier LQ.
- The "lazy" zip-tie-to-arm mount with the antenna elements touching carbon is something to avoid if you want range.

A UK retailer gives similar advice (keep the antenna clear of carbon; external-antenna receivers are easier to place than ceramic ones; diversity reduces nulls but has no fixed range multiplier) [S17].

### 3.11 Connectors, coax and the damage checklist

SMA and RP-SMA are the sturdy connector pair (500+ mating cycles quoted); U.FL (also called IPEX) is miniature and fragile (30+ cycles); MMCX sits in between (100+) [S6]. SMA and RP-SMA look alike but the centre pin and thread gender are swapped, so they do not mate, and there is no quality difference between them [S6]. Coax and adapters add small losses (about 0.1-0.3 dB each) [S1].

A UK retailer says the most common cause of snowy video even at close range is a loose U.FL connector or damaged pigtail, then the VTX antenna itself [S20]; this is vendor advice, consistent with the fragility data in [S6].

**Antenna inspection checklist (before every session, and after every crash):**

1. Same polarisation hand on VTX and goggle antennas (RHCP-RHCP or LHCP-LHCP) [S3][S7].
2. Antenna element straight, undamaged, with no cracks or exposed or frayed wire, no missing tip cap; replace after a prop strike; if a prop has cut the antenna, do not fly (our safety advice; S6 does not say this).
3. Connector tight but not over-tightened; SMA/RP-SMA fully threaded; U.FL/MMCX fully seated and strain-relieved so the coax does not pull on the pin [S6][S20].
4. Coax not kinked, crushed, pinched under a frame plate or cut; no sharp bends at the connector [S20].
5. Active element in free air: not touching carbon, battery, ESC or other antenna [S3].
6. Antennas are not pointing tip to tip, and the VTX antenna is vertical [S3].
7. Bench check: with the quad a metre or so from the radio at lowest power, note RSSI; a figure clearly weaker than your usual baseline suggests a damaged antenna or loose connector (our suggested practice, not from an opened source; see section 10).
8. Swap one part at a time to find the fault (retailer advice) [S20].

### 3.12 Urban interference

Evidence quality here is thin; we flag it as UNCERTAIN throughout.

- Wi-Fi: Indian cities have dense 2.4 GHz and 5 GHz Wi-Fi. The 5.8 GHz FPV band sits next to the top of the 5 GHz Wi-Fi band and ELRS 2.4 GHz shares spectrum with 2.4 GHz Wi-Fi (our general knowledge, not from an opened source). A UK retailer lists "local Wi-Fi" among the things that reduce real-world range [S17]. We found no measured study of Wi-Fi load against FPV breakup (open question).
- Neighbouring pilots: a high-power VTX on an adjacent channel bleeds into yours; a standard fix is to spread pilots across non-adjacent channels [S20]. Scan with the goggles before arming and pick the cleanest channel [S5 (frequency choice), S20].
- Own-quad noise: motors, ESCs and wiring near the VTX or receiver can add noise; keep video and power wiring apart [S20 context].
- Power lines: forum anecdotes say high-voltage lines and substations cause video noise; another view says 50/60 Hz mains is nowhere near the video band so direct interference is implausible but broadband noise from hardware is possible. We could not open a measured source (open question). Safety, not interference, is the main reason to keep away from lines (see flight-safety-checklists).
- Multipath in "urban canyons": reflections from buildings (3.5, [S7]).

### 3.13 Range testing and the VLOS reality check

**Safe range testing (staged):**

1. Bench: link RSSI and LQ readable at close range, low power [S16].
2. Ground walk test: put the unarmed quad on a non-metal surface about 1 m above the ground and walk away in 100 m steps checking video and RSSI/LQ at each; usable flight range is typically less than the ground result [S19 (Tier C blog, commercial; treat as a community-level method)].
3. First flights at about half the lower of the theoretical or ground-test range, with failsafe configured and tested at short range before trusting it at long range; climb before going out [S19].
4. Extend in small steps only if video and RSSI stay clean; stop at the first breakup or RSSI alarm [S19].
5. An obstructed result is a penetration test, not a range test; do not generalise from one flight [S19].

**Realistic range versus Indian VLOS rules.** Free-space numbers are large: with 100 mW (20 dBm), 2 dBi antennas at each end and a -108 dBm sensitivity (ELRS 250 Hz, [S16]) our link-budget formula (S1) gives about 12.5 km at 2.4 GHz with a 10 dB margin (arithmetic: budget 132 dB, minus 10 = 122 dB; distance = 10^((122 - 32.44 - 67.6) / 20) = 12.5 km). That figure is a theoretical ceiling in clear air, not a plan. The legal limit is far shorter. In the Indian Drone Rules 2021 as summarised in our india-drone-law-in-force dossier, visual line of sight appears as a condition of the "model RPAS" exemption (non-commercial, recreational, within VLOS) [internal dossier]. Our own arithmetic for how far a small quad can be seen: a 5-inch quad is about 0.2 m across; at 500 m it subtends 0.4 milliradian (about 1.4 arc-minutes), close to the eye's limit of about 1 arc-minute; in practice orientation and background mean a pilot loses sight of it in the low hundreds of metres, much shorter on hazy days or against clouds (our estimate, no source opened). Result: a radio link range beyond a few hundred metres is not the binding constraint under VLOS; terrain, body, obstacles and the pilot's eyes are. India-specific legality of FPV goggles and VLOS is owned by india-fpv-goggles-vlos-legality; band and power limits by india-wireless-wpc.

## 4. Data tables

**Table A: dBm to mW and relative range (free space, same everything else)**

| mW | dBm | Range vs 25 mW | Step | Source |
|---|---|---|---|---|
| 25 | 14.0 | 1.00x | reference | [S1] |
| 100 | 20.0 | 2.00x | +6 dB | [S1] arithmetic |
| 200 | 23.0 | 2.83x | | [S1] arithmetic |
| 400 | 26.0 | 4.00x | 200 to 400 = 1.41x | [S1] arithmetic |
| 800 | 29.0 | 5.66x | | arithmetic |
| 1,600 | 32.0 | 8.00x | | arithmetic |

(Range ratio = sqrt(P2/P1) = 10^(ΔdB/20).)

**Table B: Free-space path loss in dB (formula in K5; our arithmetic, checked against [S12])**

| Distance | 868 MHz | 2.4 GHz | 5.8 GHz |
|---|---|---|---|
| 100 m | 71.2 | 80.0 | 87.7 |
| 500 m | 85.2 | 94.0 | 101.7 |
| 1 km | 91.2 | 100.0 | 107.7 |
| 2 km | 97.2 | 106.1 | 113.7 |
| 5 km | 105.2 | 114.0 | 121.7 |

**Table C: First Fresnel zone radius at the midpoint, with the 60% value (metres; formula in K8, our arithmetic)**

| Link length | 868 MHz r1 / 60% | 2.4 GHz r1 / 60% | 5.8 GHz r1 / 60% |
|---|---|---|---|
| 500 m | 6.6 / 3.9 | 3.9 / 2.4 | 2.5 / 1.5 |
| 1 km | 9.3 / 5.6 | 5.6 / 3.4 | 3.6 / 2.2 |
| 2 km | 13.1 / 7.9 | 7.9 / 4.7 | 5.1 / 3.0 |
| 5 km | 20.8 / 12.5 | 12.5 / 7.5 | 8.0 / 4.8 |

**Table D: Link-budget loss items (dB)**

| Item | Loss | Source |
|---|---|---|
| Linear antenna misaligned 45 degrees | about 3 | [S1] |
| Linear antenna misaligned 90 degrees | about 20 | [S1][S4] |
| Linear to circular | about 3 | [S1][S4][S7][S8] |
| RHCP to LHCP | about 20 | [S1][S8] |
| Coax or adapter | 0.1-0.3 each | [S1] |
| Human body in the path (2.4 GHz) | about 10-20 | [S14][S15] |
| Obstacle grazing the line of sight | about 6 | [S9][S11] |
| Obstacle 5-10 m into the line at 1 km, 5.8 GHz | about 19-25 | our calculation from [S11] |

**Table E: Typical antenna gains** [S2][S1][S9]: isotropic 0 dBi (theoretical); omni whip/dipole about 2-3 dBi; patch about 5-9 dBi (Oscar quotes a Pico Patch at 9.4 dBi); helical and horn higher and more directional.

**Table F: Connectors** [S6]: SMA / RP-SMA sturdy, 500+ cycles, bigger; MMCX 100+ cycles, in between; U.FL / IPEX 30+ cycles, small and fragile.

## 5. India-specific notes

- **Cities:** dense Wi-Fi, many 2.4 GHz and 5 GHz networks and many people flying at the same park or ground make clear channels harder to find; we have no measured Indian data (open question). Scan before arming.
- **Hills and scenic regions** (Western Ghats, Himalayan foothills, Rajasthan forts): ridgelines and tree cover are exactly the knife-edge and foliage cases of 3.5; leafy monsoon vegetation absorbs more than dry-season trees (general radio fact; not sourced here). Valley walls reflect (multipath).
- **Heat:** Oscar Liang lists "VTX power drops when it overheats" among causes of real-world range loss [S1]. India's hot afternoons make this a real consideration for parked-quad warm-ups; keep airflow and shorten hover time.
- **Law:** the VLOS condition in the model-RPAS definition is the effective limit on distance; band and power legality are covered by india-wireless-wpc. Do not treat the 12 km theoretical figure as a plan. As of 27 Nov 2026 the VLOS condition is still in force: the draft Civil Drone Bill 2025 is not law (see india-drone-law-watch).
- **Spares:** antennas and pigtails are cheap and a frequent crash casualty; keep spares of the right polarisation hand and connector type (see india-spares-repairs-used-market).

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "More transmitter power gives proportionally more range." | Doubling power adds 3 dB and about 1.41x range; you need 4x power (6 dB) for 2x [S1][S12]. Power also costs heat, battery and legality [S2]. |
| "If I can see the quad, the signal is fine." | Obstacles inside the Fresnel zone, ground, and your own body cost 6-25 dB while the quad is still visible [S9][S14]. |
| "Signal fades gradually, so I'll get plenty of warning." | Receivers decode until a threshold and then fail fast; terrain adds 10-25 dB in a few metres [S16] and section 3.5. |
| "A high-gain antenna amplifies the signal." | It only focuses it; range gains in one direction cost coverage elsewhere [S2]. |
| "Any 5.8 GHz antenna works with any other." | Opposite-hand circular antennas lose about 20 dB; linear-to-circular loses about 3 dB [S1][S8]. |
| "Point the antenna tip at the quad for best signal." | A dipole is weakest along its tip; aim its side at the quad [S3]. |
| "Antenna on the arm against the carbon is fine." | Carbon blocks, attenuates and detunes it; keep the active element in free air [S3]. |
| "5.8 GHz and 2.4 GHz range are about the same." | 5.8 GHz loses 7.7 dB (about 2.4x range) versus 2.4 GHz and 16.5 dB versus 868 MHz in free space, before obstacles [S12][S5]. |
| "SMA and RP-SMA are interchangeable." | They do not mate; check gender before buying [S6]. |
| "I failsafed at 200 m, so my range is 200 m." | An obstructed failsafe is a penetration result, not a range result [S19]. |
| "Oscar Liang says 200 mW to 400 mW gives 50% more range." | His own "3 dB = 1.4x" rule, and the arithmetic, give 41% [S1]. |

## 7. Uncertainty, disagreements, fast-changing items

- **RHCP-to-LHCP mismatch figure.** Practical sources use about 20 dB [S1][S8]; some vendor pages in our search results claimed 20-30 dB; theory says infinite. It depends on axial ratio [S7], so use "about 20 dB or worse".
- **Grazing diffraction loss.** 6 dB [S9] versus "half the power" in a lecture [S11]. Both are in the same range; we use 6 dB.
- **Digital versus analog failure behaviour.** HDZero is described as degrading into artifacts [S18]; other systems are reported to freeze or drop but we did not open a controlled test. Treat as UNCERTAIN.
- **Human body loss for FPV.** The figures we found come from sensor-network and scooter studies, not FPV [S14][S15].
- **Power lines and urban Wi-Fi.** No measured source found; community statements conflict.
- **Oscar Liang's 50% statement** (K4) is wrong by his own rule; one of his comments also notes dB should be dBm in places. His connector figures (500+, 100+, 30+ cycles) are quoted from Wikipedia [S6].
- **Range-test blog [S19]** is a commercial site with generic, possibly auto-generated content; we use only widely repeated staged-testing practice from it and label it COMMUNITY.
- Low recency sensitivity: physics does not change; hardware and ELRS thresholds do (see radio-control-link-and-transmitters).

## 8. Teaching hooks

**Analogies**
- *Torch and fog:* radio is a torch beam; frequency is the beam colour (5.8 GHz is a narrow, easily blocked beam; 868 MHz is a wide, soft light).
- *Hearing in a noisy room:* RSSI is how loud the speaker is, LQ is how many words you understand; the ELRS docs use this analogy [S16]. Behind a ridge, the speaker walks round a corner and the words vanish at once.
- *Water balloon:* antenna gain only reshapes the balloon, it never adds water [S2].
- *Torch-lit tunnel:* the Fresnel zone is a rugby ball around the straight line; the ground and a ridge poke into it [S9].

**Interactive widget spec: "Range, power and terrain" (inputs, formulas, outputs)**

Inputs:
- Frequency f (MHz): presets 868, 915, 2400, 5800 (digital: 5.8 GHz presets).
- TX power P (mW) slider 10-2000 (display dBm = 10·log10(P)).
- TX antenna gain Gt and RX antenna gain Gr (dBi), 0-12.
- Receiver sensitivity S (dBm), presets: ELRS 250 Hz = -108, ELRS 500 Hz = -105 (2.4 GHz) [S16]; analog video -85 to -90, digital video entered by the teacher.
- Link margin LM (dB), default 10 (slider 0-20).
- Polarisation: Same / Linear vs circular (-3) / RHCP vs LHCP (-20) / Linear 90 degrees (-20) [Table D].
- Extra loss: body (0 or -15), carbon-shadowed antenna (-3 to -6, teacher-set), coax/adapters (-0.3 each).
- Obstacle: height above line of sight h (m, from -20 to +30), position along path as a fraction x of the path (0.1-0.9).

Formulas:
- Budget B = 10·log10(P) + Gt + Gr − S − extra losses − polarisation penalty.
- Max distance (km) = 10^((B − LM − 32.44 − 20·log10(f)) / 20) [S1][S12].
- Range ratio for ΔdB = 10^(ΔdB/20).
- Fresnel radius at the obstacle: r1 = sqrt(λ·d1·d2/(d1+d2)), λ = 300/f(MHz) in metres; clearance % = −h/r1 (negative when above the line) [S9][S11].
- v = h·sqrt(2·(d1+d2)/(λ·d1·d2)); knife-edge loss J(v) from a lookup table: about 0 dB for v ≤ −1, 6 dB at 0, 14 dB at 1, 19.1 dB at 2, 22.5 dB at 3, 27 dB at 5 (our Fresnel-integral values, re-computed 27 Nov 2026); or J(v) ≈ 6.9 + 20·log10(sqrt((v−0.1)²+1) + v − 0.1) for v > −0.7 (the ITU single-knife-edge approximation, quoted from memory; UNCERTAIN as a citation, but it gives 19.0 dB at v = 2, within 0.1 dB of our integral, so the formula is numerically sound; still check it against ITU-R P.526 before citing it).

Outputs and display:
- Bar showing received power vs sensitivity with the margin zone, and a big "signal OK / turn back / link lost" state.
- Slider for pilot distance with a live dBm readout; drag the quad behind the ridge and watch the received level drop about 6 to 25 dB over a few metres (the cliff).
- Side view with the Fresnel ellipse drawn to scale (vertical exaggeration labelled) and the ridge as a draggable triangle.
- Pre-set scenarios: "Open field 5.8 GHz", "Behind a tree line", "Pilot's back turned", "RHCP quad, LHCP goggles", "Ridge at midpoint 868 MHz vs 5.8 GHz".
- Teaching prompts: "Add 6 dB: which is cheaper, 4x power or a patch antenna?" and "Where would you stand?"

**Other ideas**
- A one-page "dB cheat card": +3 = x2 power, +6 = x2 range, +10 = x10 power, +20 = x10 range, -20 = polarisation mismatch.
- Diagram: doughnut radiation pattern of a dipole with a drone icon (tip null) [S2][S3].
- Demo: rotate a goggle antenna by 90 degrees with RSSI visible (ties to [S4]'s 20 dB).
- Diagram: top-down view of a ridge, three antenna spots and the "stand here" check.
- Checklist card: the antenna inspection list in 3.11 as a printable pre-flight page.

## 9. Best existing learning material (curated)

| # | Resource (title - publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Maximizing Range and Penetration: Understanding Decibels (dB) - Oscar Liang | https://oscarliang.com/calculate-fpv-range/ | article + calculator | 2023-04 | beginner-intermediate | GOOD | dB, link budget, range doubling with 6 dB, worked example | 200-to-400 mW "50%" slip; uses dB for dBm; no terrain or Fresnel content; free-space only |
| R2 | Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver - Oscar Liang | https://oscarliang.com/antenna-positioning/ | article | 2026-10-13 | beginner | EXCELLENT | Radiation pattern, mounting, diversity, tip null, flying above yourself | Own testing only; no polarisation theory |
| R3 | Polarization - Maarten Baert | https://www.maartenbaert.be/antennas/polarization/ | article | 2017-02 | beginner-intermediate | EXCELLENT (still correct) | Linear vs circular, multipath rejection, axial ratio, mixing antennas | 2017; no numbers for mismatch dB |
| R4 | Signal Health (RSSI and LQI) - ExpressLRS docs | https://www.expresslrs.org/info/signal-health/ | docs | 2026-11 | beginner | EXCELLENT | RSSI vs LQ, the cliff, sensitivity limits by packet rate | ELRS-specific; thresholds to be taught in radio-control dossier |
| R5 | How Antenna Gain affects Range in FPV - Oscar Liang | https://oscarliang.com/how-antenna-gain-affects-range/ | article | 2021-05 | beginner | GOOD | Gain as reshaping, omni vs patch, diversity | 2021; no numbers beyond examples |
| R6 | Understanding the Fresnel Zone (excerpt of Wireless Networking in the Developing World) - RF Cafe | https://rfcafe.com/references/electrical/fresnel-zone.htm | article | undated (book CC-licensed) | intermediate | GOOD | Clear derivation and a worked 2 km example with 60% rule | Wi-Fi point-to-point framing, not FPV; no diffraction table |
| R7 | Fresnel Zones and Diffraction - lecture notes, UBC | https://people.ece.ubc.ca/~edc/7860/lectures/lec3.pdf | lecture notes | 2013 | deep | GOOD | The knife-edge formula behind the "ridge" table | Maths-heavy; not beginner |
| R8 | Free-Space Path Loss Calculator demo - USAFA ECE | https://usafa-ece.github.io/ece-495-ew/_sources/block01/L02_FSPLCalculator_Demo.md | interactive | 2026-11 | intermediate | GOOD | Interactive "6 dB per doubling" demo | Radar context (GHz bands); no FPV terms |
| R9 | FPV Antenna Connectors: SMA, RP-SMA, MMCX and U.FL - Oscar Liang | https://oscarliang.com/fpv-antenna-connectors/ | article | undated (edited from 2017) | beginner | GOOD | Connector identification | Cycle figures quoted from Wikipedia |
| R10 | FPV Frequency - Oscar Liang | https://oscarliang.com/fpv-frequency/ | article | undated (current) | beginner | GOOD | Band trade-offs and why 5.8 GHz is short-range | Legality notes are UK/US-centric; India is covered in india-wireless-wpc |

**Verdict.** For decibels, polarisation, antenna positioning and ELRS signal meaning, existing material (R1-R5) is good enough to link: ask the learner to read R2 and R4, and R3 if they want the physics. There is no good beginner-level material in one place on (a) what happens behind ridges and tree lines for FPV (knife-edge diffraction and Fresnel clearance explained for pilots), (b) turning dB into a turn-back margin for scenic flying, (c) the interactive range-vs-power-vs-terrain widget, and (d) an India-focused antenna inspection and urban-interference check. We should build those four and link the rest.

## 10. Open questions

- No measured source for urban Wi-Fi load or power-line noise against FPV links, and no India measurements.
- No controlled test of digital video failure behaviour (freeze vs artifacts) per system.
- The ITU single-knife-edge approximation in the widget spec was written from memory and must be checked against an opened source (ITU-R P.526) before the widget is built; the table of J(v) values is from our own numeric integration of the standard Fresnel integral and agrees with the textbook values 6 dB at v = 0 and about 20 dB near v = 2.4.
- How far a small FPV quad is visible in Indian conditions (haze, bright skies) has no opened source; the arc-minute estimate is ours.
- A pilot-friendly measurement of RSSI change when a bad or damaged antenna is fitted would improve the checklist; we only found a single community anecdote.
- How much extra loss leafy (monsoon) trees add at 5.8 GHz and 2.4 GHz has no opened source.
- ELRS official bench-test page was not opened (the URL we tried returned 404); do not cite the official procedure until it is found.

## 11. Sources

[S1] Maximizing Range and Penetration: Understanding Decibels (dB) and Optimizing FPV Drone Setup - Oscar Liang - https://oscarliang.com/calculate-fpv-range/
     Published/updated: 2023-04-08 · Accessed: 2026-11-15 · Tier: B
     Supports: dBm table, "increasing dB by 3 doubles the signal strength, but doubling the range requires an increase of 6dB", FSPL range formula, loss items, 25 mW worked example

[S2] How Antenna Gain affects Range in FPV - Oscar Liang - https://oscarliang.com/how-antenna-gain-affects-range/
     Published/updated: 2021-05-25 · Accessed: 2026-11-15 · Tier: B
     Supports: gain reshapes the pattern ("doughnut"), omni 0-3 dB, directional higher, balloon analogy, reception gain equals transmission gain

[S3] Best Antenna Position & Alignment for FPV Drone Transmitter and Receiver - Oscar Liang - https://oscarliang.com/antenna-positioning/
     Published/updated: 2026-10-13 · Accessed: 2026-11-15 · Tier: B
     Supports: dipole weakest along tips, carbon fibre "can block, attenuate and potentially detune", vertical RX mounting, diversity placement, flying above yourself

[S4] Why Use Linear Polarized Antenna on Radio Transmitter (And Not Circular Polarized) - Oscar Liang - https://oscarliang.com/radio-transmitter-antenna/
     Published/updated: 2020-08-09 · Accessed: 2026-11-15 · Tier: B
     Supports: linear antenna "as much as 20.7dB in signal loss at 90 degree"; circular 0.33 dB; mixing linear and circular "at least 3dB"

[S5] FPV Frequency - Oscar Liang - https://oscarliang.com/fpv-frequency/
     Published/updated: undated (page current Nov 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: lower frequency = better range and penetration; 5.8 GHz "relatively poor" penetration, mostly line-of-sight flying

[S6] FPV Antenna Connectors: SMA, RP-SMA, MMCX and U.FL - Oscar Liang - https://oscarliang.com/fpv-antenna-connectors/
     Published/updated: undated (edits from Jul 2017) · Accessed: 2026-11-15 · Tier: B
     Supports: SMA 500+ cycles; U.FL "way more fragile", 30+; MMCX 100+; RP-SMA reverses gender

[S7] Antennas: Polarization - Maarten Baert - https://www.maartenbaert.be/antennas/polarization/
     Published/updated: 2017-02-19 · Accessed: 2026-11-15 · Tier B (experienced hobby antenna designer)
     Supports: circular works in any orientation; reflection reverses handedness; axial ratio; mixing circular and linear gives 50% power; LHCP+RHCP "no signal, in theory"

[S8] Antennas: power loss on polarization mismatch - QuadMeUp (Pawel Spychalski) - https://quadmeup.pages.dev/antennas-power-loss-on-polarization-mismatch/
     Published/updated: 2016-03-12 · Accessed: 2026-11-15 · Tier: B
     Supports: table: linear-circular -3, RHCP-LHCP -20, "-20 is practical value"; 6 dB for double range

[S9] Fresnel Zone - RF Essentials glossary - https://rfessentials.com/resources/rf-glossary/fresnel-zone/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: 60% of first zone clear; 40-60% clearance 0-3 dB; grazing about 6 dB; midpoint r1 = 17.3·sqrt(d_km/(4 f_GHz))

[S10] Understanding the Fresnel Zone (from Wireless Networking in the Developing World) - RF Cafe - https://rfcafe.com/references/electrical/fresnel-zone.htm
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: "aim to clear about 60 percent" of the first Fresnel zone; worked 2 km, 2.437 GHz example giving 7.84 m

[S11] Fresnel Zones and Diffraction - lecture notes, University of British Columbia (ELEX 7860) - https://people.ece.ubc.ca/~edc/7860/lectures/lec3.pdf
     Published/updated: 2013-02-04 · Accessed: 2026-11-15 · Tier: A (university course material)
     Supports: Fresnel zone definition, knife-edge parameter v, loss low when edge below line of sight, "as h increases the diffraction loss increases"

[S12] Demo - Free-Space Path Loss Calculator - USAFA ECE 495 course site - https://usafa-ece.github.io/ece-495-ew/_sources/block01/L02_FSPLCalculator_Demo.md
     Published/updated: 2026-11 · Accessed: 2026-11-15 · Tier: A (university course material)
     Supports: FSPL = 20 log R_km + 20 log f_GHz + 92.45; "doubling either range or frequency adds 6 dB"

[S13] Wireless Power Values (dB, dBm, dBi) - Cisco - https://www.cisco.com/c/en/us/support/docs/wireless-mobility/wireless-lan-wlan/23231-powervalues-23231.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A/B (manufacturer documentation)
     Supports: dBm relative to 1 mW; +3 dB doubles, +10 dB tenfold; 0 dBd about 2.2 dBi; 50 mW = 17 dBm

[S14] Analysis of Human Body Shadowing Effect on Wireless Sensor Networks Operating in the 2.4 GHz Band - Januszkiewicz, Sensors 2018 - https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6211019/
     Published/updated: 2018 · Accessed: 2026-11-15 · Tier: A (peer-reviewed)
     Supports: body near the antenna adds "from 10 dB up to 20 dB"; measured +10 dB in a concrete building; about 15 dB with two people

[S15] Scooter-to-X Communications: Antenna Placement, Human Body Shadowing, and Channel Modeling - Ad Hoc Networks (arXiv version) - https://ar5iv.labs.arxiv.org/html/1509.08071
     Published/updated: 2015 · Accessed: 2026-11-15 · Tier: A (peer-reviewed)
     Supports: body shadowing "ranging from 9 to 18 dB on average"; earlier measurement 10 dB at 2 GHz

[S16] Signal Health (RSSI and LQI) - ExpressLRS documentation - https://www.expresslrs.org/info/signal-health/
     Published/updated: 2026-11 (site updated 2026-11-14) · Accessed: 2026-11-15 · Tier: A
     Supports: LQI cliff "could happen extremely fast"; sensitivity limits -123 dBm (25 Hz 915) to -105 dBm (500 Hz 2.4 GHz); alarm 5-10 dB above limit

[S17] FPV Drone Range: How Far Can You Actually Fly? (We Pushed ELRS to 10km) - Unmanned Tech Shop knowledge base - https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-range-how-far-can-you-actually-fly
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B (retailer; explanations, not product claims)
     Supports: ELRS 5 km line-of-sight claim "does not promise 5km behind trees, carbon or local Wi-Fi"; diversity "does not provide a fixed range multiplier"; match RHCP with RHCP; fix placement before power

[S18] The Digital FPV System We Reach For Most: Walksnail vs HDZero vs OpenIPC - Unmanned Tech Shop - https://www.unmannedtechshop.co.uk/blogs/knowledge-base/digital-fpv-system-comparison-walksnail-vs-openipc-vs-hdzero
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B/C (retailer, opinion)
     Supports: HDZero "breaks into blocky artifacts rather than freezing"

[S19] FPV Drone Range Testing Methodology - UAVMODEL blog - https://blog.uavmodel.com/fpv-drone-range-testing-methodology-how-far-can-you-really-fly/
     Published/updated: 2026-05-03 · Accessed: 2026-11-15 · Tier: C (commercial blog, generic; community-level)
     Supports: staged ground walk test (100, 200, 300 m), first flight at 50% of theoretical or ground-test range, failsafe tested before trust

[S20] FPV Drone Video Static: How to Diagnose and Fix Signal Problems - Unmanned Tech Shop - https://www.unmannedtechshop.co.uk/blogs/knowledge-base/fpv-drone-video-static-diagnose-fix-signal-problems
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B/C (retailer)
     Supports: static usually from damaged antenna, wrong channel, low power or loose coax; loose U.FL or damaged pigtail is the most common close-range cause; adjacent-channel pilots

(Not a source we cite for facts: the search results also included pages we could not open or did not open; none are cited.)

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| - | - | draft-v1 (unreviewed) | - | - |

## Fact-check log (v2, 27 Nov 2026)

Scope: this dossier is physics and antenna practice, with no prices, duty or GST. The checks cover the numbers a chapter would quote, safety-relevant advice and the one legal pointer (VLOS). Sources were re-opened on 27 Nov 2026. The web-search budget ran out, so no new 2025-26 search was possible; the Indian law status relies on the sibling dossiers india-drone-law-in-force and india-drone-law-watch (both checked in Nov 2026).

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1/K2: dBm to mW table, +3 dB doubles, +10 dB tenfold, 0 dBd = 2.2 dBi | confirmed | Nothing | [S13][S1] |
| K3/K5/K6, Table B: FSPL formula, 6 dB per doubling, 5.8 GHz vs 2.4 GHz 7.7 dB and vs 868 MHz 16.5 dB | confirmed | Re-computed every cell of Table B; all correct | [S12], arithmetic |
| K4: 200 to 400 mW is +41%, not +50% | confirmed | S1 still says "50%" on the live page (27 Nov 2026); our note stands | [S1] |
| Worked example: 25 mW, 2 dBi, -90 dBm, 10 dB margin gives 0.32 km; +6 dB gives 0.64 km | confirmed | Re-computed 0.327 km | [S1] |
| 12.5 km theoretical 2.4 GHz range at 100 mW, -108 dBm | confirmed | Re-computed (arithmetic only; a ceiling, not a plan) | [S1][S16] |
| K8/Table C: Fresnel radius and 60% values | confirmed | Re-computed every cell | [S9] |
| K9: grazing about 6 dB, 40-60% clearance 0-3 dB | confirmed | Nothing | [S9] |
| Knife-edge table in 3.5 (0, 6, 12-19, 17-25, 23-30 dB) | confirmed | Re-integrated the Fresnel integral; all cells match within 0.5 dB | [S11], arithmetic |
| Widget J(v) lookup: "19.4 dB at v = 2" | corrected | Now 19.1 dB | [S11], arithmetic |
| Widget ITU approximation "from memory" | uncertain | Numerically agrees with our integral (19.0 vs 19.1 at v = 2); not checked against ITU-R P.526 text; label kept | none opened |
| K10/K11/K12: 3 dB linear-circular, about 20 dB RHCP-LHCP, 20.7 dB linear at 90 degrees, 0.33 dB circular | confirmed | S1 and S4 and S8 pages say these; "20 dB" is a practical value, theory says total loss | [S1][S4][S8] |
| Table D: 45 degrees 3 dB, tips pointing at each other 30 dB, coax 0.1-0.3 dB | confirmed | Nothing | [S1] |
| K16: human body 10-20 dB at 2.4 GHz; scooter 9-18 dB | confirmed | Nothing; still not FPV-specific, so PROBABLE stays | [S14][S15] |
| K17/K18: ELRS cliff, -123 to -105 dBm, 250 Hz = -108 dBm, alarm 5-10 dB above | confirmed | Page re-stamped 26 Nov 2026; wording unchanged | [S16] |
| 3.3: ELRS 5 km at 250 Hz, 100 mW, ceramic 2.4 GHz receiver, clear line of sight only | confirmed | Retailer relays ELRS guidance; kept as Tier B | [S17] |
| K19: carbon fibre can block, attenuate and detune | confirmed | Nothing | [S3] |
| K20/K21: SMA 500+, U.FL 30+ cycles (from Wikipedia), RP-SMA reverses gender | confirmed | Nothing | [S6] |
| K22: HDZero breaks into blocky artifacts | uncertain | Quote confirmed, but it is retailer opinion; UNCERTAIN stays | [S18] |
| Checklist item 2: "if a prop has cut the antenna, do not fly" cited to S6 | corrected | S6 does not say this; now labelled our own safety advice | [S6] |
| VLOS and the Indian rules (3.13, section 5) | confirmed | Added "as of 27 Nov 2026": VLOS still applies; the draft Drone Bill 2025 is not law | india-drone-law-watch (sibling dossier) |
