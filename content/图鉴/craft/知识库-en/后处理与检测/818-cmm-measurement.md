## 818. Coordinate Measuring Machine (CMM)

- id: `cmm-measurement`
- 主题: `t8`

### 你可能会说

> GD&T's final court — the CMM samples point by point.

### 是什么
The CMM touches the workpiece's surface point by point in an X/Y/Z coordinate frame, software evaluating dimensions and geometric tolerances — precision manufacturing's "final court" of geometric quality.

It upgrades measurement from "taking a caliper to one size" to "judging the whole geometric relationship in one coordinate frame" — one machine checks both size and form.

### 别名
CMM、Coordinate measuring machine、CMM inspection、Tactile coordinate measurement、Coordinate metrology、3D measurement (colloquial)

### 正文分点
#### Principle
The work rests in a granite platform's measurement volume (constant temperature and humidity — precision's environmental premise); a ruby stylus travels the three axes touching the surface point by point — each touch records coordinates; software fits the point cloud into geometry (points, lines, planes, circles, cylinders) and computes size deviation, position, flatness, cylindricity. "Touch — fit — evaluate" is the universal flow; probes run trigger type (point by point — general) and scanning (continuous slides — efficient for form and profile).

Mechanically it is a three-axis motion platform plus probe: the granite table supplies a thermally stable, vibration-damped common datum; air-bearing guides let each axis move with almost no friction. Layout obeys the Abbe principle — the more the measuring axis and the measured dimension are out of line, the more the guide's angular error is amplified by the offset distance; bridge, gantry and cantilever frames are all compromises among stiffness, travel and Abbe arm length.

Errors in the measuring chain stack item by item: scale reading, guide straightness, pitch/yaw/roll in motion, squareness of the three axes, probe trigger force and ball calibration, temperature, clamping, point strategy and fitting; measurement uncertainty is the "suspect band" these items synthesize through an error budget. The classic geometric error family of a three-axis machine has twenty-one terms (6 per axis plus 3 squarenesses — a classic list, indicative); acceptance testing sets a limit on each term.

Tactile measurement records the trajectory of the ruby ball's centre; software must compensate the ball radius back to the part surface along the contact normal — judge the direction wrong and "cosine error" follows; if the ball calibration drifts, the compensation biases the whole batch.

#### Key parameters and typical magnitudes
Keep the magnitudes in mind and the plan stops being abstract (all typical magnitudes, indicative — the machine's acceptance certificate and the metrology procedure govern):
- Accuracy expression: sample specs are often written "E = A + L/B", E the maximum permissible error (micrometres), L the measured length (millimetres); shop-floor frames commonly 2–5 μm plus L/300 in magnitude, high-precision lab frames down to 1 μm.
- Stylus and trigger force: ruby balls commonly 1–5 mm in diameter (0.3–8 mm exists), styli 20–50 mm long in magnitude; trigger force of order 0.1 N — enough to bend a thin wall.
- Judgement capability: measurement uncertainty should sit clearly below the tolerance zone, conventionally 1/10–1/5 of it in magnitude (metrology procedures govern); otherwise conformity judgements do not stand.

#### What it makes
Geometric quality's full acceptance: size tolerances (shaft and bore diameters, positions), geometric tolerances (flatness, perpendicularity, coaxiality, position — all of GD&T), complex contours (blade and die faces — scanned), free-form comparison (to CAD models — color deviation maps showing out-of-tolerance zones). Precision: tactile CMMs reach microns and sub-microns (high-end frames) — among the manufacturing chain's highest geometric arbiters. "Every GD&T callout on the drawing, the CMM can evaluate" — precision parts' final inspection and dispute arbiter.

Evaluation items can be listed in full by the drawing's tolerance classes: size; form (straightness, flatness, roundness, cylindricity); orientation (parallelism, perpendicularity, angularity); location (position, coaxiality and concentricity, symmetry); profile (line profile, surface profile); runout (circular, total); plus dedicated modules for gears and point-cloud-to-CAD deviation comparison.

#### Point strategy decides credibility
How many points, where, how fitted — the same part yields different form errors under different strategies (few points, big "luck factor"): the inspection plan (point schemes designed to the drawing's tolerance zones) is CMM's professional core; "measurement uncertainty" (measurement itself carries an error band — conformity judged with uncertainty in mind) is precision metrology's methodological base. The operator's core skill is not "running the machine" but "designing the plan + reading uncertainty".

Point strategy decomposes into four things: which features, how many points per feature and how distributed, how the datum frame is built, and which fitting criterion is used. Points must cover the tolerance's sensitive direction, avoid burrs and chamfers, and spread evenly over the surface — a flatness from three points is mathematically valid and engineeringly untrustworthy; few points make the "luck factor" large.

Datum and coordinate frame: the drawing's datum scheme must be realised on the part's actual features to build the frame; a misaligned frame shifts or rotates every position result — "wrong datum, data dead". Automotive practice locates on a reference-point system (RPS); gauges and the CMM must share one datum scheme before the numbers can be compared.

Fitting and judgement: minimum zone, least squares, maximum inscribed and minimum circumscribed are different criteria — the same points can give different roundness, coaxiality and position values; conformity must include measurement uncertainty.

#### Process window: how to measure validly
Environment comes first: the 20 °C standard reference temperature, a controlled, isolated, clean room; parts coming from the shop must soak to room temperature (of order hours for large parts), and air-conditioner draughts must not blow across the part to create a local gradient. Thermal compensation needs the material's expansion coefficient (steel 11–12×10⁻⁶/°C, aluminium 23×10⁻⁶/°C in magnitude), but compensation is a model while gradients are reality.

Fixturing principle: locate firmly, clamp lightly. Thin walls use adjustable soft multi-point supports and low clamping force, and form is measured free-state where necessary; keep clamping force away from measured features so elastic distortion is not pressed in. Choose ball diameter and stylus length per feature; re-qualify the probe after a stylus change, a crash or a clear temperature change.

Fix the program: repeated measurements compare only under the same program; point scheme, fitting algorithm, filtering and compensation settings go into the program and records, with changes logged; first articles measure the full item list, production lots sample a fixed subset.

#### Typical defects
Thermal drift: shop temperature swings expanding metal (20 °C standard — large parts need compensation). Stale probe calibration: the ruby ball's calibrated diameter (the reference sphere checked every shift) — stale calibration is systematic bias. Clamping distortion: fixturing force warping thin walls (what is measured is "the clamped shape"). Too few points: distorted form evaluation (a plan problem). CMM's quality system stands on "temperature + calibration chain + inspection plan" — lose a pillar and no data is trustworthy.

More high-frequency failures: a wrong datum alignment (position results offset wholesale — re-measuring is "reliably wrong"); a probe crash without re-qualification (ball or stem length offset — systematic bias); a bent or loose stylus (repeatability fails first); vibration and temperature steps; a wrong software convention (units, filtering, compensation, algorithm) — "the machine is fine, the program is wrong" is the hardest to find.

To judge whether data can be believed, look at repeatability first: touch one point ten times and read the range (typically micron to sub-micron magnitude, indicative), then reproducibility (another operator, another fixturing). Bad repeatability: check the probe and vibration; bad reproducibility: check the datum and the plan — not the part first.

#### Failure criteria of the measuring system
A CMM's "failure" is not one wrong size but the whole conclusion losing credibility; criteria come in four layers: equipment (acceptance test out of tolerance, guide or air supply fault, rusted reference sphere, overdue calibration); probe (ball calibration overdue, bent stylus, crash without re-qualification); program and datum (wrong alignment, wrong algorithm settings); people and records (unqualified operator, missing records, no traceability). Fail any layer and the whole data set is scrapped and re-measured.

Triggers for re-measurement or re-qualification: two or more similar anomalies in a batch, a first article disagreeing with a re-check, a probe crash, a temperature step beyond the control band, results departing from historical trend; re-measuring means re-qualifying the probe, rebuilding the datum, changing operator and fixturing, and judging the part only after the error source is confirmed.

#### Boundary: how far this card goes
This card covers the CMM's principle, parameters, point plans and failure criteria; it does not unfold how to read every GD&T symbol, nor cite any industry's acceptance clauses; numeric conventions defer to the drawing and the inspection procedure.

Flaw detection goes to [[ndt-overview]] — this card owns geometry, NDT owns material; internal 3D structure goes to [[industrial-ct]]; surface roughness to [[roughness-measurement]]; where the measured precision comes from, look back at [[grinding]]. Large structures on site and machine-tool touch probes are out of scope.


### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="CMM: the probe travels the X/Y/Z axes, the ruby tip touching the surface point by point to gather coordinates">
  <rect x="70" y="40" width="14" height="140" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="70" y="40" width="200" height="14" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="256" y="40" width="14" height="90" fill="var(--gray-4)" opacity="0.45"/>
  <rect x="256" y="122" width="34" height="12" rx="3" fill="var(--brand)" opacity="0.85"/>
  <line x1="290" y1="134" x2="290" y2="146" stroke="var(--brand)" stroke-width="2.4"/>
  <circle cx="290" cy="150" r="5" fill="var(--red)"/>
  <rect x="110" y="150" width="150" height="30" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g fill="var(--orange)">
    <circle cx="140" cy="150" r="2.6"/><circle cx="180" cy="150" r="2.6"/><circle cx="230" cy="150" r="2.6"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="50" y="30">Z axis</text>
    <text font-size="12" x="150" y="30">X bridge</text>
    <text font-size="12" x="276" y="30">Y axis</text>
    <text font-size="12" x="302" y="142">Ruby tip</text>
    <text font-size="12" x="112" y="196">Touch points (surface by surface)</text>
    <text font-size="12" x="60" y="221.4">Clamping distorts too: clamp thin walls light</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="296" y1="148" x2="286" y2="152"/>
  </g>
</svg>
```

### 一句话
Points touched in a three-axis frame, software judging form — precision geometry's final court.

### 使用场景
**什么时候用**
- Precision parts' final inspection (gearboxes, housings, dies)
- Geometric tolerance acceptance (all of GD&T)
- First-article and process validation (new products, die acceptance)
- Dispute arbitration (conformity judged with uncertainty)
- Die and gauge surface acceptance (guide faces, surface profiles)

**什么时候不用**
- Volume inline full checks (tempo forbids — sampling plus gauges)
- Soft deformable materials (probe pressure distorts — optical instead)
- Large structures on site (laser trackers instead)
- Single dimensions taken on the floor (calipers, micrometers, dedicated gauges are cheaper)
- Surface roughness and internal material flaws (belong to roughness measurement and NDT)
- In-tempo 100% sorting (dedicated gauges, vision systems, inline probes are faster)

### 主线位置
当前: 1
标题: CMM flow
说明: Environment — calibration — plan: three pillars

1. Confirm environment —— temperature and humidity stable; the work soaked
2. Calibrate the probe —— reference sphere qualifies the system
3. Build coordinates —— part coordinate system from the datums
4. Touch and evaluate —— points per plan, fitted and judged
5. Report —— results with uncertainty statement

### 容易混淆
- vs **Calipers/Micrometers**：hand gauges vs coordinate system — calipers take single sizes (fast, on the floor); CMM evaluates full geometry (complete, slow, precise); "floor gauges for speed, CMM for the final word". The difference is capability and role.
- vs **Optical/Laser Scanning**：contact vs contactless — tactile CMM is precision (microns, arbiter-grade); optical scanning is fast with dense clouds (large curves, soft parts) a tier coarser; "arbitration touches, speed scans". The difference is precision vs tempo.
- vs **Laser Tracker**：room vs large space — CMMs judge small/medium parts in the lab; trackers measure huge structures where they stand (aircraft assembly); "in the room CMM, on the floor tracker". The difference is spatial scale.
- vs **Machine-tool touch probe**：offline arbiter vs in-process alignment — a machine probe aligns and monitors in the machine's own frame, limited by machine accuracy, thermal distortion and the cutting environment; the CMM arbitrates in an independent metrology room — "online for speed, offline for the truth". The difference is environment and purpose.

### 选择题
A thin-wall aluminum housing measures out-of-flat on the CMM; re-measured with different fixturing it passes. The likeliest cause?
- A. Machine precision drifted
- B. Clamping force warped the thin wall — what was measured was "the clamped shape", not free state; flexible parts need minimal force, soft multi-point support or free-state scanning
- C. Ambient temperature changed
- D. A software bug
答案: B
解析: Thin walls' "unmeasurability" is usually fixturing — the part already distorted in the fixture, so of course it reads out of spec; the counters are light clamping, soft multi-point supports or free-state scanning; passing again under the same setup clears machine and software (A, D), and thermal drift does not follow fixturing (C).

### 接下来学什么
- [[grinding]] —— revisit the precision's source: grinding
- [[ndt-overview]] —— inspection's other half: the NDT overview
- [[roughness-measurement]] —— geometry's other half: surface roughness measurement
- [[industrial-ct]] —— internal geometry in 3D: industrial CT inspection
