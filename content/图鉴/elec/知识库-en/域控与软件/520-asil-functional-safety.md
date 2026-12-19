## 520. Functional Safety & ASIL

- id: `asil-functional-safety`
- 主题: `t5`

### 你可能会说

> "This function is ASIL D" — what exactly does that sentence constrain?

### 是什么
Functional safety (the development system defined by ISO 26262, the road-vehicle functional-safety standard, name reference) with ASIL (Automotive Safety Integrity Level — the QM/ABCD risk grading) answers: how much harm can a function's failure cause, and correspondingly how rigorous must development be. It exists because "safety" cannot be claimed by feel — it must be graded by risk, developed by standard process, and evidenced by verifiable proof.

To put it more precisely, ASIL is not a reliability class or a marketing label but "the development rigour assigned to a function according to the consequences of its failure" — once the grade is set, architecture, verification, documentation and review intensity must all follow it, and you must be able to prove they were actually carried out.

### 别名
Functional safety、ASIL grading、ISO 26262 (name reference context)、Safety integrity levels

### 正文分点
#### Principle
The three-step grading: hazard analysis and risk assessment (HARA — each failure scenario scored on severity S, exposure E, controllability C) → combination yields the ASIL class (QM/ABCD) → the class sets development constraints (architecture requirements, verification intensity, documentation and process). ASIL's essence: "greater risk, stricter discipline" — ASIL D demands the strictest processes and fullest evidence chain, QM follows ordinary quality process. Safety goals are grading's output — each goal paired with mechanisms and verification evidence.

Two kinds of faults are handled separately: random faults (ageing, bit flips — contained by mechanisms and hardware metrics) and systematic faults (wrong requirements, design defects — contained by process, review and verification). So ASIL D does not mean the components are more reliable; it means stronger mechanisms and stricter process. Reliability asks "how soon will it break", functional safety asks "when it breaks, will it hurt someone" (see [[reliability-overview]]). Mechanisms must also detect and react within the fault tolerant time interval (FTTI — the maximum window from fault to hazard); a mechanism slower than that budget might as well not exist.

#### Grading: how to read S, E, C and ASIL decomposition
HARA's three inputs are all graded quantities: severity S by degree of harm in classes 0–3 (S0 no harm, S3 life-threatening), exposure E by scenario probability in classes 0–4, controllability C by whether a person can still avoid harm in classes 0–3 (levels per the standard text). Any input at its lowest class usually falls straight to QM; grading is table look-up, not arithmetic — "high S means D" is wrong, all three axes are read together.

The easiest things to fake are E and C. E is "how often does this scenario occur", not "how often is this function used" — the same function may see different S and E in highway following versus underground-car-park manoeuvring, so they are graded separately. C assumes "can a human keep control", which depends on the driver population and whether the driver is in the loop; a grade that rests on "the driver will take over immediately" must write that assumption into the evidence.

ASIL decomposition is the only legitimate downgrade path: split a safety goal into two or more parallel paths, each one class lower and annotated with the original class in brackets (for example D may decompose into C(D) + A(D) or B(D) + B(D); the exact combinations are per the standard text). The precondition is sufficient independence — common-cause failures (shared power supply, clock, die) and cascading failures must all be covered by a dependent-failure analysis, otherwise it is decomposition on paper only. Conversely, a component serving several functions is developed to the highest class among them, or partitioned inside with a freedom-from-interference argument (see [[redundancy-architecture]]).

#### From safety goal to part: how requirements go down
The requirement chain has four levels: safety goal (SG — the high-level requirement on a hazard event, carrying the ASIL and the safe state) → functional safety requirement (FSR — what the system shall do) → technical safety requirement (TSR — the requirement on hardware and software implementation) → hardware/software safety requirement (HSR/SSR). Each level carries a class label and verification criteria; lower levels may be more concrete but must not silently weaken the level above.

Allocation has two routes: when a function is implemented across several components, hand the requirements down completely, leaving no gap where "everyone is doing it and no one owns it"; when a component serves several functions, develop it to the highest class, or partition it internally with a freedom-from-interference argument so QM and safety parts coexist (which is how cockpit domain controllers ship, see [[domain-controller]]). The safety case is the closing device — not a report but a set of traceable evidence: hazard analysis, safety goals, requirements, design description, verification reports, confirmation-measure records, supplier evidence and change records.

Confirmation measures are independent of development: review, audit, assessment and safety confirmation, with independence rising with the class; high-class projects require the assessor to be independent of the development team — a small team may double as developers but cannot be its own assessor.

#### Hardware metrics: SPFM, LSPFM and PMHF
Three hardware handles: single-point fault metric SPFM (the fraction of single-point faults detected and handled by mechanisms), latent fault metric LSPFM (the fraction of latent faults detected by periodic checks), and probabilistic metric for random hardware failures PMHF (probability per hour of violating a safety goal; 1 FIT = 10⁻⁹/h).

Typical targets (the standard grades them; a project safety plan may tighten them — see the standard text and the project plan): ASIL B requires SPFM ≥ 90% and LSPFM ≥ 60%, C requires ≥ 97% and ≥ 80%, D requires ≥ 99% and ≥ 90%; for PMHF, B and C are typically below 10⁻⁷/h and D below 10⁻⁸/h. Note that SPFM measures the fraction of faults detected, not reliability, and PMHF covers random hardware failures only, not systematic faults (chip-side see [[chip-level-safety]], method see [[fmea-fta]]).

#### Software side: how the class changes practice
As the class rises, software practice tightens in four places: architecture takes partitioning and freedom from interference, so a safety monitor cannot depend on the monitored object's normal scheduling; coding picks the MISRA rule subset and static-analysis intensity by class (see [[misra-coding]]); verification tightens structural coverage stepwise, with high classes often demanding strong coverage such as MC/DC; people and tools must also keep independence from development.

#### What it does
Provides "the game rules of safe development" per function: hardware architecture requirements (single-point and latent-fault metrics, see [[chip-level-safety]]), software process requirements (coding rules, verification coverage, see [[misra-coding]]), system-level requirements (degradation and redundancy, see [[safety-mechanisms]]). It is not one technology but an "evidence system running through development".

It is also a shared language across organisations: OEMs, Tier 1s and chip and software suppliers interface through the same "safety goal — requirement — evidence" vocabulary, and the development interface agreement in the contract is where that lands commercially. The most common cross-company problem is not a technical one but an assumption each side believed the other owned. The grade is also the basis for spending: verification depth, review count and redundancy cost all scale with it.

#### How to use it: eight steps from function definition to safety case
- Define the item and its boundary: function list, operating scenarios, external interfaces.
- HARA: assess S, E, C scenario by scenario; output hazard events and safety goals.
- Grading and safe state: assign the ASIL, define the safe state and the fault-tolerant time budget.
- Functional safety concept: define mechanisms and degradation strategy (see [[safety-mechanisms]]).
- Technical safety requirements: allocate to system, hardware and software with class and verification criteria.
- Implementation and verification: design, code, test, coverage and hardware metrics per class.
- Confirmation measures: review, audit, assessment and safety confirmation, with independence set by class.
- Production and operation: hand over the safety case, set up field monitoring and re-assess changes (see [[field-failure-analysis]]).

The order cannot be reversed: scenario assumptions come before class, safe state before mechanisms; picking a class and then arguing backwards for it is the reverse-engineered grading auditors catch most easily.

#### Key metrics or failure modes
Four anchors: the soundness of grading (HARA's input assumptions — wrong scenarios derail the whole chain), single-point fault metrics (SPFM/PMHF compliance — quantified hardware evidence), safety-mechanism coverage (what fraction of faults is detected), and evidence-chain completeness (traceability from safety goals to test reports). Typical failure scene: "high ASIL claimed but the evidence chain breaks" — the recurring audit finding; functional safety's credibility equals the evidence chain's completeness.

Common failures read like fingerprints: grading pulled backwards — vague scenarios and assumptions, E with no basis; broken requirement chain — "the function was tested but not the safety requirement"; mechanism blind spot — the monitor's own failure never analysed, showing up as a failed LSPFM; decomposition without independence — redundant channels sharing a supply or a clock; supplier break — an assumption the interface agreement never covered surfacing at integration; and most often documentation in place of evidence — a thick case with a hollow traceability matrix.

#### Failure chain and troubleshooting order
A typical chain: optimistic HARA scenario assumptions → too low a class → insufficient verification depth → mechanisms missing the real faults → "a function anomaly with no warning" in the field, with the root cause usually in the first link. Troubleshooting follows the chain: check the data behind the scenario assumptions first, then audit "requirement — design — test" along the traceability matrix, and finally check the hardware-metric assumptions and whether changes were re-verified. In the field, distinguish first whether "the mechanism did not trigger" or "it triggered but the safe state was unsafe" — the two fix directions differ (see [[field-failure-analysis]]).

#### When not to use it
QM functions need not carry the safety process — over-qualification is cost waste; "higher ASIL is better" is a myth — the grade is a fact of risk, not an honor.

Three further restraints: running the full high-class process on QM functions — it costs both money and schedule; treating ASIL as a marketing label — when evidence lags, audits and incident investigations bite back; using functional safety as cybersecurity — deliberate attacks are outside the fault model (see [[automotive-cybersecurity]]). Three boundary questions: can it hurt someone; is that hurt path already covered by a mechanism; does the raised class come with matching evidence spend.

#### Boundary
This card covers only the framework, grading, requirement flow-down, evidence and deployment order. Mechanisms themselves belong to [[safety-mechanisms]]; fail-operational and redundancy architecture to [[fail-operational]] and [[redundancy-architecture]]; chip-side metrics to [[chip-level-safety]]; analysis methods to [[fmea-fta]]; attacks to [[automotive-cybersecurity]]; reliability to [[reliability-overview]] and [[mission-profile]]; process to [[v-model]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="HARA grading flow: failure scenarios scored on severity S, exposure E and controllability C, combining into QM/ABCD ASIL classes, the class setting architecture requirements, verification intensity and evidence chain, evidence completeness as credibility's body">
  <text x="200" y="18" font-size="12" fill="var(--text-2)" text-anchor="middle">ASIL: greater risk, stricter discipline</text>
  <g font-size="9" fill="var(--text-2)">
    <rect x="30" y="50" width="110" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="85" y="68" text-anchor="middle">hazard analysis HARA</text>
    <text font-size="12" x="115.5" y="84" text-anchor="middle">S severity · E exposure · C control</text>
    <rect x="170" y="50" width="100" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="2"/>
    <text font-size="12" x="220" y="68" text-anchor="middle">ASIL grading</text>
    <text font-size="12" x="220" y="98" text-anchor="middle">QM / A / B / C / D</text>
    <rect x="290" y="50" width="90" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/>
    <text font-size="12" x="335" y="68" text-anchor="middle">dev constraints</text>
    <text font-size="12" x="335" y="84" text-anchor="middle">strict per class</text>
  </g>
  <path d="M 140 72 h 30 M 270 72 h 20" stroke="var(--gray-4)"/>
  <g font-size="10" fill="var(--text-2)">
    <rect x="34" y="120" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="87" y="135" text-anchor="middle">hardware metrics</text>
    <text font-size="12" x="87" y="150" text-anchor="middle">SPFM / PMHF</text>
    <rect x="146" y="120" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="199" y="133" text-anchor="middle">software process</text>
    <text font-size="12" x="199" y="148" text-anchor="middle">rules · coverage</text>
    <rect x="258" y="120" width="106" height="34" rx="5" fill="var(--surface)" stroke="var(--border)"/>
    <text font-size="12" x="311" y="135" text-anchor="middle">system level</text>
    <text font-size="12" x="311" y="162" text-anchor="middle">degradation · redundancy</text>
  </g>
  <text x="204.6" y="184" font-size="12" fill="var(--text-2)" text-anchor="middle">credibility = evidence-chain completeness (goal → test report)</text>
  <text x="234.3" y="210" font-size="12" fill="var(--text-2)" text-anchor="middle">the grade is a fact of risk, not an honor — over-qualification is waste</text>
</svg>
```

### 一句话
Functional safety turns "safety" into a verifiable system via "S×E×C grading → class sets discipline → evidence chain backs it" — the grade is a fact of risk, and the evidence chain is credibility's body.

### 使用场景
**什么时候用**
- HARA and ASIL grading of new functions
- Safety-architecture reviews of hardware and software
- Evidence-chain preparation for certification and audits
- Platform-level safety concept and safety-goal decomposition

**什么时候不用**
- QM functions carrying the full process — cost waste
- Substituting claims for proof — a high grade is not evidence
- Using functional safety as cybersecurity — the fault model excludes deliberate attacks
- Retrofitting documents at project end — the evidence chain is a process product and cannot be back-filled

### 主线位置
当前: 5
标题: Vehicle software stack: hardware to service
说明: Functional safety is the safety-and-security stage's overall frame

1. Hardware and abstraction —— ECU, domain and zonal units
2. Base software —— OS, middleware and RTE
3. Application software —— components and algorithms
4. Integration and deployment —— flashing, OTA and pipelines
5. Safety and security —— functional safety and cybersecurity

### 容易混淆
- vs **ASIL class versus safety level**：ASIL grades risk (A to D, stricter upward); QM means "no functional-safety management needed" — "no ASIL" does not mean unsafe.
- vs **Functional safety versus cybersecurity**：functional safety guards "failures" (random and systematic faults); cybersecurity guards "attacks" (deliberate acts, see [[automotive-cybersecurity]]) — two systems, one governance object.
- vs **Safety goals versus mechanisms**：goals state "what failure to prevent"; mechanisms answer "how" (redundancy, monitoring) — goals first, mechanisms follow.
- vs **Functional safety versus reliability**：reliability asks "how soon will it break", functional safety asks "when it breaks, will it hurt someone" — high reliability does not equal high functional safety, and a low failure rate cannot replace a safety argument (see [[reliability-overview]]).
- vs **ASIL class versus component grade**：the class follows the function, and a component is assessed for the classes it can support — one part may carry different classes in different systems, so the class cannot be back-inferred.

### 选择题
A new function's HARA assumes its failure scenario "occurs only in extremely rare conditions". What should the audit question most?
- A. Processor compute
- B. HARA's exposure assumption E — a wrong scenario assumption derails the entire ASIL chain
- C. Coding language choice
- D. Vehicle mass parameter
答案: B
解析: The grading chain starts at scenario assumptions — an underestimated exposure E directly lowers the ASIL and thereby all downstream discipline; the audit's first cut belongs at assumption plausibility.

### 接下来学什么
- [[safety-mechanisms]] —— how goals land as mechanisms
- [[chip-level-safety]] —— the chip-side support of hardware metrics
- [[fail-operational]] —— the architecture cooperation of degraded running
- [[v-model]] —— the process vehicle of the evidence chain
- [[redundancy-architecture]] —— decomposition and redundancy

### 来源
- ISO 26262 road vehicles functional safety standard (name reference)
- Functional safety engineering practice textbook (name reference)
