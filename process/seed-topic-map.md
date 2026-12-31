# Orchestrator's seed topic list (input to the guardian synthesis — NOT final)

One line = one candidate single-researcher topic. Guardians may merge, split, rename, add, or drop.

## A. Landscape & orientation
- drone-taxonomy — airframe types (multirotor/fixed-wing/heli/VTOL hybrid), purposes (consumer, enterprise, agri, delivery, military, racing, FPV), UAV/UAS/RPAS terms, brief FPV history
- fpv-vs-camera-drones — GPS camera drones vs FPV vs hybrids (DJI Avata/Neo/FPV); what "FPV" means; LOS vs FPV
- fpv-subgenres — racing, freestyle, cinewhoop/cinematic, long range/mountain surfing, tiny whoop, toothpick, bando, chase, X-class; which fits "scenic flying"
- size-classes-specs — 65/75 mm whoops → 2"/3"/3.5"/5"/7"/10": weight (AUW), battery (1S–6S), flight time, speed, range, noise, durability, India weight category
- ready-to-fly-products-2026 — current beginner RTF/BNF products (DJI Avata 2, Neo / Neo 2, BetaFPV, EMAX, GEPRC, iFlight, Flywoo…) with specs and prices

## B. Physics & fundamentals
- flight-physics — thrust, Newton's 3rd law, lift/drag/weight, thrust-to-weight, how 4 motors make pitch/roll/yaw/throttle, CW/CCW props, momentum in acro
- aerodynamics-environment — wind, prop wash, ground effect, air density (altitude/temperature) effects, Himalayan altitude, heat, rain, dust
- electricity-basics — voltage, current, resistance, power, energy (Wh), Ohm's law, series cells, voltage sag, internal resistance, connectors, wire gauge
- batteries-energy-flight-time — LiPo/LiHV/Li-ion, cell voltages, mAh, C rating, Wh, flight-time maths, cycle life, storage, degradation
- motors-props-thrust — brushless motors (stator 2207, KV), brushed micros, prop diameter/pitch/blades, efficiency (g/W), matching motors/props/voltage
- flight-controller-stabilization — IMU/gyro, PID control in plain English, loop rates, filters, firmware families, MCU classes
- radio-fundamentals-rf — frequency bands (2.4 GHz, 900/868 MHz, 5.8 GHz), power, range, antennas (gain, polarisation), line of sight, Fresnel zone, interference, dBm/mW

## C. Components & systems
- frames — materials, sizes, geometries, ducts, durability
- escs-power — ESC role, ratings, 4-in-1, firmware (BLHeli_S, BLHeli_32 status, Bluejay, AM32), DShot, RPM filtering
- radio-control-link — transmitters, gimbals, form factors, EdgeTX, protocols (ExpressLRS, Crossfire/Tracer, FrSky, Ghost), receivers, binding, telemetry, failsafe, stick modes
- fpv-video-analog-vs-digital — analog 5.8 GHz vs DJI O3/O4/O4 Pro, Walksnail, HDZero, OpenIPC: latency, image, range, cost, compatibility
- fpv-goggles — box vs slim, FOV, resolution, IPD, prescription/diopters (glasses wearers), DVR, comfort, motion sickness, current models
- cameras-recording — action cams (GoPro, DJI Osmo Action, Insta360), naked cams, 360 cams, stabilisation (Gyroflow), ND filters
- gps-navigation — GPS modules, GPS Rescue, RTH, position hold in recent Betaflight, INAV
- chargers-power-accessories — chargers, balance/parallel charging, power supplies, storage charge, field charging
- firmware-configuration-software — Betaflight App/Configurator, INAV, ArduPilot, ELRS configurator, EdgeTX, ESC configurators, DJI apps; what a beginner must configure

## D. Flight modes & control
- flight-modes-open-source — angle, horizon, acro/rate, air mode, turtle, launch control, GPS rescue, alt/pos hold, INAV/ArduPilot modes
- flight-modes-dji-consumer — DJI N/S/M modes, motion controller, RTH, obstacle sensing, toy-drone modes (headless etc.); cross-company comparison
- rates-and-stick-feel — RC rate, super rate, expo, Actual rates, throttle management, thumbs vs pinch

## E. Learning to fly
- simulators — Liftoff, Velocidrone, Uncrashed, DRL Sim, Tryp FPV, FPV.SkyDive, DJI Virtual Flight: cost, hardware, setup with a real radio
- learning-curve-timeline — realistic hours/months from zero to confident freestyle; DJI-route vs acro-route; plateaus
- first-flights-practice-plan — tiny whoop indoors, LOS basics, drills (hover, figure-8, orbit, power loop, split-S), spotter, recovery
- crashes-repairs-maintenance — what breaks, field kit, diagnosis, lost-drone recovery, maintenance routine

## F. Building
- build-vs-buy — decision framework; costs; skills; when to build
- build-process-time — 5" build overview, step-by-step, time estimates for a first-timer, common mistakes
- soldering-tools — iron choice, solder, flux, technique, toolkit with costs, multimeter, smoke stopper, safety
- reference-builds-2026 — example parts lists at several budgets (analog 5", digital 5", 3.5" cinewhoop, 7" long range)

## G. India: law, buying, importing
- india-drone-rules-current — Drone Rules 2021 + every amendment to date + draft Civil Drone (Promotion and Regulation) Bill 2025 status; categories; penalties
- india-fpv-goggles-vlos-legality — is FPV-with-goggles legal for recreation in India? VLOS/BVLOS rules, visual observer/spotter requirements
- india-rpc-training — Remote Pilot Certificate: when needed, eligibility, RPTOs, cost, process
- india-registration-uin-digitalsky — UIN, Digital Sky, type certificate exemptions (nano, model aircraft), self-built drones
- india-airspace-permissions — green/yellow/red zones, 400 ft, airport distances, borders, how to check the map; police/district/forest/ASI/state rules; tourist hotspots
- india-import-customs — DGFT import ban (2022) on drones and its exemptions, components allowed, baggage rules, customs duty, GST, courier imports, seizures
- india-wireless-wpc — legality of 2.4/5.8 GHz/868 MHz in India, delicensed bands and power limits, ETA, amateur licence; ExpressLRS India domain
- india-where-to-buy — Indian FPV retailers, DJI availability in India, local brands, warranty, counterfeits, price comparisons
- india-insurance-liability-privacy — drone insurance, liability, DPDP Act 2023/privacy, trespass
- india-fpv-community — clubs, events, racing, creators, flying fields

## H. Abroad & travel
- international-rules-overview — US, EU, UK (2026 changes), UAE, Nepal/Bhutan/Sri Lanka/Thailand basics for a traveller
- buying-abroad-friend-import — what a friend should/shouldn't bring; US tariffs & DJI FCC status; prices in US/UAE/SG/UK; warranty; chargers/voltage
- travel-with-batteries — IATA lithium rules, Indian airlines/BCAS, domestic travel, remote-area charging

## I. Safety
- lipo-safety — charging, storage, damaged packs, disposal in India, heat, fire response
- flight-safety-checklists — pre/post-flight, failsafe tests, prop injuries, spotters, weather, birds (kites/eagles), people/property, first aid

## J. The scenic dream & filmmaking
- scenic-fpv-cinematography — shot types, camera settings, ND, Gyroflow, editing, music licensing; gear for cinematic FPV
- mountain-long-range — mountain surfing, long-range setups, failsafe/GPS rescue, legal limits
- destination-planning-india — scenic Indian destinations and their feasibility/permissions (Ladakh, Spiti, Uttarakhand, Kashmir, Kerala, Goa, Rajasthan, Meghalaya, Andaman…) + abroad

## K. Money & brands
- costs-and-budgets — full ₹ cost by path, recurring costs, hidden costs
- brand-landscape-reviews — DJI, BetaFPV, EMAX, GEPRC, iFlight, Flywoo, HappyModel, TBS, RadioMaster, Jumper, Walksnail/Caddx, HDZero, Foxeer, RunCam, SpeedyBee…: QC, support, sentiment, 2025–2026 changes
- beginner-kit-paths — concrete starter paths and picks with trade-offs (sim+radio first; analog whoop kit; DJI route; digital whoop)

## L. Learning resources & growth
- learning-resources — best channels, blogs, docs, courses, forums, Discords, Indian creators
- glossary — 150–250 essential terms with short definitions
- career-advanced-paths — commercial FPV, RPC, racing, building, careers in India's drone industry
