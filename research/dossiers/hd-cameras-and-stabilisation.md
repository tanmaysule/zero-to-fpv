# Recording cameras, settings and stabilisation, including 360 capture

- **Topic ID:** hd-cameras-and-stabilisation
- **Part:** J. The scenic dream: places, travel and filming
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

With DJI's O4-series air units, the camera you fly with also records 4K video onboard, the lightest way to film. The alternatives are a separate action camera (GoPro HERO13 Black or DJI Osmo Action, about 145–160 g), a tiny camera (Osmo Nano 52 g, RunCam Thumb 2 about 28 g), a 360° camera (about 183 g), or a drone with a 360° camera built in. In India the camera, any filter and the battery all count towards the drone's weight, and above 250 g it is no longer "nano".

Smooth footage depends on two things. The first is stabilisation: in-camera (DJI RockSteady, GoPro HyperSmooth) or afterwards on a computer with the free Gyroflow app. The second is exposure: shutter speed and ND ("sunglasses") filters. They pull against each other: a slow shutter (an ND filter in daylight) gives natural motion blur but stabilises badly, while a fast shutter stabilises cleanly but can look jerky. For most FPV flying, a shutter of about 1/(4 × frame rate) with a lighter ND is a safe default. Keep 1/(2 × frame rate) for slow, smooth cruising.

In 2026 many new O4 Pro units shipped with a different gyro chip, and their stabilised footage judders. Gyroflow 1.7.0 (7 Nov 2026) added "Optical correction", which measures the camera's movement from the picture itself; its developers say this rescues that footage. Use the newest release, 1.7.1 (20 Nov 2026), which fixes a horizon-lock drift bug in 1.7.0 that hit FPV clips. Plan your storage too: 4K uses about 45–60 GB per hour, and 8K 360° about 75–100 GB per hour.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | DJI O4 Air Unit Pro weight (transmitter + camera) | ≈32 g (15.6 g without camera module); antenna ≈2.1 g each, two antennas | VERIFIED | [S1] | 2026-11 |
| K2 | O4 Air Unit Pro camera | 1/1.3-inch sensor, f/2.8, 155° FOV; 4K (16:9) up to 120 fps, 4K (4:3) up to 60 fps; max 130 Mbps; Normal or D-Log M colour | VERIFIED | [S1] | 2026-11 |
| K3 | O4 Air Unit Pro storage | 4 GB built in (≈4 min at 130 Mbps); microSD up to 512 GB | VERIFIED | [S1] | 2026-11 |
| K4 | O4 Wide Air Unit (first in DJI firmware notes on 25 Jun 2026) | ≈13.3 g with camera; 1/2-inch, f/2.8, 159° FOV; 4K up to 60 fps; max 100 Mbps; Normal colour only; 23 GB built in, no microSD | VERIFIED | [S1][S2][S4][S23] | 2026-11 |
| K5 | O4 Air Unit (Lite) | 8.2 g with camera (9.2 g with lens mount); 1/2-inch, 117.6° FOV; 4K60; 100 Mbps; 23 GB built in | VERIFIED | [S1] | 2026-11 |
| K6 | O4-series temperature behaviour | Rated −10 to 40 °C; if overheated in flight, recording stops and then video quality is reduced | VERIFIED | [S1][S2][S3] | 2026-11 |
| K7 | Settings needed for Gyroflow on DJI | EIS/RockSteady off and FOV "Wide", otherwise no gyro data is recorded; with RockSteady on, O4 records only the Standard FOV | VERIFIED | [S7][S1] | 2026-11 |
| K8 | 2026 O4 Pro gyro change ("Gyrogate") | Some 2026-built O4 Pro units use a 1469D (ICM-40609-D) gyro instead of the MP66; stabilised footage judders in RockSteady and Gyroflow while raw and goggle footage look fine | VERIFIED | [S6][S7] | 2026-11 |
| K9 | Which O4 Pro units are affected | Reports centre on production from about Feb 2026; some Dec 2025 and Jan 2026 units are reported too; not every new-gyro unit misbehaves | UNCERTAIN | [S6][S63] | 2026-11 |
| K10 | DJI firmware fix for the gyro issue | None mentioned in the O4 release notes up to O4 Pro v01.00.07.00 (2 Jul 2026) | VERIFIED | [S4] | 2026-11 |
| K11 | Gyroflow 1.7.0 (latest release is now 1.7.1, 20 Nov 2026) | Released 7 Nov 2026; 1.7.1 followed on 20 Nov 2026 and fixes horizon lock drifting in high-motion clips such as FPV (a 1.7.0 regression); "Optical correction" measures motion from the video; the project says it fixes O4 issues; a valid lens profile is required | VERIFIED (project claim, not yet independently tested) | [S8][S9][S7] | 2026-11 |
| K12 | Does soft-mounting fix Gyrogate? | Gyroflow docs: no. Oscar Liang: it may help a lot. The sources conflict | UNCERTAIN | [S7][S6] | 2026-11 |
| K13 | Gyroflow's shutter guidance | The 180° rule "doesn't work" with digital stabilisation unless very smooth; 90° or 45° is "much better" | VERIFIED | [S10] | 2026-11 |
| K14 | GoPro on shutter angle and stabilisation | "Stabilization benefits from a smaller shutter angle"; Labs suggests a 45° maximum for good stabilisation | VERIFIED | [S45] | 2026-10 |
| K15 | How DJI RockSteady works | DJI says RockSteady 3.0 works partly "by increasing the shutter speed" and cropping the image edges | VERIFIED | [S48] | 2026-11 |
| K16 | Daylight light levels (ISO 100, 1/125 s) | Sun on sand or snow f/16; bright sun f/11; weak hazy sun f/8; cloudy bright f/5.6; heavy overcast f/4 (from snow to overcast is 4 stops) | VERIFIED | [S60] | 2025-01 |
| K17 | Starting ND at 60 fps, f/2.8, ISO 100 in bright sun | ND8 for 1/240 (90°); ND16 for 1/120 (180°); one step stronger on snow or sand | VERIFIED (derived; matches practitioner ND choices) | [S60][S25][S24] | 2026-11 |
| K18 | India's mains frequency | 50 Hz (relevant to flicker under artificial lights) | VERIFIED | [S61] | 2011 (stable) |
| K19 | India's nano threshold | ≤250 g "maximum all-up weight including payload" (Drone Rules 2021, Rule 5; text re-read 27 Nov 2026). A draft Civil Drone (Promotion and Regulation) Bill, 2025 (published Sep 2025) would replace the Rules; legal commentary says it drops the nano exemptions. UNCERTAIN: I found no sign it has become law, and I did not confirm the nano wording in the draft text | VERIFIED (Rules); UNCERTAIN (Bill) | [S62][S65] | 2026-11 |
| K20 | GoPro HERO13 Black weight | 159 g (camera + mounting + battery) | VERIFIED | [S42] | 2026-11 |
| K21 | DJI Osmo Action 6 (launched Nov 2025) | 149 g; 1/1.1-inch; f/2.0–f/4.0 variable aperture; max 120 Mbps; 50 GB usable built-in storage; −20 to 45 °C | VERIFIED | [S47][S49] | 2026-11 |
| K22 | DJI Osmo Action 5 Pro | 146 g; 1/1.3-inch; f/2.8; max 120 Mbps | VERIFIED | [S50] | 2026-11 |
| K23 | GoPro Mission 1 series (new in 2026) | 1-inch sensor; up to 8K60; max 240 Mbps; 197–207 g | VERIFIED | [S43][S42] | 2026-11 |
| K24 | DJI Osmo 360 / Osmo 360 II | Both 183 g; 8K 360° up to 50 fps / 60 fps; max 170 / 220 Mbps; stitching needs subjects ≥0.75 m away | VERIFIED | [S52][S55][S53] | 2026-11 |
| K25 | DJI Avata 360 (pre-orders 26 Mar 2026) | Take-off weight ≈455 g; 8K 360° up to 60 fps; max 180 Mbps; 42 GB ≈ 30 min of 8K 360° | VERIFIED | [S57][S58] | 2026-11 |
| K26 | Antigravity A1 | 249 g with standard battery, 290 g with high-capacity battery; 8K30 360°; official India page says "not yet available in your region" | VERIFIED | [S29][S59] | 2026-11 |
| K27 | Real detail of reframed 8K 360° | Close to 2.7K, or even 1080p, once reframed to a normal view | PROBABLE | [S29][S30] | 2026-03 |
| K28 | Gyroflow and 360° video | 1.7.0 reads the motion data of Insta360 X5, A1, Osmo 360 and Avata 360, but cannot stabilise stitched 360° video | VERIFIED | [S13][S7] | 2026-11 |
| K29 | DJI Studio recommended PC (360° editing) | Windows: Intel Core 13th-gen i7/i9 or Ryzen 7000; RTX 3060 12 GB or RX 6600 8 GB; ≥16 GB RAM. Mac: Apple M1 or newer | VERIFIED | [S54] | 2026-11 |
| K30 | Storage per hour of recording | GB/h = Mbps × 0.45; O4 Pro 4K60 at 130 Mbps ≈ 58.5 GB/h; 8K 360° at 170–220 Mbps ≈ 77–99 GB/h | VERIFIED (arithmetic on Tier A bitrates; DJI's 42 GB ≈ 30 min confirms it) | [S1][S21][S52][S55][S58] | 2026-11 |

## 3. Detailed findings

### 3.1 Which camera suits scenic FPV for each class, and what does its weight do to flight and legal class?

**Three ways to record.** (1) **Onboard recording in the digital FPV air unit.** DJI's O4 Air Unit Pro, O4 Air Unit (Lite) and O4 Wide all record to the drone itself, so the flying camera is also the filming camera [S1]. (2) **A separate action camera** carried as payload, such as a GoPro, DJI Osmo Action or Osmo Nano, or a small "thumb" camera [S41][S47][S51][S34]. (3) **360° capture**: a 360° camera on a quad, or a drone with a built-in 360° camera (Antigravity A1, DJI Avata 360) [S52][S57][S29]. The goggles can also record the live view as a backup (the O4 manual describes recording on "Both"), but that copy is a lower-quality live-view stream, not the HD file [S3][S22].

**Weights (full list in §4 Table 1).** Onboard units are light: O4 Lite 8.2 g, O4 Wide 13.3 g, O4 Pro ≈32 g plus ≈4.2 g of antennas [S1]. A third-party "naked" O4 Pro conversion cuts the Pro to ≈18.9 g [S33]. Payload cameras are far heavier: RunCam Thumb 2 27.8 g [S34], Osmo Nano 52 g [S51], GoPro's small "HERO" 86 g [S42], Osmo Action 5 Pro and 6 at 146–149 g [S50][S47], HERO13 Black 159 g [S42], Osmo 360 183 g [S52], and GoPro's new 1-inch Mission 1 series 197–207 g [S42][S43].

**Housed or de-housed GoPro.** "De-housing" (a "naked" GoPro) means stripping the camera to its board and lens in a light 3D-printed case, powered from the drone. It peaked around 2020: a naked HERO6 dropped from 117 g to 17 g. Such units are fragile, need a regulated 5 V supply and can overheat; in 2020 a damaged board or lens cost about US$70–100 to replace [S32]. Oscar Liang's 2024 camera guide still calls the HERO9 "the most popular and cost-effective naked GoPro" and lists GoPro's own stripped-down HERO10 Bones at 60 g [S36]. No 2025–2026 naked-kit sources were found for the HERO11–13 (§10). For a sub-250 g build, onboard O4 Pro recording now fills this role (see the image-quality note below) [S22]. The housed HERO13 at 159 g suits 5-inch and larger quads [S42][S27].

On image quality, Oscar Liang rates the O4 Pro's dynamic range and shadow detail above the older O3 and above his GoPro HERO11. He says that for casual pilots it "can absolutely replace a GoPro", but a dedicated action camera still has an edge for professional work [S22]. He calls the Osmo Action 6 "one of the best FPV action cameras available right now", with a "stronger overall package" than the HERO13 [S27]. The Osmo Nano "rivals" the O4 Pro, and the O4 Pro is slightly sharper and wider [S35]. The O4 Wide has the same sensor as the O4 Lite behind a wider built-in lens, and Oscar Liang suggests it can replace an O4 Pro where top image quality is not required [S23].

**Matching cameras to classes** (class names follow fpv-size-classes):
- *65–75 mm whoops and 1.6–2-inch micros.* Only onboard recording is realistic. Oscar Liang says a 1.6-inch platform "struggles with the extra weight of the O4 Pro" and suits the O4 Lite. One example 1.6-inch quad weighs 84 g all-up with an O4 Lite [S37]. The O4 Wide's extra ≈5 g "could be a problem for 1S tiny whoop builds" [S23]. Analog and HDZero micros do not record HD onboard, so pilots add a thumb camera; Oscar recommends the Thumb 2 "mainly for analog micro quads" [S34].
- *2.5–3.5-inch cinewhoops and sub-250 g quads.* The O4 Pro is the usual choice. DJI positions it for "frames of 3 inches and above" [S2]. Oscar Liang notes that small cinewhoops pair with HD systems such as the O4 Pro, so no separate action camera is needed [S37]. A 2.5–3.5-inch cinewhoop can lift a full-size GoPro, but it flies "like a tank" [S36][S37].
- *5-inch and larger.* These carry a full action camera. Oscar Liang says a ≈150 g camera needs at least a 3.5-inch drone, and a 5-inch or larger is recommended for good flight performance [S27]. A 360° camera (≈183 g) belongs on 5–7-inch builds and larger [S52][S31].

**Legal class (India).** Drone Rules 2021, Rule 5, classes a drone by its "maximum all-up weight including payload". Nano is ≤250 g; micro is >250 g up to 2 kg [S62]. The camera, any ND filter (0.3–0.5 g for O4 Wide filters [S24]) and the heaviest battery you will fly all count. The arithmetic for a full-size action camera: a 146–159 g camera leaves at most ≈90–100 g for frame, motors, electronics and battery if the total is to stay ≤250 g. A quad that small cannot carry such a camera well (see [S27] above). In practice, then, **any build with a full-size action camera or a 360° camera is micro-class**. Staying nano realistically means onboard O4 recording, or a thumb camera on a very light micro. A 1.6-inch quad at 84 g plus a 27.8 g Thumb 2 is still ≈112 g [S37][S34]. The A1 shows how thin the margin is: 249 g with its standard battery and 290 g with the high-capacity one [S29]. This is the law as of Nov 2026. A draft Civil Drone (Promotion and Regulation) Bill, 2025 is out for comment and, per legal commentary, would remove the nano exemptions; I could not confirm it has passed, so treat it as UNCERTAIN and re-check before publishing [S65]. The consequences of each class (registration, pilot certificate, zones) belong to the law dossiers. This dossier only states which side of 250 g each set-up lands on.

**What weight does to flight.** More mass means more hover throttle, shorter flights and more inertia. Inertia makes the quad feel steadier, but it also makes the quad slower to recover, and heavier objects do more damage in a crash. This is why practitioners size the quad to the camera [S27][S37]. Flight-time maths belongs to batteries-energy-flight-time; see section 8 for a suggested widget.

**Cost.** Verified list prices found this session are in US dollars, not rupees. O4 Pro US$229 at launch (Jan 2025) [S22]. A DIY naked O4 Pro is ≈US$260, and an O4 Lite with a wide-angle lens ≈US$170 (Apr 2026) [S33]. RunCam Thumb 2 US$99 (Oct 2024) [S34]. ND filter sets cost US$16–30 [S24][S40]. DJI Avata 360 drone-only is £409 / €459 (Mar 2026) [S58]. **No dated ₹ prices could be collected in this session** (see §10). The ₹ snapshot for an action camera, ND filters and SD cards belongs to india-prices-taxes-landed-cost, whose basket already includes them.

### 3.2 Which settings suit Ladakh snow, the Thar, Kerala backwaters and monsoon overcast?

**Why ND filters exist.** Most action cameras and FPV cameras have a fixed aperture (O4 series f/2.8 [S1]; HERO13 f/2.5 per [S27]). Only ISO (gain) and shutter speed are left to control exposure. At the lowest ISO in bright sun, the correct shutter is extremely fast. Kodak's daylight table for ISO 100 film at 1/125 s gives: sun on light sand or snow f/16; bright sun f/11; weak hazy sun f/8; cloudy bright f/5.6; heavy overcast f/4 [S60]. Converted to an f/2.8 camera at ISO 100 (derived), the correct shutter runs from about 1/4000 s on snow to 1/250 s under heavy overcast (§4 Table 3). GoPro Labs gives a similar real-world figure: in sun, a GoPro on auto at 24 fps might pick 1/1500 s at ISO 100 [S45]. An ND filter divides the light by its number (ND8 = 3 stops, ND16 = 4, ND32 = 5, ND64 = 6), and filters can be stacked (ND4 + ND8 = ND32) [S25].

**ND needed = (correct shutter speed) ÷ (target shutter speed)**, rounded to the nearest filter. The full table is §4, Table 3. The headline figures at 60 fps: bright sun needs ND8 for 1/240 (90°) or ND16 for 1/120 (180°); snow or sand needs ND16 or ND32; heavy overcast needs no filter at 1/240. These derived values agree, within about half a stop, with practitioners' empirical choices. Oscar Liang's GoPro guidance is ND32 on snow, ND16 on a sunny day, ND8 for cloud or early and late light, and none just after sunset [S25]. His O4 Wide recipe starts with ND16 at 4K60, 1/120 [S24]. Cameras with brighter or adjustable lenses shift the table. Stopping the Osmo Action 6 down to f/4 cuts light by about one stop compared with f/2.8 (derived from the apertures in [S47][S48]). The f/1.9 lenses on the Osmo 360 and Avata 360 are about one stop brighter than f/2.8 (derived from [S52][S57]).

**Base recipe for the O4 Pro (and similar cameras).** Use 4K, 4:3, 60 fps, FOV Wide and Recording Stabilisation **off** if you will use Gyroflow (4:3 keeps more picture for stabilisation to work with) [S21][S7][S11]. Use manual exposure with a fixed shutter. Cap auto ISO low (Oscar Liang suggests a 200 limit in good light). Run Auto white balance first, then lock the value it picks. Set sharpness to −1 and noise reduction to 0. Choose D-Log M only if you will colour-grade, and turn on "Display Assist" so the goggles still show a normal-looking picture [S21]. Never pair an ND filter with auto shutter or auto ISO, because the camera will slow the shutter and raise ISO to compensate [S25]. On DJI, recording settings also set the live view. Oscar Liang notes 30 fps can help in low light but "can increase latency", which makes precise flying harder [S21]. To film with in-camera RockSteady instead, use 16:9; the O4 then records only the Standard (cropped) FOV [S1][S21].

**Scene recipes (Gyroflow-first default; see 3.3 for the 180° alternative).** Fly only where it is lawful (see the destination atlases and police-order dossiers).
- **Ladakh snow** (bright, high-contrast scenes). Light is about one stop above normal bright sun [S60]. Use 60 fps at 1/240 with ND16, or 1/120 with ND32 (§4 Table 3; Oscar Liang uses ND32 on snow [S25]). Aim the exposure meter at roughly −1 to +1 [S24]. D-Log M helps hold snow highlights and dark rock in the same frame if you will grade [S2][S48]. Cold limits: O4 units are rated down to −10 °C, and Osmo Action, Nano and 360 cameras down to −20 °C [S1][S47][S51][S52]. Battery warming and condensation are covered in flying-environment-india.
- **The Thar** (bright sand, heat). "Light sand" is also one stop above bright sun [S60], so use the same ND as snow. The bigger issue is heat. O4 units are rated only to 40 °C. DJI advises extra cooling once the ambient temperature "significantly exceeds 25 °C", and an overheating unit stops recording in flight [S1][S2][S3]. The naked O4 Pro gave an overheat warning after 40 s and shut down at 2 min on a bench with no airflow, against 2 min to warning for the stock unit, which did not shut down [S33]. Fly in the cooler golden hours and keep air units in shade between packs. In golden hour, light drops quickly, so step down to ND8 or no filter [S25][S60]. A filter on the lens also protects it from sand [S25][S39].
- **Kerala backwaters** (humid, hazy light, water, greenery). "Weak hazy sun" is about one stop below bright sun [S60]: ND4 at 1/240 or ND8 at 1/120. A CPL filter cuts glare off water and boosts colour, but it is "best suited for static or slow-moving shots". FPV cameras usually take only one filter, so ND normally takes priority [S39]. Choose filters with hydrophobic coatings for mist and spray [S25].
- **Monsoon overcast.** Cloudy bright is about two stops, and heavy overcast about three stops, below bright sun [S60]. That makes 1/240 at ISO 100 roughly correct with **no ND** (derived). For 1/120 add ND2–ND4; Oscar Liang's GoPro practice is ND8 on cloudy days [S25]. When light falls further, allow ISO 400–1600 rather than a shutter slower than 1/(2 × fps) [S26]. Wet-weather flying is covered in flying-environment-india and flight-safety-checklists.
- **Dusk, festivals and lit monuments** (only where night flying is lawful). India's mains supply is 50 Hz [S61]. Kodak advises exposures long enough to average out the brightness and colour swings within one AC cycle: 1/60 s or longer under fluorescent lamps, a figure written for 60 Hz supplies [S60]. The direct 50 Hz equivalent is 1/50 s. 1/100 s is also commonly used, because lamps flicker at twice the mains frequency (derived physics, not from a cited source). Alternatively, let the camera's anti-flicker handle it. The HERO13 has de-flicker controls [S46], and the Action 6's colour-temperature sensor helps it "detect and refrain light flickering" [S48]. Remove the ND just after sunset [S25].

**Colour.** For beginners the default is Normal (no grading needed). D-Log M is a flat, low-contrast profile that gives more room in post but needs grading [S48][S21]. The GoPro equivalents are Flat or GP-Log with a LUT, and 10-bit on the HERO11 and later [S26][S41]. DJI states the O4 Pro records 10-bit D-Log M [S5][S2]. Oscar Liang's launch review said 10-bit was not available [S22]; see §7. The O4 Lite and O4 Wide have no D-Log M [S1]. Grading itself belongs to editing-colour-music.

### 3.3 ND with a 180° shutter, or fast shutter for Gyroflow: what does the evidence say?

**The conflict.** The filmmaking "180° rule" sets the shutter to 1/(2 × frame rate), for example 1/120 at 60 fps. It gives each frame natural motion blur, and Oscar Liang's ND guide teaches it as the cinematic default [S25]. Every stabiliser, however, works by moving frames after they are captured. Blur caused by shake stays "in the original direction" while the stabilised frame moves differently. The result is a smeared, juddering look, and Gyroflow says this "also applies to the internal Hypersmooth stabilization" [S10].

**Evidence:**
1. *Gyroflow (the tool's own docs):* the 180° rule "doesn't work when using any kind of digital stabilization". It suits physically stabilised cameras (gimbal, crane, slider) or FPV flown "very smoothly" where stabilisation only fixes minor movement. "Using 90° or even 45° shutter will be much better choice" [S10].
2. *GoPro (manufacturer):* "Stabilization benefits from a smaller shutter angle." GoPro Labs offers a maximum-shutter-angle control and suggests 45° for good stabilisation [S45]. GoPro also sells "Smart Motion Blur ND Filter" packs for the HERO13 [S41], so it supports both approaches.
3. *DJI (manufacturer):* RockSteady 3.0 works partly "by increasing the shutter speed" [S48]. In-camera EIS therefore prefers fast shutters by design.
4. *Practitioner (Tier B):* Oscar Liang's settings guides still use 180° with ND for Gyroflow, ReelSteady and O4 recording [S21][S26][S27], and in 2022 he wrote "I use reelsteady all the time, no problem with ND filters" [S25]. His ND guide now adds that 180° can cause "excessive blur" in shaky FPV. He says 90° or 45° gives "better post-stabilization results", and sums up: 180° for "slow, relaxed cruising", 90° for "more rapid and shaky shots" [S25].
5. *Mechanism, quantified (derived for teaching).* An O4 Pro 4K 4:3 frame spreads its ≈155° FOV over ≈4,800 pixels on the diagonal, so roughly 30 px per degree [S1]. This is rough: it assumes the 155° figure is diagonal, and the lens is a fisheye. A 100°/s wobble from prop wash during a 1/120 s exposure moves the image ≈0.8°, a smear of about 25 px. At 1/480 the smear is about 6 px. A deliberate 20°/s cinematic pan at 1/120 smears about 5 px, but in the direction of the motion, so it still looks natural. Blur from intended motion looks right; blur from shake ruins stabilised footage.

**Resolution (what to teach).** It is a dial, not a fight:
- **Default for most scenic FPV (Gyroflow or RockSteady): 90°**, i.e. 1/240 at 60 fps or 1/200 at 50 fps. That means ND8 in bright sun, ND16 on snow or sand, and none under heavy overcast (§4 Table 3).
- **180° (ND16–ND32 in sun)** only for smooth cruising on a well-tuned quad with a soft-mounted camera, with light stabilisation and no horizon lock.
- **45° or faster** for prop-wash-heavy flying, hard-mounted or affected O4 Pro cameras, or heavy stabilisation.
- **Motion blur can be added afterwards.** Gyroflow recommends adding blur after stabilisation in the editor (ReelSmart Motion Blur, DaVinci Resolve, After Effects' Pixel Motion Blur) [S10]. DJI Studio offers motion blur on Apple-silicon Macs [S53]. The editing techniques belong to editing-colour-music.
- **Whatever the angle, fix the shutter manually.** An ND filter with auto exposure makes the camera choose a slower shutter and a higher ISO [S25].

### 3.4 How do RockSteady, HyperSmooth and Gyroflow differ, and when do they fail?

| | DJI RockSteady (O4 series, Osmo Action) | GoPro HyperSmooth | Gyroflow (free, GPL-3.0) |
|---|---|---|---|
| When | In camera, while recording | In camera, while recording | Afterwards, on a PC or phone [S15][S20] |
| How | EIS: crops the edges, uses faster shutter speeds [S48] | EIS with gyro; HyperSmooth 6.0 on the HERO13 [S41] | Uses the gyro data recorded in the file plus a lens profile; adjustable smoothing, horizon lock and rolling-shutter correction [S28][S7] |
| Horizon lock | O4: none. Osmo Action: HorizonBalancing and HorizonSteady (360°), ≤60 fps, 16:9 [S47][S48] | 360° Horizon Lock on Mission 1 Pro and MAX2 [S43][S44] | Lock horizon, plus 1.7.0's "Automatic lock" that leans into banked turns [S8] |
| Cost of using it | O4 records only the Standard (cropped) FOV with RockSteady on [S1] | "Boost" or "Auto" modes "may crop the image a bit too much" for FPV [S26] | Render time on a computer; on DJI cameras, EIS off and Wide FOV are mandatory [S7] |
| Can it be redone later? | No; it is baked in | Yes, on HERO8 and later: Gyroflow can work with HyperSmooth-on footage [S11] | Yes; the original stays untouched |

**When they fail.**
- *Motion blur* from slow shutters, low light or auto exposure: all three [S10][S45].
- *Vibration or IMU resonance.* DJI explains that ESCs default to 24 kHz PWM while the camera IMU runs at about 24–30 kHz. Resonance between the two corrupts the IMU data, so stabilised video shakes while the live view looks fine. The fix is 48 or 96 kHz PWM and softer mounting. The light O4 Lite needs softer damping than the O4 Pro [S2][S3]. Gyroflow gives the same advice, plus checking for a loose lens, a good tune and a low-ESR capacitor [S7].
- *Rolling-shutter "jello" visible even in the live view* means prop vibration is reaching the camera through the frame. Software cannot fully undo it; fix the hardware [S3]. Gyroflow's low-pass filter (not below 30 Hz) or Optical correction "Per row" can reduce it [S7][S9].
- *Bad gyro data.* The GoPro HERO5 and HERO7 are unusable on FPV because of gyro noise [S11]. Some 2026 O4 Pro units are affected too (3.5) [S7].
- *Sync and frame problems.* RunCam cameras drop or duplicate frames, which makes sync "a pain" [S14]. Oscar Liang found the Thumb 2 only "okay" in Gyroflow [S34].
- *No lens profile.* Gyroflow needs one, and Optical correction needs a "valid" one [S8][S28].
- *Large files.* DJI and GoPro split recordings at 4 GB, so the parts must be merged first; Gyroflow does this [S7][S11][S21].
- *Freestyle with horizon lock* can look wrong, so Oscar Liang usually leaves it off [S28].
- *360° stitched video.* Gyroflow cannot stabilise it; use the 360° maker's software [S13].

### 3.5 What is the O4 Pro gyro issue, and how is affected footage rescued?

**What changed.** O4 Air Unit Pro units built in 2026 started using a different gyro chip: the 1469D (ICM-40609-D) instead of the MP66. That is the same chip as in the O4 Lite [S6][S7]; the O4 Wide uses it too [S23]. Gyroflow describes the effect: under motor vibration the gyro "reports motion that didn't happen", and in violent shaking it can report "only part of the real rotation for seconds at a time" [S7]. One community tool measured single-frame spikes of up to 1.8° and roll jitter of about 0.1° against about 0.01° in the actual image (Tier C) [S64]. The symptom is footage that looks fine raw and in the goggles but judders once stabilised, in RockSteady and in Gyroflow alike [S6][S7].

**Which units.** Oscar Liang says units "produced or released after February" (2026) are at higher risk, but the new chip "does not automatically mean" problems. He has flown a Feb 2026 new-gyro unit with clean results, and other owners report no issue [S6]. You can read the production date from the serial: after the "9F2K" prefix, the next three characters are year (N = 2025, P = 2026), month (1–9, then A–C for Oct–Dec) and day [S6]. Commenters decode the day letter inconsistently, so rely on year and month. Owners have also reported the new chip in units from Dec 2025 and Jan 2026 (Tier C) [S6]. A 1 Nov 2026 update mentions leaks of a further I5686 gyro version, possibly in units built from July 2026, untested [S6]. DJI's release notes up to O4 Pro firmware v01.00.07.00 (2 Jul 2026) mention no fix [S4]. A commenter quotes a DJI reply saying the new IMU improves "precision, noise suppression, and temperature drift" and that units from the earlier batch are no longer available for replacement (Tier C, unverified) [S6].

**Rescue workflow (as of 27 Nov 2026).**
1. **Record correctly**: EIS off, FOV Wide, 48 kHz or higher ESC PWM, and a fast shutter (3.3) [S7][S2]. Footage recorded with RockSteady on has the jitter baked in. Gyroflow 1.7.0 lists "DJI with RockSteady" among the cases its new algorithm helps, but that is untested here [S8].
2. **Update Gyroflow to the latest release**: 1.7.1 (20 Nov 2026). Optical correction arrived in 1.7.0 (7 Nov 2026), and 1.7.1 fixes a horizon-lock drift bug in it [S8][S20][S66].
3. In **Motion data**, enable **Optical correction** and click **Analyze**; only the trim range is analysed [S9]. Choose **Tracking**: KLT (corners) for detailed scenes, or DIS (dense flow) for weak detail such as sky, water or fog. DIS is slower and loses fast motion more easily. Choose **Correction**: "Per row" also removes jello [S9].
4. If the gyro data is wrong for long stretches, raise **Strength**. If it is beyond repair, tick **Ignore motion data from the file** to measure all motion from the image [S7][S9].
5. Open the **tracked points editor** and delete points on things that move on their own: water, people, vehicles, propellers in view. Otherwise they "pull the stabilization with them" [S9].
6. Gyroflow's own caution: it is "still not perfect, but the results are pretty good". Gyroflow also says tools that only filter the gyro data "aren't robust enough" [S7].

**Older workarounds and hardware fixes.** Before 1.7.0, owners tried integration method "Complementary" and a 5 Hz low-pass filter [S6]. Since 1.7.0, VQF is the default for every clip and a VQF drift bug has been fixed [S8][S9]. Community repair tools rewrite the gyro track (Tier C) [S64]. Flywoo sells a replacement O4 Pro camera module with the MP66 gyro. Fitting it is a DIY job and may show a "camera calibration error" in the goggles [S6]. Owners have returned units, and one US buyer paid about US$100 because his unit was bought abroad (Tier C) [S6]. The sources disagree on soft-mounting. Gyroflow says it "doesn't help here" [S7]. Oscar Liang found well-designed soft mounts made his new-gyro unit fine [S6]. An IntoFPV thread treats soft-mounting as possibly necessary but unproven [S63].

### 3.6 What does 360 capture demand (stitching, reframing, storage, laptop)?

**How it works.** A 360° camera has two fisheye lenses, each covering more than 180°. Software stitches the overlap and uses it to "erase" a thin selfie stick in line with the stitch [S53]. Stitching needs subjects at least **0.75 m** from the camera; closer objects can produce "unnatural stitching or anomalies" [S53][S55]. *Inference for drones:* a quad's arms and props sit well within 0.75 m of the lenses. A 360° camera bolted to a normal FPV quad therefore cannot reliably make the drone vanish. Native 360° drones are designed around this; in the A1's goggles "the drone's body is automatically erased" [S29]. Oscar Liang's only 360°-on-FPV guide dates from 2020 [S31].

**Options:**
- *A 360° camera on a quad.* DJI Osmo 360 or 360 II (183 g, 8K) [S52][S55]; GoPro MAX2 ("true 8K", 10-bit, up to 300 Mbps with GoPro Labs) [S44]; Insta360 X-series (specs not verified this session, §10; Gyroflow lists the X1–X6 as unsupported for stabilisation [S12]). These need a 5–7-inch or larger micro-class build.
- *A native 360° drone.* Antigravity A1: 249 g or 290 g, 8K30, 5.2K60 [S29]. DJI Avata 360: ≈455 g, 8K60, 180 Mbps, a single-lens 4K60 mode, D-Log M, 42 GB internal storage [S57][S58]. Whether and how either can be obtained in India belongs to goggle-drones-and-dji-route. Antigravity's own India page currently says "not yet available in your region" [S59].

**Reframing.** You record everything and choose the "camera angle" afterwards with keyframes: DJI Studio or Mimo, Antigravity Studio (free), or GoPro Quik [S29][S44][S53]. DJI provides reframe plug-ins for Premiere Pro, and since 2026 for DaVinci Resolve; Resolve footage must first be pre-processed in DJI Studio [S54]. The main cost is **resolution**. Each lens spreads its pixels over 180°, so reframed 8K footage is "not true 4K", typically ≈2.7K or even 1080p depending on zoom [S29][S30]. For "pure cinematic image quality", conventional camera drones still win [S30]. Stabilisation for 360° comes from the maker's export, for example DJI's stabilisation choice when exporting panoramic video [S52]. Gyroflow 1.7.0 reads these cameras' motion data but cannot stabilise stitched 360° video [S13].

**Storage.** 8K 360° runs at 170–220 Mbps, or about 77–99 GB per hour (§4 Table 2). DJI's own figure, 42 GB ≈ 30 min on the Avata 360, confirms the arithmetic [S52][S55][S57][S58]. The A1 records to its goggles' 30 GB [S29].

**Laptop or phone.** For DJI Studio on Windows, DJI recommends a 13th-gen Core i7/i9 or Ryzen 7000, RTX 3060 12 GB or RX 6600 8 GB, ≥16 GB RAM; or any Apple M1 or newer Mac on macOS 11+ [S54]. Some features are Mac-only. Motion blur needs an Apple M-series Mac (or iPhone 14+ in Mimo) [S53]. Some slow-motion modes need Apple silicon [S56]. Phone editing of 8K Action 6 files in Mimo is limited to the iPhone 15 Pro and later [S47]. A laptop without a discrete GPU or Apple silicon falls well below this recommendation, so expect slow 8K 360° work. This is an inference from DJI's recommendation, not a measured benchmark.

### 3.7 Storage needed per hour of footage

**Formula.** GB per hour = bitrate (Mbps) × 3,600 ÷ 8 ÷ 1,000 = **Mbps × 0.45**. Measured O4 Pro bitrates by mode: 4K60 130, 4K50 120, 4K30 90, 2.7K60 100, 1080p120 80, 1080p60 50, 1080p30 25 Mbps [S21]. 4K60 on the O4 Pro therefore fills ≈58.5 GB per hour and 4K30 ≈40.5 GB. Full table: §4 Table 2.

**Trip example (derived).** Six flying days × six packs × about 4 min of recording is 144 min, or 2.4 h. At 4K60 on an O4 Pro that is ≈140 GB. Keeping one backup copy (good practice; the workflow belongs to editing-colour-music) doubles it to ≈280 GB. Add ≈100 GB for each hour of 8K 360° footage.

**Cards.** For 4K use at least U3/V30; for 8K use V60 [S38]. DJI recommends V30 cards for the O4 Pro and its Osmo cameras [S1][S47][S52]. V30 guarantees 30 MB/s, which is 240 Mbps. That covers the O4 Pro (≈16 MB/s), but GoPro's 240 Mbps Mission 1 sits right at the limit (derived). The O4 Pro's 4 GB of built-in memory holds only about 4 minutes, so a microSD card is mandatory [S1]. Files split at 4 GB, which is about 4 min at 130 Mbps [S21]. Buy from known vendors to avoid fake cards [S38]. Format the card in the air unit [S21]. Removing the card or cutting power while recording corrupts the file [S3].

### 3.8 Processing hardware for Gyroflow (laptop or phone)

Gyroflow runs on Windows 10 64-bit (1809+), macOS 10.15+, Linux, Android 8+ and iOS 14+ [S15][S8]. It is open-source (GPL-3.0) [S20]. Export speed depends on the GPU's hardware video encoder. Computers from before about 2016 may lack H.265/HEVC encoding [S16]. NVIDIA supports HEVC from the GTX 900 series and 10-bit HEVC from the GTX 10 series [S18]. Intel Quick Sync is absent on "F" CPUs; H.265 is limited to 4K on 6th–10th-gen Core and reaches 8K from 11th gen [S17]. Apple M1 or newer is recommended on Mac [S19]. A mid-range laptop with any of these encoders handles 4K Gyroflow exports. 8K 360° work is the demanding case (3.6).

## 4. Data tables

**Table 1 — Recording options compared (manufacturer data unless noted; Nov 2026)**

| Option | Weight | Sensor / aperture | Max video | Max bitrate | Stabilisation | Gyroflow | Rated temp. | Verified price |
|---|---|---|---|---|---|---|---|---|
| DJI O4 Air Unit Pro (onboard) | ≈32 g + 2 × 2.1 g antennas | 1/1.3-inch, f/2.8, 155° | 4K120 (16:9), 4K60 (4:3) | 130 Mbps | RockSteady 3.0+ (Standard FOV only) | Yes, EIS off + Wide [S7] | −10 to 40 °C | US$229 at launch [S22] |
| Naked O4 Pro (third-party kit) | ≈18.9 g | as above | as above | as above | as above | as above | overheats faster [S33] | ≈US$260 DIY [S33] |
| DJI O4 Wide (onboard, Jun 2026) | ≈13.3 g + 0.75 g antenna | 1/2-inch, f/2.8, 159° | 4K60 | 100 Mbps | RockSteady 3.0+ | Yes [S23] | −10 to 40 °C | not found |
| DJI O4 Lite (onboard) | 8.2 g | 1/2-inch, f/2.8, 117.6° | 4K60 | 100 Mbps | RockSteady 3.0+ | Yes [S7] | −10 to 40 °C | ≈US$170 incl. wide lens [S33] |
| GoPro HERO13 Black | 159 g | f/2.5 [S27] | 5.3K60, 4K120 | not published on GoPro pages opened; Labs: High ≈100 Mbps, up to 200 [S46] | HyperSmooth 6.0 | Yes, even with HyperSmooth on [S11] | not found | not found |
| GoPro HERO (small 4K model) | 86 g | — | 4K | — | — | not verified | — | not found |
| GoPro Mission 1 series (2026) | 197–207 g | 1-inch, f/2.8 | 8K60, 4K120 | 240 Mbps | HyperSmooth (+360° Horizon Lock on Pro) | not verified | −20 to 45 °C | not found |
| DJI Osmo Action 6 | 149 g | 1/1.1-inch, f/2.0–4.0 | 8K30, 4K120 | 120 Mbps | RockSteady 3.0/3.0+, HorizonBalancing, HorizonSteady | Yes [S7] | −20 to 45 °C | not found |
| DJI Osmo Action 5 Pro | 146 g | 1/1.3-inch, f/2.8 | 4K120 | 120 Mbps | RockSteady 3.0/3.0+ | Yes [S7] | −20 to 45 °C | not found |
| DJI Osmo Nano | 52 g (camera) | 1/1.3-inch, f/2.8, 143° | 4K120 | 120 Mbps | RockSteady | Yes [S7] | −20 to 45 °C | not found |
| RunCam Thumb 2 | 27.8 g | — | 4K60 | 100 Mbps | onboard EIS | Yes, sync is tricky [S14][S34] | — | US$99 [S34] |
| DJI Osmo 360 / 360 II | 183 g | 1/1.1-inch ×2, f/1.9 | 8K50 / 8K60 360° | 170 / 220 Mbps | RockSteady, HorizonSteady; chosen at export | Motion data only [S7] | −20 to 45 °C | not found |
| GoPro MAX2 | not found | 2 sensors | "true 8K" 360° | up to 300 Mbps via Labs | Max HyperSmooth + 360° Horizon Lock | not verified | — | not found |
| Antigravity A1 (360° drone) | 249 g / 290 g | — | 8K30, 5.2K60 360° | not found | in app | Motion data only [S13] | — | not found; not sold in India [S59] |
| DJI Avata 360 (360° drone) | ≈455 g | 2 × 1/1.1-inch, f/1.9 | 8K60 360°; 4K60 single-lens | 180 Mbps | in app / Studio | Motion data only [S7] | −10 to 40 °C | £409 / €459 drone-only [S58] |

Sources for rows without an inline citation: [S1][S2][S4][S35][S41][S42][S43][S44][S47][S50][S51][S52][S55][S57].

**Table 2 — Storage per hour (GB/h = Mbps × 0.45)**

| Camera and mode | Bitrate (Mbps) | GB per hour | Built-in storage → minutes at that bitrate |
|---|---|---|---|
| O4 Pro 4K60 / 4K30 / 1080p60 | 130 / 90 / 50 [S21] | 58.5 / 40.5 / 22.5 | 4 GB → ≈4 min at 130 [S1] |
| O4 Lite or O4 Wide (max) | 100 [S1] | 45 | 23 GB → ≈31 min |
| Osmo Action 5 Pro / 6, Osmo Nano (max) | 120 [S47][S50][S51] | 54 | Action 6: 50 GB → ≈56 min |
| GoPro HERO High bitrate (Labs typical) / Labs maximum | ≈100 / 200 [S46] | ≈45 / 90 | — |
| GoPro Mission 1 (max) | 240 [S43] | 108 | — |
| RunCam Thumb 2 (max) | 100 [S34] | 45 | — |
| Osmo 360 / Osmo 360 II (max) | 170 / 220 [S52][S55] | 76.5 / 99 | 105 GB → ≈82 / ≈64 min |
| Avata 360 (max) | 180 [S57] | 81 | 42 GB → ≈31 min (DJI: "30 minutes" [S58]) |

**Table 3 — ND filter needed at ISO 100, f/2.8 (derived from Kodak's daylight table [S60]; rounded to the nearest ND)**

| Light (Kodak category) | Correct shutter at f/2.8 | 1/480 (45° @ 60 fps) | 1/240 (90° @ 60) | 1/200 (90° @ 50) | 1/120 (180° @ 60) | 1/100 (180° @ 50) | 1/60 (180° @ 30) |
|---|---|---|---|---|---|---|---|
| Sun on light sand or snow | ≈1/4000 | ND8 | ND16 | ND16–32 | ND32 | ND32–64 | ND64 |
| Bright sun, distinct shadows | ≈1/2000 | ND4 | ND8 | ND8–16 | ND16 | ND16 | ND32 |
| Weak hazy sun | ≈1/1000 | ND2 | ND4 | ND4–8 | ND8 | ND8–16 | ND16 |
| Cloudy bright | ≈1/500 | none | ND2 | ND2–4 | ND4 | ND4–8 | ND8 |
| Heavy overcast or open shade | ≈1/250 | none (ISO 200) | none | none | ND2 | ND2–4 | ND4 |

*For an f/1.9 lens add one ND step; for the Action 6 at f/4 remove one step. Kodak's figures apply from 2 h after sunrise to 2 h before sunset [S60]. Always confirm with the exposure meter or histogram [S24].*

**Table 4 — Scene recipes (O4 Pro or any action camera in manual mode; Gyroflow-first)**

| Scene | Res / fps | Shutter | ND (start) | ISO | WB | Colour | Notes |
|---|---|---|---|---|---|---|---|
| Ladakh snow, midday | 4K 4:3, 60 | 1/240 (1/120 if smooth) | ND16 (ND32 at 1/120) | 100 | lock ≈5500 K | D-Log M if grading | Cold: O4 rated to −10 °C [S1] |
| Thar dunes, golden hour | 4K 4:3, 60 | 1/240 | ND8 → none as the sun sets | 100 → up to 400 | lock | Normal | Heat: O4 rated to 40 °C; shade between packs [S2] |
| Kerala backwaters, hazy | 4K 4:3, 60 | 1/240 | ND4 (CPL only for slow shots) | 100 | lock | Normal | Use DIS tracking over water in Optical correction [S9] |
| Monsoon overcast | 4K 4:3, 60 (30 in poor light) | 1/240 | none | 100 → 400–1600 | lock | Normal | 30 fps raises O4 live latency [S21] |
| Dusk or lit monuments (lawful only) | 4K, 50 | 1/100 or 1/50 | none | as needed | lock | Normal | 50 Hz mains → 1/50 s (or 1/100 s) avoids flicker [S61][S60] |
| Smooth "cinematic" cruise | 4K 4:3, 60 | 1/120 | ND16 (sun) | 100 | lock | either | Soft-mounted, well-tuned quad only [S10][S25] |

**Table 5 — Weight-class arithmetic (Rule 5: all-up weight including payload ≤250 g = nano [S62])**

| Set-up | Recording-related mass | Typical all-up | Class |
|---|---|---|---|
| 1.6-inch with O4 Lite [S37] | 8.2 g | 84 g | nano |
| Same + RunCam Thumb 2 | +27.8 g [S34] | ≈112 g | nano |
| Sub-250 3–3.5-inch with O4 Pro; naked O4 Pro saves ≈14 g [S33] | 32 g + 4.2 g antennas | depends on the build | nano only if it stays ≤250 g with the heaviest pack and any ND |
| Any quad + 146–159 g action camera | 146–159 g | >250 g in practice [S27] | micro |
| 5–7-inch + Osmo 360 | 183 g | >250 g | micro |
| Antigravity A1 | built in | 249 g / 290 g [S29] | nano / micro by battery |

## 5. India-specific notes

- **Light.** Indian scenic locations span the extremes of Kodak's table, from snow and sand (one stop above bright sun) to monsoon overcast (three stops below) [S60]. Oscar Liang says a set of ND8, ND16 and ND32 covers most needs [S25]. At the 90° default, an ND4 also helps on hazy days (§4 Table 3). In monsoon overcast, use none.
- **50 Hz lighting.** Mains is 50 Hz [S61]. Under artificial light, use a 1/50 s (or 1/100 s) shutter (derived from [S60]). Shooting at 50 fps makes 1/100 s a natural 180° choice.
- **Heat.** O4 units are rated only to 40 °C and want extra cooling above about 25 °C [S1][S2]. Osmo Action, Nano and 360 cameras are rated to 45 °C [S47][S51][S52]. Naked air units overheat faster [S33]. Seasonal temperatures belong to flying-environment-india.
- **Cold and altitude.** O4 units are rated down to −10 °C and Osmo cameras down to −20 °C [S1][S47]. Altitude effects belong to flying-environment-india.
- **Legal weight.** Every accessory counts towards the 250 g line [S62]. Where you may fly at all depends on zones and on district or police orders; check the destination and police-order dossiers before planning any shot.
- **Availability.** DJI air units need activation with a DJI account [S3]. The O4 Wide is not sold or serviced in the US, so a friend in the US cannot easily buy one [S2]. Antigravity's India page says the A1 is "not yet available" [S59].
- **₹ prices.** None were verified this session (§10).
- **Laptops.** Check the laptop before buying or travelling with it. Intel "F"-series CPUs have no Quick Sync video encoder, so Gyroflow exports are slower [S17]. A laptop without a discrete GPU or Apple silicon falls well below DJI's 8K 360° recommendation (RTX 3060 class or Apple M1) [S54]. Gyroflow also runs on Android and iOS, a fallback for phone-only learners [S15].

## 6. Misconceptions & beginner pitfalls

- **"ND filters are always cinematic."** → They help only when you can fly smoothly. With stabilisation and shaky flight they cause smeared, juddering footage [S10][S25].
- **"Gyroflow fixes anything."** → It cannot remove motion blur [S10]. It cannot stabilise 360° video [S13]. On DJI cameras it needs EIS off and Wide FOV [S7].
- **"My O4 Pro footage judders, so my quad is broken."** → If raw and goggle footage are clean, check whether you have a 2026 new-gyro unit, and try Gyroflow 1.7.0 Optical correction [S6][S7].
- **"Soft-mounting will fix Gyrogate."** → Sources disagree [S6][S7].
- **"A 360° camera on my quad makes the drone vanish."** → Objects closer than 0.75 m stitch badly [S53].
- **"8K 360° gives 8K footage."** → Reframed detail is about 2.7K–1080p [S29][S30].
- **"Weight class only counts the drone."** → Rule 5 counts payload, so the camera, ND filter and battery all count [S62].
- **"Auto exposure works fine with ND."** → The camera will raise ISO and slow the shutter [S25].
- **"30 fps is always better for low light on DJI."** → It also raises live-view latency [S21].
- **"The O4 Pro's built-in memory is enough."** → 4 GB holds about 4 minutes [S1].

## 7. Uncertainty, disagreements, fast-changing items

- **Gyroflow 1.7.0** came out on 7 Nov 2026; 1.7.1 followed on 20 Nov 2026 [S66]. Version numbers move fast, so check the releases page. Its claims, including "fixes all O4 issues", come from the project itself; independent tests are pending [S8].
- **Soft-mounting** and Gyrogate: the sources conflict [S6][S7][S63].
- **Production dates.** Day-letter decoding is inconsistent, units from Dec 2025 and Jan 2026 are reported affected, and the I5686 gyro version is unconfirmed [S6].
- **10-bit on the O4 Pro.** DJI says yes [S5][S2]. Oscar Liang's Jan 2025 launch review said no, possibly reflecting launch firmware [S22].
- **Avata 360 weight.** Oscar Liang's pre-launch figure was ≈400 g; DJI's spec says ≈455 g [S30][S57].
- **HERO13 bitrate** was not published on the GoPro pages opened. GoPro Labs says the High bitrate setting is "normally" around 100 Mb/s [S46].
- **Kodak table baseline.** Kodak's colour-negative figures were cross-checked against practitioner ND choices only to within about half a stop [S60][S25].
- **The 180° vs fast-shutter question** is partly taste. The 90° default is a judgment based on the evidence above.
- **Fast-changing:** DJI firmware, Gyroflow, the 2026 GoPro and DJI line-ups, and prices.

## 8. Teaching hooks

- **"Sunglasses for the camera."** Oscar Liang's analogy for ND filters [S39]. Pair it with a stop ladder: each ND step halves the light.
- **ND calculator widget.** Inputs: light category (from Kodak's table), aperture, fps and shutter angle. Output: the ND number. Formulas: correct t = N² ÷ 2^EV; ND = correct-t-denominator ÷ target-t-denominator (§4 Table 3).
- **Smear calculator.** Blur in pixels ≈ wobble rate (°/s) × exposure time (s) × ≈30 px per degree. Toggle "stabilised" to show blur that no longer matches the motion.
- **Storage planner.** GB = Mbps × 0.45 × hours, with a "one backup" toggle.
- **Weight-class slider.** Drag on a camera, ND filter and battery, and watch the 250 g line.
- **Flight-time effect.** Ideal momentum theory gives hover power ∝ weight^1.5. Flag this for checking with the physics dossiers before teaching it.
- **Gyrogate flowchart.** Raw OK? → Serial date? → Gyroflow 1.7 Optical correction → Strength → Ignore motion data → module swap or return.
- **360 reframe demo.** One 8K 360° clip reframed three ways, with the pixel count shown at each zoom.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Common Filming Tips & Issues — Gyroflow docs | https://docs.gyroflow.xyz/app/getting-started/common-filming-tips-and-issues | docs | current Nov 2026 | beginner | EXCELLENT | Clear explanation of the shutter and motion-blur problem | Short; GoPro-centric example |
| R2 | DJI page incl. "Gyrogate" — Gyroflow docs | https://docs.gyroflow.xyz/app/getting-started/supported-cameras/dji | docs | updated for 1.7.0 | intermediate | EXCELLENT | Required DJI settings, vibration fixes, the 2026 gyro issue and the rescue path | Assumes Gyroflow basics |
| R3 | Input Data / Optical correction — Gyroflow docs | https://docs.gyroflow.xyz/app/advanced-usage/input-data | docs | 1.7.0 | deep | GOOD | Every Optical correction option | Technical; no screenshots of results |
| R4 | Gyroflow v1.7.0 release notes — GitHub | https://github.com/gyroflow/gyroflow/releases/tag/v1.7.0 | docs | 2026-11-07 | deep | GOOD | What changed in Nov 2026 | Project's own claims |
| R5 | How to Use Gyroflow — Oscar Liang | https://oscarliang.com/gyroflow/ | article | 2025-07 (v1.6.1) | beginner | GOOD (OUTDATED for 1.7) | Step-by-step workflow | No Optical correction; no shutter advice |
| R6 | New Gyro in DJI O4 Pro… — Oscar Liang | https://oscarliang.com/dji-o4-pro-gyro-stabilization-issue/ | article | 2026-05, upd. 2026-11 | intermediate | GOOD | Symptoms, serial decoding, workarounds | Pre-dates the 1.7.0 rescue; comments are anecdotal |
| R7 | DJI O4 Pro setup & best settings — Oscar Liang | https://oscarliang.com/how-to-setup-dji-o4-pro/ | article | 2025-01, upd. 2026-08 | beginner | GOOD | Recording recipes, bitrate table, vibration tips | Uses 180° with ND. Also has a section on unlocking higher transmit power ("FCC mode"), which the author says to use only where legal; its legality in India belongs to india-wireless-wpc, so never link it without that warning |
| R8 | How to use ND Filters on FPV Drones — Oscar Liang | https://oscarliang.com/nd-filter-fpv/ | article | 2018/2022, links 2026 | beginner | GOOD | ND basics, stacking, 180° vs 90° | GoPro-centric |
| R9 | GoPro on FPV drones – settings — Oscar Liang | https://oscarliang.com/gopro-settings-fpv/ | article | 2025-01 | beginner | GOOD | GoPro recipes for HyperSmooth vs Gyroflow | Pre-Mission 1 |
| R10 | Osmo Action 6 vs HERO13 — Oscar Liang | https://oscarliang.com/dji-osmo-action-6/ | review | 2026-07 | beginner | GOOD | Which action camera, weights, settings | Silent on stabilisation and heat |
| R11 | Maximum Shutter Angle — GoPro Labs | https://gopro.github.io/labs/control/maxshut/ | docs | 2026-10 | intermediate | GOOD | Manufacturer view on shutter angle and stabilisation | Labs firmware only |
| R12 | DJI O4 FAQ (EIS usage notice) — DJI | https://www.dji.com/global/o4-air-unit/faq | docs | current | intermediate | GOOD | Why RockSteady shakes (24 kHz PWM), heat | Terse |
| R13 | Antigravity A1 review — Oscar Liang | https://oscarliang.com/antigravity-a1/ | review | 2025-12 | beginner | GOOD | What 360° reframing really yields | Not India-relevant for buying |
| R14 | DJI Avata 360 vs A1 — Oscar Liang | https://oscarliang.com/dji-avata-360/ | article | 2026-03 | beginner | GOOD (weight outdated) | 360° vs normal quality trade-off | Says ≈400 g; DJI spec is ≈455 g |
| R15 | Best 360 Camera for FPV — Oscar Liang | https://oscarliang.com/360-camera-fpv/ | article | 2020-06 | — | OUTDATED | — | All cameras obsolete |
| R16 | Naked GoPro Hero 6 — Oscar Liang | https://oscarliang.com/naked-gopro/ | article | 2020-06 | — | OUTDATED | Historical | — |
| R17 | Best action cameras for FPV — Oscar Liang | https://oscarliang.com/action-camera/ | article | 2024 | beginner | OUTDATED | Older weights | No O4 Pro or Action 6 |
| R18 | UV, CPL and ND filters — Oscar Liang | https://oscarliang.com/uv-cpl-nd-filters/ | article | 2025-05 | beginner | GOOD | When a CPL helps (water) | Brief |
| R19 | SD cards for FPV — Oscar Liang | https://oscarliang.com/sd-cards-fpv/ | article | 2022 | beginner | GOOD (dated) | V30 / V60 guidance | Old brand list |
| R20 | DJI Osmo 360 downloads (DJI Studio specs) — DJI | https://www.dji.com/global/360/downloads | docs | 2026-11 | — | GOOD reference | Laptop needs for 360° | Not a tutorial |

**Verdict.** Existing material is good enough to **link** for the Gyroflow workflow and the 2026 O4 Pro rescue (R1–R4, with R5 for the basic steps), for camera-specific settings (R7, R9, R10) and for ND basics (R8). It is not good enough for a beginner in India in four areas, so we must **build** them: an India light-recipe guide (none exists); one evidence-based explainer on 180° versus 90° shutter, because the existing sources conflict; a 2026 primer on 360° capture, as the only FPV guide dates from 2020; and a planner for storage, weight class and ₹ costs. Video tutorials were not assessed in this session (§10).

## 10. Open questions

- **₹ prices** for the O4 Pro, O4 Wide, HERO13, Action 6, Osmo 360 and ND sets. Indian retailer and GoPro India prices were inaccessible to automated fetching, and the web-search budget was exhausted. Hand to india-prices-taxes-landed-cost.
- **Insta360 X5 / X6** specs: insta360.com blocked access.
- **Specs not found this session:** GoPro MAX2 weight; GoPro Mission 1 launch date; HERO13 bitrate; Osmo 360 II launch date.
- **Independent tests** of Gyroflow 1.7.0 Optical correction on Gyrogate footage.
- **The I5686 O4 Pro gyro version**: leaks only, and its performance is unknown.
- **The exact day code** in O4 Pro serial numbers.
- **India availability** of the O4 Wide and Avata 360 (belongs to fpv-video-systems-2026 and goggle-drones-and-dji-route).
- **Insta360 Studio** system requirements.
- **Naked (de-housed) HERO11–13 kits**: current availability, weights and prices in 2025–2026, including in India.
- **Video tutorials** (Joshua Bardwell and others) were not reviewed.

## 11. Sources

```
[S1] DJI O4 Air Unit Series — Specs — DJI — https://www.dji.com/global/o4-air-unit/specs
     Published/updated: undated (live Nov 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: weights, sensors, FOV, bitrates, storage, temperature range and EIS limits for the O4 Pro, Wide and Lite.
[S2] DJI O4 Air Unit Series — FAQ — DJI — https://www.dji.com/global/o4-air-unit/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 3-inch+ positioning; 10-bit D-Log M; Avata 2 ND filters fit; cooling above 25 °C; 24 kHz PWM resonance; O4 Wide not sold in the US.
[S3] DJI O4 Air Unit Series User Manual v1.0 — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/UM/DJI_O4_Air_Unit_Series_User_Manual_v1.0_en.pdf
     Published/updated: © 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: in-flight overheat ends recording; goggles record live view; EIS usage notice; activation with a DJI account.
[S4] DJI O4 Air Unit Series Release Notes — DJI — https://terra-1-g.djicdn.com/6189933d30024fc1b331bffe4fe41837/o4-air-unit/RN/20260702/DJI_O4_Air_Unit_Series_Release_Notes_en.pdf
     Published/updated: 2026-07-02 · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Pro v01.00.07.00 "Fixed some minor bugs"; no gyro fix listed.
[S5] DJI O4 Air Unit Series product page — DJI — https://www.dji.com/global/o4-air-unit
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Pro "supports … 10-bit D-Log M color mode".
[S6] New Gyro in DJI O4 Pro Air Unit Might Be Causing Image Stabilization Issues — Oscar Liang — https://oscarliang.com/dji-o4-pro-gyro-stabilization-issue/
     Published/updated: 2026-05-13 / 2026-11-05 (in-text update 1 Nov 2026) · Accessed: 2026-11-15 · Tier: B (comments: C)
     Supports: MP66→1469D change, symptoms, serial decoding, workarounds, I5686 leak, quoted DJI reply.
[S7] DJI — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/supported-cameras/dji
     Published/updated: undated, covers 1.7.0 · Accessed: 2026-11-15 · Tier: A
     Supports: EIS off + Wide required; vibration fixes; "Gyrogate"; soft mounting "doesn't help"; Optical correction rescue.
[S8] Release v1.7.0 — Gyroflow (GitHub) — https://github.com/gyroflow/gyroflow/releases/tag/v1.7.0
     Published/updated: 2026-11-07 · Accessed: 2026-11-15 · Tier: A
     Supports: Optical stabilization "fixes all O4 issues…"; valid lens profile required; VQF for all clips; automatic horizon lock.
[S9] Input Data — Gyroflow documentation — https://docs.gyroflow.xyz/app/advanced-usage/input-data
     Published/updated: undated (1.7.0) · Accessed: 2026-11-15 · Tier: A
     Supports: Optical correction options (KLT/DIS, Per row, Strength, Ignore motion data), tracked-points editor.
[S10] Common Filming Tips & Issues — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/common-filming-tips-and-issues
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 180° rule "doesn't work" with digital stabilisation; 90° or 45° better; add blur in post.
[S11] GoPro — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/supported-cameras/gopro
     Published/updated: undated (1.7.0) · Accessed: 2026-11-15 · Tier: A
     Supports: HyperSmooth supported since HERO8; HERO5/7 bad on FPV; 4 GB splits.
[S12] Insta360 — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/supported-cameras/insta360
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Insta360 360° cameras (X1–X6, A1) not supported for stabilisation.
[S13] 360° Cameras — Gyroflow documentation — https://docs.gyroflow.xyz/app/advanced-usage/360-cameras
     Published/updated: undated (1.7.0) · Accessed: 2026-11-15 · Tier: A
     Supports: reads X5/A1/Osmo 360/Avata 360 motion data; stitched 360° stabilisation unsupported.
[S14] RunCam — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/supported-cameras/runcam
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: dropped or duplicated frames make sync hard; 45°–90° shutter advice.
[S15] Installation — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/installation
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Windows 10 64-bit, macOS 10.15+, Android 8, iOS 14 minimums.
[S16] FAQ — Gyroflow documentation — https://docs.gyroflow.xyz/app/getting-started/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: pre-2016 computers may lack HEVC encoding; DJI and Insta360 log gyro at 1000 Hz.
[S17] Intel — Gyroflow hardware acceleration — https://docs.gyroflow.xyz/app/hardware-acceleration/intel
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: no Quick Sync on "F" CPUs; HEVC 4K on 6th–10th gen, 8K from 11th gen.
[S18] NVIDIA — Gyroflow hardware acceleration — https://docs.gyroflow.xyz/app/hardware-acceleration/nvidia
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: HEVC since GTX 900; 10-bit HEVC since GTX 10.
[S19] Apple — Gyroflow hardware acceleration — https://docs.gyroflow.xyz/app/hardware-acceleration/apple-macos
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Apple Silicon recommended.
[S20] gyroflow/gyroflow repository and releases — GitHub — https://github.com/gyroflow/gyroflow/releases
     Published/updated: 1.6.3 on 2025-09-04; 1.7.0 on 2026-11-07 · Accessed: 2026-11-15 · Tier: A
     Supports: release dates; licence GPL-3.0.
[S21] How to set up DJI O4 Pro (best settings) — Oscar Liang — https://oscarliang.com/how-to-setup-dji-o4-pro/
     Published/updated: 2025-01-28 / 2026-08-02 · Accessed: 2026-11-15 · Tier: B
     Supports: bitrate per mode; Gyroflow settings (4:3, Wide, stabilisation off); HD recipe; 30 fps latency note; 4 GB splits.
[S22] DJI O4 Air Unit Pro review — Oscar Liang — https://oscarliang.com/dji-o4-air-unit-pro/
     Published/updated: 2025-01-09 · Accessed: 2026-11-15 · Tier: B
     Supports: US$229; "can absolutely replace a GoPro"; 10-bit not available (at launch).
[S23] DJI O4 Wide Air Unit review — Oscar Liang — https://oscarliang.com/dji-o4-wide-air-unit/
     Published/updated: 2026-07-24 · Accessed: 2026-11-15 · Tier: B
     Supports: ≈13.6 g measured; same sensor and 1469D gyro as O4 Lite; Gyroflow "worked well".
[S24] ND Filters for DJI O4 Wide from RunCam & Flywoo — Oscar Liang — https://oscarliang.com/nd-filter-dji-o4-wide-runcam-flywoo/
     Published/updated: 2026-08-26 · Accessed: 2026-11-15 · Tier: B
     Supports: 4K60, 1/120, ISO 100, ND16 start, meter −1 to +1; filters 0.32–0.45 g; US$15.99 / US$29.99.
[S25] How to use ND Filters on FPV Drones — Oscar Liang — https://oscarliang.com/nd-filter-fpv/
     Published/updated: 2018-04, upd. 2022-12, links 2026-08; modified 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: ND32 snow / ND16 sun / ND8 cloud; stacking; avoid auto with ND; 90° for shaky shots.
[S26] How To Use GoPro on FPV Drones — Oscar Liang — https://oscarliang.com/gopro-settings-fpv/
     Published/updated: 2025-01-07 · Accessed: 2026-11-15 · Tier: B
     Supports: GoPro settings for HyperSmooth vs Gyroflow; ISO caps; Boost may over-crop.
[S27] DJI Osmo Action 6 vs GoPro Hero 13 Black — Oscar Liang — https://oscarliang.com/dji-osmo-action-6/
     Published/updated: 2026-07-08 · Accessed: 2026-11-15 · Tier: B
     Supports: weights ≈150 / 155 / 145 g; HERO13 f/2.5; verdict; ≥3.5-inch, 5-inch recommended.
[S28] How to Use Gyroflow — Oscar Liang — https://oscarliang.com/gyroflow/
     Published/updated: 2025-07-14 (v1.6.1) · Accessed: 2026-11-15 · Tier: B
     Supports: workflow; horizon lock off for freestyle.
[S29] Review: Antigravity A1 — Oscar Liang — https://oscarliang.com/antigravity-a1/
     Published/updated: 2025-12-11 · Accessed: 2026-11-15 · Tier: B
     Supports: 249 / 290 g; 8K30 / 5.2K60; reframed ≈2.7K–1080p; body erased in goggles; 30 GB goggles.
[S30] DJI Avata 360 vs Antigravity A1 — Oscar Liang — https://oscarliang.com/dji-avata-360/
     Published/updated: 2026-03-17 · Accessed: 2026-11-15 · Tier: B
     Supports: "not true 4K when reframed"; cinematic quality trade-off; ≈400 g (pre-launch).
[S31] The Best 360 Camera for FPV Drone — Oscar Liang — https://oscarliang.com/360-camera-fpv/
     Published/updated: 2020-06-18 · Accessed: 2026-11-15 · Tier: B
     Supports: only 360°-on-FPV guide found; outdated.
[S32] Guide: Naked GoPro Hero 6 for Cinewhoop — Oscar Liang — https://oscarliang.com/naked-gopro/
     Published/updated: 2020-06-06 · Accessed: 2026-11-15 · Tier: B
     Supports: de-housing history (117 g→17 g), fragility; outdated.
[S33] WalleFPV Naked O4 Pro — Oscar Liang — https://oscarliang.com/wallefpv-naked-o4-pro/
     Published/updated: 2026-04-04 · Accessed: 2026-11-15 · Tier: B
     Supports: 32.54 → 18.85 g; overheat test; voids warranty; ≈US$260 and ≈US$170 prices.
[S34] RunCam Thumb 2 review — Oscar Liang — https://oscarliang.com/runcam-thumb-2/
     Published/updated: 2024-10-19 · Accessed: 2026-11-15 · Tier: B
     Supports: 27.8 g; US$99; 4K60 100 Mbps; Gyroflow "okay"; for analog micros.
[S35] DJI Osmo Nano review — Oscar Liang — https://oscarliang.com/dji-osmo-nano/
     Published/updated: 2025-10-01 · Accessed: 2026-11-15 · Tier: B
     Supports: "rivals" O4 Pro; warm in high-bitrate mode.
[S36] Best action cameras for FPV — Oscar Liang — https://oscarliang.com/action-camera/
     Published/updated: 2024-06-10 (edits to Sep 2024) · Accessed: 2026-11-15 · Tier: B
     Supports: 3.5-inch can carry a GoPro but "like a tank".
[S37] Best Cinewhoops in 2026 — Oscar Liang — https://oscarliang.com/cinewhoop/
     Published/updated: 2026-10-25 · Accessed: 2026-11-15 · Tier: B
     Supports: 1.6-inch "struggles" with O4 Pro; 84 g with O4 Lite; 2.5–3-inch carry action cameras.
[S38] SD cards for FPV — Oscar Liang — https://oscarliang.com/sd-cards-fpv/
     Published/updated: 2022-11-04 (Dec 2022) · Accessed: 2026-11-15 · Tier: B
     Supports: U3/V30 for 4K, V60 for 8K; avoid unknown vendors.
[S39] UV, CPL and ND filters — Oscar Liang — https://oscarliang.com/uv-cpl-nd-filters/
     Published/updated: 2025-05-15 · Accessed: 2026-11-15 · Tier: B
     Supports: CPL cuts water glare, best for slow shots; ND priority; filters as lens protection.
[S40] BetaFPV ND Filters for DJI O4 Pro — Oscar Liang — https://oscarliang.com/betafpv-nd-filters-dji-o4-pro/
     Published/updated: 2025-05-30 · Accessed: 2026-11-15 · Tier: B
     Supports: US$19.99 set; black corners cropped by stabilisation.
[S41] HERO13 Black — GoPro India — https://gopro.com/en/in/shop/cameras/learn/hero13black/CHDHX-131-master.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: HyperSmooth 6.0; Smart Motion Blur ND 4-pack; GP-Log and 10-bit; hydrophobic lens.
[S42] Cameras (incl. comparison) — GoPro India — https://gopro.com/en/in/shop/cameras
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: HERO13 159 g; Mission 1 207 g; HERO 86 g; 2026 line-up.
[S43] MISSION 1 Pro — GoPro India — https://gopro.com/en/in/shop/cameras/buy/mission-1-pro/CHDHW-011-master.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 1-inch, 8K60, 240 Mbps, f/2.8, 197–207 g, −20 to 45 °C.
[S44] MAX2 — GoPro India — https://gopro.com/en/in/shop/cameras/learn/max2/CHDHZ-311-master.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: true 8K 360°, 10-bit, 300 Mbps via Labs, reframing in Quik.
[S45] Maximum Shutter Angle — GoPro Labs — https://gopro.github.io/labs/control/maxshut/
     Published/updated: 2026-10-23 (repo commit) · Accessed: 2026-11-15 · Tier: A
     Supports: "Stabilization benefits from a smaller shutter angle"; 45° suggestion; sunny ≈1/1500.
[S46] Technical controls — GoPro Labs — https://gopro.github.io/labs/control/tech/
     Published/updated: 2026-09-06 (repo commit) · Accessed: 2026-11-15 · Tier: A
     Supports: High bitrate "normally … around 100Mb/s", up to 200; HERO13 de-flicker controls.
[S47] Osmo Action 6 — Specs — DJI — https://www.dji.com/global/osmo-action-6/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 149 g, f/2.0–4.0, 120 Mbps, 50 GB, −20 to 45 °C, 8K limits.
[S48] Osmo Action 6 — FAQ — DJI — https://www.dji.com/global/osmo-action-6/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: RockSteady "by increasing the shutter speed"; HorizonSteady 360°; D-Log M; anti-flicker sensor.
[S49] Osmo Action 6 — Downloads — DJI — https://www.dji.com/global/osmo-action-6/downloads
     Published/updated: documents dated 2025-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: launch timing (Nov 2025).
[S50] Osmo Action 5 Pro — Specs — DJI — https://www.dji.com/global/osmo-action-5-pro/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 146 g, 1/1.3-inch, f/2.8, 120 Mbps.
[S51] Osmo Nano — Specs — DJI — https://www.dji.com/global/nano/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: camera 52 g, dock 72 g, 120 Mbps, −20 to 45 °C.
[S52] Osmo 360 — Specs — DJI — https://www.dji.com/global/360/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 183 g, f/1.9, 8K 360° to 50 fps, 170 Mbps, 105 GB usable, ≥75 cm stitching.
[S53] Osmo 360 — FAQ — DJI — https://www.dji.com/global/360/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: invisible selfie stick via overlap; 0.75 m safe stitching; motion blur Mac-only.
[S54] Osmo 360 — Downloads — DJI — https://www.dji.com/global/360/downloads
     Published/updated: DJI Studio v1.2.30 dated 2026-11-02 · Accessed: 2026-11-15 · Tier: A
     Supports: DJI Studio recommended hardware; Reframe plug-ins for Premiere and Resolve.
[S55] Osmo 360 II — Specs — DJI — https://www.dji.com/global/360-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 183 g; 8K60; 220 Mbps; 128 GB.
[S56] Osmo 360 II — FAQ — DJI — https://www.dji.com/global/360-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: some slow-motion features only on Apple-silicon Macs.
[S57] DJI Avata 360 — Specs — DJI — https://www.dji.com/global/avata-360/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈455 g; 8K60; 180 Mbps; 42 GB; −10 to 40 °C; f/1.9.
[S58] DJI Avata 360 Sets New Standards for Immersive 360° FPV Flying — DJI (Mynewsdesk) — https://www.mynewsdesk.com/uk/dji/pressreleases/dji-avata-360-sets-new-standards-for-immersive-360-fpv-flying-3440013
     Published/updated: 2026-03-26 · Accessed: 2026-11-15 · Tier: A
     Supports: "30 minutes of 360° video in 8K"; £409 / €459; reframing in DJI Fly / Studio.
[S59] Antigravity A1 (India page) — Antigravity — https://www.antigravity.tech/in/drone/antigravity-a1-global
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "This product is not yet available in your region"; 249 g claim.
[S60] KODAK PROFESSIONAL EKTAR 100 Film, Technical Data E-4046 — Kodak Alaris — https://www.kodakprofessional.com/sites/default/files/2025-07/e4046.pdf
     Published/updated: 2025-01 · Accessed: 2026-11-15 · Tier: A
     Supports: daylight exposure table (f/16, f/11, f/8, f/5.6, f/4 at 1/125, ISO 100); 2-hour window; AC-cycle note.
[S61] SP 30:2011 National Electrical Code — Bureau of Indian Standards — https://law.resource.org/pub/in/bis/S05/is.sp.30.2011.pdf
     Published/updated: 2011 · Accessed: 2026-11-15 · Tier: A
     Supports: "The standard system frequency shall in [sic] 50 Hz."
[S62] Drone Rules, 2021 (G.S.R. 589(E)) — Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 5: nano ≤250 g by "maximum all-up weight including payload"; micro >250 g–2 kg.
[S63] PSA: DJI O4 Air Unit Pro Gyro / Stabilisation Issues (2026 Production Units) — IntoFPV forum — https://intofpv.com/t-psa-dji-o4-air-unit-pro-gyro-stabilisation-issues-2026-production-units
     Published/updated: 2026-05-12 · Accessed: 2026-11-15 · Tier: C
     Supports: community PSA; soft-mounting suggested but unproven.
[S64] DJIFix — parhipov (GitHub) — https://github.com/parhipov/DJIFix
     Published/updated: 2026-09-15 / 2026-10-19 · Accessed: 2026-11-15 · Tier: C
     Supports: measured spikes up to 1.8° and roll jitter ≈0.1° in 2026 O4 Pro telemetry (community analysis).

[S65] Draft Civil Drone (Promotion and Regulation) Bill, 2025 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-09/Draft%20Civil%20Drone%20(Promotion%20and%20Regulation)%20Bill%202025.pdf
     Published/updated: 2025-09 (file dated 2025-12-01) · Accessed: 2026-11-27 · Tier: A (draft only; nano-exemption removal is from Tier B legal commentary, not confirmed in the text)
     Supports: a draft Bill exists; no evidence found that it is law.
[S66] Gyroflow v1.7.1 release (GitHub API) — Gyroflow — https://api.github.com/repos/gyroflow/gyroflow/releases/latest
     Published/updated: 2026-11-20 · Accessed: 2026-11-27 · Tier: A
     Supports: 1.7.1 is the latest release; fixes horizon drift with horizon lock in FPV-type clips (1.7.0 regression).
```

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Gyroflow 1.7.0 is the version to use | outdated | 1.7.1 released 20 Nov 2026; fixes horizon-lock drift in FPV clips. Text updated in summary, K11, 3.5, 7 | [S66] |
| Nano drone is ≤250 g all-up weight including payload (India) | confirmed | Rule 5 text re-read. Added UNCERTAIN note on the 2025 draft Bill, which may drop nano exemptions | [S62][S65] |
| O4 Pro: 32 g, 1/1.3-inch, f/2.8, 155°, 4K120 (16:9), 130 Mbps, 4 GB + microSD 512 GB, −10 to 40 °C | confirmed | none | [S1] |
| O4 Wide 13.3 g, 1/2-inch, 159°, 100 Mbps, 23 GB, no SD; O4 Lite 8.2/9.2 g, 117.6° | confirmed | none | [S1] |
| No DJI firmware fix for the O4 Pro gyro issue | confirmed | DJI download page still lists 2 Jul 2026 release notes as newest on 27 Nov | [S4] |
| Gyro chip 1469D vs MP66; EIS off + Wide FOV needed; soft mounting does not help | confirmed | none | [S7] |
| Gyroflow 1.7.0 date, Optical correction, "fixes all O4 issues" (project claim) | confirmed | Still a project claim, untested independently | [S8] |
| Gyrogate affected units, Nov 2026 I5686 leak | confirmed | Oscar Liang page still shows same text and 1 Nov update | [S6] |
| HERO13 Black 159 g; Mission 1 207 g; HERO 86 g | confirmed | none | [S42] |
| Osmo Action 6: 149 g, 1/1.1-inch, f/2.0–4.0, 120 Mbps, 50 GB usable, −20 to 45 °C | confirmed | none | [S47] |
| Osmo 360: 183 g, 8K up to 50 fps, 170 Mbps; Osmo 360 II: 183 g, 8K up to 60 fps, 220 Mbps | confirmed | none | [S52][S55] |
| Avata 360: ≈455 g, 180 Mbps, 42 GB | confirmed | none | [S57] |
| Antigravity A1 249 g; India page "not yet available" | confirmed | Re-checked 27 Nov, still says not available in your region | [S59] |
| Storage ≈58.5 GB/h at 130 Mbps | confirmed | Arithmetic and bitrate rechecked | [S1] |
| ₹ prices and India availability of DJI units | uncertain | Not verified this pass; stays an open question (section 10) | none |
