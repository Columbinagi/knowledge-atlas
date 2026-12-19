## 1884. Vanadium Redox Flow Electrolyte

- id: `vrf-electrolyte`
- 主题: `t7`

### 是什么

Vanadium redox flow electrolyte is the storage medium of an all-vanadium redox flow battery: in essence a tetravalent system of vanadium ions dissolved in aqueous sulfuric acid — V²⁺/V³⁺ on the negative side, V⁴⁺/V⁵⁺ on the positive side (often written VO²⁺/VO₂⁺). During charge and discharge, pumps move the electrolyte from the tanks to the stack, where redox reactions happen on the surface of carbon felt electrodes, and then it flows back to the tanks — the energy lives in the liquid, not in the electrodes. The defining feature is independent design of power and capacity: the stack sets power, the tanks and liquid volume set capacity. Another advantage is that a single element carries both couples, so "liquid crossover" between the two sides introduces no foreign ions, and a contaminated electrolyte can be rebalanced back. It ships as two tank solutions, positive and negative, and is accepted by vanadium concentration, valence, sulfuric acid concentration and density.

### 别名

Vanadium electrolyte, VRB electrolyte, all-vanadium flow battery liquid

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Vanadium redox flow electrolyte: valence cycling and redox energy storage"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">All-vanadium electrolyte: blood of a liquid battery</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">V²⁺/V³⁺ + V⁴⁺/V⁵⁺ in sulfuric acid</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Power and capacity independent, 20-year life</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Workhorse of large-scale long-duration storage</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

Stores electricity by cycling redox states, with power and capacity designed independently.

### 演示注解

Figure note: V²⁺/V³⁺ + V⁴⁺/V⁵⁺ in sulfuric acid solution.

### 正文分点

#### The architecture of independent power and capacity
The stack is a sandwich of bipolar plates, carbon felt electrodes and an ion-exchange membrane, and it sets the power (kW); capacity equals electrolyte volume times vanadium concentration times utilization, and it sits in the tanks (kWh). To add capacity you only add tanks and liquid; to add power you only add stacks — the two do not constrain each other, and that is the root of its standing in large-scale long-duration storage. System pricing splits for the same reason: the power side (stack, membrane, pumps) and the capacity side (vanadium liquid) are quoted separately, so a tender can be configured to need without paying for power that is never used. The other side is low energy density: the whole system is far larger and heavier than a lithium battery of equal capacity, so it suits ground plants in a building or a container, not mobile duty.

#### Redox chemistry of the four vanadium valences
The negative couple V²⁺↔V³⁺ and the positive couple V⁴⁺↔V⁵⁺ — four valences of one element, so cross-contamination is cancelled by the element itself. With both couples inside the tetravalent state, the single-cell voltage lands in the 1.3–1.6 V band (it moves with state of charge, industry practice), with the positive couple at about 1.0 V and the negative couple at about -0.26 V against the standard hydrogen electrode. Acidity and temperature decide the solubility of vanadium ions: when cold, low-valence vanadium salts crystallize out easily; when hot, pentavalent vanadium precipitates and membrane ageing accelerates, so tanks must be insulated and the operating window controlled. The negative side also runs a hydrogen-evolution side reaction that must be monitored in long service. Cross-contamination brings in no foreign element, yet concentration and volume drift apart between the two sides, so periodic rebalancing is needed.

#### 100% cycling and a 20-year life
The electrolyte cycles essentially without degradation — "a 20-year life" is the signature of the all-vanadium flow battery; vanadium is expensive but keeps a high residual value. Charge and discharge only change the valence and consume no vanadium, so the electrolyte itself can be reused again and again; the 20 years quoted in engineering usually means the calendar life of the system, and the bottlenecks are the membrane, electrodes, piping and pumps, not the liquid. Real degradation comes from four places: crossover through the membrane unbalancing concentration and volume on the two sides, precipitation in cold or hot conditions, the negative side being oxidized by air, and a shift in the water balance. Operation relies on periodic valence titration, liquid top-up and rebalancing to pull the system back to its design point. Vanadium's residual value is part of the business model too: retired electrolyte can be recovered or resold, which amounts to renting the vanadium to the plant and thinning out the initial investment.

#### Concentration and operation
A typical vanadium concentration is 1.5–2.0 mol/L with sulfuric acid at the 2–3 mol/L level (industry practice; formulations differ by supplier, and the COA and documents govern). Higher concentration means higher energy density, but viscosity rises and low-temperature precipitation becomes more likely, so a formulation trades energy density against stability margin. Acceptance looks at four things: vanadium concentration and valence distribution (titration or potential), sulfate and impurities (silicon, iron and so on), density, and appearance for sediment. Storage and transport need acid-resistant tanks (PVC, PP, FRP lined), sealing against oxidation, and protection from crystallization at low temperature; piping and pumps are selected for acid service. On safety, sulfuric acid corrosion plus the toxicity of pentavalent vanadium: containment bunds, ventilation and personal protection are baseline requirements, and spent liquid must never be discharged directly.

### 使用场景

**什么时候用**

- Large-scale long-duration storage (4–10 hours)
- Grid peak shaving and pairing with renewables
- Uninterruptible power supply (UPS)
- Storage paired with wind and solar bases and shared storage — most economic above 4 hours with one charge-discharge cycle a day
- Grid-side peak shaving and frequency regulation and backup power — power and capacity configured separately, fast response

**什么时候不用**

- Vanadium is expensive — a high initial-investment threshold
- Low energy density (25–35 Wh/kg) — unsuitable for mobile duty
- Outdoors in extreme cold or heat without thermal control — the electrolyte crystallizes or precipitates faster; thermal control is mandatory
- Small-scale, short-duration storage (within 1 hour) — the vanadium liquid investment cannot be spread thin; lithium batteries suit better

### 容易混淆

- vs **li-electrolyte**：lithium battery electrolyte "ions shuttle between fixed electrodes", vanadium electrolyte "liquid active material circulates between tanks and stack" — fixed versus flowing storage architectures.
- vs **edlc-carbon**：supercapacitor carbon "physical adsorption in the electric double layer", vanadium electrolyte "electricity stored by redox chemistry" — different paths of physical and chemical storage.
- vs **iron-chromium flow**：the iron-chromium system uses two elements, iron and chromium; the raw materials are cheap, but the two sides hold different ions, so crossover contamination is hard to undo and the hydrogen side reaction is more pronounced. All-vanadium uses four valences of one element to "self-cancel" cross-contamination, at the price of expensive vanadium — where cheap divides from easy to maintain.

### 选择题

Why can an all-vanadium flow battery "design power and capacity independently"?
- A. The electrolyte circulation speed sets both power and capacity
- B. Vanadium ions split into two independent charge states
- C. Flow batteries need no electrode to take part in the reaction
- D. Power = stack area, capacity = electrolyte volume — the engine separated from the fuel tank

答案: D

解析: Power = stack size (electrode area), capacity = electrolyte volume (tank size) — the engine separated from the fuel tank; in a lithium battery power and capacity are locked together inside one cell.

### 接下来学什么

- [[li-electrolyte]] — lithium battery electrolyte comparison
- [[edlc-carbon]] — supercapacitor carbon comparison

### 来源

- Industry-standard practice (as of 2026-10)
