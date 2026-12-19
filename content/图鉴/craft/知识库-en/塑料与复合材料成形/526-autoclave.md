## 526. Autoclave Molding

- id: `autoclave`
- 主题: `t5`

### 你可能会说

> Aerospace structure porosity is a hard gate — into the autoclave.

### 是什么
Autoclave molding cures a vacuum-bagged prepreg laminate stack inside a heated, pressurized vessel — the quality benchmark of aerospace composite structures and the lowest-porosity curing route. Its fundamental difference from press molding lies in the pressure source: gas inside the vessel presses isostatically, from every direction, rather than a press squeezing against a projected area, so the mold needs only a single-sided surface and complex, large parts are pressed evenly.

### 别名
Autoclave curing、AC process、Prepreg autoclave process

### 正文分点
#### Principle
Prepreg (fiber cloth/tape pre-impregnated with resin, stored cold) is laid onto the mold per the lay-up design, sealed in a vacuum bag and evacuated, then into the autoclave — heat (ramping per the cure cycle), gas pressure of several atmospheres, and vacuum act together: pressure compacts the plies, resin flows and wets fully, bubbles are crushed and expelled, and the resin crosslinks to shape. "Vacuum + pressure + temperature curve" together press porosity to its lowest (aerospace demands under 1%) — the highest quality of all composites curing routes.

Vessel pressure is gas isostatic pressure: once the bag has drawn out the air between plies, the pressure acts on the outside of the bag and is carried through it evenly to the whole part, so at every point on a curved surface the force is normal to that surface. "Isostatic pressure + single-sided mold" is precisely why it can cure doubly-curved large parts in one shot. The three agents divide the work: vacuum removes air and pulls the bag tight against the part, vessel pressure crushes small bubbles and compacts the plies, and temperature lets the resin flow, wet out and crosslink.

#### Cure cycle walk-through
A typical epoxy prepreg cycle has five stages (values indicative; the resin process specification governs): evacuate the bag and hold to check for leaks; ramp at 1–3°C/min to an intermediate hold at 110–130°C for 30–60 min, letting resin viscosity fall to its minimum so it flows, wets out and releases volatiles; ramp to the cure temperature (e.g. 175–180°C) and hold for 1–2 h to crosslink; cool under pressure at no more than 3°C/min to around 60°C; finally vent and pull the part. Vacuum is usually vented to atmosphere late in the intermediate hold or just before gel, handing the part entirely to vessel pressure — carrying vacuum into the hot stage leaves too large a pressure differential across the bag, and steps and corners tend to crush or bridge.

Every stage changes the physical state: ramp too fast and resin viscosity collapses, volatiles and trapped air expand sharply, and resin bleeds unevenly; ramp too slow and the resin gels before it has filled out, leaving dry patches. Cooling under pressure lets the part shrink under the mold's constraint, preventing delamination and warpage; vent too hot and the resin is not fully hard, and the part blisters.

#### What it makes
Aerospace structures: wing skins, fuselage panels, empennage spars, helicopter rotors (the carbon/epoxy system's home ground), satellite structures, racing parts. Quality markers: extremely low porosity, high fiber volume (60%+), predictable repeatable mechanicals — "aerospace-grade composite" implicitly means autoclave. The price: dear equipment (large vessels), long cure cycles (hours to a dozen-plus hours per run), cold-chained prepreg (shelf-life management), high energy. "Money and time buying porosity" is its economic structure.

Size limits come from the vessel: large autoclaves run several meters in diameter and a dozen-plus meters long (typical magnitudes, indicative); anything larger must be built in segments or cured out of autoclave. Demold springback is compensated in the mold surface.

#### Why porosity is composites' vital gate
The weak link of composite strength is the resin-fiber interface — pores (bubbles) are breaks in that interface: each 1% of porosity costs roughly a tenth of interlayer strength (an empirical rule). Structural parts (especially compression and fatigue parts) gate porosity hard, and the autoclave's "pressure + vacuum" exists to crush bubbles. "Porosity = the composite's void content" (paralleling casting porosity) helps understanding: ranking composites processes is essentially ranking "bubble-crushing capability".

Pores are also stress concentrators: they interrupt resin continuity and weaken the interface, so interlayer shear, compression and fatigue performance fall as porosity rises, and a pore between plies is more dangerous than one trapped inside a fiber bundle. Aerospace specifications grade porosity (common thresholds sit in the one-to-two-percent range, indicative), with ultrasonic C-scan for 100% inspection and metallographic cross-sections as arbiter.

#### Key parameters and typical magnitudes
The following are common industry magnitudes (indicative); they vary widely with resin system, part thickness and customer specification, and the material data sheet and process specification govern:
- Vessel pressure: epoxy commonly 0.3–0.7 MPa (about 3–7 atmospheres, indicative); thick parts and high fiber content may run around 1 MPa (indicative).
- Vacuum: 0.08 MPa or better (gauge, indicative), held and leak-checked; the leak-rate limit is per plant specification.
- Ramp rate 1–3°C/min (indicative); intermediate hold 110–130°C for 30–60 min (indicative).
- Cure temperature and time: epoxy 175–180°C for 1–2 h (indicative); BMI, cyanate ester and phenolic run hotter, per the material data sheet.
- Cooling and venting: pressurized cooling no faster than 3°C/min (indicative), venting around 60°C.
- Fiber volume fraction 55%–65% (indicative); a part cycle including ramp and cool spans a few hours to a dozen-plus hours (indicative).

#### Prepreg and material systems
Prepreg is the autoclave's "grain": carbon fiber (T300/T700 class through high-modulus series), glass (secondary structures, radomes) and aramid (ballistic and lightweight parts) paired mostly with epoxy; high-temperature service uses BMI or cyanate ester, low-smoke low-toxicity flame retardance uses phenolic. Forms are unidirectional tape and fabric; incoming inspection covers areal weight, resin content, volatiles and gel time. Prepreg is stored cold (about -18°C, indicative), can only be unrolled after thawing, and has a limit on cumulative room-temperature exposure (out-time). Lay-ups are designed by the ratio of 0°, ±45° and 90° plies; automated tape laying (ATL) covers large flat areas and automated fiber placement (AFP) wraps fuselage barrels — the upstream operations for large autoclave parts. Plies are vacuum-compacted every layer or every few layers: if the air between plies is not driven out, no vessel pressure will remove the porosity.

#### Tooling, consumables and the vessel
The mold is single-sided (female or male): Invar has low thermal expansion matched to composites and is used for large high-precision parts but is expensive; steel molds are durable, aluminum is cheap but expands a lot; composite tooling is low-cost and expands in the same direction as the part, suiting small-to-medium batches. Consumables stack from the mold up: release fabric or release agent, release film, bleeder (sets resin content and fiber volume), breather (spreads the vacuum path into every corner), vacuum bag and sealant tape; the bleeder's layer count and placement directly change thickness and resin content, and are the most easily overlooked. The vessel is a horizontal pressure vessel: electric or heat-exchanger heating, with high-power fans forcing circulation for temperature uniformity (typical uniformity ±3–5°C, indicative), usually nitrogen pressurization, with safety interlocks and pressure relief.

#### Tuning the process window
Tuning starts with the bag: leak-check before loading the vessel, and compact the lay-up layer by layer per the process card. On the first article, bury thermocouples in the part and watch part temperature rather than vessel temperature — large molds and thick parts lag, and when the vessel reads 180°C the part may still be a dozen degrees cooler. The first article gets C-scan, metallographic cross-sections, thickness and resin-content tests, then adjust by defect type: porosity → check vacuum and pressure, and hold time; dry spots → check the bleeder and resin flow; resin-rich areas → check insufficient bleed and pressure; warpage → check cooling rate and mold compensation.

#### Typical defects
Porosity: ultrasonic C-scan (aerospace composites' standard 100% check) — delamination, pores and inclusions all show on the C-scan map. Rich/starved zones: uneven resin flow, anomalous C-scan attenuation. Wrinkles: ply slip or uneven bag consolidation. Delamination: interlayer cracks (foreign object debris or cure runaway). Springback: cure stress warps the part after demold (springback compensation is die-design homework). "C-scan + springback" are the two gates before an autoclave part ships.

Honeycomb sandwich parts add core crush, node debonding and skin-to-core debonding; C-scan is sensitive to debonding and tap testing is a quick screen. Springback comes from cure shrinkage and the mold-to-part thermal expansion mismatch; measure after demold and feed the result back into the mold surface compensation.

#### Inspection and acceptance
Shipping inspection is mainly ultrasonic C-scan (porosity, delamination, inclusions and debonding all show on the map); critical parts add X-ray or industrial CT, and sandwich parts combine tap testing with C-scan. Coupon panels cured alongside the part in the same vessel run interlaminar shear, flexural and tensile tests to verify that run's cure quality; dimensions and surfaces are measured with a CMM or laser tracker. Criteria follow part-level and customer specifications — "no visible defect" is not evidence that porosity passes.

#### Scope
This card covers the autoclave itself: bagging consumables and handling detail belong to [[vacuum-bagging]], out-of-autoclave vacuum infusion to [[vacuum-infusion]], closed-mold injection to [[rtm]], SMC compression to [[smc-molding]], and hand lay-up as a contrast to [[hand-layup]]; isostatic densification of metal powders and castings is a different equipment family ([[hot-isostatic-pressing]]). All values are indicative; the material data sheet, process specification and customer standard govern.

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Autoclave molding: the prepreg stack sealed in a vacuum bag cures inside the autoclave under pressure and temperature">
  <rect x="56" y="40" width="288" height="150" rx="10" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="7 5"/>
  <path d="M110 140 q90 -36 180 0 v14 q-90 20 -180 0 Z" fill="var(--bg-soft)" stroke="var(--border)"/>
  <g stroke="var(--brand)" stroke-width="1.6">
    <path d="M118 138 q82 -32 164 0 M118 128 q82 -32 164 0 M118 118 q82 -32 164 0"/>
  </g>
  <path d="M102 142 q98 -40 196 0" fill="none" stroke="var(--gray-4)" stroke-width="1.6" stroke-dasharray="5 4"/>
  <circle cx="298" cy="112" r="9" fill="none" stroke="var(--brand)" stroke-width="1.6"/>
  <path d="M290 46 v18 M284 56 l6 8 6 -8" stroke="var(--brand)" stroke-width="1.8" fill="none"/>
  <g font-size="11" fill="var(--text-2)">
    <text font-size="12" x="62" y="30">Autoclave (pressure + heat)</text>
    <text font-size="12" x="86" y="188">Prepreg stack + vacuum bag</text>
    <text font-size="12" x="292" y="102">Vacuum port</text>
    <text font-size="12" x="60" y="221.4">Pressure holds the resin: lowest porosity</text>
  </g>
  <g stroke="var(--gray-4)" stroke-width="1">
    <line x1="76" y1="36" x2="94" y2="48"/>
    <line x1="112" y1="184" x2="140" y2="164"/>
  </g>
</svg>
```

### 一句话
Prepreg stacks bagged and evacuated, cured under pressure and heat in the vessel — the lowest-porosity cure and aerospace's quality benchmark.

### 使用场景
**什么时候用**
- Aerospace and premium structures (hard porosity limits)
- Prepreg-system curing (the carbon/epoxy mainstream)
- Volume structures demanding extreme consistency and traceability
- Large doubly-curved parts: skins, panels, co-cured stiffened panels
- Honeycomb sandwich and co-bonded structures (skin and core cured in one shot)
- Premium sports and racing parts (quality before cost)

**什么时候不用**
- Consumer and general industry — the cost does not pay (RTM, vacuum infusion, compression)
- Oversize parts (vessel limits) — out-of-autoclave routes like vacuum infusion
- Fast-tempo lines — cure cycles are far too long
- Simple flat panels or constant-section profiles — pultrusion and continuous presses are cheaper ([[pultrusion]])
- Complex cosmetic parts built on chopped fiber — SMC compression fits better ([[smc-molding]])

### 主线位置
当前: 1
标题: Autoclave flow
说明: Lay up — bag — cure curve — demold

1. Lay up —— prepreg laid by direction and sequence, compacted
2. Bag and evacuate —— vacuum bag sealed, negative pressure drawn
3. Cure in vessel —— ramp, press and soak per the cure cycle
4. Out and demold —— cool, depressurize, release
5. Inspect —— C-scan 100% for porosity and delamination

### 容易混淆
- vs **Vacuum Infusion (VARTM)**：in-vessel vs out — the autoclave cures under pressure in the vessel (highest quality, dear equipment); vacuum infusion relies on vacuum alone (single-sided mold, atmospheric cure, mid-high quality, cheap and flexible); "aerospace goes autoclave, marine and wind go infusion". The difference is pressure source and cost tier.
- vs **Resin Transfer Molding (RTM)**：prepreg vs injected — autoclave uses prepreg (high fiber volume); RTM injects into dry cloth (two glossy faces, slightly lower fiber volume, suited to batched small parts); both high-quality routes, divided by part type and volume. The difference is how resin enters.
- vs **SMC Compression**：continuous fiber vs chopped — autoclave lays continuous-fiber prepreg (structural strength); SMC compression molds chopped glass (fast complex shapes, mid strength); "structures in the vessel, cosmetic parts in the press". The difference is fiber form and performance tier.
- vs **Vacuum Bagging**：vessel vs method — the autoclave is the curing equipment that pressurizes gas inside a vessel; vacuum bagging is the sealing and evacuating method, which can cure out of autoclave with an oven alone. An autoclave part always uses vacuum bagging, but using vacuum bagging does not require an autoclave. The difference is pressure source and quality tier: vessel pressure pushes porosity one step lower.

### 选择题
Why does aerospace insist on autoclave curing for composite structures — the core technical reason?
- A. The autoclave saves the most power
- B. Pressure + vacuum presses porosity to its lowest — porosity directly decides interlayer strength and fatigue life, and aerospace specs gate it hard
- C. The autoclave is fast
- D. Prepreg needs no refrigeration
答案: B
解析: "Porosity → interlayer performance → fatigue life" is the composite structure's quality chain — the autoclave's pressurized cure is that chain's guarantee, and aerospace specs write porosity into acceptance; autoclave cycles are long and energy-hungry (A, C backwards), and the cold chain is an inherent cost of the prepreg system (D wrong).

### 接下来学什么
- [[fdm]] —— crossing into additive manufacturing: FDM
- [[hand-layup]] —— composites forming's contrast starting point
- [[smc-molding]] —— the chopped-glass compression route: SMC compression molding
- [[vacuum-bagging]] —— the bagging detail inside the vessel
- [[vacuum-infusion]] —— the low-cost route out of the autoclave