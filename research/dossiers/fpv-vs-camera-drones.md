# What "FPV" really means: how you see × who controls

- **Topic ID:** fpv-vs-camera-drones
- **Part:** A. The drone landscape
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

"FPV" (first-person view) describes **how you see**: a camera on the drone sends live video to a screen
in front of your eyes, usually goggles, so you see what the drone sees. On its own it says nothing about
**who is flying**. Control is a separate ladder: the drone can fly itself, hold still
with GPS whenever you let go, follow a motion controller that you point like a torch, level itself while
you steer, or, in acro (manual) mode, do exactly what your thumbs say and nothing more. In the hobby,
"FPV" usually means goggles plus acro, but since 2025 the two have come apart. DJI's Neo 2 can be flown
from your palm, a phone or goggles, with or without a manual mode. The Antigravity A1 and DJI Avata 360
let you look around a 360° view while software keeps the drone level. Some camera drones can even be
flown through goggles.

**What this means for you:** make two separate choices: how you want to see (your dream says goggles)
and how much of the flying you want to do yourself. If beautiful scenic footage is the main goal, a
camera drone beats FPV on quality per rupee and per hour of practice. If you want to fly like a bird,
diving and threading gaps, you need acro, and that path starts with a simulator. In India, the 250 g
line, the ban on importing complete drones and the visual-line-of-sight question decide which options
are realistic.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | In the hobby, "FPV" means flying while watching a live onboard-camera feed, usually in goggles; camera drones are usually flown by line of sight or on a phone screen | This guide's definitions: FPV = a viewing method; acro/manual = a control method | VERIFIED | [S1][S2] | 2026-11 |
| K2 | DJI camera drones can be flown through FPV goggles | Goggles 3 support Mini 4 Pro and Air 3, flown with RC 2/RC-N2 or RC Motion 3 | VERIFIED | [S6][S7] | 2026-11 |
| K3 | Lowest live-view latency of DJI screen controllers | ≈120 ms (Mini 5 Pro; Neo 2 with RC-N3/RC 2; Lito X1); ≈130 ms (Avata 360 with RC 2) | VERIFIED | [S8][S9][S17][S14] | 2026-11 |
| K4 | Lowest live-view latency of DJI goggle drones | 24 ms (Avata 2 + Goggles 3, 1080p/100) to 54 ms (Neo 2 + Goggles N3, 1080p/60) | VERIFIED | [S12][S9] | 2026-11 |
| K5 | Lowest latency of the DJI O4 Air Unit Pro on an open FPV quad | 15 ms (Goggles 3, racing mode); 19 ms (Goggles N3) | VERIFIED | [S19] | 2026-11 |
| K6 | Antigravity A1 video latency | "over 100 ms" (reviewer's observation; no maker figure found) | PROBABLE | [S29] | 2025-12 |
| K7 | In Betaflight, acro ("rate") is the default whenever no self-levelling mode is on: sticks set a rotation rate, and centred sticks hold the current attitude | Angle and Horizon are the self-levelling alternatives | VERIFIED | [S23][S3] | 2026-11 |
| K8 | Betaflight Angle mode default tilt limit | 60° (`angle_limit`; allowed range 10–80°) | VERIFIED | [S26] | firmware 2025.12 |
| K9 | Betaflight 2025.12 introduced Altitude Hold and Position Hold | GPS essential, magnetometer strongly recommended; holds within about 1–2 m | VERIFIED | [S24] | 2025-12 |
| K10 | Flight modes available with DJI RC Motion 3 | Normal and Sport only; it does not work with flight simulators | VERIFIED | [S7] | 2026-11 |
| K11 | DJI Avata 2 Manual mode | Needs FPV Remote Controller 3; disables precise hovering and auto-brake; up to 27 m/s (19 m/s in the EU) | VERIFIED | [S12][S13] | 2026-11 |
| K12 | DJI Neo 2 Manual mode | Added in aircraft firmware V01.00.0400 (7 Nov 2025); needs Goggles N3/Goggles 3 + FPV Remote Controller 3; DJI calls it entry-level and not for dives, Split-S or power loops | VERIFIED | [S11][S10] | 2026-11 |
| K13 | DJI Avata 360 has no Manual (acro) mode | Normal and Sport (plus Cine with RC 2) only | VERIFIED | [S15][S42][S43] | 2026-07 |
| K14 | Antigravity A1 has no stick controller and no acro mode | Grip motion controller only (FreeMotion and "FPV" modes); C/N/S speed modes | VERIFIED | [S29][S45][S49] | 2026-08 |
| K15 | DJI Mini 5 Pro takeoff weight | 249.9 g ± 4 g with the standard battery; ≈295.7 g with Battery Plus (derived: 249.9 − 71.2 + 117) | VERIFIED | [S8] | 2026-11 |
| K16 | DJI Neo 2 takeoff weight | 151 g (160 g with the O4 digital transceiver) | VERIFIED | [S9] | 2026-11 |
| K17 | DJI Avata 2 takeoff weight | ≈377 g | VERIFIED | [S12] | 2026-11 |
| K18 | DJI Avata 360 takeoff weight | ≈455 g per DJI; pre-launch reports said "around 400 g" | VERIFIED (DJI figure) | [S14][S30] | 2026-11 |
| K19 | Antigravity A1 takeoff weight | 249 g (standard battery); 291 g (high-capacity battery) | VERIFIED | [S20] | 2025-12 |
| K20 | HoverAir X1 PRO / PROMAX weight | 192 g, battery included | VERIFIED | [S21] | 2026-11 |
| K21 | Weight of 5-inch bind-and-fly (BNF) FPV quads | 391–490 g before battery and action camera | PROBABLE | [S36] | 2025-02 |
| K22 | Weight of 65 mm tiny whoops | ≈18–20 g dry (BetaFPV Air65: 17.1 g) | PROBABLE | [S35] | 2025-08 |
| K23 | Indian weight classes | Nano ≤ 250 g; micro > 250 g to ≤ 2 kg (maximum all-up weight including payload) | VERIFIED | [S50] | 2021 text (amendments: india-drone-law-in-force) |
| K24 | India defines a "model remotely piloted aircraft system" as one operated within visual line of sight | Drone Rules 2021, Rule 2(1)(n) | VERIFIED | [S50] | 2021 text |
| K25 | DJI states that flying with goggles does not satisfy visual line of sight (VLOS) and that some regions require a visual observer | Avata 2 and Avata 360 user manuals | VERIFIED | [S13][S15] | 2026-03 |
| K26 | India's drone import policy of 9 Feb 2022 bans importing foreign drones and frees the import of drone components | As stated by the Ministry of Civil Aviation in Dec 2023; status in Nov 2026 is verified by india-import-customs. A 27 Nov 2026 search found no later DGFT change, but we did not open DGFT's own notice list | VERIFIED (as of 2023-12); no 2026 change found, not confirmed from DGFT | [S51] | 2023-12 |
| K27 | Maximum takeoff altitude of DJI Neo 2 | 2,000 m (Avata 2: 5,000 m; Avata 360: 4,500 m; A1: 4,000 m; Mini 5 Pro: 6,000 m with the standard battery) | VERIFIED | [S9][S12][S14][S20][S8] | 2026-11 |
| K28 | Simulator time recommended before buying a first FPV drone | At least 5–10 h; 10+ h to master acro | PROBABLE | [S1] | 2026-09 |
| K29 | Detail in a flat view reframed from 8K 360° video | 7,680 px around 360° ≈ 21 px per degree, so a 100° view holds ≈2,100 px of real detail (derived); reviewers say "not true 4K" vs "roughly 4K" | UNCERTAIN | [S14][S30][S45] | 2026 |
| K30 | RBI reference rates used for every ₹ conversion in this dossier | ₹94.1997 per US$; ₹124.6140 per £; ₹104.1814 per € (13 Nov 2026). On 27 Nov 2026 the RBI rates had moved to ₹92.9139 / ₹121.9563 / ₹102.0086, so every ₹ figure below is about 1–2% higher than today's conversion | VERIFIED for 13 Nov; OUTDATED by 27 Nov | [S53] | 2026-11-13 |

## 3. Detailed findings

### 3.1 What does FPV mean in the hobby, and how does it differ from flying a camera drone on a phone?

**The words.** Oscar Liang defines FPV as the pilot seeing what the drone's camera sees, in real time,
through video goggles, and contrasts it with camera drones, which are "usually flown line-of-sight or by
viewing a smartphone screen" [S1]. His shorter overview goes further
and calls FPV drones "fully manual" [S2]. Antigravity's own FPV guide says the same: FPV drones are fully
manual and their main mode, acro, has no automatic stabilisation [S4]. HoverAir describes FPV drones as
racing machines that give up automatic hovering and safety sensors [S5]. In everyday hobby speech,
"FPV" therefore bundles three things:

1. **Goggles** (a head-mounted screen) rather than a phone;
2. **Low-latency live video**, fast enough to steer by at speed;
3. **Manual control** (acro), with no automatic levelling or position holding.

These three used to travel together. Since 2024–2026 they no longer do, so this guide uses **"FPV" for
the viewing method only** and **"acro" or "manual" for the control method**. The evidence that the two are
independent:

- **Camera drones in goggles.** DJI Goggles 3 support the Mini 4 Pro and Air 3, which can be flown with an
  ordinary RC 2 or RC-N2 controller while the live view appears only in the goggles [S6]. The RC Motion 3
  motion controller also lists both [S7]. A classic camera drone can therefore be flown "FPV" with
  GPS-assisted control.
- **Goggle drones without goggles.** The Avata 360 can be flown with screen controllers (RC 2, RC-N2,
  RC-N3) as well as with goggles [S16][S14]. DroneXL's reviewer points to the RC 2 for anyone who gets
  motion-sick in goggles [S41]. The Neo 2 supports palm, gesture, phone-app, voice and remote-controller
  control [S10].
- **FPV view without manual control.** The Antigravity A1 has no stick controller and no acro mode [S29];
  the Avata 360 offers only self-levelling Normal and Sport (and Cine with RC 2) [S15][S43].
- **Manual control without FPV.** Acro can be flown by line of sight, but it is a different and harder
  skill than acro in goggles [S3].
- **Open-source FPV quads that hold position.** Since Betaflight 2025.12, a GPS-equipped FPV quad can be
  set up to hover hands-off [S24].

**Phone versus goggles: the measurable difference is latency, not just the screen.** Latency is the delay
between something happening and you seeing it. DJI's lowest figures are about 120–130 ms for its screen
controllers [S8][S17][S9][S14], 24–54 ms for its goggle drones [S12][S18][S9] and 15–19 ms for its O4
Air Unit Pro on an open FPV quad [S19] (Table 4.3). At speed this matters because the drone keeps moving
while the picture is late: distance flown blind = speed × latency, so 120 ms at 18 m/s is 2.2 m, while
24 ms at the Avata 2's 27 m/s Manual-mode top speed is 0.65 m (Table 4.4). Oscar Liang calls the
Antigravity A1's latency of over 100 ms "very high by FPV standards", acceptable for slow cinematic
cruising but not for proximity flying [S29].

**Phone control is deliberately limited.** On the Neo 2, the phone app's virtual joysticks are meant only
for fine-tuning position during a shot or bringing the drone back; DJI caps app-controlled flight at 60 m
height and points users to a real controller for "a professional flight control experience" [S10].

**"FPV" on toy boxes.** Toy camera drones on Indian shop sites can carry the label too. For example,
Robocraze lists an H66 advertised with "WiFi FPV", headless mode and altitude hold at ₹3,487 (MRP
₹5,999), listing updated 15 Nov 2026 [S54]. That label means phone-screen video over Wi-Fi, not the
hobby meaning. Oscar Liang
advises that toy drones are poor trainers for FPV, and that most are flown by line of sight [S2].

### 3.2 Where do the 2026 products sit on the grid?

**The two axes.** Viewing (columns): **V1** line of sight (your eyes on the drone), **V2** a screen
(phone, tablet or screen controller), **V3** goggles with a fixed forward view, **V4** 360° look-around
goggles (head-tracked). Control (rows), from most automated to most manual:

- **C1 Autonomous.** The drone flies a pattern itself: follow-me, orbit, QuickShots, waypoints, return to
  home.
- **C2 GPS/vision-assisted sticks.** The stick sets a speed and direction; let go and the drone brakes and
  hovers on the spot. DJI's Normal mode is described as able to "hover precisely" [S15][S13]. INAV's Cruise
  and Position Hold [S28] and Betaflight 2025.12 Position Hold [S24] are the open-source equivalents.
- **C3 Motion controller.** A handheld controller you point or tilt, with a trigger for thrust. This is a
  different *input device* layered on C2, not a separate control law: RC Motion 3 supports only Normal and
  Sport modes [S7]. Antigravity's Grip works the same way, and the A1 keeps the horizon level at all times
  [S29].
- **C4 Self-levelling without position hold.** The stick sets a tilt angle; let go and the drone levels,
  but it keeps drifting with its momentum and the wind, and you manage height with the throttle
  (Betaflight Angle/Horizon [S23]; INAV Angle [S27]). DJI drones fall back to a similar "ATTI" state when
  satellite and vision positioning both fail [S15].
- **C5 Acro / manual.** The stick sets a rotation rate; let go and the drone holds whatever attitude it is
  in [S23][S3]. On a fixed wing, INAV's MANUAL mode has no stabilisation at all [S27].

**The grid with dated product placement (as of 15 Nov 2026):**

| Control ↓ / Viewing → | V1 Line of sight | V2 Screen (phone / screen controller) | V3 Goggles, forward view | V4 360° head-tracked goggles |
|---|---|---|---|---|
| **C1 Autonomous** | HoverAir X1 PRO/PROMAX palm launch and follow [S21]; Neo 2 palm and gesture shots [S10] | Neo 2 app QuickShots [S10]; Mini 5 Pro ActiveTrack, QuickShots, waypoints [S55]; HoverAir with Beacon preview [S21] | Return-to-home on DJI goggle drones [S13]; INAV wing waypoints and RTH [S28]; Betaflight GPS Rescue (failsafe) [S23] | A1 tracking and automated moves [S29]; Avata 360 FocusTrack and other intelligent modes (360° mode only) [S15] |
| **C2 GPS/vision-assisted** | Any camera drone watched directly; toy drones with altitude/optical-flow hold, partly [S54] | Mini 5 Pro [S8]; Lito X1/Lito 1 [S17]; Neo 2 with RC-N3 or RC 2 [S10]; Avata 360 with RC 2 [S14]; HoverAir Beacon + JoySticks [S21] | Avata 2 and Neo 2 in Normal/Sport [S13][S31]; Mini 4 Pro and Air 3 with Goggles 3 + RC 2 [S6]; Avata 360 single-lens mode [S30]; INAV wing Cruise/Loiter [S28]; GPS quad with Betaflight 2025.12 Position Hold [S24] | Avata 360 in 360° mode, Normal/Sport [S15]; A1, C/N/S [S29] |
| **C3 Motion controller** | — (motion controllers need goggles [S7][S10]) | — | RC Motion 3 with Avata 2, Neo 2, Avata 360 (single-lens), Mini 4 Pro, Air 3 [S7][S10][S15] | A1 Grip in FreeMotion or "FPV" mode [S29]; Avata 360 + RC Motion 3 with head tracking [S15] |
| **C4 Self-levelling only** | Toy drones [S2]; tiny whoop practised by line of sight in Angle mode [S1] | Toy "WiFi FPV" camera drones [S54] | BNF tiny whoop or RTF kit in Angle/Horizon [S23][S40]; INAV wing in Angle [S27] | — |
| **C5 Acro / manual** | Line-of-sight acro (possible, but a harder, separate skill) [S3] | — (DJI's Manual mode requires goggles + FPV Remote Controller 3 [S13][S11]) | 5-inch freestyle quad; whoop in acro [S23]; Avata 2 Manual [S13]; Neo 2 Manual, entry-level [S10]; INAV wing Acro/Manual [S27] | **Nothing on sale**: Avata 360 has no Manual mode [S42][S43]; A1 has no sticks [S29] |

The classic hobby FPV corner is **V3 × C5** (goggles plus acro). The classic camera-drone corner is
**V2 × C1/C2** (screen plus GPS and automation). The 2025–26 hybrids fill the middle, and the **V4 × C5**
cell is empty: DroneXL reports that DJI had Manual mode in early Avata 360 beta firmware and removed it
before launch [S42].

**Product notes (placement only; full specs and Indian availability belong to
goggle-drones-and-dji-route):**

- **DJI Mini 5 Pro** (released 17 Sep 2025 [S34]). Screen and GPS camera drone with autonomous modes
  (ActiveTrack, QuickShots, waypoints) [S55]. Hover accuracy is ±0.1 m vertical and ±0.3 m horizontal
  with vision positioning [S8]. We found no DJI statement that it works with goggles or RC Motion 3: the
  Goggles 3 and RC Motion 3 FAQs list the Mini 4 Pro and Air 3, not the Mini 5 Pro, and the Mini 5 Pro's
  own spec and FAQ pages do not mention goggles [S6][S7][S8][S55].
- **DJI Lito X1 / Lito 1** (23 Apr 2026). Entry camera drones "aimed squarely at first-time pilots"; not
  offered in the US [S46]. About 249 g with the standard battery; ≈120 ms live view with a remote
  controller [S17]. Screen, GPS and autonomous only; no goggle or manual support reported [S46].
- **DJI Neo 2** (launched globally in November 2025 [S48]). Spans a large part of the grid: palm,
  gesture, voice, app and remote control [S10]; Goggles N3 or Goggles 3 with RC Motion 3 or FPV
  Remote Controller 3 [S10]; Easy ACRO with the motion controller (firmware V01.00.0200, 30 Oct 2025)
  and Manual mode with the FPV controller (V01.00.0400, 7 Nov 2025) [S11]. Its standard video link is
  Wi-Fi; goggle flying uses the optional O4 transceiver module, which Oscar Liang lists as an extra
  purchase for acro [S9][S31]. His verdict: "more of a camera/selfie drone that happens to have manual
  mode" [S31].
- **DJI Avata 2** (April 2024 [S32]). A goggle-only drone: Normal and Sport, with a 1 m/s Beginner mode on
  the first flight; RC Motion 3 with Easy ACRO; Manual with FPV Remote Controller 3 [S13]. Obstacle
  sensing covers only downward and backward positioning [S12].
- **DJI Avata 360** (26 Mar 2026 [S16]). Screen controllers or goggles; single-lens or 360° mode. In 360°
  mode, head tracking moves your view without changing the flight direction, and a "Vision Assist" inset
  shows the way the drone is going [S15]. Normal, Sport and Cine; Easy ACRO; no Manual [S15][S42][S43].
- **Antigravity A1** (launched 4 Dec 2025 [S49]). Goggles-only 360° viewing. In FreeMotion mode the drone
  flies wherever you point the Grip, regardless of where you look; in its "FPV mode" you tilt the Grip to
  steer [S29]. Space.com's reviewer adds that "it's not really an FPV mode; that's just a name" [S49]. No
  stick controller, no acro [S29], and DroneXL's review (updated 15 Aug 2026) still describes the Grip as
  the only control [S45].
- **HoverAir X1 PRO/PROMAX** (on sale November 2026). A self-flying camera: palm launch, "No remote, no
  learning curve", 15 flight modes, AI follow at up to 42 km/h; optional Beacon (OLED preview) and
  JoySticks for manual control; no goggles [S21]. HoverAir's VERSA (Indiegogo, 13 Aug 2026; under 230 g)
  extends the self-flying idea to a handheld gimbal camera [S22].
- **BNF tiny whoop**, e.g. BetaFPV Air65 (US$80.99; ExpressLRS receiver; analog 25–400 mW video
  transmitter; 4-minute flights on a 260 mAh battery) [S39]. Goggles or line of sight; Betaflight Angle,
  Horizon and Acro; no GPS. Ready-to-fly (RTF) kits such as BetaFPV's Cetus X bundle a radio and analog
  goggles. BetaFPV lists position hold as supported on the kit's proprietary "Cetus FC" version and not on
  its Betaflight version [S40]; how that hold works is for flight-modes-across-ecosystems to verify.
- **5-inch acro quad.** Goggles; acro by default [S23]. Many current BNFs ship with a GPS module (the
  February 2025 prices Oscar Liang compared include GPS) [S36], which Betaflight uses for GPS Rescue
  [S23]; since 2025.12 such a quad can also be configured to hold position [S24]. 391–490 g before
  battery and camera [S36]; 5–7 minutes per 4S 1500 mAh or 6S 1100 mAh pack [S1].
- **INAV FPV wing.** Goggles; launching and landing are the hardest part for beginners [S38]. Manual (no
  stabilisation), Acro, Angle and Horizon [S27]; Cruise (course plus altitude hold), Loiter and RTH [S28].
  A wing cannot hover: INAV's "position hold" for a plane is a loiter circle [S28].

**What each cell family can and cannot do:**

| Cell family | Can | Cannot |
|---|---|---|
| Screen × GPS/autonomous (Mini 5 Pro, Lito) | Hover, frame calmly, shoot stills and long takes, recover by letting go | Immerse you; fly aggressive or inverted lines |
| Line of sight × autonomous (HoverAir, Neo 2 palm) | Film you hands-free; launch from a palm | Let you pilot creatively; be watched through a screen while you are busy |
| Goggles × GPS/motion (Avata 2 or Neo 2 in Normal, A1, Avata 360) | Give the "I am up there" feeling with minimal training [S32]; brake and hover; canned Easy ACRO tricks | Flips, rolls or dives under your own control (Normal/Sport only [S7]); teach transferable FPV skills [S31] |
| 360° × GPS/motion (A1, Avata 360) | Let you look anywhere while flying; frame shots after the flight [S30] | Fly acro; deliver true 4K in a reframed flat view (see §3.4) |
| Goggles × self-levelling (whoop in Angle) | Teach throttle and orientation safely and cheaply | Hold position or height; flip (Angle mode caps tilt at 60° by default [S26]) |
| Goggles × acro (5-inch, whoop, Avata 2 Manual) | Everything: dives, gaps, inverted flight, power loops | Stop or hover by itself; forgive mistakes |
| Line of sight × acro | Rescue a quad when video fails; old-school aerobatics | Feel intuitive: orientation flips when the drone turns towards you [S3] |

### 3.3 What can only be done in acro, and what is easier with stabilisation?

**What the stick actually commands.** In GPS-assisted Normal mode the stick sets where the drone goes,
and releasing it brakes and holds position [S13][S15]. In Angle mode the stick sets a tilt angle up to a
limit (60° by default in Betaflight [S26]); centred sticks give level flight, but nothing cancels momentum
or wind [S23]. In acro the stick sets a rotation rate; if you pitch forward 30° and let go, the quad stays
at 30° until you correct it [S3]. Betaflight's own documentation calls this default mode "Rate", "Acro"
or "Manual" [S23].

**Only acro gives you:**

- **Flips, rolls and inverted flight under your own control.** Angle mode cannot flip [S3]. Motion
  controllers fly only Normal and Sport [S7]. DJI's Easy ACRO is a menu of one-button canned tricks
  (flip, roll, 180° drift) [S13][S15], which Oscar Liang found "pretty pointless" for anyone past
  beginner level, with pauses between moves that look bad on video [S32]. The Avata 360 "fakes" flips and
  rolls automatically [S30].
- **The big freestyle and scenic lines.** DJI lists Dive, Split-S, Power Loop and Yaw-Spin as
  high-manoeuvrability actions that even the Neo 2's entry-level Manual mode is not suited to [S10].
  Oscar Liang credits acro with "better control through turns and dives" and full freedom for freestyle
  [S3].
- **Momentum-carrying, banked flight.** Following a ridge, diving a cliff face, threading trees at speed.
  Power matters as much as mode here: a 5-inch quad can exceed 150 km/h, while the Avata 2 tops out
  around 100 km/h, struggles in winds above 30 km/h, has a 500 m height cap and its prop guards spoil
  smooth dives [S33]. Even in Manual mode the Avata 2 "struggles to recover from dives and inverted
  moves" [S32].

**Stabilisation makes these easier:**

- **Hovering, take-off, landing and slow flight.** Angle mode is the safest and easiest at the very
  beginning [S3]. DJI's Normal mode holds position precisely, and the Avata 2 starts life in a 1 m/s
  Beginner mode [S13]. Oscar Liang calls the Neo 2's Normal mode "FPV with training wheels" [S31].
- **Calm framing and long takes.** Gimbal camera drones and 360° reframing are built for this (§3.4).
- **Not hitting things at low speed.** The Mini 5 Pro, Neo 2 and Avata 360 carry omnidirectional
  obstacle sensing [S8][S9][S14]; on the Avata 360 and Neo 2, Sport mode switches it off [S15][S31].
- **Getting home.** RTH and loiter are stabilised, autonomous functions [S13][S28].

**Stabilisation has failure modes of its own.** DJI drones drop into ATTI and drift if satellite and
vision positioning both fail [S15]. The A1 senses obstacles only ahead and below, and only in C and N
modes [S29]. A Betaflight quad with a wrong compass reading can tilt hard, circle or "fly away at speed"
when Position Hold is switched on [S24].

**Skill transfer.** Oscar Liang's view is that a motion controller is fun and easy but "does not teach
real FPV skills" [S31], and that long periods in self-levelling modes, including flying DJI camera
drones, build habits that do not transfer to acro [S3]. Whether a beginner should start in Angle or go
straight to acro is contested; that debate belongs to rates-stick-modes-angle-vs-acro.

### 3.4 How does the footage differ per cell?

| Cell / example | Camera and stabilisation | What the footage looks like |
|---|---|---|
| Screen × GPS: Mini 5 Pro | 1-inch, 50 MP sensor; 3-axis mechanical gimbal; 4K up to 120 fps; 36 min maximum (21 min "typical") per battery [S8]; 225° of gimbal roll for rotating shots [S55] | Level, steady, "tripod in the sky"; the camera points independently of the drone's tilt |
| Screen × GPS: Lito X1 / Lito 1 | Lito X1: 1/1.3-inch 48 MP, 3-axis gimbal [S17]; Lito 1: 48 MP 1/2-inch sensor [S46] | As above, smaller sensor |
| Autonomous: HoverAir X1 PROMAX | 1/1.3-inch, 8K/30 (PROMAX only); 2-axis gimbal with horizon levelling [S21] | Follow and orbit clips of you; framing chosen by the drone |
| Goggles × GPS/manual: Neo 2 | 1/2-inch; 2-axis gimbal (tilt, roll); RockSteady, or stabilisation off for Gyroflow when paired with goggles; 4K/100 only with a motion controller or remote [S9] | Social-media quality; Oscar Liang: the Mini 5 Pro is "way better" for image quality [S31] |
| Goggles × GPS/manual: Avata 2 | 1/1.3-inch; 155° lens; single-axis tilt gimbal plus RockSteady/HorizonSteady; can be switched off for Gyroflow [S12] | Banking "FPV look" with horizon correction; camera tilt adjustable mid-flight, unlike most FPV quads [S33]; no 24 fps [S33] |
| Goggles × acro: 5-inch with DJI O4 Pro or an action camera | O4 Pro: 1/1.3-inch, 4K up to 120 fps, RockSteady or stabilisation off for Gyroflow [S19]; or a GoPro for 24 fps [S33] | The camera is fixed to the frame, so "the footage is the flight": every bank and dive is in the shot; stabilisation is digital or in post |
| Goggles × acro: analog whoop | Small analog camera; footage is usually the goggles' DVR recording of the live feed [S40] | Low resolution; a training tool, not a filming tool |
| 360°: Avata 360 | Two 1/1.1-inch sensors; 8K/60 360°; single-lens mode up to 4K/60; 360° "virtual gimbal" [S14] | Drone removed from view [S30]; you choose angles after the flight; heavy editing |
| 360°: Antigravity A1 | Dual 1/1.28-inch; 8K/30 (5.2K/60); software stabilisation, no mechanical gimbal [S49] | "Invisible" drone [S49]; reframe in Antigravity Studio [S29] |
| FPV wing (INAV) | Whatever camera is fitted | Long, smooth glides; cannot hover, circles to "hold" [S28] |

**The 360° resolution trade-off (derived; sources disagree).** An 8K 360° frame is 7,680 px wide and
covers 360°, which is about 21.3 px per degree [S14]. A flat view with a 100° field of view therefore
holds about 2,100 px of real detail across. A full 3,840 px (4K) width would need a view about 180°
wide. DroneXL describes reframed A1 output as "roughly 4K quality depending on how tight you frame"
[S45]; Oscar Liang lists "not true 4K when reframed" as an Avata 360 drawback [S30]. The arithmetic
supports Oscar Liang: a 4K export from a normal field of view is upscaled. In return you get freedom to
frame later. Oscar Liang calls this "fly first, frame later" workflow powerful, at the cost of more
editing [S30].

### 3.5 How do learning time, crash frequency and crash cost change across the grid?

No study measures crash rates across these categories. The table below combines manufacturer statements
and expert reviews, labelled by source. Detailed hour-by-hour timelines belong to
learning-curve-timeline.

| Cell / example | First useful flight | Getting good | Crash likelihood (why) | What a crash typically costs |
|---|---|---|---|---|
| Autonomous (HoverAir) | Minutes: "No remote, no learning curve" [S21] | Learning the modes and safe places | Low in open areas (not quantified) | Not quantified; maker's repair route |
| Screen × GPS (Mini 5 Pro, Lito) | Quick: "the average person can quickly learn to fly a camera drone" [S1] | Camera craft, planning, airspace | Low in Normal mode: omnidirectional sensing and braking [S8][S17] | Expensive aircraft; repairs through the maker's service (Indian route: goggle-drones-and-dji-route) |
| Goggles × GPS/motion (Neo 2, Avata 2, A1, Avata 360) | Fast: the A1 Grip has a "minimal" learning curve [S29]; the motion controller is "extremely easy to learn" [S31]; Avata 2's first flight is limited to 1 m/s [S13] | Quick, within the assisted limits: new users fly "with minimal training" [S32] | Moderate: the Avata 2 has no forward obstacle sensing [S12]; on the Avata 360 and Neo 2, Sport mode disables sensing [S15][S31] | The Avata 2 is "not made for crashes" [S33], and the A1 and Neo 2 are not built for hard crashes either [S29][S31]. Oscar Liang cracked an Avata 2 prop guard within a week [S32]. DJI Care Refresh: about US$59 a year, US$50 for the first replacement, US$200 after that (US pricing, 2025) [S33]. A1 repairs other than lenses and props go back to Antigravity [S29]. Avata 360 replacement lenses about €25 each [S44] |
| Goggles × Manual on a DJI drone (Avata 2, Neo 2) | Oscar Liang: start in Normal and "spend plenty of time in simulators" first [S1] | Not quantified (learning-curve-timeline); the Neo 2 "reaches its limits quickly" when pushed [S31] | High while learning; DJI warns about enabling Manual below 5 m or near obstacles [S13] | As above; home repair is "almost impossible" [S33] |
| Goggles × Angle → acro (tiny whoop) | After 5–10 h in a simulator [S1] | Acro basics: "a few attempts" to "a few days"; true confidence "much longer" [S3] | High but harmless: whoops "withstand crashes that would be costly for bigger quads" [S35] | Whole drone about US$81–95 [S39][S35] |
| Goggles × acro (5-inch) | After simulator and whoop practice | Confidence takes "much longer" than the basics [S3]; numbers: learning-curve-timeline | High: "Drones crash and break—that's just the reality of FPV" [S36]; aim for 100+ crashes before buying premium gear [S1] | Repairable with cheap parts and "cheaper and easier to fix" than an Avata 2 [S33]; batteries US$20–40 against about US$100 for DJI [S33] |
| Goggles × INAV (FPV wing) | Launching and landing are "often the most intimidating parts" [S38] | Not quantified | Mostly at launch and landing | Not quantified |

**Pattern.** Moving down the control axis (towards acro) raises learning time and crash frequency but
lowers the cost per crash, because acro platforms are built to crash and be repaired. Moving up the axis
does the opposite: you crash rarely, but each crash is expensive and usually needs the manufacturer.

### 3.6 For the scenic dream, how does each option score?

**Scores are this dossier's synthesis of the sourced facts above, not sourced facts themselves.** Scale
1–5; for skill, legal burden and cost, 5 is the easiest, lightest or cheapest. "Indian legal burden"
combines the weight class (§5), whether goggles raise the visual-observer question (§3.9) and whether a
complete foreign drone must be found through a lawful Indian channel (§5). ₹ figures are conversions of
foreign list prices at RBI rates of 13 Nov 2026 [S53], not Indian prices (Table 4.2).

| Option | Immersion | Scenic footage | Skill needed (5 = easiest) | Indian legal burden (5 = lightest) | ₹ cost (5 = cheapest) | One-line reason |
|---|---|---|---|---|---|---|
| A. Sub-250 g camera drone on a screen (Mini 5 Pro, Lito) | 1 | 5 | 5 | 4 | 3 (≈₹35,000–72,000) | Best footage per rupee and per hour; Mini 5 Pro straddles 250 g |
| B. Neo 2 with goggles (P4, small) | 4 | 2 | 4 | 3 | 3 (drone ≈₹22,000 plus goggles and controller, not priced here) | Cheapest DJI route into goggles; small sensor; rated only to 2,000 m takeoff altitude |
| C. Avata 2 (P4, Avata-class) | 5 | 3 | 4 in Normal, 2 in Manual | 2 | 2 (current price not verified) | Strong immersion and real Manual mode; micro class; DJI-only repairs |
| D. Antigravity A1 (360°, nano) | 5 | 4 | 5 | 3 | 2 (≈₹1.13 lakh at the US$1,199 Amazon price of Aug–Sep 2026; UNCERTAIN) | Look-around immersion and framing later; no acro |
| E. Avata 360 (360°, micro) | 5 | 4 | 4 | 2 | 2 (≈₹98,000–1.03 lakh for the Motion Fly More Combo) | Two camera modes; micro class; no Manual |
| F. HoverAir X1 PRO/PROMAX (self-flying) | 1 | 3 | 5 | 4 | 3 (≈₹66,000) | Hands-free; not FPV |
| G. BNF or RTF tiny whoop (P1/P2) | 4 | 1 | 2 | 4 | 5 (≈₹7,600 drone; ≈₹22,600 RTF kit) | The training tool; cheap crashes |
| H. Sub-250 g digital cinematic quad (P3) | 5 | 4 | 1–2 | 3 | 3 (priced in beginner-products-2026) | The FPV road to scenic flying; nano if kept ≤ 250 g |
| I. 5-inch acro quad + action camera | 5 | 5 for dynamic shots | 1 | 2 | 3 (BNF ≈₹32,000–65,500 plus goggles and radio) | Power for dives and wind; micro class |
| J. INAV FPV wing | 4 | 3 | 2 | 2 | not verified | Long, calm glides; cannot hover; mostly micro |

Two honest conclusions follow:

- **For scenic footage alone, a camera drone wins.** Option A has the largest sensor, a 3-axis gimbal and
  the longest flights [S8], needs the least skill [S1] and avoids the goggles question entirely. Oscar
  Liang lists "scenic travel videos" as a core camera-drone use [S2]. If the learner's real goal were
  "great shots of beautiful places", we would recommend A and say so plainly.
- **For the learner's actual dream ("put on goggles and fly … as if I were the one flying"), the
  destination is H or I and the road runs through G.** Options B–E deliver the first-person *feeling*
  sooner, but cap how much of the flying you do yourself (§3.3) and come with micro-class weight (C, E),
  limited repairability and uncertain Indian availability (§5).

### 3.7 The "is it real FPV?" debate, stated fairly

- **"FPV is the view" position.** If you fly through goggles on a live feed, it is FPV by definition [S1].
  Oscar Liang lists the Avata 2 among his beginner bind-and-fly recommendations as "stabilized FPV
  flying" [S2]. DroneDJ described the Neo 2's Manual-mode update as bringing it "closer to a true FPV"
  experience [S47]. DJI calls the Avata 2's Manual mode "Classic FPV aircraft control mode" [S13].
- **"FPV means manual flying" position.** Hobby and industry texts often define FPV drones as fully manual
  [S2][S4][S5]. Space.com's reviewer calls the A1 "a camera drone, not an FPV drone" that happens to use
  FPV goggles [S49]. Oscar Liang says the Neo 2 is a selfie drone "that happens to have manual mode"
  [S31]. DroneXL calls the Avata 360's lack of acro "a real limitation for experienced FPV pilots" and its
  head-tracked view "closer to being inside the scene than piloting a vehicle" [S43].
- **What each side gets right.** The first side is right about the words. The second is right about
  skills and freedom: motion controllers fly only Normal and Sport [S7], the Neo 2's Manual mode is
  explicitly entry-level [S10], the Avata 2 is underpowered next to a freestyle quad [S32][S33], and DJI
  drones cannot be repaired at home [S33]. A community comment on Oscar Liang's Avata 2 review (Tier C)
  sums up the beginner's experience: the Avata 2 flies as a camera drone in its assisted modes and as an
  FPV drone in Manual mode [S32].
- **How we teach it.** Use two words. "Is the Avata 2 real FPV?" Yes, and in Manual mode it is real acro
  too, within its power limits. "Is the A1 real FPV?" It is real FPV *viewing* with no manual flying. The
  dispute is about vocabulary plus a fair worry about whether skills transfer.

### 3.8 A "start here if your dream is X" rule

**The rule in one line:** choose the column by how you want to see and the row by how much of the flying
you want to do yourself. If your dream lives anywhere in the acro row, start a simulator with a real
radio this week, whatever else you buy. It is the first step of paths P1, P2, P3 and P5. Note that DJI's
RC Motion 3 cannot be used in simulators [S7], while DJI's FPV Remote Controller 3 works with most FPV
simulators [S32].

| If your dream is… | Start here | Canonical path | Why, and the catch |
|---|---|---|---|
| Beautiful scenic photos and video with the least practice | A sub-250 g camera drone flown on a screen | Not an FPV path | Best footage per ₹ and per hour [S8][S1]; not immersive |
| To feel you are flying through the scenery this season, with safety nets | A goggle drone in Normal mode: Neo 2 class (nano) or Avata class (micro) | P4, only where lawfully obtainable in India | Quick to learn [S29][S31]; limited acro [S10][S32]; DJI-dependent repairs [S33]; Neo 2 rated only to 2,000 m [S9] |
| To look around freely and choose your shots later | A 360° drone: A1 (nano) or Avata 360 (micro) | P4 variant | Most immersive viewing [S30]; no acro [S29][S43]; heavy editing [S30] |
| To fly like a bird (dives, gaps, banking turns) as a lifelong skill | Simulator and ExpressLRS radio now, then a whoop, then a sub-250 g cinematic quad | P1 or P2 → P3, then P5 if wanted | Simulator first [S1]; days to feel comfortable in acro, much longer to be confident [S3]; cheapest crashes [S35]; full freedom [S3] |
| Long, calm glides over big landscapes | An INAV FPV wing, after whoop basics | P1/P2 first, then a wing (see fpv-subgenres) | Cannot hover [S28]; launch and landing to learn [S38]; mostly micro class [S37] |
| To film yourself hiking or cycling, hands-free | A self-flying camera (HoverAir; Neo 2 palm modes) | Not an FPV path | No piloting [S21]; keep visual line of sight in mind (§3.9) |

**Applied to this learner:** goggles are non-negotiable and "as if I were the one flying" points to the
acro row, so the main road is P1 or P2 → P3. A P4 goggle drone is an optional shortcut to early scenic
flights, if one can be bought, registered and serviced lawfully in India (goggle-drones-and-dji-route).
Anyone whose priority is the footage rather than the flying should be told that a camera drone is the
better tool.

**How this answers the learner's questions.** Question 13 (which sub-area do I belong to?): the goggles
columns (V3/V4), with the acro row as the long-term destination. Question 1 (how many types of drones are
there?): on these two axes alone there are 4 × 5 = 20 combinations, so "FPV drone versus camera drone" is
not a single split; the full list of axes belongs to drone-taxonomy. Question 12 (how many flight modes
are there, and what does each company offer?): the five-rung control ladder in §3.2 groups every maker's
modes; firmware-level detail belongs to flight-modes-across-ecosystems.

### 3.9 Visual line of sight and spotters: flagged and handed to india-fpv-goggles-vlos-legality

This dossier does not settle the law; it flags where each grid cell creates a question.

1. **Every goggles cell (V3, V4) inherits the observer question, whatever the control row.** DJI's
   manuals for the Avata 2 and the Avata 360 state that using goggles does not satisfy visual line of
   sight, and that some regions require a visual observer [S13][S15]. In the US, recreational flyers must
   keep the drone in sight or use a visual observer "co-located (physically next to)" them [S52].
   Space.com's A1 reviewer notes that the goggles mean you need a spotter [S49].
2. **India's model-RPAS definition is built on VLOS.** Rule 2(1)(n) defines a model RPAS as one "operated
   within visual line of sight" [S50]. Rule 13(2) exempts model RPAS and nano drones from needing a type
   certificate to operate [S50]. If goggle flying takes a micro drone outside the model-RPAS definition,
   exemptions tied to that definition may not apply. **Handed to india-fpv-goggles-vlos-legality**, with
   the legal minimum for an observer then handed on to flying-among-people-india.
3. **Autonomous cells.** Follow-me modes (HoverAir, Neo 2) can carry the drone out of sight while you
   concentrate on your own activity. DJI's manual instructs pilots to keep the aircraft within VLOS
   regardless [S15].
4. **360° head tracking.** The pilot can look away from the direction of flight. DJI and Antigravity
   compensate with a small inset showing the flight direction [S15][S29]. Situational awareness for the
   pilot and spotter should be part of the spotter protocol.
5. **Screen cells.** Flying on a phone still requires VLOS [S15]; looking at the screen is not looking at
   the drone.

## 4. Data tables

### 4.1 Placement facts for the 2026 products (manufacturer data unless noted)

| Product (launch) | Takeoff weight | India class by weight* | Lowest live-view latency | Obstacle sensing | Max horizontal speed | Max takeoff altitude | Rated operating temperature |
|---|---|---|---|---|---|---|---|
| DJI Mini 5 Pro (17 Sep 2025) [S8][S34] | 249.9 g ± 4 g; ≈295.7 g with Battery Plus (derived) | Nano or micro depending on the unit; micro with Battery Plus | ≈120 ms | Omnidirectional + forward LiDAR | 18 m/s (19 m/s with Battery Plus) | 6,000 m (Battery Plus 4,500 m; 2,000 m with 360° guard) | −10 to 40 °C |
| DJI Lito X1 (23 Apr 2026) [S17][S46] | ≈249 g (max ≈340 g with guards, Battery Plus, etc.) | Nano (standard battery) | ≈120 ms | Omnidirectional + forward LiDAR | 18 m/s (Sport) | 4,500 m (Battery Plus 3,500 m) | −10 to 40 °C |
| DJI Neo 2 (Nov 2025) [S9][S48] | 151 g (160 g with O4 transceiver) | Nano | ≈120 ms (RC); 54 ms (Goggles N3); 50 ms (Goggles 3) | Omnidirectional + forward LiDAR | 12 m/s (Sport) | 2,000 m | −10 to 40 °C |
| DJI Avata 2 (Apr 2024) [S12][S32] | ≈377 g | Micro | 24 ms (Goggles 3, 1080p/100) | Downward + backward only | 27 m/s (Manual) | 5,000 m | −10 to 40 °C |
| DJI Avata 360 (26 Mar 2026) [S14][S16] | ≈455 g | Micro | ≈130 ms (RC 2); goggles figure not published | Omnidirectional + forward LiDAR | 18 m/s (Sport) | 4,500 m | −10 to 40 °C |
| Antigravity A1 (4 Dec 2025) [S20][S49] | 249 g (291 g with high-capacity battery) | Nano (standard battery); micro (high-capacity) | >100 ms (reviewer [S29]) | Front + bottom [S29] | 16 m/s (S mode) | 4,000 m (3,000 m high-capacity) | −10 to 40 °C |
| HoverAir X1 PRO/PROMAX [S21] | 192 g | Nano | Not published | Not captured | 11.7 m/s | Not captured | Not captured |
| BNF tiny whoop, BetaFPV Air65 [S35][S39] | 17.1 g dry | Nano | Depends on video system (fpv-video-systems-2026) | None | Not published | n/a | n/a |
| 5-inch BNF acro quad (Feb 2025 sample) [S36] | 391–490 g before battery and camera | Micro | 15–19 ms with DJI O4 Pro [S19] | None | >150 km/h (≈42 m/s) possible [S33] | n/a | n/a |
| INAV FPV wings [S37] | Baby AR Wing Pro: 150 g bare, 470 g max takeoff weight | Micro once equipped (nano possible only for very light builds) | Depends on video system | None | Not captured | n/a | n/a |

\*By Drone Rules 2021 Rule 5 (nano ≤ 250 g, micro > 250 g to ≤ 2 kg, maximum all-up weight including
payload) [S50]. How DGCA treats a ± tolerance such as the Mini 5 Pro's is not settled here
(india-registration-uin-egca).

### 4.2 Official prices and indicative ₹ conversions

Conversion at RBI reference rates of 13 Nov 2026: ₹94.1997/US$, ₹124.6140/£, ₹104.1814/€ [S53]. By 27 Nov 2026 the rupee had strengthened (₹92.9139/US$, ₹121.9563/£, ₹102.0086/€), so today's conversions are about 1–2% lower.
**These are not Indian prices.** They exclude duty, GST, shipping and dealer margins, and complete foreign
drones fall under India's 2022 import policy (§5). Real ₹ prices belong to india-prices-taxes-landed-cost.

| Item | Official / quoted price (market, date) | Indicative ₹ | Source |
|---|---|---|---|
| DJI Mini 5 Pro | From US$769 (reviewer-quoted "from" price, Sep 2025; DJI did not sell it in its US store, so this is not an official US price) | ≈₹72,400 | [S34] |
| DJI Lito 1 / Lito X1 | €339 / €419 (EU, Apr 2026) | ≈₹35,300 / ≈₹43,700 | [S46] |
| DJI Neo 2 (drone only) | ≈US$230 (reviewer-quoted, Jul 2026) | ≈₹21,700 + goggles, controller and transceiver | [S31] |
| DJI Neo (first generation) Motion Fly More Combo, for scale | US$529 "usual" price (US, Nov 2025) | ≈₹49,800 | [S47] |
| DJI Avata 360 drone only / Motion Fly More Combo (Goggles N3 + RC Motion 3) | €459 / €939 (EU, Mar 2026); £409 / £829 (UK) | ≈₹47,800 / ≈₹97,800 (€); ≈₹51,000 / ≈₹1.03 lakh (£) | [S44][S16] |
| Antigravity A1 | US$1,599 Standard bundle at launch (Dec 2025); about US$1,199 on Amazon (Aug–Sep 2026, reseller price, UNCERTAIN) | ≈₹1.51 lakh; ≈₹1.13 lakh | [S49][S56] |
| HoverAir X1 PRO (camera only) | US$699 list (US store, Nov 2026; shown on sale at US$594 on 27 Nov) | ≈₹65,800 | [S21] |
| BetaFPV Air65 BNF whoop | US$80.99 (Nov 2026) | ≈₹7,600 + radio + goggles | [S39] |
| BetaFPV Cetus X FPV Kit (drone + radio + analog goggles) | US$239.99 (Betaflight version, Nov 2026) | ≈₹22,600 | [S40] |
| 5-inch BNF with DJI O4 (Feb 2025 sample) | US$339–694.99 | ≈₹31,900–65,500 | [S36] |
| Whole FPV setup (radio, goggles, drone, batteries, charger) | US$400–1,800 | ≈₹37,700–1.70 lakh | [S1] |
| Toy "WiFi FPV" camera drone (H66), sold in India | ₹3,487 (MRP ₹5,999), Robocraze, 15 Nov 2026 | ₹3,487 (actual Indian price) | [S54] |

### 4.3 Lowest live-view latency by viewing setup (manufacturer figures unless noted)

| Viewing setup | Lowest latency | Source |
|---|---|---|
| DJI Mini 5 Pro, Lito X1, or Neo 2 with a remote controller and phone/screen | ≈120 ms | [S8][S17][S9] |
| DJI Avata 360 with RC 2 | ≈130 ms | [S14] |
| DJI Neo 2 + Goggles N3 / Goggles 3 | 54 ms / 50 ms | [S9] |
| DJI Avata 2 + Goggles N3 (1080p/100) | 31 ms | [S18] |
| DJI Avata 2 + Goggles 3 (1080p/60 / 1080p/100) | 40 ms / 24 ms | [S12] |
| DJI O4 Air Unit Pro on an open FPV quad + Goggles N3 / Goggles 3 (racing mode) | 19 ms / 15 ms | [S19] |
| Antigravity A1 + Vision goggles | "over 100 ms" (reviewer) | [S29] |

### 4.4 Latency becomes distance (derived: distance = speed × latency)

| Scenario | Speed | Latency | Distance flown before you see it |
|---|---|---|---|
| Mini 5 Pro, top speed, phone/RC view [S8] | 18 m/s | 120 ms | 2.16 m |
| Avata 360, Sport, RC 2 view [S14] | 18 m/s | 130 ms | 2.34 m |
| Neo 2, Sport, Goggles N3 [S9] | 12 m/s | 54 ms | 0.65 m |
| Avata 2, Manual, Goggles 3 at 1080p/100 [S12] | 27 m/s | 24 ms | 0.65 m |
| Avata 2, Manual, Goggles 3 at 1080p/60 [S12] | 27 m/s | 40 ms | 1.08 m |
| Avata 2 speed with a phone-class 120 ms (hypothetical) | 27 m/s | 120 ms | 3.24 m |

## 5. India-specific notes

- **Weight class sorts the grid.** Under Drone Rules 2021 Rule 5, nano means ≤ 250 g and micro means
  > 250 g to ≤ 2 kg [S50]. Nano: Neo 2, A1 (standard battery), HoverAir X1 PRO/PROMAX, Lito (standard
  battery), tiny whoops, and a carefully built P3 quad. Micro: Avata 2, Avata 360, 5-inch quads, most
  equipped FPV wings, the A1 with its high-capacity battery (291 g) and the Mini 5 Pro with Battery Plus
  (≈295.7 g) [S8][S9][S12][S14][S20][S21][S35][S36][S37]. With Battery Plus the Lito weighs "more than
  249 g" by DJI's own wording, but DJI publishes no exact figure, so its class is unconfirmed [S17].
  Under the 2021 text, operating a nano drone needs no type certificate (Rule 13(2)) and no remote pilot
  licence (Rule 36(a)); a micro drone flown for non-commercial purposes is also exempt from the licence
  (Rule 36(b)) [S50]. A model RPAS means all-up weight up to 25 kg, recreational or educational use only, within visual line of sight [S50]. The Ministry later stated that the 2022 amendment replaced the licence with a remote
  pilot certificate [S51]. Registration, its 2025–26 changes and current wording belong to
  india-registration-uin-egca and india-drone-law-in-force.
- **The Mini 5 Pro sits on the line.** DJI's official weight is 249.9 g ± 4 g [S8], and Oscar Liang
  reports users weighing units over 250 g [S34]. Because Rule 5 uses "less than or equal to 250 grams"
  [S50], an individual unit may be micro. With Battery Plus it is about 295.7 g (derived from [S8]) and
  clearly micro. Flagged for india-registration-uin-egca and size-weight-performance-ladder.
- **A new law is only a draft (as of Nov 2026).** The Ministry of Civil Aviation published a draft Civil Drone (Promotion and Regulation) Bill, 2025 in September 2025. It would replace the Drone Rules 2021 once enacted [S56b]. We found no sign that it has passed. Commentators disagree on whether nano drones would still be exempt from registration. UNCERTAIN: owner india-drone-law-in-force.
- **Complete drones versus parts.** The Ministry of Civil Aviation stated in December 2023 that the import
  policy of 9 Feb 2022 bans importing foreign drones and frees the import of drone components [S51]. Every
  complete product in the grid that is made abroad (DJI, Antigravity, HoverAir, BNF whoops and BNF
  quads) is therefore an option in India only through a lawful channel. Building from imported
  components is treated differently. Status in November 2026, classification of BNF kits and enforcement
  belong to india-import-customs; whether each product is actually sold, registrable and serviceable in
  India belongs to goggle-drones-and-dji-route. **This changes the recommendation:** the simulator and
  radio step is legally neutral, and sub-250 g and India-available (or self-built) aircraft carry the
  lightest legal load.
- **Goggles and VLOS.** India's model-RPAS definition requires operation within visual line of sight
  [S50], and DJI says goggles do not satisfy VLOS [S13][S15]. Every goggles option (B–E, G–J in §3.6)
  carries this unresolved question (§3.9; owner: india-fpv-goggles-vlos-legality).
- **Altitude and heat ratings matter for Indian scenic trips.** Maximum takeoff altitude: Neo 2 2,000 m
  [S9]; A1 4,000 m (3,000 m with the high-capacity battery) [S20]; Avata 360 and Lito X1 4,500 m
  [S14][S17]; Avata 2 5,000 m [S12]; Mini 5 Pro 6,000 m with the standard battery, 4,500 m with Battery
  Plus and 2,000 m with its 360° propeller guard [S8]. A Neo 2 is therefore outside its rated envelope at
  any take-off point above 2,000 m, which matters for high-altitude scenic trips. All of these DJI
  products and the A1 are rated only to 40 °C [S8][S9][S12][S14][S17][S20]. Flagged for
  flying-environment-india and destination-atlas-himalaya, which own the destination altitudes and
  temperatures.
- **Radio bands.** DJI spec pages note that the 5.1 and 5.8 GHz bands may be used only where local rules
  allow [S12][S14]. Whether each band and power level is lawful in India belongs to india-wireless-wpc.
- **"FPV" on Indian shop shelves.** Toy camera drones sold in India can carry a "WiFi FPV" label
  [S54]. Beginners should not mistake them for the FPV hobby (§6).

## 6. Misconceptions & beginner pitfalls

1. **Myth: "FPV drones hold position like a DJI Mini."** Reality: a hobby FPV quad in acro keeps its
   attitude and keeps moving when you let go [S3]. In Angle mode it levels itself but still drifts with
   momentum and wind, and you still manage height [S23]. Since Betaflight 2025.12, a quad with GPS (and,
   strongly recommended, a magnetometer) can be configured for Position Hold. It holds within about
   1–2 m in good conditions [S24], against the Mini 5 Pro's ±0.3 m horizontal with vision positioning
   [S8]. It is a set-up feature with conditions, not default behaviour. Betaflight 2026.6 adds an
   optical-flow sensor option for GPS-free hold, while its waypoint autopilot is "simulation-only" and not
   flight-ready [S25]. A typical tiny whoop such as the Air65 has no GPS in its parts list [S39], and a
   wing cannot hover: INAV "holds" it by circling [S28]. DJI goggle drones *do* hold position in Normal
   and Sport, but not in Manual, where "precise hovering and auto-brake are disabled" [S13], or when
   sensors fail and they fall back to ATTI [S15].
2. **Myth: "DJI goggle drones are not real FPV."** Reality: they are real FPV *viewing* by definition
   [S1]. What critics mean is that most are flown in assisted modes and teach few transferable skills
   [S31][S7]. Their manual modes range from genuine but underpowered (Avata 2 [S13][S32]) to entry-level
   by DJI's own admission (Neo 2 [S10]) to absent (Avata 360 [S43]; A1 [S29]). See §3.7.
3. **Myth: "FPV is a type of drone."** Reality: it is a way of seeing. The same Neo 2 appears in three of
   the four viewing columns and four of the five control rows [S10][S11], and a camera drone such as the
   Mini 4 Pro can be flown in goggles [S6].
4. **Myth: "Flying on my phone screen is the same as FPV."** Reality: screen controllers run at about
   120–130 ms latency against 15–54 ms for goggles [S8][S14][S9][S19], phone app control is capped at 60 m
   height on the Neo 2 [S10], and "WiFi FPV" toy marketing [S54] is not the hobby meaning.
5. **Myth: "You need acro to film beautiful scenery."** Reality: gimbal camera drones and 360° drones
   excel at calm scenic footage [S8][S30]. Acro buys dynamic lines (dives, terrain-following, gaps) [S3],
   and DroneXL notes that FPV-style flight gives the best chase shots [S43].
6. **Myth: "A motion controller is an easy way to learn FPV."** Reality: it is easy, but RC Motion 3 flies
   only Normal and Sport and does not work in simulators [S7], and Oscar Liang says it "does not teach
   real FPV skills" [S31].
7. **Myth: "Easy ACRO is acro."** Reality: it triggers pre-programmed flips and drifts, one at a time
   [S13][S15], "like what a $20 toy drone could do" in Oscar Liang's words [S32].
8. **Myth: "Learn line-of-sight flying before FPV."** Reality: line of sight and FPV are distinct styles,
   and acro is easier for most people in goggles than by line of sight. Some line-of-sight skill is still
   useful if the video fails [S3][S1].
9. **Myth: "Under 250 g means no rules in India."** Reality: a nano drone is still an unmanned aircraft
   system under the Rules; the class brings specific exemptions [S50], not freedom from all obligations
   (registration, zones and local orders are covered by the part-B topics). A "249.9 g ± 4 g" drone may
   weigh more than 250 g [S8][S34].

## 7. Uncertainty, disagreements, fast-changing items

- **Firmware can move products between cells.** The Neo 2 gained Manual mode by firmware in November
  2025 [S11]. DroneXL first reported, then retracted, that a firmware update unlocked Manual mode on the
  Avata 360; its 7 April 2026 correction says Manual is "almost certainly not coming" [S42]. The July 2026
  review still found no Manual or acro mode [S43]. Re-check before teaching.
- **Avata 360 weight.** DJI says ≈455 g [S14]; Oscar Liang's
  article, written around launch, says "around 400g" [S30]. Use the DJI figure.
- **A1 flight time.** The spec sheet gives about 22 min (standard battery) and 35 min (high-capacity)
  [S20]; Space.com quotes up to 24 and 39 min [S49]. Not material to this topic.
- **Prices move fast.** The A1 launched at US$1,599 [S49] and was reported at about US$1,199 on Amazon in Aug–Sep 2026 [S56]
  (UNCERTAIN: reseller listing, not a maker price; v1 of this dossier wrongly quoted "$959", which is a Mini 4 Pro price in [S43]).
  The Avata 2's current list price was not verified. DJI cut US prices by up to US$340 in March 2026 ahead of the Avata 360 [S57], so
  its availability and price may keep changing: UNCERTAIN whether DJI is winding it down.
- **Compatibility FAQs lag behind products.** DJI's Goggles 3 and RC Motion 3 FAQs omit the Neo 2 and
  Avata 360, whose own pages list goggle and RC Motion 3 support [S6][S7][S10][S15]. Mini 5 Pro goggle
  support is therefore "not found", not "confirmed absent".
- **Some recency stamps are bulk updates.** Four Oscar Liang pages carry modification times within the
  same minute on 7 Nov 2026 (13:16 UTC) [S29][S30][S31][S33]; this looks like a site-wide update rather
  than a content review. The publication dates are used for dating claims.
- **Learning times and crash rates are expert estimates, not measurements** (§3.5). Oscar Liang's
  advice is consistent and current [S1][S3], but it is one expert's view; learning-curve-timeline should
  triangulate.
- **Angle-first versus acro-first** is contested; Oscar Liang argues strongly for early acro [S3]. Owner:
  rates-stick-modes-angle-vs-acro.
- **US regulatory status of DJI** affects buying abroad. The Lito is not offered in the US because of the
  22 December 2025 FCC Covered List decision, which stops new foreign-made drone models from getting US equipment authorisation [S46][S58], and the Neo 2 was "not officially available in the
  US" at launch [S47]. Owner: buying-abroad-friend-import.
- **Indian availability and legality of each product** were deliberately not established here (owners:
  goggle-drones-and-dji-route, india-import-customs, india-legal-status-matrix).

## 8. Teaching hooks

- **The grid widget (core interactive).** A 5 × 4 grid with control rows C1–C5 and viewing columns V1–V4.
  Product cards can occupy several cells; clicking a card highlights every cell it can fly in (the Neo 2
  lights up three columns and four rows, while the A1 lights only V4 × C1–C3). Card fields: weight (g),
  India class (nano/micro), lowest latency (ms), manual mode (yes/no, with firmware and date), max takeoff
  altitude (m), and an "available in India?" flag fed later from goggle-drones-and-dji-route. Empty cells
  get an explanation ("No 360° drone flies acro yet, Nov 2026").
- **Latency ruler.** Two sliders, speed v (m/s) and latency t (ms), with output d = v × t (m). Presets:
  phone 120 ms; Neo 2 + Goggles N3 54 ms; Avata 2 + Goggles 3 24 ms; O4 Pro 15 ms; A1 ≈100+ ms. Teaches
  why goggles and low latency go together for fast flying.
- **"What does the stick command?" mini-simulator.** One stick deflection s from −1 to +1, three modes:
  GPS (target velocity = s × v_max, e.g. 8 m/s in the Avata 2's and Neo 2's Normal mode [S12][S9];
  release → brake and hold), Angle (target tilt = s × angle_limit with a 60° default [S26]; release →
  level but keep drifting) and Acro (rotation rate = s × max_rate, e.g. about 700°/s, the rate Oscar Liang
  suggests for flips on the Neo 2 [S31]; release → hold the current attitude). A top-down view shows drift
  with wind.
- **360° reframing demo.** An equirectangular frame with a draggable virtual camera, plus a
  "real pixels" counter = 7,680 × FOV / 360 (an 8K sphere) to show why reframed views are not true 4K.
- **"Same drone, different cell" story.** Follow one Neo 2 through a day: palm launch (C1 × V1), phone
  shot (C2 × V2), goggles cruising (C3 × V3), Manual practice (C5 × V3). It makes independence of the axes
  concrete.
- **Analogies.** "How you see" is first-person versus third-person camera in a video game. "Who controls"
  is a car with cruise control, lane-keeping and auto-parking versus a manual gearbox. Angle mode is
  "training wheels" [S3]. Acro is a bicycle that stays leaning exactly as you left it. The HoverAir
  founder's line, "People don't really need a drone. They just want a camera that can fly" [S22], neatly
  marks the top-left of the grid.
- **Dream-picker quiz.** Five questions (footage versus feeling; hands-free; look-around; dives; budget
  and weight class) map to the §3.8 table and to paths P1–P5.
- **Diagram.** A vertical "control ladder" (autonomous → GPS → motion → self-level → acro) with the
  stick's meaning written at each rung and DJI, Betaflight and INAV mode names placed on it, cross-linked
  to flight-modes-across-ecosystems.

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | 2026-06 | beginner | EXCELLENT | Clearest explanation of what the stick commands in Angle, Horizon and Acro; line-of-sight acro versus FPV acro | Opinionated for early acro; no India content; affiliate links |
| R2 | Review: DJI Neo 2 Selfie/FPV Drone — Oscar Liang | https://oscarliang.com/dji-neo-2/ | article | 2026-07 | beginner | EXCELLENT | One drone across many cells; honest on Normal vs Sport vs Manual and on what a motion controller does not teach | US prices; no Indian availability; 7 Nov 2026 update stamp looks site-wide |
| R3 | DJI Avata 2 vs. 5-Inch FPV Drones: Which Drone Should You Buy? — Oscar Liang | https://oscarliang.com/avata-2-vs-5inch-fpv-drone/ | article | 2025-05 | beginner–intermediate | EXCELLENT | Goggle drone vs acro quad: speed, wind, dives, repairs, ongoing costs | US-centric costs; DJI Care figures are US 2025 |
| R4 | How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang | https://oscarliang.com/fpv-drone-guide/ | article | 2025-04, updated 2026-09 | beginner | GOOD | "FPV Drone vs Camera Drone" section, simulator advice, costs, line of sight vs FPV | Treats FPV as acro by default; US$ only; long; affiliate links |
| R5 | Review: Antigravity A1 – The 8K 360 Camera Drone That Changes How You Fly — Oscar Liang | https://oscarliang.com/antigravity-a1/ | article | 2025-12 | beginner | GOOD | What 360° look-around plus a motion controller feels like; FreeMotion vs FPV mode; latency | Launch price outdated; written before the Avata 360 |
| R6 | DJI Avata 360: How Does It Compared to the Antigravity A1? — Oscar Liang | https://oscarliang.com/dji-avata-360/ | article | 2026-03 | beginner | GOOD | Single-lens vs 360° modes; no Manual mode; Avata 360 vs Avata 2 advice | Partly pre-launch; weight "around 400g" conflicts with DJI's 455 g |
| R7 | Our review of the world's first 360-degree drone, the Antigravity A1 — Space.com (James Abbott) | https://www.space.com/technology/antigravity-a1-drone-review | article | 2026-02 | beginner | GOOD | Plain statement of the debate ("camera drone, not an FPV drone"); notes the need for a spotter | Price outdated; not FPV-specialist |
| R8 | DJI Avata 360 Review: DJI's First Try at 360° FPV — DroneXL (Josh Spires) | https://dronexl.co/2026/07/19/dji-avata-360-review-first-try-360-fpv/ | article | 2026-07 | beginner | GOOD | Current (July 2026) confirmation of no acro; head tracking explained | US/EU-centric; affiliate links |
| R9 | The Types of Drones Explained — Oscar Liang | https://oscarliang.com/types-of-drones/ | article | 2025-07 | beginner | GOOD (with caveat) | Five-minute orientation: FPV vs camera vs toy drones | Conflates FPV with "fully manual"; ignores goggle and 360° hybrids; read alongside our grid |
| R10 | DJI Avata 2 User Manual (Flight Modes pages) — DJI | https://dl.djicdn.com/downloads/DJI_Avata_2/UM/DJI_Avata_2_User_Manual_v1.0_en.pdf | docs | 2024-04 | intermediate | GOOD (reference) | Primary definitions of Normal, Sport and Manual; the goggles-and-VLOS warning | Dense; 2024 edition |
| R11 | Modes — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/Modes | docs | current | intermediate | GOOD (reference) | Authoritative Rate/Acro, Angle and Horizon definitions | Not beginner-friendly; mode list only |
| R12 | Position Hold 2025.12 — Betaflight documentation | https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12 | docs | 2025-12 | deep | GOOD (for the myth check) | What it really takes for an FPV quad to hover hands-off | Technical; not a beginner read |
| R13 | Different Types of Drones and Uses — HoverAir | https://hoverair.com/blogs/guide/drone-types-and-uses-2026 | article | 2026-03 | beginner | AVOID | — | Manufacturer framing; reduces FPV to "racing drones" without hovering or sensors; ignores hybrids |
| R14 | The Ultimate Guide to FPV Drones — Antigravity | https://www.antigravity.tech/hub/the-ultimate-guide-to-fpv-drones | article | 2026-03 | beginner | AVOID | — | Marketing for the A1; says FPV drones are fully manual; no mention of VLOS or spotters |

**Link or build?** Existing material is excellent on individual pieces: Oscar Liang on acro versus
self-levelling (R1), on single products (R2, R5, R6) and on goggle drone versus acro quad (R3). Nothing
we found presents the two-axis grid with the 2025–26 hybrids placed in it, explains latency as distance,
or adds India's weight classes, import policy, VLOS question and ₹ costs. The generic "types of drones"
explainers conflate FPV with manual control (R9, R13, R14). **Verdict: build** the core lesson (grid,
myth checks, start-here rule, India overlay), and **link** R1, R2 and R3 as "go deeper" reading, with R7
or R8 as an optional read on 360° drones.

*Survey limits:* the shared web-search budget for this research run ran out partway through, so this
survey covers the expert, news and manufacturer pages listed above. Generic "FPV vs camera drone" pages
that appeared in search results (mostly retailer blogs) were not opened, and no video explainers
(e.g. YouTube) were assessed. A reviewer may want to check for a strong, current video before the
teachers finalise "build".

## 10. Open questions

1. Can each grid product (Neo 2, Avata 2, Avata 360, Mini 5 Pro, Lito, A1, HoverAir, BNF whoops) be
   lawfully bought, registered, activated and serviced in India in November 2026? Not researched here;
   owners: goggle-drones-and-dji-route, india-import-customs, india-legal-status-matrix.
2. Indian ₹ prices for every option (owner: india-prices-taxes-landed-cost). Section 4.2 gives
   conversions only.
3. Current official price of the DJI Avata 2 and of the Neo 2 Motion or FPV combos: not verified in this
   session.
4. Does the DJI Mini 5 Pro (or the Lito) support DJI goggles or RC Motion 3? No DJI statement found
   either way.
5. How the Cetus X kit's "position hold" (proprietary Cetus FC version) works and which sensors it uses
   (owner: flight-modes-across-ecosystems).
6. How DGCA treats manufacturer weight tolerances such as 249.9 g ± 4 g for the nano class (owner:
   india-registration-uin-egca).
7. Whether goggle flying of a nano or micro drone in India requires a visual observer, and whether goggle
   flying keeps a drone inside the model-RPAS definition (owner: india-fpv-goggles-vlos-legality).
8. HoverAir X1 PROMAX price, maximum takeoff altitude and obstacle sensing were not captured.
9. A1 and Avata 360 goggle latency: no manufacturer figures found (the A1 figure is a reviewer's
   observation).
10. Typical takeoff weight and price range of current FPV wings: only one example (a 2023 review, [S37])
    is cited; fpv-subgenres should confirm with current models.
11. No quantitative crash-rate data were found for any category; §3.5 is qualitative.
12. Video explainers and generic "FPV vs camera drone" articles were not assessed for §9 because the
    shared web-search budget ran out; worth a reviewer's check before the link-or-build decision is final.

## 11. Sources

[S1] How To Get Started With FPV Drone – The Ultimate Beginner's Guide — Oscar Liang — https://oscarliang.com/fpv-drone-guide/
     Published/updated: 2025-04-18 / 2026-09-15 · Accessed: 2026-11-15 · Tier: B
     Supports: FPV = seeing what the camera sees in real time through goggles; camera drones flown by line of sight or phone; simulator ≥5–10 h; "10+ hours" to master acro; 100+ crashes; US$400–1,800 setup; 5–7 min on 5-inch; line of sight vs FPV distinct; Avata 2: start in Normal, plenty of sim time before Manual.

[S2] The Types of Drones Explained: Which One is Right for You? — Oscar Liang — https://oscarliang.com/types-of-drones/
     Published/updated: 2025-07-06 / 2025-07-17 · Accessed: 2026-11-15 · Tier: B
     Supports: FPV drones described as "fully manual"; camera drones GPS-stabilised, used for scenic travel videos; Avata 2 listed as "stabilized FPV flying"; toy drones mostly line of sight and poor for learning FPV.

[S3] Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: 2026-06-12 / 2026-06-15 · Accessed: 2026-11-15 · Tier: B
     Supports: Angle/Horizon self-level, Angle limits tilt and cannot flip; acro sticks command rotation rate and the quad holds its angle when released; acro gives full freedom and control in turns and dives; learning acro: a few attempts, a few days, confidence much longer; line-of-sight acro is a different, harder skill; long self-level time builds non-transferable habits.

[S4] The Ultimate Guide to FPV Drones — Antigravity — https://www.antigravity.tech/hub/the-ultimate-guide-to-fpv-drones
     Published/updated: 2026-03-19 · Accessed: 2026-11-15 · Tier: B (manufacturer blog; used only for how the maker frames "FPV")
     Supports: Defines FPV drones as fully manual with acro as the main mode; positions the A1 as letting beginners fly FPV-style without acro; no mention of VLOS or spotters.

[S5] Different Types of Drones and Uses — HoverAir — https://hoverair.com/blogs/guide/drone-types-and-uses-2026
     Published/updated: 2026-03-24 · Accessed: 2026-11-15 · Tier: B (manufacturer blog; used only for how the maker frames "FPV")
     Supports: Describes FPV drones as racing drones that strip away automatic hovering and safety sensors.

[S6] DJI Goggles 3 — FAQ — DJI — https://www.dji.com/global/goggles-3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Goggles 3 work with Avata 2, Air 3, Mini 4 Pro, O4/O3 air units and Neo; Air 3/Mini 4 Pro can be controlled with RC 2/RC-N2 while the live feed shows only in the goggles; head tracking requires RC Motion 3.

[S7] DJI RC Motion 3 — FAQ — DJI — https://www.dji.com/global/rc-motion-3/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Compatible aircraft Avata 2, Air 3, Mini 4 Pro, Neo; goggles Goggles 3/N3; "only supports Normal mode and Sport mode"; does not support flight simulators.

[S8] DJI Mini 5 Pro — Specs — DJI — https://www.dji.com/global/mini-5-pro/specs
     Published/updated: undated (copyright 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: 249.9 g ± 4 g; battery 71.2 g, Battery Plus 117 g; 18/19 m/s; 36/52 min max, 21/33 min typical; hover ±0.1 m vertical, ±0.3 m horizontal (vision); omnidirectional + LiDAR; 1-inch 50 MP, 3-axis gimbal, 4K/120; latency ≈120 ms; takeoff altitude 6,000/4,500/2,000 m; −10 to 40 °C.

[S9] DJI Neo 2 — Specs — DJI — https://www.dji.com/global/neo-2/specs
     Published/updated: undated (copyright 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: 151 g / 160 g with transceiver; 8/12 m/s; 2,000 m max takeoff altitude; 1/2-inch, 2-axis gimbal, RockSteady or off for Gyroflow with goggles; latency ≈120 ms (RC), 54 ms (Goggles N3), 50 ms (Goggles 3); omnidirectional + LiDAR; −10 to 40 °C.

[S10] DJI Neo 2 — FAQ — DJI — https://www.dji.com/global/neo-2/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Control by palm, gesture, mobile app, voice and RC; app joysticks only for fine-tuning, 60 m height cap; compatible goggles and controllers; Manual mode "entry-level", not for Dive, Split-S, Power Loop, Yaw-Spin.

[S11] DJI Neo 2 Release Notes — DJI — https://dl.djicdn.com/downloads/DJI_Neo_2/RN/20251107/DJI_Neo_2_Release_Notes_en.pdf
     Published/updated: 2025-11-07 · Accessed: 2026-11-15 · Tier: A
     Supports: V01.00.0400 (2025.11.07) "Added Manual mode when used with DJI Goggles N3/DJI Goggles 3 and DJI FPV Controller 3"; V01.00.0200 (2025.10.30) added Easy ACRO with RC Motion 3 and Goggles 3/RC 2 support.

[S12] DJI Avata 2 — Specs — DJI — https://www.dji.com/global/avata-2/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: ≈377 g; 8/16/27 m/s (Manual; 19 m/s EU); 5,000 m; downward and backward sensing only; 1/1.3-inch, 155°, single-axis gimbal, RockSteady/HorizonSteady, Gyroflow option; latency 24 ms (1080p/100) and 40 ms (1080p/60) with Goggles 3; 5.1/5.8 GHz only where permitted.

[S13] DJI Avata 2 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_2/UM/DJI_Avata_2_User_Manual_v1.0_en.pdf
     Published/updated: 2024-04 · Accessed: 2026-11-15 · Tier: A
     Supports: Goggles do not satisfy VLOS, some regions require a visual observer; Normal hovers precisely; Manual = "Classic FPV aircraft control mode", all assistance disabled, needs FPV RC 3; Beginner mode 1 m/s; Easy ACRO flips/rolls/drift; caution with Manual below 5 m.

[S14] DJI Avata 360 — Specs — DJI — https://www.dji.com/global/avata-360/specs
     Published/updated: undated (copyright 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈455 g; Cine/Normal/Sport 6/16/18 m/s; 4,500 m; omnidirectional + LiDAR; two 1/1.1-inch sensors, 8K (7680×3840) 360°, single-lens 4K/60; 360° virtual gimbal; RC 2 latency ≈130 ms; works with RC 2/RC-N2/RC-N3 and Goggles 3/N3 + RC Motion 3/FPV RC 3.

[S15] DJI Avata 360 User Manual v1.0 — DJI — https://dl.djicdn.com/downloads/DJI_Avata_360/DJI_Avata_360_User_Manual_en.pdf
     Published/updated: 2026-03 · Accessed: 2026-11-15 · Tier: A
     Supports: Goggles do not satisfy VLOS; fly within VLOS; flight modes Normal/Sport/Cine (RC 2) or Normal/Sport (motion controller), no Manual; ATTI drift; Sport disables obstacle avoidance; head tracking moves the view without changing flight direction, with Vision Assist; Easy ACRO; intelligent modes only in 360° mode.

[S16] DJI Avata 360 Sets New Standards for Immersive 360 FPV Flying — DJI via PR Newswire — https://tools.prnewswire.com/en-us/live/20823/release/20260326EN17715
     Published/updated: 2026-03-26 · Accessed: 2026-11-15 · Tier: A
     Supports: Launch 26 Mar 2026; flyable with RC 2/RC-N2/RC-N3 or goggles and motion controllers; drifting "even by beginners" with RC Motion 3; footage reframed in post; UK prices £409 drone only, £829 Motion Fly More Combo.

[S17] DJI Lito X1 — Specs — DJI — https://www.dji.com/global/lito-x1/specs
     Published/updated: undated (copyright 2026) · Accessed: 2026-11-15 · Tier: A
     Supports: ≈249 g standard (max ≈340 g); 18 m/s Sport; 4,500 m (3,500 m Battery Plus); omnidirectional + LiDAR; 1/1.3-inch 48 MP, 3-axis gimbal; latency ≈120 ms with a remote controller; −10 to 40 °C.

[S18] DJI Goggles N3 — Specs — DJI — https://www.dji.com/global/goggles-n3/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: Latency with Avata 2 at 1080p/100 minimum 31 ms; with DJI Neo at 1080p/60 minimum 58 ms.

[S19] DJI O4 Air Unit Series — Specs — DJI — https://www.dji.com/global/o4-air-unit/specs
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: O4 Air Unit Pro ≈32 g with camera; 1/1.3-inch, 4K up to 120 fps; RockSteady 3.0+ or stabilisation off (Gyroflow); latency as low as 15 ms (Goggles 3, racing mode) and 19 ms (Goggles N3).

[S20] Antigravity A1 Drone spec sheet (model DE001) — Antigravity (document hosted by Abt) — https://content.abt.com/documents/175828/Insta360-Antigravity-A1-Drone-DE001-spec-sheet.pdf
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 249 g standard battery, 291 g high-capacity; S/N/C speed modes up to 16 m/s; max takeoff altitude 4,000 m (3,000 m high-capacity); ≈22/35 min; −10 to 40 °C; EU C0/C1; Grip ≈115 g.

[S21] HOVERAir X1 PRO & PROMAX — product page — HoverAir — https://us.hoverair.com/products/hoverair-x1-pro-promax
     Published/updated: undated (live store page) · Accessed: 2026-11-15 · Tier: A
     Supports: 192 g; palm take-off, "No remote, no learning curve"; 15 flight modes; AI follow to 42 km/h; 2-axis gimbal; PROMAX 1/1.3-inch 8K/30; 16 min; 11.7 m/s; Beacon (OLED) and JoySticks; X1 PRO camera-only US$699.

[S22] HOVERAir Launches VERSA, the Pocket Camera That Can Fly — HoverAir — https://hoverair.com/blogs/news/hoverair-versa-4k-pocket-camera-lanuch-on-indiegogo
     Published/updated: 2026-08-18 · Accessed: 2026-11-15 · Tier: A
     Supports: VERSA handheld plus self-flying 4K camera, under 230 g, Indiegogo launch 13 Aug 2026; founder quote about wanting "a camera that can fly".

[S23] Modes — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Modes
     Published/updated: undated (current guide) · Accessed: 2026-11-15 · Tier: A
     Supports: Default mode does not self-level; called "Rate", "Acro" or "Manual"; Angle: sticks control angle, centred sticks give level flight; Horizon hybrid; POS HOLD requires accelerometer and GPS.

[S24] Position Hold 2025.12 — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Position-Hold-2025-12
     Published/updated: 2025-12 (firmware 2025.12) · Accessed: 2026-11-15 · Tier: A
     Supports: 2025.12 introduces Altitude and Position Hold; GPS essential, magnetometer strongly recommended; holds within 1–2 m; must be in the firmware build; bad compass data can cause a fly-away; practise by line of sight before FPV.

[S25] Betaflight 2026.6 Release Notes — Betaflight — https://betaflight.com/docs/wiki/release/Betaflight-2026-6-Release-Notes
     Published/updated: 2026 (release 2026.6) · Accessed: 2026-11-15 · Tier: A
     Supports: First autopilot and waypoint foundations, "simulation-only" and not flight-ready; optical-flow position and altitude hold with a specific sensor; position-hold repositioning improvements.

[S26] Betaflight 2025.12 CLI Command Line Reference — Betaflight — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: 2025-12 · Accessed: 2026-11-15 · Tier: A
     Supports: `angle_limit = 60`, allowed range 10–80.

[S27] Modes — INAV wiki — https://raw.githubusercontent.com/wiki/iNavFlight/inav/Modes.md
     Published/updated: undated (live wiki) · Accessed: 2026-11-15 · Tier: A
     Supports: ACRO is the default and does not self-level; ANGLE self-levels with a bank limit; MANUAL (fixed wing) has no stabilisation.

[S28] Navigation modes — INAV wiki — https://raw.githubusercontent.com/wiki/iNavFlight/inav/Navigation-modes.md
     Published/updated: undated (live wiki) · Accessed: 2026-11-15 · Tier: A
     Supports: POSHOLD on fixed wing = LOITER in a circle holding altitude; CRUISE = course hold + altitude hold; RTH and waypoint modes.

[S29] Review: Antigravity A1 – The 8K 360 Camera Drone That Changes How You Fly — Oscar Liang — https://oscarliang.com/antigravity-a1/
     Published/updated: 2025-12-11 / 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: No stick controller, "therefore no acro mode"; FreeMotion vs FPV mode (horizon always level); learning curve minimal; latency "over 100ms"; obstacle detection front and bottom, C and N modes only; not made for crashing, repairs via Antigravity; reframing in Antigravity Studio; mini-screen inset.

[S30] DJI Avata 360: How Does It Compared to the Antigravity A1? — Oscar Liang — https://oscarliang.com/dji-avata-360/
     Published/updated: 2026-03-17 / 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Drone body removed from 360° view; head tracking without rotating the drone; single-lens vs 360° modes; no Manual mode, only N and S; fake flips "done automatically"; "Not true 4K when reframed"; "around 400g".

[S31] Review: DJI Neo 2 Selfie/FPV Drone – The Pros and Cons and Best Settings — Oscar Liang — https://oscarliang.com/dji-neo-2/
     Published/updated: 2026-07-04 / 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Normal mode "FPV with training wheels"; motion controller easy but "does not teach real FPV skills"; Manual exists but Neo 2 is "a camera/selfie drone that happens to have manual mode"; Mini 5 Pro far better image; transceiver needed; ≈US$230.

[S32] Review: DJI Avata 2 – Who Should Buy This Drone? — Oscar Liang — https://oscarliang.com/dji-avata-2/
     Published/updated: 2024-04-15 / 2026-08-03 · Accessed: 2026-11-15 · Tier: B
     Supports: Easy ACRO "pretty pointless" for experienced pilots; struggles to recover from dives and inverted moves, excels at cinematic cruising; not crash-resistant (cracked prop guard); FPV RC 3 works with most simulators; reader comment (Tier C) on assisted vs Manual flight.

[S33] DJI Avata 2 vs. 5-Inch FPV Drones: Which Drone Should You Buy? — Oscar Liang — https://oscarliang.com/avata-2-vs-5inch-fpv-drone/
     Published/updated: 2025-05-17 / 2026-11-07 · Accessed: 2026-11-15 · Tier: B
     Supports: 5-inch >150 km/h vs Avata 2 ≈100 km/h; Avata 2 struggles above 30 km/h wind; 500 m height cap; prop guards hamper dives; fixed camera on most FPV quads; Avata 2 "not made for crashes"; DJI Care Refresh ≈US$59/yr, US$50/US$200; batteries ≈US$100 vs US$20–40.

[S34] Review: DJI Mini 5 Pro vs Mini 4 Pro Full Comparison – Is It Worth Upgrading? — Oscar Liang — https://oscarliang.com/dji-mini-5-pro/
     Published/updated: 2025-09-15 / 2025-09-27 · Accessed: 2026-11-15 · Tier: B
     Supports: Release date 17 Sep 2025; from US$769; users report units over 250 g; official weight 249.9 g ± 4 g.

[S35] The Best Tiny Whoops and Accessories — Oscar Liang — https://oscarliang.com/best-tiny-whoop/
     Published/updated: 2025-08-02 / 2026-11-09 · Accessed: 2026-11-15 · Tier: B
     Supports: 65 mm whoops ≈18–20 g dry, Air65 17.1 g; whoops withstand crashes that would be costly for bigger quads; Air75 US$95, whoops typically under US$100.

[S36] Which DJI O4 5-Inch BNF FPV Drones Should I Buy? A Detailed Comparison — Oscar Liang — https://oscarliang.com/5inch-bnf-dji-o4-pro-comparison-feb-2025/
     Published/updated: 2025-02-15 / 2025-04-09 · Accessed: 2026-11-15 · Tier: B
     Supports: 391–490 g without battery or GoPro; US$339–694.99 including GPS, ExpressLRS and O4; "Drones crash and break—that's just the reality of FPV."

[S37] Review: Sonicmodell Baby AR Wing Pro FPV Wing RC Airplane — Oscar Liang — https://oscarliang.com/sonicmodell-baby-ar-wing-pro/
     Published/updated: 2023-06-22 / 2024-11-06 · Accessed: 2026-11-15 · Tier: B
     Supports: 150 g without FPV gear, battery and receiver; 470 g maximum takeoff weight; staying under 250 g is a challenge.

[S38] How to Launch and Land an FPV Wing: A Beginner's Guide — Oscar Liang — https://oscarliang.com/launch-land-fpv-wing/
     Published/updated: 2025-09-01 / 2025-09-03 · Accessed: 2026-11-15 · Tier: B
     Supports: Launching and landing are often the most intimidating parts for beginners; landing is often easier than launching; beginners can learn.

[S39] Air65 Brushless Whoop Quadcopter — BetaFPV (product data) — https://betafpv.com/products/air65-brushless-whoop-quadcopter.json
     Published/updated: product record updated 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: US$80.99 (Racing/Freestyle); onboard ExpressLRS 2.4 GHz; analog 5.8 GHz 25–400 mW video transmitter; 4 min on 260 mAh.

[S40] Cetus X FPV Kit — BetaFPV (product data) — https://betafpv.com/products/cetus-x-fpv-kit.json
     Published/updated: product record updated 2026-11-14 · Accessed: 2026-11-15 · Tier: A
     Supports: US$239.99/259.99; drone + LiteRadio 3 + VR03 analog goggles with DVR; 5 min flights; Betaflight version Angle/Horizon/Air/Turtle; Cetus FC version N/S/M modes and "position hold" support.

[S41] DJI Avata 360 Full Review — Pros & Cons — DroneXL (Mihail Svilenov) — https://dronexl.co/2026/03/27/dji-avata-360-full-review-pros-cons/
     Published/updated: 2026-03-27 · Accessed: 2026-11-15 · Tier: B
     Supports: "Full manual acro mode is not supported on the Avata 360"; fly with RC 2 if you do not want goggles or get motion-sick.

[S42] DJI Avata 360 Firmware Update (with 7 April correction) — DroneXL (Rafael Suárez) — https://dronexl.co/2026/04/06/dji-avata-360-firmware-update/
     Published/updated: 2026-04-06 / 2026-04-07 · Accessed: 2026-11-15 · Tier: B
     Supports: Manual/Acro "almost certainly not coming"; included in early beta firmware then removed; "currently supports only Normal and Sport mode"; correction of earlier claim.

[S43] DJI Avata 360 Review: DJI's First Try at 360° FPV — DroneXL (Josh Spires) — https://dronexl.co/2026/07/19/dji-avata-360-review-first-try-360-fpv/
     Published/updated: 2026-07-19 · Accessed: 2026-11-15 · Tier: B
     Supports: No manual or acro mode, "a real limitation for experienced FPV pilots"; head-tracked view independent of flight direction, "closer to being inside the scene"; Avata 360 US$719 with RC 2. (The page does not give a weight or an A1 price; the "$959" there is the Mini 4 Pro.)

[S44] DJI Avata 360 Launches Globally With 8K 360° FPV and O4+ Transmission — DroneXL (Haye Kesteloo) — https://dronexl.co/2026/03/26/dji-avata-360-launch/
     Published/updated: 2026-03-26 · Accessed: 2026-11-15 · Tier: B
     Supports: EU prices €459 drone only, €939 Motion Fly More Combo; replacement lenses ≈€25 each; US buyers from 30 Mar.

[S45] Antigravity A1 review — DroneXL (Jake Sloan) — https://dronexl.co/2025/12/04/antigravity-a1-review-360-drone/
     Published/updated: 2025-12-04 / 2026-08-15 · Accessed: 2026-11-15 · Tier: B
     Supports: Grip is the only control; for people who want to fly "without necessarily learning manual FPV skills"; reframed output "roughly 4K quality depending on how tight you frame".

[S46] DJI Lito X1 And Lito 1 Launch Globally — DroneXL (Haye Kesteloo) — https://dronexl.co/2026/04/23/dji-lito-x1-and-lito-1-launch-globally/
     Published/updated: 2026-04-23 · Accessed: 2026-11-15 · Tier: B
     Supports: Launch 23 Apr 2026; "aimed squarely at first-time pilots"; €339 (£299) and €419 (£369); under 249 g; not offered in the US after the 22 Dec 2025 FCC Covered List decision; Lito 1 48 MP 1/2-inch.

[S47] New DJI Neo 2 drone firmware adds manual FPV mode — DroneDJ (Ishveena Singh) — https://dronedj.com/2025/11/27/dji-neo-2-manual-fpv/
     Published/updated: 2025-11-27 · Accessed: 2026-11-15 · Tier: B
     Supports: Firmware 01.00.0400 adds Manual with Goggles N3/3 + FPV RC 3, "closer to a true FPV" experience; Neo 2 not officially available in the US; original Neo Motion Fly More Combo US$529 usual price.

[S48] DJI Neo 2 global launch — DroneDJ (Ishveena Singh) — https://dronedj.com/2025/11/13/dji-neo-2-global-launch-2/
     Published/updated: 2025-11-13 · Accessed: 2026-11-15 · Tier: B
     Supports: Neo 2 "has just launched globally" (Canada, Europe, other markets, not the US); 151 g.

[S49] Our review of the world's first 360-degree drone, the Antigravity A1 drone — Space.com (James Abbott) — https://www.space.com/technology/antigravity-a1-drone-review
     Published/updated: 2026-02-25 · Accessed: 2026-11-15 · Tier: B
     Supports: "a camera drone, not an FPV drone" viewed in FPV goggles; "not really an FPV mode; that's just a name"; launched 4 Dec 2025; US$1,599/1,899/1,999 bundles; goggles mean you need a spotter; dual 1/1.28-inch, 8K/30, software stabilisation; drone invisible in footage.

[S50] Drone Rules, 2021 (G.S.R. 589(E), 25 August 2021) — Ministry of Civil Aviation, Gazette of India — https://egazette.gov.in/WriteReadData/2021/229221.pdf
     Published/updated: 2021-08-25 · Accessed: 2026-11-15 · Tier: A
     Supports: Rule 2(1)(n) model RPAS "operated within visual line of sight"; Rule 5 nano ≤ 250 g, micro > 250 g to ≤ 2 kg; Rule 13(2) no type certificate to operate model RPAS or nano; Rule 14 registration; Rule 36 licence exemption for nano and non-commercial micro.

[S51] Reform measures undertaken to facilitate drone manufacturing and operations in the country — PIB (Ministry of Civil Aviation) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=1986162
     Published/updated: 2023-12-14 · Accessed: 2026-11-15 · Tier: A
     Supports: Import policy notified 9 Feb 2022 "banning import of foreign drones and freeing up import of drone components"; Drone (Amendment) Rules 2022 replaced the pilot licence with a remote pilot certificate.

[S52] Recreational Flyers & Community-Based Organizations — Federal Aviation Administration — https://www.faa.gov/uas/recreational_flyers
     Published/updated: 2026-10-29 · Accessed: 2026-11-15 · Tier: A
     Supports: Keep the drone within visual line of sight or use a visual observer co-located (physically next to) and in direct communication with you.

[S53] Reserve Bank of India — home page reference rates — RBI — https://www.rbi.org.in/home.aspx
     Published/updated: 2026-11-13 (rates as at 1.00 pm) · Accessed: 2026-11-15 · Tier: A
     Supports: INR/USD 94.1997; INR/GBP 124.6140; INR/EUR 104.1814.

[S54] H66 Mini 4K HD Dual-Cam Foldable RC Drone — Robocraze (Indian retailer) — https://robocraze.com/products/h66-mini-4k-hd-dual-cam-foldable-rc-drone
     Published/updated: listing updated 2026-11-15 · Accessed: 2026-11-15 · Tier: B (price and advertised features only)
     Supports: Advertised "WiFi FPV", headless mode, altitude hold, app flight path, gesture control; ₹3,487 (MRP ₹5,999).

[S55] DJI Mini 5 Pro — FAQ — DJI — https://www.dji.com/global/mini-5-pro/faq
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: 225° gimbal roll rotation with QuickShot Rotate, Timelapse, Spotlight and Waypoint Flight; ActiveTrack modes; no mention of goggles.

[S56] Amazon price reports for the Antigravity A1 — YMCinema — https://ymcinema.com/2026/09/13/antigravity-a1-8k-360-fpv-drone-lowest-price-amazon/
     Published/updated: 2026-09-13 · Accessed: 2026-11-27 (search snippet only; page not opened) · Tier: B (price only)
     Supports: A1 Standard Bundle at US$1,199 on Amazon, its lowest in 30 days (down from US$1,599).

[S56b] Draft Civil Drone (Promotion and Regulation) Bill, 2025 — Ministry of Civil Aviation — https://www.civilaviation.gov.in/sites/default/files/2025-09/Draft%20Civil%20Drone%20%28Promotion%20and%20Regulation%29%20Bill%202025.pdf
     Published/updated: 2025-09 (file dated 2025-12-01) · Accessed: 2026-11-27 · Tier: A
     Supports: A draft Bill with a "UIN" defined for every registered unmanned aircraft system; not in force.

[S57] DJI Avata 2 prices crash ahead of new 8K FPV drone — DroneDJ (Ishveena Singh) — https://dronedj.com/2026/03/18/avata-2-deal-discount-dji/
     Published/updated: 2026-03-18 · Accessed: 2026-11-27 · Tier: B
     Supports: DJI cut Avata 2 prices by up to US$340 ahead of the Avata 360 launch.

[S58] US bars imports of new models of DJI, all other foreign drones — Reuters via Yahoo News — https://www.yahoo.com/news/articles/us-adds-dji-other-foreign-193044641.html
     Published/updated: 2025-12-22 · Accessed: 2026-11-27 (search snippet only; page not opened) · Tier: B
     Supports: On 22 Dec 2025 the FCC added foreign-made drones and key components to its Covered List; new models cannot get FCC authorisation; existing models unaffected.

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| Nano ≤ 250 g, micro > 250 g to 2 kg by maximum all-up weight (Rule 5) | confirmed | Nothing | [S50] re-read in the Gazette PDF |
| Model RPAS definition; no type certificate for model RPAS and nano (Rule 13(2)) | confirmed | Added that model RPAS means up to 25 kg, recreational, within VLOS | [S50] |
| No licence for nano; none for non-commercial micro (Rule 36); 2022 certificate change | confirmed | Nothing | [S50][S51] |
| Import ban on foreign drones (9 Feb 2022), components free | confirmed | Added "no 2026 change found, DGFT list not opened" to K26 | [S51]; web search 27 Nov 2026 |
| Indian drone law now (new law pending?) | outdated | Added a note: a draft Civil Drone Bill 2025 exists, is not in force, nano exemption disputed | [S56b] |
| Mini 5 Pro 249.9 g ± 4 g, 6,000 m, −10 to 40 °C, ≈120 ms | confirmed | Nothing | [S8] re-read |
| Mini 5 Pro "US$769 US launch price" | corrected | DJI did not sell it in its US store; relabelled as a reviewer-quoted "from" price | [S34] |
| Neo 2: 151 g, 2,000 m, 54/50 ms; Manual mode in V01.00.0400 on 7 Nov 2025 | confirmed | Nothing | [S9][S11] re-read |
| Avata 2: 377 g, 5,000 m, 27 m/s Manual (19 EU), 24 ms | confirmed | Nothing | [S12] re-read |
| Avata 360: ≈455 g, 4,500 m, 16/18 m/s, EU €459/€939, lens ≈€25 | confirmed | Dropped [S43] as a weight source (the review gives no weight) | [S14][S44] |
| Lito 1 / X1 EU prices €339 / €419; X1 ≈249 g, 4,500 m, ≈120 ms | confirmed | Nothing | [S46][S17] |
| Antigravity A1 "starts at $959" (July 2026) | corrected | Wrong: $959 is the Mini 4 Pro in that review. Replaced by about US$1,199 on Amazon (UNCERTAIN, reseller price); ₹ figure now ≈₹1.13 lakh | [S43][S56] |
| Avata 2 availability and price | uncertain | Added: DJI cut US prices by up to US$340 in Mar 2026; whether it is being wound down is unknown | [S57] |
| FCC Covered List decision of 22 Dec 2025 | confirmed | Clarified that it blocks all new foreign-made drone models | [S58] |
| Betaflight angle_limit 60 (10–80); Position Hold within 1–2 m; 2026.6 autopilot simulation-only | confirmed | Nothing | [S26][S24][S25] re-read |
| Simulator 5–10 h; DJI Care Refresh ≈US$59/yr, US$50/US$200 | confirmed | Nothing | [S1][S33] re-read |
| Goggles 3 work with Mini 4 Pro, Air 3; RC Motion 3 has no simulator support | confirmed | Nothing | [S6][S7] re-read |
| HoverAir X1 PRO US$699; BetaFPV Air65 US$80.99 | confirmed | HoverAir noted as on sale at US$594 on 27 Nov | [S21][S39] |
| RBI rates ₹94.1997 / 124.6140 / 104.1814 (13 Nov) | outdated | Rates on 27 Nov: ₹92.9139 / 121.9563 / 102.0086; added a warning that ₹ figures are 1–2% high | [S53] |
| FAA: recreational flyers keep VLOS (visual observer wording) | uncertain | VLOS rule re-found; the "co-located" observer wording was not re-found on the page | [S52] |
