## 1894. Nickel Foam

- id: `nickel-foam`
- 主题: `t7`

### 是什么

Nickel foam is a three-dimensionally connected porous metal made by electrodepositing nickel onto a polyurethane foam skeleton and then burning the organic matrix away at high temperature. It looks like a "metal sponge": porosity is 95%–98%, and the remaining less-than-one-tenth of solid is all connected nickel struts, with pores running into each other. This structure does two jobs at once — it gives the active material a huge space to live in, and gives electrons a short path from the active material straight to the current collector, so it is called the electrode's three-dimensional highway. Common delivery forms are roll and sheet, with an areal density of about 300–500 g/m²; grades are set by pores per inch (PPI) and by thickness. It belongs to the porous-metal family, but its positioning differs from aluminum foam, which is used for structural parts. Purity matters too: nickel content must be high and impurities such as sulfur and carbon low, or battery self-discharge and gassing get worse.

### 别名

Nickel foam, nickel mesh, porous nickel

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Nickel foam: an electrodeposited 3D porous electrode skeleton"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Nickel foam: the electrode's 3D highway</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Porous Ni skeleton · 95%–98% porosity</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">3D connected network — best host for active material</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Alkaline battery and supercapacitor electrodes</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Industry-standard practice (as of 2026-10)</text></svg>
```

### 一句话

95%–98% porosity lets the active material "fill every pore".

### 演示注解

Figure note: electrodeposited porous Ni · 95%–98% porosity.

### 正文分点

#### The "three-dimensional highway" at 95%–98% porosity
Porosity sets the loading, connectivity sets the transport. A porosity of 95%–98% means very little metal per unit volume and mostly space that the active material can fill; the pore walls are continuous and the channels connect, so after pasting ions can still move in and out of the electrolyte while electrons travel along the nickel skeleton. Against sintered nickel plate and expanded nickel strip, nickel foam is a genuinely three-dimensional connected skeleton: expanded nickel has only a two-dimensional web face, so once the paste is thick "the inside cannot be reached". The price is thin struts and low strength; over-rolling collapses the pores and makes areal density uneven — which is why battery makers care more about areal-density uniformity and tensile elongation than about pushing porosity to the limit. Higher porosity holds more active material but gives thinner struts and higher internal resistance — selection balances loading against resistance.

#### Electrodeposition–burnout manufacturing process
The route is three steps of "copying the foam shape". First an open-cell polyurethane foam is taken as the substrate and dip-coated with a conductive layer (graphite or thin electroless nickel) so the insulating foam can be plated; then nickel is electrodeposited in a plating bath until the pore walls reach the target areal density; finally the polyurethane is burned out at high temperature and annealed in a reducing atmosphere to give high-purity nickel foam with its skeleton sintered together. There are three control points: the plating must be even along the foam height, or one end is thick and the other thin; burnout must be complete, since residual carbon contaminates the cell and affects gassing; the anneal temperature and time set the flexibility and strength of the struts. Too thin a plating misses the areal density, too thick a one narrows the pore mouths and makes pasting hard. The pore structure is essentially fixed by the original polyurethane foam, so PPI is the parameter to settle first when ordering.

#### Uses in alkaline batteries and supercapacitors
The biggest use is as the electrode skeleton of alkaline, nickel-metal-hydride and nickel-cadmium cells: nickel hydroxide paste goes into nickel foam on the positive side, hydrogen-storage alloy on the negative side, and the foam also serves as current collector. What a battery wants — hold more, lower resistance, longer life — is exactly what the three-dimensional skeleton delivers on all three counts. In NiMH cells it must also absorb the volume change of cycling, so flexibility matters more than strength. Supercapacitors use it as current collector and as the host for pseudocapacitive active material; double-layer carbon pasted on nickel foam also works. Beyond that come catalyst supports and porous electrodes for water electrolysis and fuel cells: the channels let gas and electrolyte in and out, the nickel skeleton conducts, and it costs less than noble metals, so it is widely used in research.

#### Specification and selection criteria
Five parameters matter when ordering: porosity, areal density, PPI pore size, thickness and nickel content (purity). Porosity and areal density set "how much active material fits"; PPI sets whether paste can get in — pores too fine keep the slurry out, pores too coarse let the active material fall off; thickness follows the electrode design, thin for high power and thick for high loading. Tensile strength and elongation matter too, because the skeleton must not break during winding and rolling. Selection starts from the use: for a battery skeleton prioritize areal-density uniformity and flexibility, for a catalyst support prioritize specific surface and permeability, for filtration or sound absorption look at pore size and flow resistance — the grade ranges for different uses are not interchangeable. Batch-to-batch areal-density deviation on one line is usually controlled as a percentage, and that must be written into the technical agreement when ordering.

### 使用场景

**什么时候用**

- Alkaline battery electrode skeletons (NiMH/NiCd)
- Supercapacitor electrodes
- Catalyst supports
- Porous electrodes and catalyst supports for water electrolysis and fuel cells
- Thin porous metal for high-temperature filtration and sound absorption (industrial practice)

**什么时候不用**

- Low strength (95%–98% porosity = very little solid)
- Low density but a high nickel price
- Strong acids or strongly oxidizing media — nickel corrodes
- Load-bearing structural parts — with over nine-tenths porosity there is almost no load capacity

### 容易混淆

- vs **aluminum-foam**：aluminum foam is "structural energy absorption (large pores, thick walls)", nickel foam is "electrode host (fine pores, thin walls, high conductivity)" — different positions in porous metals.
- vs **carbon-paper**：carbon paper is "carbon-fiber porous gas diffusion", nickel foam is "nickel-metal porous conduction" — the metal and carbon routes of porous conductive materials.
- vs **copper foam**：copper conducts and conducts heat better and costs less, but resists alkali and corrosion worse than nickel; alkaline cells and electrolyzers mostly choose nickel foam, while lithium cells and thermal studies often use copper foam.

### 选择题

Why is nickel foam an "ideal electrode skeleton"?
- A. Three-dimensional connected porosity of 95%–98% — ion channels remain after the active material fills it; the nickel skeleton conducts, so the electron path is shortest
- B. Nickel foam is elastic, so it springs back from charge-discharge expansion
- C. Nickel's catalytic activity promotes the electrode reaction
- D. Nickel foam is light, so the battery is lighter

答案: A

解析: Three-dimensional connected porosity of 95%–98% — ion transport channels remain after the active material "fills" every pore; the nickel skeleton itself conducts — the electron path from active material to current collector is shortest.

### 接下来学什么

- [[aluminum-foam]] — aluminum foam comparison
- [[carbon-paper]] — carbon paper comparison

### 来源

- Industry-standard practice (as of 2026-10)
