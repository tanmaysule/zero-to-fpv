# Guardian status

- **Phase:** Research
- **Updated:** 2026-11-15, by the chief guardian
- **Binding map:** `research/topic-map.json` — 65 topics in 11 parts
  (decision record: `guardians/decisions/001-dimension-map.md`)
- **Progress:** 0 of 65 dossiers final · 0 in review · 65 queued

## Wave 1 — no dependencies (56 topics)

Run in parallel. If capacity is limited, start the 18 topics marked ★ first: the first synthesis topics wait for them.

| Topic | Part | Review | Status |
|---|---|---|---|
| `drone-taxonomy` | A | standard | queued |
| `drone-sectors-and-india-ecosystem` | A | high | queued |
| `size-weight-performance-ladder` ★ | A | high | queued |
| `fpv-vs-camera-drones` | A | high | queued |
| `fpv-subgenres` | A | standard | queued |
| `fpv-size-classes` ★ | A | standard | queued |
| `india-drone-law-in-force` ★ | B | high | queued |
| `india-drone-law-watch` | B | high | queued |
| `india-registration-uin-egca` ★ | B | high | queued |
| `india-fpv-goggles-vlos-legality` ★ | B | high | queued |
| `india-airspace-map-zones` ★ | B | high | queued |
| `india-police-orders-and-security-areas` ★ | B | high | queued |
| `india-protected-places-heritage-wildlife` ★ | B | high | queued |
| `india-commercial-line-and-rpc` ★ | B | high | queued |
| `india-insurance-liability-privacy` ★ | B | high | queued |
| `india-wireless-wpc` ★ | B | high | queued |
| `fpv-system-architecture` | C | standard | queued |
| `quadcopter-flight-physics` | C | standard | queued |
| `electricity-essentials` | C | standard | queued |
| `batteries-energy-flight-time` | C | standard | queued |
| `rf-antennas-fundamentals` | C | standard | queued |
| `flying-environment-india` | C | standard | queued |
| `motors-props-escs` | D | standard | queued |
| `flight-controllers-and-firmware` | D | high | queued |
| `radio-control-link-and-transmitters` ★ | D | high | queued |
| `fpv-video-systems-2026` ★ | D | high | queued |
| `goggles-fit-comfort-motion-sickness` | D | high | queued |
| `gps-failsafe-recovery` ★ | D | high | queued |
| `goggle-drones-and-dji-route` ★ | E | high | queued |
| `beginner-products-2026` | E | high | queued |
| `india-import-customs` ★ | F | high | queued |
| `buying-abroad-friend-import` ★ | F | high | queued |
| `india-prices-taxes-landed-cost` ★ | F | high | queued |
| `india-buying-new-safely` | F | high | queued |
| `india-spares-repairs-used-market` | F | high | queued |
| `brand-landscape-reviews` | F | high | queued |
| `flight-modes-across-ecosystems` | G | high | queued |
| `rates-stick-modes-angle-vs-acro` | G | standard | queued |
| `simulators` | G | high | queued |
| `learning-curve-timeline` | G | standard | queued |
| `skill-ladder-and-practice-plan` | G | high | queued |
| `first-day-setup` | H | high | queued |
| `troubleshooting-and-tuning-basics` | H | high | queued |
| `charging-and-lipo-safety-india` | H | high | queued |
| `flight-safety-checklists` | H | high | queued |
| `crashes-maintenance-repair` | H | high | queued |
| `first-build-skills-tools-and-time` | I | high | queued |
| `travel-with-gear-and-batteries` | J | high | queued |
| `flying-among-people-india` | J | high | queued |
| `mountain-and-long-range-flying` | J | high | queued |
| `cinematic-shot-craft` | J | standard | queued |
| `hd-cameras-and-stabilisation` | J | high | queued |
| `editing-colour-music` | J | high | queued |
| `flying-abroad-rules` | J | high | queued |
| `india-fpv-community-and-getting-help` | K | high | queued |
| `growth-paths-and-paid-work` | K | high | queued |

## Wave 2 — waits for final dossiers (9 topics)

A topic starts only when every dossier in its `depends_on` (in the map) is `final` or `final-with-open-issues`.

| Level | Topic | Waits for | Status |
|---|---|---|---|
| 1 | `india-legal-status-matrix` | 14 dossiers | queued |
| 1 | `ecosystem-compatibility-lock-in` | 3 dossiers | queued |
| 1 | `reference-builds-2026` | 1 dossier | queued |
| 1 | `destination-atlas-himalaya` | 4 dossiers | queued |
| 1 | `destination-atlas-rest-of-india` | 4 dossiers | queued |
| 2 | `costs-and-budgets` | 15 dossiers | queued |
| 2 | `build-vs-buy` | 6 dossiers | queued |
| 2 | `first-scenic-flight-playbook` | 13 dossiers | queued |
| 3 | `starter-paths-and-roadmap` | 15 dossiers | queued |

## Guardian checklist — current assessment

| Check | Assessment (15 Nov 2026) | State |
|---|---|---|
| All 13 learner questions and "everything else" mapped to where they are answered | All 14 items have a primary owner and contributing topics, checked by script. No answers exist yet. | Mapped |
| The landscape (all drone types) is covered | Part A: taxonomy, sectors (trimmed), whole-landscape size ladder, viewing × control grid, FPV sub-genres, FPV size classes. | Mapped |
| Fundamentals at the right depth | Six part-C topics; `fpv-system-architecture` owns the deep / working / aware depth map; tuning held to "leave it alone in year one". | Mapped |
| India law from primary sources, dated; import and bringing from abroad answered | Eleven part-B topics, Gazette-first, plus import, friend-abroad and the legal-status matrix. Risks: DigitalSky certificate failure; the Bill, Rule 12 and the non-TC suspension are moving. | Watch |
| Costs in ₹, time to learn, time to build, build vs buy, with numbers | Price basket → costs for P1–P5 → roadmap; learning-curve hours; first-build calendar time; build vs buy. | Mapped |
| Flight modes compared across ecosystems and companies | `flight-modes-across-ecosystems`, now including RTF and BNF kit modes; hold modes owned by `gps-failsafe-recovery`. | Mapped |
| Brand reputations covered fairly, with sources | Tiered brand topic (12 full profiles plus one-row notes); retailers and scams covered separately. | Mapped |
| Safety (LiPo, props, people) and responsibility | Charging, flight safety (fire, heat, AQI), crash recovery, people and spotters, goggles and health — all high review. | Mapped |
| The scenic dream has a concrete, realistic roadmap | `starter-paths-and-roadmap` (month by month), two dated atlases and the first-scenic-flight playbook. | Mapped |
| Each topic has link-vs-build judgments | Required by section 9 of every dossier; none written yet. | Pending |
| Nothing stale; volatile facts carry "as of" dates | Enforced by the sourcing standard; verification flags listed in the map; volatile-facts register not yet created. | Watch |
| No tangent consumes effort out of proportion | Sectors capped at about 2,500 words, size dataset cut, "ignore for now" list, defence strictly non-operational. | OK |

## Next guardian actions

1. Create the volatile-facts register in `guardians/` before the first dossier is final.
2. Gate every wave-2 topic on its `depends_on`; update this page as dossiers move to review and final.
3. After wave 1: coverage audit against the 14 questions, plus the forum and news scan the coverage critic could not run;
   add gap topics only if a real gap appears.
4. Ask the orchestrator to add the "no copied learner typos" check to the reviewer role files.

## v2 pass (27 Nov 2026)

- **Source of truth for revisers:** `guardians/canonical-facts-v2.md` (CF-01 to CF-54). Every chapter
  reviser uses its wording and numbers and reports disagreements instead of improvising.
- **Binding path decision:** `guardians/decisions/002-learner-path-v2.md`. The path is simulator, then the
  BetaFPV Aquila20 FPV Kit (the only whoop-class kit in Indian stock), then a sub-250 g 3-inch analog build,
  then the DJI O4 Pro sub-250 as the scenic camera; the 5-inch builds are the alternative. Section 6 holds
  the "flying lawfully today" paragraph every chapter uses.
- **Registration (re-verified at primary sources, 27 Nov 2026):** DGCA's suspension of non-type-certified
  registration is still live, and Rule 14 has no nano, hobby or indoor exemption. No hobby drone can be
  flown outdoors lawfully today. Indoor flying is UNCERTAIN.
- **Next guardian checks:** DGCA banner, prices and stock, and firmware on 11 and 27 Dec 2026; the
  Bharatiya Vayuyan Niyam and the IATA 2027 battery rules on 5 Jan 2027.
