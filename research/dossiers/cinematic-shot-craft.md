# Cinematic FPV shot craft: shots, smooth flying, scouting and one-take planning

- **Topic ID:** cinematic-shot-craft
- **Part:** J. The scenic dream: places, travel and filming
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** medium

## 1. Beginner summary

Cinematic FPV is less about tricks than about **smoothness**: steady speed, small and gentle stick
movements, a camera angle that suits your speed, good light, and a planned line that shows something
worth seeing. The classic shots are the reveal, orbit, dive, ridge surf, chase, fly-through, top-down
and one-take tour. They are built from a few basic skills you can practise cheaply in a simulator.

Beginners can get real cinematic results from gentle shots: slow push-ins, rising reveals, wide orbits
of a tree or rock, and top-downs over empty ground. Fly them on a GPS "goggle drone" in its
stabilised Normal mode, or on a small whoop or cinewhoop. Dives, ridge surfing, fast chases and close
fly-throughs need **Acro** (manual) flying and many hours of practice.

Smooth footage comes from settings and habits:

- **Settings:** a softer stick centre (lower centre sensitivity and more expo), a throttle curve
  flattened around hover, and the same rates every time you fly.
- **Habits:** coordinated roll-and-yaw turns, and never stopping abruptly.

Camera tilt must match speed: about 10–20° for slow cinewhoop work, more when faster.

In India, the warm low-sun light lasts only about half an hour after sunrise and before sunset.
Northern winters bring fog and smog. Scenic spots are crowded and often legally restricted:
monuments, temples, parks, city-wide police bans. Plan like a professional: check the law and the
DigitalSky map, scout on maps and on foot, rehearse in a simulator, then fly the line slowly once
before the real take.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Betaflight's rate guidance by flying style | Racers: about 550–650 °/s maximum. Freestyle: a soft centre with 850–1,200 °/s maximum. "Cinematic flying will be smoother with a flatter center region." Actual rates have been the default since 4.3 (`rates_type = ACTUAL` in 2025.12). The CLI reference cited is for 2025.12; the latest Betaflight release on 27 Nov 2026 is 2026.6.2 (16 Sep 2026, a small bug-fix release) [S58]. | VERIFIED | [S18][S21] | 2026-11 |
| K2 | Expert starting ranges for cinematic Actual rates | Max rate 600–800 °/s; centre sensitivity 50–150; expo 0.6–0.8 (freestyle: 800–1,000 °/s, 100–200, 0.5–0.7) | PROBABLE | [S6] | 2026-07 |
| K3 | Betaflight 2025.12 added a Hover Point to the throttle curve | `thr_hover` (0–100), next to `thr_mid` and `thr_expo` (0–100) in the rate profile | VERIFIED | [S21][S7] | 2026-11 |
| K4 | Suggested throttle-curve starting point for smooth altitude control | Hover Point = measured hover throttle (e.g. 0.25); Throttle Mid ≈ 0.35; Throttle Expo 0.65. Higher expo gives finer, gentler control for relaxed cinematic flying. | PROBABLE | [S7] | 2026-02 |
| K5 | Betaflight's throttle-limiting options | `throttle_limit_type` OFF / SCALE / CLIP and `throttle_limit_percent` 25–100 %, stored per rate profile. There are 4 rate profiles, switchable in flight. | VERIFIED | [S21][S8][S9] | 2026-11 |
| K6 | Feedforward and cinematic smoothness | Betaflight's feedforward guide says feedforward "isn't great for cinematic HD". It recommends heavier RC smoothing and averaging for long-range and cinematic quads. The text dates from Betaflight 4.2 and uses old parameter names. | VERIFIED (older text) | [S19][S21] | 2026-11 |
| K7 | Recommended FPV camera uptilt | Beginners 10–15°; freestyle 20–35°; cinewhoops about 10–20° (slightly more for a wide-angle GoPro). Cinematic: match the angle to the planned speed. | PROBABLE | [S2][S3] | 2026-10 |
| K8 | The physics of tilt in steady, level flight | tan θ = D ÷ W, where drag D = ½·ρ·v²·Cd·A. The horizon sits level in the frame when the camera uptilt ≈ θ. | VERIFIED (physics; derived) | [S52][S53] | stable |
| K9 | Betaflight Angle mode caps tilt | `angle_limit` defaults to 60° (range 10–80°), so there are no flips and no vertical dives | VERIFIED | [S21][S11] | 2026-11 |
| K10 | DJI Avata 2 speed by mode | Horizontal: Normal 8 m/s, Sport 16 m/s, Manual 27 m/s (19 m/s in the EU). Climb and descent: 6 m/s (Normal), 9 m/s (Sport). About 377 g. | VERIFIED | [S24] | 2026-11 |
| K11 | DJI Avata 2 camera gimbal | Single-axis tilt, controllable from −85° to +80°. Held level relative to the horizon in Normal and Sport; locked to the body in Manual. | VERIFIED | [S24][S26] | 2026-11 |
| K12 | DJI's own filming advice for the Avata 2 | Record in Normal mode; make test flights to set routes and preview scenes; avoid crowds; do not fly over densely populated areas | VERIFIED | [S26] | 2025-01 |
| K13 | Avata 2 braking distances | At least 10 m when climbing or descending in Normal or Sport; at least 30 m in Sport (windless) | VERIFIED | [S26] | 2025-01 |
| K14 | Avata 2 "Easy ACRO" | Slide, 180° drift, flip/roll, and a power loop with fixed radius and speed. Motion controller only. Unavailable in Sport mode, below 25 % battery, below 1.5 m, or in wind over 10 m/s. Cannot be enabled while recording. | VERIFIED | [S26] | 2025-01 |
| K15 | Avata 2 Manual-mode limits | May become unstable above 3,000 m altitude, above 13 m/s, or in wind over 7.9 m/s. With the FPV Remote Controller 3, maximum attitude is restricted at first; later "Gain and Expo" can be adjusted. | VERIFIED | [S26][S27] | 2026-03 |
| K16 | DJI Neo 2 features for shots | 151 g. Cine, Normal and Sport modes (Normal 8 m/s, Sport 12 m/s; Cine climbs and descends at 0.5 m/s). 2-axis gimbal, tilt −90° to +70°. Automated shot modes (Dronie, Rocket, Circle; Boomerang among the QuickShots) and Cruise Control. | VERIFIED | [S28][S29] | 2025-12 |
| K17 | Altitude and temperature ratings for Himalayan shots | Neo 2: maximum takeoff altitude 2,000 m. Avata 2: 5,000 m. Both are rated −10 to 40 °C. | VERIFIED | [S24][S28] | 2026-11 |
| K18 | How professionals filmed the 2026 Winter Olympics | About 25 FPV drones were used. 5-inch quads (600–800 g, over 180 km/h) chased skiers; a 243 g micro quad (up to 140 km/h) followed luge; cinewhoops carried broadcast cameras. | PROBABLE (reported) | [S4] | 2026-02 |
| K19 | Expert-rated best simulator for cinematic practice | TRYP FPV (Oscar Liang). It has 5 maps scanned from real places and a Scenario mode with chase targets (wingsuits, motorcycles). | VERIFIED (features) / PROBABLE (ranking) | [S16][S31] | 2026-11 |
| K20 | Other simulators with tools for rehearsing cinematic lines | Uncrashed: follow moving vehicles, an editor with Steam Workshop sharing, and replay export; an Office map and whoops were added on 21 Oct 2026. The Zone: shutter and ND motion blur (18 Oct 2026); replay export (8 Nov 2026). Liftoff: 5 wind presets (10 Feb 2026). Mountain Surfer: mountain winds (29 Sep 2026). | VERIFIED | [S32][S33][S35][S36][S38] | 2026-11 |
| K21 | FlowState is a racing simulator, not a cinematic one | Its developer calls it a "true FPV Drone Racing simulator" and says HD visuals are not the goal. This contradicts the "cinematic-focused" label in one expert table. | VERIFIED | [S37][S16] | 2026-11 |
| K22 | Indian rules that apply to every shot | Green-zone ceiling of 400 ft (120 m); a DigitalSky check before every flight (Rule 21); no flying that endangers "any person or property" (Rule 26) | VERIFIED | [S39] | 2026-11 |
| K23 | India's dangerous-flying offence | Wilfully flying so as to cause danger: up to 2 years' imprisonment, a fine of up to ₹1 crore, or both (Bharatiya Vayuyan Adhiniyam, s.26) | VERIFIED | [S40] | 2026-11 |
| K24 | Protected monuments and parks | ASI (a document titled "Draft" Do's and Don'ts, PDF dated 19 Aug 2026): flying drones at protected monuments without prior written permission is "strictly prohibited". Forest filming terms: no use of aircraft and no filming between sunset and sunrise. | VERIFIED | [S43][S44] | 2026-11 |
| K25 | Lead time for aerial-filming permission | Apply at least 2 months before the shoot (India Cine Hub states this for airport and aerial-filming permission; drone filming itself is applied for through DigitalSky) | VERIFIED | [S45] | 2026-11 |
| K26 | Mumbai city-wide drone ban in force on 15 Nov 2026 | No drone flying anywhere in the Brihanmumbai Police Commissionerate from 14 Nov to 13 Dec 2026 without written permission from the DCP (Operations) | VERIFIED | [S46] | 2026-11 |
| K27 | A dawn landmark shoot ended in seizure | India Gate, 2 Oct 2026, about 7:40 am: drone seized and an FIR filed under BNS s.223(a) for breaching a police order; the tourist said he was unaware | PROBABLE (one Tier B) | [S47] | 2026-10 |
| K28 | Wedding and private-event drones were seized | Bareilly police seized 250 drones used at weddings and private events (Aug 2025) and now require prior written permission even for private events | PROBABLE (one Tier B) | [S48] | 2025-08 |
| K29 | North Indian winter fog | The north Indian plains are "one of the most fog-prone areas in the world". Episodic fog/smog spells last 10–30 days, with visibility below 200 m for 12–15 hours through night and morning. | VERIFIED | [S50] | 2021 SOP |
| K30 | The low-sun ("golden") window is short at Indian latitudes | The sun climbs from 0° to 6° in about 24–34 min at 8–34° N, against 39–55 min in London. The noon sun is about 80–86° high in Mumbai, Chennai and Delhi in June. | PROBABLE (derived) | [S51] + calculation in §3.8 | stable |

## 3. Detailed findings

### 3.1 What makes FPV footage look "cinematic"? (context for every key question)

Oscar Liang describes cinematic FPV as polished, smooth and immersive. It differs from freestyle
because the shot flows from one element to the next instead of showing off acrobatics. The goal is
to imitate traditional camera moves using the FPV drone's agility, with small stick inputs and no
rapid flips, rolls or sharp turns [S1]. In practice, six ingredients make footage look cinematic.

1. **Smooth motion.** This comes from settings (rates, expo, throttle curve) and from technique
   (small inputs, coordinated turns, no abrupt stops) [S1][S6][S7][S13]. See §3.4.
2. **A planned line.** The line should reach the most interesting features quickly, because
   "attention spans are short", and it should avoid signal blind spots and hazards [S1]. See §3.6.
3. **Proximity and parallax.** Fly close to trees, buildings and terrain. Flying low over the ground
   or water creates a sense of speed and makes the scene feel larger [S1].
4. **A subject.** A person or car, filmed with permission, adds story [S1].
5. **Light.** Golden hour gives soft, warm light, long shadows and fewer harsh reflections [S1]. Low
   sunlight travels a longer path through the air, which scatters blue light away and leaves warm
   colours [S51]. See §3.8.
6. **Camera settings and post-production** (motion blur, ND filters, flat profiles, grading,
   sound) [S1]. These are owned by `hd-cameras-and-stabilisation` and `editing-colour-music`.

**Composition, in FPV terms.** Only the points supported by sources opened this session are listed
here. General film rules such as the rule of thirds are left to the teachers.

- **Keep the horizon where you mean it.** Match uptilt to speed, or let a gimbal hold the horizon
  [S2][S26].
- **Give the shot a subject and a payoff.** Put the best feature early and do not wander [S1].
- **Use near objects for depth and speed.** Flying close to and past foreground objects, or low over
  ground and water, creates parallax and a sense of scale [S1].
- **Light from behind or to the side.** Shooting into the sun makes haze look worse [S49].
- **Keep propellers out of the frame.** Professional builds sometimes mount motors upside down
  partly for this reason [S4]. Uncrashed now shows "props in view" at their real positions, so you
  can check this in rehearsal [S33].

**Match the drone to the job.** Cinewhoops (drones with prop guards) suit flying close to people and
indoors. 5-inch quads suit open spaces, fast subjects and wide landscapes [S1][S3].

Small can still be cinematic: Oscar Liang filmed with a modified Pavo20 cinewhoop weighing 76 g
without its battery, on stock tune and rates [S56].

The DJI Avata 2 is convenient and has a tiltable camera. But 5-inch quads win for dives, wind and
fast chases. The Avata 2 tops out near 100 km/h, struggles in winds above about 30 km/h, and its
built-in prop guards make free-fall dives wobble [S5].

Professionals choose a different drone class for each shot. At the 2026 Winter Olympics, 5-inch
quads chased skiers, a 243 g micro quad followed luge riders, and cinewhoops carried broadcast
cameras. The pilots flew with DJI goggles, but the TV picture came from a separate broadcast camera
and transmitter [S4].

360° camera drones such as the DJI Avata 360 record the whole sphere. You can reframe in editing, so
one flight yields several camera angles [S17]. This changes shot craft, but 360 capture belongs to
`hd-cameras-and-stabilisation`.

### 3.2 Which shots suit a beginner, and which carry legal or safety flags (over people, roads, monuments)?

The full catalogue is in **Table 4.1**, and the beginner ladder is in **Table 4.2**. The skill
levels are this dossier's own scale:

- **B (Beginner):** can hover, fly forward and turn smoothly at a constant height.
- **I (Improver):** passes the orbit and figure-8 drills in both directions, and can make controlled
  descents.
- **A (Advanced):** fluent Acro, including flips, split-S, gaps and clean pull-outs from dives.
- **E (Expert):** close flying at speed, fast chases, complex one-takes and mountain dives.

**Beginner-suitable shots** are slow and open. They have no people under the flight path and
nothing hard nearby:

- slow push-ins;
- rising and pull-back reveals on a GPS drone;
- wide orbits of a still object;
- top-downs using the gimbal;
- slow, automated tracking of a consenting friend walking in an empty place.

DJI's own manual sets the safety envelope for its automated shots. Do not use QuickShots near
buildings or where GNSS is weak, or with people, animals or obstacles in the path. Do not use them on
fast-moving subjects or subjects in the air [S29]. For the Avata 2, DJI advises avoiding crowds,
trees and water, staying at least 6 m above water, and never flying over densely populated
areas [S26]. Oscar Liang's practice drills likewise say "do not fly close to people" [S12].

**Not beginner shots:** dives, ridge surfing, fast chases, tight fly-throughs, low skims over water,
and one-take tours with people present. They need Acro skill (§3.3), and they carry the heaviest
legal flags.

**Legal flags in India.** This topic only flags; the analysis belongs to the Part B dossiers.

- **People and property.** The Drone Rules contain no specific "over people" rule. But Rule 26
  forbids flying "as to endanger the safety and security of any person or property" [S39].
  Separately, the Bharatiya Vayuyan Adhiniyam makes wilfully dangerous flying punishable by up to
  2 years, ₹1 crore, or both (s.26) [S40]. A rash act endangering life is also an offence under the
  Bharatiya Nyaya Sanhita (BNS) s.125 [S41]. Prop guards make a cinewhoop only "relatively safer"
  near people [S3]; they do not change the law.
- **Roads (chase shots).** The same endangerment rules apply. A moving vehicle also adds the risk of
  the subject's sudden stop. Police orders often cover city roads (see below).
- **Monuments and temples.** The Archaeological Survey of India (ASI) visitor rules say that flying
  drones at protected monuments without prior written permission from the competent authority is
  "strictly prohibited" [S43]. Temple red zones and trust rules: dossier
  `india-protected-places-heritage-wildlife` (in review).
- **Landmarks and cities.** Standing police orders under BNSS s.163 can ban drones citywide.
  Mumbai's order runs from 14 Nov to 13 Dec 2026 across the whole commissionerate, unless the DCP
  (Operations) gives written permission [S46]. At India Gate on 2 Oct 2026, a tourist flying at
  about 7:40 am, golden-hour time, had his drone seized and an FIR filed under BNS s.223(a) for
  breaching a police order of 20 Aug 2026 [S47]. Flying early does not make a landmark legal. More
  orders: dossier `india-police-orders-and-security-areas` (in review).
- **Weddings and private events.** In Aug 2025 Bareilly police seized 250 drones used at weddings and
  private events, and said prior written permission is now needed even for private events [S48].
- **Parks and wildlife.** The Ministry of Environment's standard filming terms say "Use of aircraft
  will not be permitted". They also forbid filming between sunset and sunrise [S44].
- **Privacy.** Under IT Act s.66E, capturing or publishing images of a person's private area without
  consent is punishable by up to 3 years or a ₹2 lakh fine. This applies "regardless of whether that
  person is in a public or private place" [S42]. It matters for top-downs over terraces, bathing
  ghats and beaches.
- **Height.** The green zone ends at 400 ft (120 m) [S39]. Dives and reveals from cliffs or
  rooftops start high. How height is measured over sloping ground: dossier `india-airspace-map-zones`.
- **Visual line of sight (VLOS).** A micro drone (over 250 g) flown without a type certificate relies
  on the "model RPAS" definition, which requires operation "within visual line of sight" [S39].
  Shots that go behind ridges or into buildings, or that are flown on goggles alone, may fall outside
  it. Whether a spotter fixes this is unsettled: dossier `india-fpv-goggles-vlos-legality` (in
  review).
- **Paid shoots** (wedding, real-estate, tourism one-takes) cross into commercial operation: dossier
  `india-commercial-line-and-rpc`.

### 3.3 Which shots work in GPS or Normal mode, which need Angle, and which need Acro?

The word "mode" means several different things (dossier `flight-modes-across-ecosystems`). Here it
means the assistance level while filming.

**GPS / Normal mode (DJI goggle drones).**

*Avata 2.*

- In Normal mode the aircraft "can hover precisely and fly with stability". DJI recommends Normal mode
  for photos and video [S26].
- The gimbal is in attitude-stabilisation mode, so tilt stays fixed relative to the horizon [S26].
  Controllable tilt runs from −85° to +80° [S24]. A **top-down** shot is therefore easiest on a GPS
  drone: point the camera down and climb or slide.
- Speed limits shape the shots: 8 m/s horizontal in Normal, 16 m/s in Sport, and 6 m/s (Normal) or
  9 m/s (Sport) for climbs and descents [S24]. A "dive" in Normal mode is really a camera-down
  descent at no more than 6 m/s.
- Braking needs room: at least 10 m when climbing or descending in Normal or Sport, and at least 30 m
  in Sport [S26].
- The motion controller's Easy ACRO adds pre-programmed flips, rolls, 180° drifts and a power loop
  with fixed radius and speed. It is unavailable in Sport mode, below 25 % battery, below 1.5 m, in
  wind over 10 m/s, and with the FPV Remote Controller 3. It cannot be enabled while recording [S26].
  DJI publishes official tutorial videos for both Easy ACRO and Manual mode (11 Apr 2024) [S30].

*Neo 2.* It adds automated shots:

- automated shot modes: Dronie, Rocket and Circle, plus Boomerang among the QuickShots [S28][S29];
- ActiveTrack, for following a subject at up to 12 m/s [S28];
- Cruise Control, which locks the flight speed to make camera moves smoother [S29];
- a Cine mode that climbs and descends at only 0.5 m/s [S28].

**Betaflight Angle mode** self-levels and limits tilt. The default `angle_limit` is 60° (range
10–80°) [S21], so you cannot flip, roll or point straight down [S11]. This caps top speed and rules
out true dives. On cinewhoops, self-levelling "fights" the pilot and causes wobble. Oscar Liang
prefers Acro. If Angle mode is used, he suggests lowering the angle strength to about 20 [S3].

**Acro (Betaflight) or DJI Manual mode** gives "the smoothest flight once mastered" and "better
control through turns and dives" [S11]. On the Avata 2, Manual mode switches off precise hovering and
auto-braking. The gimbal becomes locked to the body like a classic FPV camera, and you set its angle
with a dial [S26][S15]. Manual mode needs a DJI FPV Remote Controller: the 3 with Goggles 3, or
the 2 with older goggles [S25][S26]. DJI says to practise in simulators first and to fly in "open,
wide, and sparsely populated" places [S27].

**Open-source GPS hold modes.** Betaflight 2025.12 added Altitude Hold and Position Hold [S22]. In
2026.6, stick inputs in Position Hold request a target velocity instead of dropping into Angle mode,
and optical-flow hold works indoors [S23]. These are hold and recovery tools, not cinematic flight
modes. Dossier `gps-failsafe-recovery` owns them.

**The verdict** is in Table 4.3.

- **GPS / Normal works for:** push-ins, rising and pull-back reveals, wide orbits, slow chases with
  ActiveTrack, top-downs and simple routes.
- **Angle works for:** gentle versions of the same shots on whoops and cinewhoops, but never true
  dives or top-downs.
- **Acro / Manual is needed for:** dives, ridge surfing, fast chases, tight gaps and professional
  one-takes.

Whether a scenic learner should learn Angle first or Acro first is contested. Dossier
`rates-stick-modes-angle-vs-acro` presents that debate.

### 3.4 Which rate, expo and throttle settings give smooth footage?

**Rates and expo.** Betaflight's documentation says that cinematic flying "will be smoother with a
flatter center region". It gives racers about 550–650 °/s and freestyle 850–1,200 °/s at full
stick [S18].

Oscar Liang's Actual-rate starting points (updated July 2026) are:

| Style | Max rate | Centre sensitivity | Expo |
|---|---|---|---|
| Cinematic | 600–800 °/s | 50–150 | 0.6–0.8 |
| Freestyle | 800–1,000 °/s | 100–200 | 0.5–0.7 |

Lowering centre sensitivity "allows you to make tiny corrections without jerky movement" [S6]. Use
the same rates on similar quads, because constantly changing them stops muscle memory forming [S6].
Very slow rates are "not always beginner friendly": if the quad responds more slowly than your
hands, coordinating moves gets harder [S6].

Betaflight stores up to 4 rate profiles, each with its own throttle limit, and you can switch between
them in flight [S9][S8]. A separate "cine" profile is therefore possible. But this sits uneasily with
the "don't change your rates" advice (§7). Our suggestion for teachers: keep one base profile; if you
add a cine profile, change only centre sensitivity and expo.

**Throttle.** FPV quads hover at only about 20–30 % throttle, so tiny throttle movements cause climbs
and drops [S8]. There are two Betaflight remedies.

*1. Throttle Mid and Throttle Expo, with the 2025.12 Hover Point* (`thr_mid`, `thr_expo`, `thr_hover`)
[S21]. Oscar Liang's method [S7]:

1. Measure the hover throttle and enter it as the Hover Point (e.g. 0.25).
2. Set Throttle Mid to about 0.35. This puts hover at about 35 % of stick travel.
3. Start Throttle Expo at 0.65.

Higher expo gives "finer, smoother control" and suits relaxed cinematic flying [S7].

*2. Throttle scale* (`throttle_limit_type = SCALE`, e.g. 80 %) [S8][S21]. It reduces top power and
gives more stick resolution, which is useful indoors. CLIP keeps the hover point but cuts off the top
of the throttle range and loses resolution. Motor Output Limit is "not ideal" for slowing a
drone [S8].

The same author's advice changed between June 2025 and February 2026. In June 2025 he preferred
throttle scale for beginners [S8]. In February 2026 he called Mid/Expo the best option, noting that
the new Hover Point makes the curve "more intuitive to use" [S7]. See §7.

**Feedforward and RC smoothing.** Feedforward makes the quad react faster to stick movement.
Betaflight's guide says it is great for racing and aggressive freestyle but "isn't great for
cinematic HD". It recommends heavier RC-link smoothing and input averaging for cinematic quads
[S19]. That guide was written for Betaflight 4.2. The current (2025.12) parameters include
`feedforward_averaging`, `feedforward_smooth_factor`, `feedforward_jitter_factor` and
`rc_smoothing_auto_factor` [S21].

Betaflight's freestyle principles add that a "smoother and looser" quad makes footage look more
organic [S20]. Tuning detail belongs to `troubleshooting-and-tuning-basics`. For beginners: keep the
manufacturer's tune, and change rates and the throttle curve first.

**DJI.** In Normal mode with the motion controller, DJI says to control "the pressure applied on the
accelerator" for smooth movement [S26]. In Manual mode on the FPV Remote Controller 3, attitude is
restricted at first. Once lifted, "Gain and Expo" can be adjusted [S27]. The Neo 2's Cruise Control
and Cine mode do the same smoothing job for nano-class flying [S28][S29].

**Technique matters as much as settings:**

- **Small inputs:** no rapid flips or sharp turns [S1].
- **"Clean lines and flow":** minimise stick input and feel the drone's momentum [S12].
- **Coordinated turns:** yaw combined with roll and pitch [S12]. Betaflight's FPV camera-angle mix
  (`fpv_mix_degrees`, 0–90°) can blend roll into yaw automatically [S21]. Oscar Liang advises
  against it because it is fixed for one speed [S10].
- **No falling into your own propwash:** propwash is the shaking you get when the quad drops into
  the turbulent air from its own propellers. It appears in drops, sharp 180° turns and hard braking.
  Pitch forward slightly while descending [S13].
- **On powerful quads, a higher camera angle makes altitude control smoother,** because more thrust
  points backwards and less points up [S2].
- **Practise with a dummy camera of the same weight,** so the quad feels the same on filming
  day [S1].
- **Avoid wind:** it makes footage shaky and drains batteries [S14].

### 3.5 How should camera uptilt match flying speed?

**Rule.** A quad flies forward by tilting its thrust forward. At a steady speed, the forward tilt θ
satisfies tan θ = D ÷ W: drag divided by weight, from resolving thrust into components [S53]. Drag
is D = ½·ρ·v²·Cd·A [S52]. So the tilt rises steeply with speed (drag goes with v²). The horizon sits
level in your goggles when the camera's uptilt roughly equals θ.

Oscar Liang puts the consequence plainly. If you fly faster than your camera angle allows, the
footage "will mostly show the ground". If you fly slower, you stare at the sky [S2].

**Starting angles** [S2][S3]:

| Use | Camera uptilt |
|---|---|
| Beginners | 10–15° |
| General freestyle | 20–35° (Oscar Liang flies 25–30°) |
| Cinewhoops | about 10–20°, slightly higher for a GoPro because of its wider field of view |
| Cinematic | set for the speed of the planned line, and adjust on location |

Oscar Liang also advises matching a GoPro's tilt to the FPV camera, so that the recording matches
what you saw [S2].

**Why a higher angle can be smoother.** On a light, powerful quad, a low angle means slow, near-level
flight. Then almost all the thrust points down, and small throttle changes cause big climbs. A higher
angle makes the quad fly more tilted, which makes the throttle less sensitive [S2].

**Model numbers (illustrative only).** Table 4.6 runs the drag model for a 650 g 5-inch quad with
*assumed* drag areas (Cd·A) of 0.010–0.020 m². It gives tilts of about 12–23° at 54 km/h,
21–38° at 72 km/h and 31–50° at 90 km/h. These fall within the angles experienced pilots use, but no
measured speed-and-angle pairs were found to test the model, and Cd·A for real quads was not found
in any source. Thinner air in the Himalaya means less drag, so less tilt
at the same speed. At about 3,500 m, the same quad needs roughly 6–8° less tilt at 70–90 km/h, and
the camera would show more sky.

**DJI goggle drones are different.** In Normal and Sport, the gimbal holds the camera level relative
to the horizon whatever the drone's pitch [S26]. Uptilt then becomes a creative choice: tilt it from
the motion controller, the dial, or by moving your head with Head Tracking [S26][S15]. In Manual
mode, the gimbal locks to the body, so speed and angle interact exactly as on a normal FPV quad
[S26]. Oscar Liang highlights that the Avata 2 can change camera angle mid-flight, including while
flying backwards [S5].

**Practise with the same angle you will film with.** Simulators expose camera angle: Uncrashed shows
it in the OSD editor [S33], and The Zone tilts it with the arrow keys [S35]. More in dossier
`simulators`.

### 3.6 How do professionals scout and plan a one-take?

No single source documents a professional one-take workflow end to end (see §10). The following
process is assembled from the primary and expert sources opened. Table 4.9 turns it into a timeline.

1. **Decide the story and the payoff.** Identify the key features of the place and plan a path that
   shows them, because viewers' attention is short [S1]. A subject (person, car, boat, with consent)
   adds story [S1].
2. **Desk check of the law (India).**
   - Check DigitalSky for zones and temporary red zones before every flight (Rule 21) [S39].
   - Check standing police orders, e.g. Mumbai [S46].
   - Check protected places: ASI monuments [S43], parks [S44].
   - Get venue or event permission: weddings and private events in some districts need written
     police permission [S48].
   - For productions: India Cine Hub advises applying for aerial-filming permission at least 2 months
     ahead, via DigitalSky [S45].
3. **Map scouting.** Trace the line on satellite or 3D maps (common practice; no specific mapping
   tool was opened this session). Find a launch point with line of sight and look for "signal blind
   spots" [S1][S14]. Then check:
   - **Wind and terrain:** lee-side rotors, daytime up-slope valley breezes, afternoon convection
     [S49].
   - **Sun direction and timing** (§3.8).
   - **Season:** fog and smog in the northern plains [S50].

   Betaflight 2026.6 adds a Preflight tab showing wind, visibility, the Kp index, the civil-twilight
   window, fog probability and NOTAMs (from FAA, OpenAIP or EUROCONTROL data) [S23]. It does not show
   India's DigitalSky zones, so it never replaces the Rule 21 check.
4. **Site recce on foot.** Before take-off, "carefully inspect the environment for potential blind
   spots" and plan and visualise the flight path [S14]. Note wires, glass, branches, people, landing
   spots and bail-out spots, and allow for braking distance (Avata 2: 10–30 m) [S26]. Use a spotter
   for obstacles you cannot see in the goggles [S14]. The spotter protocol is owned by
   `flying-among-people-india`.
5. **Rehearse.**
   - **Simulator first:** rebuild or approximate the route with Uncrashed's environment editor or The
     Zone's custom maps, and review replays [S32][S35].
   - **Then real but slow:** DJI's advice is to "perform flight tests to establish flight routes and
     preview scenes" [S26].
   - **Set the camera angle for the line's speed** [S2].
   - **Rehearse with the real payload weight** [S1].
6. **Budget the battery.** A one-take must fit inside one pack with margin. A 2.5-inch cinewhoop such
   as the Speedybee Bee25 flies about 7–8 min on a 4S 850 mAh pack [S3]. For travel, Oscar Liang's
   check is to fly 1 km out and back first and confirm it used less than 50 % of the pack [S14].

   *Worked example:* a 600 m indoor-outdoor route at an average 4 m/s takes 150 s. That is about a
   third of a 7.5 min pack (450 s), leaving margin for take-off, positioning and a second attempt
   inside the same pack.
7. **Shoot several takes and keep the DVR.** Review the footage on site. Oscar Liang's flight at a
   giant statue (2023) shows the pressure: permission obtained, "only had one shot", and a big crowd
   watching [S55].
8. **Professional reality.** Pros choose a different drone class for each shot and use dedicated
   broadcast links [S4].

### 3.7 Which simulators and maps allow cinematic lines to be rehearsed?

**Simulators** (prices, hardware and the general curriculum: dossier `simulators`).

- **TRYP FPV.** Oscar Liang names it "Best for cinematic flying" [S16]. It has 5 maps scanned from
  real places (pyramids, urban derelict buildings or "bandos", palm trees, ski slopes, skyscrapers),
  and a Scenario mode in which you control the camera to chase wingsuits or motorcycles [S31]. It
  needs a powerful PC and is still in Early Access [S16][S31].
- **Uncrashed** [S32][S33]:
  - follow moving vehicles (Oscar Liang: "chasing cars") [S16];
  - an environment and track editor with Steam Workshop sharing, so a venue can be roughly rebuilt;
  - replay with video export;
  - since 21 Oct 2026, four BETAFPV tiny whoops and an Office map for indoor one-take practice.
- **The Zone** [S34][S35]:
  - a single 1:1 replica of the developer's real spot, plus custom maps;
  - since 18 Oct 2026, shutter speed and ND filters can be set to dial in motion blur, with keys for
    camera tilt, field of view (FOV) and fisheye;
  - since 8 Nov 2026, a replay that always keeps the last 10 minutes and exports video;
  - aimed at 5-inch freestyle.
- **Liftoff.** Since 10 Feb 2026 it has five wind presets in single-player Free Flight [S38], useful
  for practising smoothness in wind. It has a huge community catalogue [S16]. *Liftoff: Micro Drones*
  covers whoops (dossier `simulators`).
- **Mountain Surfer Drone Racing Game** (29 Sep 2026). It simulates updrafts, downdrafts,
  crosswinds and rotors, with selectable time of day (sunsets) and fog [S36]. It is new and unproven
  ("No user reviews" on 15 Nov 2026). Its minimum hardware is an RTX 3070 (8 GB) or RX 6700 XT
  graphics card with 32 GB of RAM [S36].
- **For DJI Manual mode,** DJI recommends Liftoff, Uncrashed, DRL and DCL [S25]. Oscar Liang warned
  on 17 Jan 2026 that DRL's servers had shut down [S16].
- **Correction:** Oscar Liang's table labels **FlowState** "cinematic-focused" [S16]. FlowState's own
  page says it is a racing simulator and that HD visuals are not the goal [S37].

**No Indian real-world maps were found in any simulator.** To approximate an Indian location, use an
editor or community content: Uncrashed's editor and Workshop, The Zone's planned custom maps, or
Liftoff's community-made tracks [S32][S34][S16].

**Real-world maps.**

- **DigitalSky's airspace map** is the legal check (Rule 21) [S39]; see dossier
  `india-airspace-map-zones`.
- **Satellite or 3D maps** help trace lines and spot obstructions (common practice, not sourced this
  session).
- **Betaflight's 2026.6 Preflight tab** shows weather, twilight and NOTAMs [S23].

### 3.8 Light, sun and wind timing (the Indian twist)

**Why golden hour works.** Near sunrise and sunset, light passes close to the ground through dense
air on a long path. Most blue light is scattered out, leaving yellow, orange and red [S51].
Practically, golden hour gives soft, warm light, long shadows and fewer harsh reflections [S1]. Haze
and dust can tint clouds yellow, orange or red [S51]. Oscar Liang's slow golden-hour cruise along a
cliff beach shows the look [S54]. It was filmed abroad, alongside spectators; in India keep clear of
people (§3.2).

**India's golden window is short.** This is derived from standard solar geometry (stable physics; our
calculation, not cross-checked against a published table this session).

The sun's elevation h follows sin h = sin φ·sin δ + cos φ·cos δ·cos H, where:

- φ is latitude;
- δ is the sun's declination (0° at the equinoxes, ±23.44° at the solstices);
- H is the hour angle, which advances 15° per hour.

Near the horizon, the sun climbs faster the closer you are to the equator. Results (Table 4.7):

- The sun climbs from 0° to 6° in about 24–34 min at Indian latitudes (8–34° N), against 39–55 min
  in London.
- Using a wider "−4° to +6°" band, India gets about 40–56 min, against 64–87 min in London.
- The noon sun is very high for much of the year: about 85° in Mumbai and Delhi in June, and 77° in
  Chennai at the March equinox. Midday light is therefore flat and harsh, with short shadows.
- In mountain valleys, ridges block the low sun. The usable window starts later and ends earlier
  than at a flat horizon (practical inference).

**Haze, smog and fog.**

- The FAA explains that haze scatters short wavelengths. Visibility in haze "varies greatly"
  depending on whether you face into or away from the sun [S49]. Shoot with the sun behind you or to
  the side for clearer, more saturated scenes.
- Haze and smoke clear only slowly as the day warms; fog evaporates faster [S49].
- The north Indian plains are among the world's most fog-prone areas. Dense "episodic fog/smog"
  spells of 10–30 days can last 12–15 hours through night and morning, below 200 m visibility, in
  December–January. Maharashtra, Gujarat, most of the southern peninsula and central India rarely
  see dense fog [S50].
- So in the northern winter, plan **sunset** shoots rather than sunrise shoots. Month-by-month
  windows are in dossier `flying-environment-india` (in review).

**Wind and turbulence.**

- Convective turbulence is strongest on warm, sunny afternoons with light wind, and over barren sand,
  rock and ploughed fields [S49]. Mornings and late afternoons give smoother air as well as better
  light.
- Valley breezes blow up-slope by day; mountain breezes blow down-slope at night [S49].
- On the downwind (lee) side of ridges, rotor zones of strong turbulence form and "should be
  avoided" [S49]. Plan ridge lines on the windward side.
- The Avata 2 and Neo 2 are both rated for wind up to 10.7 m/s [S24][S28]. The Avata 2's Manual mode
  can become unstable above 7.9 m/s of wind [S26].

**Heat.** Both DJI drones are rated only up to 40 °C [S24][S28]. In May, daily maximums exceed 40 °C
over large parts of India, from the north-west into the Indo-Gangetic plain. Heat waves occur from
March to June, and maximums above 45 °C are seen mainly in Rajasthan and Vidarbha [S50]. That is
another reason to film at the ends of the day.

## 4. Data tables

### Table 4.1 — Shot catalogue (must-cover)

**How to read the table.**

- **Skill scale (§3.2):** B Beginner, I Improver, A Advanced, E Expert.
- **Drone classes:**
  - **GD** = GPS goggle drone: DJI Neo 2 (nano, 151 g) or DJI Avata 2 (micro, about 377 g). Their
    legal and commercial status in India is covered in dossier `goggle-drones-and-dji-route`.
  - **TW** = tiny whoop.
  - **CW** = cinewhoop, 1.6–3.5 inch props (1.6–2 inch can stay under 250 g).
  - **5"** = 5-inch quad, about 600–800 g.
  - **LR** = long-range or 7-inch quad.
- **Modes:** **N** = DJI Normal/Sport and Neo 2 automation; **Ang** = Betaflight Angle; **Acro** =
  Betaflight Acro or DJI Manual.
- **India legal flags (§3.2):**
  - **P** = people (Rule 26, Bharatiya Vayuyan Adhiniyam s.26, BNS s.125; privacy under IT Act
    s.66E);
  - **R** = roads;
  - **M** = monuments and temples;
  - **W** = wildlife and parks;
  - **Z** = zones and police orders;
  - **V** = visual line of sight (VLOS);
  - **H** = height (120 m);
  - **E** = event or property-owner permission;
  - **C** = commercial if paid.
- **Simulator drills and pass criteria** are proposals by this dossier for the teachers.

| # | Shot | What it is and how it is flown | Skill | Drone | Modes | Camera | Main risks | India legal flags | Simulator drill → pass criterion (proposed) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Push-in (fly-forward)** | Slow, straight approach to a subject at constant height and speed; the subject grows in frame. Stop early and smoothly. | B | GD, TW, CW, 5" | N, Ang, Acro | Low uptilt (10–15°), or gimbal level | Overrunning the subject; abrupt stop causing propwash shake [S13] | Z; P if the subject is people | Any sim: 100 m straight at steady speed → 5 of 5 runs with height steady within ±1 m on replay |
| 2 | **Reveal** (rise-over, push-past, pull-back) | Start on a foreground object (wall, rock, tree, crest) and move so the view opens. Variants: rising reveal (Neo 2 "Rocket"), fly-over reveal (clear a crest), pull-back (Neo 2 "Dronie") [S29] | B (GPS rising or pull-back); I–A (fly-over at speed) | GD; CW; 5" for fast crests | N for rising and pull-back; Acro for fast fly-overs | Suggestion: start slightly down on the foreground, then level as the view opens | Unseen obstacles behind on pull-backs (Avata 2 has no obstacle avoidance [S25]); signal or sight lost beyond the crest; gusts at the crest [S49] | Z, V, H (cliff edges), M (if revealing a monument) | Fly at a wall or hedge, rise to clear it by 1–2 m and carry on → 10 reveals with no climb overshoot above 2 m |
| 3 | **Orbit** | Circle a subject while keeping it centred (roll + yaw + throttle together); automated on Neo 2 ("Circle") [S29] | B (automated or wide); I (manual, coordinated) | All | N, Ang, Acro (smoothest) | Low to moderate | Radius creeping in; obstacles on the outside of the circle | P (orbiting people); M (statues and landmarks [S47]); Z | Oscar Liang's drill: circle a pole or tree keeping it centred at constant distance and height [S12] → 3 laps each way, radius and height steady |
| 4 | **Dive** | Drop down a building, cliff or waterfall face, camera looking down the face; pull out smoothly with forward pitch | A | 5" best; CW limited; Avata 2 wobbles in dives [S5] | Acro only (Angle caps tilt at 60° [S21]; Avata 2 Normal descends at most 6 m/s [S24]) | Higher uptilt; keep some forward speed | Propwash in the fall [S13]; ground strike on pull-out; video loss behind terrain | H, P/E (buildings and property, Rule 26), M, V, Z | Liftoff or Uncrashed building and cliff dives → 5 clean dives, pull-out at least 5 m above ground, no visible shake |
| 5 | **Ridge surf** (mountain surfing) | Fly low and fast along a ridge or slope, often cresting and diving down the far side | A–E | 5", LR with GPS Rescue | Acro | 25–35°+ (speed) | Terrain strike; link loss behind ridges; lee-side rotors [S49]; cold and altitude; drone often unrecoverable. Gate: `mountain-and-long-range-flying` | V, H, Z (border-area orders), W | Mountain Surfer (mountain winds) [S36] or a TRYP open map [S31] → 60 s of constant-height terrain following on the windward side, no strikes, and climb to recover the link when video degrades |
| 6 | **Chase (tracking)** | Follow a moving subject (runner, cyclist, car, boat) from behind or alongside | B only for slow automated follow in open space (ActiveTrack up to 12 m/s [S28]); A–E for manual chases at speed | GD (slow); 5" for vehicles [S5] | N (follow); Acro | Matched to speed (§3.5) | Subject brakes or turns; traffic; you cannot see what is ahead of the subject | R, P, E (subject's consent), Z | TRYP Scenario chases (wingsuit, motorcycle) [S31] or Uncrashed vehicle follow [S32] → subject kept in the centre third for 30 s at steady distance |
| 7 | **Fly-through** | Through doorways, windows, arches, tree gaps, under bridges | I (big gaps, slow, ducted); A (small gaps at speed) | TW, CW, GD (Avata 2 indoors [S25]); 5" outdoors | Acro preferred; Ang with low angle strength [S3]; N for big gaps in good light | Low uptilt for slow speed | Collisions; glass; people behind the gap; video freezes behind walls; Avata 2 position-holding needs light above 15 lux and textured floors [S24] | E (owner), P, M (temple and ASI interiors), V (out of sight indoors) | Oscar Liang's air-gate drill [S12], then smaller gaps → 10 consecutive gaps without touching |
| 8 | **Top-down (bird's-eye)** | Camera straight down while rising, descending or sliding over patterns: fields, ghats, coastlines | B on GD (tilt to −85° Avata 2, −90° Neo 2 [S24][S28]); A on fixed-camera quads (only in dives or inverted hangs) | GD best | N | Gimbal down | Descending into your own propwash [S13]; disorientation; people below | P (privacy: terraces, ghats, beaches; IT Act s.66E [S42]), H, Z | Real-world drill over an empty field (DJI gimbal); FPV: slow vertical descent along a sim building face → steady descent with no shake |
| 9 | **One-take tour** | One continuous flight linking spaces (rooms, courtyards, a landscape) with no cut | I (simple outdoor route); A–E (indoor, with people, close quarters) | CW (2.5–3.5 inch; sub-250 g 1.6–2 inch) [S3] | Acro (Ang possible indoors) | 10–20° (cinewhoop) [S3] | Battery runs out mid-route; collisions; people in the path; walls block the signal | E (owner and event permission [S48]), P, V, M, Z (city orders [S46]), C | Rebuild the route in Uncrashed's editor or use its Office map [S32][S33] → 3 full runs in a row inside a battery timer with no touches; compare replays |
| 10 | **Low pass or skim** (extra) | Fly 1–3 m over grass, sand or water for a sense of speed [S1] | I (grass); A (water) | CW, 5" | Acro | Moderate | Water ends flights (DJI advises at least 6 m above water for the Avata 2 [S26]); birds | P, W | Low passes over a sim lake → 5 passes at constant height ±0.5 m |

### Table 4.2 — Beginner-safe shot list (must-cover)

Fly these in order. Start each new step in the simulator, then on a whoop or GPS drone.

**Conditions for every step:**

- a green zone, checked on DigitalSky before every flight (Rule 21) [S39];
- no standing police order or protected place covering the spot (§3.2);
- **no people under any part of the path**;
- daylight and light wind;
- height below 120 m [S39];
- a spotter beside you;
- the drone in sight.

| Step | Shot | Drone and mode | Conditions specific to this step | Why it is safe enough |
|---|---|---|---|---|
| 1 | Slow push-in toward a tree or rock across open ground | Any; N or Ang (or Acro on a whoop) | 2–10 m high; plan to stop well short of the subject. DJI quotes minimum braking distances of 10 m (Normal/Sport, climbing or descending) and 30 m (Sport) [S26]. | Nothing moves; forward view only |
| 2 | Rising reveal from behind a low wall, tree or rock | GD (Neo 2 "Rocket" [S29]) or whoop | Clear sky above; climb gently | Vertical move into open air |
| 3 | Pull-back reveal ("Dronie") | Neo 2 [S29] | Check the space behind; Neo 2 has omnidirectional obstacle sensing [S57] (the Avata 2 has no obstacle avoidance [S25]) | Automated, slow, short |
| 4 | Wide orbit of a still object | Neo 2 "Circle" [S29], then manual in a sim | Object not a person or monument; radius large enough to clear everything on the outside | Repeats the sim drill [S12] |
| 5 | Top-down over empty ground | GD with gimbal at −85°/−90° [S24][S28] | Nobody below (privacy [S42]) | Slow vertical move, no obstacles |
| 6 | Slow parallel tracking of a consenting friend walking | Neo 2 ActiveTrack [S28] | Empty path; keep well to the side, never overhead; not a fast subject [S29] | Slow subject; open space |
| 7 | Low cruise over grass at 3–5 m | Whoop or cinewhoop in Acro | Only after passing the sim orbit and figure-8 drills [S12] | Soft ground; small drone |

**Never "beginner-safe":**

- dives off cliffs or buildings;
- ridge surfing;
- chases on roads;
- tight gaps;
- low passes over water;
- anything over or among crowds, weddings or festivals;
- monuments, temples and parks without written permission;
- golden-hour shoots at city landmarks under police orders [S43][S44][S46][S47][S48].

### Table 4.3 — Which shots work in which mode

| Shot | GPS / Normal (DJI) | Betaflight Angle | Acro / DJI Manual |
|---|---|---|---|
| Push-in | Yes, easiest; Neo 2 Cine for very slow moves [S28] | Yes | Yes (smoothest once skilled [S11]) |
| Rising reveal | Yes (climb with gimbal; Neo 2 "Rocket") [S29] | Yes | Yes |
| Pull-back reveal | Yes (Neo 2 "Dronie"; check behind) [S29] | Awkward (no position hold) | Advanced (flying backwards blind) |
| Fly-over crest reveal | Yes, at 8–16 m/s [S24] | Limited by the 60° tilt cap [S21] | Best |
| Orbit | Yes (Neo 2 "Circle"; manual roll + yaw) | Yes | Best |
| Dive | No true dive: camera-down descent at no more than 6 m/s (N) or 9 m/s (S) [S24] | No (tilt capped at 60° [S21]) | Yes |
| Ridge surf | Slow terrain following only; wind limits [S24] | Limited | Yes |
| Chase | Slow subjects with ActiveTrack, up to 12 m/s [S28] | Slow subjects only | Yes (fast subjects) |
| Fly-through | Big gaps, slowly, in good light [S24] | Yes, with angle strength about 20 [S3] | Best |
| Top-down | Yes: the best tool (gimbal −85°/−90°) [S24][S28] | No (a fixed camera cannot look down while level) | Only during dives or inverted hangs |
| One-take tour | Simple routes; Neo 2 Cruise Control [S29] | Indoor cinewhoop possible [S3] | The professional standard |

### Table 4.4 — Smooth-footage settings (Betaflight unless stated)

| Setting | Cinematic | Freestyle | Racing | Notes and sources |
|---|---|---|---|---|
| Max rate (Actual) | 600–800 °/s | 800–1,000 °/s | 600–800 °/s (Oscar Liang); about 550–650 °/s (Betaflight docs) | [S6][S18] |
| Centre sensitivity | 50–150 | 100–200 | 150–250 | Lower = finer, smoother corrections [S6] |
| Expo | 0.6–0.8 | 0.5–0.7 | 0.4–0.6 | Set in the flight controller, not the radio (radio expo loses resolution) [S6] |
| Rate profiles | Optional "cine" profile on a switch | — | — | 4 profiles; each stores rates, expo and throttle limit [S9]; keep base rates consistent [S6] |
| Hover Point / Throttle Mid / Throttle Expo | Hover = measured (e.g. 0.25); Mid about 0.35; Expo 0.65+ | Lower expo = more responsive | — | Betaflight 2025.12+ [S7][S21] |
| Throttle limit | SCALE about 80 % for tight indoor work | Usually OFF | SCALE can help on tight courses | CLIP loses resolution; avoid Motor Output Limit for this [S8] |
| Feedforward / RC smoothing | Less feedforward, more smoothing | Default | Low smoothing | Guide from the 4.2 era [S19]; current names in [S21] |
| Angle strength (if flying Angle on a cinewhoop) | About 20 | — | — | Less "fighting" and wobble [S3] |
| Camera uptilt | 10–20° (cinewhoop); match the line's speed | 20–35° | — (not covered by the sources opened) | [S2][S3] |
| DJI Avata 2 | Normal mode for recording; Manual: Gain and Expo adjustable after the initial restriction | — | — | [S26][S27] |

### Table 4.5 — DJI goggle drones: shot-relevant specifications

| Item | DJI Neo 2 | DJI Avata 2 | Sources |
|---|---|---|---|
| Takeoff weight | 151 g (160 g with the optional transceiver) | About 377 g | [S28][S24] |
| Flight modes | Cine, Normal, Sport; automated QuickShots, ActiveTrack, Cruise Control | Normal, Sport, Manual (Manual needs the FPV Remote Controller 2 or 3); Easy ACRO on the motion controller | [S28][S29][S25][S26] |
| Max horizontal speed | 8 m/s (Normal); 12 m/s (Sport and tracking) | 8 m/s (Normal); 16 m/s (Sport); 27 m/s (Manual; 19 m/s in the EU) | [S28][S24] |
| Climb and descent | 0.5 m/s (Cine); 3 m/s (Normal) | 6 m/s (Normal); 9 m/s (Sport) | [S28][S24] |
| Gimbal | 2-axis (tilt and roll); tilt −90° to +70° | 1-axis tilt; −85° to +80°; level relative to the horizon in Normal/Sport, locked to the body in Manual | [S28][S24][S26] |
| Obstacle sensing | Omnidirectional obstacle sensing | No obstacle avoidance (downward and backward positioning only) | [S57][S25] |
| Max wind resistance | 10.7 m/s | 10.7 m/s (Manual may be unstable above 7.9 m/s) | [S28][S24][S26] |
| Max takeoff altitude | 2,000 m | 5,000 m (Manual may be unstable above 3,000 m) | [S28][S24][S26] |
| Operating temperature | −10 to 40 °C | −10 to 40 °C | [S28][S24] |
| Rated flight time | About 19 min (17 min with prop guards) | About 23 min; Oscar Liang reports 15–20 min real-world | [S28][S24][S5] |

### Table 4.6 — Illustrative forward tilt versus speed (teaching model, not measured data)

tan θ = ½·ρ·v²·(Cd·A) ÷ (m·g) [S52][S53]. Assumptions: m = 0.65 kg 5-inch quad. Cd·A values are
**assumed** to bracket a plausible range; no measured value was found.

| Speed | Cd·A 0.010 m², sea level (ρ 1.225) | Cd·A 0.020 m², sea level | Cd·A 0.010 m², about 3,500 m (ρ 0.86) |
|---|---|---|---|
| 5 m/s (18 km/h) | 1° | 3° | 1° |
| 10 m/s (36 km/h) | 5° | 11° | 4° |
| 15 m/s (54 km/h) | 12° | 23° | 9° |
| 20 m/s (72 km/h) | 21° | 38° | 15° |
| 25 m/s (90 km/h) | 31° | 50° | 23° |
| 30 m/s (108 km/h) | 41° | 60° | 31° |

Read across: an uptilt of about 25–30° (a common freestyle setting [S2]) keeps the horizon level at
roughly 55–90 km/h, depending on drag.

### Table 4.7 — Low-sun window and noon sun height (derived; standard solar geometry)

Method: sin h = sin φ·sin δ + cos φ·cos δ·cos H, with H advancing 15° per hour. It ignores
refraction and assumes a flat horizon. Latitudes are approximate. Not cross-checked against a
published table this session.

| Place (latitude) | Sun 0° → 6° (min) | Sun −4° → +6° (min) | Noon elevation: Dec / Mar / Jun |
|---|---|---|---|
| Kanyakumari (8.1° N) | 24–27 | 40–44 | 58.5° / 81.9° / 74.6° |
| Chennai (13.1° N) | 25–27 | 41–45 | 53.5° / 76.9° / 79.6° |
| Mumbai (19.1° N) | 25–28 | 42–47 | 47.5° / 70.9° / 85.6° |
| Delhi (28.6° N) | 27–31 | 46–51 | 38.0° / 61.4° / 84.8° |
| Leh (34.2° N) | 29–34 | 48–56 | 32.4° / 55.8° / 79.3° |
| London (51.5° N), for comparison | 39–55 | 64–87 | 15.0° / 38.5° / 61.9° |

### Table 4.8 — Simulators for rehearsing cinematic lines (features as stated by developers, Nov 2026)

| Simulator | Cinematic-relevant features | Caveats | Sources |
|---|---|---|---|
| TRYP FPV | 5 maps scanned from real places; Scenario mode with chase targets (wingsuits, motorcycles); adjustable camera angle; rated best for cinematic by Oscar Liang | Early Access; needs a powerful PC; quads feel slightly heavy | [S31][S16] |
| Uncrashed | Vehicle following; environment and track editor plus Steam Workshop; replay with video export; Physics 3.0 (21 Oct 2026) with 4 BETAFPV whoops and an Office map; camera angle and FOV in the OSD editor | Physics "average" in Oscar Liang's view | [S32][S33][S16] |
| The Zone | 1:1 replica map plus custom maps; shutter and ND motion blur, tilt, FOV and fisheye keys (18 Oct 2026); 10-minute replay with export (8 Nov 2026) | 5-inch freestyle focus; one official map; Early Access | [S34][S35][S16] |
| Liftoff | Wind simulation with 5 presets (10 Feb 2026); huge community content; DJI recommends it for Manual practice | Wind only in single-player Free Flight | [S38][S16][S25] |
| Mountain Surfer | Updrafts, downdrafts, crosswinds, rotors; time of day (sunsets), fog | Released 29 Sep 2026; no user reviews yet; minimum RTX 3070 / RX 6700 XT and 32 GB RAM | [S36] |
| FlowState | — | A **racing** simulator by its own description; not for cinematic practice | [S37] |
| DRL Simulator | DJI lists it for Manual practice | Servers reported down since Jan 2026 | [S25][S16] |

### Table 4.9 — One-take planning timeline (synthesis; sources per step)

| When | Task | Sources |
|---|---|---|
| 8+ weeks before (productions) | Aerial-filming permission through DigitalSky; venue, ASI or forest permissions as needed | [S45][S43][S44] |
| 2–4 weeks before | Story and shot list; trace the line on maps; check terrain and wind, sun direction and season | [S1][S49][S50][S51] |
| 1 week before | Rebuild or approximate the route in a simulator editor and rehearse; set uptilt for the line's speed | [S32][S35][S2] |
| Day before | Check police orders and temporary red zones; check the forecast (e.g. Betaflight Preflight tab) | [S46][S23] |
| On site, before flying | Rule 21 DigitalSky check; walk the route; spotter positions; bail-out spots; braking distances | [S39][S14][S26] |
| First flights | Slow test flights to fix the route and preview scenes; time the run against the battery | [S26][S3][S14] |
| Takes | Several takes; record DVR; review on site; stop when people enter the path | [S1][S55] |

## 5. India-specific notes

- **Light.** Between the March and September equinoxes, the noon sun stands from about 60° up to
  directly overhead, from Delhi southwards. Places south of about 23.4° N get an overhead noon sun on
  two days a year. In Chennai it stays above 50° all year (Table 4.7; derived). The result is flat,
  harsh light and short shadows. The warm low-sun window is only about 25–35 minutes long by the
  0–6° measure.
  - Plan shots to the minute, using a sun-position app or the civil-twilight window in Betaflight's
    2026.6 Preflight tab [S23].
  - In Himalayan valleys, ridges cut the window shorter still (practical inference).
  - Exposure and ND filters for Indian light: dossier `hd-cameras-and-stabilisation`.
- **Haze, smog and fog.**
  - North Indian plains in December–January: dense fog/smog spells lasting 12–15 hours through night
    and morning [S50]. Prefer sunset shoots there.
  - Maharashtra, Gujarat, the southern peninsula and central India rarely see dense fog [S50].
  - Haze looks worse into the sun, so keep the sun behind or to the side [S49]. Haze and dust can add
    colour to sunsets [S51].
  - Seasonal windows: dossier `flying-environment-india` (in review).
- **Heat.** The Neo 2 and Avata 2 are rated only up to 40 °C [S24][S28]. Daily maximums above 40 °C
  are common across much of India in May [S50]. This is one more reason to film early and late.
- **Crowded scenic spots.**
  - Plan shots for times and angles with nobody under the flight path. Prefer nano-class or ducted
    drones near people [S3]. Never fly over crowds: DJI's own manual rules it out [S26], and Indian
    law punishes endangerment [S39][S40][S41].
  - Do not film people in private moments at ghats, beaches or terraces [S42].
  - Expect onlookers. Oscar Liang described a permitted one-shot flight with a big crowd watching
    and his "nerves" on edge [S55].
  - Spotter, crowd and police handling: dossier `flying-among-people-india`.
- **Golden hour at landmarks is a legal trap.** The India Gate seizure happened at about 7:40 am
  [S47]. Mumbai's rolling 30-day orders cover the whole city. They are published through the press
  and on police-station and ward-office notice boards; DigitalSky is not among the listed channels
  [S46]. So check local police notices as well as the DigitalSky map. Details: dossier
  `india-police-orders-and-security-areas`.
- **Monuments, temples and parks** need written permission (ASI [S43]). Forest filming terms ban
  aircraft and filming between sunset and sunrise [S44]. Details: dossier
  `india-protected-places-heritage-wildlife`.
- **Weddings and private events** have drawn enforcement. In August 2025, Bareilly police seized 250
  drones used at weddings and private events, and now require written permission even for private
  events [S48]. A paid shoot is a commercial operation: dossier `india-commercial-line-and-rpc`.
- **Himalaya.**
  - The Neo 2's maximum takeoff altitude is 2,000 m [S28]. That rules it out for Ladakh-type
    altitudes within specification.
  - The Avata 2 is rated to 5,000 m, but Manual mode may become unstable above 3,000 m [S24][S26].
  - Thinner air changes the tilt-speed relationship (Table 4.6).
  - Mountain technique and the "not for beginners" gate: dossier `mountain-and-long-range-flying`.
- **Simulators.** No simulator found has Indian real-world maps. Editors can approximate a location
  (Table 4.8). Indian prices and laptop compatibility: dossier `simulators`.
- **Gear availability.** Whether the DJI drones in Table 4.5 can be lawfully bought, registered and
  serviced in India: dossier `goggle-drones-and-dji-route`.

## 6. Misconceptions & beginner pitfalls

1. **Myth:** "Cinematic means flying slowly." → **Reality:** Cinematic means *smooth and flowing*.
   Speed is fine if the inputs are smooth and the camera angle matches the speed [S1][S2].
2. **Myth:** "The lowest rates give the smoothest footage." → **Reality:** Smoothness comes from a
   flatter centre (lower centre sensitivity, more expo). Max rates of about 600–800 °/s remain
   useful, and very slow rates can make control harder [S6][S18].
3. **Myth:** "Angle mode is smoother for filming." → **Reality:** Self-levelling fights your inputs
   and causes wobble. Acro is smoother once mastered. If you do use Angle on a cinewhoop, reduce the
   angle strength [S3][S11].
4. **Myth:** "Copy your favourite pilot's 35–40° camera angle." → **Reality:** Match the angle to
   your speed and skill. Beginners should start at 10–15° [S2].
5. **Myth:** "A low camera angle is always smoother." → **Reality:** On powerful quads, low angles
   make the throttle twitchy. A somewhat higher angle smooths altitude control [S2].
6. **Myth:** "Golden hour lasts an hour." → **Reality:** In India the low-sun window (sun 0–6°) lasts
   only about 25–35 minutes (derived, Table 4.7).
7. **Myth:** "Sunrise is always best." → **Reality:** In the north Indian winter, fog and smog often
   blanket mornings [S50]. And an early hour does not make a landmark legal [S47].
8. **Myth:** "Prop guards make it OK to fly over people." → **Reality:** Prop guards are only
   "relatively safer" [S3]. DJI says to avoid crowds and densely populated areas [S26], and Indian
   law forbids endangering people [S39][S40].
9. **Myth:** "A private wedding needs no permission." → **Reality:** Police have seized wedding
   drones and demanded written permission even for private events [S48].
10. **Myth:** "Easy ACRO is acro flying." → **Reality:** These are pre-programmed moves with fixed
    radius and speed. They are unavailable in Sport mode, at low battery or in strong wind, and with
    the FPV Remote Controller 3 [S26].
11. **Myth:** "The Avata 2's camera behaves the same in every mode." → **Reality:** In Normal and
    Sport it stays level with the horizon; in Manual it is locked to the body [S26].
12. **Myth:** "FlowState is a cinematic simulator." → **Reality:** By its own description it is a
    racing simulator [S37].
13. **Myth:** "Great one-takes are improvised." → **Reality:** They are scouted, rehearsed and
    test-flown. DJI's own manual says to make test flights to set routes and preview scenes
    [S1][S26].
14. **Pitfall:** taking the camera off for practice changes how the quad flies. Practise with a
    dummy of the same weight [S1].
15. **Pitfall:** descending straight down into your own propwash, or making sharp 180° turns,
    shakes the image. Keep slight forward motion [S13].

## 7. Uncertainty, disagreements, fast-changing items

- **Throttle expo or throttle scale?** Oscar Liang preferred throttle scale for beginners in June
  2025, saying throttle expo was less predictable because the hover point shifts [S8]. In February
  2026 he called Mid/Expo the best solution, after Betaflight 2025.12 added a Hover Point anchor
  [S7]. Teachers should present both, dated.
- **Consistent rates or a cine rate profile?** The same author says not to keep changing rates [S6],
  and also shows how to switch rate profiles in flight [S9]. Our reconciliation (keep one base set;
  change only centre and expo for "cine") is a suggestion, not a sourced consensus.
- **GoPro tilt.** One article says to match the GoPro's tilt to the FPV camera [S2]. Another says to
  use a slightly higher angle for the GoPro because of its wider field of view [S3]. Both are
  reasonable; the second applies only when the field of view differs.
- **Feedforward advice is old.** Betaflight's feedforward guide was written for 4.2 and uses old
  parameter names [S19][S21]. No 2025–2026 Betaflight document on cinematic feedforward was found.
- **Uptilt numbers.** The tilt–speed physics is sound [S52][S53]. But Cd·A for real quads was not
  sourced, so Table 4.6 is illustrative only.
- **Golden-hour figures** are our calculation (Table 4.7). They were not cross-checked against a
  published sun table or app this session. Refraction and terrain shift real times.
- **Easy ACRO and recording.** DJI says Easy ACRO "cannot be enabled" while recording [S26]. Whether
  the manoeuvres can be recorded if Easy ACRO is enabled first was not established.
- **Angle versus Acro for a scenic learner** is genuinely contested; dossier
  `rates-stick-modes-angle-vs-acro` owns the debate. Oscar Liang argues for early Acro [S11].
- **Fast-changing items:**
  - 360 drones (Avata 360, Antigravity A1), where framing moves into editing [S17];
  - Betaflight's autopilot and Flight Plan tab, still simulation-only in 2026.6 [S23];
  - new simulators (Mountain Surfer; The Zone's camera system), all 2026 [S35][S36];
  - the Indian legal position on goggles and VLOS, police orders, and DJI availability (Part B and
    `goggle-drones-and-dji-route`).
- **Professional one-take practice** (number of takes, crew size, rehearsal time) is not documented
  by any source opened this session; §3.6 is a synthesis.

## 8. Teaching hooks

**Analogies and mental models**

- **Uptilt is like a runner leaning forward while still looking ahead.** The faster you run, the more
  you lean, so your eyes must tilt up to keep the horizon level.
- **An orbit is like walking around a statue while keeping your eyes on it.** You sidestep (roll),
  turn (yaw) and keep pace (pitch) all at once.
- **Throttle expo is like gentle power steering around the centre.** Small movements near hover do
  little, so you can hold height precisely.
- **Golden hour is the sun's low, warm beam raking across the land.** It shows texture and long
  shadows; the high noon sun flattens everything.
- **A one-take is a stage play, not a film shoot.** There are no edits, so rehearsals, blocking and
  timing do the work.

**Interactive widgets** (each teaches a relationship)

1. **Uptilt matcher.** Sliders:
   - speed v (0–30 m/s);
   - mass m (0.05–1 kg);
   - drag area Cd·A (0.003–0.03 m², labelled "assumed");
   - air density ρ (1.225 kg/m³ at sea level down to about 0.74 at 5,000 m);
   - camera uptilt.

   Compute θ = atan(ρ·v²·Cd·A ÷ (2·m·g)). Draw the quad from the side with its camera axis, and a
   frame preview whose horizon moves by (uptilt − θ) as a fraction of the vertical field of view.
   Teaches: speed², weight and air density all change how much you must tilt.
2. **Cine versus freestyle rate curves.** Overlay a "cine" Actual-rates curve (e.g. centre 100,
   max 700, expo 0.7) on a freestyle curve (e.g. 150 / 900 / 0.6) [S6]. Reuse the rates visualiser
   specified by `rates-stick-modes-angle-vs-acro`.
3. **Throttle-curve shaper.** Inputs: Hover Point, Mid, Expo [S7]. Show stick position against motor
   output, and shade the "precision zone".
4. **Golden-window calculator.** Inputs: latitude and date. Outputs: minutes for the sun to climb
   from 0° to 6° (and the −4° to +6° band), noon elevation, and a sun-path arc compared with London.
   Use sin h = sin φ·sin δ + cos φ·cos δ·cos H, with H advancing 15° per hour (§3.8).
5. **Shot card deck.** Filter Table 4.1 by drone, mode and skill. Each card shows a 3-second loop, the
   legal flags as icons, and the simulator drill with its pass criterion.
6. **One-take battery budget.** Route length ÷ average speed = take time. Compare it with flight time
   × 0.5 and flag "not enough margin" [S3][S14].
7. **Legal-flag sorter.** Drag shot-plus-place cards (e.g. "orbit a statue at dawn in Delhi",
   "top-down over a ghat", "wedding one-take in a hall") into flags (P/R/M/W/Z/V/H/E/C). Each card
   shows the real case behind it [S46][S47][S48].

**Diagram ideas**

- Side views of a quad hovering versus cruising, showing thrust components and the camera axis
  [S53].
- An orbit in top view with roll, yaw and pitch arrows.
- A reveal over a crest, showing where line of sight and the link are lost.
- A ridge in cross-section with windward lift and a lee-side rotor zone, adapted from the FAA concept
  [S49].
- Sun paths for Delhi and London on the same day (Table 4.7).

**Demonstrations**

- In a simulator with replay (Uncrashed or The Zone [S32][S35]), fly the same line at 10° and 35°
  uptilt, then compare.
- Fly a "jerky" and a "flowing" orbit; then switch to cine rates and repeat.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | How to Make Your FPV Drone Videos Look Cinematic — Oscar Liang | https://oscarliang.com/cinematic-fpv-drone-video/ | article + example videos | 2024-10-01 | beginner–intermediate | GOOD | The best single overview of what "cinematic" means: smoothness, scouting the line, proximity, a subject, golden hour | No step-by-step shot technique, no legal or India content; camera-settings parts belong to another topic; affiliate links |
| R2 | What's the Best Camera Angle for an FPV Drone? — Oscar Liang | https://oscarliang.com/camera-angle/ | article | 2026-01-13 | beginner | EXCELLENT | Uptilt ranges; matching angle to speed; why a higher angle can be smoother | No diagram or numbers linking angle to speed |
| R3 | FPV Drone Rates and Expo Explained — Oscar Liang | https://oscarliang.com/rates/ | article | 2026-07 (updated) | beginner–intermediate | EXCELLENT | Cinematic Actual-rate ranges; "don't change your rates"; "slow rates are not always beginner friendly" | Betaflight only; no DJI Manual-mode equivalent |
| R4 | How to Setup Throttle Mid & Throttle Expo in Betaflight — Oscar Liang | https://oscarliang.com/throttle-mid-expo/ | article | 2026-02-28 | intermediate | EXCELLENT | Hover Point method (Betaflight 2025.12+) for smooth altitude control | Needs 2025.12+ firmware; contradicts the 2025 throttle-scale advice (R5) |
| R5 | How To Slow Down FPV Drone Using Throttle Scale — Oscar Liang | https://oscarliang.com/throttle-scale/ | article | 2025-06-18 | beginner | GOOD | SCALE versus CLIP for tight spaces; per-profile throttle limits | Its advice against throttle expo is superseded by R4 |
| R6 | Best Cinewhoops in 2026 — Oscar Liang | https://oscarliang.com/cinewhoop/ | article | 2026-10-25 | beginner–intermediate | GOOD | Choosing a cinewhoop size; 10–20° camera; Acro versus Angle on cinewhoops | Product list with affiliate links; US availability; no ₹ prices |
| R7 | DJI Avata 2 vs. 5-Inch FPV Drones — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article + video | 2025-05-18 | beginner | GOOD | Which shots each drone class can do (dives, wind, chases, gimbal tilt) | Indian availability not covered (see `goggle-drones-and-dji-route`) |
| R8 | Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang | https://oscarliang.com/learn-flying-fpv-multirotors/ | article | revised 2020-05 | beginner | GOOD (dated) | The orbit, figure-8, gap and "flow" drills behind every cinematic shot | 2020 framing; its rate examples predate current advice |
| R9 | What's Propwash in FPV Drone Flying — Oscar Liang | https://oscarliang.com/propwash/ | article | 2024-08-03 | intermediate | GOOD | Why dives and turnarounds shake footage; the forward-pitch technique | Mostly about tuning |
| R10 | A Guide to Long Range FPV Drone Flying — Oscar Liang | https://oscarliang.com/long-range-fpv-flying-mini-quad/ | article | 2025-07-01 | intermediate–deep | GOOD | Scouting blind spots; wind and battery planning; spotters | Not for beginners; generic legal advice |
| R11 | The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang | https://oscarliang.com/fpv-simulator/ | article | 2026-08-29 | beginner | GOOD | Which simulator suits cinematic flying (TRYP), chase scenarios, editors | Mislabels FlowState as cinematic; US prices |
| R12 | Rate Calculator — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/Rate-Calculator | docs | current (2026 site) | intermediate | GOOD | Official rate ranges; "flatter centre for cinematic"; links to visualisers | Terse |
| R13 | Feed Forward 2.0 — Betaflight docs | https://betaflight.com/docs/wiki/guides/current/Feed-Forward-2-0 | docs | 4.2 era | deep | OUTDATED (parameter names) | The principle that feedforward works against cinematic smoothness | Old names; not for beginners |
| R14 | DJI Avata 2 User Manual v1.0 — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf | PDF manual | 2025-01 | beginner | EXCELLENT (DJI route) | Modes, gimbal behaviour by mode, Easy ACRO limits, filming tips, braking distances | Product-specific; Indian status in `goggle-drones-and-dji-route` |
| R15 | DJI Avata 2 tutorials: "Easy ACRO" and "Flying in Manual Mode" — DJI | https://www.dji.com/global/avata-2/video | official videos | 2024-04-11 | beginner | GOOD | Official how-to for assisted tricks and Manual mode | Promotional tone; no shot planning |
| R16 | DJI Neo 2 User Manual v1.2 — DJI | https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf | PDF manual | 2025-12 | beginner | GOOD | QuickShots and Cruise Control, and their safety limits | Product-specific |
| R17 | What FPV Drones Used at Winter Olympics for those Cinematic Shots? — Oscar Liang | https://oscarliang.com/fpv-drone-winter-olympics/ | article | 2026-02-16 | beginner | GOOD | How professionals match drone class to shot; separate broadcast links | Parts lists are the author's "best guess" |
| R18 | Golden Hour Cliffside FPV Cruise — Oscar FPV (YouTube; established creator) | https://www.youtube.com/watch?v=7jCtL_MSHAc | video (example footage) | 2023-03-17 | all | GOOD (inspiration) | What slow golden-hour cruising looks like | Flown near spectators abroad, which would be a legal and safety flag in India; no tutorial content |

**Is existing material good enough?** Partly.

- **Link out** for settings and principles: R2 (camera angle), R3 (rates), R4 (throttle), R1
  (overview), R6 (cinewhoops) and the DJI manuals (R14, R16). These are current (2024–2026), accurate
  and beginner-readable.
- **Build our own** for four things nothing found covers:
  1. a **shot catalogue** with skill levels, modes, legal flags and simulator drills;
  2. a **beginner-safe shot ladder**;
  3. an **India overlay**: short golden window, northern fog and smog, crowds, police orders,
     ASI and temple rules, weddings;
  4. a **one-take and scouting planner** with a battery budget and permission timeline.
- **Build a short "uptilt versus speed" explainer.** No source opened explains it numerically.

No professional one-take case study, Joshua Bardwell or other creator tutorial, or Indian cinematic
FPV creator could be verified this session (§10). A follow-up search may find linkable ones.

## 10. Open questions

1. **Search was unavailable.** The session's web-search budget was exhausted, so discovery was
   limited to links from opened pages and URLs found by other researchers. Not verified as a result:
   cinematic tutorials by Joshua Bardwell and other established creators; paid cinematic FPV courses;
   Indian cinematic FPV creators and communities. A follow-up search is recommended before teachers
   decide link versus build for "video tutorials".
2. **No documented professional one-take case study** was opened (for example, a widely publicised
   2021 one-take inside a bowling alley is known but unverified here). Its planning details (takes,
   rehearsal time, crew) remain unsourced.
3. **Golden-hour durations** (Table 4.7) are derived and need cross-checking against a published sun
   table or app, including the effect of terrain.
4. **Drag area (Cd·A) of real FPV quads** is unsourced; Table 4.6 is illustrative only. A calibration
   experiment (constant GPS speed, logged pitch angle) could produce real values.
5. **Easy ACRO and recording:** can Easy ACRO manoeuvres be recorded if the mode is enabled first?
6. **Current Betaflight cinematic guidance** on feedforward and RC smoothing for 2025.12/2026.6 was
   not found; only the 4.2-era guide.
7. **Indian law on indoor one-takes** (VLOS indoors, private property) and on event permissions
   across districts. Owned by the Part B dossiers; not settled here.
8. **Simulator maps of Indian locations:** none found. Do any community Workshop maps exist?
9. **Satellite or 3D mapping tools** for line planning (and any India-specific limits on them) were
   not opened this session.

## 11. Sources

*How these sources were found:* the shared web-search budget was exhausted before this topic began,
so no new web searches were run. Sources were reached by:

- following links inside pages opened in this session (site navigation, tag and category pages,
  links inside manuals);
- reusing URLs that other researchers had already found;
- Steam's and YouTube's public metadata feeds, for items whose IDs were already known.

Every source below was opened and read in this session. The resulting gaps are listed in §10.

[S1] How to Make Your FPV Drone Videos Look Cinematic — Oscar Liang — https://oscarliang.com/cinematic-fpv-drone-video/
     Published/updated: 2024-10-01 · Accessed: 2026-11-15 · Tier: B
     Supports: cinematic = polished, smooth, fluid; master Acro; cinewhoops for close and indoor, 5" for open and fast; scout and plan the path, identify "signal blind spots or hazards"; small stick inputs; fly close and low; a subject "with permission"; golden-hour benefits; practise with a weighted GoPro dummy.

[S2] What's the Best Camera Angle for an FPV Drone? — Oscar Liang — https://oscarliang.com/camera-angle/
     Published/updated: 2026-01-13 · Accessed: 2026-11-15 · Tier: B
     Supports: beginners 10–15°; freestyle 20–35° (author 25–30°); cinematic "depends on how fast you plan to fly"; faster → ground, slower → sky; match GoPro tilt; higher angle on powerful quads makes altitude control smoother.

[S3] Best Cinewhoops in 2026: Top FPV Drones for Indoor and Outdoor Cinematic Shots — Oscar Liang — https://oscarliang.com/cinewhoop/
     Published/updated: 2026-10-25 (edit history: Feb 2026, Oct 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: cinewhoops "relatively safer" near people and indoors; sizes 1.6–3.5" (1.6–2" for sub-250 g, 2.5–3" for a GoPro, 3.5" for wind); camera 10–20°, higher for a GoPro; Acro preferred, Angle strength about 20; Speedybee Bee25 7–8 min on 4S 850 mAh; Avata 2's hold and tiltable camera.

[S4] What FPV Drones Used at Winter Olympics for those Cinematic Shots? — Oscar Liang — https://oscarliang.com/fpv-drone-winter-olympics/
     Published/updated: 2026-02-16 · Accessed: 2026-11-15 · Tier: B
     Supports: about 25 drones at Milano-Cortina 2026; 5" quads of 600–800 g exceeding 180 km/h; a reported 243 g 4S micro up to 140 km/h; cinewhoops with broadcast cameras; separate broadcast transmission; viewer motion sickness and noise as downsides.

[S5] DJI Avata 2 vs. 5-Inch FPV Drones: Which Drone Should You Buy? — Oscar Liang — https://oscarliang.com/avata-2-vs-5inch-fpv-drone/
     Published/updated: 2025-05-18 · Accessed: 2026-11-15 · Tier: B
     Supports: Avata 2 about 100 km/h versus 5" 150–200+ km/h; 500 m height cap; prop guards cause wobble in dives; struggles in winds above 30 km/h; Normal/Sport altitude hold and RTH; adjustable gimbal enables flying backwards while changing angle; 15–20 min real flight time; no 24 fps.

[S6] FPV Drone Rates and Expo Explained: How to Find the Best Betaflight Actual Rates — Oscar Liang — https://oscarliang.com/rates/
     Published/updated: 2026-07-03 (created 2015; updated Jul 2026) · Accessed: 2026-11-15 · Tier: B
     Supports: cinematic max rate 600–800, centre 50–150, expo 0.6–0.8 (freestyle and racing ranges); "Don't Change Your Rates!"; "Slow Rates Are Not Always Beginner Friendly"; set expo in the flight controller, not the radio.

[S7] How to Setup Throttle Mid & Throttle Expo in Betaflight – Master Precise Throttle Control — Oscar Liang — https://oscarliang.com/throttle-mid-expo/
     Published/updated: 2026-02-28 · Accessed: 2026-11-15 · Tier: B
     Supports: Hover Point introduced in Betaflight 2025.12.0; method: Hover = measured hover, Mid 0.35, Expo 0.65; higher expo is "better for relaxed, cinematic flying"; throttle scale lowers top speed.

[S8] How To Slow Down FPV Drone Using Throttle Scale in Betaflight and EdgeTX Radios — Oscar Liang — https://oscarliang.com/throttle-scale/
     Published/updated: 2025-06-18 · Accessed: 2026-11-15 · Tier: B
     Supports: typical hover at 20–30 % throttle; SCALE versus CLIP; 4 rate profiles with separate throttle scales; Motor Output Limit "not ideal"; author then preferred scale over throttle expo for beginners.

[S9] How to Switch Rates During Flight Using a Switch (Betaflight Tutorial) — Oscar Liang — https://oscarliang.com/switch-rateprofile-betaflight/
     Published/updated: 2026-01-27 · Accessed: 2026-11-15 · Tier: B
     Supports: 4 rate-profile slots, each storing rates, expo and throttle limit; switching in flight; showing the profile name in the OSD.

[S10] Betaflight FPV Camera Angle Mix – Why I Don't Use It — Oscar Liang — https://oscarliang.com/betaflight-fpv-camera-angle/
     Published/updated: 2025-01-28 · Accessed: 2026-11-15 · Tier: B
     Supports: the mix adds roll to yaw input to compensate for camera tilt; a fixed offset that does not adapt to speed; the author does not use it.

[S11] Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: 2026-06-12 · Accessed: 2026-11-15 · Tier: B (reader comments Tier C)
     Supports: Angle = self-level + limited tilt (no flips or rolls); Horizon allows flips at full stick; Acro gives "the smoothest flight once mastered" and better control in turns and dives.

[S12] Learn How to Fly FPV Drones – Tips and Practice — Oscar Liang — https://oscarliang.com/learn-flying-fpv-multirotors/
     Published/updated: 2020-05-23 (created 2015) · Accessed: 2026-11-15 · Tier: B
     Supports: drills: circling a pole or tree while facing it, figure-8, sharp turns, air gate, split-S, "Clean Lines and Flow"; yaw coordinated with roll and pitch; "do not fly close to people".

[S13] What's Propwash in FPV Drone Flying and How to Eliminate It — Oscar Liang — https://oscarliang.com/propwash/
     Published/updated: 2024-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: propwash in altitude drops, sharp 180° turns and hard braking, visible as jello in footage; pitch forward slightly when descending.

[S14] A Guide to Long Range FPV Drone Flying: Tips for Safe & Confident Exploration — Oscar Liang — https://oscarliang.com/long-range-fpv-flying-mini-quad/
     Published/updated: 2025-07-01 · Accessed: 2026-11-15 · Tier: B
     Supports: inspect the environment for blind spots and simulate the path in your head; spotter; wind makes footage shaky; 1 km out-and-back under 50 % battery check.

[S15] How to Setup and Fly DJI Avata 2 Drone, Tips to Enhance Flight Performance and Image Quality — Oscar Liang — https://oscarliang.com/setup-dji-avata-2/
     Published/updated: 2024-08-05 · Accessed: 2026-11-15 · Tier: B
     Supports: motion-controller tilt controls the camera; Head Tracking; RC3 Manual mode with the camera angle set by a rotary dial; pause button brakes and hovers.

[S16] The Best FPV Drone Simulators: Complete Round-Up — Oscar Liang — https://oscarliang.com/fpv-simulator/
     Published/updated: 2026-08-29 (edit history "Aug 2026") · Accessed: 2026-11-15 · Tier: B
     Supports: "Best for cinematic flying: TRYP FPV"; TRYP moving objects to follow; Uncrashed 19+ maps, chasing cars, Workshop, map editing; The Zone replica spots; DRL warning (17 Jan 2026); a table entry labelling FlowState "Cinematic-focused".

[S17] DJI Avata 360: How Does It Compared to the Antigravity A1? — Oscar Liang — https://oscarliang.com/dji-avata-360/
     Published/updated: 2026-03-17 · Accessed: 2026-11-15 · Tier: B
     Supports: 360 capture lets you reframe in post; one flight can produce multiple camera angles.

[S18] Rate Calculator — Betaflight (official docs) — https://betaflight.com/docs/wiki/guides/current/Rate-Calculator
     Published/updated: undated (site © 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: racers about 550–650 °/s; freestyle 850–1,200 °/s; "cinematic flying will be smoother with a flatter center region"; Actual introduced in 4.2, default in 4.3.

[S19] Feed Forward 2.0 — Betaflight (official docs) — https://betaflight.com/docs/wiki/guides/current/Feed-Forward-2-0
     Published/updated: undated (written for Betaflight 4.2) · Accessed: 2026-11-15 · Tier: A
     Supports: feedforward "isn't great for cinematic HD"; low rc_smoothing_derivative values "may be needed for very long range and cinematic quads"; AVERAGED "most useful for long-range / cinematic quads".

[S20] Freestyle Tuning Principles — Betaflight (official docs) — https://betaflight.com/docs/wiki/guides/current/Freestyle-Tuning-Principles
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: freestyle optimised for smoothness over latency; a "smoother and looser" quad makes footage look organic; higher-than-default RC smoothing reduces input glitches.

[S21] 2025.12 CLI Command Line Reference — Betaflight (official docs) — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: 2025.12 release · Accessed: 2026-11-15 · Tier: A
     Supports: angle_limit 60 (10–80); rates_type ACTUAL; thr_mid, thr_expo, thr_hover (0–100); throttle_limit_type OFF/SCALE/CLIP, throttle_limit_percent 25–100; feedforward_averaging, feedforward_smooth_factor, feedforward_jitter_factor; rc_smoothing_auto_factor; fpv_mix_degrees 0–90.

[S22] 2025.12 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2025-12-Release-Notes
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: new calendar versioning; Altitude Hold and Position Hold added; CADDX camera gimbal support.

[S23] 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026-06 · Accessed: 2026-11-15 · Tier: A
     Supports: Preflight tab (weather, wind, visibility, Kp index, civil twilight window, fog probability, NOTAMs via FAA/OpenAIP/EUROCONTROL); Flight Plan tab and autopilot simulation-only; Position Hold velocity nudging; optical-flow hold "ideal for indoor flying".

[S24] DJI Avata 2 – Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: undated product page · Accessed: 2026-11-15 · Tier: A
     Supports: about 377 g; speeds 8/16/27 m/s (19 m/s in the EU); climb and descent 6/9 m/s; max flight time about 23 min; max wind resistance 10.7 m/s; −10 to 40 °C; max takeoff altitude 5,000 m; gimbal tilt −85° to +80°; vision positioning needs more than 15 lux.

[S25] DJI Avata 2 – FAQ — DJI — https://www.dji.com/global/avata-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: no obstacle avoidance; M mode needs the FPV Remote Controller 2 or 3; supports indoor flying and Turtle mode; recommended simulators for Manual mode: Liftoff, Uncrashed, DRL, DCL.

[S26] DJI Avata 2 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/20250108/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: 2025-01-08 (PDF) · Accessed: 2026-11-15 · Tier: A
     Supports: Normal/Sport/Manual definitions; gimbal stabilised to the horizon in N/S and locked to the body in M; braking distances 10 m and 30 m; Easy ACRO actions and limits; "It is recommended to use Normal mode to take photos or record videos"; "Perform flight tests to establish flight routes and preview scenes"; avoid crowds; at least 6 m above water; "DO NOT fly over densely populated areas"; Manual instability above 3,000 m, 13 m/s and 7.9 m/s wind.

[S27] DJI FPV Remote Controller 3 User Manual — DJI — https://dl.djicdn.com/downloads/DJI_FPV_RC_3/20260326/DJI_FPV_Remote_Controller_3_User_Manual_EN.pdf
     Published/updated: 2026-03 (PDF modified 2026-03-17) · Accessed: 2026-11-15 · Tier: A
     Supports: Manual mode disabled by default; practise in simulators first; fly in an "open, wide, and sparsely populated environment"; first-time attitude restriction, then "Gain and Expo" adjustable.

[S28] DJI Neo 2 – Specs — DJI — https://www.dji.com/global/neo-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 151/160 g; Cine 0.5 m/s, Normal 3 m/s, Sport 5 m/s climb; 8 m/s Normal, 12 m/s Sport and tracking; max takeoff altitude 2,000 m; about 19 min (17 min with guards); 10.7 m/s wind; −10 to 40 °C; 2-axis gimbal, tilt −90° to +70°; Circle, Rocket, Dronie referenced.

[S29] DJI Neo 2 User Manual v1.2 — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/UM/20251210/DJI_Neo_2_User_Manual_v1.2_en.pdf
     Published/updated: 2025-12-10 · Accessed: 2026-11-15 · Tier: A
     Supports: modes such as Dronie and Circle; QuickShots safety limits (no people or animals in the path, not near buildings or weak GNSS, not for fast subjects, follow privacy laws); Boomerang; Cruise Control locks speed for "smoother" camera movements.

[S30] DJI Avata 2 – Video — DJI — https://www.dji.com/global/avata-2/video
     Published/updated: tutorial videos dated 2024-04-11 · Accessed: 2026-11-15 · Tier: A
     Supports: official tutorials "DJI Avata 2 | Easy ACRO" and "DJI Avata 2 | Flying in Manual Mode" (linked from the user manual).

[S31] TRYP FPV: Drone Racer Simulator — Steam store page — https://store.steampowered.com/app/1881200/
     Published/updated: store data as of 2026-11-15 (Early Access since 2022-06-30) · Accessed: 2026-11-15 · Tier: A (developer's own description)
     Supports: "spots scanned from real-world locations"; 5 maps (pyramids, bandos, palm trees, ski slopes, skyscrapers); Scenario mode "Take control of the camera"; chasing wingsuits or motorcycles; adjustable camera angle and rates.

[S32] Uncrashed: FPV Drone Simulator — Steam store page — https://store.steampowered.com/app/1682970/
     Published/updated: store data as of 2026-11-15 · Accessed: 2026-11-15 · Tier: A
     Supports: Physics 3.0; follow moving vehicles; Environment & Track Editor with Steam Workshop, including community recreations of real spots; replay system with video export; tiny whoops.

[S33] Uncrashed — Steam news feed (Steam Web API) — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=1682970
     Published/updated: post "PHYSICS 3.0 Is Here" dated 2026-10-21 · Accessed: 2026-11-15 · Tier: A
     Supports: new flight model; four BETAFPV drones; new Office map; whoop races; PID tuning; Turtle mode; analog and digital signal simulation; camera angle and FOV in the OSD editor.

[S34] The Zone – FPV Drone Simulator — Steam store page — https://store.steampowered.com/app/3491280/
     Published/updated: store data as of 2026-11-15 (Early Access since 2025-03-07) · Accessed: 2026-11-15 · Tier: A
     Supports: physics based on the developer's own 5" quad; one map replicating his home spot; planned replica maps, custom map builder and Workshop.

[S35] The Zone — Steam news feed (Steam Web API) — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=3491280
     Published/updated: posts dated 2026-10-18 and 2026-11-08 · Accessed: 2026-11-15 · Tier: A
     Supports: new camera system ("Shutter speed and ND filters can be configured to dial in motion blur"); keys for camera tilt, FoV, fisheye and ND; replay mode recording the last 10 minutes with video export.

[S36] Mountain Surfer Drone Racing Game — Steam store page — https://store.steampowered.com/app/4641670/
     Published/updated: release date 2026-09-29 · Accessed: 2026-11-15 · Tier: A
     Supports: updrafts, downdrafts, crosswinds, rotating air currents, thermals and gusts; selectable turbulence, wind, time of day and weather including fog; compatible with EdgeTX and DJI FPV RC2, RC3 and P1RC; minimum RTX 3070 8 GB / RX 6700 XT 12 GB, 32 GB RAM, 40 GB storage; "No user reviews" on 2026-11-15.

[S37] FlowState — Steam store page — https://store.steampowered.com/app/1209750/
     Published/updated: Early Access since 2020-02-28 · Accessed: 2026-11-15 · Tier: A
     Supports: "a true FPV Drone Racing simulator… the goal is not to make the most HD/GoPro-esque visuals."

[S38] Liftoff: FPV Drone Racing — Steam news feed (Steam Web API) — https://api.steampowered.com/ISteamNews/GetNewsForApp/v2/?appid=410340
     Published/updated: post "Milestone 1.7.0 released!" dated 2026-02-10 · Accessed: 2026-11-15 · Tier: A
     Supports: Physics 6.0; wind simulation "Only available in single player Free Flight"; "5 different wind presets"; Lens FX.

[S39] The Drone Rules, 2021 (G.S.R. 589(E)) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 3(1)(l) green zone up to 400 ft/120 m (200 ft at 8–12 km from airports); 3(1)(n) model RPAS "operated within visual line of sight"; Rule 5 nano ≤ 250 g; Rule 21 mandatory DigitalSky check; Rule 22 permission for red and yellow zones; Rule 26 safe operation ("endanger the safety and security of any person or property"). Amendment status: dossier india-drone-law-in-force.

[S40] The Bharatiya Vayuyan Adhiniyam, 2024 (Act No. 16 of 2024) — Ministry of Law and Justice (MoCA copy) — https://www.civilaviation.gov.in/sites/default/files/2026-05/bharatiya-vayuyan-adhiniyam-2024-2_0.pdf
     Published/updated: 2024-12-11 (PDF posted 2026-05) · Accessed: 2026-11-15 · Tier: A
     Supports: s.2(3) "aircraft" = any machine supported by reactions of the air; s.26 wilfully flying to cause danger: up to 2 years, fine up to ₹1 crore, or both.

[S41] The Bharatiya Nyaya Sanhita, 2023 (No. 45 of 2023) — Gazette of India — https://egazette.gov.in/WriteReadData/2023/250883.pdf
     Published/updated: 2023-12-25 · Accessed: 2026-11-15 · Tier: A
     Supports: s.125 rash or negligent act endangering life or personal safety (3 months / ₹2,500; more with hurt or grievous hurt).

[S42] The Information Technology Act, 2000 (updated) — India Code — https://www.indiacode.nic.in/bitstream/123456789/13116/1/it_act_2000_updated.pdf
     Published/updated: updated text (PDF 2022-08) · Accessed: 2026-11-15 · Tier: A
     Supports: s.66E capturing or publishing a private-area image without consent: up to 3 years or ₹2 lakh; "regardless of whether that person is in a public or private place".

[S43] Draft Do's and Don'ts for Protected Monuments and Sites — Archaeological Survey of India — https://asi.nic.in/pdf/dosanddonts.pdf
     Published/updated: PDF modified 2026-08-19 · Accessed: 2026-11-15 · Tier: A
     Supports: drones listed among items not to bring; "Flying drones, using tripods, or filming without prior written permission issued by Competent Authority, is strictly prohibited."

[S44] Terms and Conditions for Filming — Ministry of Environment & Forests (via India Cine Hub) — https://indiacinehub.gov.in/sites/default/files/2024-05/ministry-of-environment-forests-terms-conditons-for-filming_0.pdf
     Published/updated: undated (uploaded 2024-05) · Accessed: 2026-11-15 · Tier: A
     Supports: "No filming between sun set and sun rise"; "Use of aircraft will not be permitted"; Chief Wildlife Warden's permission and script approval.

[S45] Aerial Filming permission — India Cine Hub (Ministry of Information & Broadcasting) — https://indiacinehub.gov.in/permission/aerial-filming
     Published/updated: page modified 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: "For filming at Airports / Aerial Filming permission, kindly apply at least two (2) months prior"; drone filming applied for via DigitalSky.

[S46] Order u/s 163 BNSS, ref. CP/XI(6)/163/(11)/2026 — Commissioner of Police, Brihanmumbai — https://mumbaipolice.gov.in/files/PressRelease/4080.pdf
     Published/updated: 2026-11-05 · Accessed: 2026-11-15 · Tier: A
     Supports: no flying of drones, remote-controlled microlights, paragliders etc. in the commissionerate from 00:01 on 14/11/2026 to 24:00 on 13/12/2026, except police surveillance or written permission from the DCP (Operations); punishable under BNS s.223.

[S47] Mexican tourist flies drone near India Gate; FIR registered — The Times of India — https://timesofindia.indiatimes.com/city/delhi/mexican-tourist-flies-drone-near-india-gate-fir-registered/articleshow/134841113.cms
     Published/updated: 2026-10-09 · Accessed: 2026-11-15 · Tier: B
     Supports: drone spotted around 7:40 am on 2 Oct 2026; operator traced on Kartavya Path; drone seized; FIR under BNS s.223(a) for breaching a police order of 20 Aug; the tourist said he was unaware; a videographer was booked near Janpath during BRICS.

[S48] Bareilly police seize 250 drones, warn of Gangster Act for spreading rumours — Hindustan Times — https://www.hindustantimes.com/cities/others/bareilly-police-seize-250-drones-warn-of-gangster-act-for-spreading-rumours-101754315886261.html
     Published/updated: 2025-08-04 · Accessed: 2026-11-15 · Tier: B
     Supports: 250 drones "used at weddings and private events" seized; "flying drones—even for private events—will require prior written permission".

[S49] Aviation Weather Handbook (FAA-H-8083-28B) — US Federal Aviation Administration — https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf
     Published/updated: PDF modified 2026-04-13 · Accessed: 2026-11-15 · Tier: A
     Supports: haze scatters short wavelengths, and visibility in haze "varies greatly" facing into or away from the sun; haze and smoke clear more slowly than fog; valley breeze up-slope by day, mountain breeze down-slope at night; convective turbulence most active on warm summer afternoons over barren surfaces; lee-side rotor zones "should be avoided".

[S50] Standard Operation Procedure – Weather Forecasting and Warning — India Meteorological Department — https://mausam.imd.gov.in/imd_latest/contents/pdf/forecasting_sop.pdf
     Published/updated: 2021-03 (PDF modified 2021-03-30) · Accessed: 2026-11-15 · Tier: A
     Supports: north Indian plains "one of the most fog-prone areas in the world"; hill fog at hill stations; Maharashtra, Gujarat, the southern peninsula and central India rarely see dense fog; episodic fog/smog spells of 10–30 days, 12–15 h, visibility below 200 m; May maximums above 40 °C over large parts of India; heat waves March–June; maximums above 45 °C mainly in Rajasthan and Vidarbha.

[S51] The Color of Clouds — NOAA JetStream (National Weather Service) — https://www.noaa.gov/jetstream/clouds/color-of-clouds
     Published/updated: undated (page modified 2026-11-15) · Accessed: 2026-11-15 · Tier: A
     Supports: at sunrise and sunset the low sun's light takes a longer path through dense air, scattering blue and leaving yellow, orange and red; haze and dust can make clouds yellow, orange or red.

[S52] Drag Equation — NASA Glenn Research Center, Beginner's Guide to Aeronautics — https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/drag-equation/
     Published/updated: 2025-07-01 · Accessed: 2026-11-15 · Tier: A
     Supports: D = Cd·ρ·V²·A ÷ 2; drag depends on air density, the square of velocity, shape and inclination; Cd is determined experimentally.

[S53] Vector Components — NASA Glenn Research Center — https://www.grc.nasa.gov/www/k-12/airplane/vectpart.html
     Published/updated: 2021-05-13 · Accessed: 2026-11-15 · Tier: A
     Supports: resolving a force into x and y components with sine and cosine (used to derive tan θ = D ÷ W).

[S54] Golden Hour Cliffside FPV Cruise — Oscar FPV (YouTube; Oscar Liang's channel) — https://www.youtube.com/watch?v=7jCtL_MSHAc
     Published/updated: 2023-03-17 · Accessed: 2026-11-15 · Tier: B (example footage, labelled creator)
     Supports: example of slow golden-hour cruising footage; description mentions flying alongside sunset spectators at a cliff beach (abroad).

[S55] Flying the World's Largest Statue with my FPV Drone — Oscar FPV (YouTube) — https://www.youtube.com/watch?v=dzC4FnMpcuk
     Published/updated: 2023-03-13 · Accessed: 2026-11-15 · Tier: B (labelled creator)
     Supports: description: permission obtained; "I only had one shot to capture this footage"; a big crowd watching; nerves. Location not stated, so it is not used as an India example.

[S56] Pretty impressive what you can achieve with an FPV drone under 100 grams — Oscar FPV (YouTube) — https://www.youtube.com/watch?v=SThdZqjCRkY
     Published/updated: 2023-11-25 · Accessed: 2026-11-15 · Tier: B (labelled creator)
     Supports: modified Pavo20 cinewhoop weighing 76 g without battery, with GPS Rescue, on stock tune and rates; an example of light cinematic footage.

[S57] DJI Neo 2 – product page — DJI — https://www.dji.com/global/neo-2
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: "equipped with omnidirectional obstacle sensing"; gesture control, SelfieShot, ActiveTrack; palm takeoff; motion-controller FPV flights with goggles.

[S58] Releases of betaflight/betaflight — GitHub (read via tools/github.js) — https://github.com/betaflight/betaflight/releases
     Published/updated: latest release 2026.6.2, 2026-09-16 · Accessed: 2026-11-27 · Tier: A
     Supports: 2026.6.2 is marked Latest; 2025.12.5 and 4.5.5 were released 2026-06-28; the 2026.6.2 notes list one I2C bug fix.

**Cross-referenced dossiers (not cited as sources):**

- *Opened this session for consistency (all "in review" on 2026-11-15):* `india-drone-law-in-force`,
  `india-fpv-goggles-vlos-legality`, `india-protected-places-heritage-wildlife`,
  `india-police-orders-and-security-areas`, `india-insurance-liability-privacy`, `simulators`,
  `flying-environment-india`, `hd-cameras-and-stabilisation`, `goggle-drones-and-dji-route`,
  `gps-failsafe-recovery`. Every specific fact taken from them was re-verified against the underlying
  source listed above. Their analyses and conclusions are attributed to the dossier by name, not
  re-verified: for example, that it is unsettled whether a spotter keeps goggle flight within VLOS.
- *Topic-ownership pointers only (not opened):* `india-airspace-map-zones`,
  `india-commercial-line-and-rpc`, `flight-modes-across-ecosystems`,
  `rates-stick-modes-angle-vs-acro`, `troubleshooting-and-tuning-basics`,
  `mountain-and-long-range-flying`, `flying-among-people-india`, `editing-colour-music`.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| — | — | (No review rounds yet.) | — | — |

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K22: green zone 400 ft/120 m; Rule 21 pre-flight check; Rule 26 safe operation | confirmed | Nothing. Rule 3(1)(l), 21 and 26 text read in the Gazette. | [S39] |
| K23: s.26 wilful dangerous flying, up to 2 years, fine up to ₹1 crore, or both | confirmed | Nothing. Section 26 text read in the MoCA PDF. | [S40] |
| K24: ASI "strictly prohibited" without written permission | corrected | Added that the source is a document titled "Draft" Do's and Don'ts (PDF dated 19 Aug 2026), so it is guidance, not statute. | [S43] |
| K25: apply at least 2 months ahead | corrected | The "two months" line sits under airport and aerial-filming permission; drone filming is applied for via DigitalSky. Wording made precise. | [S45] |
| K26: Mumbai ban 14 Nov to 13 Dec 2026, DCP (Operations) permission | confirmed | Nothing. Order text re-read; still within its dates on 27 Nov 2026. It is a rolling 30-day order, so recheck after 13 Dec. | [S46] |
| K27: India Gate seizure, FIR under BNS s.223(a), tourist unaware | confirmed | Nothing. Article text matches. | [S47] |
| K28: Bareilly seized 250 drones used at weddings and private events | confirmed | Nothing. Seizure line matches; the dossier's written-permission line was not re-read. | [S48] |
| K10, K17: Avata 2 weight 377 g, speeds 8/16/27 m/s (19 in EU), climb 6/9 m/s, 5,000 m, −10 to 40 °C, wind 10.7 m/s | confirmed | Nothing. Spec page re-read. | [S24] |
| K15, K13: Avata 2 Manual unstable above 3,000 m, 13 m/s, 7.9 m/s wind; braking 10 m and 30 m | confirmed | Nothing. Manual text re-read. | [S26] |
| K16, K17: Neo 2 151 g, speeds, 2,000 m takeoff altitude | confirmed | Nothing. Spec page re-read. Boomerang and gimbal tilt range not re-read. | [S28] |
| K1, K3, K9: Betaflight angle_limit 60 (10–80), thr_hover 0–100 | confirmed | Nothing in the values. Added that the latest release is now 2026.6.2 and that the CLI reference cited is for 2025.12. | [S21][S58] |
| K2: cinematic Actual rates 600–800, centre 50–150, expo 0.6–0.8 | confirmed | Nothing. Page re-read; freestyle ranges also match. | [S6] |
| K18: Winter Olympics, about 25 drones, 5-inch 600–800 g over 180 km/h, 243 g micro at 140 km/h | confirmed | Nothing. The author says the figures are reported or "apparently"; the PROBABLE rating stands. | [S4] |
| K20: simulator update dates (Uncrashed, The Zone, Liftoff, Mountain Surfer) | uncertain | Not re-checked. Steam news pages need JavaScript and the fetch budget was spent. Treat the dates as 15 Nov values. | [S32][S33][S35][S36][S38] |
| DJI Neo 2 and Avata 2 availability and legality in India | uncertain | Not claimed in this dossier (it defers to goggle-drones-and-dji-route). A search found no India-specific confirmation; one explainer says a 2022 import notice treats drone imports as prohibited and a later change was still only a draft. Not verified here. | web search, no source added |
| K29, K30: fog and golden-hour figures | uncertain | Not re-checked. K29 rests on a 2021 IMD procedure; K30 is our own calculation. | [S50][S51] |
