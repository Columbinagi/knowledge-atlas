## 830. Residual Stress Measurement

- id: `residual-stress-testing`
- 主题: `t8`

### 你可能会说

> Did the peening's compression land? — diffraction delivers the proof.

### 是什么
Residual Stress Measurement quantifies the self-balanced stresses inside an unloaded workpiece — X-ray diffraction and the hole-drilling method are the two mainstays, and strengthening processes like peening and burnishing collect their acceptance evidence from it. What it measures is not "how strong the material is" but "how much force is pre-planted, in which direction, how deep" — readings are taken by spot, direction and depth, not averaged per batch.

### 别名
Internal stress measurement、X-ray stress measurement (diffraction)、Blind-hole stress measurement、Residual stress analysis

### 正文分点
#### Principle
After cutting, grinding, heat treatment and welding, the material carries internally balanced stress — the external load gone but the stress remaining: residual stress. Two main roads measure it: X-ray diffraction uses lattice spacing as a "strain gauge" — stress stretches or compresses the lattice, shifting diffraction angles; readings at several incidence angles back-calculate the surface stress (non-destructive, probing the top few to tens of microns); the hole-drilling method bonds a rosette at the point, drills a small blind hole, and the released strain reads the original stress at that depth (micro-destructive; step-drilling extends it into a profile). One is surface, one is inside; one non-destructive, one micro-damaging — chosen by whether damage is allowed and how deep a profile is needed.

The property that matters most about residual stress is "self-balance": cut any section and tension and compression come in pairs with zero net resultant; so with no external load the measured point still carries forces that can be released, or "seen" by diffraction. Three disciplines follow: direction, depth, history — stress is the sum of process steps, not a material constant.

By range of action there are three classes: first-kind macro stress balances at part scale and is the main target of both main methods; second-kind lives between grains, third-kind comes from lattice defects. The diffraction peak shift mainly reflects the first kind.

#### Where residual stress comes from
Residual stress is the product of "non-uniformity" — plastic deformation, temperature or phase change, any of them non-uniform leaves a self-balanced force after cooling or unloading. In a casting, thick and thin sections cool at different rates: the thin sections shrink first and are pulled by the thick. A weld bead and its heat-affected zone are constrained by cold metal, contraction is blocked, and tension often appears nearby. Grinding heat easily leaves tension in the skin; peening and burnishing deliberately plant compression. The source decides the measuring points: welds at the bead and HAZ, grinding at the skin and along grind marks, strengthened parts at the skin and through the layer.

#### X-ray diffraction: lattice spacing as a strain gauge
Bragg's law is the starting point: X-rays of wavelength λ diffract coherently only at 2d·sinθ = λ — when lattice spacing d is stretched or compressed, the diffraction angle θ shifts with it. The peak shift converts to strain ε = Δd/d, then to stress by Hooke's law. The surface is treated under the plane-stress assumption (normal stress zero), using the sin²ψ method: several incidence angles ψ at the same point, the peak shift linearly fitted against sin²ψ, slope proportional to the stress in that direction — positive slope is tension, negative is compression; the linearity itself is a credibility indicator.

Equipment and parameters: a stress instrument consists of an X-ray tube and a detector; the target sets the characteristic wavelength and penetration depth — Cr targets are common for ferrite in steel. Spot size is typically a few millimetres (typical magnitude); ψ angles usually take symmetric values within ±45°. Before measurement, calibrate d0 on a stress-free specimen of the same material — a zero offset shifts all readings.

#### Hole-drilling: listening to the release
The hole-drilling method works the other way: it does not read the lattice but "digs a little stress away and measures how much it releases". A three-direction rosette (0°, 45°, 90°) goes on the point, a shallow blind hole is drilled at its centre, the stress the material carried around the hole is released, the strain gauges read the released strain and back-calculate the original stress — three directions solve the in-plane principal stresses and their directions. Step-drilling yields the profile along depth.

Hole diameters commonly run from one to several millimetres with depth around the diameter (typical magnitude); drilling must stay centred with steady feed — once the hole edge yields new plasticity the release coefficients distort; when stress exceeds about one-third to one-half of the yield strength (common industry rule) a plasticity correction is needed. Hole-drilling is micro-damaging and field-capable, the workhorse for large components; the cost is a hole, so precision faces are avoided.

#### Other methods and how to choose
Other methods each have a window: ultrasonic methods rely on acoustoelasticity, portable and able to reach some depth, but need calibration on the same material; magnetic methods (Barkhausen noise and the like) are fast on ferromagnetic materials, good for trend judgement, limited in accuracy; neutron diffraction can penetrate tens of millimetres to measure interior stress but depends on large facilities; the contour method cuts the part and measures its deformation to back out the whole stress field. Choose by three questions in order: how deep, is damage allowed, how fast and how accurate.

#### Why it is strengthening's acceptance language
Fatigue crack birth and growth answer directly to surface stress state: tension opens cracks, compression "presses" them shut. Peening's and burnishing's entire value is planting residual compression in the skin — a layer you cannot see or touch, proven only by diffraction ("is the compression really in, how deep, what peak"); stress-relief annealing's effect likewise closes its loop with measurement. So strengthening's process development (parameter tuning) and volume acceptance (sampled compression fields) both take residual stress measurement as the yardstick — without it, strengthening is guesswork.

Acceptance usually reads three numbers: surface value, in-layer peak, compressive-layer depth — peak and layer depth decide the anti-fatigue effect more than the surface value, and strengthened parts often need a profile; stress-relief parts look at "how much was removed", measuring the same spot before and after and comparing with the baseline.

#### The non-destructive boundary and the profile's price
Diffraction is non-destructive but "sees" only the skin — drawing compression's depth profile (the complete evidence) demands electropolishing layer by layer and measuring each; the peeling itself adds new stress-release error, corrected per procedure. Blind-hole gives profiles directly but leaves a hole (micro-damage; precision faces choose non-critical zones). Diffraction is fussy about surfaces: roughness, oxide and decarb all disturb it — points are usually electropolished first. The result is a 3D tensor's projection at the point — point planning must pair with load analysis, or you "collect numbers and answer nothing".

A profile is not "keep peeling and keep measuring": each peeled layer breaks the remaining material's balance, so layer-removal corrections must be applied to remove the peeled layers' contribution; the deeper the peel the heavier the correction. Diffraction profiles usually run to the one-to-two-millimetre magnitude; deeper switches method. Electropolishing must remove the disturbed and oxide layers without overshooting the compressive layer to be measured — "how far to polish" belongs in the procedure.

#### How to set parameters: points, direction, depth and criteria
Points come from load analysis: first look at loads and failure modes, list the stress hot spots (fillets, welds, tooth roots), then fix points and counts; uniform scatter is the most common waste. Direction follows the principal stress; when principal directions are unknown, measure three directions. Depth follows the question: surface quality only measures the skin, strengthening acceptance takes a profile, and suspected through-thickness cases pair hole-drilling or deeper methods.

Criteria follow the process specification, not a universal pass value: the same 200 MPa (illustrative value) is dangerous in a tension zone and a credit in a compression zone. Strengthened parts judge whether peak and layer depth meet target; stress-relief parts judge whether stress fell below the allowed limit. A report carries three things: point locations and directions, method and parameters, uncertainty and the basis for the verdict.

#### Typical defects
High scatter: poor surface prep (grind marks disturbing diffraction — switch to electropolishing) or strong texture (grain orientation skewing diffraction — change the reflecting plane or widen statistics). Distorted profiles: peeling corrections skipped, the whole stress profile drifting. Eccentric holes and edge plasticity: tilted drilling or a heavy final feed falsifying release coefficients. "Normal numbers, yet it failed": points never placed in the true high-stress zone — plan points from load analysis, not uniform scatter. Residual stress data always reads with "which spot, which direction" attached.

There are also several "instrument right, data wrong" cases: stress-free calibration skipped, or the calibration specimen's material or structure mismatched with the workpiece — the whole curve shifts; surface preparation overdone, removing the layer that was to be measured; field interference (temperature, vibration) distorting the peak. Misreading the report is common too: taking one direction's stress as the maximum principal stress, taking the surface value as the peak, reporting a number without a depth.

#### Boundary statement
Boundary: this card covers only how to measure residual stress — sources, principle and parameters, method selection, point criteria and data misreading. The peening process itself belongs to [[shot-peening]], burnishing to [[burnishing]], stress-relief annealing to [[stress-relief-annealing]], hardness testing to [[hardness-testing]], metallography to [[metallographic-analysis]], roughness to [[roughness-measurement]], grinding to [[grinding]], and the NDT overview to [[ndt-overview]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Residual stress, two ways: X-ray diffraction reading surface stress non-destructively, blind-hole drilling releasing strain into a profile">
  <rect x="56" y="120" width="120" height="40" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <rect x="70" y="70" width="26" height="34" rx="3" fill="var(--brand)" opacity="0.8"/>
  <path d="M96 104 L136 122 M96 104 L156 116" stroke="var(--orange)" stroke-width="1.8"/>
  <path d="M136 122 L152 112 M156 116 L160 128" stroke="var(--orange)" stroke-width="1.6"/>
  <path d="M136 122 l14 -6 l6 12" fill="none" stroke="var(--orange)" stroke-width="1.4" stroke-dasharray="3 3"/>
  <rect x="252" y="120" width="110" height="40" rx="3" fill="var(--bg-soft)" stroke="var(--border)"/>
  <path d="M295 120 a7 7 0 0 0 14 0" fill="var(--surface)" stroke="var(--red)" stroke-width="2"/>
  <g stroke="var(--brand)" stroke-width="1.8" fill="none">
    <path d="M282 104 l14 14 M322 104 l-14 14"/>
  </g>
  <g fill="var(--orange)">
    <circle cx="280" cy="132" r="2.2"/><circle cx="324" cy="132" r="2.2"/>
  </g>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="60" y="60">X-ray diffraction (contactless)</text>
    <text font-size="12" x="248" y="46">Blind hole · profile</text>
    <text font-size="12" x="36" y="182">Angle shifts back-calc stress</text>
    <text font-size="12" x="228.4" y="182">Released strain back-calcs</text>
    <text font-size="12" x="50.2" y="221.4">Read with spot + direction: points from load analysis</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="86" y1="66" x2="84" y2="70"/>
    <line x1="302" y1="66" x2="302" y2="110"/>
  </g>
</svg>
```

### 一句话
Diffraction reads lattice spacing as a strain gauge, blind holes listen to the release — whether compression landed, it decides.

### 使用场景
**什么时候用**
- Strengthening processes' development and acceptance: peening, burnishing (compression-field evidence)
- Stress-relief annealing's effect loop
- Grinding burn, weld distortion and failure analyses' stress evidence
- Field inspection of large components (hole-drilling, portable diffractometers)
- Comparison re-measurement after a process change

**什么时候不用**
- General measurement with no decision attached (dear; points need logic)
- Fatigue life's sole basis (coupon fatigue tests still pair)
- Diffraction on ultra-deep profiles (peeling is dear; blind-hole or simulation instead)
- Field sites where the surface is too poor to prepare (roughness and oxide ruin the data)
- Routine dimensional inspection (that is the gauge's job)

### 主线位置
当前: 1
标题: Residual stress flow
说明: Surface prep, diffraction or drilling, profile conversion

1. Plan points —— locations, directions and counts from load analysis
2. Surface prep —— electropolish the disturbing layers
3. Diffraction —— multi-angle readings back-calculate surface stress
4. Extend the profile —— electropolish layerwise or drill-step as needed
5. Judge —— against the process spec's compression field

### 容易混淆
- vs **Stress-Relief Annealing**：process vs proof — annealing relieves stress; measurement quantifies "how much is left"; process and acceptance, paired. The difference is role (one works, one certifies).
- vs **Hardness Testing**：stress state vs strength proxy — hardness measures "resistance to deformation"; residual stress measures "the force pre-planted inside"; strengthened parts measure both but to different questions (did hardness land? did compression go in?). The difference is the physical quantity.
- vs **Mechanical Testing**：loading tests performance vs no-load measures internal force — mechanical testing gives "how much it can bear", residual stress measurement gives the state of "how much force is pre-planted"; the former destroys the specimen, the latter is only micro-damaging. The difference is testing performance vs testing state.
- vs **Metallography**：a pairing — metallography reads structure (martensite, deformed layers); residual stress reads mechanical state; grinding burn's full evidence is "metallography diagnoses, stress quantifies". The difference is information dimension.

### 选择题
Why do shot-peened leaf springs sample residual stress profiles rather than surface hardness alone?
- A. Hardness testing cannot be used on spring steel
- B. Peening's value is the planted compressive layer — the profile's peak and depth directly decide the anti-fatigue effect, while hardness only reflects strengthening indirectly and yields no stress-field evidence
- C. Residual stress testing is cheaper than hardness
- D. Hardness has nothing to do with strengthening
答案: B
解析: Leaf springs fail by fatigue; acceptance must prove "the compression field landed" — the diffraction profile gives peak and depth directly; hardness works fine on spring steel as a secondary (A wrong), residual stress testing costs more than hardness (C wrong), and hardness relates to strengthening only indirectly (D wrong).

### 接下来学什么
- [[shot-peening]] —— the process it audits most: shot peening
- [[burnishing]] —— compression's other planter: roller burnishing
- [[stress-relief-annealing]] —— the stress-relief process it audits: stress-relief annealing
- [[hardness-testing]] —— the surface metric often paired with it: hardness testing
