# Dated ₹ price basket and tax arithmetic: GST, customs duty and landed cost

- **Topic ID:** india-prices-taxes-landed-cost
- **Part:** F. Getting gear in India
- **Status:** v2-checked (fact-check pass, 27 Nov 2026)
- **Last verified:** 2026-11-27
- **Recency sensitivity:** high

## 1. Beginner summary

Four things set what FPV gear costs you in India: the foreign price, the rupee, Indian taxes, and the cost of getting goods here. On 13 November 2026 one US dollar cost ₹94.20, against about ₹84.5 two years earlier [S14][S15]. By 27 November the rate had eased to ₹92.91 [S14]; every ₹ figure below uses the 13 November rate, so landed costs are now about 1.4% lower.

Indian shop prices already include GST. Since **22 September 2025** complete drones and drone-specific parts are taxed at **5%**. Most electronics (motors, batteries, chargers, radios, cameras, goggles, memory cards, tools) stay at **18%** [S2][S3].

Order from abroad for your own use and customs charges **30.98%** of the value including shipping: 10% basic duty, a surcharge of one tenth of that duty, and 18% IGST on the total. Before 22 September 2025 it was 42.08% [S11][S12]. Add your card's forex fee (typically 4.13% with GST [S16]), shipping and courier fees (DHL charges at least ₹1,100 [S17]). An import costs **at least 1.35 times** the foreign price.

In our 15 November 2026 snapshot, Indian prices were 0.9 to 1.7 times the makers' prices (median about 1.3). For the Pocket radio, DJI air units, frames, LiPos and simulators, buying in India wins. Many foreign stores cannot ship batteries to India [S20], and Steam charges Indians half the US price or less [S33]. Importing saves money only on a few whoops and motors, and complete drones face a separate import prohibition (DGFT Notification 54/2015-20 of 9 Feb 2022: complete drones prohibited, parts free; still applied in 2026 [S35]). A foreign shop shipping a drone to India does not make it legal to import.

Prices move fast: the cheapest 5-inch parts list rose from about $100 in 2024 to $171 in October 2026 [S22].

## 2. Key facts

| # | Fact (one atomic statement) | Value / detail | Confidence | Sources | As of |
|---|---|---|---|---|---|
| K1 | GST rate on complete drones (HSN 8806) | 5% (was 18% or 28% depending on classification) | VERIFIED | [S1][S2][S3] | 2026-11 |
| K2 | Legal effective date of the drone GST cut | 22 Sep 2025. 9 Sep 2025 is when the Civil Aviation Minister spoke about it, not a legal date | VERIFIED | [S2][S3][S4] | 2026-11 |
| K3 | GST on parts of drones (HSN 8807, "parts of goods of heading 8802 or 8806") | 5% | VERIFIED | [S3] | 2026-11 |
| K4 | GST on motors (8501), chargers/converters (8504), batteries (8507), cameras/VTX (8525), radio remote controls (8526), monitors (8528), microSD (8523), soldering (8515), multimeters (9030), mounted filters (9002) | 18% each | VERIFIED | [S3] | 2026-11 |
| K5 | Which FPV parts count as 8807 "drone parts" | Classification is a judgement call. Section XVII Note 2 excludes Chapter 85 electrical goods and Chapter 90 instruments from "parts", yet one Indian retailer applies 5% to radios, flight controllers, ESCs and motors | UNCERTAIN | [S13][S25] | 2026-11 |
| K6 | Duty on personal purchases by post or courier (heading 9804) | 10% BCD + SWS of 10% of BCD + 18% IGST on (value + BCD + SWS) = 30.98% of CIF | VERIFIED | [S11][S2][S3] | 2026-11 |
| K7 | The same duty before 22 Sep 2025 (IGST was 28%) | 42.08% of CIF | VERIFIED | [S12][S2] | 2025-09 |
| K8 | IGST on 9804 personal imports | Cut from 28% to 18% from 22 Sep 2025 | VERIFIED | [S2][S3] | 2026-11 |
| K9 | Budget 2026-27 change to 9804 | Tariff 20% → 10% and SWS on all 9804 goods from 1 Apr 2026, so gifts pay 30.98% too (41.6% before) | PROBABLE (enacted text not opened). A law-firm summary of the Budget memorandum says actual rates on 9804 items run through separate concessional notifications, so gift duty after April 2026 is not settled | [S6][S7][S8][S9][S10] | 2026-11 |
| K10 | Gifts by post or courier | Prohibited except life-saving drugs and rakhi; otherwise importable only with full duty | VERIFIED | [S11][S12] | 2025-10 |
| K11 | Postal duty waiver | Postal parcels with duty ≤ ₹1,000 were exempt (notification 50/2017, S. No. 610). Not checked in the successor notification | UNCERTAIN | [S11] | 2025-10 |
| K12 | Customs value basis | Assessable value = CIF (cost + insurance + freight) | VERIFIED | [S11][S12] | 2025-10 |
| K13 | USD/INR reference rate | ₹94.1997 per US$ (FBIL, 13 Nov 2026), used for every ₹ figure here. ECB cross-rate ₹94.24. Re-checked 27 Nov 2026: FBIL ₹92.9139 (−1.4%) | VERIFIED | [S14][S15] | 2026-11-13 |
| K14 | Rupee change over two years | ₹84.46 (14 Nov 2024) → ₹94.24 (13 Nov 2026) per US$, i.e. +11.6% | VERIFIED | [S15] | 2026-11-13 |
| K15 | Card forex fee (SBI Card, most cards) | 3.5% (1.99–3% on premium cards) + 18% GST on the fee = 4.13%; not reversed on refunds | VERIFIED (one issuer) | [S16] | 2026-11 |
| K16 | Card fee on ₹ transactions at overseas-registered merchants (SBI Card "dynamic currency conversion" fee) | 3.5% (same tiers as the forex fee: 3%, 2.5%, 1.99% on some cards). The ₹1,000 minimum was not found again on 27 Nov 2026 | UNCERTAIN on the ₹1,000 minimum; fee confirmed (one issuer) | [S16] | 2026-11 |
| K17 | DHL Express India fee for processing duty for a receiver without a DHL account | ₹1,100 or 2% of duties, whichever is higher | VERIFIED | [S17][S18] | 2026-11 |
| K18 | DHL India fuel surcharge | Changes weekly: 50.00% (16–22 Nov 2026), 49.25% (23–29 Nov), 48.00% (30 Nov–6 Dec) | VERIFIED | [S19] | 2026-11 |
| K19 | DHL India repair-related services | Temporary export and re-import ₹4,500; export declaration ₹3,000 (above a value threshold); lithium batteries packed with equipment ₹1,000 | VERIFIED | [S17][S19] | 2026-11 |
| K20 | BetaFPV shipping to India | Stand-alone batteries restricted for India; free standard shipping from US$99.99; buyer pays duties; Aadhaar/PAN KYC needed | VERIFIED | [S20] | 2026-11 |
| K21 | RadioMaster direct returns | 7-day window; non-defect returns at the buyer's cost, customs included; 20% restocking fee | VERIFIED | [S21] | 2026-11 |
| K22 | Minimum landed cost of an import | 1.351 × foreign price in ₹ (4.13% card fee + 30.98% duty), before shipping and handling | VERIFIED (arithmetic) | [S11][S16] | 2026-11 |
| K23 | India shop price ÷ maker's direct or reference-list price (10 like-for-like items) | 0.90–1.70, median 1.28 | PROBABLE (single-retailer prices) | §4.1 | 2026-11-15 |
| K24 | Cheapest 5-inch parts list (Oscar Liang) | US$170.66 (6 Oct 2026), against about $100 two years earlier | PROBABLE | [S22] | 2026-10 |
| K25 | That parts list in rupees | ₹16,076 of goods at ₹94.20/$, against ₹8,446 for $100 at ₹84.46 in Nov 2024 (+90%) | PROBABLE (derived) | [S22][S14][S15] | 2026-11 |
| K26 | Steam regional pricing | Liftoff ₹899 in India vs US$19.99 (₹1,883), i.e. 0.48× | VERIFIED | [S33] | 2026-11-15 |
| K27 | DJI O4 Air Unit Pro price | India ₹24,750–25,799 vs US retail $289 (₹27,224) | VERIFIED | [S23][S24][S32] | 2026-11-15 |
| K28 | RadioMaster Pocket ELRS price | India ₹7,299 (out of stock) – ₹7,504 (in stock) vs $71.50 direct; the import floor is ₹9,100. On 27 Nov 2026 Indian Robo Store still showed ₹7,504 and RadioMaster $71.50 | VERIFIED | [S23][S25][S30] | 2026-11-15 |

## 3. Detailed findings

### 3.1 What do the reference items cost in India versus landed via courier versus abroad?

The full basket is in §4.1. It has 33 items with paths, ₹ prices, URLs, stock status and abroad prices, and §4.6 holds the same data as a machine-readable file. All prices were read on **15 November 2026** and converted at **₹94.1997/US$** (FBIL, 13 Nov 2026) [S14]. The "landed floor" is the cheapest possible personal import: price × FX × 1.351 (card fee and duty only, with no shipping or handling) [S11][S16].

The headline pattern:

- **Indian retail sits at 0.9–1.7× the maker's direct price or Oscar Liang's reference-list price** (median 1.28× across 10 like-for-like items). The two highest ratios are BetaFPV items: the Air65 II whoop at 1.70× (₹15,999 vs $99.99) and its 0702 motors at 1.59× (₹5,999 vs $39.99) [S23][S29]. Radios run 1.08–1.45×: the Pocket ELRS at ₹7,299–7,504 vs $71.50, the T8L at 1.42× and the Boxer ELRS at 1.45× (₹20,999 vs $153.99) [S23][S24][S25][S30]. Against the prices in Oscar Liang's list, the TBS Source One V6 frame was *cheaper* in India (₹3,999 vs $47, 0.90×), and the Taker F405 stack (1.11×) and HQ 5-inch props (₹349 vs about $3, 1.23×) were only a little dearer [S22][S23][S24].
- **US retail is no longer the cheap benchmark.** RaceDayQuads (US) listed the Air65 II at $116.99, the Pocket at up to $84.49, the Boxer at up to $181.99 and the Walksnail Goggles X at $550.99. That is about 17–20% above the makers' own prices ($99.99, $71.50, $153.99, $459) [S32][S29][S30][S31]. Against US retail, India was cheaper for the DJI O4 Air Unit Pro (₹24,750 vs $289 ≈ ₹27,224), a Tattu 850 mAh 4S pack (₹2,299 vs $31.49 ≈ ₹2,966) and the VIFLY ShortSaver 2 (₹1,399 vs $17.49 ≈ ₹1,648) [S23][S32]. A friend buying in the US therefore saves little or nothing on many items once US sales tax is added. Baggage rules are covered by buying-abroad-friend-import.
- **Landed via courier usually loses to Indian retail.** Because the floor multiplier is 1.351, importing only pays when the Indian price exceeds about 1.35× the foreign price, plus shipping and fees. Four basket items clear that bar before shipping. The BetaFPV whoop (1.70×) and 0702 motors (1.59×) clear it comfortably, but the whoop is a complete drone, so the import prohibition question applies first (see §3.9, E1/E2). The Boxer (1.45×) and T8L (1.42×) clear it only marginally: their landed floors of ₹19,599 and ₹4,453 beat the Indian prices by just ₹1,400 and ₹242, which shipping and courier fees can easily erase [S30][S23][S24].
- **Software is cheapest in India.** Steam's Indian prices are half the US prices or less: Liftoff ₹899 vs $19.99, Uncrashed ₹690 vs $14.99, TRYP FPV ₹770 vs $16.99, DRL Simulator ₹349 vs $9.99 [S33]. VelociDrone sells only in pounds (£16.99 ≈ ₹2,117, or ₹2,205 with a 4.13% card fee) [S34][S14].
- **Several P2–P4 items were not found in India at the retailers we could read.** These are DJI Goggles 3 and N3, DJI Neo 2, the Walksnail Goggles L, the BetaFPV VR04 and a LiPo safety bag. Quadkart, FPVStore.in, Robu and Zbotic returned HTTP 403 to automated requests, and Quadkart showed a bot-verification page in a browser, so their prices could not be collected (the check was not bypassed). Treat these gaps as "unknown", not "unavailable".

### 3.2 What GST applies to drones, motors, ESCs, batteries, goggles, radios and chargers?

GST is charged by HSN (tariff) heading. The Council's reform moved to a "Merit Rate" of **5%** and a "Standard Rate" of **18%**, with a de-merit rate of **40%** for a select few goods [S2]. The rate notification implements these as Schedules I, II and III. It also keeps special schedules at 3%, 0.25% and 1.5%, and a 28% schedule for items not yet moved [S3]. The FPV-relevant entries in Notification 9/2025-Integrated Tax (Rate), in force from 22 Sep 2025, are listed in §4.2. In short:

- **Drones themselves:** HSN 8806 "Unmanned aircraft" is 5% (Sch. I S. No. 464). PIB says the cut applies "on all drones, irrespective of whether they are fitted with cameras or not" and replaces the earlier 18%/28% [S1][S3]. LiveLaw describes the old structure as three slabs: 5%, 18% and 28% [S5].
- **Drone parts:** HSN 8807 "Parts of goods of heading 8802 or 8806" is also 5% (Sch. I S. No. 465) [S3].
- **Most FPV electronics are 18%.** This covers motors (8501), static converters including battery chargers (8504; only EV chargers get 5%), accumulators including LiPo and Li-ion packs (8507), cameras and video transmitters (8525), "radio remote control apparatus" (8526, i.e. radios and receivers), monitors and video reception apparatus (8528, which most plausibly covers FPV goggles; this heading fell from 28% to 18% on 22 Sep 2025), antennas as parts of 8525–8528 (8529), microSD cards (8523), soldering irons (8515), multimeters (9030), mounted filters (9002), connectors and wire (8536/8544), hand tools (8203/8205), plastic articles (3926) and carbon-fibre articles (6815) [S2][S3].
- **ESCs and flight controllers** have no obvious single heading. They are most likely 8504, 8537 or 8543, all at 18%, unless they are accepted as 8807 drone parts at 5%. This is a classification judgement that we could not verify.

**The 5%-vs-18% grey zone.** Section XVII Note 2 says "parts and accessories" of aircraft do **not** include "electrical machinery or equipment (Chapter 85)", articles of Chapter 90, or general-use plastic parts [S13]. On that reading, motors, radios, cameras and VTXs stay at 18% even when sold for drones. Only drone-specific non-electrical parts (frames, arms, canopies, drone propellers) clearly fit 8807 at 5%. Retail practice differs. Indian Robo Store's catalogue data shows 5% on a RadioMaster Pocket radio, flight controllers, an ESC, FPV motors, an FPV camera, frames and props, and 18% on chargers, batteries, servos, connectors and carbon tubes [S25]. A shopper cannot change this. GST is already inside the shelf price, and an invoice at 5% or 18% is the seller's classification risk, not the buyer's. But it explains why near-identical parts can differ by about 12% between shops. Note that the DGCI&S copy of the Section XVII notes we opened is an older edition, so treat this as PROBABLE.

**Not for hobbyists:** the 56th Council's defence list exempts "high performance batteries for drones" and communication devices, but only for imports by the defence establishment [S2]. LiveLaw's headline about IGST and customs relief for "flight simulators" refers to defence flight-motion simulators, not PC FPV simulators [S5].

### 3.3 What are basic customs duty, the social welfare surcharge and IGST on courier and baggage imports?

**Post and courier, personal use (heading 9804).** All dutiable goods imported for personal use fall under 9804, except motor vehicles, alcohol, tobacco, printed books and goods imported under a licence. Duty is computed on the CIF value [S11][S12]. Chennai Customs' postal FAQ (October 2025) gives the current stack for purchases ("personal imports involving a commercial transaction"):

| Component | Rate | Share of CIF value X |
|---|---|---|
| Basic customs duty (BCD) | 10% of X | 10.00% |
| Social welfare surcharge (SWS) | 10% of BCD | 1.00% |
| IGST | 18% of (X + BCD + SWS) | 19.98% |
| **Total** | | **30.98%** |

Source: [S11]. The IGST rate on 9804 fell from 28% to 18% on 22 Sep 2025 [S2][S3]. The same office's courier FAQ still shows the old figures: 10% + 1% + IGST 28% = **42.08%** for purchases and 20% + IGST 28% = **53.60%** for gifts [S12].

**Gifts.** Goods sent as "gifts" by post or courier are prohibited, except life-saving drugs and rakhi (DGFT Notification 35/2015-20 of 12 Dec 2019). A gift may still be imported on payment of full duty: 41.6% between 22 Sep 2025 and 31 Mar 2026, with BCD at 20% and SWS exempt [S11]. The Budget 2026–27 explanatory letter then cut the tariff on **all** 9804 goods from 20% to 10% and levied SWS on all 9804 goods, both **from 1 April 2026** [S7]. The Finance Bill's Third Schedule writes "10%" against every 9804 tariff item, effective 1 April 2026 [S8]. Parliament passed the bill on 27 Mar 2026 and it received assent on 30 Mar 2026 as Act No. 4 of 2026 [S9][S10]. We did not open the enacted text, and the Budget memorandum says effective rates on 9804 goods operate through separate concessional notifications, so gift treatment from April 2026 is PROBABLE at 30.98%, not certain. Chennai Customs' postal FAQ file (re-read 27 Nov 2026) still shows the 41.6% gift figure [S11]. For purchases the answer is 30.98% either way.

**Small postal parcels.** As of October 2025, postal parcels on which the duty is ≤ ₹1,000 were exempt [S11]. At 30.98%, that is a CIF value of about ₹3,228 or less. That exemption sat in notification 50/2017, which was later replaced by notification 45/2025 (24 Oct 2025, cited in [S7]). The Chennai FAQ file (re-read 27 Nov 2026, file dated August 2026) still quotes the ₹1,000 waiver under S. No. 610 of 50/2017, but we could not open notification 45/2025 or its 2026 amendments (Notification 2/2026-Customs amends 45/2025). It stays UNCERTAIN, so the calculator should offer it only as a flagged option.

**Baggage.** Passenger baggage is a separate regime: heading 9803 plus the Baggage Rules 2026, in force from midnight of 2 Feb 2026 [S7]. The 9804 cut to 10% does not apply to baggage. The TRU letter names only heading 9804 [S7]. We could not verify the duty rate on baggage above the free allowance in this session. buying-abroad-friend-import owns that number (it must resolve the reported 35% vs 38.5% conflict), and the calculator should take it as an input from that dossier.

**What the courier adds.** Chennai Customs lists, besides duty, "custodian handling charges (e.g. AAICLAS, private custodians)" and "courier/logistics charges", noting that these vary by operator [S12]. DHL Express India's published fees, as of November 2026 [S17][S18][S19]:

- Duty processing for receivers without a DHL account: **₹1,100 or 2% of duties, whichever is higher**. The 2% only bites when duty exceeds ₹55,000, i.e. CIF above about ₹1.78 lakh.
- Clearance processing ₹1,000, which applies when government-agency requirements add cost.
- Bonded storage of ₹500 plus ₹30/kg from the third day after arrival, if you are slow to pay.
- Post-clearance correction ₹2,500.
- Remote-area delivery ₹2,500 or ₹50/kg.
- A **fuel surcharge** on transport charges that changes weekly: 50% on 16–22 Nov 2026, 49.25% on 23–29 Nov, 48% from 30 Nov [S19].
- Formal-entry (high-value or heavy) shipments: customs process fee ₹4,500. Physical inspection ₹2,000. Handing to your own broker ₹4,500 [S17].

FedEx and UPS India fee pages refused automated access, and India Post's fee for collecting duty was not found (see §10).

### 3.4 What was the effective date of the GST cut (9 or 22 Sep 2025)?

**22 September 2025.** The GST Council met on 3 Sep 2025 and announced that "the changes in GST rates of all goods" (tobacco products aside) take effect on 22nd September 2025 [S2]. The rate notification, dated 17 Sep 2025, says it "shall come into force with effect from the 22nd day of September, 2025" [S3]. The **9 September** date comes from news coverage. Civil Aviation Minister Ram Mohan Naidu spoke publicly about the uniform 5% drone rate on Tuesday 9 Sep 2025, and reports of that statement give no effective date [S4]. PIB's drone factsheet followed on 18 Sep 2025 [S1]. A purchase invoiced on or before 21 Sep 2025 carried the old rate.

### 3.5 How large is India's price premium per item, and why?

**Size.** See the ratio column of §4.1. Against makers' direct or reference-list prices the premium runs from **−10%** (frame) to **+70%** (BetaFPV Air65 II), with a median of about **+28%**. Against US retail, India is often level or cheaper: O4 Air Unit Pro 0.91–0.95×, ShortSaver 0.85×, Tattu 4S 0.78×, WhoopStor 0.98×, Goggles X 1.05×, Pocket 0.92–0.94× [S23][S24][S25][S32].

**Why.** The sourced drivers are:

1. **Tax inside the shelf price.** Indian retail prices include GST: TujoRC shows "inc GST", FPV Guru "(Incl. GST)", Indian Robo Store "Inclusive of GST" [S23][S24][S25]. That is 18% on most electronics and 5% on drones and drone parts [S3]. Foreign direct prices exclude the buyer's import taxes [S20][S21].
2. **Import cost to the retailer.** Retailers pay heading-specific customs duty, freight and clearance. The heading-specific BCD rates were not collected (§10), but freight costs are visible. DHL India's fuel surcharge was 50% in Nov 2026, and dangerous-goods and lithium surcharges run from ₹1,000 to ₹10,000 per shipment [S19]. Stores such as BetaFPV will not ship stand-alone batteries to India at all [S20].
3. **The rupee.** It weakened from ₹84.46 to ₹94.24 per US$ between Nov 2024 and Nov 2026, so the same dollar price costs 11.6% more [S15].
4. **Dollar prices themselves rose.** Oscar Liang's cheapest 5-inch list went from about $100 (2024) to $170.66 (6 Oct 2026) [S22]. In August 2025 he wrote in a comment that prices had "gone up considerably… due to tariff and supply chain disruptions" [S22]. Supply-risk analysis belongs to india-spares-repairs-used-market.
5. **Unsourced but plausible.** A small market, thin stock (many basket items were out of stock or had one unit left) and warranty handling also raise margins. These are inferences, not measured facts.

Two cautions for teaching. First, **MRP is meaningless as a reference.** On 15 Nov Indian Robo Store showed an MRP of ₹13,539 against a selling price of ₹7,504 for the Pocket [S25]. On 27 Nov its page showed ₹7,504 with a struck-through ₹7,899, so the ₹13,539 figure is UNCERTAIN now. The lesson stands: do not use MRP. Second, **compare like with like.** Several Indian listings are different variants from the foreign listing, for example EV800 vs EV800D, or Meteor75 Pro vs Pro II.

### 3.6 How should prices be dated and refreshed?

Recommended method, which is how the §4.6 data file is built:

- **Record per observation:** retailer, exact URL, product and variant, price incl. GST (flag "GST not stated"), stock status, and the date read. Never record MRP or "compare at" prices.
- **One FX source and date** for every conversion: the FBIL reference rate shown on rbi.org.in [S14], cross-checked against the ECB rate [S15]. Card network rates are set on the settlement date [S16], and customs uses its own notified rate (not captured, §10). For estimates, use the reference rate.
- **Show ranges, not points.** Use the minimum and maximum across at least two Indian retailers when possible, and label single-retailer prices as such.
- **Refresh quarterly** (next due 15 Feb 2027) and **on triggers**: the Union Budget (1 Feb), GST Council meetings, CBIC rate notifications for 8806/8807/85xx/9804, FX moves of more than 3%, a price change of more than 10% or a stock-out at the cited retailer, and product generation changes. The guardians' register already sets prices to quarterly.
- **On the site:** label every price "as of 15 Nov 2026", link the retailer without affiliate links, and let the calculator recompute from the data file.

### 3.7 What do forex mark-ups, courier fees and warranty-return shipping add to landed cost?

- **Card forex fee.** SBI Card charges a foreign currency transaction fee of **3.5%** on most cards (3% Miles, 2.5% Miles Prime, 1.99% Aurum and Elite), applied to the ₹ amount sent by Visa or Mastercard at the settlement-date rate. GST is added (its MITC examples show 18% on fees), so 3.5% becomes **4.13%**. The fee is **not reversed if the purchase is refunded** [S16].
- **The "pay in ₹" trap.** SBI Card also charges a **3.5% dynamic currency conversion fee** on ₹ transactions of ₹1,000 or more "at an international location or at merchants located in India but registered overseas" [S16]. A foreign webshop showing rupee prices does not avoid the fee. Other issuers' schedules could not be read (§10).
- **Courier fees.** At DHL the duty-processing fee is the main hidden cost for small parcels: ₹1,100 is 11.7% on a ₹9,419 item. Further fees apply if a parcel sits in bond, needs correction or goes to a remote pin code [S17][S18][S19].
- **Returns and warranty.** A direct purchase from RadioMaster can be returned within 7 days. Unless the item is defective, "customers will be responsible for covering the costs (including… shipping and customs fees)", plus a **20% restocking fee**. Exchanges are at the customer's shipping cost [S21]. BetaFPV charges return shipping if a parcel bounces for unpaid import fees, and then issues no refund [S20]. Sending something out of India by DHL can trigger an export declaration (₹3,000 above a value threshold), a lithium surcharge (₹1,000 if a battery is packed with the item), a 50% fuel surcharge on the freight, and ₹4,500 if you use DHL's temporary-export-and-re-import service for repairs [S17][S19]. How re-imported repairs or replacements are taxed was not verified. Assume full 30.98% duty on the declared value unless the paperwork shows otherwise (§7, §10). Worked example E7 in §3.9 shows that an unused "simple return" of an imported radio can cost about 55% of its price before postage.

### 3.8 The 2026 component price rise

Oscar Liang's October 2026 update is titled "The $100 Budget Build Is No More". He writes that two years earlier he could build a 5-inch parts list "for around $100", and that the cheapest complete list now costs **$170.66**. The list is a generic frame ($22.70), an F405/60A stack ($57.59), four 2207 motors ($51.32), a VTX and camera ($17.21), a receiver ($5.84), a 6S LiPo (from $15) and props (from $1). His branded "$250 build" totals **$256.16**, with about **$185** more for a radio, goggles and charger. A GEPRC Vapor X5 bind-and-fly quad ($236.99) is "slightly cheaper" than building, and he notes his prices exclude shipping and import taxes [S22].

For an Indian buyer the rise is steeper because the rupee fell at the same time:

| | Nov 2024 | Oct–Nov 2026 |
|---|---|---|
| Cheapest 5-inch parts list (USD) | ~$100 [S22] | $170.66 [S22] |
| USD/INR | 84.46 [S15] | 94.20 [S14] |
| Goods in ₹ | ₹8,446 | ₹16,076 (+90%) |
| Personal-import duty + card fee | 42.08% + 4.13% [S12][S16] | 30.98% + 4.13% [S11][S16] |
| Landed floor (no shipping) | ₹12,349 | ₹21,720 (+76%) |

Two caveats. The 2024 column applies the pre-22-Sep-2025 duty shown in Chennai Customs' FAQ, and we did not separately verify that rate for Nov 2024. And a real import would usually leave out the LiPo, because many stores cannot ship batteries to India [S20], so you would buy the pack locally (₹3,999 for a Tattu 1200 mAh 6S [S23]). reference-builds-2026 should price whole Indian builds. The lesson for this dossier is that a "$100 build" video from 2024 now means roughly ₹16,000–22,000.

### 3.9 Landed-cost formula, calculator specification and worked examples

**Formula (personal import by post or courier, as of Nov 2026)**

```
Inputs: P = item price, S = shipping charged, I = insurance (foreign currency)
        FXc = card settlement rate, FXcus = customs rate   (default both = FBIL reference rate)
        m = card forex fee (default 0.035), g = GST on fees (0.18)
A      = (P + S + I) × FXc                        # what the card is charged in ₹
Fcard  = A × m × (1 + g)                          # 4.13% at defaults; also applies when paying in ₹ to an overseas merchant (DCC fee)
AV     = (P + S + I) × FXcus                      # CIF assessable value
BCD    = 0.10 × AV
SWS    = 0.10 × BCD
IGST   = 0.18 × (AV + BCD + SWS)
Duty   = BCD + SWS + IGST  (= 0.3098 × AV)        # optional, UNCERTAIN: Duty = 0 by post if Duty ≤ ₹1,000
H      = courier fees: DHL non-account receiver = max(1100, 0.02 × Duty) [+1,000 clearance processing if triggered,
         +500 + 30/kg bonded storage after day 3, +2,500 or 50/kg remote area]; post = unknown (0 by default)
Landed = A + Fcard + Duty + H
Reserve for returns/warranty (expected) = p_return × (outbound freight × 1.5 fuel + DHL fees + restocking
         + non-refundable Fcard + unrecovered Duty + re-import duty and inbound freight)
Import only if: India price − Landed > Reserve + your value of waiting (BetaFPV: 5–10 days express, 12–30 days standard) without local warranty
Break-even (no shipping, no H): India price ÷ (P × FX) > 1.351
```

**Calculator specification (for engineers)**

- *Inputs:* item (pick from the data file or enter your own), price and currency, shipping, channel (India Post / DHL / other courier), FX (defaults to the data file's rate and date, editable), card fee % (presets: 3.5%, 2.5%, 1.99%, 0%), "seller charges in ₹?" toggle (adds the DCC fee), and expected return probability. An optional postal ₹1,000 waiver toggle should be labelled "unverified after Oct 2025".
- *Outputs:* a stacked bar of goods, card fee, BCD, SWS, IGST, courier fees and return reserve; landed ₹; the Indian price range from the data file; difference in ₹ and %; and the "as of" date for every rate.
- *Hard warnings, not errors:* (1) "complete drone or bind-and-fly kit: check the import prohibition first" (link india-import-customs), triggered by data-file category; (2) "batteries: most foreign stores cannot ship to India" [S20]; (3) "warranty and returns will cost extra" [S21]; (4) "baggage is a different regime" (link buying-abroad-friend-import).
- *Do not* model commercial imports (heading-specific BCD), baggage duty or GST input credit.
- *Test vectors* (FX 94.1997, card 4.13%; must reproduce to ±₹1): E1 → ₹12,726; E2 → ₹17,008; E3 → ₹9,100; E5 → ₹36,782.

**Worked examples** (prices from §4.1, FX ₹94.1997/$, card fee 4.13%, duty 30.98%)

- **E1. BetaFPV Air65 II, standard post (free shipping at $99.99).** Goods ₹9,419 + card fee ₹389 + duty ₹2,918 (BCD ₹942, SWS ₹94, IGST ₹1,882) = **₹12,726**, against **₹15,999** at TujoRC (out of stock). You save ₹3,273 (20%), but wait 12–30 days, get no Indian warranty, and must clear the complete-drone import question first [S20][S23][S29].
- **E2. The same by DHL express, assuming $25 shipping for illustration** (BetaFPV calculates expedited rates at checkout). Goods and shipping ₹11,774 + card fee ₹486 + duty ₹3,648 + DHL processing ₹1,100 = **₹17,008**, which is *more* than the Indian price [S18][S20].
- **E3. RadioMaster Pocket ELRS from RadioMaster with zero shipping.** ₹6,735 + ₹278 + ₹2,087 = **₹9,100**, against ₹7,504 in stock in India. India is cheaper by ₹1,596 even before shipping [S25][S30]. With a hypothetical $15 shipping charge the import costs ₹11,009.
- **E4. The $170.66 5-inch list (Oct 2026), by post, no shipping:** **₹21,720**. The $100 list in Nov 2024 would have landed at ₹12,349 (§3.8).
- **E5. DJI O4 Air Unit Pro bought at US retail ($289):** **₹36,782** landed, before US shipping, against ₹24,750–25,799 in India [S23][S24][S32].
- **E6. Simulator.** Liftoff on Steam India costs ₹899. The US price would be ₹1,883 plus a 4.13% fee [S33]. Buy software in ₹ where regional pricing exists.
- **E7. "Changed my mind" return of an imported Pocket (unused, within 7 days).** Restocking 20% ₹1,347 + card fee not refunded ₹278 + duty paid ₹2,087 (assumed unrecovered) = **₹3,712 lost (55% of the ₹6,735 price)** before return postage [S16][S21].
- **E8. Warranty repair round trip by DHL (formula only, since base freight needs a quote):** outbound freight × 1.5 (fuel) + ₹4,500 temporary export/re-import (if used) + ₹3,000 export declaration (if above the threshold) + ₹1,000 if a battery is packed inside + re-import duty (treatment unverified) + ₹1,100 minimum processing on that duty [S17][S19]. Remove LiPos and 18650 cells before shipping.

## 4. Data tables

### 4.1 Price basket (all prices read 15 Nov 2026; ₹ conversions at ₹94.1997/US$, FBIL 13 Nov 2026 [S14])

"Landed floor" = abroad price × 94.1997 × 1.351 (card fee + 30.98% duty; no shipping or handling). "Ratio" = India ÷ abroad in ₹. Indian prices include GST unless marked "GST n/s" (not stated). OOS = out of stock. "Direct" = manufacturer's own store. "US" = RaceDayQuads. "List" = Oscar Liang's Oct 2026 parts list.

| # | Item (paths) | India: ₹ · retailer · stock | India URL | Abroad: price · seller | Abroad URL | Abroad in ₹ | Landed floor ₹ | Ratio |
|---|---|---|---|---|---|---|---|---|
| B01 | Simulator: Liftoff (all paths) | 899 · Steam India | https://store.steampowered.com/api/appdetails?appids=410340,1432320,1682970,1881200,641780&cc=in&filters=price_overview | $19.99 · Steam US | same API with cc=us | 1,883 | n/a | 0.48 |
| B01a | Uncrashed / TRYP FPV / DRL / Liftoff Micro Drones; VelociDrone | 690 / 770 / 349 / 730 · Steam India; VelociDrone £16.99 (₹2,117) | as B01; https://www.velocidrone.com/shop | $14.99 / 16.99 / 9.99 / 15.99 · Steam US | as B01 | — | n/a | 0.37–0.49 |
| B02 | Radio, compact ELRS: RadioMaster Pocket (P1–P3, P5) | 7,504 · Indian Robo Store · in stock (117), GST 5% shown; 7,299 · TujoRC · OOS | https://indianrobostore.com/product/radiomaster-pocket-24ghz-elrs-radio-controller-m2-for-fpv-drones-and-rc-charcoal ; https://tujorc.com/product/radiomaster-pocket-radio-controller-m2-elrs-mode-2/ | $71.50 · direct; $71.49–84.49 · US | https://radiomasterrc.com/products/pocket-radio-controller-m2 | 6,735 | 9,100 | 1.08–1.11 |
| B03 | Radio, full-size ELRS: RadioMaster Boxer (P1–P3, P5) | 20,999 · TujoRC · in stock | https://tujorc.com/product/boxer-radio-controller-m2/ | $153.99 · direct; $129.99–181.99 · US | https://radiomasterrc.com/products/boxer-radio-controller-m2 | 14,506 | 19,599 | 1.45 |
| B04 | Radio, budget, no screen: RadioMaster T8L (P1) | 4,695 · FPV Guru · in stock | https://fpvguru.in/product/radiomaster-t8l-radio-controller-m2-elrs/ | $34.99 · direct | https://radiomasterrc.com/products/t8l-radio-controller | 3,296 | 4,453 | 1.42 |
| B05 | Analog tiny whoop: BetaFPV Air65 II Freestyle (P1, P5) | 15,999 · TujoRC · OOS (Champion 16,499); Meteor75 Pro analog 16,499 · FPV Guru · OOS | https://tujorc.com/product/air65-ii-brushless-whoop-quadcopter-freestyle/ ; https://fpvguru.in/product/betafpv-meteor75-pro-analog-whoop-quadcopter-elrs-2-4ghz/ | $99.99 · direct; $116.99 · US | https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter | 9,419 | 12,726 | 1.70 |
| B06 | Analog goggles, budget: Eachine EV800 (P1, P5) | 11,499 · TujoRC · in stock | https://tujorc.com/product/eachine-ev800-800x480-fpv-goggles/ | EV800D $159.99 · US (variant); BetaFPV VR04 $74.99 · list (India n/f) | https://www.racedayquads.com/products/ev800d-5-8g-40ch-diversity-fpv-goggles-with-dvr | 15,071 / 7,064 | 20,362 / 9,544 | not like-for-like |
| B07 | Analog goggles, mid/high: Skyzone Cobra SD / Cobra X V4 (P1, P5) | 24,999 / 34,999 · TujoRC · in stock | https://tujorc.com/product/skyzone-cobra-sd/ ; https://tujorc.com/product/skyzone-cobra-x-v4-diversity-5-8ghz-48ch-steadyview-receiver-fpv-goggles-with-dvr/ | Cobra X V4 $323.99 · US (OOS) | https://www.racedayquads.com/products/skyzone-cobra-x-v2-diversity-5-8ghz-fpv-goggles-w-60-fps-dvr | 30,520 | 41,235 | 1.15 |
| B08 | Walksnail goggles: Avatar HD Goggles X (P2, P3, P5) | 54,399 · TujoRC · in stock; Goggles L n/f | https://tujorc.com/product/caddx-walksnail-avatar-hd-goggles-x/ | $459 · direct (Goggles L $199.99); $550.99 · US | https://caddxfpv.com/products/walksnail-avatar-hd-goggles-x-only | 43,238 | 58,418 | 1.26 |
| B09 | DJI goggles: Goggles 3 (N3 seen only in combos) (P2–P5) | not found at readable retailers | — | $689.99 · US | https://www.racedayquads.com/products/dji-goggles-3 | 64,997 | 87,817 | — |
| B10 | DJI O4 Air Unit Pro (P3, P5) | 24,750 · TujoRC; 25,799 · FPV Guru · both in stock | https://tujorc.com/product/dji-o4-air-unit-pro/ ; https://fpvguru.in/product/dji-o4-air-unit-pro/ | $289 · US | https://www.racedayquads.com/products/dji-o4-air-unit-pro | 27,224 | 36,782 | 0.91–0.95 |
| B11 | DJI O4 Wide air unit (P2, P5) | 14,475 · FPV Guru; 16,499 · TujoRC · in stock | https://fpvguru.in/product/dji-o4-wide-air-unit/ ; https://tujorc.com/product/dji-o4-wide-air-unit/ | O4 Air Unit (not Wide) $139.99 · US | https://www.racedayquads.com/products/dji-o4-air-unit | 13,187 | 17,817 | not like-for-like |
| B12 | Walksnail Avatar HD Pro Kit (P2, P5) | 18,999 · TujoRC · in stock | https://tujorc.com/product/walksnail-avatar-hd-pro-kit-8g/ | $190.99 · US | https://www.racedayquads.com/products/pre-order-walksnail-avatar-pro-hd-v2-kit-32gb-with-gyroflow | 17,991 | 24,308 | 1.06 |
| B13 | Digital whoop/micro (P2) | AcroBee75 HD O4 kit without air unit 21,999 · TujoRC · in stock | https://tujorc.com/product/newbeedrone-acrobee75-hd-o4-pusher-kit-with-elrs-receiver/ | Meteor75 Pro II O4 $79.99–238.99 · direct (variants not resolved) | https://betafpv.com/products/meteor75-pro-ii-o4-brushless-whoop-quadcopter | — | — | — |
| B14 | Sub-250 g digital cinewhoop: BetaFPV Pavo20 Pro with DJI O4 Pro (P3) | 48,250 · FPV Guru · 1 in stock (without O4: 18,499); Pavo20 Pro II without O4 21,999 · TujoRC | https://fpvguru.in/product/betafpv-pavo20-pro-brushless-whoop-quadcopter-dji-o4-pro/ ; https://tujorc.com/product/pavo20-pro-ii-brushless-whoop-quadcopter/ | Pavo20 Pro II $104.99–364.99 · direct (variants not resolved) | https://betafpv.com/products/pavo20-pro-ii-brushless-whoop-quadcopter | — | — | — |
| B15 | Goggle drone (P4, only where lawful) | not found at readable retailers | — | Neo 2 Fly More Combo (RC-N3) $429; Avata 360 Motion Fly More Combo with Goggles N3 $979 · US | https://www.racedayquads.com/products/dji-neo-2-fly-more-combo-dji-rc-n3 ; https://www.racedayquads.com/products/dji-avata-360-motion-fly-more-combo-goggles-n3 | 40,412 / 92,222 | n/a (complete drones) | — |
| B16 | 1S whoop LiPos (P1, P2) | LAVA 1S 300 mAh ×5: 3,599 · TujoRC · OOS (1 pc 799) | https://tujorc.com/product/lava-1s-300mah-75c-battery/ | LAVA 1S 260 mAh ×5 $16.99 · direct (not shipped to India) | https://betafpv.com/products/lava-1s-260mah-80c-battery-5pcs | 1,600 | not shippable | (2.25) |
| B17 | 4S LiPo (P3) | Tattu R-Line 5.0 850 mAh 4S: 2,299 · TujoRC · in stock (LAVA 4S 450 mAh: 1,799) | https://tujorc.com/product/tattu-r-line-version-5-0-850mah-4s-150c-14-8v-lipo-battery-pack-with-xt30u-f-plug/ | $31.49 · US | https://www.racedayquads.com/products/tattu-r-line-version-5-0-850mah-4s-150c-14-8v-lipo-battery-xt30 | 2,966 | not shippable | 0.78 |
| B18 | 6S LiPo (P5) | Tattu R-Line 5.0 1200 mAh 6S: 3,999 · TujoRC · in stock | https://tujorc.com/product/tattu-r-line-version-5-0-1200mah-6s-150c-22-2v-lipo-battery-pack-with-xt60-plug/ | generic 6S 1000–1100 mAh from $15 ($25.34 in the $250 build) · list | https://oscarliang.com/cheapest-fpv-drone-build/ | 1,413–2,387 | — | not like-for-like |
| B19 | 1S charger (P1, P2) | VIFLY WhoopStor 3: 3,675 · FPV Guru · in stock; iFlight 1S USB 199 · TujoRC | https://fpvguru.in/product/vifly-whoopstor-3-6-port-1s-lihv-lipo-battery-charger-and-discharger/ ; https://tujorc.com/product/iflight-1s-usb-charger/ | $39.99 · US | https://www.racedayquads.com/products/vifly-whoopstor-1s-battery-charger | 3,767 | 5,090 | 0.98 |
| B20 | 1–6S smart charger (P3, P5) | SkyRC B6AC Neo (AC+DC): 5,499 · TujoRC; HOTA T6 (DC): 3,399 · TujoRC; HOTA D6 Pro: 9,975 · FPV Guru | https://tujorc.com/product/skyrc-b6ac-neo-1-6s-smart-charger-pd-ac-60w-dc-200w-eu-plug/ ; https://tujorc.com/product/hota-t6-dc-300w-pd-90w-15a-1-6s-lipo-battery-charger/ | SkyRC B6 Neo (DC only) $47.99 · US; $37.99 · list | https://www.racedayquads.com/products/skyrc-b6-neo-200w-10a-1-6s-dc-smart-charger-xt60 | 4,521 | 6,108 | not like-for-like |
| B21 | Fire-resistant LiPo bag (all paths) | not found at readable retailers | — | BetaFPV LiPo Safety Hand Bag $9.49; Lumenier $16.99 · US | https://www.racedayquads.com/products/betafpv-lipo-safety-hand-bag | 894–1,600 | 1,208–2,162 | — |
| B22 | microSD 128 GB (P2–P5) | SanDisk Extreme A2 128 GB: 2,000 · Flipkart · in stock | https://www.flipkart.com/sandisk-sdsqxaa-128g-gn6mn-extreme-a2-128-gb-microsdxc-class-10-190-mb-s-memory-card-compatible-camera-mobile/p/itmbb1f51504a348?pid=ACCGGHEGDRV6W49Z | not collected | — | — | — | — |
| B23 | ND filters for O4 Pro (P3, P5) | Flywoo O4 ND (UV/ND8/ND16): 1,199–1,399 · TujoRC · in stock | https://tujorc.com/product/flywoo-o4-nd-filters-%ef%bc%88uv-nd8-nd16%ef%bc%89/ | Flywoo ND set V2 (ND4/8/16) $47.99 · US | https://www.racedayquads.com/products/flywoo-nd-filter-set-v2-for-dji-o4-air-unit-pro-nd4-8-16 | 4,521 | 6,108 | not like-for-like |
| B24 | Action camera (P5) | GoPro HERO13 Black: 37,990; DJI Osmo Action 5 Pro Standard: 35,990 · Flipkart · in stock | https://www.flipkart.com/gopro-hero13-black-polar-white-sports-action-camera/p/itmfa8fd68ec78ab?pid=SAYHBNEKPHSNP7XB ; https://www.flipkart.com/dji-osmo-action-5-pro-standard-combo-sports-camera/p/itm719b3326358c9?pid=SAYH4HVAPGQND6PZ | not collected | — | — | — | — |
| B25 | Soldering iron and solder (P5) | TS21: 1,999; HGLRC RC2: 6,499; 60/40 solder 20 g: 299 · TujoRC · in stock | https://tujorc.com/product/ts21-precision-soldering-iron/ ; https://tujorc.com/product/hglrc-rc2-soldering-iron/ | Sequre SI012 $40.99–41.99 · US | https://www.racedayquads.com/products/sequre-si012-soldering-iron-choose-version | 3,861 | 5,217 | not like-for-like |
| B26 | Multimeter (P5) | UNI-T UT33D+: 834 · Quartz Components (GST n/s); Mastech MS830L: 840 · Robocraze | https://quartzcomponents.com/products/uni-t-ut33d-digital-palm-size-multi-meter ; https://robocraze.com/products/original-mastech-mas830l-digital-pocket-multimeter-with-probes | not collected | — | — | — | — |
| B27 | Smoke stopper (P5) | VIFLY ShortSaver 2: 1,399 · TujoRC · in stock | https://tujorc.com/product/vifly-shortsaver-2-smart-smoke-stopper-xt60-xt30/ | $17.49 · US | https://www.racedayquads.com/products/vifly-short-saver-2-smoke-stopper-xt30-xt60 | 1,648 | 2,226 | 0.85 |
| B28 | Props (P1–P3, P5) | Whoop 31 mm HQ: 175 · FPV Guru; Gemfan 31 mm: 249 · TujoRC; 5-inch HQProp 5X5V1S (4): 349 · TujoRC | https://fpvguru.in/product/hq-ultralight-whoop-prop-31mmx31-2x1-1x3-2cw2ccw-pc-1mm-shaft/ ; https://tujorc.com/product/hqprop-5x5v1s-2cw2ccw-poly-carbonate/ | 5-inch set ~$3 · list | https://oscarliang.com/cheapest-fpv-drone-build/ | 283 | 382 | 1.23 (5-inch) |
| B29 | Spare whoop motors, 0702 (2026) set (P1, P2) | 5,999 · TujoRC · in stock | https://tujorc.com/product/betafpv-0702-brushless-motors-2026-champion-freestyle-for-air-65-ii-whoop/ | $39.99–44.99 · direct | https://betafpv.com/products/0702-brushless-motors-2026 | 3,767 | 5,090 | 1.59 |
| B30 | Spare ELRS receiver: RadioMaster XR1 2.4 GHz | 1,475 · FPV Guru · in stock (10) | https://fpvguru.in/product/radiomaster-xr1-nano-multi-frequency-expresslrs-receiver/ | $11.99 · direct (RP1 V2 $18.99) | https://radiomasterrc.com/products/xr1-nano-multi-frequency-expresslrs-receiver | 1,129 | 1,526 | 1.31 |
| B31 | 5-inch frame: TBS Source One V6 (P5) | 3,999 · TujoRC · in stock | https://tujorc.com/product/tbs-source-one-v6-5inch-fpv-drone-frame-kit/ | $47 · list | https://oscarliang.com/cheapest-fpv-drone-build/ | 4,427 | 5,982 | 0.90 |
| B32 | 5-inch stack: GEPRC Taker F405 60A V2 (P5) | 7,499 · FPV Guru · in stock | https://fpvguru.in/product/geprc-taker-f405-bls-60a-v2-stack/ | $71.99 · list | https://oscarliang.com/cheapest-fpv-drone-build/ | 6,781 | 9,162 | 1.11 |
| B33 | 5-inch motors 2207 ×4 (P5) | iFlight XING-E Pro 1800KV: 1,575 each (6,300 for 4) · FPV Guru · only 1 in stock | https://fpvguru.in/product/iflight-xing-e-pro-2207-1800kv-2450kv-2-6s-fpv-motor/ | 4× Axisflying 2207 $59.60 · list | https://oscarliang.com/cheapest-fpv-drone-build/ | 5,614 | 7,585 | ~1.12 (different brand) |

Sources: TujoRC [S23], FPV Guru [S24], Indian Robo Store [S25], Flipkart [S26], Robocraze [S27], Quartz Components [S28], BetaFPV [S29], RadioMaster [S30], Walksnail [S31], RaceDayQuads [S32], Steam [S33], VelociDrone [S34], Oscar Liang [S22]. RaceDayQuads, BetaFPV and Walksnail prices were read through each store's own search API, because the product pages rate-limited automated requests (HTTP 429). The listing URLs are as returned by those APIs.

### 4.2 GST by HSN heading for FPV items (Notification 9/2025-IGST(Rate), from 22 Sep 2025 [S3]; changes per [S2])

| HSN | Goods (notification wording, shortened) | FPV items it most plausibly covers | IGST (= CGST + SGST) | Entry |
|---|---|---|---|---|
| 8806 | Unmanned aircraft | BNF/RTF quads, whoops, goggle drones | 5% (was 18%/28%) | Sch. I S. No. 464 |
| 8807 | Parts of goods of heading 8802 or 8806 | Drone-specific non-electrical parts: frames, arms, canopies, drone props (see Note 2 caveat) | 5% | Sch. I S. No. 465 |
| 8501 | Electric motors | Brushless motors | 18% | Sch. II 474 |
| 8504 | Static converters (EV chargers excepted) | LiPo chargers, power supplies, BECs (ESCs possibly) | 18% | Sch. II 477 |
| 8507 | Electric accumulators | LiPo, LiHV, Li-ion packs, 18650s | 18% (non-lithium cut 28%→18%) | Sch. II 480 |
| 8525 | Transmission apparatus; digital and video cameras | VTXs, DJI/Walksnail air units, FPV and action cameras | 18% | Sch. II 497 |
| 8526 | Radio remote control apparatus | Radios (transmitters), ELRS receivers and modules | 18% | Sch. II 498 |
| 8528 | Monitors; reception apparatus for television | FPV goggles and monitors (classification uncertain) | 18% (cut from 28%) | Sch. II 500 |
| 8529 | Parts for 8525–8528 | Antennas, goggle spares | 18% | Sch. II 501 |
| 8523 | Solid-state storage | microSD cards | 18% | Sch. II 495 |
| 9002 | Mounted optical elements | ND/UV filters | 18% | Sch. II 557 |
| 8515 | Soldering apparatus | Soldering irons and stations | 18% | Sch. II 488 |
| 9030 | Instruments measuring electrical quantities | Multimeters | 18% | Sch. II 579 |
| 8536 / 8544 | Connectors; insulated wire | XT30/XT60, silicone wire | 18% (S. No. 508 names only optical-fibre connectors; other items fall under the 18% residual entry, S. No. 639) | Sch. II 508 / 516 / 639 |
| 3926 / 4202 / 6815 / 7019 | Plastic articles; cases and bags; carbon-fibre articles; glass-fibre articles | TPU mounts, cases, LiPo bags, raw carbon plate | 18% | Sch. II 127 / 145 / 231 / 258 |
| 8203 / 8205 | Pliers; hand tools | Tools | 18% | Sch. II 363 / 365 |
| 9804 | All dutiable articles intended for personal use | Anything you import for yourself by post or courier | IGST 18% (cut from 28%) | Sch. II 640 |

### 4.3 Personal-import (9804) duty over time

| Period | Purchases | Gifts (themselves restricted, see §3.3) | Sources |
|---|---|---|---|
| Up to 21 Sep 2025 | 10% BCD + SWS 1% + IGST 28% = **42.08%** | 20% BCD + IGST 28% = 53.60% | [S12] |
| 22 Sep 2025 – 31 Mar 2026 | 10% + 1% + IGST 18% = **30.98%** | 20% + IGST 18% = 41.6% (SWS exempt) | [S11][S2] |
| From 1 Apr 2026 | **30.98%** | 10% + 1% + 18% = 30.98% (PROBABLE) | [S7][S8][S9] |

### 4.4 Hidden-fee schedule (as of Nov 2026)

| Fee | Value | Applies when | Source |
|---|---|---|---|
| Card forex fee | 3.5% (SBI Card standard; 1.99–3% premium) + 18% GST | Paying a foreign-currency price | [S16] |
| Dynamic currency conversion fee (SBI Card) | 3.5% + GST | Paying ₹ ≥ 1,000 to an overseas-registered merchant | [S16] |
| Forex fee on refunds | Not reversed | Any refund | [S16] |
| DHL duty processing (no DHL account) | max(₹1,100, 2% of duty) | Every dutiable DHL import | [S17][S18] |
| DHL clearance processing | ₹1,000 | Extra government-agency processing | [S17] |
| DHL bonded storage | ₹500 + ₹30/kg | From day 3 after arrival | [S17] |
| DHL post-clearance modification | ₹2,500 | Correcting declared data | [S17] |
| DHL remote-area delivery | ₹2,500 or ₹50/kg | Remote pin codes | [S19] |
| DHL fuel surcharge | 50.00% (16–22 Nov); 49.25% (23–29 Nov); 48.00% (30 Nov–6 Dec) | On transport charges; reset weekly | [S19] |
| DHL customs process (formal entry) | ₹4,500 | Value or weight above the formal-entry threshold | [S17] |
| DHL physical inspection / release to broker | ₹2,000 / ₹4,500 | Non-routine inspection / your own broker | [S17] |
| DHL lithium battery packed with equipment | ₹1,000 | Shipping out with a battery inside | [S19] |
| DHL fully regulated dangerous goods | ₹10,000 | DG shipments | [S19] |
| DHL temporary export and re-import | ₹4,500 | Repairs abroad | [S17] |
| DHL export declaration | ₹3,000 | Above a value threshold | [S17] |
| RadioMaster restocking | 20% | Non-quality returns | [S21] |
| BetaFPV standard shipping | Free at $99.99+; $5 ($20–99.98); $10 (<$20) | Orders to India (no stand-alone batteries) | [S20] |
| Custodian handling (AAICLAS or private) | varies | Courier imports | [S12] |

### 4.5 Exchange-rate history (ECB cross rates, ₹ per US$ [S15])

| Date | 14 Nov 2024 | 2 Jan 2025 | 22 Sep 2025 | 14 Nov 2025 | 2 Jan 2026 | 1 Jun 2026 | 1 Oct 2026 | 13 Nov 2026 |
|---|---|---|---|---|---|---|---|---|
| ₹/US$ | 84.46 | 85.75 | 88.28 | 88.67 | 90.20 | 94.99 | 96.33 | 94.24 |

### 4.6 Data file (machine-readable; easily updated)

The block below is the basket as JSON. Engineers can extract it verbatim to a site data file. Rule for updating: append new `observations` with new URLs and a new `as_of`, and update `params` when a rate changes. Never overwrite an old price without moving it to history.

```json
{
  "schema_version": "1.0",
  "topic": "india-prices-taxes-landed-cost",
  "as_of": "2026-11-15",
  "refresh": {
    "routine": "quarterly (next due 2027-02-15)",
    "triggers": [
      "Union Budget (1 February) and the Finance Act that follows",
      "any GST Council meeting or CBIC rate notification touching 8806, 8807, 85xx, 9002, 9030 or 9804",
      "USD/INR moves more than 3% from params.fx.usd_inr",
      "a basket item goes out of stock, is discontinued or changes price by more than 10% at its retailer",
      "a new product generation replaces a basket item"
    ]
  },
  "params": {
    "fx": {"usd_inr": 94.1997, "gbp_inr": 124.6140, "source": "FBIL reference rate shown on rbi.org.in", "as_of": "2026-11-13",
           "cross_check": {"usd_inr_ecb_implied": 94.243, "source": "ECB euro reference rates", "as_of": "2026-11-13"},
           "customs_rate_note": "Customs converts at its own notified rate; not captured (open question). Default: use usd_inr."},
    "customs_9804_personal_import": {"bcd": 0.10, "sws_share_of_bcd": 0.10, "igst": 0.18, "effective_share_of_cif": 0.3098,
           "applies": "purchases by post or courier since 2025-09-22; gifts too from 2026-04-01",
           "history": [
             {"period": "to 2025-09-21", "purchases": 0.4208, "gifts": 0.536},
             {"period": "2025-09-22 to 2026-03-31", "purchases": 0.3098, "gifts": 0.416},
             {"period": "from 2026-04-01", "purchases": 0.3098, "gifts": 0.3098}
           ],
           "postal_duty_waiver_inr": {"value": 1000, "status": "UNCERTAIN: Chennai Customs FAQ (Oct 2025) cites S. No. 610 of notification 50/2017; successor notification not checked"}},
    "card": {"example_issuer": "SBI Card (most cards)", "forex_fee": 0.035, "premium_card_range": [0.0199, 0.03], "gst_on_fee": 0.18,
             "effective_fee": 0.0413, "dcc_fee_on_inr_at_overseas_merchant": 0.035, "dcc_min_txn_inr": 1000, "fee_reversed_on_refund": false},
    "courier_dhl_india": {"duty_tax_processing": {"min_inr": 1100, "share_of_duty": 0.02}, "clearance_processing_inr": 1000,
             "bonded_storage": "INR 500 + INR 30/kg from day 3 after arrival", "post_clearance_modification_inr": 2500,
             "temporary_export_reimport_inr": 4500, "export_declaration_inr": 3000, "fuel_surcharge_2026_11_16_to_22": 0.50,
             "lithium_battery_with_equipment_inr": 1000, "fully_regulated_dangerous_goods_inr": 10000,
             "remote_area": "INR 2,500 or INR 50/kg, whichever is higher", "gst_on_fees": "not stated"},
    "seller_policies": {
      "betafpv": {"standard_shipping": "free at USD 99.99+; USD 5 for USD 20-99.98; USD 10 under USD 20; 12-30 days",
                  "expedited": "DHL/FedEx, weight-based, 5-10 days", "batteries_to_india": "restricted",
                  "duties": "paid by customer", "india_kyc": "Aadhaar/PAN/KYC number"},
      "radiomaster": {"return_window_days": 7, "restocking_fee": 0.20, "non_defect_return_costs": "customer pays shipping and customs"}
    }
  },
  "gst_by_hsn": [
    {"hsn": "8806", "goods": "unmanned aircraft (complete drones)", "igst": 0.05, "entry": "Sch. I S. No. 464"},
    {"hsn": "8807", "goods": "parts of goods of heading 8802 or 8806", "igst": 0.05, "entry": "Sch. I S. No. 465"},
    {"hsn": "8501", "goods": "electric motors", "igst": 0.18, "entry": "Sch. II S. No. 474"},
    {"hsn": "8504", "goods": "static converters incl. battery chargers (EV chargers excepted)", "igst": 0.18, "entry": "Sch. II S. No. 477"},
    {"hsn": "8507", "goods": "electric accumulators (LiPo, Li-ion)", "igst": 0.18, "entry": "Sch. II S. No. 480"},
    {"hsn": "8515", "goods": "soldering machines and apparatus", "igst": 0.18, "entry": "Sch. II S. No. 488"},
    {"hsn": "8523", "goods": "solid-state storage (microSD)", "igst": 0.18, "entry": "Sch. II S. No. 495"},
    {"hsn": "8525", "goods": "transmission apparatus, digital and video cameras", "igst": 0.18, "entry": "Sch. II S. No. 497"},
    {"hsn": "8526", "goods": "radio remote control apparatus", "igst": 0.18, "entry": "Sch. II S. No. 498"},
    {"hsn": "8528", "goods": "monitors and video reception apparatus", "igst": 0.18, "entry": "Sch. II S. No. 500"},
    {"hsn": "8529", "goods": "parts for 8525-8528 (e.g. antennas)", "igst": 0.18, "entry": "Sch. II S. No. 501"},
    {"hsn": "8536/8544", "goods": "connectors; insulated wire", "igst": 0.18, "entry": "Sch. II S. Nos. 508, 516"},
    {"hsn": "9002", "goods": "mounted optical elements (ND filters)", "igst": 0.18, "entry": "Sch. II S. No. 557"},
    {"hsn": "9030", "goods": "instruments for measuring electrical quantities (multimeters)", "igst": 0.18, "entry": "Sch. II S. No. 579"},
    {"hsn": "3926/4202/6815/7019/8203/8205", "goods": "plastic articles; bags and cases; carbon-fibre articles; glass-fibre articles; hand tools", "igst": 0.18, "entry": "Sch. II S. Nos. 127, 145, 231, 258, 363, 365"},
    {"hsn": "9804", "goods": "all dutiable articles intended for personal use (imports)", "igst": 0.18, "entry": "Sch. II S. No. 640"}
  ],
  "items": [
    {"id": "B01", "item": "FPV simulator (Liftoff; alternatives Uncrashed, TRYP FPV, DRL, VelociDrone)", "paths": ["P1","P2","P3","P4","P5"]},
    {"id": "B02", "item": "Compact ELRS radio: RadioMaster Pocket (M2) ELRS", "paths": ["P1","P2","P3","P5"]},
    {"id": "B03", "item": "Full-size ELRS radio: RadioMaster Boxer (M2) ELRS", "paths": ["P1","P2","P3","P5"]},
    {"id": "B04", "item": "Budget ELRS radio without screen: RadioMaster T8L", "paths": ["P1"]},
    {"id": "B05", "item": "Analog tiny whoop: BetaFPV Air65 II (alt. Meteor75 Pro analog)", "paths": ["P1","P5"]},
    {"id": "B06", "item": "Budget analog goggles: Eachine EV800 (alt. BetaFPV VR04)", "paths": ["P1","P5"]},
    {"id": "B07", "item": "Mid/high analog goggles: Skyzone Cobra SD / Cobra X V4", "paths": ["P1","P5"]},
    {"id": "B08", "item": "Walksnail goggles: Avatar HD Goggles X (alt. Goggles L)", "paths": ["P2","P3","P5"]},
    {"id": "B09", "item": "DJI goggles: Goggles 3 (Goggles N3 only seen in combos)", "paths": ["P2","P3","P4","P5"]},
    {"id": "B10", "item": "DJI O4 Air Unit Pro", "paths": ["P3","P5"]},
    {"id": "B11", "item": "DJI O4 Wide / O4 Air Unit (small digital VTX)", "paths": ["P2","P5"]},
    {"id": "B12", "item": "Walksnail Avatar HD Pro Kit", "paths": ["P2","P5"]},
    {"id": "B13", "item": "Digital whoop/micro (AcroBee75 HD O4 kit without air unit; BetaFPV Meteor75 Pro II O4)", "paths": ["P2"]},
    {"id": "B14", "item": "Sub-250 g digital cinewhoop: BetaFPV Pavo20 Pro with DJI O4 Pro", "paths": ["P3"]},
    {"id": "B15", "item": "Goggle drone: DJI Neo 2 / Avata 360 combos (where lawfully sold)", "paths": ["P4"]},
    {"id": "B16", "item": "1S whoop LiPos", "paths": ["P1","P2"]},
    {"id": "B17", "item": "4S LiPo (3-inch class)", "paths": ["P3"]},
    {"id": "B18", "item": "6S LiPo (5-inch)", "paths": ["P5"]},
    {"id": "B19", "item": "1S multi-port charger", "paths": ["P1","P2"]},
    {"id": "B20", "item": "1-6S smart charger", "paths": ["P3","P5"]},
    {"id": "B21", "item": "Fire-resistant LiPo bag", "paths": ["P1","P2","P3","P4","P5"]},
    {"id": "B22", "item": "microSD card 128 GB", "paths": ["P2","P3","P4","P5"]},
    {"id": "B23", "item": "ND filter set (O4 Pro)", "paths": ["P3","P5"]},
    {"id": "B24", "item": "Action camera", "paths": ["P5"]},
    {"id": "B25", "item": "Soldering iron and solder", "paths": ["P5"]},
    {"id": "B26", "item": "Multimeter", "paths": ["P5"]},
    {"id": "B27", "item": "Smoke stopper", "paths": ["P5"]},
    {"id": "B28", "item": "Props (whoop 31 mm; 5-inch)", "paths": ["P1","P2","P3","P5"]},
    {"id": "B29", "item": "Spare whoop motors (set of 4)", "paths": ["P1","P2"]},
    {"id": "B30", "item": "Spare ELRS receiver", "paths": ["P1","P2","P3","P5"]},
    {"id": "B31", "item": "5-inch frame: TBS Source One V6", "paths": ["P5"]},
    {"id": "B32", "item": "5-inch FC/ESC stack: GEPRC Taker F405 60A V2", "paths": ["P5"]},
    {"id": "B33", "item": "5-inch motors 2207 (x4)", "paths": ["P5"]}
  ],
  "observations": [
    {"id": "B01", "mkt": "IN", "seller": "Steam (India region)", "product": "Liftoff: FPV Drone Racing", "price": 899, "cur": "INR", "stock": "digital", "url": "https://store.steampowered.com/api/appdetails?appids=410340,1432320,1682970,1881200,641780&cc=in&filters=price_overview"},
    {"id": "B01", "mkt": "IN", "seller": "Steam (India region)", "product": "Uncrashed / TRYP FPV / DRL Simulator / Liftoff: Micro Drones", "price": "690 / 770 / 349 / 730", "cur": "INR", "stock": "digital", "url": "https://store.steampowered.com/api/appdetails?appids=410340,1432320,1682970,1881200,641780&cc=in&filters=price_overview"},
    {"id": "B01", "mkt": "US", "seller": "Steam (US region)", "product": "Liftoff / Uncrashed / TRYP FPV / DRL / Liftoff: Micro Drones", "price": "19.99 / 14.99 / 16.99 / 9.99 / 15.99", "cur": "USD", "stock": "digital", "url": "https://store.steampowered.com/api/appdetails?appids=410340,1432320,1682970,1881200,641780&cc=us&filters=price_overview"},
    {"id": "B01", "mkt": "UK", "seller": "VelociDrone (direct)", "product": "VelociDrone licence", "price": 16.99, "cur": "GBP", "stock": "digital", "url": "https://www.velocidrone.com/shop"},
    {"id": "B02", "mkt": "IN", "seller": "Indian Robo Store", "product": "RadioMaster Pocket ELRS (M2), charcoal", "price": 7504, "cur": "INR", "incl_gst": true, "gst_shown": 0.05, "stock": "in stock (117)", "url": "https://indianrobostore.com/product/radiomaster-pocket-24ghz-elrs-radio-controller-m2-for-fpv-drones-and-rc-charcoal"},
    {"id": "B02", "mkt": "IN", "seller": "TujoRC", "product": "RadioMaster Pocket ELRS (M2)", "price": 7299, "cur": "INR", "incl_gst": true, "stock": "out of stock", "url": "https://tujorc.com/product/radiomaster-pocket-radio-controller-m2-elrs-mode-2/"},
    {"id": "B02", "mkt": "direct", "seller": "RadioMaster", "product": "Pocket (M2) ELRS", "price": 71.50, "cur": "USD", "url": "https://radiomasterrc.com/products/pocket-radio-controller-m2"},
    {"id": "B02", "mkt": "US", "seller": "RaceDayQuads", "product": "RadioMaster Pocket (versions)", "price": "71.49-84.49", "cur": "USD", "url": "https://www.racedayquads.com/products/radiomaster-pocket-edgetx-rc-transmitter-choose-version"},
    {"id": "B03", "mkt": "IN", "seller": "TujoRC", "product": "RadioMaster Boxer ELRS (M2)", "price": 20999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/boxer-radio-controller-m2/"},
    {"id": "B03", "mkt": "direct", "seller": "RadioMaster", "product": "Boxer (M2) ELRS", "price": 153.99, "cur": "USD", "url": "https://radiomasterrc.com/products/boxer-radio-controller-m2"},
    {"id": "B03", "mkt": "US", "seller": "RaceDayQuads", "product": "RadioMaster Boxer (versions)", "price": "129.99-181.99", "cur": "USD", "url": "https://www.racedayquads.com/products/pre-order-radiomaster-boxer-edgetx-rc-transmitter-choose-version"},
    {"id": "B04", "mkt": "IN", "seller": "FPV Guru", "product": "RadioMaster T8L ELRS (M2)", "price": 4695, "cur": "INR", "incl_gst": true, "stock": "in stock (blue, grey)", "url": "https://fpvguru.in/product/radiomaster-t8l-radio-controller-m2-elrs/"},
    {"id": "B04", "mkt": "direct", "seller": "RadioMaster", "product": "T8L (M2)", "price": 34.99, "cur": "USD", "url": "https://radiomasterrc.com/products/t8l-radio-controller"},
    {"id": "B05", "mkt": "IN", "seller": "TujoRC", "product": "BetaFPV Air65 II Freestyle (Champion INR 16,499)", "price": 15999, "cur": "INR", "incl_gst": true, "stock": "out of stock", "url": "https://tujorc.com/product/air65-ii-brushless-whoop-quadcopter-freestyle/"},
    {"id": "B05", "mkt": "IN", "seller": "FPV Guru", "product": "BetaFPV Meteor75 Pro analog ELRS", "price": 16499, "cur": "INR", "incl_gst": true, "stock": "out of stock", "url": "https://fpvguru.in/product/betafpv-meteor75-pro-analog-whoop-quadcopter-elrs-2-4ghz/"},
    {"id": "B05", "mkt": "direct", "seller": "BetaFPV", "product": "Air65 II Freestyle/Racing (Champion 104.99)", "price": 99.99, "cur": "USD", "url": "https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter"},
    {"id": "B05", "mkt": "US", "seller": "RaceDayQuads", "product": "BetaFPV Air65 II Racing", "price": 116.99, "cur": "USD", "url": "https://www.racedayquads.com/products/betafpv-air65-ii-brushless-whoop-racing"},
    {"id": "B06", "mkt": "IN", "seller": "TujoRC", "product": "Eachine EV800 (800x480)", "price": 11499, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/eachine-ev800-800x480-fpv-goggles/"},
    {"id": "B06", "mkt": "US", "seller": "RaceDayQuads", "product": "Eachine EV800D (DVR version)", "price": 159.99, "cur": "USD", "url": "https://www.racedayquads.com/products/ev800d-5-8g-40ch-diversity-fpv-goggles-with-dvr"},
    {"id": "B06", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "BetaFPV VR04 analog goggles", "price": 74.99, "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"},
    {"id": "B07", "mkt": "IN", "seller": "TujoRC", "product": "Skyzone Cobra SD", "price": 24999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/skyzone-cobra-sd/"},
    {"id": "B07", "mkt": "IN", "seller": "TujoRC", "product": "Skyzone Cobra X V4", "price": 34999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/skyzone-cobra-x-v4-diversity-5-8ghz-48ch-steadyview-receiver-fpv-goggles-with-dvr/"},
    {"id": "B07", "mkt": "US", "seller": "RaceDayQuads", "product": "Skyzone Cobra X V4", "price": 323.99, "cur": "USD", "stock": "out of stock", "url": "https://www.racedayquads.com/products/skyzone-cobra-x-v2-diversity-5-8ghz-fpv-goggles-w-60-fps-dvr"},
    {"id": "B08", "mkt": "IN", "seller": "TujoRC", "product": "Walksnail Avatar HD Goggles X", "price": 54399, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/caddx-walksnail-avatar-hd-goggles-x/"},
    {"id": "B08", "mkt": "direct", "seller": "Caddx/Walksnail", "product": "Avatar HD Goggles X only (Goggles L only: 199.99)", "price": 459.00, "cur": "USD", "url": "https://caddxfpv.com/products/walksnail-avatar-hd-goggles-x-only"},
    {"id": "B08", "mkt": "US", "seller": "RaceDayQuads", "product": "Walksnail Goggles X (Goggles L: 239.99)", "price": 550.99, "cur": "USD", "url": "https://www.racedayquads.com/products/walksnail-avatar-hd-goggles-x"},
    {"id": "B09", "mkt": "IN", "seller": "none found at readable retailers", "product": "DJI Goggles 3 / Goggles N3", "price": null, "cur": "INR", "url": null},
    {"id": "B09", "mkt": "US", "seller": "RaceDayQuads", "product": "DJI Goggles 3", "price": 689.99, "cur": "USD", "url": "https://www.racedayquads.com/products/dji-goggles-3"},
    {"id": "B10", "mkt": "IN", "seller": "TujoRC", "product": "DJI O4 Air Unit Pro", "price": 24750, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/dji-o4-air-unit-pro/"},
    {"id": "B10", "mkt": "IN", "seller": "FPV Guru", "product": "DJI O4 Air Unit Pro", "price": 25799, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://fpvguru.in/product/dji-o4-air-unit-pro/"},
    {"id": "B10", "mkt": "US", "seller": "RaceDayQuads", "product": "DJI O4 Air Unit Pro", "price": 289.00, "cur": "USD", "url": "https://www.racedayquads.com/products/dji-o4-air-unit-pro"},
    {"id": "B11", "mkt": "IN", "seller": "FPV Guru", "product": "DJI O4 Wide Air Unit", "price": 14475, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://fpvguru.in/product/dji-o4-wide-air-unit/"},
    {"id": "B11", "mkt": "IN", "seller": "TujoRC", "product": "DJI O4 Wide Air Unit", "price": 16499, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/dji-o4-wide-air-unit/"},
    {"id": "B11", "mkt": "US", "seller": "RaceDayQuads", "product": "DJI O4 Air Unit (not the Wide)", "price": 139.99, "cur": "USD", "url": "https://www.racedayquads.com/products/dji-o4-air-unit"},
    {"id": "B12", "mkt": "IN", "seller": "TujoRC", "product": "Walksnail Avatar HD Pro Kit 8G", "price": 18999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/walksnail-avatar-hd-pro-kit-8g/"},
    {"id": "B12", "mkt": "US", "seller": "RaceDayQuads", "product": "Walksnail Avatar HD Pro Kit", "price": 190.99, "cur": "USD", "url": "https://www.racedayquads.com/products/pre-order-walksnail-avatar-pro-hd-v2-kit-32gb-with-gyroflow"},
    {"id": "B13", "mkt": "IN", "seller": "TujoRC", "product": "NewBeeDrone AcroBee75 HD O4 kit (no air unit)", "price": 21999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/newbeedrone-acrobee75-hd-o4-pusher-kit-with-elrs-receiver/"},
    {"id": "B13", "mkt": "direct", "seller": "BetaFPV", "product": "Meteor75 Pro II O4 (variant range not resolved)", "price": "79.99-238.99", "cur": "USD", "url": "https://betafpv.com/products/meteor75-pro-ii-o4-brushless-whoop-quadcopter"},
    {"id": "B14", "mkt": "IN", "seller": "FPV Guru", "product": "BetaFPV Pavo20 Pro with DJI O4 Pro (without: 18,499)", "price": 48250, "cur": "INR", "incl_gst": true, "stock": "1 in stock", "url": "https://fpvguru.in/product/betafpv-pavo20-pro-brushless-whoop-quadcopter-dji-o4-pro/"},
    {"id": "B14", "mkt": "IN", "seller": "TujoRC", "product": "BetaFPV Pavo20 Pro II without O4", "price": 21999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/pavo20-pro-ii-brushless-whoop-quadcopter/"},
    {"id": "B14", "mkt": "direct", "seller": "BetaFPV", "product": "Pavo20 Pro II (variant range not resolved)", "price": "104.99-364.99", "cur": "USD", "url": "https://betafpv.com/products/pavo20-pro-ii-brushless-whoop-quadcopter"},
    {"id": "B15", "mkt": "IN", "seller": "none found at readable retailers", "product": "DJI Neo 2 / Avata 360", "price": null, "cur": "INR", "url": null},
    {"id": "B15", "mkt": "US", "seller": "RaceDayQuads", "product": "DJI Neo 2 Fly More Combo (RC-N3, no goggles)", "price": 429.00, "cur": "USD", "url": "https://www.racedayquads.com/products/dji-neo-2-fly-more-combo-dji-rc-n3"},
    {"id": "B15", "mkt": "US", "seller": "RaceDayQuads", "product": "DJI Avata 360 Motion Fly More Combo (Goggles N3)", "price": 979.00, "cur": "USD", "url": "https://www.racedayquads.com/products/dji-avata-360-motion-fly-more-combo-goggles-n3"},
    {"id": "B16", "mkt": "IN", "seller": "TujoRC", "product": "BetaFPV LAVA 1S 300 mAh, 5 pcs (1 pc: 799)", "price": 3599, "cur": "INR", "incl_gst": true, "stock": "out of stock", "url": "https://tujorc.com/product/lava-1s-300mah-75c-battery/"},
    {"id": "B16", "mkt": "direct", "seller": "BetaFPV", "product": "LAVA 1S 260 mAh, 5 pcs (batteries not shipped to India)", "price": 16.99, "cur": "USD", "url": "https://betafpv.com/products/lava-1s-260mah-80c-battery-5pcs"},
    {"id": "B17", "mkt": "IN", "seller": "TujoRC", "product": "Tattu R-Line 5.0 850 mAh 4S (LAVA 4S 450 mAh: 1,799)", "price": 2299, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/tattu-r-line-version-5-0-850mah-4s-150c-14-8v-lipo-battery-pack-with-xt30u-f-plug/"},
    {"id": "B17", "mkt": "US", "seller": "RaceDayQuads", "product": "Tattu R-Line 5.0 850 mAh 4S", "price": 31.49, "cur": "USD", "url": "https://www.racedayquads.com/products/tattu-r-line-version-5-0-850mah-4s-150c-14-8v-lipo-battery-xt30"},
    {"id": "B18", "mkt": "IN", "seller": "TujoRC", "product": "Tattu R-Line 5.0 1200 mAh 6S", "price": 3999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/tattu-r-line-version-5-0-1200mah-6s-150c-22-2v-lipo-battery-pack-with-xt60-plug/"},
    {"id": "B18", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "6S 1000-1100 mAh pack (from 15; 25.34 in the 250 build)", "price": "15-25.34", "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"},
    {"id": "B19", "mkt": "IN", "seller": "FPV Guru", "product": "VIFLY WhoopStor 3 (iFlight 1S USB charger at TujoRC: 199)", "price": 3675, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://fpvguru.in/product/vifly-whoopstor-3-6-port-1s-lihv-lipo-battery-charger-and-discharger/"},
    {"id": "B19", "mkt": "US", "seller": "RaceDayQuads", "product": "VIFLY WhoopStor V3", "price": 39.99, "cur": "USD", "url": "https://www.racedayquads.com/products/vifly-whoopstor-1s-battery-charger"},
    {"id": "B20", "mkt": "IN", "seller": "TujoRC", "product": "SkyRC B6AC Neo (HOTA T6 DC: 3,399)", "price": 5499, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/skyrc-b6ac-neo-1-6s-smart-charger-pd-ac-60w-dc-200w-eu-plug/"},
    {"id": "B20", "mkt": "US", "seller": "RaceDayQuads", "product": "SkyRC B6 Neo (DC only)", "price": 47.99, "cur": "USD", "url": "https://www.racedayquads.com/products/skyrc-b6-neo-200w-10a-1-6s-dc-smart-charger-xt60"},
    {"id": "B21", "mkt": "IN", "seller": "none found at readable retailers", "product": "LiPo safety bag", "price": null, "cur": "INR", "url": null},
    {"id": "B21", "mkt": "US", "seller": "RaceDayQuads", "product": "BetaFPV LiPo Safety Hand Bag (Lumenier: 16.99)", "price": 9.49, "cur": "USD", "url": "https://www.racedayquads.com/products/betafpv-lipo-safety-hand-bag"},
    {"id": "B22", "mkt": "IN", "seller": "Flipkart", "product": "SanDisk Extreme A2 128 GB microSDXC", "price": 2000, "cur": "INR", "stock": "in stock", "url": "https://www.flipkart.com/sandisk-sdsqxaa-128g-gn6mn-extreme-a2-128-gb-microsdxc-class-10-190-mb-s-memory-card-compatible-camera-mobile/p/itmbb1f51504a348?pid=ACCGGHEGDRV6W49Z"},
    {"id": "B23", "mkt": "IN", "seller": "TujoRC", "product": "Flywoo O4 ND filters (UV/ND8/ND16), 1,199-1,399", "price": 1199, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/flywoo-o4-nd-filters-%ef%bc%88uv-nd8-nd16%ef%bc%89/"},
    {"id": "B23", "mkt": "US", "seller": "RaceDayQuads", "product": "Flywoo ND filter set V2 for O4 Pro (ND4/8/16)", "price": 47.99, "cur": "USD", "url": "https://www.racedayquads.com/products/flywoo-nd-filter-set-v2-for-dji-o4-air-unit-pro-nd4-8-16"},
    {"id": "B24", "mkt": "IN", "seller": "Flipkart", "product": "GoPro HERO13 Black", "price": 37990, "cur": "INR", "stock": "in stock", "url": "https://www.flipkart.com/gopro-hero13-black-polar-white-sports-action-camera/p/itmfa8fd68ec78ab?pid=SAYHBNEKPHSNP7XB"},
    {"id": "B24", "mkt": "IN", "seller": "Flipkart", "product": "DJI Osmo Action 5 Pro Standard Combo", "price": 35990, "cur": "INR", "stock": "in stock", "url": "https://www.flipkart.com/dji-osmo-action-5-pro-standard-combo-sports-camera/p/itm719b3326358c9?pid=SAYH4HVAPGQND6PZ"},
    {"id": "B25", "mkt": "IN", "seller": "TujoRC", "product": "TS21 soldering iron (HGLRC RC2: 6,499; solder 20 g: 299)", "price": 1999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/ts21-precision-soldering-iron/"},
    {"id": "B25", "mkt": "US", "seller": "RaceDayQuads", "product": "Sequre SI012 soldering iron", "price": "40.99-41.99", "cur": "USD", "url": "https://www.racedayquads.com/products/sequre-si012-soldering-iron-choose-version"},
    {"id": "B26", "mkt": "IN", "seller": "Quartz Components", "product": "UNI-T UT33D+", "price": 834, "cur": "INR", "incl_gst": "not stated", "stock": "available", "url": "https://quartzcomponents.com/products/uni-t-ut33d-digital-palm-size-multi-meter"},
    {"id": "B26", "mkt": "IN", "seller": "Robocraze", "product": "Mastech MS830L", "price": 840, "cur": "INR", "incl_gst": true, "stock": "available", "url": "https://robocraze.com/products/original-mastech-mas830l-digital-pocket-multimeter-with-probes"},
    {"id": "B27", "mkt": "IN", "seller": "TujoRC", "product": "VIFLY ShortSaver 2", "price": 1399, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/vifly-shortsaver-2-smart-smoke-stopper-xt60-xt30/"},
    {"id": "B27", "mkt": "US", "seller": "RaceDayQuads", "product": "VIFLY ShortSaver 2", "price": 17.49, "cur": "USD", "url": "https://www.racedayquads.com/products/vifly-short-saver-2-smoke-stopper-xt30-xt60"},
    {"id": "B28", "mkt": "IN", "seller": "FPV Guru", "product": "HQ Ultralight whoop prop 31 mm, set of 4 (Gemfan 31 mm 4-blade at TujoRC: 249)", "price": 175, "cur": "INR", "incl_gst": true, "url": "https://fpvguru.in/product/hq-ultralight-whoop-prop-31mmx31-2x1-1x3-2cw2ccw-pc-1mm-shaft/"},
    {"id": "B28", "mkt": "IN", "seller": "TujoRC", "product": "HQProp 5X5V1S 5-inch, set of 4", "price": 349, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/hqprop-5x5v1s-2cw2ccw-poly-carbonate/"},
    {"id": "B28", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "5-inch props, set of 4", "price": 3.00, "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"},
    {"id": "B29", "mkt": "IN", "seller": "TujoRC", "product": "BetaFPV 0702 motors (2026), set", "price": 5999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/betafpv-0702-brushless-motors-2026-champion-freestyle-for-air-65-ii-whoop/"},
    {"id": "B29", "mkt": "direct", "seller": "BetaFPV", "product": "0702 Brushless Motors (2026)", "price": "39.99-44.99", "cur": "USD", "url": "https://betafpv.com/products/0702-brushless-motors-2026"},
    {"id": "B30", "mkt": "IN", "seller": "FPV Guru", "product": "RadioMaster XR1 2.4 GHz", "price": 1475, "cur": "INR", "incl_gst": true, "stock": "in stock (10)", "url": "https://fpvguru.in/product/radiomaster-xr1-nano-multi-frequency-expresslrs-receiver/"},
    {"id": "B30", "mkt": "direct", "seller": "RadioMaster", "product": "XR1 Nano (RP1 V2: 18.99)", "price": 11.99, "cur": "USD", "url": "https://radiomasterrc.com/products/xr1-nano-multi-frequency-expresslrs-receiver"},
    {"id": "B31", "mkt": "IN", "seller": "TujoRC", "product": "TBS Source One V6 5-inch", "price": 3999, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://tujorc.com/product/tbs-source-one-v6-5inch-fpv-drone-frame-kit/"},
    {"id": "B31", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "Source One V5 or V6", "price": 47.00, "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"},
    {"id": "B32", "mkt": "IN", "seller": "FPV Guru", "product": "GEPRC Taker F405 BLS 60A V2 stack", "price": 7499, "cur": "INR", "incl_gst": true, "stock": "in stock", "url": "https://fpvguru.in/product/geprc-taker-f405-bls-60a-v2-stack/"},
    {"id": "B32", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "Taker F405 FC and 60A ESC", "price": 71.99, "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"},
    {"id": "B33", "mkt": "IN", "seller": "FPV Guru", "product": "iFlight XING-E Pro 2207 1800KV, each (x4 = 6,300)", "price": 1575, "cur": "INR", "incl_gst": true, "stock": "1 in stock", "url": "https://fpvguru.in/product/iflight-xing-e-pro-2207-1800kv-2450kv-2-6s-fpv-motor/"},
    {"id": "B33", "mkt": "list", "seller": "Oscar Liang parts list (Oct 2026)", "product": "4x Axisflying 2207 (different brand)", "price": 59.60, "cur": "USD", "url": "https://oscarliang.com/cheapest-fpv-drone-build/"}
  ]
}
```

## 5. India-specific notes

- **GST is inside every Indian shelf price, and the rate depends on how the shop classifies the item.** The cut to 5% helps complete drones and drone-specific parts. It does nothing for radios, goggles, chargers, batteries or cameras, which stay at 18% [S3]. Shops classify inconsistently (§3.2).
- **Batteries are a domestic purchase.** BetaFPV lists India among countries to which stand-alone batteries are restricted [S20]. DHL's dangerous-goods surcharges make LiPo freight expensive [S19]. Budget for LiPos at Indian prices, for example ₹2,299 for a Tattu 850 mAh 4S or ₹3,999 for a 1200 mAh 6S [S23].
- **Stock is thin.** On the snapshot day the Pocket (at TujoRC; Indian Robo Store had 117), the Air65 II, LAVA 1S packs, the Meteor75 Pro analog and Meteor75 frames were out of stock where listed, and FPV Guru had only one XING-E Pro motor and one Pavo20 Pro + O4 Pro left [S23][S24][S25]. A cheapest-price list goes stale within weeks, so show ranges and stock dates.
- **Ignore MRP.** Indian Robo Store's MRP for the Pocket was ₹13,539 on 15 Nov, 80% above its selling price (₹7,504). On 27 Nov the page showed ₹7,899 struck through instead (UNCERTAIN which is the real MRP) [S25].
- **Regional software pricing favours India.** Buy simulators in rupees on Steam (§3.1) [S33].
- **Courier KYC.** Personal imports need one of Aadhaar, passport, PAN or voter ID [S11][S12]. BetaFPV asks Indian buyers for Aadhaar/PAN/KYC [S20]. Refusing to pay duty sends the parcel back, and BetaFPV then keeps your money [S11][S20].
- **The rupee matters as much as the sticker.** A 10% move in USD/INR (it moved 11.6% in two years [S15]) changes every import and, with a lag, every Indian price.
- **Readable vs unreadable shops.** Several major FPV retailers (Quadkart, FPVStore.in, Robu, Zbotic) refused automated requests on 15 Nov 2026 (HTTP 403 or bot verification), so their prices are missing here. Their evaluation belongs to india-buying-new-safely. A human checking the price on these sites is normal and fine.

## 6. Misconceptions & beginner pitfalls

| Myth | Reality |
|---|---|
| "GST on drones is 5% now, so FPV gear got cheaper." | Only 8806 drones and 8807 drone parts are 5%. Motors, batteries, chargers, radios, cameras, goggles, SD cards and tools are 18% [S3]. |
| "The GST cut started on 9 September 2025." | It took effect on 22 Sep 2025. 9 Sep was a minister's statement [S2][S3][S4]. |
| "Courier imports pay about 42% duty." | That was true until 21 Sep 2025. Since 22 Sep 2025 it is 30.98% [S11][S12]. |
| "Gifts under ₹5,000 come in duty-free." | Gifts by post or courier are prohibited except life-saving drugs and rakhi, and otherwise pay full duty [S11][S12]. |
| "Importing direct is always cheaper." | The floor is 1.35× the foreign price before shipping. The Pocket radio, DJI air units and frames are cheaper in India (E3, E5), and a full-size radio is roughly break-even once shipped [S11][S16]. |
| "Buy it in the US; it's cheapest there." | US retail was 17–20% above makers' prices on several items, and India beat US retail on the O4 Pro, LiPos and the ShortSaver [S29][S30][S31][S32]. |
| "If the site shows ₹ prices, there's no forex fee." | SBI Card charges 3.5% + GST on ₹ transactions of ₹1,000 or more with overseas-registered merchants [S16]. |
| "If I return it, I get my money back." | The forex fee is not refunded [S16]. RadioMaster charges 20% restocking plus your shipping and customs on non-defect returns [S21]. |
| "I can order LiPos from abroad." | Many stores cannot ship stand-alone batteries to India [S20]. |
| "MRP shows the fair price." | MRPs can sit far above selling prices (₹13,539 vs ₹7,504) [S25]. |
| "The defence exemption on drone batteries applies to me." | It applies only to imports for the defence establishment [S2]. |
| "A $100 5-inch build video applies to me." | The same class of list cost $170.66 in Oct 2026, i.e. ₹16,000–22,000 for an Indian buyer [S22]. |

## 7. Uncertainty, disagreements, fast-changing items

- **5% vs 18% on FPV parts.** The law points to 18% for Chapter 85 electronics, given Section XVII Note 2(f) [S13] (older DGCI&S edition). Retail practice applies 5% widely [S25]. A clarification circular or audit could shift shelf prices by about 12%. Not resolved.
- **Gift duty after 1 Apr 2026.** It rests on the Finance Bill text and the TRU letter [S7][S8] and on news of enactment [S9][S10]. The enacted schedule was not opened, and 32 amendments were made in the Lok Sabha. Purchases are unaffected at 30.98%.
- **The postal ₹1,000 duty waiver.** It was cited in Oct 2025 under notification 50/2017 [S11]; whether it continued under notification 45/2025 is unverified.
- **The customs exchange rate.** CBIC's notified rate (published via ICEGATE) was not captured. The formula defaults to the FBIL reference rate, and a 1% difference changes duty by about 0.3% of value.
- **Courier fee transparency.** Only DHL's fees were readable. FedEx, UPS and Aramex India pages refused automated access, and India Post's duty-collection fee was not found. Whether DHL adds 18% GST to its fees is not stated [S17][S18][S19].
- **Re-import after repair.** Duty treatment of returned or replaced warranty items was not verified. The DHL temporary-export service exists [S17], but the legal duty basis must come from CBIC.
- **US prices** may move sharply with US trade measures. The FCC Covered List is covered by buying-abroad-friend-import, and the US benchmark should not be treated as stable.
- **Component supply.** Prices rose from 2024 to 2026 [S22]. Whether China's export-licence rules and military demand will push them further is owned by india-spares-repairs-used-market. Re-check this basket after any such change.
- **Variant ambiguity.** Some abroad prices are ranges across variants (BetaFPV Pavo20 Pro II, Meteor75 Pro II O4) because variant pages rate-limited us. Ratios were computed only for single-variant matches.

## 8. Teaching hooks

- **"The 1.35 rule."** Before importing, multiply the foreign price in rupees by 1.35. If the Indian price is lower, stop. Add shipping and ₹1,100 for DHL before celebrating. One sentence and one multiplication.
- **"Where your rupee goes" stacked bar** for E1: goods ₹9,419, card ₹389, BCD ₹942, SWS ₹94, IGST ₹1,882. A toggle switches to DHL express (E2) and shows the bar overtaking the Indian price.
- **Landed-cost calculator widget.** The spec is in §3.9. Variables: P, S, FX, m, channel, return probability. Formula: Landed = (P+S)·FX·(1 + m·1.18 + 0.3098) + H. Use the data file for defaults and "as of" dates.
- **Timeline strip:** "42.08% → 30.98%" on 22 Sep 2025; gifts "53.6% → 41.6% → 30.98%"; drones "18/28% → 5%"; rupee "84.5 → 94.2"; "$100 → $171" build. It teaches why dates matter.
- **Three price tags on one item** (Pocket): maker $71.50, US shop up to $84.49, Indian shop ₹7,504, import floor ₹9,100. Ask the learner to rank them before revealing.
- **Decision tree:** Is it a complete drone or kit? → stop, read the import law topic. Is it a battery? → buy in India. Is it software with regional pricing? → buy in ₹. Otherwise apply the 1.35 rule, then the warranty question.
- **Analogy:** customs is a toll on the whole trip (goods + freight + insurance), and IGST is then charged on the goods plus the toll, i.e. tax on tax. That is why 10% + 1% + 18% makes 30.98%, not 29%.
- **Return-cost shock card (E7):** "Sending back an unused ₹6,735 radio can cost ₹3,712 before postage."

## 9. Best existing learning material (curated)

| # | Resource (title — publisher/creator) | URL | Format | Date | Level | Quality verdict | Why / what to read it for | Gaps or caveats |
|---|---|---|---|---|---|---|---|---|
| R1 | FAQs on Imports through Postal mode — Chennai Customs (Postal Appraising Dept.) | https://chennaicustoms.gov.in/wp-content/uploads/2025/10/FAQs-on-Import-through-Postal-Mode.pdf | official FAQ (PDF) | 2025-10 | beginner | GOOD | The clearest official table of the 30.98% personal-import stack, the gift prohibition, KYC and what happens if you refuse duty | Pre-April-2026 gift rates; cites the superseded notification 50/2017; postal only |
| R2 | FAQ – Import of Gifts and Personal Imports through Courier — Chennai Customs | https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf | official FAQ (PDF) | 2025 (pre-22 Sep rates) | beginner | OUTDATED | Courier KYC and the "other charges" list are still useful | Duty figures use IGST 28% (42.08% / 53.6%), wrong since 22 Sep 2025 |
| R3 | Drone Economy Takes Flight (factsheet) — PIB | https://pib.gov.in/FactsheetDetails.aspx?Id=150295 | official factsheet | 2025-09-18 | beginner | GOOD | Plain statement that all drones are 5%, camera or not | Drones only; silent on parts, electronics and imports |
| R4 | Recommendations of the 56th GST Council — PIB (with annexures) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555&reg=48&lang=2 | official release | 2025-09-03 | deep | GOOD (reference) | Authoritative effective date (22 Sep 2025) and every old→new rate, including 9804 IGST 28→18% | Very long; not beginner-friendly |
| R5 | Notification 9/2025-Integrated Tax (Rate), updated — ICAI copy on CBIC courier portal | https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf | legal text (PDF) | 2025-09-17 (corr. 18 Sep) | deep | GOOD (reference) | Look up any HSN's GST rate | Legal text; classification of FPV parts is left to the reader |
| R6 | Personal-import tariff cut to 10% — PIB (Budget 2026-27) | https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221439&reg=3&lang=1 | official release | 2026-02-01 | beginner | GOOD | One-paragraph confirmation of the 20%→10% cut and the new baggage rules | No arithmetic; no effective date |
| R7 | Customs changes, Annexure I — Budget 2026-27 TRU-I letter | https://www.indiabudget.gov.in/doc/cen/dojstru1.pdf | official letter (PDF) | 2026-02-01 | deep | GOOD (reference) | Exact effective dates: 9804 at 10% from 1 Apr 2026, SWS on all 9804, Baggage Rules from 2 Feb 2026 | 54 pages of trade detail |
| R8 | The Cheapest 5″ FPV Drone Build in 2026 — Oscar Liang | https://oscarliang.com/cheapest-fpv-drone-build/ | article | 2026-10-06 | beginner–intermediate | GOOD | Honest USD reality check ($170.66 floor, $256 branded build, $185 for radio, goggles and charger) | US/global prices; affiliate links (do not reuse them); excludes shipping and import tax by design; not India-aware |
| R9 | Shipping Policy — BetaFPV | https://betafpv.com/pages/shipping-policy | seller policy | current (read 2026-11-15) | beginner | GOOD (primary) | Shipping tiers, battery restriction for India, who pays duty | One seller only |
| R10 | Most Important Terms and Conditions — SBI Card | https://www.sbicard.com/en/most-important-terms-and-conditions.page | issuer fee schedule | current (read 2026-11-15) | intermediate | GOOD (primary) | Forex fee, the DCC fee on ₹ transactions with overseas merchants, non-refund of fees | One issuer; very long page |
| R11 | Customs Services / Optional Services / Surcharges — DHL Express India | https://mydhl.express.dhl/in/en/ship/customs-services.html | courier fee schedule | current (fuel table Nov 2026) | intermediate | GOOD (primary) | Duty processing fee, bond storage, repair export services | DHL only; GST on fees not stated |
| R12 | Centre Rationalises Drone Taxation — LiveLaw | https://www.livelaw.in/tax-cases/centre-rationalises-drone-taxation-uniform-5-gst-igst-customs-duty-relief-for-flight-simulators-312207 | news | 2025-12-05 | beginner | AVOID for learners | Confirms the old 5/18/28% slabs | The headline's "flight simulator" relief is a defence-only customs exemption and misleads hobbyists |

**Verdict: build our own, and link the official sources.** No resource we opened explains landed cost for an Indian FPV buyer end to end with current numbers. The official FAQs are accurate in parts but partly outdated (R2) or narrow (R1, R3). Expert content such as R8 is US-priced and deliberately excludes Indian duty. Fee schedules (R9–R11) are primary but scattered across a seller, a bank and a courier. Teachers should build: (1) a short explainer of the 30.98% stack and the 1.35 rule, (2) the calculator in §3.9 backed by the §4.6 data file, and (3) a dated price table. Link R1, R3, R6 and R8 as "read for verification" with the caveats above. The search budget for this session ran out before Indian community explainers (blogs and YouTube) could be surveyed, so a short follow-up scan is advisable. The gap in this area is unlikely to have closed, given how recent the changes are (Sep 2025, Apr 2026).

## 10. Open questions

1. What is the duty rate on baggage above the free allowance under Baggage Rules 2026 (heading 9803): 35% or 38.5%? Owned by buying-abroad-friend-import; needed as a calculator input.
2. What is the CBIC-notified import exchange rate for USD in November 2026 (ICEGATE)? Not captured.
3. Did the postal waiver for duty ≤ ₹1,000 (notification 50/2017, S. No. 610) carry over into notification 45/2025-Customs?
4. Did the enacted Finance Act 2026 keep the Third Schedule (9804 at 10% from 1 Apr 2026) unchanged? Check the gazetted text.
5. What do India Post, FedEx, UPS and Aramex India charge to receivers for processing duty? Does DHL add GST to its fees?
6. How are warranty repairs and replacements taxed on re-import (exemption notification and conditions) for individuals using courier or post?
7. How should FPV electronics sold as "drone parts" (radios, FCs, ESCs, motors, cameras) be classified: 8807 at 5% or their own Chapter 85 headings at 18%? Is there any CBIC or AAR ruling?
8. What are the Indian prices for DJI Goggles 3 and N3, DJI Neo 2 and Avata 360 (where lawfully sold), Walksnail Goggles L, BetaFPV VR04 and a LiPo safety bag? Also, what do Quadkart, FPVStore.in, Robu and Zbotic charge? Their sites blocked automated reading; a manual check is needed.
9. What are the base courier freight rates India ↔ China/Hong Kong for a 0.5–1 kg warranty return (DHL quote engine only)?
10. Do Steam's Indian prices include GST on online services?
11. Do LRS/TCS rules apply to hobby-sized international card or forex-card spends in 2026? Not verified.
12. What are the heading-specific BCD rates retailers pay on commercial imports of 8501/8507/8525/8526/8528/8807 goods in 2026?
13. What are the variant-level BetaFPV prices (Pavo20 Pro II with O4 Pro; Meteor75 Pro II O4 with O4 Lite)? Rate-limited in this session.
14. Do card networks' settlement rates differ from the FBIL reference rate on hobby-sized transactions? Not measured.

## 11. Sources

[S1] Drone Economy Takes Flight — GST Reforms for India's Drone Ecosystem (factsheet) — Press Information Bureau — https://pib.gov.in/FactsheetDetails.aspx?Id=150295
     Published/updated: 2025-09-18 · Accessed: 2026-11-15 · Tier: A
     Supports: "GST on drones reduced from 18%/28% to a uniform 5%"; applicable "on all drones, irrespective of whether they are fitted with cameras or not".

[S2] Recommendations of the 56th Meeting of the GST Council held at New Delhi (with rate annexures) — Press Information Bureau (Ministry of Finance) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555&reg=48&lang=2
     Published/updated: 2025-09-03 · Accessed: 2026-11-15 · Tier: A
     Supports: rate changes for goods other than tobacco products implemented from 22 Sep 2025; 8806 "Unmanned aircrafts 28%/18% → 5%"; 9804 personal imports 28% → 18%; 8528 monitors and non-lithium 8507 28% → 18%; defence-only exemptions incl. "high performance batteries for drones".

[S3] Notification No. 9/2025-Integrated Tax (Rate) dated 17-9-2025 [updated, as corrected by corrigendum of 18-9-2025] — Ministry of Finance; ICAI GST & Indirect Taxes Committee compilation hosted on CBIC's courier portal — https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf
     Published/updated: 2025-09-17 (corr. 2025-09-18) · Accessed: 2026-11-15 · Tier: A
     Supports: rates of 5% (Sch. I), 18% (Sch. II), 40% (Sch. III); Sch. I S. Nos. 464 (8806 Unmanned aircraft) and 465 (8807 parts of 8802 or 8806); Sch. II S. Nos. 474, 477, 480, 488, 495, 497, 498, 500, 501, 508, 516, 557, 579, 640 (9804); in force from 22 Sep 2025.

[S4] Centre Slashes GST On All Drones To 5%, Civil Aviation Minister Ram Mohan Naidu Says Reform To Boost Ecosystem — Free Press Journal — https://www.freepressjournal.in/business/centre-slashes-gst-on-all-drones-to-5-civil-aviation-minister-ram-mohan-naidu-says-reform-to-boost-ecosystem
     Published/updated: 2025-09-10 (updated) · Accessed: 2026-11-15 · Tier: B
     Supports: the Minister spoke on Tuesday 9 Sep 2025; earlier 18% for drones with integrated cameras and 28% for drones classified for personal use; no effective date given.

[S5] Centre Rationalises Drone Taxation: Uniform 5% GST, IGST & Customs Duty Relief For Flight Simulators — LiveLaw — https://www.livelaw.in/tax-cases/centre-rationalises-drone-taxation-uniform-5-gst-igst-customs-duty-relief-for-flight-simulators-312207
     Published/updated: 2025-12-05 · Accessed: 2026-11-15 · Tier: B
     Supports: drones previously faced "multiple GST slabs 5%, 18% and 28%"; Notification 37/2025-Cus. exempts flight motion simulators only for defence importers.

[S6] Tariff rate on all dutiable goods imported for personal use to be reduced from 20% to 10% — Press Information Bureau (Ministry of Finance) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2221439&reg=3&lang=1
     Published/updated: 2026-02-01 · Accessed: 2026-11-15 · Tier: A
     Supports: Budget proposes reducing the tariff on dutiable personal-use imports from 20% to 10%; baggage provisions revised with enhanced allowances.

[S7] Customs duty rate changes — Annexure I to the Joint Secretary (TRU-I) letter, Union Budget 2026-27 — Department of Revenue (indiabudget.gov.in) — https://www.indiabudget.gov.in/doc/cen/dojstru1.pdf
     Published/updated: 2026-02-01 · Accessed: 2026-11-15 · Tier: A
     Supports: "The tariff rate is being reduced from 20% to 10% on all dutiable goods, imported for personal use under heading 9804… from the 1st of April, 2026"; SWS on all 9804 goods from 1 Apr 2026; Baggage Rules 2026 effective midnight of 2 Feb 2026; notification 45/2025-Customs of 24 Oct 2025 referenced.

[S8] The Finance Bill, 2026 (clause 136 and the Third Schedule) — Ministry of Finance (indiabudget.gov.in) — https://www.indiabudget.gov.in/doc/Finance_Bill.pdf
     Published/updated: 2026-02-01 · Accessed: 2026-11-15 · Tier: A
     Supports: from 1 Apr 2026 the First Schedule is amended per the Third Schedule, which substitutes "10%" against all tariff items of heading 9804.

[S9] Finance Act 2026 Receives Assent of the President — Taxmann — https://www.taxmann.com/post/blog/finance-act-receives-assent-of-the-president/
     Published/updated: 2026-04-01 (updated 2026-09-01) · Accessed: 2026-11-15 · Tier: B
     Supports: assent on 30 March 2026; "No. 4 of 2026, dated 30-03-2026".

[S10] Parliament approves Finance Bill 2026, Appropriation Bill 2026 — All India Radio News (newsonair.gov.in) — https://www.newsonair.gov.in/parliament-approves-finance-bill-2026-appropriation-bill-2026
     Published/updated: 2026-03-27 · Accessed: 2026-11-15 · Tier: B
     Supports: the Rajya Sabha returned the Finance Bill on 27 Mar 2026 after the Lok Sabha passed it.

[S11] FAQs on Imports through Postal mode — Office of the Commissioner of Customs (Airport), Chennai — Postal Appraising Department — https://chennaicustoms.gov.in/wp-content/uploads/2025/10/FAQs-on-Import-through-Postal-Mode.pdf
     Published/updated: 2025-10 (upload folder; ref. ARPT/PAD/GENC/48/2025) · Accessed: 2026-11-15 · Tier: A
     Supports: 9804 purchases at BCD 10% + SWS 10% of BCD + IGST 18% of (X+BCD+SWS) = 30.98% of CIF; gifts 20% + IGST 18% = 41.6%; gifts prohibited except life-saving drugs and rakhi; postal duty ≤ ₹1,000 exempt (S. No. 610 of 50/2017); KYC documents; refusal leads to re-export.

[S12] FAQ – Import of Gifts and Personal Imports through Courier — Chennai Customs — https://chennaicustoms.gov.in/wp-content/uploads/2025/10/Faq.pdf
     Published/updated: 2025 (shows pre-22-Sep-2025 IGST) · Accessed: 2026-11-15 · Tier: A
     Supports: concessional 9804 duty under S. No. 608 of 50/2017: 10% + 1% + IGST 28% = 42.08%; gifts 53.60%; other charges are "custodian handling charges" and courier charges that vary by operator.

[S13] ITC(HS) Section XVII, Notes (Chapter 86 file) — Directorate General of Commercial Intelligence and Statistics, Kolkata — https://www.dgciskol.gov.in/Writereaddata/Downloads/CHP_86.pdf
     Published/updated: undated (older edition) · Accessed: 2026-11-15 · Tier: A
     Supports: Note 2: "parts and accessories" do not apply to "(f) Electrical machinery or equipment (Chapter 85)", articles of Chapter 90, or general-use plastic parts.

[S14] Reserve Bank of India home page — exchange rates (FBIL reference rates) — https://www.rbi.org.in/
     Published/updated: 2026-11-13 rates (site updated 2026-11-14) · Accessed: 2026-11-15 · Tier: A
     Supports: INR/1 USD 94.1997 and INR/1 GBP 124.6140 "as at 1.00 pm of November 13, 2026" (Source: FBIL).

[S15] Euro foreign exchange reference rates (daily XML and full history CSV) — European Central Bank — https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml ; https://www.ecb.europa.eu/stats/eurofxref/eurofxref-hist.zip
     Published/updated: 2026-11-13 · Accessed: 2026-11-15 · Tier: A
     Supports: EUR/USD 1.1052 and EUR/INR 104.1575 on 13 Nov 2026 (USD/INR 94.24); historical cross rates 84.46 (14 Nov 2024) to 96.33 (1 Oct 2026).

[S16] Most Important Terms and Conditions — SBI Cards and Payment Services — https://www.sbicard.com/en/most-important-terms-and-conditions.page
     Published/updated: current (mentions changes from 1 Dec 2026) · Accessed: 2026-11-15 · Tier: A (issuer's own fees)
     Supports: Foreign Currency Transaction Fee 3.5% (most cards; 3%, 2.5%, 1.99% variants), applied on the network's INR amount, not reversed on refunds; DCC fee 3.5% on INR transactions ≥ ₹1,000 at overseas-registered merchants; ₹90 tax on a ₹500 fee (18%).

[S17] Customs Services — DHL Express India — https://mydhl.express.dhl/in/en/ship/customs-services.html
     Published/updated: current (read 2026-11-15) · Accessed: 2026-11-15 · Tier: A (carrier's own fees)
     Supports: Duty Tax Processing "INR 1,100 or 2.0% of fiscal charges, if higher"; Clearance Processing INR 1,000; Bonded Storage INR 500 + INR 30/kg; Temporary Import Export INR 4,500; Export Declaration INR 3,000; Post Clearance Modification INR 2,500.

[S18] Optional Services — DHL Express India — https://mydhl.express.dhl/in/en/ship/optional-services.html
     Published/updated: current · Accessed: 2026-11-15 · Tier: A
     Supports: administrative charge for processing import duties for non-account customers, INR 1,100 or 2% (higher); Duty Tax Paid billing INR 2,500 or 2%.

[S19] Surcharges — DHL Express India — https://mydhl.express.dhl/in/en/ship/surcharges.html
     Published/updated: fuel table updated 2026-07-20 with weekly values to 29 Nov 2026 · Accessed: 2026-11-15 · Tier: A
     Supports: fuel surcharge 50.00% (9–15 and 16–22 Nov 2026); lithium batteries with equipment INR 1,000; full dangerous goods INR 10,000; remote area INR 2,500 or INR 50/kg.

[S20] Shipping Policy — BETAFPV — https://betafpv.com/pages/shipping-policy (also https://betafpv.com/policies/shipping-policy)
     Published/updated: current · Accessed: 2026-11-15 · Tier: A (seller's own policy)
     Supports: free standard shipping at $99.99+, $5/$10 below; expedited via DHL/FedEx 5–10 days; India listed under "Batteries Restricted"; customers pay duties; no refund if returned for unpaid import fees; India requires Aadhaar/PAN/KYC.

[S21] Refund policy — RadioMaster — https://radiomasterrc.com/policies/refund-policy
     Published/updated: current · Accessed: 2026-11-15 · Tier: A (seller's own policy)
     Supports: returns within 7 days; except manufacturer defects, customers cover return costs "including… shipping and customs fees"; 20% restocking fee; exchanges at the customer's shipping cost.

[S22] The Cheapest 5″ FPV Drone Build in 2026 – The $100 Budget Build Is No More — Oscar Liang — https://oscarliang.com/cheapest-fpv-drone-build/
     Published/updated: 2026-10-06 (changelog "Oct 2026 – Updated parts and links") · Accessed: 2026-11-15 · Tier: B
     Supports: cheapest list $170.66; about $100 two years earlier; $250 build $256.16; radio/goggles/charger about $185; Vapor X5 BNF $236.99; author reply (21 Aug 2025) on price rises from "tariff and supply chain disruptions"; prices exclude import tax and delivery.

[S23] TujoRC product pages and store API (prices "inc GST") — TujoRC — https://tujorc.com/ (product URLs in §4.1)
     Published/updated: live prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: B (₹ price and availability only)
     Supports: ₹ prices and stock for B02–B08, B10–B14, B16–B20, B23, B25, B27–B29, B31.

[S24] FPV Guru product pages and store API (prices "Incl. GST") — FPV Guru — https://fpvguru.in/ (product URLs in §4.1)
     Published/updated: live prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: B
     Supports: ₹ prices and stock for B04, B05, B10, B11, B14, B19, B20, B28, B30, B32, B33.

[S25] Indian Robo Store product and category pages — Indian Robo Store — https://indianrobostore.com/product/radiomaster-pocket-24ghz-elrs-radio-controller-m2-for-fpv-drones-and-rc-charcoal ; https://indianrobostore.com/category/brushless-motors
     Published/updated: live data read 2026-11-15 · Accessed: 2026-11-15 · Tier: B
     Supports: Pocket ₹7,504 (MRP ₹13,539), GST field 5%, quantity 117, "Inclusive of GST"; catalogue GST fields of 5% on FCs, ESCs, motors, props, frames and FPV cameras and 18% on chargers, batteries, connectors, servos and carbon tubes.

[S26] Flipkart product pages (JSON-LD offers) — Flipkart — URLs in §4.1 (B22, B24)
     Published/updated: live prices read 2026-11-15 · Accessed: 2026-11-15 · Tier: B
     Supports: SanDisk Extreme A2 128 GB ₹2,000; GoPro HERO13 Black ₹37,990; DJI Osmo Action 5 Pro Standard Combo ₹35,990; in stock.

[S27] Robocraze store search and product page — Robocraze — https://robocraze.com/products/original-mastech-mas830l-digital-pocket-multimeter-with-probes
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: Mastech MS830L ₹840; "Incl. GST (No Hidden Charges)".

[S28] Quartz Components product page — Quartz Components — https://quartzcomponents.com/products/uni-t-ut33d-digital-palm-size-multi-meter
     Published/updated: live · Accessed: 2026-11-15 · Tier: B
     Supports: UNI-T UT33D+ Rs. 834 (GST treatment not stated).

[S29] BETAFPV official store — store search API (https://betafpv.com/search/suggest.json) and Air65 II variant data — BETAFPV — https://betafpv.com/products/air65-ii-brushless-whoop-quadcopter
     Published/updated: live · Accessed: 2026-11-15 · Tier: A (own prices)
     Supports: Air65 II $99.99 (Freestyle, Racing) / $104.99 (Champion); 0702 motors (2026) $39.99–44.99; LAVA 1S 260 mAh ×5 $16.99; Meteor75 Pro II $99.99; Meteor75 Pro II O4 $79.99–238.99; Pavo20 Pro II $104.99–364.99; Aquila16 kit $219.99.

[S30] RadioMaster official store (product pages and store search) — RadioMaster — https://radiomasterrc.com/products/pocket-radio-controller-m2 ; https://radiomasterrc.com/products/boxer-radio-controller-m2
     Published/updated: live · Accessed: 2026-11-15 · Tier: A (own prices)
     Supports: Pocket ELRS $71.50 (CC2500 $59.99); Boxer ELRS $153.99 (CC2500 $109.99); T8L $34.99; XR1 $11.99; RP1 V2 $18.99.

[S31] Walksnail/Caddx official store — store search API — Caddx FPV — https://caddxfpv.com/search/suggest.json (queries "goggles x", "goggles L")
     Published/updated: live · Accessed: 2026-11-15 · Tier: A (own prices)
     Supports: Avatar HD Goggles X only $459; Goggles L only $199.99.

[S32] RaceDayQuads store search API (US retailer) — RaceDayQuads — https://www.racedayquads.com/search/suggest.json (queries listed in §4.1 rows; B20 product page also opened)
     Published/updated: live · Accessed: 2026-11-15 · Tier: B (price data)
     Supports: US retail prices for O4 Air Unit Pro $289, O4 Air Unit $139.99, Goggles 3 $689.99, Neo 2 Fly More Combo $429, Avata 360 Motion Fly More Combo (Goggles N3) $979, Air65 II $116.99, Pocket $71.49–84.49, Boxer $129.99–181.99, Goggles X $550.99, Goggles L $239.99, and the others in §4.1.

[S33] Steam store API, regional price overview (cc=in, cc=us) — Valve — https://store.steampowered.com/api/appdetails?appids=410340,1432320,1682970,1881200,641780&cc=in&filters=price_overview
     Published/updated: live · Accessed: 2026-11-15 · Tier: A (seller's own prices)
     Supports: Liftoff ₹899/$19.99; Liftoff Micro Drones ₹730/$15.99; Uncrashed ₹690/$14.99; TRYP FPV ₹770/$16.99; DRL Simulator ₹349/$9.99.

[S34] VelociDrone shop — VelociDrone — https://www.velocidrone.com/shop
     Published/updated: live · Accessed: 2026-11-15 · Tier: A (seller's own price)
     Supports: VelociDrone licence £16.99.

[S35] Foreign drones import restricted: boost for Make in India — Nishith Desai Associates (summary of DGFT Notification 54/2015-20, 9 Feb 2022) — https://nishithdesai.com/NewsDetails/5320
     Published/updated: 2022-02 · Accessed: 2026-11-27 · Tier: B (found by search; page not opened. The April 2026 CESTAT Mumbai order applying the notification was seen only as a search-result summary)
     Supports: import of drones in CBU/CKD/SKD form under HS 8806 prohibited, with exceptions for R&D, defence and security; drone components free to import.

## 12. Review log
| Round | Reviewer lens | Issue | Severity | Action taken |
|---|---|---|---|---|

## Fact-check log (v2, 27 Nov 2026)

Method: each claim below was checked against its cited source (passage grep) on 27 Nov 2026. Items that move over time were also checked against a current source. Not rechecked: the 33-row basket prices other than the ones listed, forex history, baggage duty.

| Claim | Verdict | What changed | Source |
|---|---|---|---|
| K1/K3: 8806 drones and 8807 parts at 5% (Sch. I S. No. 464, 465); PIB "all drones, irrespective of cameras" | confirmed | Nothing | [S3][S1] |
| K4/§4.2: 18% for motors, chargers, accumulators, radio remote control, monitors, parts of 8525–8528; 9804 at 18% (S. Nos. 474, 477, 480, 498, 500, 501, 640) | confirmed | Nothing | [S3] |
| §4.2: connectors 8536 at Sch. II S. No. 508 | corrected | S. No. 508 names only optical-fibre connectors. Rate is still 18% via the residual entry 639. Entry 516 (wire) not rechecked | [S3] |
| K6/§3.3: personal import duty 30.98% of CIF (10% + 1% + 18% IGST) | confirmed | Nothing. Same FAQ also mentions the Postal Imports Regulations 2025 | [S11] |
| K10: gifts by post prohibited except life-saving drugs and rakhi (DGFT 35/2015-20, 12 Dec 2019); KYC documents | confirmed | Nothing | [S11] |
| K9: gift duty 30.98% from 1 Apr 2026 | uncertain | Stays PROBABLE. Added that the Budget memorandum says 9804 effective rates run through concessional notifications, and the Chennai FAQ still shows 41.6% | [S11][S7] |
| K11: postal duty ≤ ₹1,000 waiver | uncertain | Still quoted in the Chennai FAQ (file dated Aug 2026). Survival under notification 45/2025 as amended not confirmed. Kept flagged | [S11] |
| K13: USD/INR | outdated | FBIL rate on 27 Nov 2026 is ₹92.9139 (was ₹94.1997 on 13 Nov). Added a note; the basket keeps the 13 Nov rate | [S14] |
| K15: SBI Card forex fee 3.5% (3%, 2.5%, 1.99% tiers) | confirmed | Fee tiers match. Page also lists new 1% fees from 1 Dec 2026 for transport over ₹30,000 and fuel over ₹50,000: not relevant to FPV | [S16] |
| K16: DCC fee on ₹ payments to overseas merchants, ≥ ₹1,000 | uncertain | Fee and tiers confirmed. The ₹1,000 minimum was not found again | [S16] |
| K17: DHL duty processing ₹1,100 or 2% | confirmed | Nothing | [S17] |
| K18: DHL fuel surcharge 50% | outdated | Now 49.25% (23–29 Nov) and 48.00% from 30 Nov. Text and table updated | [S19] |
| K19/§4.4: DHL lithium-with-equipment ₹1,000, temporary export ₹4,500, post-clearance ₹2,500, bonded storage ₹500 + ₹30/kg | confirmed | Added three fees found on the same page: customs process ₹4,500, physical inspection ₹2,000, release to broker ₹4,500 | [S17][S19] |
| K20: BetaFPV batteries restricted to India; free shipping from $99.99; Aadhaar/PAN/KYC | confirmed | Note added: BetaFPV does not block drones to India, but complete drones are prohibited by DGFT | [S20] |
| K21: RadioMaster 7-day returns, 20% restocking, buyer pays customs | confirmed | Nothing | [S21] |
| Complete drones face an import prohibition | confirmed | Source added: DGFT 54/2015-20 (Feb 2022), parts free, still applied in 2026 (search summary only) | [S35] |
| K24: cheapest 5-inch list $170.66 | confirmed | Nothing | [S22] |
| K26: Liftoff ₹899 in India vs $19.99 in US | confirmed | Nothing (live API, 27 Nov) | [S33] |
| K28: Pocket ELRS $71.50; Indian Robo Store ₹7,504 | confirmed | Prices unchanged | [S30][S25] |
| Pocket MRP ₹13,539 | uncertain | The page on 27 Nov shows a struck-through ₹7,899. Marked UNCERTAIN | [S25] |
| B05: Air65 II $99.99 (Freestyle, Racing), $104.99 Champion | confirmed | Nothing | [S29] |
| DJI O4 Air Unit Pro is still current (no successor) | confirmed (PROBABLE) | No O5 found. A 13 g O4 Wide variant came out in June 2026 and is not sold in the US. Search summaries only | DroneXL and DroneDJ, June 2026 (search summaries, not opened) |
| Baggage Rules 2026 supersede 2016 rules | confirmed | The TRU letter says so. The "2 Feb 2026" start date was not rechecked | [S7] |
