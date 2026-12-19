## 732. Field Failure Analysis

- id: `field-failure-analysis`
- 主题: `t7`

### 你可能会说

> A failed unit comes back from the field — how does the "autopsy" produce value?

### 是什么
Field failure analysis (the systematic dissection of market-returned failed units — the full flow of failure reproduction, non-destructive inspection, localization, mechanism confirmation and root-cause assignment) is the reliability loop's "hard-evidence stage". The problem it solves: field failures are "real failures under real conditions", more precious than any test; only by interrogating the failed unit for the truth can the improvement loop close (design, process, suppliers). It answers not only "why it broke" but also "why it was not caught".

### 别名
Failure analysis、FA、Warranty-failure dissection、8D (process context, name reference)

### 正文分点
#### Principle: four stages, each one spending evidence
The four-stage progression: ① information preservation (at intake, log VIN, mileage, fault codes and freeze frames, environment and operating conditions, repair history; photograph and video before teardown and record appearance and continuity; seal against ESD and moisture); ② non-destructive inspection (appearance, X-ray, CT, ultrasonic scanning — internal cracks, voids and delamination confirmed first; do not tear down unless necessary); ③ localization (electrically locate the failure point — IV-curve comparison to flag abnormal pins, partition isolation to narrow the range, thermal imaging to find abnormal hot spots); ④ destructive dissection and mechanism confirmation (decapping, cross-sectioning, dye penetrant, microscopy, composition analysis — confirming the mechanism, see [[chip-failure-mechanisms]]).

The order cannot be reversed, because every stage spends evidence: dissection is irreversible, and destroying the "only witness" leaves the mechanism forever at speculation. Root cause has three layers: failure mechanism (the physical process) → trigger condition (which stress, at what time) → responsible stage (design/process/device/use). A mature analysis answers a fourth question — the escape point: why was this failure not caught in plant test, end-of-line inspection, or incoming inspection? That question points at test coverage and process control, and is the entry point for turning one case into a system improvement.

Intermittent soft failures must be handled separately: "teardown finds nothing abnormal" is not an analysis failure but a hint that the failure is triggered by contact, cold solder, timing, or interference — belonging to the "only appears when the stimulus is right" class. In that case design a reproduction plan first — apply excitation according to the suspected stress (thermal cycling, vibration, harness flexing, interference injection), continuously monitor current, voltage and bus messages, and localize only after catching the fault in the act. Reproduction takes priority over dissection, because dissection destroys the "living evidence" that should have been used for reproduction.

#### Why field failures are the most precious, and the least clean
A test is a compressed, simplified interrogation of real conditions; a field failure is the final judge after all stresses have stacked: temperature, humidity, vibration, voltage transients, salt fog, assembly tolerances and batch variation acting together, over a time scale of years. Many failures appear only under the "long-tail combination" — combined stresses a test cannot cover, occasional transients and chronic degradation stacked together — and that is exactly the information only the field provides.

But field samples are never a clean random sample: the return rate is shaped by warranty policy, customer willingness to complain, service diagnostic capability and parts-replacement strategy — "many returns" does not mean "many failures"; before teardown a failed unit may have been repeatedly powered, swapped and disassembled, and vehicle history data is often incomplete. Conclusions must therefore carry a confidence level (confirmed / highly likely / suspected), and batch judgments must combine the population in service, production date codes and a failure-rate baseline; a handful of returns must not be extrapolated to the whole market.

#### What it delivers
Input to the improvement loop (mechanisms feeding back into design and process), responsibility adjudication (an objective basis for supplier versus in-house), batch-risk assessment (single case or batch-wide), and FMEA list updates (new mechanisms entering the list, see [[fmea-fta]]).

Dissection yields five outputs: corrections to design rules and derating bases, process and supply-chain corrective actions, test and diagnostic reinforcement (new test cases, end-of-line inspection items, service diagnostic strategy), the decision basis for batch and field actions, and the attribution of quality cost. Responsibility adjudication is a technical conclusion, not a commercial one — the analysis provides the evidence of "which stage should have prevented it"; whether to pay is decided by commercial and contract terms.

#### Key metrics or failure modes
Four anchors: sample representativeness (single case versus batch — sampling and reproduction decide the characterization), process discipline (non-destructive before destructive, record before teardown), mechanism hard evidence (microscopic proof — not guessing), and loop tracking (root cause to measure to verification). Typical failure phenomenon: "teardown finds nothing abnormal" — the failure is an intermittent soft failure (such as a contact type), where non-destructive reproduction (excitation + monitoring) works better than direct dissection — "reproduction before dissection".

Quantitative measures come in three classes: failure rate (the industry commonly uses warranty metrics such as faults per thousand vehicles; denominators and statistical windows differ by company, so they cannot be compared directly); failure distribution (the "bathtub curve" shape of early, random and wear-out failures — early failures point at manufacturing and incoming material, wear-out points at design and margin); batch character (the same failure mode appearing concentrated, on the same line or production date code, with a failure rate above baseline).

Two other typical phenomena: "replace the part and it works, cause unknown" — repair without analysis consumes the failed unit and abandons the only evidence; field "no fault found (NFF, a failure that cannot be reproduced at repair)" — it does not mean "not broken" but that diagnostics cannot catch it, often a clue to an intermittent failure or a stress that was never reproduced.

#### Process and discipline: from intake to closure
Engineering practice usually places failure analysis in the root-cause step of 8D (Eight Disciplines): from describing the problem to root-cause analysis, correction and verification. Failure analysis is the evidence source for the root-cause step (D4) — it turns "we think the cause is such-and-such" into "a mechanism supported by microscopic morphology and electrical data". Skipping containment and dissecting directly is a common error: isolating the batch and tightening inspection stops the bleeding first; it does not mean the root cause is clear.

The full process compresses into five steps: intake and preservation → reproduction plan design → non-destructive inspection and localization → destructive dissection and mechanism confirmation → report, review and closure. The deliverables in order are the intake record and evidence list, the reproduction phenomenon record, the non-destructive maps, the cross-section and composition evidence, and a closure report with evidence grades. The report must state clearly "what was confirmed, what was ruled out, what evidence is still missing".

Two decision points test discipline most: first, deterministic damage (obvious burning, mechanical fracture, liquid-ingress corrosion) may be dissected directly, whereas intermittent, soft and temperature-drift cases must be reproduced first; second, once the evidence closes the mechanism, stop — keep the sample and cross-sections for reference; independent review (a different person, blind samples, recomputed evidence chain) is the last gate before closure.

#### Common failure mechanisms and criteria
Solder joints and interconnects are the most frequent failure point in electronics. Under thermal cycling, the device and PCB have mismatched coefficients of thermal expansion, so the solder joint takes shear strain and accumulates microcracks along grain boundaries until it cracks; per Coffin–Manson-type empirical relations, joint life scales roughly as an inverse power of the thermal-cycle amplitude (an exponent of order 2, indicative). Superimposed vibration then extends the crack along the pad interface, and the field symptom is often "normal when cold, intermittent when hot". The criteria are morphological: X-ray for voids and cracks, dye penetrant for the crack path, cross-sectioning for whether the interface is penetrated.

Electrochemical failures share a common recipe of "moisture + bias + contamination": flux residue or ionic contamination absorbs moisture, forms an electrolytic path between adjacent conductors, and grows dendrites or conductive anodic filaments (CAF), showing a slow insulation-resistance drop followed by a sudden short; the criteria are insulation-resistance testing, microscopic morphology and composition analysis (EDS), with cleanliness and conformal coating as the main defenses (see [[corrosion-protection]], [[conformal-coating]]). Overstress failures (ESD and EOS, i.e., electrostatic discharge and electrical overstress) leave melt craters, oxide breakdown or junction shorts; the hard part is separating "a device that was already defective" from "damage by an external transient", which requires judging against the vehicle's transient environment and port protection (see [[esd-immunity]], [[automotive-transients]]).

Contact failures concentrate in connectors and terminals: fretting wear wears through the plating, the base metal oxidizes, contact resistance steps up, and the field symptom is "vibration-related, on and off"; the criteria are contact-resistance sequence testing and wear-debris morphology (see [[connector-technology]]). Degradation failures show as parameter drift: dried-out aluminum electrolytic capacitors raise ESR and lower capacitance (experience: life roughly halves for every 10°C rise, indicative). Moisture-sensitivity failures are plastic-encapsulated devices that absorb moisture and then crack or delaminate under reflow thermal shock, judged by scanning acoustic microscopy (SAT). Mechanism confirmation requires three mutually supporting classes of evidence: morphology, composition and electrical behavior.

#### When not to use it
User misuse and accidental damage (crash, liquid ingress) — those are usage problems; failure analysis governs "product-own failures", so rule out external causes first; casual teardown without an evidence chain — that destroys evidence; failures at the design-verification stage — go back to design review and test analysis; commercial claims before the technical conclusion — talking money before the cause is settled bends the analysis toward a position. Also, when samples are few and the failure has not been reproduced, do not extrapolate a single-unit conclusion into a batch conclusion.

#### Boundary statement
This card covers only the analysis process for market returns, root-cause layering, mechanism criteria and closure discipline. Device-level failure physics belongs to [[chip-failure-mechanisms]]; proactive risk methods belong to [[fmea-fta]]; reliability metrics and testing belong to [[reliability-overview]], [[reliability-testing]]; the real stress spectrum belongs to [[mission-profile]]; the improvement loop belongs to [[quality-loop]]; EMC mechanisms and test execution belong to [[emc-overview]], [[emc-test-execution]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Four-stage progression: information preservation (photograph first) → non-destructive inspection (X-ray/acoustic) → electrical localization (IV curves) → dissection confirmation (cross-section microscopy); root cause in three layers of mechanism → trigger → assignment, reproduction before dissection">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">Failure analysis: the discipline of the autopsy</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="24" y="46" width="88" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="68" y="64" text-anchor="middle">① preserve</text>
    <text font-size="12" x="72.6" y="80" text-anchor="middle">record before teardown</text>
    <rect x="120" y="46" width="88" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="164" y="64" text-anchor="middle">② non-destructive</text>
    <text font-size="12" x="164" y="94" text-anchor="middle">X-ray/acoustic</text>
    <rect x="216" y="46" width="88" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="260" y="64" text-anchor="middle">③ localize</text>
    <text font-size="12" x="260" y="80" text-anchor="middle">IV curves</text>
    <rect x="312" y="46" width="72" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="348" y="64" text-anchor="middle">④ dissect</text>
    <text font-size="12" x="348" y="80" text-anchor="middle">sections</text>
  </g>
  <path d="M 112 68 h 8 M 208 68 h 8 M 304 68 h 8" stroke="var(--gray-4)"/>
  <rect x="80" y="108" width="240" height="34" rx="6" fill="var(--surface)" stroke="var(--brand)"/>
  <text x="200" y="124" font-size="12" fill="var(--text-2)" text-anchor="middle">root cause layers: mechanism → trigger → assignment</text>
  <text x="200" y="138" font-size="12" fill="var(--text-2)" text-anchor="middle">microscopic evidence, never guessing</text>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="160" width="170" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="181.5" y="177" text-anchor="middle">intermittent soft failures: reproduce before dissecting</text>
    <rect x="214" y="160" width="160" height="26" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="294" y="163" text-anchor="middle">new mechanisms back into FMEA</text>
  </g>
  <text x="264" y="208" font-size="12" fill="var(--text-2)" text-anchor="middle">field failures are the costliest teachers — interrogate them to earn the tuition</text>
</svg>
```

### 一句话
Field failure analysis progresses "preserve → non-destructive → localize → dissect", nailing "mechanism, trigger, assignment" in hard evidence, and answers "why it was not caught"; intermittent soft failures reproduce before dissecting.

### 使用场景
**什么时候用**
- Attribution and responsibility of market-returned failures
- Batch-risk assessment (single case vs batch-wide)
- Backfilling new mechanisms into the FMEA list and correcting design rules
- Early-failure monitoring after a new supplier or process is introduced

**什么时候不用**
- User misuse and accident damage — exclude external causes first
- Casual teardown without an "interrogate the truth" process — destroys evidence
- Failures at the design-verification stage — back to design review and test analysis
- Claims before responsibility is settled — commercial pressure distorts technical conclusions

### 主线位置
当前: 5
标题: EMC and reliability chain: disturbance to quality loop
说明: Failure analysis is the reliability-loop stage's hard-evidence stage

1. Disturbance and stress sources —— switching noise and transients
2. Coupling paths —— common mode, radiation, harness
3. Suppression design —— filtering, shielding, layout
4. Test verification —— emissions/immunity and accelerated testing
5. Reliability loop —— derating, analysis, warranty

### 容易混淆
- vs **Failure analysis versus fault diagnosis**：diagnosis locates "module/part" on the vehicle (repair-oriented); analysis dissects "to mechanism" in the lab (improvement-oriented) — depth and purpose differ.
- vs **Mechanism versus assignment**：mechanism is the "physical process" (electromigration/solder fatigue); assignment is "which stage should have prevented it" (design/process/device) — both layers must answer.
- vs **Reproduction versus dissection**：intermittent failures first "reproduce + monitor" (preserving evidence); deterministic damage may "dissect directly" — order follows the failure nature; reversing it destroys evidence.
- vs **Field failure analysis versus reliability testing**：testing "actively hunts problems" with preset stresses; analysis "passively back-inferences the mechanism" from field evidence — passing on the bench does not mean no field problem.

### 选择题
A failed unit shows "intermittent communication faults; the repair bench finds everything normal". The soundest analysis strategy?
- A. Directly decap and cross-section
- B. Reproduce first — build an excitation and continuous monitoring to recreate the intermittent fault, capture it in the act, then localize; avoid blind dissection that destroys "living evidence"
- C. Classify as chance and archive
- D. Replace the whole module
答案: B
解析: Intermittent soft failures "test normal" mean routine methods cannot catch them — reproduction plus monitoring is the only way to "catch it in the act"; blind dissection (A) destroys the intermittent evidence.

### 接下来学什么
- [[chip-failure-mechanisms]] —— the physical basis of mechanism confirmation
- [[fmea-fta]] —— the list entry for new mechanisms
- [[quality-loop]] —— the analysis conclusion entering the improvement loop
- [[reliability-overview]] —— the vocabulary of failure rate and life distribution
- [[mission-profile]] —— where the field stress spectrum comes from

### 来源
- Failure-analysis laboratory methods textbook (name reference)
- 8D problem-solving process guide (name reference)
