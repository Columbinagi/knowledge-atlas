## 928. Failure Overview

- id: `failure-overview`
- 主题: `t9`

### 你可能会说

> A motor fails — where to look first? Bearings, windings, magnets: whose "crime rate" is highest?

### 是什么
The failure overview is the diagnosis map: common failure paths laid out by part family (bearings, winding insulation, magnets, structure), each with a "symptom → mechanism → verification" entry — triage first, deep dive later, so evidence survives.

### 别名
Fault map、Failure-mode overview、Diagnosis entry、Troubleshooting route

### 正文分点
#### Main failure families and how the shares are quoted
Industrial motor failures fall into four part families: bearings (wear, electrical erosion, lubrication failure), winding insulation (turn → ground → burnout), magnets and rotor (demagnetization, loosening, cracking, broken bars), and structure (looseness, rub, shaft breakage). The shares most often quoted come from the 1985 IEEE large-motor reliability survey's component breakdown: bearings about 40% (secondary literature quotes 44% for the IEEE sample and 41% for the EPRI sample), stator windings 26% and 36%, rotor 8% and 9%, other 22% and 14%. The two sets must not be mixed — sample, classification basis and survey year all differ. The extrapolation limit matters more: that was a 1985 sample of large industrial and commercial motors, so it cannot be transferred directly to today's inverter-driven small servo motors; this card uses it only as the order-of-magnitude basis for "bearings and windings are the two main families", not as a failure-rate commitment for any machine type.

#### Why classify by "part × mechanism", not by "broken or not"
"The motor burned out" is a result, not a failure mode; the same result can come from four completely different paths (thermal ageing, electrical breakdown, mechanical abrasion, manufacturing defect). Classifying by part and mechanism buys three things: triage — a symptom lands in a family, then in a mechanism, shrinking the search space from unbounded to a handful; statistics — failure rates are comparable only under one classification basis (different bases explain the 44% vs 41% gap); and resource allocation — high-incidence families get design margin and incoming inspection first. Conversely, recording faults as "broken / repaired" yields data good only for warranty settlement, never for improvement.

#### Three triage steps: ask, measure, open
The order is the method: first "ask" — duty (voltage, load, start-stop frequency, ambient temperature), timing (how long before failure, batch or single unit), symptom evolution (gradual or sudden, any smell or abnormal noise); then "measure" — insulation resistance, winding DC resistance, back EMF, vibration and temperature-rise quick checks narrow the family (methods in [[test-overview|Test Overview]]); then "open" — teardown only on evidence. Reversing the order has a concrete cost: open the machine first and the one-time scene evidence — oil sample, dust, rub marks, wiring state — is gone, leaving every later conclusion to guesswork. The first response is not "find the fault" but "fix the evidence that can still be judged".

#### Symptom-to-family probability
| Symptom | First family | Quick check | Criterion example |
|---|---|---|---|
| Overheat trip, temperature climbs fast | Winding or cooling | Resistance-method temperature rise, air path, load current | Class B 80 K (GB/T 755-2025) |
| Abnormal noise, high vibration | Bearing or unbalance | Vibration velocity, envelope, power-off comparison | Grade A 2.8 mm/s (GB/T 10068-2020, H>132 mm example) |
| Torque ripple, low output | Magnet or broken rotor bar | Back EMF, three-phase current imbalance | Back-EMF deviation about 5% |
| Fails to start, stalls | Electrical or mechanical jam | Winding resistance, insulation, barring | Resistance imbalance 2%, cold insulation 5 MΩ |
| Insulation alarm, leakage | Winding to ground | Insulation resistance, hi-pot | Cold 5 MΩ, hi-pot breakdown |
| Bearing hot, periodic noise | Bearing lubrication or erosion | Temperature, vibration spectrum, oil sample | Envelope rising, abnormal temperature rise |

The table is a probabilistic mapping, not a verdict: one symptom often has a second family, so verification is never skipped. The figures are common field thresholds; the clauses cited by the agreement or product standard govern in the end.

#### Quick-check items and their criteria
The value of quick checks is separating families at minimum cost, and each needs a comparable criterion: cold insulation resistance below 5 MΩ points to winding-to-ground or moisture (criteria and hi-pot method in [[insulation-resistance-hipot|Insulation Resistance and Hi-Pot Test]]); three-phase DC resistance imbalance above 2% points to turn short, broken conductor or splice defect (method in [[winding-resistance-measurement|Winding DC Resistance Measurement]]); back-EMF deviation above 5% points to demagnetization, magnet misalignment or wrong turn count (method in [[back-emf-test|Back-EMF Test]]); temperature rise above the insulation-class limit — resistance method, Class B 80 K, Class F 105 K, Class H 125 K (GB/T 755-2025 Rotating electrical machines — Rating and performance; exact clauses per the standard's text) — points to cooling or overload; vibration velocity above the grade limit (grade A 2.8 mm/s being the H>132 mm example) points to bearings, unbalance or mounting state (tiers in [[vibration-limit-standards|Vibration Limit Standards]]). Bearing life adds a design criterion: the L10h calculated per GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life should meet the application target, commonly in the 20000 h range for industrial motors (typical value, varying with application and duty).

#### The three most-confused failure pairs
The three pairs most often mixed on site each have distinguishing criteria:
- Bearing electrical erosion or fatigue spalling: erosion shows evenly spaced "fluting" on the raceway, its pitch tied to rotational or switching frequency and often accompanied by shaft voltage; fatigue spalling is randomly distributed pitting or spall craters with sharp edges. Morphology reading belongs to [[bearing-failure-analysis|Bearing Failure Analysis]]; this card only gives the triage clue.
- Turn short or ground breakdown: a turn short first shows three-phase resistance and current imbalance while insulation resistance may still be normal; a ground breakdown drops insulation resistance below the threshold and fails the hi-pot directly. The two can occur in sequence, and which is checked first decides whether the starting point can be found (see [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]]).
- Demagnetization or controller current limiting: demagnetization lowers back EMF proportionally with speed, with deviation above 5%; under controller current limiting the back EMF is normal and only the current is capped, so speed will not rise. The criterion is "compare back EMF at the same speed", not "see whether output has force".

#### Teardown evidence: order and preservation
Once teardown is decided, the evidence order is essentially fixed: photograph the whole machine and record the nameplate, measure and record the as-assembled state (bolt torque marks, wiring phases, encoder zero), then open outside-in and easy-first: end bells, bearings, rotor, stator. Photograph each layer before touching it; take oil and grease samples before the bearings come out so metal debris does not contaminate them. Teardown itself is destructive: scratch a fitting surface, lose a shim or mix up parts, and later measurements can no longer separate "already failed" from "damaged during teardown". Where laboratory analysis (metallography, materials, fracture surface) is needed, record the sampling location and orientation in the teardown log — that is the only route from a field conclusion to a mechanism conclusion.

#### What an abnormal reading tells you
Each abnormal quick check excludes a set of hypotheses and supports another:
- Insulation resistance low but recovers after drying: moisture or contamination, not insulation ageing; if it recurs, check sealing and condensation (the IP grade does not cover condensation).
- Balanced three-phase resistance and normal insulation but high temperature rise: cooling (blocked air path, reversed fan, ambient above reference) or excessive load, not an internal winding fault.
- Normal back EMF with high vibration: mechanical side (bearings, unbalance, alignment) is more likely than electromagnetic; if vibration disappears after power-off, the pointer flips to electromagnetic.
- Temperature rise and vibration both above limits and worsening with speed: check mounting and alignment first, then rotor balance, before suspecting the winding.
A criterion's job is not to conclude but to compress "possible" into "a few verifiable hypotheses" — and every exclusion goes into the record.

#### Record fields and statistical basis
A reusable failure record carries: machine number and batch, duty (voltage, load, start-stop, ambient temperature), time and running hours to failure, symptom description and photos, quick-check values and criteria, teardown findings, conclusion and disposition. Records with missing fields enter neither statistics nor the improvement loop (the six loop steps in [[failure-analysis-loop|Failure Analysis Loop]]). The statistical basis must be fixed inside the team: when classifying by family, first define the "primary cause" rule (for multi-cause failures, the first link to fail), otherwise two people compute two different shares from one data set — one source of the 44% vs 41% style differences.

#### Common variants (typology)
The same triage method splits by failure stage and analysis depth, each handled differently:

| Variant | What is judged | Typical occasion | Cost and risk |
|---|---|---|---|
| Early failure | Manufacturing or assembly defect, incoming material | Factory to early warranty | Often batch-wide; check process and incoming lots |
| Random failure | Occasional overload, environment out of range | Mid-life | Often single units; check duty records |
| Wear-out failure | Wear, ageing, lubricant exhaustion | End of life | Replace preventively; do not repair as a fault |
| Field quick-check triage | Family scope | First response | No teardown; evidence limited |
| Laboratory analysis | Mechanism confirmation | Liability or improvement | Destructive sampling, long lead time |
| Destructive teardown | Internal morphology, fracture surface | Disputed liability | Irreversible; fix evidence first |

Boundary: this card covers only on-site triage; failure detail for bearings, windings and magnets belongs to [[bearing-failure-analysis|Bearing Failure Analysis]], [[winding-burnout-insulation-failure|Winding Burnout and Insulation Failure]] and [[rotor-failure-modes|Rotor Failure Modes]], and the improvement loop to [[failure-analysis-loop|The Failure Analysis Loop]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flow view (ask, measure, open — three-step triage, schematic): station 1 asks about duty and records duty plus symptom evolution, station 2 runs quick checks — insulation, resistance, temperature rise — and routes by criteria, station 3 opens only when evidence exists; the bottom notes four families (bearing, winding, magnet, structure) and that symptom-to-family is only a probability, so verification is never skipped">
  <defs>
    <marker id="arr-928" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto">
      <path d="M0 0 L6 3 L0 6 Z" fill="var(--gray-4)"/>
    </marker>
  </defs>
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <text x="75" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">1</text>
    <text x="200" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">2</text>
    <text x="325" y="48" text-anchor="middle" font-size="12" fill="var(--text-3)">3</text>
    <rect x="20" y="58" width="110" height="48" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="75" y="87" text-anchor="middle" fill="var(--text)">Ask duty</text>
    <rect x="145" y="58" width="110" height="48" rx="4" fill="var(--bg-soft)" stroke="var(--brand)" stroke-width="1.4"/>
    <text x="200" y="87" text-anchor="middle" fill="var(--text)">Quick checks</text>
    <rect x="270" y="58" width="110" height="48" rx="4" fill="var(--bg-soft)" stroke="var(--orange)" stroke-width="1.4"/>
    <text x="325" y="87" text-anchor="middle" fill="var(--text)">Open on proof</text>
    <line x1="130" y1="82" x2="141" y2="82" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#arr-928)"/>
    <line x1="255" y1="82" x2="266" y2="82" stroke="var(--gray-4)" stroke-width="1.4" marker-end="url(#arr-928)"/>
    <text x="75" y="124" text-anchor="middle" font-size="12" fill="var(--text-2)">Record duty</text>
    <text x="200" y="124" text-anchor="middle" font-size="12" fill="var(--text-2)">Insulation/R/temp</text>
    <text x="325" y="124" text-anchor="middle" font-size="12" fill="var(--text-2)">Evidence chain</text>
    <text x="200" y="154" text-anchor="middle" font-size="12" fill="var(--text-3)">Symptom → family is a probability; always verify</text>
    <text x="200" y="180" text-anchor="middle" font-size="12" fill="var(--text-3)">Flow view: ask → measure → open (schematic)</text>
    <text x="200" y="206" text-anchor="middle" font-size="12" fill="var(--text-3)">Four families: bearing · winding · magnet · structure</text>
  </g>
</svg>
```

### 一句话
Ask, test, then strip: symptom-to-family match is only a probability.

### 演示注解

Figure note: Flow view (three-step triage, schematic): ask and record the duty, run quick checks routed by criteria, open only on evidence; the bottom line names the four families and the limit of the mapping — symptom-to-family is only a probability.

### 使用场景
**什么时候用**
- First response to a field failure (triage and evidence capture)
- Framing a team's troubleshooting handbook
- Classifying failure statistics (family footing)

**什么时候不用**
- Family already locked — go to its analysis card
- Single-part failure details — the part failure cards
- The improvement process — see [[failure-analysis-loop|Failure Analysis Loop]]

### 主线位置
当前: 4
标题: Verify on the ground
说明: The failure map: triage, evidence, deep dive — in that order

1. Know the families —— four families, typical mechanisms
2. Learn the triage —— ask / measure / open
3. Map symptoms —— a probabilistic table
4. Keep records —— the loop's raw material

### 容易混淆
- vs **Failure analysis loop**：this card runs the field triage; the loop card runs the improvement after the cause is found — upstream and downstream.
- vs **Reliability allocation**：the allocation table is the design-side failure budget; this overview is the usage-side failure reality — two sides to reconcile (see [[reliability-targets|Reliability Targets]]).
- vs **Maintenance**：maintenance prevents; failure analysis cures after the fact — different points on the time axis.

### 选择题
The field reports "overheats and trips after about an hour of running". The first step by triage?
- A. Teardown the winding immediately
- B. Record duty and symptom evolution first, then quick checks (insulation / resistance / cooling) to route
- C. Buy a bigger motor
- D. Raise the trip threshold
答案: B
解析: Triage is "ask → measure → open": evidence before location — overheating points to the winding or cooling family, and quick checks narrow it; A destroys evidence, while C and D dodge the diagnosis.

### 接下来学什么
- [[bearing-failure-analysis]] —— the deepest-dive method for the top family
- [[failure-analysis-loop]] —— the improvement loop after triage

### 来源
- IEEE Motor Reliability Working Group, Report of Large Motor Reliability Survey of Industrial and Commercial Installations, Part I, IEEE Transactions on Industry Applications, Vol. IA-21, No. 4, 1985.
- IEEE Motor Reliability Working Group, Report of Large Motor Reliability Survey of Industrial and Commercial Installations, Part II, IEEE Transactions on Industry Applications, Vol. IA-21, No. 4, 1985.
- GB/T 755-2025 Rotating electrical machines — Rating and performance, State Administration for Market Regulation and Standardization Administration of China, 2025 (resistance-method temperature-rise limits: Class B 80 K, Class F 105 K, Class H 125 K; exact clauses per the standard's text; supersedes GB/T 755-2019).
- GB/T 10068-2020 Mechanical vibration of certain machines with shaft heights 56 mm and higher – Measurement, evaluation and limits of vibration, State Administration for Market Regulation and Standardization Administration of China, 2020 (grades A/B and their tier limits; this card cites grade A 2.8 mm/s for H>132 mm as the example).
- GB/T 6391-2010 Rolling bearings — Dynamic load ratings and rating life, General Administration of Quality Supervision, Inspection and Quarantine and Standardization Administration of China, 2010 (the L10h rating-life calculation on which bearing-life targets rest).
