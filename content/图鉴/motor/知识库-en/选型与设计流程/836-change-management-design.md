## 836. Change Management

- id: `change-management-design`
- 主题: `t8`

### 你可能会说

> Does changing one drawing really need a process? What disaster can "just a chamfer" cause?

### 是什么
Change management governs what happens after a drawing changes: impact assessment (electromagnetics/thermal/process/WIP/inventory), graded verification, revision and notification — the path by which small changes stack into big accidents almost always skips the impact assessment. Why it deserves its own card: the real cost of a change is not the redraw but the chain reaction that nobody noticed afterwards.

### 别名
Engineering change、ECN (Engineering Change Notice: the formal sheet stating what changes, why, and who approved)、Design-change flow、Drawing revision control

### 正文分点
#### Identifying and grading a change
The first step is not filling a form but deciding whether something counts as a change. Rule: any modification to a released output (drawing, BOM, technical agreement, software parameter, supplier substitution) is a change; even "same spec, new supplier" counts, because incoming distribution, coating and heat treatment may differ.
Grade with a five-dimension score (an engineering scheme, not a standard): function/performance, interface/mounting, regulation/efficiency, manufacturing/process, supply/WIP, 0–2 each. Total ≥8 = major: redo design confirmation and full DV/PV; 4–7 = general: targeted verification; ≤3 = minor: document and assembly check. The score sets the verification budget and approval level — misclassifying a major change as minor is the most common entry point for change accidents.
Example: a non-fitting chamfer with no functional effect scores 2, document-level only; a magnet family change from SH to UH moves function, regulation and supply, at least 8, requiring machine-level verification (see [[magnet-selection-in-design|Magnet Selection]]).

#### Impact assessment: feed the change back through the checks
The substance is to re-enter the changed inputs into every affected check, not to decide by meeting that "it should be fine". Four fixed questions: (1) which dimensions/materials/parameters changed? (2) which formulas do they enter? (3) how much margin remains on each output? (4) which one falls below the criterion? Margin rate follows the review gate: (limit − calculated)/limit, ≥10% pass, 0–10% conditional, <0 fail (see [[design-review-process|Design Review]]).
Worked example (illustrative): change the lamination steel from 35W270 to 35W300 (the [[slot-pole-combination|Slot-Pole Combination]] unchanged). The grade is named per GB/T 2521.1-2016; the number after W is the maximum specific total loss at 50 Hz, 1.5 T (W/kg), exact limits per the standard table. Engineering approximation: loss scales with grade, 300/270 = 1.111, iron loss at the design point 600 W → 667 W, +67 W; total loss 1,800 → 1,867 W. Temperature rise scales with loss: 92 K × (1,867/1,800) = 95.4 K; margin to the F-class 105 K = (105 − 95.4)/105 = 9.1%, down from 12.4% into the 0–10% conditional band. Efficiency at 30 kW falls from 30,000/31,800 = 94.34% to 30,000/31,867 = 94.14%, −0.20 percentage point; whether the efficiency class still holds must be checked against the limit table in GB 30253-2024 (exact limits per the standard).
Conclusion: the ECN says only "material substitution", but the assessment runs the electromagnetic–thermal–efficiency chain. Two of the three outputs now touch or cross the criteria, so this is not a minor change: re-run temperature-rise and efficiency tests (PMSM per GB/T 22669-2008), and re-determine the efficiency class per GB 30253-2024. If the contract locks the efficiency class, the correct action is to reject the change or demand a loss-equivalent material. That is the output of impact assessment: not a feeling of pass/fail but a list of remaining margins and required verifications.

#### Graded verification
Three tiers, defined by "test what the change affects":
- Document level: no function/interface impact (marking, non-fitting chamfer, packaging) → drawing/BOM check + first-article assembly check;
- Component level: single-component performance (wire diameter, magnet grade, insulation material) → component bench: EMF, resistance, insulation, temperature rise;
- Machine level: system performance, safety or regulation impact → full DV/PV: temperature rise, efficiency, vibration/noise, endurance, plus the inspection items in GB/T 18488-2024.
Stricter is not always better: over-verification lengthens the change cycle and re-tests unaffected items; the key is to keep the exemption basis for unaffected items so the review can check it. DV (design verification) answers "can the design meet the requirement"; PV (production verification) answers "can the line build it consistently" — if a change touches both design and process, both are needed.

#### Revision, effectivity and notification
Revision changes three things together: the version identifier (drawing A→B or a new part number), the effectivity point, and the alignment of physical parts with documents. Effectivity can be by date (simple, but two revisions may coexist on the same day) or by serial number (precise, but the line must build in order and record it); the ECN must state which, and how WIP, inventory and service parts are dispositioned.
Notify at least four ends: production/process (new drawing and tooling), purchasing/supplier (new part number and first-article approval), quality (inspection spec and sampling items), and service (spare parts and repair instructions). Missing one end typically produces "drawing changed, old stock still on the line" or "new spare will not fit an old machine". For safety-related changes, assess whether field inspection or recall is needed — the only branch that cannot follow the normal change cadence.

#### Traceability closure
The minimum traceability set has five items: ECN number, before/after revisions, effectivity serial number, verification report number, approver. Design outputs (drawings/BOM), test reports, nameplate and software versions must all link back to the same ECN, so that "change—verification—field" line up as one chain.
Traceability is not archiving. In failure analysis, "which revision, which batch, which unit" decides whether the problem can be narrowed to the change point; without it, analysis starts from zero or misreads a change-induced problem as a random failure (see [[failure-analysis-loop|Failure Analysis Loop]]).

#### Failure symptoms and field criteria
- Mixed revisions: performance scatter within one batch, EMF differing by 3–5%, temperature rise differing by 5–8 K at the same duty (typical engineering criteria), mixed old/new parts at teardown; criterion: serial numbers straddle the effectivity point while the BOM was not switched.
- Change not verified: temperature rise over the limit after the new material is built (F class resistance-method rise >105 K or hotspot >155 °C), efficiency below the GB 30253-2024 class; criterion: the ECN verification block is empty or document-only.
- Tolerance chain not re-run: changing the shaft fit from k6 to m6 shifts interference up by about 6 μm (per the deviation tables in GB/T 1800.1-2020); if the bearing CN clearance lower limit is only of the order of 8–10 μm (per bearing catalogue), the maximum interference can consume the clearance into negative values, showing +10 K temperature rise and early spalling; going looser instead causes fretting and rust powder on the fit.
- Notification missed: a new spare will not fit an old machine, or an old spare interferes on a new machine; criterion: spare part number does not match the machine's serial range.
- Traceability broken: a failed field unit cannot be tied to a drawing revision; criterion: ECN, as-built BOM and nameplate version disagree.

#### How to use the standard clauses
- GB/T 19001-2016 Quality management systems — Requirements, 8.3.6 "Design and development changes" requires identifying, reviewing and controlling changes during and after design and development, and retaining documented information on the changes, review results, authorization and actions to prevent adverse effects; 8.5.6 "Control of changes" extends control to production and service provision. The standard requires a controlled process and records; it does not set scores or verification items — those are company process, not standard clauses.
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles specifies technical requirements, test methods and inspection rules; whether and what to re-test after a change follows its inspection rules and the contract (exact clauses per the standard).
- GB/T 755-2025 Rotating electrical machines — Rating and performance gives temperature-rise limits and performance guarantees; GB 30253-2024 Minimum allowable values of energy efficiency and energy efficiency grades for permanent magnet synchronous motors gives the efficiency thresholds — a material substitution touches both, so checking magnetics alone is not enough.
- Grade naming and test methods: electrical steel grades are named per GB/T 2521.1-2016; PMSM tests per GB/T 22669-2008, three-phase induction machines per GB/T 1032-2023 (match the machine type; do not mix).

#### Common variants (typology)
- Design change vs process change vs supplier change: design changes touch drawings and BOM and require re-running design checks; process changes touch tooling and parameters, with first-article and process capability as the focus; supplier changes are most often treated as "no change", yet require new incoming approval and performance re-checks.
- ECN vs temporary deviation (concession): an ECN is permanent and changes the revision; a deviation is a controlled exception with expiry and quantity, and must revert or convert at expiry.
- Revision vs new drawing number: small interchangeable changes can use the same drawing with a revision (A/B/C); non-interchangeable changes (will not fit an old machine) need a new drawing or part number, otherwise the field cannot tell them apart by revision alone.
- Three-tier vs two-tier grading: three tiers (minor/general/major) fit the verification budget better; two tiers (document/verification) are easier to run; small organizations with few changes can use two, platform products should use three.
- Shared-part changes on a platform: one shared part affects every variant; verify against the most demanding variant, not just the volume model (see [[platform-design-motors|Platform Design]]).

Boundary: this card covers only the identification, impact assessment, graded verification, revision/notification and traceability of changes to released outputs; where review gates sit is [[design-review-process|Design Review]], how failures are traced is [[failure-analysis-loop|Failure Analysis Loop]], output completeness is [[design-output-bom-drawings|Design Outputs]], and the impact scope of shared-part changes is [[platform-design-motors|Platform Design]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Five-step change-management chain (flow view): request, assessment, verification, revision and notification; the assessment step is marked in orange because skipping it is where accidents enter; the footnote says traceable versions are the basis of failure analysis">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <rect x="14" y="92" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="90" y="92" width="62" height="44" rx="6" fill="var(--orange)" fill-opacity=".12" stroke="var(--orange)" stroke-width="2.2"/>
    <rect x="166" y="92" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="242" y="92" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <rect x="318" y="92" width="62" height="44" rx="6" fill="var(--bg-soft)" stroke="var(--border)" stroke-width="1.6"/>
    <text x="45" y="119" text-anchor="middle" fill="var(--text)">Request</text>
    <text x="121" y="119" text-anchor="middle" fill="var(--text)">Assess</text>
    <text x="197" y="119" text-anchor="middle" fill="var(--text)">Verify</text>
    <text x="273" y="119" text-anchor="middle" fill="var(--text)">Revise</text>
    <text x="349" y="119" text-anchor="middle" fill="var(--text)">Notify</text>
    <g stroke="var(--gray-4)" fill="var(--gray-4)" stroke-width="1">
      <path d="M78 114 h10 l-4 -4 v8 Z"/><path d="M154 114 h10 l-4 -4 v8 Z"/><path d="M230 114 h10 l-4 -4 v8 Z"/><path d="M306 114 h10 l-4 -4 v8 Z"/>
    </g>
    <line x1="121" y1="136" x2="121" y2="154" stroke="var(--gray-4)" stroke-width="1"/>
    <text x="121" y="172" text-anchor="middle" font-size="12" fill="var(--orange)">Skip assessment = accident</text>
    <line x1="18" y1="190" x2="382" y2="190" stroke="var(--border)" stroke-width="1"/>
    <text x="200" y="210" text-anchor="middle" font-size="12" fill="var(--text-3)">Traceable versions = basis for failure analysis</text>
  </g>
</svg>
```

### 一句话
Five steps in order, versions traceable — skip assessment, and that is where accidents enter.

### 演示注解

Figure note: flow view — five-step change chain and the cost of skipping assessment.

### 使用场景
**什么时候用**
- Any change to design outputs (drawings/BOM/agreement)
- Supplier-side spec shifts (magnet, bearing tiers) flowing back to design
- Auditing change accidents against the flow's gaps

**什么时候不用**
- Setting review gates — see [[design-review-process|Design Review]]
- Analyzing failures — see [[failure-analysis-loop|Failure Analysis Loop]]
- Completing outputs — see [[design-output-bom-drawings|Design Outputs]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's change order: the smaller the change, the easier to skip — and the more dangerous

1. Submit —— what, why, who decides
2. Assess —— EM / thermal / process / WIP / inventory, five directions
3. Verify by grade —— change class sets test volume
4. Revise & notify —— versions aligned with physical parts

### 容易混淆
- vs **Version control (files)**：version control tracks "whose file, which revision"; change management decides "is this revision acceptable" — tool vs decision process.
- vs **Temporary deviation (concession)**：a deviation is a bounded exception for one batch with expiry and quantity; unlike permanent change, it must return or convert at expiry.
- vs **Design iteration**：iteration is the normal loop inside review gates; change is a modification to "released outputs" — the gate is the dividing line (see [[design-review-process|Design Review]]).

### 选择题
A magnet supplier announces their Br sorting center value has shifted up. The most disciplined response for a frozen design?
- A. Simply let shipments continue
- B. Run a change impact assessment: re-check EMF, temperature rise and demag margin, verify by grade, then revise
- C. Reject all incoming material
- D. Notify only purchasing
答案: B
解析: A sorting-center shift directly changes EMF and operating points — a functional change: assess the electromagnetic impact, verify by tier, revise and notify. A loses design control, C is excessive, D misses design and quality.

### 接下来学什么
- [[failure-analysis-loop]] —— where change records feed failure analysis
- [[test-overview]] —— the test list referenced by graded verification

### 来源
- GB/T 19001-2016 Quality management systems — Requirements, 8.3.6 "Design and development changes", 8.5.6 "Control of changes": General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 18488-2024 Electric propulsion motor systems for electric vehicles: State Administration for Market Regulation / Standardization Administration of China, issued and effective 2024-05-28
- GB/T 755-2025 Rotating electrical machines — Rating and performance: State Administration for Market Regulation / Standardization Administration of China, 2025
- GB 30253-2024 Minimum allowable values of energy efficiency and energy efficiency grades for permanent synchronous motors: State Administration for Market Regulation / Standardization Administration of China, issued 2024-09-29, effective 2025-10-01
- GB/T 2521.1-2016 Cold-rolled electrical steel delivered in the fully-processed state — Part 1: Grain non-oriented steel strip (sheet): General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 22669-2008 Test procedures for three-phase permanent magnet synchronous machines: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2008
- GB/T 1032-2023 Test procedures for three-phase induction motors: State Administration for Market Regulation / Standardization Administration of China, 2023
