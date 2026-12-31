# Decision 001 — The final research dimension map

- **Date:** 2026-11-15
- **Decided by:** Chief guardian
- **Status:** Accepted. `research/topic-map.json` is the binding map for the research phase.
- **Inputs:** `research/topic-map.synthesis.json` (synthesis guardian, 63 topics);
  `guardians/critique-coverage.json` (coverage critic: 25 proposed changes, 22 gaps);
  `guardians/drafts-dimension-maps.json` (six lens drafts, consulted for recent developments);
  spot web checks on 15 Nov 2026 (status of the draft Civil Drone Bill, the non-type-certified registration
  suspension, Mumbai police orders). There was no separate structure critique, so the chief guardian ran the
  structure checks (overlap, overload, trivial topics, tangents, vague briefs, unanswerable questions, flags,
  out-of-scope ownership, part order) directly.
- **Output:** 65 topics in 11 parts; 56 in wave 1 (no dependencies) and 9 synthesis topics in
  wave 2. The script that applied the edits validated the result: unique kebab-case ids; every `depends_on` id exists;
  no dependency cycles; every out-of-scope owner exists; every learner question 1–14 has a primary owner;
  `question_coverage` is generated from each topic's `answers_learner_questions`; every topic with high recency
  sensitivity has high review intensity; 6–15 key questions and 3–8 brief sentences per topic.

## 1. Summary

- The synthesis map was sound. The final map keeps its shape and fixes what the coverage critic and the structure
  check found: legal and physical-safety items with no owner, North Star 6 (the roadmap to the dream) with no owner,
  a dependency cycle between the costs and starter-path topics, four overloaded scopes (local orders, buying in India,
  the widened brand list and the size dataset), and 25 places where two researchers would have researched the same
  thing.
- Coverage critic: **25 changes — 18 accepted as proposed, 6 accepted with modifications, 1 accepted in part**
  (section 6.5). Nothing was rejected outright; the one partial rejection keeps a topic at high review intensity.
- Structural moves: two splits (local orders; buying in India), one rename that broadens a topic (the law watch), the
  roadmap merged into the starter-paths topic, one topic made a synthesis (compatibility), nine review-intensity
  corrections, and a single owner for each of 25 overlaps.
- Five canonical starter paths (P1–P5) are now fixed in the map, so every topic that prices, compares or sequences
  paths uses the same ones.
- Review load: 52 topics at high review intensity, 13 at standard. That reflects the domain (Indian law, ₹ prices,
  imports and 2025–26 products), not inflation; see section 6.4 for the rule.

## 2. Parts (learner-journey order)

| Part | Topics | What the learner settles here |
|---|---|---|
| A. The drone landscape | 6 | Questions 1–4 and 13: what exists, how big, how long and how far, and where FPV sits. |
| B. Indian law and where you may fly | 11 | Questions 5–6: what is legal, where, and with which paperwork, before anything is bought. |
| C. How an FPV drone works | 6 | Question 10: just enough physics, electricity, energy and radio to reason about trade-offs. |
| D. FPV systems and components | 6 | What each subsystem does, what to buy or avoid, goggles and the body, failsafe and recovery. |
| E. Choosing your path | 6 | Questions 8, 9 and 13: goggle drones vs open-source kits, compatibility, the five paths, costs, the roadmap, build vs buy. |
| F. Getting gear in India | 6 | Questions 6, 7 and 9: import law, a friend abroad, ₹ prices and tax, buying safely, spares and used gear, brands. |
| G. Learning to fly | 5 | Questions 11–12: flight modes, rates, simulators, the realistic timeline, the skill ladder. |
| H. Setup, safety and maintenance | 5 | Day one, troubleshooting, LiPo and flight safety, crashes and repairs. |
| I. Building your own | 2 | Question 8: the skills, tools and calendar time of a first build; reference builds in ₹. |
| J. The scenic dream: places, travel and filming | 10 | The dream itself: destinations, travel, people, mountains, filming, flying abroad and the first scenic flight. |
| K. Community and growth | 2 | Finding people and help, and where the hobby leads after year one. |

**Why this order.** It follows the learner's first year: see the map, pass the Indian legal gate, understand the
machine, choose and cost a path, get the gear in India, learn to fly, set up and stay safe, build later, then fly the
dream. Law comes before mechanism (unlike the order of the North Star list) because India's legal gate — the import
prohibition on complete drones, the suspension of registration for non-type-certified drones, and local orders —
decides which purchases are even options; the learner-journey lens recommended the same. Part order is reading order
only; research order is set by `depends_on` (section 4). Teachers design the final curriculum.

## 3. Topics

| # | ID | Title | Part | Review | depends_on |
|---|---|---|---|---|---|
| 1 | `drone-taxonomy` | The drone map: definitions, classification axes and where FPV sits | A | standard | — |
| 2 | `drone-sectors-and-india-ecosystem` | Who flies drones and why: sectors worldwide and India's drone ecosystem in 2026 | A | high | — |
| 3 | `size-weight-performance-ladder` | Tiny to huge: weights, flight times, ranges and speeds across all drones | A | high | — |
| 4 | `fpv-vs-camera-drones` | What 'FPV' really means: how you see × who controls | A | high | — |
| 5 | `fpv-subgenres` | FPV flying styles, including FPV wings, and which fit scenic flying | A | standard | — |
| 6 | `fpv-size-classes` | FPV size classes in real use, frames included | A | standard | — |
| 7 | `india-drone-law-in-force` | Indian drone law in force as of November 2026: a primary-text walkthrough for hobby pilots | B | high | — |
| 8 | `india-drone-law-watch` | What may change: the draft Civil Drone Bill, Rule 12 safety features and how to track Indian drone law | B | high | — |
| 9 | `india-registration-uin-egca` | Registering a hobby drone in late 2026: UIN on eGCA, the non-TC suspension, model RPAS, nano and self-built drones | B | high | — |
| 10 | `india-fpv-goggles-vlos-legality` | Is flying with goggles legal in India? VLOS, spotters and the model-RPAS definition | B | high | — |
| 11 | `india-airspace-map-zones` | India's drone airspace map: zones, distances, permissions and the pre-flight check | B | high | — |
| 12 | `india-police-orders-and-security-areas` | Police and district orders: city-wide bans, event and border orders, possession rules and counter-drone areas | B | high | — |
| 13 | `india-protected-places-heritage-wildlife` | Monuments, temples, forests and wildlife areas: drone rules at protected places | B | high | — |
| 14 | `india-commercial-line-and-rpc` | When hobby becomes commercial, and the Remote Pilot Certificate route | B | high | — |
| 15 | `india-insurance-liability-privacy` | Insurance, liability, land and privacy: flying over property, filming people and publishing in India | B | high | — |
| 16 | `india-wireless-wpc` | India's radio rules for FPV: licence-free bands, power limits, equipment approval and legal settings | B | high | — |
| 17 | `india-legal-status-matrix` | Legal-status matrix: what each drone type needs in India, plus the pre-flight legal checklist | B | high | `india-drone-law-in-force`, `india-registration-uin-egca`, `india-fpv-goggles-vlos-legality`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `india-commercial-line-and-rpc`, `india-insurance-liability-privacy`, `india-wireless-wpc`, `india-import-customs`, `buying-abroad-friend-import`, `goggle-drones-and-dji-route`, `fpv-size-classes`, `size-weight-performance-ladder` |
| 18 | `fpv-system-architecture` | Inside an FPV drone: the control, video and power chains, and what to learn how deeply | C | standard | — |
| 19 | `quadcopter-flight-physics` | How a quad flies and stays stable: thrust, tilt, momentum and the control loop | C | standard | — |
| 20 | `electricity-essentials` | Electricity for FPV pilots: voltage, current, power, energy and sag | C | standard | — |
| 21 | `batteries-energy-flight-time` | Batteries and flight-time maths: LiPo, LiHV, Li-ion and the energy budget | C | standard | — |
| 22 | `rf-antennas-fundamentals` | Radio intuition for pilots: line of sight, frequency, power, polarisation and interference | C | standard | — |
| 23 | `flying-environment-india` | How Indian conditions change your drone: altitude, heat, cold, wind, monsoon, dust and salt | C | standard | — |
| 24 | `motors-props-escs` | Motors, propellers and ESCs: how thrust is made, matched and kept healthy | D | standard | — |
| 25 | `flight-controllers-and-firmware` | Flight controllers, firmware, update tools and the devices you need (as of Nov 2026) | D | high | — |
| 26 | `radio-control-link-and-transmitters` | The radio link and your transmitter: ExpressLRS, versions, failsafe, choosing a radio and EdgeTX | D | high | — |
| 27 | `fpv-video-systems-2026` | Video systems and goggles in 2026: analog, DJI, Walksnail, HDZero and newcomers | D | high | — |
| 28 | `goggles-fit-comfort-motion-sickness` | Goggles and your body: glasses, IPD, heat, fogging and motion sickness | D | high | — |
| 29 | `gps-failsafe-recovery` | GPS, failsafe and recovery: what your drone does when things go wrong | D | high | — |
| 30 | `goggle-drones-and-dji-route` | Goggle and 360 camera drones, and whether the DJI route works in India | E | high | — |
| 31 | `beginner-products-2026` | Beginner FPV kits, whoops and quads on sale in late 2026 | E | high | — |
| 32 | `ecosystem-compatibility-lock-in` | What talks to what: compatibility, lock-in and reading product listings | E | high | `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `goggle-drones-and-dji-route` |
| 33 | `starter-paths-and-roadmap` | Starter paths for a scenic-dream beginner in India, and the month-by-month roadmap to the first scenic flight | E | high | `costs-and-budgets`, `build-vs-buy`, `india-legal-status-matrix`, `first-scenic-flight-playbook`, `goggle-drones-and-dji-route`, `beginner-products-2026`, `ecosystem-compatibility-lock-in`, `fpv-vs-camera-drones`, `fpv-subgenres`, `learning-curve-timeline`, `skill-ladder-and-practice-plan`, `simulators`, `flying-environment-india`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india` |
| 34 | `costs-and-budgets` | What it really costs: year-one and running costs in ₹, plus the time budget | E | high | `india-prices-taxes-landed-cost`, `beginner-products-2026`, `goggle-drones-and-dji-route`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `simulators`, `hd-cameras-and-stabilisation`, `charging-and-lipo-safety-india`, `reference-builds-2026`, `crashes-maintenance-repair`, `india-spares-repairs-used-market`, `india-insurance-liability-privacy`, `india-registration-uin-egca`, `learning-curve-timeline`, `editing-colour-music` |
| 35 | `build-vs-buy` | Build or buy your next quad, and when | E | high | `reference-builds-2026`, `beginner-products-2026`, `india-prices-taxes-landed-cost`, `india-registration-uin-egca`, `india-import-customs`, `first-build-skills-tools-and-time` |
| 36 | `india-import-customs` | Importing drones and parts into India: the DGFT prohibition, classification, couriers and seizures | F | high | — |
| 37 | `buying-abroad-friend-import` | What a friend abroad can and cannot bring: Baggage Rules 2026, the FCC action and where to shop | F | high | — |
| 38 | `india-prices-taxes-landed-cost` | Dated ₹ price basket and tax arithmetic: GST, customs duty and landed cost | F | high | — |
| 39 | `india-buying-new-safely` | Buying new in India: retailers, counterfeits, scams, warranty and consumer rights | F | high | — |
| 40 | `india-spares-repairs-used-market` | Spares, repairs, supply risk and the used market in India | F | high | — |
| 41 | `brand-landscape-reviews` | Brands and reputations, fairly sourced | F | high | — |
| 42 | `flight-modes-across-ecosystems` | Flight modes across Betaflight, INAV, ArduPilot, DJI and other makers | G | high | — |
| 43 | `rates-stick-modes-angle-vs-acro` | Stick modes, rates and expo, and the angle-vs-acro decision | G | standard | — |
| 44 | `simulators` | Simulators on Indian hardware, plus a practice curriculum | G | high | — |
| 45 | `learning-curve-timeline` | How long it really takes to learn to fly, and why people quit or stay | G | standard | — |
| 46 | `skill-ladder-and-practice-plan` | The first 30 flights and the skill ladder: drills, readiness gates and where to practise | G | high | — |
| 47 | `first-day-setup` | Day one: from box to first hover | H | high | — |
| 48 | `troubleshooting-and-tuning-basics` | Troubleshooting by symptom, and how much tuning a beginner needs | H | high | — |
| 49 | `charging-and-lipo-safety-india` | Charging and living safely with LiPos in an Indian home | H | high | — |
| 50 | `flight-safety-checklists` | Flight safety: pre- and post-flight checks, bench safety and Indian field hazards | H | high | — |
| 51 | `crashes-maintenance-repair` | Crashes, maintenance and repairs: keeping a quad flying | H | high | — |
| 52 | `first-build-skills-tools-and-time` | Your first build: soldering, tools, wiring, first power-up and how long it takes | I | high | — |
| 53 | `reference-builds-2026` | Example builds with ₹ prices (Nov 2026) | I | high | `india-prices-taxes-landed-cost` |
| 54 | `destination-atlas-himalaya` | Himalayan destinations: drone feasibility, border permits, altitude and season (as of Nov 2026) | J | high | `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `gps-failsafe-recovery` |
| 55 | `destination-atlas-rest-of-india` | Scenic India beyond the Himalaya: feasibility atlas (as of Nov 2026) | J | high | `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `gps-failsafe-recovery` |
| 56 | `travel-with-gear-and-batteries` | Travelling with FPV gear: flights, trains, road trips, and taking your drone abroad and back | J | high | — |
| 57 | `flying-among-people-india` | Spotters, crowds, culture and police: flying among people in India | J | high | — |
| 58 | `mountain-and-long-range-flying` | Mountain surfing and longer flights for scenic FPV: technique, links, failsafe and limits | J | high | — |
| 59 | `cinematic-shot-craft` | Cinematic FPV shot craft: shots, smooth flying, scouting and one-take planning | J | standard | — |
| 60 | `hd-cameras-and-stabilisation` | Recording cameras, settings and stabilisation, including 360 capture | J | high | — |
| 61 | `editing-colour-music` | From footage to film in India: editing tools, grading, music licensing and time | J | high | — |
| 62 | `flying-abroad-rules` | Flying FPV abroad: the UK, EU, US and destinations popular with Indian travellers | J | high | — |
| 63 | `first-scenic-flight-playbook` | Your first scenic flight: a worked, lawful plan from preparation to review | J | high | `india-legal-status-matrix`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india`, `travel-with-gear-and-batteries`, `flying-among-people-india`, `mountain-and-long-range-flying`, `flight-safety-checklists`, `charging-and-lipo-safety-india`, `gps-failsafe-recovery`, `crashes-maintenance-repair`, `flying-environment-india`, `cinematic-shot-craft`, `hd-cameras-and-stabilisation` |
| 64 | `india-fpv-community-and-getting-help` | The Indian FPV community, the best resources, and how to get unstuck | K | high | — |
| 65 | `growth-paths-and-paid-work` | Beyond year one: growth paths, paid FPV work and drone careers in India | K | high | — |

## 4. Research order

- **Wave 1 — 56 topics with an empty `depends_on`.** Run in parallel. If capacity is limited, start the 18 topics
  that feed the first syntheses: `size-weight-performance-ladder`, `fpv-size-classes`, `india-drone-law-in-force`, `india-registration-uin-egca`, `india-fpv-goggles-vlos-legality`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `india-commercial-line-and-rpc`, `india-insurance-liability-privacy`, `india-wireless-wpc`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `gps-failsafe-recovery`, `goggle-drones-and-dji-route`, `india-import-customs`, `buying-abroad-friend-import`, `india-prices-taxes-landed-cost`.
- **Wave 2 — 9 synthesis topics in 3 levels.** A wave-2 topic starts only when every dossier in its `depends_on`
  is `final` or `final-with-open-issues`. Wave-2 researchers do no new primary research on facts owned elsewhere; they
  cite the final dossiers and flag conflicts back to the guardians.

| Level | Topics | Starts when these are final |
|---|---|---|
| 1 | `india-legal-status-matrix` | `india-drone-law-in-force`, `india-registration-uin-egca`, `india-fpv-goggles-vlos-legality`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `india-commercial-line-and-rpc`, `india-insurance-liability-privacy`, `india-wireless-wpc`, `india-import-customs`, `buying-abroad-friend-import`, `goggle-drones-and-dji-route`, `fpv-size-classes`, `size-weight-performance-ladder` |
| 1 | `ecosystem-compatibility-lock-in` | `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `goggle-drones-and-dji-route` |
| 1 | `reference-builds-2026` | `india-prices-taxes-landed-cost` |
| 1 | `destination-atlas-himalaya` | `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `gps-failsafe-recovery` |
| 1 | `destination-atlas-rest-of-india` | `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `gps-failsafe-recovery` |
| 2 | `costs-and-budgets` | `india-prices-taxes-landed-cost`, `beginner-products-2026`, `goggle-drones-and-dji-route`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `simulators`, `hd-cameras-and-stabilisation`, `charging-and-lipo-safety-india`, `reference-builds-2026`, `crashes-maintenance-repair`, `india-spares-repairs-used-market`, `india-insurance-liability-privacy`, `india-registration-uin-egca`, `learning-curve-timeline`, `editing-colour-music` |
| 2 | `build-vs-buy` | `reference-builds-2026`, `beginner-products-2026`, `india-prices-taxes-landed-cost`, `india-registration-uin-egca`, `india-import-customs`, `first-build-skills-tools-and-time` |
| 2 | `first-scenic-flight-playbook` | `india-legal-status-matrix`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india`, `travel-with-gear-and-batteries`, `flying-among-people-india`, `mountain-and-long-range-flying`, `flight-safety-checklists`, `charging-and-lipo-safety-india`, `gps-failsafe-recovery`, `crashes-maintenance-repair`, `flying-environment-india`, `cinematic-shot-craft`, `hd-cameras-and-stabilisation` |
| 3 | `starter-paths-and-roadmap` | `costs-and-budgets`, `build-vs-buy`, `india-legal-status-matrix`, `first-scenic-flight-playbook`, `goggle-drones-and-dji-route`, `beginner-products-2026`, `ecosystem-compatibility-lock-in`, `fpv-vs-camera-drones`, `fpv-subgenres`, `learning-curve-timeline`, `skill-ladder-and-practice-plan`, `simulators`, `flying-environment-india`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india` |

The two longest chains are price basket → reference builds → costs → starter paths and roadmap, and part-B law →
legal-status matrix → first-scenic-flight playbook → starter paths and roadmap. Gear chapters must not be taught until
`india-legal-status-matrix`, `ecosystem-compatibility-lock-in` and `goggle-drones-and-dji-route` are final.

## 5. Learner questions → topics

Generated from each topic's `answers_learner_questions`; the primary owner is the dossier the site's "your questions"
page links first. Question 14 has no natural single owner; `starter-paths-and-roadmap` is its hub because the roadmap
sequences everything a newcomer did not know to ask.

| Q | Learner question (PROJECT.md §3) | Primary owner | Also answered in |
|---|---|---|---|
| 1 | How many types of drones are there? | `drone-taxonomy` | `drone-sectors-and-india-ecosystem`, `size-weight-performance-ladder`, `fpv-vs-camera-drones` |
| 2 | What are the tiny drones, and what are the bigger ones? | `size-weight-performance-ladder` | `drone-taxonomy`, `fpv-size-classes`, `beginner-products-2026` |
| 3 | How long (and how far) can each type fly? | `size-weight-performance-ladder` | `fpv-size-classes`, `batteries-energy-flight-time`, `rf-antennas-fundamentals`, `flying-environment-india`, `mountain-and-long-range-flying` |
| 4 | How much do they weigh? | `size-weight-performance-ladder` | `fpv-size-classes`, `beginner-products-2026` |
| 5 | Which ones need a licence in India? | `india-legal-status-matrix` | `india-drone-law-in-force`, `india-drone-law-watch`, `india-registration-uin-egca`, `india-fpv-goggles-vlos-legality`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `india-commercial-line-and-rpc`, `india-insurance-liability-privacy`, `india-wireless-wpc`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india`, `flying-abroad-rules`, `growth-paths-and-paid-work` |
| 6 | Which ones can be imported, or brought in from abroad? (A friend travelling to India could bring one.) | `india-legal-status-matrix` | `india-registration-uin-egca`, `india-wireless-wpc`, `goggle-drones-and-dji-route`, `india-import-customs`, `buying-abroad-friend-import`, `india-prices-taxes-landed-cost`, `travel-with-gear-and-batteries`, `flying-abroad-rules` |
| 7 | How do the different companies compare in reviews and reputation? | `brand-landscape-reviews` | `fpv-video-systems-2026`, `goggle-drones-and-dji-route`, `beginner-products-2026`, `ecosystem-compatibility-lock-in`, `buying-abroad-friend-import`, `india-buying-new-safely`, `india-spares-repairs-used-market`, `india-fpv-community-and-getting-help` |
| 8 | Should I build one myself? How long would it take me to build one? | `build-vs-buy` | `india-drone-law-watch`, `india-registration-uin-egca`, `motors-props-escs`, `starter-paths-and-roadmap`, `first-build-skills-tools-and-time`, `reference-builds-2026` |
| 9 | What does each option cost? How long would it take to learn, and to build one? | `costs-and-budgets` | `india-commercial-line-and-rpc`, `batteries-energy-flight-time`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `goggle-drones-and-dji-route`, `beginner-products-2026`, `ecosystem-compatibility-lock-in`, `starter-paths-and-roadmap`, `build-vs-buy`, `buying-abroad-friend-import`, `india-prices-taxes-landed-cost`, `india-buying-new-safely`, `india-spares-repairs-used-market`, `simulators`, `learning-curve-timeline`, `crashes-maintenance-repair`, `first-build-skills-tools-and-time`, `reference-builds-2026`, `hd-cameras-and-stabilisation`, `editing-colour-music`, `first-scenic-flight-playbook`, `growth-paths-and-paid-work` |
| 10 | What basics do I need to read up on and understand — aerodynamics? voltage? energy? | `fpv-system-architecture` | `quadcopter-flight-physics`, `electricity-essentials`, `batteries-energy-flight-time`, `rf-antennas-fundamentals`, `flying-environment-india`, `motors-props-escs`, `flight-controllers-and-firmware` |
| 11 | How long does it take to learn to fly? | `learning-curve-timeline` | `starter-paths-and-roadmap`, `costs-and-budgets`, `rates-stick-modes-angle-vs-acro`, `simulators`, `skill-ladder-and-practice-plan`, `first-scenic-flight-playbook` |
| 12 | How many flight modes are there, and what does each company offer? | `flight-modes-across-ecosystems` | `fpv-vs-camera-drones`, `radio-control-link-and-transmitters`, `gps-failsafe-recovery`, `goggle-drones-and-dji-route`, `rates-stick-modes-angle-vs-acro`, `first-day-setup` |
| 13 | Even though I'm only interested in FPV, what other types of drones exist — so I know which sub-area I belong to? | `drone-taxonomy` | `drone-sectors-and-india-ecosystem`, `fpv-vs-camera-drones`, `fpv-subgenres`, `goggle-drones-and-dji-route`, `starter-paths-and-roadmap`, `flight-modes-across-ecosystems` |
| 14 | Everything else a newcomer needs but didn't know to ask. | `starter-paths-and-roadmap` | `drone-sectors-and-india-ecosystem`, `fpv-subgenres`, `india-drone-law-in-force`, `india-airspace-map-zones`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife`, `india-insurance-liability-privacy`, `india-wireless-wpc`, `fpv-system-architecture`, `flying-environment-india`, `flight-controllers-and-firmware`, `radio-control-link-and-transmitters`, `fpv-video-systems-2026`, `goggles-fit-comfort-motion-sickness`, `gps-failsafe-recovery`, `ecosystem-compatibility-lock-in`, `india-buying-new-safely`, `india-spares-repairs-used-market`, `learning-curve-timeline`, `skill-ladder-and-practice-plan`, `first-day-setup`, `troubleshooting-and-tuning-basics`, `charging-and-lipo-safety-india`, `flight-safety-checklists`, `crashes-maintenance-repair`, `destination-atlas-himalaya`, `destination-atlas-rest-of-india`, `travel-with-gear-and-batteries`, `flying-among-people-india`, `mountain-and-long-range-flying`, `cinematic-shot-craft`, `hd-cameras-and-stabilisation`, `editing-colour-music`, `flying-abroad-rules`, `first-scenic-flight-playbook`, `india-fpv-community-and-getting-help`, `growth-paths-and-paid-work` |

## 6. Key decisions

### 6.1 Splits, merges, renames, narrowing and drops

| Change | From | To | Reason |
|---|---|---|---|
| Split | `india-local-bans-and-protected-places` | `india-police-orders-and-security-areas` and `india-protected-places-heritage-wildlife` | A renewed city-wide order can make a "green" park illegal (Mumbai Police issued repeated month-long BNSS s.163 orders in 2024–25, and a 2026 case cites an order of 5 Jan 2026 — to be verified). Possession and police-registration orders and counter-drone areas had no owner. The two halves have different authorities and sources, and together they were more than one researcher's job. |
| Split | `india-retailers-spares-used` | `india-buying-new-safely` and `india-spares-repairs-used-market` | With scams, consumer rights and supply risk added, one topic had seven unrelated research threads. Buying new (retailers, counterfeits, scams, payment protection, consumer law) and keeping it running (lead times, repairs, RMAs, supply risk, used market, resale) use different sources. |
| Rename and broaden | `india-civil-drone-bill-watch` | `india-drone-law-watch` | "What may change" now covers the draft Bill, Rule 12 (NPNT, tracking beacon, geofencing on six months' notice), the Bill's s.8 security features and a "check for changes yourself" guide. Moving Rule 12 here keeps `india-drone-law-in-force` one researcher's job after the critic's additions, and lifts this topic from about 1,500–2,500 words to a full job. |
| Merge and rename | `starter-paths-scenic-learner` (+ the critic's roadmap) | `starter-paths-and-roadmap` | North Star 6 needed one owner. Paths and their timeline share inputs and the purchase-order question, so one owner avoids two versions. A separate roadmap topic was considered and rejected for that reason. |
| Made a synthesis | `ecosystem-compatibility-lock-in` | same id, now wave 2 | Its matrix reuses pairing facts owned by the radio, video and goggle-drone topics; researching them twice would produce conflicting facts. |
| Narrowed | `drone-sectors-and-india-ecosystem` | same id | About 2,500 words, one sector table, at most eight Indian firms; supply effects of defence demand moved to `india-spares-repairs-used-market`. Question 13 needs orientation, not an industry report. |
| Narrowed | `size-weight-performance-ladder` | same id | Dataset cut from 30–40 to 20–30 archetypes (one row per ladder example): roughly 300 cited cells were not one researcher's job. |
| Tiered | `brand-landscape-reviews` | same id | The critic's wider brand set (other goggle- and camera-drone makers, battery and charger brands, Indian house brands) gets one-row dated notes; 12 core brands keep full profiles with two independent sources each. |
| Kept dropped | glossary; volatile-facts register; separate history, adjacent-category and military topics | — | As decided by the synthesis: teachers build the glossary from the dossiers; guardians keep the volatile-facts register in `guardians/`; history, adjacent categories and defence are a paragraph each inside existing topics (defence strictly non-operational). |
| Considered, not done | Split `india-insurance-liability-privacy` | — | Even with the critic's additions (private land, RWAs, club cover, gadget insurance) it is about 3,500 words; each half would fall below 2,000. |
| Considered, not done | Merge `drone-taxonomy` with `drone-sectors-and-india-ecosystem` | — | They share the "purpose" axis, but together they are more than two hours of research. |
| Considered, not done | Split `fpv-video-systems-2026` | — | One domain with a strong, current overview to start from; legal channels and meetup channel planning were moved out instead. |

### 6.2 Canonical starter paths

Fixed by the guardians now, so `costs-and-budgets` can price them before `starter-paths-and-roadmap` recommends one
(this removes the cycle the critic found). Researchers may argue for a change in their dossier; only guardians change
the definitions.

| ID | Path | Notes |
|---|---|---|
| P1 | Simulator and ExpressLRS radio, then an analog tiny whoop with analog goggles | Cheapest open-source route; indoor-first |
| P2 | Simulator and radio, then a digital-video whoop or micro (DJI O4 family, Walksnail or HDZero) with matching goggles | Better image; higher entry cost |
| P3 | Simulator and radio, then a sub-250 g digital cinematic quad (2.5–3.5-inch) for outdoor scenic flying | Footage early; stays in India's nano class only if the all-up weight, accessories included, stays at or under 250 g |
| P4 | A goggle drone (e.g., DJI Neo 2 or an Avata-class drone with goggles and motion controller) | Only where lawfully obtainable and registrable in India — `india-legal-status-matrix` decides |
| P5 | The build route: P1 or P2 first, then a self-built 3.5–5-inch quad from about month 6 | `build-vs-buy` tests whether building saves money in India |

### 6.3 Single owners for overlapping questions

| Item | Single owner | Others |
|---|---|---|
| Purchase order | `starter-paths-and-roadmap` | `costs-and-budgets` gives amounts only |
| Hold and rescue modes: requirements and failure modes | `gps-failsafe-recovery` | `flight-modes-across-ecosystems` places them on the ladder |
| GNSS-interference facts and reported areas | `gps-failsafe-recovery` | Mountain topic and both atlases use them |
| Video latency; air-unit and goggle pairing | `fpv-video-systems-2026` | `fpv-system-architecture` gives orders of magnitude; the compatibility topic reuses pairing |
| India's legal radio settings (ELRS domain, VTX channels and power, DJI region mode) | `india-wireless-wpc` | `first-day-setup` applies them |
| LQ and RSSI turn-back thresholds | `radio-control-link-and-transmitters` | `rf-antennas-fundamentals` explains the physics |
| Day-one EdgeTX setup and binding | `first-day-setup` | The radio topic covers buying criteria |
| Simulator radio connection and gamepads | `simulators` | — |
| Firmware versions (ESC firmware included); the task-by-device table | `flight-controllers-and-firmware` | `motors-props-escs` explains ESC firmware concepts |
| Battery temperature chemistry | `batteries-energy-flight-time` | `flying-environment-india` owns field practice, altitude setup and wind |
| How 400 ft is measured over sloping terrain | `india-airspace-map-zones` | Law and mountain topics cite it |
| UIN transfer and deregistration | `india-registration-uin-egca` | The used-market topic cites it |
| Spotter protocol | `flying-among-people-india` | The VLOS topic gives only the legal minimum for an observer |
| Seizure and recovery of a seized drone | `india-police-orders-and-security-areas` | — |
| Public perception of drones after May 2025 | `drone-sectors-and-india-ecosystem` | People and growth topics cite it |
| Contents of a good help request | `troubleshooting-and-tuning-basics` | The community topic covers where to ask and etiquette |
| Field charging | `charging-and-lipo-safety-india` | The playbook plans it |
| Battery carriage for any traveller, including a friend flying in | `travel-with-gear-and-batteries` | The friend-abroad topic points to it |
| Supply-chain risk | `india-spares-repairs-used-market` | Friend-abroad and sectors topics point to it |
| Scam patterns and seller vetting | `india-buying-new-safely` | Community and used-market topics point to it |
| DJI after-sales service in India | `goggle-drones-and-dji-route` | The crashes topic covers DIY versus sending for service |
| Recover-or-abandon decision | `crashes-maintenance-repair` | Mountain and safety topics point to it |
| Per-destination connectivity | `destination-atlas-himalaya` | The playbook owns the offline-proof routine |
| Neo 2 Manual-mode verification | `goggle-drones-and-dji-route` | `flight-modes-across-ecosystems` uses it |
| Seasonal calendars | Weather: `flying-environment-india`; festivals and wildlife: `flight-safety-checklists`; practice: `skill-ladder-and-practice-plan` | Teachers merge them into one site calendar |

### 6.4 Review intensity and recency

Rule applied to every topic: review intensity is **high** when recency sensitivity is high, or when the topic's own
analysis is legal, safety-critical, health-related or about money or imports; otherwise **standard**. Recency follows
the brief's rule: high for law, import, prices, products and firmware; medium for practices; low for physics.

| Topic | Synthesis | Final | Why |
|---|---|---|---|
| `fpv-vs-camera-drones` | standard | high | Dated product placement drives the "start here if your dream is X" rule |
| `goggles-fit-comfort-motion-sickness` | standard | high | Health guidance (cybersickness, photosensitivity warnings, medication) |
| `simulators` | standard | high | ₹ prices and product status (recency high) |
| `troubleshooting-and-tuning-basics` | standard | high | Firmware-specific (recency high) and contains safety steps |
| `crashes-maintenance-repair` | standard | high | Now owns recovery safety near power lines, water and cliffs |
| `first-build-skills-tools-and-time` | standard | high | Soldering and first power-up safety; ₹ toolkit |
| `hd-cameras-and-stabilisation` | standard | high | Products, a 2026 hardware issue, ₹ (recency high) |
| `editing-colour-music` | standard | high (recency raised to high) | Music licensing and app availability are legal questions; ₹ hardware |
| `india-fpv-community-and-getting-help` | standard | high | Groups, events and creators change fast (recency high) |
| `drone-sectors-and-india-ecosystem` | high | high (critic proposed standard; rejected) | Dated official figures and 2026 defence news are fast-changing, and the defence content needs the strict non-operational check |

### 6.5 The coverage critic's 25 changes

| # | Change (topics) | Disposition | Notes |
|---|---|---|---|
| 1 | Law in force: Rules 3(1)(b) and 30, 12, 42, a "what the Rules do not say" table, Rules 49(3) and 51–52, a check-for-changes guide | Accepted with modification | Rule 12 and the check-for-changes guide moved to `india-drone-law-watch`; 400 ft over slopes is owned by `india-airspace-map-zones`. Keeps the law topic one researcher's job. |
| 2 | Bill watch: no recreational or nano category; s.8 security features | Accepted | Topic renamed `india-drone-law-watch` and broadened (6.1). |
| 3 | Legal-status matrix: new rows, columns for radio legality, accident reporting and local orders, more inputs | Accepted | `buying-abroad-friend-import` and `india-protected-places-heritage-wildlife` also added as inputs. |
| 4 | Split the local-bans topic | Accepted | See 6.1. |
| 5 | GNSS jamming and spoofing (GPS, mountain, Himalaya atlas) | Accepted | `gps-failsafe-recovery` owns the facts; the rest-of-India atlas also flags the Thar and the Rann of Kutch. |
| 6 | Connectivity planning (Himalaya atlas, playbook) | Accepted | The atlas owns per-destination facts; the playbook owns the offline-proof routine. |
| 7 | Minimum-device table (firmware, day one) | Accepted | Single owner `flight-controllers-and-firmware`; `first-day-setup` starts with the device check. |
| 8 | Which stores ship to India; AliExpress status (import) | Accepted | — |
| 9 | Hidden import fees; compliance fees and resale value (prices, costs) | Accepted with modification | Trip permit and park fees moved to the playbook's trip budget, so `costs-and-budgets` does not wait for the atlases. |
| 10 | Scams, supply risk, consumer rights (retailers) | Accepted with modification | Topic split in two (6.1); supply risk single-owned. |
| 11 | Calendar time of a first build | Accepted | — |
| 12 | Personal safety when recovering a quad | Accepted | One recover-or-abandon tree in `crashes-maintenance-repair`; the mountain topic's duplicate tree removed; review raised to high. |
| 13 | Fire season, heat illness and AQI; indoor hazards and RWA permission | Accepted | — |
| 14 | Smog, fog and dust storms | Accepted | — |
| 15 | 400 ft over slopes; cantonments on the map | Accepted | Airspace topic is the single owner of the 400 ft question. |
| 16 | Beginner modes of RTF and BNF kits | Accepted | — |
| 17 | Wider brand set | Accepted with modification | Tiered (6.1) to stay one researcher's job. |
| 18 | Fixed path IDs, work order and the roadmap | Accepted with modification | P1–P5 fixed now (6.2), so costs runs before starter paths and the cycle is gone; topic renamed `starter-paths-and-roadmap`; it reads the playbook (its final stage) rather than the reverse. |
| 19 | One owner for the spotter protocol | Accepted | — |
| 20 | The friend's battery rules on the flight | Accepted with modification | The rules are owned by `travel-with-gear-and-batteries`, which now covers inbound travellers; the friend topic carries a pointer checklist, so IATA and DGCA rules are not researched twice. |
| 21 | BIS CRS marks | Accepted | — |
| 22 | WhatsApp, Telegram and Instagram communities | Accepted | Scams cross-referenced to `india-buying-new-safely`. |
| 23 | Private land, RWAs, club cover, gadget insurance | Accepted | Kept as one topic (6.1). |
| 24 | Trim the sectors topic; lower its review to standard | Accepted in part | Trim accepted; lowering review rejected (6.4). |
| 25 | Rebuild `question_coverage`; one main owner per question | Accepted | Generated by script; `primary_topic_id` added to each entry. |

### 6.6 Standing rules written into the map

- **Leads, not facts.** Every dated event, figure or claim in a brief is a lead. Items marked "verify" must be confirmed
  from a source opened in the session, or dropped or relabelled; no brief may push a dossier into repeating an
  unverified claim. (The critic could not search on its pass, so several of its additions are leads.)
- **Non-operational defence and security content.** Procurement, training, public perception, and where interference
  or counter-drone systems are reported — never weaponisation, payloads, targeting, counter-measures or how
  counter-drone systems work.
- **Clean wording.** All text uses the clean wording of PROJECT.md §3; no file may reproduce typos from the learner's
  messages.
- **Link or build.** Every dossier still ends with its curated "best existing learning material" list and a verdict on
  whether the site should link or build.

## 7. Recent developments that must be covered

Each row is a lead for the owning researcher, not a verified fact for the site. Dates come from the lens drafts, the
synthesis and the critique, plus spot checks on 15 Nov 2026. "Verify" marks conflicting or summary-only evidence.

| When | Development | Owner(s) |
|---|---|---|
| 21 Mar 2024 | DJI Virtual Flight no longer maintained; the newer DJI Simulator app is iPhone-only and for camera drones | `simulators` |
| Jun 2024 | BLHeli_32 development ended; AM32 and Bluejay are the open options | `motors-props-escs`, `flight-controllers-and-firmware` |
| 1 Jan 2025 | Bharatiya Vayuyan Adhiniyam 2024 in force (the Drone Rules' parent Act) | `india-drone-law-in-force` |
| Jan 2025 – Jun 2026 | DJI O4 Air Unit and O4 Pro (Jan 2025); O4 Wide (Jun 2026); HDZero Goggle 2 and Walksnail Ascent (2025; Ascent not compatible with Avatar) | `fpv-video-systems-2026`, `hd-cameras-and-stabilisation` |
| May 2025 | District-wide orders during the India–Pakistan conflict (Leh, Kargil, Amritsar, Gurugram, South Goa, Kullu, Una, Jodhpur, Ludhiana); current status unknown — verify | `india-police-orders-and-security-areas`, both atlases |
| Jul 2025 | Forms D-1 to D-5 (type certificate, UIN, RPC) moved from DigitalSky to eGCA; the airspace map stays on DigitalSky | `india-registration-uin-egca`, `india-airspace-map-zones` |
| Aug 2025 | DGCA notice on false "Model RPAS" declarations (12 Aug); Uttar Pradesh drone-rumour orders; Pilibhit Tiger Reserve fine | `india-registration-uin-egca`, `india-police-orders-and-security-areas`, `india-protected-places-heritage-wildlife` |
| Sep 2025 | Draft Civil Drone (Promotion and Regulation) Bill 2025 released (16 Sep); no evidence of introduction in Parliament found on 15 Nov 2026 — verify | `india-drone-law-watch` |
| Sep 2025 | GST on drones cut to a uniform 5% (effective 9 or 22 Sep — verify; component rates unverified) | `india-prices-taxes-landed-cost` |
| Sep 2025 | Puri Jagannath Temple red zone until 25 Sep 2028 | `india-protected-places-heritage-wildlife` |
| Sep 2025 – Aug 2026 | Betaflight calendar versions; 2025.12 (web app, Altitude and Position Hold); 2026.6 (GPS Rescue rebuilt, optical-flow hold, battery profiles, IIM-42652 gain fix); standalone Blackbox Explorer archived 1 Dec 2026 | `flight-controllers-and-firmware`, `gps-failsafe-recovery`, `flight-modes-across-ecosystems` |
| Oct – Nov 2025 | DGCA type-certification circular (30 Oct); Aircraft (Investigation of Accidents and Incidents) Rules 2025; registration of non-type-certified drones suspended (still shown on DGCA's site in Nov 2026); DPDP Rules 2025 (14 Nov) | `india-drone-law-in-force`, `india-registration-uin-egca`, `india-insurance-liability-privacy` |
| 5 Nov 2025 | CISF seized 22 DJI Mini 5 Pro drones from a passenger at Hyderabad airport | `india-import-customs`, `buying-abroad-friend-import` |
| Nov – Dec 2025 | DJI Neo 2 (Manual-mode firmware claim — verify); Antigravity A1 (249 g, 8K 360°, goggles and motion grip) | `goggle-drones-and-dji-route` |
| 22 Dec 2025 – Jul 2026 | US FCC Covered List: foreign-made drones and critical components; exemptions (Jan 2026); toy drones removed (Jun 2026); DA 26-758 on "military-grade" items (Jul 2026) | `buying-abroad-friend-import`, `brand-landscape-reviews` |
| Jan – Oct 2026 | IATA DGR 67th edition (1 Jan); DGCA power-bank advisory (4 Jan); DGCA review after a fire (May); one power-bank model banned (Oct) | `travel-with-gear-and-batteries` |
| Jan – Jun 2026 | UK: Flyer ID from 100 g, class marks, Remote ID phases (1 Jan); Poland's FPV observer exemption (Feb–Oct); EASA NPA 2026-103 (100 g threshold proposal) | `flying-abroad-rules` |
| Feb 2026 | Baggage Rules 2026 (₹75,000 allowance for residents; no allowance legalises a prohibited complete drone) | `buying-abroad-friend-import` |
| Feb – Jul 2026 | ExpressLRS 4.0 (no link with 3.x; drops STM32 hardware) and 4.1; INAV 9.0 and 9.1; AM32 v2.21; EdgeTX 2.12 (3.0 reportedly postponed — verify) | `radio-control-link-and-transmitters`, `flight-controllers-and-firmware`, `gps-failsafe-recovery` |
| Feb 2026 | PIB factsheet: 38,575 UINs, 39,890 RPCs, 244 RPTOs (as of 9 Feb 2026) | `drone-sectors-and-india-ecosystem`, `india-commercial-line-and-rpc` |
| Mar – Apr 2026 | DJI Avata 360 (weight ~400 g vs ~455 g — verify); DJI Lito 1 and Lito X1 (249 g); Rajasthan High Court on drones at Jawai; police action at Kedarnath | `goggle-drones-and-dji-route`, `size-weight-performance-ladder`, `india-protected-places-heritage-wildlife` |
| Mar – May 2026 | FPV India national open at Mahindra University; Dron-O-War at JIIT Noida | `india-fpv-community-and-getting-help` |
| 13 May 2026 | DGCA Drone Training Circular 01/2026 in effect | `india-commercial-line-and-rpc` |
| 2026 | DJI O4 Pro units made after about Feb 2026 use a different gyro; Gyroflow 1.7 adds a fix | `hd-cameras-and-stabilisation` |
| 2024 – Sep 2026 | Mumbai Police's repeated month-long orders and a 5 Jan 2026 order cited in a case (verify); Delhi BRICS ban (10–14 Sep 2026) | `india-police-orders-and-security-areas` |
| Oct 2026 | Army order of 225 FPV drones (context only, non-operational); cheapest 5-inch parts list about US$171 | `drone-sectors-and-india-ecosystem`; `india-prices-taxes-landed-cost`, `reference-builds-2026` |
| 18 Nov 2026 | China's export licences for certain drone components take effect (announced Oct 2026; thresholds reportedly above typical FPV hardware — verify) | `india-spares-repairs-used-market` |
| Nov 2026 | Bharatiya Vayuyan Niyam 2026 notified, in force 1 Jan 2027 (effect on drones to be checked) | `india-drone-law-in-force` |
| 15 Nov 2026 | DigitalSky's TLS certificate seen expired; notices may need PIB, Gazette or dgca.gov.in copies | All part-B topics |

## 8. Risks and follow-ups

- **Unsearched gaps.** The coverage critic had no search budget, so beginner forums were not scanned. The first coverage
  audit (after wave 1) must repeat the scan: r/fpv "what I wish I knew" threads, Indian WhatsApp and Facebook groups,
  and Indian news on 2026 orders.
- **Moving legal ground.** The draft Bill, Rule 12, the non-type-certified suspension and local orders can change during
  research. `india-drone-law-watch` defines the re-check triggers; guardians re-check monthly.
- **Primary sources partly unreachable.** DigitalSky's expired certificate may block notices; researchers record the
  copy they used.
- **Review load.** 52 of 65 topics are high intensity. Schedule fact review for part B and the wave-1 inputs to the
  syntheses first.
- **Volatile-facts register.** Not yet created; guardians will add it to `guardians/` (claim, value, as-of date, source,
  re-check trigger; monthly for law and local orders, per release for firmware, quarterly for prices).
- **Requested of the orchestrator.** Add "no copied learner typos; use the clean §3 wording" to the fact-reviewer,
  teaching-reviewer and engineering-reviewer checklists (role files are not guardian-owned).
