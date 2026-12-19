## 1868. Fuel Cell Bipolar Plate

- id: `bipolar-plate`
- 主题: `t7`

### 是什么
A fuel cell bipolar plate is the conductive thin plate separating adjacent cells in a proton exchange membrane fuel cell stack, called in the industry "the skeleton and blood vessels of the stack": one face against hydrogen, one face against air, the plate's flow channels deliver the reactant gases evenly to the electrode surface and carry away the produced water and residual heat, while collecting the current; between the two faces hydrogen and oxygen must never cross. It is the most numerous part in the stack - one cell needs two plates, tens to hundreds stacked into a stack, so thickness, weight and cost bear directly on the stack's power density. By material there are three routes - graphite, metal and composite - whose strengths and weaknesses complement each other; selection is essentially a balance of corrosion resistance, conduction, cost and processability.

### 别名
Bipolar plate, flow field plate, separator plate

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Fuel cell bipolar plate: the flow field plate separates, distributes and collects"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Bipolar plate: skeleton and blood vessels</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Separate, distribute, collect - three jobs</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Graphite / metal / composite routes</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">The structural core of the fuel cell stack</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Common industry practice (as of 2026-10)</text></svg>
```

### 一句话
One face hydrogen, one face oxygen: surface channels distribute gas and collect current, in graphite/metal/composite routes.

### 演示注解
Figure note: separates + distributes + collects - one plate, three jobs.

### 正文分点
#### The functional design of "one plate, three jobs"
The bipolar plate must do three things at once; miss one and the stack does not work. First, separation: hydrogen on the anode side and air on the cathode side are kept apart by the plate body, which must be dense with no through-holes, since hydrogen/oxygen crossover is both an efficiency loss and a safety hazard. Second, distribution: the channels on the plate face spread the gas across the whole electrode area, with even flow and small pressure drop; where a local spot is starved, the current density of that patch collapses and the whole cell is rated by its worst spot. Third, collection: electrons travel from the catalytic layer through the gas diffusion layer and across the plate body, so both in-plane and through-plane conduction must be sufficient and contact resistance low. Beyond these it must conduct heat, support the membrane electrode and help drain water - one plate, many duties, all constraining each other in design.

#### Graphite vs metal vs composite
Graphite plates are the mature route: corrosion-resistant, chemically stable, low contact resistance; the drawbacks are brittleness and slow machining, with thickness commonly above 1 mm (original card value) - made thinner, strength and gas tightness are hard to hold and power density suffers. The improvement direction is expanded-graphite plus resin moulded graphite composite plates, which can be moulded, cost less per piece and are tougher than pure graphite. Metal plates are stamped from stainless steel or titanium sheet, with thickness down to the 0.1 mm order (typical), high power density and suitability for volume production, but the surface passivates in the stack's acidic humid environment, raising contact resistance, so a conductive corrosion-resistant coating is mandatory. Composite plates blend graphite powder with polymer, conduction from the graphite network and strength from the resin, with middling performance. All three routes are a trade-off among corrosion resistance, conduction, cost and processability.

#### The technical barrier of metal plate coatings
The success of a metal plate lies almost entirely in the coating. Bare stainless steel corrodes in the humid cathode-side environment and dissolves metal ions that poison the membrane electrode and cut life; meanwhile the surface oxide film raises contact resistance and efficiency drops. The coating must do two opposite things at once: conductive enough and corrosion-resistant enough, with industry targets on the order of 10 mΩ·cm² contact resistance and a microampere-per-square-centimetre corrosion current. Candidate routes include carbon-based coatings, chromium nitride and diamond-like carbon (amorphous carbon): carbon-based is cheap but adhesion and density are hard, chromium nitride is hard and wear-resistant, amorphous carbon balances conduction and corrosion resistance but costs more. Coatings fear pinholes above all - one pinhole is one corrosion start - so substrate pre-treatment, deposition uniformity and adhesion testing are equally critical.

#### Channel forms and water/thermal management
The channel form decides gas distribution and water removal: straight parallel channels give small pressure drop and simple machining but tend to uneven flow and poor water removal; serpentine channels distribute evenly and drain well at the cost of a larger pressure drop and water accumulation at the end; interdigitated channels force gas through the diffusion layer, strong mass transfer, suited to high current density. Product water must leave with the gas flow; too shallow channels accumulate water and flood the electrode, too deep wastes volume and conductive cross-section. The stack also needs cooling paths: commonly a cooling plate every few cells, carrying away heat with deionized water or glycol solution, with cooling channels layered separately from gas channels. At low-temperature start-up water freezes and blocks the channels - a problem channel design and material selection must consider together.

### 使用场景
**什么时候用**

- Bipolar plates of hydrogen fuel cell stacks
- Bipolar plates of PEM electrolysers
- Electrode plates of vanadium flow batteries
- High-power commercial vehicle stacks - metal plates are thin with high power density, suited to lightweighting and batch consistency
- Long-life stationary power generation - graphite or composite plates are corrosion-stable, with low maintenance cost over long operation

**什么时候不用**

- Graphite plates are brittle (thickness >1 mm, low power density)
- Metal plates corrode (coating required) - the coating is the core barrier
- Chasing extreme power density while skipping the coating - a bare metal plate cannot survive the stack environment

### 容易混淆
- vs **carbon-paper**：Carbon paper "GDL gas diffusion", bipolar plate "flow distribution + separation + collection" - upstream and downstream of the MEA.
- vs **graphite-electrode**：Graphite electrode "arc furnace conduction", bipolar plate "fuel cell separation" - different functionalized uses of graphite.
- vs **electrolyser bipolar plate**：Fuel cell plates work at a mild potential, so stainless steel with a carbon coating suffices; the anode side of a PEM electrolyser sees a high potential and a strong oxygen evolution environment, so titanium substrate with platinum-group coating is common - the same function, two duty conditions.

### 选择题
What are the "three functions" of the bipolar plate?
- A. Hydrogen storage + power generation + heat dissipation
- B. Catalysis + insulation + sealing
- C. Water storage + heat exhaust + membrane support
- D. Separate hydrogen/oxygen + channels distribute gas + collect current - one plate, three jobs

答案: D

解析: Separate (cathode hydrogen, anode oxygen never cross) + distribute (channels feed gas evenly) + collect (electrons led out from the catalytic layer) - "one plate, three jobs"

### 接下来学什么
- [[carbon-paper]] —— the gas diffusion layer contrast
- [[graphite-electrode]] —— the graphite electrode contrast

### 来源
- Common industry practice (as of 2026-10)
