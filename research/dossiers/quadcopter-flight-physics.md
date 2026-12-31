# How a quad flies and stays stable: thrust, tilt, momentum and the control loop

- **Topic ID:** quadcopter-flight-physics
- **Part:** C. How an FPV drone works
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** low (physics is stable; Betaflight details are semi-stable)

Notation used below. Rows marked "derived" are standard rigid-body physics worked out by the researcher from Newton's laws [S17]; the arithmetic is shown so a reviewer can check it. They are not quotations from a source.

## 1. Beginner summary

A quad has four propellers fixed to the frame. They cannot swivel, and nothing on the frame steers like a rudder. Every movement comes from making some motors spin faster than others. All four faster: the quad climbs. Two on one side faster: it tilts toward the slower side. Because the thrust always points "up" relative to the frame, tilting the frame points the thrust partly sideways, and that is how the quad moves. To turn (yaw), the two clockwise props and the two counter-clockwise props are given slightly different speeds, which uses the reaction torque of the spinning props.

Once tilted, the quad is a heavy object in motion. It does not stop when you centre the sticks; it keeps sliding until drag or a tilt the other way slows it down.

A quad is also unstable. Left alone it would tumble within a fraction of a second. So a small computer (the flight controller) reads a gyro thousands of times a second, compares what the quad is doing with what your stick asks, and adjusts motor speeds. That loop is the PID controller. P pushes against the current error, I removes a steady drift, D damps fast motion. In Acro (rate) mode your stick sets a rotation speed and the quad holds whatever angle you leave it at; in Angle mode your stick sets a tilt angle and the quad levels itself.

Two practical rules: more thrust than weight means more agility but also more twitchiness, and bent props, loose parts or vibration must be fixed before you touch any tuning number.

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | Motion is produced by differing motor speeds; there are no moving control surfaces | Four fixed-pitch props; thrust is along the frame's "up" axis | VERIFIED | [S12][S18] | 2026-11 |
| K2 | Newton's third law: a prop pushing air down is pushed up; a spinning prop also pushes back on the motor with an equal and opposite torque | Basis of lift and of yaw | VERIFIED | [S17] | 2026-11 |
| K3 | Neighbouring props spin in opposite directions so the reaction torques cancel in hover | 2 CW + 2 CCW (standard layout; stated as general knowledge, not quoted) | PROBABLE | [S17][S2] | 2026-11 |
| K4 | Minimum sensible thrust-to-weight ratio (TWR) | At least 2:1 (all motors, 100% throttle, versus total weight) | PROBABLE | [S2] | 2026-11 |
| K5 | Typical TWR by use | Camera/cinematic > 3:1 to 4:1; freestyle at least 5:1; racing 10:1 to 14:1 | PROBABLE | [S2] | 2026-11 |
| K6 | Example hover throttle of a powerful freestyle-type quad | About 25% (24% sinks, 26% climbs in the source's example) | PROBABLE | [S1] | 2026-02 |
| K7 | Hover throttle must be measured, not computed, because thrust is not linear in throttle command | Read it from OSD while hovering | PROBABLE | [S1] | 2026-02 |
| K8 | Vertical balance when tilted by angle theta from level | T cos(theta) = W, so T = W / cos(theta) (derived) | VERIFIED (physics) | [S17][S18] | 2026-11 |
| K9 | Horizontal acceleration when holding altitude at tilt theta | a = g tan(theta); at 30 degrees a = 5.7 m/s^2 (derived) | VERIFIED (physics) | [S17] | 2026-11 |
| K10 | Larger props have more rotational inertia, so they change RPM more slowly | Need bigger motors to compensate, adding weight | PROBABLE | [S3] | 2026-11 |
| K11 | Larger, slower-turning props move more air per revolution, which is the efficiency argument for big props | Paddle-in-water analogy in the source | PROBABLE | [S3] | 2026-11 |
| K12 | Lighter, lower-pitch props let the motor change RPM faster and help propwash handling | e.g. 5.1x2.5x3 prop recommended for smoothness | PROBABLE | [S3] | 2026-11 |
| K13 | Ground effect: near the ground the air under the quad is forced down, hits the surface and spreads out, creating extra vortices | DLR study of a 915 g, about 0.5 m quad; the 0.55 m height in the draft was not found on the page (UNCERTAIN) | VERIFIED (effect), UNCERTAIN (height) | [S14] | 2026-09 |
| K14 | Each of four rotors makes its own vortex system; they interact under the drone, strongly so in hover | Turbulent flow under the quad | VERIFIED | [S14] | 2026-09 |
| K15 | "Propwash" wobble is the quad flying into its own disturbed air, usually on descents and sharp reversals, then punching throttle | Community explanation; mitigations are piloting and tune/filter | COMMUNITY | [S16] | 2017 |
| K16 | Whether true vortex ring state occurs on small multirotors is disputed between aviation and multirotor sources | AGI says yes; no authoritative resolution found | UNCERTAIN | [S15][S16] | 2026-11 |
| K17 | A PID controller turns error between the wanted rotation rate (setpoint) and the gyro-measured rate into motor speed corrections | Error = setpoint - gyro | VERIFIED | [S6][S12] | 2026-11 |
| K18 | P acts on present error, I on accumulated past error, D on how the error is changing (predicts future) | Memory aid: present, past, future | VERIFIED | [S6] | 2026-11 |
| K19 | Betaflight's PID loop normally ran at 8 kHz (125 microseconds) in the 2019 source; 1 kHz = 1000 us, 2 kHz = 500 us, 4 kHz = 250 us, 8 kHz = 125 us | Current docs (2025.12): `pid_process_denom` default is 1, so the PID loop runs at the gyro rate; that rate depends on the gyro chip (8 kHz on common chips; some boards, e.g. BMI270, run lower, about 3.2 kHz, UNCERTAIN) [S21] | VERIFIED (default 1); UNCERTAIN (per-chip rate) | [S7][S21] | 2026-11 |
| K20 | The gyro must be sampled at least as fast as the PID loop runs | Gyro rate >= loop rate | PROBABLE | [S7] | 2026-11 |
| K21 | Gyro and PID loop see noise from motor vibration and broadband noise; filtering reduces it but adds delay | Trade-off noise versus latency | VERIFIED | [S9] | 2026-11 |
| K22 | Excess D gain amplifies noise, causes fast "trilling" oscillation and hot motors | Oscillations feed back into the gyro | PROBABLE | [S6][S8] | 2026-11 |
| K23 | Acro (rate) mode uses only the gyro; Angle and Horizon also use the accelerometer | Stick = rotation rate in Acro; stick = tilt angle in Angle | PROBABLE | [S10][S12] | 2026-11 |
| K24 | In Acro mode the quad keeps whatever angle it is left at when sticks centre | No self-levelling | PROBABLE | [S10] | 2026-11 |
| K25 | Mechanical problems (bent props, worn motors, frame, soft-mounting) must be removed before PID tuning | Vibration is not always a PID problem | PROBABLE | [S6][S9] | 2026-11 |
| K26 | Betaflight added a "Hover Point" setting alongside Throttle Mid and Expo from version 2025.12.0 (formerly 4.6) | Anchors the throttle curve to real hover throttle | VERIFIED | [S1] | 2026-02 |

## 3. Detailed findings

### 3.1 How do differential thrust and reaction torque produce each axis?

A quad has four motors at the corners of an X. Think of the frame with front-left (FL), front-right (FR), back-left (BL), back-right (BR). Props on one diagonal spin clockwise (CW), the other diagonal counter-clockwise (CCW). The standard layout is common knowledge; the specific direction map differs by firmware setting, so a beginner should check motor direction in the configurator rather than assume.

Why it works, in Newton's terms: the third law says that when one object pushes another, the second pushes back equally [S17]. A prop pushes air down, so the air pushes the quad up. The second law says acceleration depends on the net force on the object and its mass [S17]. Hover is simply net force zero: total thrust equals weight.

Each axis (all derived):

| Axis | What you do to the motors | Result |
|---|---|---|
| Climb / descend (throttle) | All four speed up or slow down together | Total thrust above or below weight |
| Pitch (nose down or up) | Rear pair faster than front pair for nose-down | Frame rotates about the left-right axis; thrust vector tilts forward |
| Roll (bank left or right) | Right pair faster than left pair for roll-left | Rotates about the front-back axis |
| Yaw (turn on the spot) | CW diagonal faster than CCW diagonal (or reverse) | Net reaction torque about the vertical axis turns the frame |

Why yaw works: each spinning prop pushes air one way and its reaction torque pushes the frame the opposite way [S17]. In hover the CW and CCW torques cancel. Speed up one diagonal and slow the other, and total thrust stays the same but the torques no longer cancel. Yaw is the weakest axis because it relies on a small torque difference, which is why yaw responses are slower and why ducted whoops need special yaw settings (Oscar Liang suggests setting yaw P and I high for tiny whoops [S6]).

In real firmware the "mixer" adds the PID outputs for roll, pitch and yaw to the throttle value to get each motor's command; Betaflight's published signal-flow diagram shows the chain: receiver, RC smoothing, rates, feedforward, PID controller, mixer, motor output, with the gyro feeding back [S12].

### 3.2 Thrust-to-weight ratio and hover throttle

Definition: TWR = (sum of maximum thrust of all four motors) / (total take-off weight), both in the same unit (grams or newtons). Oscar Liang's rule of thumb is at least 2:1; for a 1 kg drone that means at least 2 kg of total thrust, 500 g per motor [S2]. He gives about 5:1 as the minimum for freestyle, 10:1 to 14:1 for racing, and more than 3:1 or 4:1 even for slow aerial photography rigs [S2]. He also states the trade-off: higher TWR gives agility and acceleration but is harder to control precisely for beginners [S2].

Hover throttle: if thrust were linear in throttle, hover throttle fraction would be 1/TWR. A 5:1 quad would hover at 20%, a 2:1 quad at 50%. Real motors and props are not linear [S1], so treat 1/TWR as a first estimate only. The measured example in [S1] is a hover around 25% for a quad with a high TWR. Oscar's method is to hover and read the throttle value from the OSD [S1]. Because a very powerful quad hovers at a low throttle, a small stick movement covers a large share of the thrust range, which is why Betaflight has Throttle Mid, Hover Point and Expo settings [S1].

Worked example (derived): a 5-inch freestyle quad, 650 g with battery, max thrust about 3,500 g total gives TWR = 3500 / 650 = 5.4. Estimated hover = 1/5.4 = 19% in a linear model; real hover will usually be a little different, so measure it. Per-class numbers from sources are given in section 4; I did not find a source that lists typical hover throttle per class, so only the TWR-based figures and the one measured example are sourced.

Dry weights by class from Oscar's component table give a feel for scale: a 65 mm tiny whoop is about 16 to 22 g; the table continues up to larger classes [S4]. Battery rule of thumb in the same table: a battery roughly half the drone's dry weight [S4].

### 3.3 Why does a tilted quad sink, and why does it keep sliding?

All derived from Newton's laws [S17] and the idea that weight pulls down and lift opposes it [S18]:

- Thrust T points along the frame's up axis. Tilt the frame by angle theta. The vertical part is T cos(theta), the horizontal part T sin(theta).
- To keep height you need T cos(theta) = W. So thrust must rise to T = W / cos(theta). At theta = 30 degrees: 1 / cos(30) = 1.155, so you need 15.5% more thrust. At 60 degrees you need 2x (a 2:1 quad is already at full throttle), and at 80 degrees, 5.8x.
- If you do not add throttle when you tilt, the vertical part falls below weight, so the quad sinks. That is the "sink when tilting" beginners meet when they pitch forward in Angle mode without adding throttle.
- Horizontal acceleration while holding height: a = T sin(theta) / m = g tan(theta). At 20 degrees, a = 9.81 x 0.364 = 3.6 m/s^2; at 45 degrees, 9.8 m/s^2.
- Momentum: Newton's first law says an object keeps moving unless an unbalanced force acts on it [S17]. Once the quad has speed, levelling the frame removes the horizontal thrust, and only air drag slows it. To stop, you must tilt the other way. That is why quads "slide" after centring the sticks, and why braking distance grows with speed.
- Top speed: the quad can only tilt as far as the thrust budget allows. At full throttle and max tilt theta_max, cos(theta_max) = 1 / TWR when height is held. For TWR = 8 that is theta_max = arccos(0.125) = 82.8 degrees, tan(82.8) = 7.9, so initial acceleration is 7.9 g. Speed stops rising when drag D(v) balances the horizontal thrust W tan(theta). So top speed is set by TWR (how far you can lean), frame and body drag area, and prop limits, not by tilt alone. This is derived; I found no source in this session that gives a measured top-speed formula.

### 3.4 Prop aerodynamics at an intuitive level

Bigger, slower props are more efficient: a bigger prop moves a larger mass of air a little slower for the same thrust. Oscar Liang's analogy is a large slowly moving paddle versus small fast paddling in water [S3]. The price is responsiveness: bigger props have more rotational inertia, so they change RPM more slowly, and you generally need bigger motors, batteries and electronics, which add weight [S3]. Lighter props with lower moment of inertia allow quicker RPM changes and feel more responsive; more blades add drag, weight and inertia and the benefit eventually runs out [S3]. Lower-pitch props are described as smoother because the motor can change RPM more easily, with less propwash [S3]. In the same family of facts, efficiency is also better when the quad is flown gently in calm air [S5].

Disc loading (weight divided by total prop disc area) is the single number that captures this; [S3] mentions it only briefly (higher disc loading means relatively little prop area supports a heavier aircraft). The formula to use in a widget is derived below.

Ground effect: DLR's flow study of a quadcopter shows that near the ground the downwash is forced down, hits the surface and spreads outward, creating extra vortices and recirculating flow [S14]. Flights were measured with and without ground effect, in hover and forward flight, at heights down to about one drone diameter [S14]. Practical result for beginners (consistent with [S14] but not stated there): a little more lift and "bouncy" or turbulent behaviour in the last centimetres before touchdown. The exact lift gain was not given in the article text I read, so I give no number.

Propwash: the term for the quad flying into its own disturbed air. Community explanation: it is most visible after dropping flat and punching the throttle, and pilots reduce it by transitioning gently into forward motion, not stopping dead in the air, and by tune, props and filtering [S16]. Aerodynamically, four rotors each shed vortices that interact under the quad [S14].

Vortex ring state (VRS): in helicopters, descending fast and nearly vertically into your own downwash can stall the blades and cause loss of lift [S15]. AGI's article argues drones obey the same physics and describes a simulated quad spiralling when descending at high speed in a circular pattern [S15]. Note the weaknesses: it is a simulation write-up from a software vendor, not an experimental result. Multirotor forums often say that what pilots call "VRS" on a quad is propwash or desaturation, and that individual props destroy a coherent vortex ring [as summarised by search results; I could not read the thread itself, see Open questions]. For beginners the safe advice is the same either way: do not drop straight down fast and hard; descend with some forward speed or a slower sink rate, and keep throttle in hand [S16][S15].

### 3.5 What do the gyro and accelerometer measure, and how fast does the loop run?

- The gyro measures angular velocity (rotation rate, degrees per second) about the three axes. The setpoint in Acro mode is also a rate, so error = setpoint - measured rate [S6][S12].
- The accelerometer measures specific force (it senses gravity plus acceleration), so when the quad is not accelerating much it tells you which way is down. That is why only Angle and Horizon modes need it [S10]. (Physical definition is standard; [S10] supports that Acro does not use it.)
- Loop speed: PID loop time and gyro sample rate. 8 kHz means 125 us per loop; 4 kHz 250 us; 2 kHz 500 us; 1 kHz 1000 us. Oscar's looptime article (about 2019, Betaflight 3.x/4.0 era) says Betaflight normally ran 8 kHz and that the gyro must sample at least as fast as the PID loop; the MPU6000 gyro over SPI reached 8 kHz and the ICM-20602 up to 32 kHz; Betaflight 4.0 dropped 32 kHz support [S7]. Current Betaflight (2025.12 CLI reference) sets `pid_process_denom` to 1 by default, meaning the PID loop runs at the gyro's own rate, which depends on the gyro chip, so do not hard-code 8 kHz [S21]. A 4 kHz loop is common only when the divider is 2 (community claim, not verified).
- Delay budget: gyro filters add delay in the millisecond range, which matters more than the loop period itself; the controller then reacts to events further in the past [S7][S9]. The source quotes a 42 Hz gyro low-pass (the old Cleanflight default) as about 4.8 ms [S7]. That is about 38 times the 125 us loop (4800 / 125). The source says "nearly 5 times", which is only true against a 1 ms loop; the source's wording is wrong for 8 kHz.

The loop in one sentence: sense (gyro), compare (stick setpoint minus gyro), correct (motor mix), thousands of times a second [S6][S12].

### 3.6 P, I and D by analogy, and where it breaks

Oscar Liang's description: P relates to the present error (the larger the error, the harder it pushes), D predicts the future (counteracts P to minimise overshoot near the target) and I accumulates past errors (handles steady disturbances like wind or an off-centre weight) [S6]. His own analogy is golf: hit the ball into the hole as fast as possible, without overshoot [S6]. A teaching version (own words):

- P: driving a car toward a stop line, how hard you press the brake depends on how far away you are.
- D: you ease off when you see you are closing fast. It damps; it reacts to speed of change.
- I: crosswind pushes the car off line; you hold the wheel a bit to one side until the drift stops.

Symptoms: high P feels snappy but, too high, oscillates; too high I gives slow bounce-back; too low I gives "nose dips" on throttle changes and drift in wind; too high D amplifies noise, gives trilling oscillations and hot motors [S6][S8].

Where the analogy breaks (own reasoning): the car analogy has one slow loop; a quad has three coupled loops running at kHz speeds with noisy sensors, motor lag and prop inertia. The D term differentiates noise, so you cannot just raise D to "see the future" [S8][S9]. Also Betaflight adds a feedforward term that acts on stick movement, not on error (listed in the signal flow [S12]).

### 3.7 Rate vs self-levelling control

- Acro/Rate: the stick sets how fast the quad rotates (degrees per second); centred stick means zero rate, so the quad stays at whatever angle it has. No accelerometer needed [S10]. The gyro-only PID tracks the rate setpoint [S6].
- Angle: stick sets a tilt angle (Betaflight's default `angle_limit` is 60 degrees in the 2025.12 CLI reference, allowed range 10 to 80 [S21]; the older 45 degrees figure is wrong for current firmware), and the quad levels when the sticks centre [S10]. In the control diagram, an attitude outer loop sits outside the rate loop [S12]: the outer loop turns "angle error" into a rate setpoint, the inner loop does the rate tracking. Oscar's answer in a comment thread also says to enable Angle mode and slower rates and expo as beginner-friendly settings [S6].
- Horizon: self-level near the centre, allows flips at big stick deflections. Oscar is not a fan because it can feel inconsistent [S10].
- Why Oscar still recommends learning Acro: the self-levelling modes build habits that do not transfer to real FPV flying [S10]. Stick feel is shaped by the rates curve; he stresses picking one rate set and keeping it for muscle memory [S11].

Controller-level detail for a widget: in Acro, setpoint_rate = f(stick) (rates curve); error = setpoint_rate - gyro_rate. In Angle, setpoint_angle = stick x angle_limit; setpoint_rate = k_level x (setpoint_angle - measured_angle); then the same rate loop [S12][S13]. The k_level form is the classic proportional attitude loop; the exact Betaflight scaling is in [S13] (older MultiWii-style formulas), so for a diagram show only the structure.

### 3.8 Why vibration and bent props cause oscillation and hot motors

- The gyro sits on a frame with four fast-spinning motors, so it sees motor vibration noise plus broadband noise [S9]. Noise in gyro data gets amplified by the D term, so the controller commands rapid motor speed changes that the motors cannot follow; they stutter, heat up and the oscillation feeds back into the gyro [S8].
- Bent props, unbalanced or old motors, and bashed or loose parts produce noise at unexpected frequencies [S9]. Dynamic filtering exists to catch some of these, but the filter-expert advice is to keep the build mechanically clean [S9].
- Test: return to default tune; if oscillations persist on defaults, suspect mechanical motor vibration or ESC electrical noise [S9].
- Oscar's PID guide also tells readers to eliminate vibration sources (motor and prop condition, soft-mounting of the FC, frame rigidity) before tuning, and notes the centre of gravity should sit between the four motors [S6].

**Fix mechanical problems before tuning** is therefore the default instruction: inspect and replace props, check motor bells spin smoothly, tighten screws, check FC mounting, then fly default PIDs, and only then touch tuning (tuning itself belongs to another topic).

## 4. Data tables

Thrust-to-weight by use (source [S2]; ratios are total max thrust : total weight):

| Use | TWR | Meaning for a beginner |
|---|---|---|
| Absolute minimum | 2:1 | Hover at roughly half throttle in a linear model; barely sporty |
| Slow aerial photography | > 3:1 to 4:1 | Docile, room for payload |
| Freestyle | at least 5:1 | Powerful, throttle must be handled with respect |
| Racing | 10:1 to 14:1 | Extremely twitchy |

Worked tilt table (derived, T = W/cos(theta), a = g tan(theta), g = 9.81 m/s^2):

| Tilt theta | Thrust needed vs weight | Horizontal acceleration | Min TWR to hold height |
|---|---|---|---|
| 0 degrees | 1.00 x | 0 | 1.0 |
| 15 degrees | 1.04 x | 2.6 m/s^2 | 1.04 |
| 30 degrees | 1.15 x | 5.7 m/s^2 | 1.15 |
| 45 degrees | 1.41 x | 9.8 m/s^2 | 1.41 |
| 60 degrees | 2.00 x | 17.0 m/s^2 | 2.0 |
| 75 degrees | 3.86 x | 36.6 m/s^2 | 3.9 |
| 82.8 degrees (TWR 8, the limit) | 8.0 x | 77.9 m/s^2 | 8.0 |

Loop timing (from [S7]): 1 kHz = 1000 us; 2 kHz = 500 us; 4 kHz = 250 us; 8 kHz = 125 us.

Example hover throttle (source [S1], re-checked 2026-11-27): 24% descends, 26% climbs, so hover about 25%. The source also gives Throttle Mid and Hover Point defaults of 0.50 before adjustment.

Class scale (source [S4], dry weights): tiny whoop 65 mm about 16 to 22 g; the same page lists larger classes up to long-range builds; I only read the first rows, so teachers should pull the rest from [S4].

## 5. India-specific notes

The brief marks this topic as minimal for India. Physics is the same everywhere. Two small points. Hot ambient temperature and altitude reduce air density and cooling, which changes thrust and motor temperature, but that is covered by the flying-environment topic and is out of scope here. Hot motors from over-high D gain or vibration are more likely to be noticed in a hot climate because there is less thermal headroom (reasoning, not sourced).

## 6. Misconceptions & beginner pitfalls

- Myth: "More thrust-to-weight is simply better." Reality: higher TWR gives agility and acceleration but makes precise control harder, especially for beginners [S2].
- Myth: "Hover is at 50% throttle." Reality: it depends on TWR and the thrust curve; powerful quads hover around 25% or lower, so measure it [S1].
- Myth: "Tilting forward and keeping the same throttle keeps the quad level in height." Reality: the vertical component of thrust falls as cos(theta), so you sink unless you add throttle (derived, K8).
- Myth: "If I centre the sticks the quad stops." Reality: momentum carries it; only drag or opposite tilt slows it (Newton's first law [S17]).
- Myth: "Bigger props are always better." Reality: efficient, but slower to change RPM and need heavier motors [S3].
- Myth: "Oscillation means my PIDs are wrong." Reality: bent props, bad motors or loose parts are common causes; check mechanics first [S6][S9].
- Myth: "More D always fixes wobble." Reality: too much D amplifies noise, causes trilling and hot motors [S8].
- Myth: "Angle mode is the same as Acro with training wheels." Reality: in Angle the stick means a tilt angle, in Acro it means a rotation rate, so the skill is genuinely different, and Oscar argues time in self-level modes builds habits that do not carry over [S10].
- Myth: "Vortex ring state is established fact for FPV quads." Reality: contested; see K16 [S15].

## 7. Uncertainty, disagreements, fast-changing items

- VRS on multirotors: aviation-style sources say yes [S15]; multirotor community sources dispute it (could not verify directly). Teach "avoid fast vertical descents into your own wash" and do not claim a mechanism.
- "Propwash" vs "VRS" names: used interchangeably in beginner forums [S16], not interchangeable in aerodynamics.
- Betaflight loop speeds and defaults have changed over versions; [S7] is old. Betaflight renumbered versions (2025.12.0 was formerly 4.6) [S1], and the signal-flow doc refers to a 2026.12.0 alpha [S12]. Recheck before writing exact numbers.
- Horizon mode: Oscar is not a fan [S10]; other sources describe it as a stepping stone.
- Top speed model is derived, not measured.

## 8. Teaching hooks

Analogies and demos:
- Broom on a hand: balancing a broom upright is the unstable-plant problem; your eyes (gyro) and hand (motors) form the loop.
- Fan-cart / helicopter toy: push air down, get pushed up (Newton 3 [S17]).
- Car braking for P; cruise-control with a hill for I; shock absorber for D.
- Swivel chair with a spinning bicycle wheel or a drill on a chair: demonstrates reaction torque and yaw.
- Hand out two props: "bent" versus good, link to noise.

Interactive widgets (variables and formulas):

1. **Tilt versus thrust vector.** Inputs: weight W (g), TWR, tilt theta (0 to 85 degrees). Outputs: required thrust T = W / cos(theta); throttle needed fraction approx T / (TWR x W) = 1 / (TWR cos(theta)); vertical thrust T cos(theta); horizontal force T sin(theta); horizontal acceleration a = g tan(theta); flag "cannot hold height" if 1 / cos(theta) > TWR; max tilt theta_max = arccos(1 / TWR). Draw the force triangle.
2. **TWR versus agility.** Inputs: TWR (1.5 to 14), mass m. Outputs: hover throttle estimate 1/TWR (linear model, label as estimate); max climb acceleration a_up = g (TWR - 1); max horizontal acceleration at held height a_h = g sqrt(TWR^2 - 1). Check: a_h = g tan(arccos(1/TWR)) = g sqrt(TWR^2 - 1). For TWR 2: 17.0 m/s^2 (1.7 g); TWR 8: 77.9 m/s^2. Annotate with Oscar's class bands [S2] and the "harder to control" warning.
3. **Prop size vs efficiency and response.** Disc area A = n x pi x (d/2)^2 for n props of diameter d; disc loading = W / A. Ideal (momentum theory) hover power P = sqrt(T^3 / (2 rho A)) with rho = 1.225 kg/m^3 at sea level; for fixed thrust, ideal power falls as 1/sqrt(A) as disc area grows. Momentum theory is standard textbook aerodynamics (not from a source opened here); mark as ideal power, real values higher. Example: W = 0.65 kg (T = 6.4 N), 4 props of 5 in (0.127 m diameter) A = 4 x pi x 0.0635^2 = 0.0507 m^2; P = sqrt(6.4^3 / (2 x 1.225 x 0.0507)) = sqrt(262 / 0.1242) = sqrt(2111) = 46 W ideal. With 7-in props (A = 0.0994 m^2): sqrt(262 / 0.2435) = 32.8 W. Show the ideal gain, then the real-world penalty from inertia [S3].
4. **PID playground.** One-axis rate loop with delay: plant is angular rate omega with torque input; simulate setpoint step, P, I, D sliders, a noise toggle (D amplifies it) and a "bent prop" vibration toggle that adds a sinusoid; show gyro filter delay slider (milliseconds) from [S9]. Simple discrete update: err = sp - gyro; u = P err + I sum(err) dt + D d(err)/dt.
5. **Acro vs Angle toggle.** Same 2D quad: stick moves in Acro commands rotation rate; in Angle commands angle (limit 60 degrees, the Betaflight 2025.12 default [S21]; make it a slider). Show sliding momentum after centring.
6. **Loop-time ruler.** 8 kHz = 125 us vs filter delay 4.8 ms (about 38 times longer) [S7].

Diagram ideas: the force triangle; reaction-torque arrows on the four props; the control loop block diagram (stick, rates, PID, mixer, motors, quad, gyro) based on [S12].

## 9. Best existing learning material (curated)

| # | Resource (title, publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | Newton's Laws of Motion, NASA Glenn Beginner's Guide to Aeronautics | https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/ | article | undated (page moved to new URL) | beginner | GOOD | Plain statement of the three laws with aerodynamic examples; use for momentum and reaction | Written for aeroplanes, not quads |
| R2 | Four Forces on an Airplane, NASA Glenn | https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/ | article | undated | beginner | GOOD | Weight, lift, drag, thrust and the control problem | Aeroplane framing; no multirotor |
| R3 | Airfoil, Bartosz Ciechanowski | https://ciechanow.ski/airfoil/ | interactive | 2024-02-27 | beginner to intermediate | EXCELLENT (as a general aerodynamics explainer; very long) | Interactive flow visualisation of air moving around wings; good for prop-blade intuition | Wings not props; 14,000+ words; no quad control content. (Opened /airfoil, not the older /lift URL, which returned 404.) |
| R4 | What Is PID Control? Understanding PID Control Part 1, Brian Douglas / MathWorks | https://la.mathworks.com/videos/understanding-pid-control-part-1-what-is-pid-control--1527089264373.html | video | undated | beginner to intermediate | GOOD (page opened; I could not watch the video, rating based on description and series reputation) | Clear feedback-control intuition: past, present, future error | Generic plants, not drones; no mention of rates, filtering or Betaflight (not verified) |
| R5 | PID tuning guide, Oscar Liang | https://oscarliang.com/pid | article | updated over years (golf analogy added 2018) | beginner to intermediate | GOOD | Plain explanation of P, I, D, symptoms, and fix mechanics first | Tuning steps belong to another topic; some old firmware references in comments |
| R6 | Acro vs Angle vs Horizon, Oscar Liang | https://oscarliang.com/acro-angle-horizon-modes/ | article | undated; Last-Modified 2026-11 | beginner | GOOD | Rate vs self-level in plain language | Opinionated toward Acro |
| R7 | Betaflight Signal Flow Diagram, Betaflight docs | https://betaflight.com/docs/development/Signal-Flow-Diagram | docs / diagram | master of 2026-09-16 | intermediate to deep | EXCELLENT as reference | Authoritative picture of the whole control loop | Developer-oriented; too dense for first read |
| R8 | Looptime and flight controller, Oscar Liang | https://oscarliang.com/best-looptime-flight-controller | article | about 2019 | intermediate | OUTDATED for specifics | Clear explanation of looptime vs gyro rate vs filter delay | Pre-Betaflight 4.x numbers |
| R9 | Ground effect flow study, DLR | https://www.dlr.de/en/as/latest/news/using-soap-bubbles-and-high-speed-cameras-flow-research-on-quadcopters | news / research summary | 2026-09 | intermediate | GOOD | Real measurements of quadcopter wake and ground effect | Research news item; no beginner guidance or numbers |
| R10 | Betaflight Filtering 101, Oscar Liang | https://oscarliang.com/betaflight-filtering/ | article | Last-Modified 2026-11 | intermediate | GOOD | Noise, latency and why mechanical cleanliness comes first | Filter tuning is out of scope here |

Verdict: for the physics of flight (Newton, lift, forces) and for generic PID intuition, good enough material exists and we can link to it (R1, R2, R3, R4). The FPV-specific control story (rate vs Angle, PID symptoms, why vibration matters) is well covered by Oscar Liang (R5, R6, R10), so link those for depth. What we must build ourselves, because nothing found ties it together for a beginner: (a) the tilt, thrust and momentum model with live sliders (section 8, widget 1 and 2); (b) a TWR-versus-agility explainer in plain words; (c) a one-page "sense, compare, correct" explainer connecting gyro, stick and motors; (d) a short propwash and descent guidance page that does not overclaim vortex ring state; (e) a simple PID simulator with a noise toggle. No India-specific material is needed.

## 10. Open questions

- Per-chip default gyro rate in current Betaflight (the PID divider default of 1 and the Angle limit of 60 degrees were checked in v2 [S21]).
- Typical hover throttle per class (whoop, 5-inch, 7-inch, cinewhoop): no sourced table found; only one measured example [S1].
- Whether vortex ring state occurs in small multirotors: a search summary of an ArduPilot forum thread says it does not; I opened the thread page but the text came back almost empty, so this is not verified.
- Measured lift gain in ground effect for 5-inch FPV quads: not found.
- The Brian Douglas video content was not watched.
- Full class-by-class weights from [S4] were only partly read.

## 11. Sources

[S1] How to Setup Throttle Mid & Throttle Expo in Betaflight — Oscar Liang — https://oscarliang.com/throttle-mid-expo/
     Published/updated: 2026-02-28 · Accessed: 2026-11-15 · Tier: B
     Supports: hover your quad and read the OSD throttle (24% descends, 26% climbs, so 25%); Hover Point added in Betaflight 2025.12.0 (formerly 4.6).

[S2] How to Choose FPV Drone Motors — Oscar Liang — https://oscarliang.com/motors
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: total max thrust at least double weight; racing 10:1 to 14:1; freestyle at least 5:1; photography above 3:1 or 4:1; higher TWR is harder to control.

[S3] How to Choose FPV Drone Propellers — Oscar Liang — https://oscarliang.com/propellers/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: bigger props have more rotational inertia; paddle analogy; lighter and lower-pitch props change RPM faster; more blades add drag and inertia.

[S4] FPV Drone Components Table — Oscar Liang — https://oscarliang.com/table-prop-motor-lipo-weight/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: class table of prop, motor, KV, battery, dry weight (65 mm whoop 16-22 g); battery roughly half dry weight.

[S5] How to Improve FPV Drone Efficiency and Get Longer Flight Time — Oscar Liang — https://oscarliang.com/improve-fpv-drone-flight-time-efficiency
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: calm days and gentle flying improve flight time; wind resistance reduces it; full throttle drains battery fastest.

[S6] PID Tuning Guide — Oscar Liang — https://oscarliang.com/pid
     Published/updated: undated (golf analogy added July 2018) · Accessed: 2026-11-15 · Tier: B
     Supports: P present, D future, I past; error = setpoint minus gyro; eliminate vibration before tuning; Angle mode and slower rates are beginner-friendly.

[S7] Looptime and Flight Controller — Oscar Liang — https://oscarliang.com/best-looptime-flight-controller
     Published/updated: about 2019 (update note Feb 2019) · Accessed: 2026-11-15 · Tier: B
     Supports: 1000 us = 1 kHz, 125 us = 8 kHz; gyro must be at least as fast as PID loop; 32 kHz dropped from Betaflight 4.0; filter delay example.

[S8] Why Does Excessive D Gain Cause Oscillations and Motor Overheating? — Oscar Liang — https://oscarliang.com/excessive-d-gain-cause-oscillations-motor-overheat/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: higher D pushes motors harder; they stutter, oscillation feeds back into the gyro and overheats motors.

[S9] Betaflight Filtering 101 — Oscar Liang — https://oscarliang.com/betaflight-filtering/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: gyro noise from motor vibration and broadband noise; delay trade-off; bent props and bad motors cause unexpected-frequency noise; try default tune to separate mechanical from tuning.

[S10] Why You Should Fly Acro Mode and NOT Angle or Horizon Mode — Oscar Liang — https://oscarliang.com/acro-angle-horizon-modes/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: Angle and Horizon self-level; Acro stick commands rotation rate and the quad holds its angle; Acro does not use the accelerometer (comment thread).

[S11] Betaflight Rates — Oscar Liang — https://oscarliang.com/rates/
     Published/updated: undated (live page) · Accessed: 2026-11-15 · Tier: B
     Supports: pick one set of rates and keep it for muscle memory.

[S12] Signal Flow Diagram — Betaflight documentation — https://betaflight.com/docs/development/Signal-Flow-Diagram
     Published/updated: master of 2026-09-16 (2026.12.0-alpha) · Accessed: 2026-11-15 · Tier: A
     Supports: chain RX, RC smoothing, rates, feedforward, PID, mixer, motors, gyro feedback; attitude (Angle/Horizon) outer loop.

[S13] PID Internals — Betaflight documentation — https://betaflight.com/docs/development/PID-Internals
     Published/updated: undated (old MultiWii-style formulas) · Accessed: 2026-11-15 · Tier: A
     Supports: angle-mode leveling term uses error between commanded and measured inclination; gyro term; mode mix.

[S14] Using soap bubbles and high-speed cameras: flow research on quadcopters — DLR — https://www.dlr.de/en/as/latest/news/using-soap-bubbles-and-high-speed-cameras-flow-research-on-quadcopters
     Published/updated: 2026-09 (per search result) · Accessed: 2026-11-15 · Tier: A
     Supports: ground effect is the ground's influence on the airflow beneath the quadcopter; four rotor vortex systems interact under the drone.

[S15] Aviator Pro, Drones, and Falling Into the Vortex Ring State — AGI (software vendor) — https://www.agi.com/articles/aviator-pro-drones-and-falling-into-the-vortex-rin
     Published/updated: 2018-12-17 · Accessed: 2026-11-15 · Tier: B (simulation write-up)
     Supports: helicopters cannot descend too fast near-vertically (vortex ring state); simulated quad spiralled in descent.

[S16] What causes full throttle wobble? — IntoFPV forum thread — https://intofpv.com/archive/index.php/thread-3457.html
     Published/updated: 2017-05-09 · Accessed: 2026-11-15 · Tier: C
     Supports: community description of propwash; fly around it by transitioning into forward motion; stiffer PIDs and too much filtering affect it.

[S17] Newton's Laws of Motion — NASA Glenn Beginner's Guide to Aeronautics — https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/newtons-laws-of-motion/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: the three laws, stated plainly (inertia, force and acceleration, equal and opposite reaction).

[S18] Four Forces on an Airplane — NASA Glenn Beginner's Guide to Aeronautics — https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/
     Published/updated: undated · Accessed: 2026-11-15 · Tier: A
     Supports: weight is opposed by lift; thrust and drag; aerodynamic surfaces control roll, pitch, yaw on an aeroplane.

[S19] Airfoil — Bartosz Ciechanowski — https://ciechanow.ski/airfoil/
     Published/updated: 2024-02-27 · Accessed: 2026-11-15 · Tier: B
     Supports: long interactive explainer of airflow around wings (frame-of-reference demos).

[S20] What Is PID Control? Understanding PID Control Part 1 — Brian Douglas / MathWorks — https://la.mathworks.com/videos/understanding-pid-control-part-1-what-is-pid-control--1527089264373.html
     Published/updated: undated · Accessed: 2026-11-15 · Tier: B
     Supports: existence of the video series; page text mostly navigation, content judgement is limited.

[S21] Betaflight 2025.12 CLI commands — Betaflight documentation — https://betaflight.com/docs/wiki/guides/current/Betaflight-2025.12-CLI-commands
     Published/updated: current docs page (defaults stated as accurate for 2025.12) · Accessed: 2026-11-27 · Tier: A
     Supports: angle_limit = 60 (range 10 to 80); pid_process_denom = 1 (range 1 to 16).

## 12. Review log

| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|
| - | - | draft-v1, unreviewed (fast-track) | - | - |

## Fact-check log (v2, 27 Nov 2026)

No law, duty, GST or price claims exist in this dossier (physics topic). Checks focus on safety-relevant guidance, specs, and "current version" claims. Betaflight latest release as of this check: 2026.6.2 (16 Sep 2026, via tools/github.js releases).

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K4/K5 TWR: at least 2:1; freestyle at least 5:1; racing 10:1 to 14:1; photography above 3:1 to 4:1 | confirmed | Matches the live page word for word | [S2] |
| K6/K7 hover example 24% sinks, 26% climbs, so 25%; defaults 0.50 | confirmed | none | [S1] |
| K26 Hover Point added in Betaflight 2025.12.0 (formerly 4.6) | confirmed | none; latest release is now 2026.6.2 | [S1]; GitHub releases |
| Angle-mode default max angle "about 45 degrees" | corrected | Default `angle_limit` is 60 degrees (range 10 to 80); text and widget spec fixed | [S21] |
| K19 Betaflight PID loop 8 kHz default | outdated | 2019 figure; current default divider is 1 (loop = gyro rate); per-chip rate left UNCERTAIN | [S21][S7] |
| 4 kHz common on current hardware | uncertain | Reworded as unverified community claim | [S21] |
| 42 Hz gyro filter delay 4.8 ms is "nearly 5x" the 125 us loop | corrected | It is about 38x; source's wording only fits a 1 ms loop | [S7] |
| Betaflight 4.0 dropped 32 kHz; MPU6000 8 kHz; ICM-20602 32 kHz; gyro at least as fast as loop | confirmed | none | [S7] |
| Tilt table: 82.8 degrees row for TWR 8 (was 83 degrees, 8.2x, 79.9) | corrected | At TWR 8 the limit is 82.8 degrees, 8.0x, 77.9 m/s^2; other rows recomputed and correct | derived |
| Hover tilt maths (T = W/cos, a = g tan, 60 degrees = 2x) and widget power example (46 W, 32.8 W) | confirmed | Recomputed by hand | derived |
| K13 ground-effect height 0.55 m | uncertain | Not found on the DLR page; page gives a 915 g quad about 0.5 m across | [S14] |
| Whoop 65 mm dry weight 16 to 22 g; battery about half dry weight | confirmed | none | [S4] |
| K23 Acro is gyro-only, Angle/Horizon use the accelerometer | uncertain | Page confirms modes but no explicit accelerometer line found; kept PROBABLE | [S10] |
| K16 VRS on small multirotors disputed | uncertain | Unchanged; still no authoritative resolution | [S15] |
