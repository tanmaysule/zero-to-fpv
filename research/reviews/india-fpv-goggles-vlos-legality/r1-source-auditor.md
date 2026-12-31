# Review round 1 — source auditor

- **Dossier:** `research/dossiers/india-fpv-goggles-vlos-legality.md` (status in-review, last verified 2026-11-15)
- **Lens:** source auditor (does each URL load, is publisher/date/tier right, does the source say what the dossier says, is it current enough)
- **Reviewer date:** 2026-11-15
- **Verdict:** **REVISE** (0 CRITICAL, 4 MAJOR, 10 MINOR)

## Overall assessment

This is a careful, honest dossier, and its sourcing is mostly excellent. I opened 32 of the 33 cited sources
(all except S8) and eight further primary documents. Every quotation I tested from the Drone Rules [S1], the
Certification Scheme [S6], DTC 01/2026 [S5], the draft Bill [S15], the DGCA notice [S9], the PIB documents
[S12][S13], the law-firm notes [S16]–[S19], the EU/UK/US texts [S27]–[S33] and the DJI spec pages [S25][S26]
appears in the source with the meaning the dossier gives it. I found no fabricated source, no dead link
(except the DigitalSky copies, which the dossier already flags) and no misquotation that changes a conclusion.

The problems are about **currency and the support for negative findings**, the two places where a legal
dossier is most fragile:

1. The "no 2025–2026 amendment" finding is cited to a DGCA page that does not even list the 2023 and 2024
   amendments, so it cannot show the absence of later ones. DGCA has a better listing that does the job.
2. The dossier never mentions that the Aircraft Act 1934, the parent Act of the Drone Rules and the target of
   Rule 3(2), was repealed by the Bharatiya Vayuyan Adhiniyam 2024 (BVA). Two of the dossier's own sources
   name the BVA.
3. The Certification Scheme facts (K10–K12) are dated January 2022 with "later revisions not checked". A DGCA
   circular of 30 October 2025 confirms that the scheme is still the operative criteria. It should be cited.
4. RTI replies and court orders, which the brief explicitly requires, were not searched.

Fixes for issues 1–3 are given below with working URLs. None of them changes the dossier's conclusions; they
make the conclusions defensible. Issue 4 needs a search session. My own WebSearch budget for this turn was
exhausted (shared limit), so I could not run it either. All my checks were made by opening URLs directly with
`tools/fetch` and `node tools/render.js`.

## Issues

### 1. MAJOR — The "no 2025–2026 amendment" finding rests on a source that cannot support it

- **Location:** K3 ("no 2025–2026 amendment found", confidence "VERIFIED (2025–26: search limited)"); §4.3
  last row ("None found (limited search) | [S11] (DGCA lists only the 2021 Rules and 2022 amendment)"); §5
  ("DGCA's own drone page lists only the 2021 Rules and the 2022 amendment [S11]").
- **Problem:** [S11] (DGCA's `RPAS.html` page) lists only "Drone Rules 2021" and "Amendment Rules 2022". It
  omits the 2023 and 2024 amendments that the dossier itself relies on, so it is plainly not maintained and
  cannot show that no 2025–2026 amendment exists. S2–S4 are all dated 2022–2024 and say nothing about
  2025–2026 either. The central legal claim of the dossier (Rule 3(1)(n) and Rule 13 unchanged) therefore
  has no source for the period that matters most. MoCA's own rules list
  (https://www.civilaviation.gov.in/ministry-documents/rules, "Last Updated: 03/11/2026") is also incomplete:
  it shows only the 2022 drone amendment.
- **Evidence:** DGCA has a separate, fuller "Drone Rules" page, linked from its drone menu:
  https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?page=5068/4998/servicename (script-rendered; read
  with `node tools/render.js`). On 15 Nov 2026 it lists, by year: "The Drone Amendment Rules 2024", "The
  Drone (Amendment) Rules, 2023", "The Drone (Amendment) Rules 2022", "The Certfication Scheme of UAS"
  [sic], "PLI Scheme" and "The Drone Rules 2021". Nothing later than 2024 is listed.
- **Fix:** Cite this DGCA "Drone Rules" listing (Tier A, seen 2026-11-15) as the source for "no amendment
  after G.S.R. 515(E) of 23 Aug 2024 is listed by DGCA". Keep the honest qualifier (an incomplete listing is
  not proof), and set K3's confidence to "VERIFIED to Aug 2024; no later amendment listed by DGCA as of
  15 Nov 2026". Replace the [S11] reference in §4.3, and correct §5 so it no longer implies that DGCA lists
  only the 2022 amendment. The same page is also a DGCA-hosted pointer for the 2024 amendment (see issue 7).

### 2. MAJOR — The repeal of the Aircraft Act 1934 by the Bharatiya Vayuyan Adhiniyam 2024 is not mentioned

- **Location:** §3 Q1 ("Rule 3(2) says that words used but not defined in the Drone Rules take the meaning
  given in the Aircraft Act 1934 or the Aircraft Rules 1937"); K1 ("The Drone Rules 2021 are the operative
  civil drone rules"); Rule 50 penalty discussion; §4.1 row "Drone Rules 2021, Rule 3(2)"; §7 and §10 item 3,
  which discuss a possible replacement of the Aircraft *Rules* but not the replacement of the Aircraft *Act*.
- **Problem:** The Drone Rules were made under the Aircraft Act 1934 (preamble of [S1]); Rule 3(2) imports the
  Act's definitions; Rule 50 levies penalties "in accordance with the provisions of section 10A of the Act".
  That Act has been repealed. The Drone Rules survive only through the savings clause of the new Act. A
  dossier whose subject is the legal basis for flying should state this, with an "as of" date. The dossier's
  own sources mention the BVA: [S15] s. 2(3) and s. 51(2), and [S20]. Note that DGCA's own 12 Aug 2025 notice
  [S9] still cites "the Aircraft Act, 1934", so the fix is a note, not a rewrite.
- **Evidence:**
  - BVA 2024, Gazette of India Extraordinary, 11 Dec 2024 (CG-DL-E-11122024-259352), hosted by MoCA:
    https://www.civilaviation.gov.in/themes/moca/img/Files/bharatiya-vayuyan-adhiniyam-2024-2_0.pdf.
    s. 43(1): "The Aircraft Act, 1934 is hereby repealed." s. 43(2) deems anything done under the repealed
    Act, "including any rule, regulation, notification", to have been done under the corresponding
    provisions of the BVA. A full-text search of this PDF finds no "visual", "unmanned" or "drone".
  - [S20] Sigma Chambers timeline: "January 01, 2025 — The Bharatiya Vayuyan Adhinayam [sic] 2024 came into
    effect", and the Aircraft (Investigation of Accidents and Incidents) Rules 2025 "are framed under the
    Bharatiya Vayuyan Adhiniyam, 2024".
  - MoCA's rules list (URL in issue 1) shows several 2026 rules made since the BVA (for example, the Aircraft
    (Carriage of Dangerous Goods) Rules, 2026).
- **Fix:** Add a key fact: "The Aircraft Act 1934, under which the Drone Rules were made, was repealed by the
  Bharatiya Vayuyan Adhiniyam 2024 (in force from 1 January 2025 [S20]); s. 43(2) keeps rules made under the
  old Act in force, so the Drone Rules continue." Note in Q1 that Rule 3(2)'s reference to "the Act" should
  now be read with the BVA, and that the BVA text contains no VLOS definition. That partly answers open
  question 3, which should be updated (the 1937 Rules remain unchecked). Cite the Gazette text (Tier A).

### 3. MAJOR — Certification Scheme facts (K10–K12) carry only a January 2022 date; a 2025 DGCA source confirms them

- **Location:** K10, K11, K12 ("2022-01 (later revisions not checked)"); R3 ("later revisions not
  checked"); §10 item 8.
- **Problem:** These are volatile legal facts, and they carry much of the dossier's weight: reading B, the
  observer definition and the "Rules cover BVLOS" point. Under the sourcing standard they need a 2024+
  confirmation that the 2022 scheme is still current. The dossier leaves this open, although DGCA's own drone
  circular list provides it.
- **Evidence:** DGCA Drone Manufacturing Circular 01 of 2025, Issue 01, dated 30 October 2025 (File No.
  DGCA-31017/130/2025-DRONE-Dte-Part(1)):
  https://dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=cQD1BJJQmgS%2FfSMsOeSwJg%3D%3D.
  Para 1.3 says type certification criteria are those "specified in the Certification Scheme of Unmanned
  Aircraft System issued vide S.O.347(E) dated 26th January, 2022"; para 5.1.1 repeats this for UAS up to
  150 kg. The circular lists "VLOS — Visual Line of Sight Operation" only as an acronym and defines neither
  VLOS nor an observer. DGCA's "Drone Rules" page (issue 1) lists "The Certfication Scheme of UAS" with no
  revised version.
- **Fix:** Add this circular as a Tier A source. Change the "as of" of K10–K12 to "2022-01 text, confirmed
  as the operative scheme by DGCA DMC 01/2025 (30 Oct 2025)". Update R3 and §10 item 8: no revised scheme is
  listed by DGCA, although a later QCI-side revision cannot be fully excluded.

### 4. MAJOR — RTI replies and court orders were not searched, although the brief requires it

- **Location:** K17 ("RTI replies and court orders not searched"); §3 Q4 "Not checked"; §10 item 1.
- **Problem:** The brief says "Search for any DGCA circular, FAQ, RTI reply or court order", and key question 4
  asks for exactly this. The dossier is admirably honest that the search budget ran out, but key question 4
  is then answered only for circulars and notices. A court order or RTI reply on model RPAS or VLOS would be
  the single most decisive source for the central question. I could not close this gap: this turn's shared
  WebSearch budget was exhausted, and querying site search engines by script would have worked around that
  limit.
- **Evidence:** the dossier's own §10 item 1: "A targeted search (Indian Kanoon, RTI archives, news) should be
  run before this dossier is final."
- **Fix:** In round 2, run the targeted search: indiankanoon.org for "model remotely piloted aircraft",
  "Drone Rules, 2021" with "visual line of sight", and "FPV"; RTI reply archives and news for "DGCA RTI drone
  visual line of sight", "FPV" and "model RPAS". Record queries and results (including nil results) in the
  dossier. If nothing is found, say so explicitly, with the date and the queries, so that the negative
  finding is reproducible.

### 5. MINOR — The list of DGCA documents checked (Q4, K17) is incomplete; the conclusion still holds

- **Location:** §3 Q4 checklist ("DGCA Drone Training Circulars 01 and 02 of 2022 and 01 of 2026"); K17.
- **Problem:** DGCA's "Drone Circulars" page lists five documents, and the dossier checked only some of
  them. DGCA's "Public Notice-Drone" page lists ten notices, and the dossier cites only one.
- **Evidence:**
  - Drone Circulars:
    https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?dynamicPage=circularsRulesFlightCrewLic/7/4080/viewDynamicRuleContLvl2
    lists DTC 01 of 2026; Drone Manufacturing Circular 01 of 2025; "Amended_DTC_01 of 2023"; DTC 02 of 2022;
    DTC 03 of 2022. I opened the three the dossier did not cite. DMC 01/2025 (URL in issue 3) has VLOS only as
    an acronym. DTC 03 of 2022 (Training & Procedures Manual,
    https://dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=wI9pbbCD5wz%2FypJbBdjoCw%3D%3D)
    contains no "visual line", "VLOS", "observer" or "FPV". DTC 01 of 2023, Issue 02 dated 5 June 2026
    (https://dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=qhwF3J3niNNi4xhCuLz08Q%3D%3D),
    mentions only "Conditions: VLOS". None mentions goggles, FPV or observers.
  - Public Notice-Drone: https://www.dgca.gov.in/digigov-portal/?baseLocale=en_US?page=5069/4996/servicename
    lists ten notices. Judging by their titles, none concerns FPV or VLOS (QR codes on type certificates,
    RPTO disclosure, misuse of the State Emblem, the 12 Aug 2025 cancellation notice, "Registration of
    Non-Type Certified UAS", RPI results and lists, oversight of manufacturers). One, "Public Notice 4th July
    2026", has an uninformative title. Its static PDF returned HTTP 404 to scripts, so it is unchecked.
- **Fix:** Add the three circulars and the notice listing to the Q4 checklist, noting that none mentions FPV,
  goggles or observers. Mark "Public Notice 4th July 2026" as unchecked.

### 6. MINOR — S7 is read from a 2022 archive snapshot; DGCA hosts the current copy

- **Location:** [S7] (DigitalSky URL "read through the Internet Archive snapshot of 2022-06-30").
- **Problem:** A 2022 snapshot cannot show that the syllabus is unchanged. DGCA hosts DTC 02 of 2022 on its
  own portal.
- **Evidence:** https://dgca.gov.in/digigov-portal/Upload?flag=iframeAttachView&attachId=2JGOk%2F9sRM7GQbUYGKkthw%3D%3D
  (DTC 02 of 2022, dated 15 February 2022, as listed on DGCA's Drone Circulars page on 15 Nov 2026). It
  confirms the dossier's claims: Cat-1 "Limits VLOS, <400 ft"; Cat-2 "BVLOS, <400 ft, >400 ft, All Zones,
  Day and Night"; "FPV Flying A1.S.10" in the "Flight Simulator Training" block of the Cat-1 aeroplane
  syllabus (Annexure IV), and again in the Cat-2 syllabus. DTC 01/2026 [S5] still points to "DTC 02 of
  2022" for both syllabi.
- **Fix:** Replace the S7 URL with the DGCA-hosted copy and drop the archive note.

### 7. MINOR — S4 (2024 amendment) is secondary only; a DGCA listing exists

- **Location:** [S4]; §10 item 10.
- **Problem and evidence:** The DGCA "Drone Rules" page (issue 1) lists "The Drone Amendment Rules 2024".
  Its static PDF returned 404 to scripts, so I could not read it. The TeamLease summary [S4] is accurate (page
  dated Aug 23, 2024; Form D-2 serial 5 and Form D-3 serial 18; "G.S.R 515(E)").
- **Fix:** Add the DGCA listing as corroboration. If the PDF can be opened (for example, through
  `render.js` clicking "View"), cite it as Tier A.

### 8. MINOR — S9: a DGCA-hosted listing of the notice exists; open question 9 is out of date

- **Location:** [S9] ("DGCA-hosted copy not located"); §10 item 9.
- **Evidence:** The DGCA "Public Notice-Drone" page (issue 5) lists, as item 4, "Initiation of Proceedings for
  Cancellation of Registration of Unmanned Aircraft Systems (UAS) for False Declaration in Form D-2 under
  Drone Rules, 2021". The Team-BHP copy I opened matches the dossier's paraphrase: File No.
  DGCA-31024/4/2023-DRONE-Dte, dated 12.08.2025, Rule 53, one month to respond, and no VLOS wording.
- **Fix:** Cite the DGCA listing alongside the forum copy and update open question 9.

### 9. MINOR — S10 date is wrong

- **Location:** [S10] "Published/updated: 2025-08".
- **Evidence:** The TeamLease page is dated "Oct 06, 2025 | by TeamLease RegTech Legal Research Team"
  (https://www.teamleaseregtech.com/updates/article/47681/dgca-initiation-of-proceedings-for-cancellation-of-registration-of-unm/).
- **Fix:** Change to 2025-10-06.

### 10. MINOR — S20 does not say the Bill "had not been notified"

- **Location:** §3 Q5 Status: "Law-firm sources from late 2025 describe the Bill as a draft that had not been
  notified [S19][S20]."
- **Problem:** [S19] says the Bill "is yet to be notified". [S20] calls it a "Draft" but says MoCA
  "introduced" it, and never says "not notified". The sentence over-attributes to S20.
- **Fix:** Cite [S19] for "not notified" and [S20] only for "draft".

### 11. MINOR — K12 simplifies the Certification Scheme's VLOS-only scope

- **Location:** K12 ("its 2022 version certifies only VLOS"); Q3 discussion of the Sarin & Co. view.
- **Problem:** The scope statement in [S6] section 1.1 (Gazette p. 121) does say the version covers VLOS, day
  and night, below 400 ft. But the scheme's own Part 3 criteria include items "Applicable for BVLOS
  operations" (barometric equipment with remote subscale setting, Gazette p. 158). Its cruise test (p. 175)
  requires VLOS of "the operator", "(Not applicable for BVLOS category)". DMC 01/2025 likewise lists a
  "Flight test proving working of remote sub-scale setting (For BVLOS operations)". This matters for the
  type-certified-micro paragraph, where the dossier weighs Sarin's "VLOS only" reading.
- **Fix:** Qualify K12 ("its scope statement covers only VLOS, though its criteria already contain
  BVLOS-specific items"). Optionally note that the scheme's own test procedure speaks of VLOS "of the
  operator", which is mild support for reading A.

### 12. MINOR — "The only lawful basis to fly" omits Rule 42

- **Location:** §3 Q2 ("For them the model-RPAS definition is the only lawful basis to fly"; "Rule 13(2) gives
  only two operating exemptions").
- **Problem:** The Rule 13(2) statement is literally correct. But Rule 42 [S1] exempts listed entities
  (government R&D entities, recognised educational institutions, DPIIT start-ups, testing entities and
  manufacturers with GSTIN) from type certificate, UIN, permission and pilot certificate for research,
  development and testing in a green zone on their premises. Rule 42 has no VLOS condition. It is irrelevant
  to a private hobbyist but relevant to college drone clubs. Rule 48 (general exemption power) also exists
  and is mentioned only in §7.
- **Fix:** Add "for a private individual" to the sentence and a one-line note on Rule 42.

### 13. MINOR — S8 could not be verified

- **Location:** [S8] (DTC 01 of 2022 via an Internet Archive snapshot of 2026-03-11); the Q1 sentence "Its
  predecessor, DTC 01 of 2022, listed VLOS and BVLOS only as acronyms".
- **Problem:** The live DigitalSky URL redirects to digitalsky.aai.aero, which has an expired certificate and
  serves a script-only page. web.archive.org returned HTTP 429 to this machine twice. DTC 01 of 2022 is no
  longer on DGCA's circular list (DTC 01/2026 supersedes it). The claim is context only.
- **Fix:** Re-verify in round 2 if the archive allows it, or soften the sentence to "the 2022 circulars did not
  define VLOS". That wording is supported by DTC 02 and DTC 03 of 2022, both on DGCA's site (issues 5 and 6).

### 14. MINOR — "Bharatiya Vayuyan Niyam 2026" is unsupported

- **Location:** §7 and §10 item 3 ("the Bharatiya Vayuyan Niyam 2026, which the topic map reports will
  replace the Aircraft Rules 1937 from 1 January 2027").
- **Problem:** No source is cited. MoCA's rules list (issue 1, last updated 3 Nov 2026) shows no such
  instrument. The dossier does label it "not verified", which is correct, but a claim that rests only on an
  internal planning file should not appear among the fast-changing legal items.
- **Fix:** Either cite a primary source or reduce it to "the topic map mentions a possible replacement of
  the Aircraft Rules 1937; not verified". Leave it to `india-drone-law-in-force`.

## Checked and correct (do not redo)

Primary texts opened in full, with passages found:

- **[S1] Drone Rules 2021** (egazette PDF, HTTP 200, 43 pp.): Rule 3(1) runs (a)–(zc), 29 lettered clauses;
  3(1)(n) wording exact; "visual" and "sight" occur only in 3(1)(n); "observer", "night" and "daylight" do
  not occur. Also checked: Rule 3(2); 4(2) sub-categories; 5 (nano ≤ 250 g, micro > 250 g to 2 kg, small
  > 2 kg to 25 kg, "maximum all-up weight including payload"); 6; 12 (future notification, at least six
  months); 13(1)–(2); 14(1); 26 ("either directly or indirectly"); 36(a)–(b); 44 proviso (nano needs no
  third-party insurance); 48; 49(1) and 49(3) (defence wording); 50 (up to one lakh rupees, after a hearing);
  53; Form D-2 serial 17 (RPAS / Model / Autonomous) and declaration. The English text begins at the foot
  of p. 24, as R1 says.
- **[S2] Amendment 2022** (MoCA PDF): G.S.R. 108(E), 11 Feb 2022. It substitutes Rule 3(1)(t) (pilot
  certificate), changes the Rule 16 deadline to 31 Mar 2022, replaces "licence" with "certificate", omits
  Rule 34(4) and adds notes to the forms. It does not touch 3(1)(n) or 13.
- **[S3] Amendment 2023** (Tripura High Court copy): G.S.R. 715(E), 27 Sep 2023, Form D-4 serial 5 only.
- **[S4]** TeamLease summary of G.S.R. 515(E), 23 Aug 2024: Form D-2 serial 5, Form D-3 serial 18 (see issue 7).
- **[S5] DTC 01/2026** (DGCA PDF): Issue 01 dated 7 May 2026, effective 13 May 2026; paras 2.6 and 2.7 exactly as
  quoted; scope "Conditions: VLOS", sub-category RPAS, classes micro, small and medium; Cat-1 [VLOS] and
  Cat-2 [BVLOS]; "This circular supersedes the Drone Training Circular 01 of 2022."
- **[S6] Certification Scheme** S.O. 347(E), 26 Jan 2022 (220-page Gazette PDF): "UAS observer" and "VLOS
  operation" definitions on Gazette p. 125 as quoted; scope 1.1 on p. 121 ("cover all scenarios ...
  flying beyond the visual line of sight"; this version covers VLOS, day and night, below 400 ft); TC not
  required for model RPAS and nano.
- **[S7]** verified through the DGCA-hosted copy (issue 6).
- **[S9]** DGCA notice dated 12.08.2025: two grounds (Model RPAS misclassification; imports without
  authorisation), Rule 53, one month to respond, no VLOS wording. **[S10]** corroborates it (date: issue 9).
- **[S11]** DGCA banner: "Registration of Non-Type Certified (non-TC) UAS has been temporarily suspended until
  further notice" (rendered 15 Nov 2026). The RPAS.html page lists only the 2021 Rules and the 2022
  amendment (see issue 1).
- **[S12] PIB backgrounder** (28 Jan 2022): "Nano and model drones (made for research or recreation purposes)
  are exempt from type certification"; NPNT "to be notified in future"; Gazette IDs for both instruments.
- **[S13] PIB factsheet** (17 Feb 2026): no VLOS, observer, FPV or model-category wording.
- **[S14] July 2021 draft** (PRS copy): no "model" anywhere; certificate-of-airworthiness exemptions for
  prototypes and nano; pilot-licence exemptions for nano and non-commercial micro.
- **[S15] Draft Bill 2025** (MoCA PDF): circular AV-29012/2/2023-SDIT-MOCA dated 16 Sep 2025, comments by
  30 Sep 2025; s. 5 (classification by rules); s. 6(1) (registration); s. 23(1) (pilot certificate);
  s. 25(1) (type certificate or exemption); s. 45(2) lists "Visual Line of Sight Operation" and "Beyond
  Visual Line of Sight Operation"; s. 48 (exemption power); s. 51(1) repeals the 2021 Rules and the 2022
  and 2023 amendments "after promulgation of appropriate rules". No model, nano or recreational wording.

Secondary and comparison sources, passages found:

- **[S16] Nishith Desai** (30 Aug 2021): no express BVLOS restriction except for model RPAS; model RPAS need
  a UIN; "recreational purpose" not defined.
- **[S17] Nishith Desai** (22 Mar 2021): UAS Rules model RPAS educational use only, no payload, within VLOS;
  the 2018 guidelines were restricted to direct VLOS.
- **[S18] Fox Mandal** (12 Nov 2021; `?p=25682` redirects to the slug URL): model RPAS within VLOS;
  regulations "silent" on BVLOS; conditional ministry exemptions.
- **[S19] Sarin & Co.** (law stated 25 Oct 2025; generated 10 Nov 2025): "leisure purpose only"; VLOS-only
  view based on the Certification Scheme; draft Bill "yet to be notified".
- **[S20] Sigma Chambers:** "Last updated: November 14, 2025" stamp with entries up to May 2026; CAR 2018
  effective 1 Dec 2018, VLOS, daytime only, 400 ft; Aircraft Rules amended 1 Nov 2017; BVLOS exemptions;
  draft Bill of 16 Sep 2025; DTC 01/2026 effective 13 May 2026.
- **[S21]** Forum post by "Adv. Mayank Vedi", stamped 12/06/2025; goggles quote and NPNT claim as stated.
- **[S22] Zbotic** (11 Mar 2026): "FPV with goggles technically means BVLOS"; the 15 m model regime and
  "NPNT ... after January 2024" claims are present.
- **[S23]/[S24] UAVMODEL:** dates confirmed from page metadata (published 2026-06-06, modified 2026-11-14;
  published 2026-06-16, modified 2026-11-11). The "DGCA's 2026 clarification" sentence and "has not yet
  published specific FPV guidance" are present.
- **[S25] DJI Neo 2:** takeoff weight 151 g without and 160 g with the Neo 2 Digital Transceiver; Goggles N3
  and Goggles 3 listed. **[S26] DJI Avata 2:** "Approx. 377 g"; latency "With DJI Goggles 3".
- **[S27] EASA FAQ:** FPV in the open category needs a UA observer alongside the pilot; "do not enable VLOS";
  Article 4(d) of Regulation 2019/947 cited.
- **[S28] UK CAA Drone Code points 1–2:** observer must "stand next to you", talk at all times, needs no Flyer
  ID, must be told what to look out for; no binoculars, telephoto lens or video goggles; normal glasses fine.
  **[S29]:** March 2026, September 2025 and November 2021 (FPV) amendments listed.
- **[S30]** 49 U.S.C. 44809(a)(3) wording exact. **[S31]** 107.31(a)–(b) and **[S32]** 107.33(a)–(b) wording as
  paraphrased. **[S33]** FAA page "co-located (physically next to)", last updated 29 Oct 2026.

Arithmetic and cross-checks:

- The teaching-hook example is correct: 0.25 m at 300 m is 8.3 × 10⁻⁴ rad, about 2.9 arcminutes.
- The Q1 statement that para 2.6 of DTC 01/2026 mirrors 14 CFR 107.31(a) is correct.

## Not verified in this round

- **[S8]** (archive rate-limited; issue 13).
- The PDFs of the DGCA-listed 2024 amendment, "Registration of Non-Type Certified UAS" and "Public Notice 4th
  July 2026" (static paths return HTTP 404 to scripts).
- Any 2025–2026 amendment, RTI reply or court order beyond the DGCA and MoCA listings (WebSearch budget
  exhausted; issue 4).
