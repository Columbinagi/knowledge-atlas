## 818. EMC Test Execution

- id: `emc-test-execution`
- 主题: `t8`

### 你可能会说

> Design work covered a pile of EMC protection — how does acceptance decide whether it "passes"?

### 是什么
EMC test execution (running emission measurements and immunity trials on samples in anechoic chambers with professional equipment, per standard procedures — turning "design-side protection" into "a quantified pass/fail verdict") is the EMC chain's acceptance gate. It exists because interference is invisible; only standardized measurement's "limit lines and margins" can judge compliance, and component EMC reports are the contract language between suppliers and vehicle makers.

### 别名
EMC testing、Chamber testing、Emission/immunity test、Electromagnetic compatibility verification、EMC type test、Component EMC testing

### 正文分点
#### Principle
Two trial families: emission measurement (how loudly the sample "shouts" outward — radiated emissions scanned by antennas in an anechoic chamber; conducted emissions measured on artificial mains networks) and immunity trials (can the sample "take a hit" — radiated immunity via antenna illumination, transient immunity via pulse generators emulating vehicle transients, electrostatic discharge via ESD guns). The site matters: an anechoic chamber (absorbing material kills reflections) provides a reproducible electromagnetic environment. Process discipline: calibrate site and equipment first (the measurement system itself must be credible) → arrange the sample and harness per standard (harness length and grounding affect results — arrangement is part of the test) → sweep frequency / test point by point → record margins.

The two families judge differently: emission measurement is a "magnitude comparison" — interference is turned into dBμV or dBμV/m readings and compared frequency by frequency against the limit line, so the report's core is the curve and the margin; immunity is a "behaviour verdict" — a specified level of disturbance is applied and the sample's functions must hold, so the report's core is the functional-state record (anomaly, degradation, self-recovery, reset required).

Read the data only after aligning three conventions: units and detector type, resolution bandwidth, measurement distance. dB is a logarithmic ratio to 1 μV; peak detection reads the worst instantaneous value, quasi-peak weights by pulse repetition rate, average reads mean energy — over the same spectrum the three can differ by several to a dozen dB. A report that omits the detector leaves its numbers incomparable.

#### Site, Equipment and Arrangement
Sites come in two kinds: a fully anechoic chamber (absorbers on all six surfaces, emulating free space) and a semi-anechoic chamber (metal ground plane, emulating an open-area test site); component radiated tests mostly use the latter. The shielded enclosure blocks outside broadcast and base-station signals, and absorbers kill wall reflections (otherwise readings swing with position). Site validity rests on quiet-zone field uniformity, shielding effectiveness and background noise, all within their validity period — a raised noise floor makes small signals unmeasurable.

The instrument chain has two branches: emission side, an EMI receiver (sweep, peak/quasi-peak detection), band-appropriate antennas (loop for low-frequency magnetic field; biconical, log-periodic or horn for high-frequency electric field), an artificial mains network LISN (defines supply-terminal impedance and isolates grid noise); immunity side, signal source plus power amplifier, antenna or injection clamp, field probe with closed-loop calibration, plus pulse generators and ESD guns. Receiver, antenna factor, LISN impedance and pulse waveform each need calibration records within validity — break the calibration chain and the report is void at review.

Arrangement is part of the test. The harness is the biggest antenna: length, routing, height above the reference ground plane, coiling and end-load-box position all change common-mode current and radiated readings; the standard layout fixes these (harness about 1.5 m, height about 50 mm — indicative), so when a retest disagrees, check photos and fixtures first, not the board. Ancillary equipment goes into shielded boxes or out of the chamber, with filtered feedthroughs on wall cables; bonding-point position also steers the common-mode return path.

#### Test Item Spectrum
The emission side has two tests: radiated emissions (antennas sweep every face of the sample, worst value kept) and conducted emissions (supply-terminal voltage method primarily, harness current-probe method as a complement — a low terminal voltage does not mean a low harness common-mode current). The immunity side has more: radiated immunity (set field strength, face by face and polarization by polarization to find the most sensitive direction), bulk current injection BCI (an injection clamp drives common-mode current onto the harness), transient immunity (specified pulses on supply and signal lines, see [[automotive-transients]]), electrostatic discharge (contact and air, see [[esd-immunity]]), and low-frequency magnetic-field immunity.

Which items apply is not "run the whole set" but a cut from the vehicle maker's technical requirements by mounting position, supply arrangement and functional criticality: parts near antennas and body panels need radiated tests, long-harness parts need conducted and BCI, user-touchable surfaces need ESD, parts next to high-current loops need magnetic-field tests. Get the item list wrong and even perfect measurements miss the real risk.

#### Key Parameters and Typical Magnitudes
Exact bands, limits and test levels vary with the vehicle maker's requirements and the standard revision — always follow the latest document; what follows is only an order-of-magnitude picture (indicative):
- Bands: component radiated emissions roughly 150 kHz–2.5 GHz, conducted roughly 150 kHz–108 MHz (indicative).
- Distance and units: component-level radiated tests commonly use 1 m, vehicle level 3 m or 10 m; conducted in dBμV, radiated in dBμV/m, with limits stepped by band.
- Margin: vehicle-maker requirements often call for about 6 dB of design margin (indicative) — pre-scan to see how much is left at the worst frequency.
- Immunity: field strength is graded by functional criticality, tens of V/m for ordinary parts and higher for safety-related ones; BCI currents of tens of mA; ESD from a few kV to tens of kV (indicative).
- Time: sweep and immunity dwell are counted in seconds, but one full component EMC campaign runs in hours — reserve chamber time when planning.

#### Test Flow and Report Basis
The flow runs plan → freeze → pre-scan → formal run → review: cut the item list by position and function, freeze the sample state (software version, configuration, production lot, harness), pre-scan to find the worst arrangement and worst frequencies and learn the margins, then measure formally (multiple faces, polarizations, max-hold) and review the data. Immunity criteria must be fixed in the plan — which functional degradation is allowed, whether self-recovery is required, how a reset is recorded; criteria explained afterwards make the report meaningless.

A report earns trust by being reproducible: sample version, arrangement photos, equipment and calibration, limit source, curves and margins, anomalies and verdicts — miss one and the review raises a flag.

#### What it does
Compliance verdicts (margin against limit lines — the quantified "pass or not"), design feedback (the spectrum of failing frequencies points at the interference source — targets for layout and filtering improvements, see [[pcb-layout-emc]] [[emi-filtering]]), and vehicle-maker acceptance (component EMC reports are contract deliverables).

Reports are also change-management evidence: only under the same limits, arrangement and criteria do supplier and vehicle maker share one definition of "pass"; material, board-fab, software and harness-routing changes in production need an EMC delta assessment or retest — emissions and immunity are both sensitive to parasitics and arrangement, and "electrically equivalent" often is not.

#### Key metrics or failure modes
Four anchors: site and equipment validity (expired calibration or site anomalies — the whole report voids), arrangement consistency (harness layout off-standard — results incomparable, retests disagree), margin recording (how many dB under the line — the language of design iteration and model comparison), and the diagnostic path after failure (failing frequency → spectral signature → locate the source). Typical failure scene: "the same board differs 6 dB between two chamber runs" — different harness arrangements (arrangement is a variable, not a constant). "Radiated exceedances concentrated at switching-frequency harmonics" — the harmonic fingerprint of a DC-DC or clock source, pointing at source treatment.

The test itself needs credibility criteria: is the noise floor far enough below the limits, are site validation and calibration current, does the arrangement match the first run, does the sample match production? If any fails, the data is for internal reference only and cannot support a compliance statement.

Separate false failures from false passes: ancillary-equipment interference, poor connector contact, a wrongly recorded antenna factor, inconsistent detector settings can make a good sample "fail"; loose immunity criteria, a noise floor that drowns real emissions, or testing a single face and polarization can produce a "false pass". False failures waste rework, false passes carry risk onto the vehicle — the latter is costlier. Exceedances follow a fixed order: recheck arrangement, cabling, calibration and noise floor, repeat to confirm repeatability, then locate the source with near-field probes, and after the fix pre-scan first and run the formal retest second.

#### When not to use it
Whole-vehicle road-level assessment outside the lab (a separate vehicle EMC system); reliability-life trials (thermal cycling and the like belong to reliability testing, see [[reliability-testing]]); this card covers the quantified acceptance execution of EMC. Design-side choices belong to [[emc-overview]], [[emi-filtering]], [[shielding-design]] and [[pcb-layout-emc]]; transient mechanisms to [[automotive-transients]], system-level ESD to [[esd-immunity]], manufacturing ESD control to [[esd-manufacturing-control]]; whole-vehicle EMC certification belongs to the nev atlas.

#### Boundary: how far this card goes
This card covers execution only: how to cut the item list, how to confirm site and equipment validity, how to arrange the sample and harness, how to read the data, what makes a report credible, and in what order to investigate an exceedance.

It does not cover design methods (layout, filtering and shielding each have their own cards), nor clause-by-clause standard interpretation (limits and test levels change with the standard revision and vehicle-maker requirements — follow the latest document), nor the whole-vehicle certification system; specific limit disputes go back to the test plan and the requirements document.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Two EMC trial families: emission measurement (chamber antenna sweeps) and immunity (illumination, pulses, ESD); site calibration and harness-arrangement consistency flagged as the two disciplines">
  <text x="200" y="15" font-size="12" fill="var(--text-2)" text-anchor="middle">EMC acceptance: emissions and immunity</text>
  <rect x="4" y="24" width="190" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
  <text x="99" y="39" font-size="12" fill="var(--text-2)" text-anchor="middle">Emissions: how loud it shouts</text>
  <text x="99" y="53" font-size="12" fill="var(--text-2)" text-anchor="middle">chamber antenna</text>
  <text x="99" y="67" font-size="12" fill="var(--text-2)" text-anchor="middle">sweeps · conducted</text>
  <text x="99" y="81" font-size="12" fill="var(--text-2)" text-anchor="middle">margin against the limit line</text>
  <rect x="202" y="24" width="190" height="64" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
  <text x="297" y="39" font-size="12" fill="var(--text-2)" text-anchor="middle">Immunity: taking the hit</text>
  <text x="297" y="53" font-size="12" fill="var(--text-2)" text-anchor="middle">illumination · vehicle</text>
  <text x="297" y="67" font-size="12" fill="var(--text-2)" text-anchor="middle">transient pulses</text>
  <text x="297" y="81" font-size="12" fill="var(--text-2)" text-anchor="middle">ESD discharge</text>
  <rect x="4" y="90" width="190" height="64" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="99" y="105" font-size="12" fill="var(--text-2)" text-anchor="middle">Discipline one:</text>
  <text x="99" y="119" font-size="12" fill="var(--text-2)" text-anchor="middle">site calibration</text>
  <text x="99" y="133" font-size="12" fill="var(--text-2)" text-anchor="middle">expired calibration</text>
  <text x="99" y="147" font-size="12" fill="var(--text-2)" text-anchor="middle">→ report voids</text>
  <rect x="202" y="90" width="190" height="64" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="297" y="105" font-size="12" fill="var(--text-2)" text-anchor="middle">Discipline two:</text>
  <text x="297" y="119" font-size="12" fill="var(--text-2)" text-anchor="middle">harness consistency</text>
  <text x="297" y="133" font-size="12" fill="var(--text-2)" text-anchor="middle">arrangement is a variable</text>
  <text x="297" y="147" font-size="12" fill="var(--text-2)" text-anchor="middle">→ incomparable</text>
  <rect x="34" y="158" width="332" height="36" rx="6" fill="var(--surface)" stroke="var(--border)"/>
  <text x="200" y="173" font-size="12" fill="var(--text-2)" text-anchor="middle">Failure diagnosis: harmonic fingerprints</text>
  <text x="200" y="187" font-size="12" fill="var(--text-2)" text-anchor="middle">→ switching and clock sources</text>
  <text x="200" y="205" font-size="12" fill="var(--text-2)" text-anchor="middle">the anechoic chamber (absorbers)</text>
  <text x="200" y="219" font-size="12" fill="var(--text-2)" text-anchor="middle">provides a reproducible environment</text>
</svg>
```

### 一句话
EMC execution turns design protection into quantified margins via "emission measurement plus immunity trials" — site calibration and harness-arrangement consistency are the two disciplines that keep a report credible.

### 使用场景
**什么时候用**
- Sample EMC acceptance and corrective iteration
- Locating interference sources behind "failing frequency points" (spectral fingerprints)
- Component EMC reports delivered to vehicle makers
- New-project test planning and item-list tailoring
- Chamber repeatability governance (same board, 6 dB apart)

**什么时候不用**
- Thermal/vibration life trials — environmental testing
- Choosing protection means in design — the layout/filter/shielding cards
- Whole-vehicle certification and road assessment — the vehicle atlas
- Manufacturing ESD control — the ESD-control card

### 主线位置
当前: 4
标题: Electronics manufacturing chain: bare board to delivery
说明: EMC execution is the electromagnetic acceptance gate of "system verification"

1. Incoming & substrates —— PCB and components at the gate
2. Placement & soldering —— SMT, reflow, through-hole
3. Inspection & screening —— AOI, ICT, X-ray, burn-in
4. System verification —— functional, HIL, EMC
5. Delivery & ramp-up —— traceability, yield, NPI

### 容易混淆
- vs **EMC testing versus EMC design**：testing is the "acceptance gate" (quantifying pass or not), design is the "protection craft" (layout/filter/shielding) — inspection versus construction.
- vs **Radiated versus conducted emissions**：radiated "propagates through air", conducted "along supply and signal lines" — two propagation paths, two measurement ports.
- vs **Margin versus limit**：the limit is "the standard's red line", the margin is "how many dB remain to it" — iterate on margins, not merely on crossing.
- vs **Peak versus quasi-peak detection**：peak reads the worst instantaneous value, quasi-peak weights by pulse repetition rate — over one spectrum the two can differ by several dB, so align detectors before comparing numbers.

### 选择题
A board passes the chamber the first time; a retest shows radiated emissions about 6 dB higher. Site and equipment calibrations are valid both times. The likeliest variable?
- A. A different harness arrangement — arrangement is part of the test; off-standard layouts make results incomparable
- B. Thinner hole copper at the board fab
- C. A changed paste lot
- D. A trivial software comment change
答案: A
解析: "Same board, large delta, credible site and equipment" — suspect arrangement consistency first; harness length, routing and grounding are explicitly standard items, and manufacturing factors (B/C) shift spectra far less than the arrangement variable.

### 接下来学什么
- [[emi-filtering]] —— port treatment after exceedances
- [[common-differential-mode]] —— the mechanism base of interference paths
- [[emc-overview]] —— the design-side framework
- [[automotive-transients]] —— the mechanism base of transient immunity
- [[esd-immunity]] —— the system side of ESD immunity

### 来源
- Automotive EMC test standard application guide (name reference)
- Anechoic chamber measurement textbook (name reference)
