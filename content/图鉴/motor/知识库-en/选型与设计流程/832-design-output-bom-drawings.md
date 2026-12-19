## 832. Design Outputs: BOM and Drawings

- id: `design-output-bom-drawings`
- 主题: `t8`

### 你可能会说

> What marks a design as "finished" — a pile of calculation notes, or a machine the shop can actually build from the papers?

### 是什么
Design output is a complete package that is manufacturable, procurable and inspectable: lamination drawings (the stamped parts of stator and rotor cores), winding specifications, magnet drawings, frame and end-bell drawings, the tolerance chain table, the bill of materials (BOM: the list of which parts a motor uses, how many of each, and to what specification) and the technical agreement — every callout on a drawing has a provenance (a check or a standard). Why it deserves its own card: once the revisions of drawings, BOM and agreement drift apart, purchasing, assembly and acceptance all go wrong together.

### 别名
Design deliverables、Drawing package、BOM list、Technical document package

### 正文分点
#### The drawing list
The first item of design output is a set of buildable drawings. A permanent-magnet traction motor normally splits into: lamination drawings (stator and rotor slot geometry, slot opening and yoke dimensions, burr and stacking requirements — see [[stamping-process|Stamping Process and Dies]]); winding and impregnation specifications (turns, wire gauge, insulation class, varnish parameters); magnet drawings (grade, orientation direction, plating and dimensional tolerances — see [[magnet-manufacturing-overview|Magnet Manufacturing Overview]]); frame, end-bell and shaft detail drawings (fit codes and geometric tolerances — see [[geometric-tolerance-datums|Geometric Tolerances and Datums]]); and the general assembly drawing (assembly relations, air gap, tightening torques) with its parts list.
The "language" of drawings must be uniform, or different readers will draw different conclusions: linear dimensional tolerances are indicated in the ISO code system of GB/T 1800.1-2020, geometric tolerances follow the symbols, datum and tolerance-zone rules of GB/T 1182-2018, untoleranced dimensions fall back to GB/T 1804-2000, and the indication of size tolerances and fits follows GB/T 4458.5-2003. Every callout must trace to a source (a calculation note number, a standard clause or a supplier catalogue), or an inspector cannot judge pass/fail.

#### How a drawing callout is backed by a calculation
Take the frame-to-end-bell spigot φ100 H7/js6. Per the standard tolerance tables of GB/T 1800.1-2020, φ100 falls in the 80–120 mm size segment: IT7 = 35 μm and IT6 = 22 μm; the H7 hole is +35/0 μm, the js6 shaft ±11 μm. The fit limits are therefore: maximum clearance = 35 + 11 = 46 μm (0.046 mm), maximum interference = 0 − 11 = −11 μm (0.011 mm). With H7/js6 on the drawing, inspection must judge against 0.046 mm clearance / 0.011 mm interference — "feels right by hand" is not an acceptance criterion.
One step downstream: a maximum spigot clearance of 0.046 mm lets the end bells sit about 0.023 mm eccentric to the frame. Superimpose the end-bell bearing-seat coaxiality 0.025 mm (0.0125 mm radial), shaft-journal runout 0.015 mm (0.0075 mm radial) and bearing radial clearance 0.015 mm (0.0075 mm radial), and the 0.70 mm single-side air gap varies by about ±0.0505 mm — 14.4%, beyond the usual "air-gap non-uniformity ≤10%" criterion (typical value, varying with design). A statistical (root-sum-square) combination gives about 0.0282 mm, i.e. 8.1%, back inside the criterion. Verdict: these tolerances must be called out and verified together; one dimension passing alone does not mean a uniform air gap. Which method to use belongs to [[tolerance-chain-design|Tolerance Chain Design]].

#### How the BOM is written
The BOM has three layers: made parts (drawing number + revision + material grade), purchased parts (specification + grade tier + supplier + inspection requirements), and standard parts (standard number + size, e.g. GB/T 1096-2003 keys, GB/T 197-2018 threads). Key parts must state "tier + inspection items + acceptance criteria": magnets carry grade and orientation plus the remanence/coercivity sorting basis (consistent with [[magnet-measurement-sorting|Magnet Measurement and Sorting]]), bearings carry clearance class and vibration grade, magnet wire carries gauge and thermal class.
Three hard requirements: (1) the BOM is bound to drawing revisions — a drawing revision forces a BOM revision; (2) substitute materials go through change review, never "find something close" on the shop floor; (3) every key part points to an inspection requirement, or buying "same size, different tier" scatters back-EMF and temperature rise from batch to batch. The BOM is the basis for purchasing and inspection, not a shopping list.

#### The technical agreement
The technical agreement is the acceptance document for suppliers; it divides work with drawings: drawings govern shape, dimensions and tolerances, the agreement governs performance and acceptance. It needs at least four blocks: targets (rated/peak torque and power, efficiency, temperature rise, vibration, noise, insulation and dielectric strength, IP rating), test items and methods, acceptance rules, and sampling/re-test rules.
Name the method sources: technical requirements and test methods for automotive drive motor systems follow GB/T 18488-2024; temperature-rise limits follow GB/T 755-2025, i.e. IEC 60034-1 (see [[iec-60034-family|The IEC 60034 Family]]; resistance method: B class 80 K, F class 105 K, H class 125 K); vibration is measured and evaluated to GB/T 10068-2020; noise to GB/T 10069.1-2006; IP ratings to GB/T 4942-2021. Every number in the agreement should point to a method clause, or two laboratories will not produce comparable results.
Worked example (efficiency acceptance): rated output 100 kW, measured input 107.5 kW → η = 100 ÷ 107.5 = 93.0%; the agreement requires ≥93.5% → 0.5 percentage points short, fail. If the same prototype re-tests at 106.9 kW input → η = 93.55%, a margin of only 0.05 percentage points — below the measurement uncertainty, so it must be re-tested with the test conditions recorded (coolant temperature and flow, bus voltage, ambient temperature) rather than passed outright.
Temperature-rise example: measured winding rise 98 K against the F-class limit 105 K gives a 7 K margin = 6.7%; under the agreement's "≥10% margin" rule this is a conditional pass, the condition being a re-test at the design coolant flow.

#### The completeness three-ask
Completeness is not "all files are present" but three asks all passing:
- Manufacturable: DFM is signed (see [[dfm-motor-design|DFM in Motor Design]]), with conclusions on lamination burrs, magnet chamfers, housing wall thickness and other process constraints.
- Procurable: supply capability and lead time for key parts are confirmed, and substitute-material and sorting bases are agreed with suppliers.
- Inspectable: every key characteristic (KC) has a gauge or measurement method, an acceptance criterion and a record form; a characteristic such as air gap, coaxiality or back-EMF constant without a gauge is effectively unspecified.
If any ask fails, the package does not enter the output review of [[design-review-process|Design Review]]; the completeness check also verifies revisions: drawing revision = BOM revision = agreement revision, with a complete calculation-note index.

#### Common variants (typology)
Handing a design over can take several forms, with very different costs:
- 2D drawings first: inspection rests on drawings and dimensional tolerances, suppliers face a low barrier and disputes are few; the price is that 3D information must be pieced together from views, so complex surfaces and spatial relations are easily misread.
- Model-based definition (MBD) first: dimensions, tolerances and notes hang on the model and inspection reads the model; the price is supplier software and processes, and older inspection equipment cannot follow.
- Both together: drawings for the shop, the model for programming and inspection — safest; the price is keeping two data sets in step, with the highest version-mismatch risk.
- EBOM versus MBOM: the EBOM is organised by function/assembly level, the MBOM by process route and workstation; one material gets two codes, and changes must be synchronised both ways.
- Generic agreement (standards referenced) versus custom agreement (clause by clause): generic is fast, comparable and clears responsibility; custom fits special duty but costs more negotiation and verification.
- Drawing package by part versus by assembly unit: platform projects reuse better when organised by module, single projects are more direct by part.

#### Failure modes and field criteria
- Version mismatch: drawing A/2 mixed with BOM A/1 → old-revision magnets or bearings purchased, assembly interference. Criteria: incoming drawing number/revision disagreeing with the BOM, first-article dimensions out of tolerance, assembly failing to seat.
- Non-inspectable callouts: notes such as "good fit" or "no deformation" with no quantitative requirement → inspection cannot judge. Criteria: inspection refusals, more concession acceptances, disputes over the same batch.
- Missing key characteristics: air-gap-related dimensions not flagged as KC → insufficient process capability. Criteria: first-article air gap out of tolerance, air-gap non-uniformity >10%, scoring marks at teardown.
- BOM without inspection requirements: magnets mixed or the wrong bearing clearance class fitted → back-EMF and temperature rise scatter across batches. Criteria: batch-to-batch back-EMF deviation beyond the agreement, bearing noise.
- Agreement without test conditions: criteria: the same prototype re-tested at two sites differs by >0.5 percentage points in efficiency or >5 K in temperature rise (typical values) — the data are not comparable.
- Package without a calculation-note index: criteria: a review cannot find the check file behind any target it questions, and sends the package back.

#### How to use the standard clauses
- GB/T 19001-2016 Quality Management Systems — Requirements, 8.3.5 "Design and development outputs": outputs shall meet input requirements, be adequate for subsequent production and service provision, and include or reference monitoring and measuring requirements and acceptance criteria — the management-system basis for "design output must be inspectable". Clause 8.3.4 "Design and development controls" belongs to [[design-review-process|Design Review]].
- GB/T 1800.1-2020: the ISO code system for linear dimensional tolerances, the language of fit callouts (H7/js6 and the like) on drawings.
- GB/T 1182-2018: symbols, datums and tolerance-zone rules for geometrical tolerancing (form, orientation, location, run-out), which decide whether coaxiality and runout requirements can be read correctly.
- GB/T 1804-2000: general tolerances for linear and angular dimensions without individual indications — the fallback for dimensions not callout individually.
- GB/T 4458.5-2003: how size tolerances and fits are indicated on drawings, ensuring one sentence on the drawing maps to one inspection verdict.
- GB/T 18488-2024: technical requirements and test methods for automotive drive motor systems, the method source for acceptance clauses.
- GB/T 755-2025 temperature-rise limits, GB/T 10068-2020 vibration, GB/T 10069.1-2006 noise measurement, GB/T 4942-2021 IP classification: the criteria sources for the four acceptance families in the agreement.

Boundary: this card covers only what the design-output package contains, how completeness is judged, and how drawing callouts are backed by checks; how tolerance chains are built and when to use worst-case versus statistical methods belongs to [[tolerance-chain-design|Tolerance Chain Design]], what DFM audits to [[dfm-motor-design|DFM in Motor Design]], how a review runs to [[design-review-process|Design Review]], and how outputs change afterwards to [[change-management-design|Change Management]].


### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Flowchart (one view per figure: flow): design output has three documents — drawing set, BOM list and technical agreement — and all three feed one completeness gate: make, buy, inspect">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <path d="M24 34 H110 L128 52 V100 H24 Z" fill="var(--brand)" fill-opacity=".1" stroke="var(--brand)" stroke-width="1.6"/>
    <path d="M110 34 V52 H128" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
    <text x="76" y="73" text-anchor="middle" fill="var(--text)">Drawing set</text>
    <path d="M148 34 H234 L252 52 V100 H148 Z" fill="var(--orange)" fill-opacity=".1" stroke="var(--orange)" stroke-width="1.6"/>
    <path d="M234 34 V52 H252" fill="none" stroke="var(--orange)" stroke-width="1.6"/>
    <text x="200" y="73" text-anchor="middle" fill="var(--text)">BOM list</text>
    <path d="M272 34 H358 L376 52 V100 H272 Z" fill="var(--purple)" fill-opacity=".1" stroke="var(--purple)" stroke-width="1.6"/>
    <path d="M358 34 V52 H376" fill="none" stroke="var(--purple)" stroke-width="1.6"/>
    <text x="324" y="73" text-anchor="middle" fill="var(--text)">Tech agreement</text>
    <line x1="76" y1="100" x2="76" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="100" x2="200" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="324" y1="100" x2="324" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="76" y1="120" x2="324" y2="120" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="120" x2="200" y2="132" stroke="var(--gray-4)" stroke-width="1"/>
    <path d="M194 130 L200 140 L206 130 Z" fill="var(--green)"/>
    <rect x="40" y="140" width="320" height="48" rx="6" fill="var(--green)" fill-opacity=".1" stroke="var(--green)" stroke-width="2.2"/>
    <text x="200" y="170" text-anchor="middle" fill="var(--text)">Three asks: make? buy? inspect?</text>
    <text x="200" y="207" text-anchor="middle" font-size="12" fill="var(--text-3)">Flowchart: three documents, three asks, all pass</text>
  </g>
</svg>
```

### 一句话
Three documents, three gates: complete only when all pass.

### 使用场景
**什么时候用**
- After the check chain, preparing drawings and BOM
- Reviewing package completeness (the three asks)
- Changing drawings with BOM and agreement versions kept in step

**什么时候不用**
- How DFM audits — see [[dfm-motor-design|DFM in Motor Design]]
- How reviews run — see [[design-review-process|Design Review]]
- Inspection items — see [[test-overview|Test Overview]]

### 主线位置
当前: 4
标题: Learn the design
说明: The design chain's exit: from computation and judgment into executable documents

1. Issue drawings —— every callout provenanced
2. Write the BOM —— tier and inspection in pairs
3. Set the agreement —— performance acceptance in writing
4. Pass the three asks —— into the output review

### 容易混淆
- vs **Calculation/simulation reports**：reports are process evidence, outputs are execution documents — reports support drawings but never replace them.
- vs **Process cards**：process cards are manufacturing-side documents (parameters); design outputs "make demands on manufacturing" — an upstream/downstream pair.
- vs **BOM vs purchase order**：the BOM carries "tier + inspection requirements"; a purchase order only says "what to buy" — inspection information is the designer's responsibility boundary (see [[magnet-measurement-sorting|Magnet Measurement and Sorting]]).

### 选择题
Which item belongs to the "technical agreement" rather than the drawings?
- A. Spigot fit tolerance
- B. Slot count and slot geometry
- C. Back-EMF constant acceptance range and test method
- D. Bearing-seat dimension
答案: C
解析: The agreement covers performance and acceptance (targets + tests + rules); drawings cover geometry and tolerances — A, B, D are geometric. C is a performance acceptance clause and belongs to the agreement.

### 接下来学什么
- [[design-review-process]] —— complete outputs enter review
- [[change-management-design]] —— what happens when outputs change

### 来源
- GB/T 19001-2016 Quality Management Systems — Requirements, 8.3.5 "Design and development outputs": General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2016
- GB/T 18488.1-2015 Electric Propulsion Motor Systems for Electric Vehicles — Part 1: Technical Specifications: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2015
- GB/T 1800.1-2020 Geometrical Product Specifications (GPS) — Linear Size Tolerances ISO Code System — Part 1: Basis of Tolerances, Deviations and Fits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 1182-2018 Geometrical Product Specifications (GPS) — Geometrical Tolerancing — Tolerances of Form, Orientation, Location and Run-out: State Administration for Market Regulation / Standardization Administration of China, 2018 (published 2018-09-17, effective 2019-04-01)
- GB/T 1804-2000 General Tolerances — Tolerances for Linear and Angular Dimensions without Individual Tolerance Indications: General Administration of Quality Supervision, Inspection and Quarantine, 2000
- GB/T 4458.5-2003 Mechanical Drawings — Indication of Tolerances for Size and of Fits: General Administration of Quality Supervision, Inspection and Quarantine, 2003
- GB/T 755-2025 Rotating Electrical Machines — Rating and Performance: State Administration for Market Regulation / Standardization Administration of China, 2025 (temperature-rise limits)
- GB/T 10068-2020 Mechanical Vibration of Rotating Electrical Machines with Shaft Heights 56 mm and Above — Measurement, Evaluation and Limits: State Administration for Market Regulation / Standardization Administration of China, 2020
- GB/T 10069.1-2006 Measurement of Airborne Noise Emitted by Rotating Electrical Machines and the Limits — Part 1: Method of Measurement: General Administration of Quality Supervision, Inspection and Quarantine / Standardization Administration of China, 2006
- GB/T 4942-2021 Degrees of Protection Provided by the Integral Design of Rotating Electrical Machines (IP Code) — Classification: State Administration for Market Regulation / Standardization Administration of China, 2021
- GB/T 18488-2024 Electric Propulsion Motor Systems for Electric Vehicles: State Administration for Market Regulation / Standardization Administration of China, 2024 (published and effective 2024-05-28)
