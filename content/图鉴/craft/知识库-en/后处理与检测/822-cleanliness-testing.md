## 822. Cleanliness Testing

- id: `cleanliness-testing`
- 主题: `t8`

### 你可能会说

> Before a hydraulic part ships — extract the particles and count them.

### 是什么
Cleanliness testing extracts residual particle contamination from part surfaces, filters it, and quantifies it by mass and size distribution — the contamination gate before hydraulic, fuel and brake components assemble.

It measures not the part's own flaws but how much foreign matter the part carries away; that makes it both an acceptance item and a quantified ruler for the wash process and the assembly environment.

### 别名
Component cleanliness testing、Particle cleanliness testing、Cleanliness inspection、Technical cleanliness

### 正文分点
#### Principle
A prescribed extraction (rinsing, spraying, ultrasound) washes residual particles off the part — above all bores, cavities and grooves, the dirt traps — into extraction fluid; the fluid filters through a membrane and particles are caught on its face; then two quantified routes: gravimetric (total particle mass) and microscopic imaging count (numbers binned by size, with SEM for composition where needed: metal chips, fibre or mineral dust). The output is a table — "how many milligrams, how many particles per size bin" — judged against a spec sheet. The practice was distilled by the automotive world (VDA and its international siblings), whose requirements OEM specs cite and refine.

Every link in that chain can distort, so the testing elements split into five: extraction, filtration, background, quantification and judgement. The two routes divide the labour differently: mass is sensitive to one large particle, counting to many small ones — a spec sheet usually lists both.

#### Two quantified routes: gravimetric and counting
Gravimetric: the membrane is tared, then filtered, dried and reweighed; the gain is the total particle mass. Its strengths are being direct, re-checkable and sensitive to the total amount; its limits are resolution set by the balance and no information about particle size or composition — a passing mass does not prove no dangerous large particle.

Counting: the membrane face is scanned under a microscope and particles are counted in size bins. Typical bins start at 5 µm and split at 5–15, 15–50, 50–100 µm and above 100 µm (typical magnitudes; exact boundaries per technical agreement). It aims straight at the harm: abrasive wear's culprit is micron-scale hard particles, so counts say more about risk than total mass does; the price is sensitivity to sample prep and image thresholds, overlapping particles misread, and low throughput.

Judgement puts the two side by side: a total mass ceiling and per-bin particle maxima must both be met, and some systems add a maximum single-particle size. A report must carry extraction parameters, membrane pore size, blank value and sampling location — miss one and nobody can re-check the data.

#### Why the pre-assembly gate is non-negotiable
Hydraulic, fuel and brake systems' early failures come not from design but contamination: machining chips, burr fragments, lapping paste, assembly dust — riding the fluid to become abrasive wear's starter; hard particles of a few microns to a few hundred microns scar spool faces and clog injector nozzles. These are invisible, and "feels clean" after washing proves nothing — only counting and weighing closes the loop. Cleanliness testing is thus release-mandatory for hydraulic components, injectors, ABS valves and transmission parts, and the yardstick for any wash-line upgrade.

These particles sit at the same scale as the fits: spool-to-sleeve clearance in hydraulic valves is often a few microns (typical magnitude), leaving no room for one hard particle — once inside it does not "wear a little" but crushes, scores and jams, and a servo valve can lose control over a single particle; in an injector it clogs the spray hole and worsens atomisation. Rework after assembly means stripping the machine, replacing parts and flushing the system — far costlier than one report before assembly — so the intercept point has to move upstream; testing is only the data point, while cleanliness management spans incoming parts, washing, assembly and packaging.

#### Credible results presume credible extraction
Cleanliness data's biggest pit is not weighing or counting but "did every particle come down": the wrong extraction mode or force leaves well-attached particles inside and reads falsely clean; over-strong ultrasound shatters large particles, shrinking the whole distribution — equally false. Background control is the other precondition — vessels, membranes and ambient dust all carry backgrounds; a failing blank voids the whole batch. So the procedure locks extraction fluid, volume, mode and force, timing and environment class together — cleanliness testing's value is comparability, and comparability comes from the procedure's rigidity.

Extraction modes each have a fit: rinsing and spraying suit outer surfaces, through-holes and cavities a nozzle can enter; ultrasonic cavitation shakes attached particles out of blind holes; hand shaking and brushing are the least consistent and stay supplementary. Whether it all came down needs no guessing: the residue in a second extraction should be far below the first (threshold per protocol) — comparable amounts mean it did not wash clean.

Locked parameters include fluid type and volume, spray pressure and angle, ultrasonic power and time, extraction sites and order; a change of operator or equipment needs re-confirmation, and sites the method cannot reach need either a fixture change or a borescope check.

#### Blank background and environmental control
The blank is the batch's control group: same fluid, same membranes, same glassware, the full procedure without a part — its mass and background counts are the system's noise. An out-of-spec blank starts with glassware cleaning, the provenance of membranes and fluid, bench dust and gloves — not with suspicion of the part's process.

Environment and handling are part of the procedure too: filtration and weighing belong in a clean bench or a controlled area, membranes handled with tweezers; blanks and samples run in the same batch by the same method. If background fails, a measured "pass" is only noise written another way.

#### Error sources in weighing and counting
Weighing's pitfalls mostly have nothing to do with the particles: membrane hygroscopy, electrostatic attraction, tare and final weight not in the same state (drying and cooling times must match), balance level and calibration. Read resolution is commonly 0.1 mg, down to 0.01 mg in precision work (typical magnitudes); the criterion should be set by the minimum reportable mass, not the balance's nominal value.

Counting's pitfalls are in prep and recognition: uneven membranes, overlapping particles, an image threshold set too loose or too tight all change the count; how particles exactly on a bin edge are assigned (in bin or listed separately) must be fixed in the procedure first, or the same part yields a different verdict from operator to operator.

#### Closing the loop between wash line and cleanliness testing
Cleanliness is the wash step's acceptance ruler and its tuning reference. In an aqueous line the main variables are cleaner concentration and temperature, spray pressure and flow, ultrasonic power and time, rinse stages and water quality, and drying method; change any one and the data can jump a bin — after a wash-line change or a cleaner switch, run a cleanliness validation before ramping up.

Conversely, when cleanliness fails, start with particle composition: metal chips point to deburring and machining residue (see [[deburring]]), fibres to wiping cloths and packaging, mineral dust to environment and tooling wear — composition attributes blame better than totals. Transfer and packaging between washing and testing must also avoid re-contamination.

#### Typical defects
Falsely clean: no blank check or extraction-coverage verification — check the blank and coverage before trusting data. Distribution too small: ultrasound or mechanical force shattering particles (re-extract another way). Membrane blinding: particle load over capacity, the count truncated (split membranes or bigger diameters). High scatter: inconsistent sampling spots or handling — lock the extraction site and technique per spec. Disputes cluster at "boundary bins": particles at the spec's size border — write the counting rule into the procedure beforehand.

There are also "false data" modes: sampling only the outer surface and not the cavities (a wrong sample), exposed by a borescope and a second extraction; a torn or poorly sealed membrane letting particles through, showing low counts but not a low mass; extraction fluid left standing letting particles settle so filtration never transfers them all. These are not "inaccurate measurement" but a procedure not carried through.

Disposition order: first decide whether extraction fell short, background was not subtracted, or counting rules were unclear — then choose re-washing, re-sampling or revising the procedure.

#### Boundary
This card covers only the extraction–filtration–quantification–judgement chain of cleanliness testing and the preconditions for credible results. Deburring and washing themselves belong to [[deburring]], sealing acceptance to [[leak-testing]], the part's own flaws to [[ndt-overview]], surface roughness to [[roughness-measurement]]; cleaner, oil film and ionic residue belong to chemical cleanliness — another system of criteria, outside this card.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Cleanliness testing: particles extracted from the part by prescribed rinse, caught on a membrane, weighed and counted by size">
  <rect x="60" y="96" width="80" height="50" rx="5" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M76 92 q18 -18 44 -4" fill="none" stroke="var(--brand)" stroke-width="2.2"/>
  <g fill="var(--orange)" opacity="0.9">
    <circle cx="152" cy="86" r="2"/><circle cx="168" cy="92" r="2"/><circle cx="160" cy="100" r="2"/>
  </g>
  <path d="M178 86 L232 120 L280 120 L280 148 L232 148 L178 122 Z" fill="none" stroke="var(--gray-4)" stroke-width="1.6"/>
  <path d="M188 96 q22 14 44 20" fill="none" stroke="var(--brand)" stroke-width="1.8" stroke-dasharray="4 3"/>
  <path d="M226 122 v14" stroke="var(--orange)" stroke-width="2.4" stroke-dasharray="3 3"/>
  <rect x="256" y="120" width="48" height="6" fill="var(--surface)" stroke="var(--border)"/>
  <g fill="var(--red)" opacity="0.85">
    <circle cx="266" cy="117" r="2"/><circle cx="282" cy="116" r="1.6"/><circle cx="294" cy="118" r="1.4"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="56" y="82">Part (rinsed)</text>
    <text font-size="12" x="216" y="72">Filter funnel</text>
    <text font-size="12" x="250" y="108">Membrane catches</text>
    <text font-size="12" x="60" y="180">Weigh + count by size → against spec</text>
    <text font-size="12" x="60" y="221.4">A failing blank voids the whole batch</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="150" y1="96" x2="180" y2="96"/>
    <line x1="256" y1="112" x2="272" y2="112"/>
  </g>
</svg>
```

### 一句话
Extract the particles, filter, weigh and count — "it feels clean" must give way to data; and credible data presumes credible extraction and blanks.

### 使用场景
**什么时候用**
- Release acceptance of pumps, valves, injectors and brake valves (contamination-driven systems)
- Wash-process development and wash-line upgrade validation
- Pre-assembly contamination gating and supplier audits
- Cooling water and oil galleries in new-energy powertrains (e-motor housings, battery cold plates)

**什么时候不用**
- Cosmetic surface cleanliness before painting (that is the paint-prep system with its own yardsticks)
- Judging the part's own flaws — that is NDT's ground
- Sealed cavities that cannot be extracted (no sample, no data)
- Cleaner, oil film and ionic residue only — that is chemical cleanliness, another system of criteria

### 主线位置
当前: 1
标题: Cleanliness flow
说明: Extract — filter — weigh and count — judge

1. Extract —— prescribed solvent and force wash particles into fluid
2. Filter —— fluid through the membrane, particles retained
3. Blank check —— vessels' and environment's blanks run first
4. Weigh and count —— membrane mass gain plus binned counts
5. Judge —— mass and count bins against the spec

### 容易混淆
- vs **Deburring**：operation vs acceptance — deburring removes burrs; cleanliness testing certifies the part is clean; poor deburring guarantees failed cleanliness. The difference is the chain role (one does the work, the other certifies it).
- vs **Leak Testing**：dirty vs leaking — cleanliness owns particle contamination, leak testing owns sealing; both are assembly gates for system components but the objects are wholly different. The difference is the failure mode verified.
- vs **NDT**：foreign matter vs body flaws — cleanliness inspects attached contamination (not part of the part's own body); NDT inspects the material's internal and surface manufacturing flaws. The difference is "what is inspected" and defect ownership.
- vs **Surface Roughness**：adhered matter vs the body — cleanliness counts attached particles, roughness measures the body topography left by machining; a passing roughness does not mean clean, and cleaning does not change Ra. The difference is "foreign matter" vs "the body itself".
- vs **Chemical Cleanliness**：particles vs chemical residue — cleanliness counts particles, chemical cleanliness measures cleaner and ionic residue; the criteria and instruments differ.

### 选择题
Why must a hydraulic valve pass quantitative cleanliness testing rather than a visual "looks clean" after washing?
- A. Eyes can see all contaminants
- B. The dangerous particles are micron-scale and invisible — extraction, weighing and counting turn contamination into judgeable data; only then does wash quality close the loop
- C. Cleanliness testing is cheaper than looking
- D. Looking damages the part
答案: B
解析: Hydraulic early wear's culprit is micron-scale particles — eyes miss them by orders of magnitude and cannot quantify; only extracted and counted can results be judged against spec and wash processes tracked; eyes cannot cover microns (A wrong), quantitative testing costs more than looking (C wrong), and looking damages nothing (D wrong).

### 接下来学什么
- [[deburring]] —— contamination's upstream: deburring
- [[leak-testing]] —— the fellow assembly gate: leak testing
- [[ndt-overview]] —— the part's own flaws: NDT overview
- [[roughness-measurement]] —— surface topography: roughness measurement
