## 804. Non-Destructive Testing Overview

- id: `ndt-overview`
- 主题: `t8`

### 你可能会说

> Which inspection for a critical part — five methods, four questions.

### 是什么
NDT (non-destructive testing) is the umbrella for probing flaws without destroying the part — the five conventional methods (UT, RT, MT, PT, ET) each own a stretch of the problem and together form manufacturing's quality hub. "Non-destructive" means the part's geometry and properties are left intact, yet inspection still applies a physical field (demagnetization afterwards, radiation protection, couplant). This overview answers which field to send in, given the flaw, the material and the geometry.

### 别名
NDT、Non-destructive testing、Non-destructive inspection (NDI)、Non-destructive evaluation (NDE)、Flaw detection (colloquial)

### 正文分点
#### Principle
Each method "sees" flaws through a physical field: ultrasonic (sound reflecting at interfaces — internal volumetric flaws + thickness), radiographic (X/γ transmission differences imaging — weld internals on film or digitally), magnetic particle (magnetized ferromagnets' leakage fields holding powder — surface and near-surface cracks), penetrant (capillarity drawing dye into surface-opening flaws, developer pulling it back out), eddy current (induced currents perturbed by flaws — conductors' surfaces). "For a flaw to be seen, a field must first be disturbed by it" — method selection's first question.

The five share one causal chain: source → interaction with the material → perturbation by the flaw → signal → interpretation. A field's wavelength, penetration depth and attenuation bound resolution and reachable depth at once — ultrasound resolves millimetre-scale flaws yet cannot punch through coarse grains; eddy current's skin depth shallows as frequency rises, trading depth for resolution. A flaw leaves a signal only when it matches the field — the physical reason no method is universal.

#### Physical quantities of the five methods
Keep the magnitudes in mind and selection stops being hand-waving (all figures are typical magnitudes; standards and procedures govern):
- UT: 0.5–15 MHz, welds and forgings commonly 2–5 MHz; in steel the longitudinal wave runs about 5900 m/s, the shear wave about 3230 m/s, and at 5 MHz the wavelength is about 1.2 mm (calculated), so the detectable scale starts at a few tenths of a millimetre; it needs a couplant and is limited by coarse grains and complex surfaces.
- RT: tube voltage from tens to two or three hundred kV for thin sections; Ir-192 and Co-60 for medium to thick sections; image-quality indicators gauge sensitivity, commonly requiring wire diameters of one to a few percent of thickness; cracks parallel to the beam are a blind spot.
- MT: ferromagnets only; AC favours the surface, DC reaches the near surface (a few mm); the field must cross the crack; demagnetize after inspection.
- PT: any non-porous material, surface openings only; pre-clean → penetrate → remove → develop → observe, dwell on the order of ten-plus minutes, temperature constrained by standards.
- ET: conductors, tens to hundreds of kHz (typical), surface and near surface only; fast — the standard for inline tube, rod and wire inspection.
- Overall: the conventional five reliably find flaws from a few tenths of a millimetre to a few millimetres (typical); anything smaller belongs to CT, microscopy or destructive analysis.

#### What it makes
Whole-flow gating of cast, forged, welded and machined parts: casting shrinkage and porosity (RT, UT), forging flakes and inclusions (UT), weld cracks and lack of fusion (RT + UT — pressure-vessel welds' 100% inspection by code), machined-surface cracks (MT, PT, ET), in-service periodic inspection (pressure piping, rail axles, aircraft structure — in-service NDT is safety's base). Four questions pick the method: surface or internal flaw? Magnetic or conductive? Geometrically reachable? Quantify or merely detect? — answer those and the method is chosen.

The application splits by gate: incoming goods (bar stock for internals, plate for laminations), in-process (cracks after welding and heat treatment, grinding cracks), in-service (periodic inspection); inspection buys information in four grades: present → where → how big → what it is. In automotive, die-cast housings and trays go to RT or CT for porosity, axle forgings to UT, gear grinding cracks to MT or PT.

#### Method selection and the process window
The four questions expand into a decision table:
- Where is the flaw: surface-opening → PT; ferromagnetic surface or near-surface → MT; conductive surface or near-surface → ET; internal → UT, RT, CT.
- Material: ferromagnetic → MT; non-magnetic conductor → ET; non-conductive non-porous → PT; porous, coarse-grained, composite → PT fails and UT is limited, while RT and CT stay firmer.
- Geometric reach: can the probe touch, the film be placed, the coil be threaded; cavities and closed structures go to CT or endoscopy; tight spaces to phased array or flexible probes.
- What information: presence only → fast inline methods; size and depth → UT, RT; three-dimensional shape → CT.

The process window turns a method into a procedure: surface preparation, source or probe and energy, sensitivity (reference blocks), scan coverage (adjacent scan bands overlapping on the order of 10–20%, as the procedure requires), timing and records. A procedure missing one parameter makes the conclusion irreproducible.

Timing is a hidden parameter: low-alloy high-strength thick plate is inspected some time after welding (commonly on the order of 24 h, per standard), or hydrogen-assisted delayed cracks have not yet appeared; stress-relief annealing can trigger cracking, so final inspection often follows heat treatment.

#### The five methods' complementary map
RT sees "volumetric flaws" (pores, inclusions — plain-film imaging) but misses cracks parallel to the beam; UT sees "planar flaws" (cracks, lack of fusion — reflection-sensitive) but struggles with rough surfaces and complex geometry; MT covers ferromagnets' surface and near-surface only; PT covers all non-porous materials' surface openings; ET covers conductors' surfaces + automated inline inspection (tube/rod/wire lines' standard). No universal method — "combined inspection" (weld RT + UT) is critical parts' norm. "Method combinations cover the risk" is NDT's engineering mindset.

Blind spots covering each other is what a combination really buys: RT fears parallel cracks and shadowing; UT fears the near surface (typically a few mm), coarse grains and irregular geometry; MT fears the wrong field direction; PT fears closed openings; ET fears depth. So welds run surface MT or PT → volumetric UT → RT on record, while forgings run UT as the mainstay with MT for the surface.

#### Inspection levels, coverage and acceptance
Detection level governs how finely you look — a higher level means fuller coverage, a stricter procedure and higher cost (weld UT splits into levels A/B/C per GB/T 11345); acceptance level governs how strictly you judge — how large a flaw is rejectable and which flaws are permitted. Looking finely but judging loosely is wasted work. Acceptance criteria must state the permitted flaw types and sizes, the sizing method (equivalent, length, counting) and the repair/re-inspection rules; cracks in load-bearing structure are near zero-tolerance. 100% inspection does not equal 100% confidence — the probability of detection (POD) is never 1 even for critical flaws; reliability stacks complementary methods, blind reference blocks and complete records.

#### Typical defects
Missed detection: wrong method (RT for a crack parallel to the plate — unfavorable geometry), insufficient sensitivity (no reference-block calibration), under-qualified staff (NDT is a certified trade — a graded qualification system). False calls: irrelevant indications (MT's non-relevant displays, PT's contamination ghosts) — re-check and sectioning verify. Over-rejection: judging acceptable indications as scrap (acceptance standards — rating is technical and economic). NDT's management core is the trio "personnel qualification + equipment calibration + written procedures" — it inspects "the invisible", and the system's credibility decides everything.

Missed detection breaks into five causes: wrong method, insufficient sensitivity, insufficient coverage, geometric shadowing, misreading. False indications come from MT non-relevant displays, PT contamination, film artefacts and UT reflections. Response: re-inspect first (change method, angle, person), section when doubt remains, and qualify the process for batch problems.

#### Failure criteria of the inspection system
An inspection system fails not only by missing one flaw, but by the whole conclusion losing credibility; the criteria come in four layers: equipment (sensitivity check out of tolerance, probe decay, weak source, corroded reference block, overdue calibration — any one voids the batch's conclusion); personnel (expired, out of scope, fatigued; level I executes, level II evaluates, level III writes procedures — see GB/T 9445 and ISO 9712); procedure (work card and standard editions mismatched, wrong acceptance level); records (missing images, untraceable, a broken repair/re-inspection chain). Signals that trigger re-inspection: two or more similar false calls in one batch, first and re-check disagreeing, a third party finding a discrepancy. An inspection conclusion without system support counts no more than a reading without calibration.

#### Scope: what this card covers
This card covers only the five methods' selection map, their complementarity, inspection levels and system credibility; it does not open probe parameters or exposure curves. Ultrasound belongs to [[ultrasonic-testing]], radiography to [[radiographic-testing]], magnetic particle to [[magnetic-particle-testing]], penetrant to [[penetrant-testing]], eddy current to [[eddy-current-testing]]; internal 3D imaging to [[industrial-ct]], metallography to [[metallographic-analysis]], dimensions and form to [[cmm-measurement]], sealing to [[leak-testing]], cleanliness to [[cleanliness-testing]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="NDT's five methods: UT, RT, MT, PT and ET, each with its own physical field and flaw domain">
  <g fill="none" stroke="var(--brand)" stroke-width="2">
    <rect x="46" y="60" width="62" height="76" rx="6"/>
    <rect x="118" y="60" width="62" height="76" rx="6"/>
    <rect x="190" y="60" width="62" height="76" rx="6"/>
    <rect x="262" y="60" width="62" height="76" rx="6"/>
    <rect x="334" y="60" width="62" height="76" rx="6"/>
  </g>
  <path d="M66 76 h22 l-6 12 h8" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <circle cx="149" cy="78" r="7" fill="var(--orange)"/>
  <path d="M136 90 l10 34 M162 90 l-10 34" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M210 76 v40 M222 76 v40" stroke="var(--brand)" stroke-width="2"/>
  <path d="M204 96 h24" stroke="var(--orange)" stroke-width="2.4"/>
  <rect x="206" y="118" width="30" height="8" fill="var(--orange)" opacity="0.7"/>
  <path d="M293 76 q-14 22 0 44" fill="none" stroke="var(--orange)" stroke-width="3"/>
  <path d="M359 84 q-10 16 0 32 M359 100 l12 4" fill="none" stroke="var(--orange)" stroke-width="2"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="58" y="158">UT</text>
    <text font-size="12" x="130" y="158">RT</text>
    <text font-size="12" x="202" y="158">MT</text>
    <text font-size="12" x="274" y="158">PT</text>
    <text font-size="12" x="330" y="158">ET</text>
    <text font-size="12" x="52" y="196">Volumetric</text>
    <text font-size="12" x="122" y="196">On record</text>
    <text font-size="12" x="192" y="196">Magnetic</text>
    <text font-size="12" x="266" y="196">Openings</text>
    <text font-size="12" x="322" y="196">Conductor</text>
    <text font-size="12" x="23.8" y="221.4">Four questions: internal or surface? magnetic? reachable?</text>
  </g>
</svg>
```

### 一句话
Five methods borrow five fields to "see" flaws — no universal method; combinations covering the risk are the engineering answer, and credibility rests on the trio of people, equipment and procedure.

### 使用场景
**什么时候用**
- Critical load-bearing parts' defect gating (cast/forged/welded shipment)
- Code-mandated items (pressure vessels, piping, lifts, cranes)
- In-service equipment's periodic assessment
- Failure analysis (image first, section later)
- First-article validation for a new process (inspection capability itself needs qualifying)
- Incoming quality and supplier-capability audits

**什么时候不用**
- Full inspection of unimportant parts (sampling or exemption is cheaper)
- Porous non-metals (PT fails; composites go to UT C-scan)
- When only microstructure matters and the flaw location is known (metallography or sectioning is cheaper)
- Geometrically unreachable and not disassemblable (change the design first)
- Commodity items of very low unit value in huge volumes

### 主线位置
当前: 1
标题: Choosing among the five
说明: Flaw location + material + geometry, three questions pick the method

1. Define the flaw — volumetric or planar, surface or internal
2. Confirm the material — magnetic? conductive? porous?
3. Geometric reach — can the face be approached
4. Choose the method — one of five, or a combination
5. Standard acceptance — rate and judge by code

### 容易混淆
- vs **Destructive Testing**：non-destructive vs sectioning — NDT spares the part (100% possible); destructive tests (tensile, impact, metallography) inform deeply but scrap the piece. The difference is the price of the test.
- vs **Metallographic Analysis**：macro-flaw hunting vs micro-analysis — NDT locates flaws; metallography reads structure and mechanism (in failure analysis: NDT locates, metallography explains). The difference is the analysis level.
- vs **CMM Measurement**：flaws vs dimensions — NDT hunts internal and surface defects; CMM measures geometry and tolerances; "inspection finds flaws, measurement finds size". The difference is the object.
- vs **Industrial CT**：two-dimensional projection vs three-dimensional tomography — radiography is one projection, flaws stack through the thickness and depth is hard to judge; CT reconstructs a volume and measures position, size and shape, but the equipment is costly and cycle time slow. Batch screening uses RT, complex parts use CT. The difference is the information dimension.

### 选择题
Why do pressure-vessel welds accept by "RT + UT" together rather than either alone — the engineering reason?
- A. Two methods are cheaper
- B. The methods' sensitivity domains complement — RT images pores and inclusions but misses parallel cracks; UT is sensitive to planar cracks but blind to small pores; the pair minimizes missed-detection risk
- C. Codes demand two for form's sake
- D. UT stands in when the RT machine breaks
答案: B
解析: Critical parts' NDT logic is "complementary coverage" — flaw types vary (pores + cracks + lack of fusion) and each method has blind spots; the combination is risk-minimization's engineering answer; it costs more, not less (A), and codes encourage combinations but the mechanism is the root (C).

### 接下来学什么
- [[ultrasonic-testing]] —— internal flaws' mainstay: ultrasonic testing
- [[radiographic-testing]] —— the weld's film: radiographic testing
- [[magnetic-particle-testing]] —— surface cracks in ferromagnets: magnetic particle testing
- [[industrial-ct]] —— from projection to volume: industrial CT
