## 1866. Fuel Cell Carbon Paper

- id: `carbon-paper`
- 主题: `t7`

### 是什么
Fuel cell carbon paper is a porous conductive carbon paper formed by wet-laying carbon fibers - "the skeleton of the gas diffusion layer": the "porous gas passage" by which hydrogen/oxygen reach the catalytic layer, also serving conduction and water removal. It sits at the outermost side of the membrane electrode: one face against the catalytic layer, one face toward the flow field plate's channels; gas diffuses from the channels through the carbon paper to the catalytic layer, and the water produced by the reaction drains back to the channels through the carbon paper. So carbon paper must satisfy three mutually pulling requirements at once: gas permeability, electrical conduction and water removal. The process is close to papermaking: chopped carbon fibers dispersed into a slurry and wet-laid into a web, then resin impregnated and carbonized at high temperature, giving a thin sheet of randomly interwoven fibers with interconnected pores. The common form is coil or sheet, hundreds of micrometers thick, delivered in two grades with or without a microporous layer.

### 别名
GDL carbon paper, gas diffusion layer, carbon fiber diffusion paper

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Fuel cell carbon paper: a porous conductive gas diffusion layer of carbon fibers"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Carbon paper: the porous gas passage</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Carbon fibers jumbled · porosity 75%+</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Breathable and conductive - the GDL dual channel</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Core of the fuel cell gas diffusion layer</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Common industry practice (as of 2026-10)</text></svg>
```

### 一句话
The "porous gas passage" by which hydrogen/oxygen reach the catalytic layer, also serving conduction and water removal.

### 演示注解
Figure note: carbon fibers randomly interwoven · porosity above 75%.

### 正文分点
#### The "dual channels" of the porous carbon-fiber web
The skill of carbon paper is that "one sheet runs two channels at the same time". The first is the gas channel: carbon fibers about 7 μm in diameter (original card value) interweave randomly into a web that leaves a large number of interconnected pores, with porosity above 75% (original card value), so hydrogen and oxygen can diffuse along the pore channels from the flow field plate to the catalytic layer, and the water produced by the reaction is discharged through the same pores. The second is the electron channel: carbon fibers are themselves conductive, and fiber-to-fiber contacts form a network that conducts the electrons generated in the catalytic layer to the bipolar plate. The difficulty is that the two compete for space: more pores mean better gas permeability but lower conductive cross-section and strength; the denser the compaction, the better conduction and strength, but pores get blocked. Engineering balances this through fiber length, dispersion process, resin carbonization and hot pressing. Thickness, porosity and resistivity basically decide the temperament of this "paper".

#### PTFE hydrophobic treatment and the microporous layer (MPL)
The fuel cell reaction produces water; if water accumulates in the carbon paper pores, the gas channel is flooded and performance drops directly - this is flooding. The countermeasure is hydrophobic treatment: soaking the carbon paper in PTFE (polytetrafluoroethylene) emulsion, then drying leaves a hydrophobic film on the fiber surface, with content usually in the 5%–20% grade (original card value), so water droplets do not linger and are more easily carried away by the gas flow. More is not better: PTFE is an insulator, and higher content raises resistance and narrows pores. One layer further is the microporous layer (MPL): a thin layer of carbon black plus PTFE coated on the carbon paper face toward the catalytic layer, with finer pores and a smoother surface, whose job is to buffer the interface between the rough carbon paper surface and the catalytic layer, push water back to the channels, and lower contact resistance. Whether to include an MPL and how much MPL weight are must-answer questions in carbon paper selection.

#### Breakthrough of the domestic share
Carbon paper has long been a bottleneck material: the global market is dominated by a few overseas suppliers (such as Toray and SGL, mentioned in the original card's use scenarios), with a low domestic share. The difficulty is not whether carbon fiber can be made but whether it can be made thin, uniform and corrosion-resistant at once - carbon fiber dispersion, wet-laying, resin impregnation, carbonization and graphitization each affect the consistency of pores and strength; coil stock must also keep thickness and resistance uniform across the width. In recent years several domestic companies have achieved mass-production breakthroughs in carbon paper and MPL, and the domestic share is rising, but high-end stacks still require batch consistency and durability to be validated. In selection the difference between domestic and imported products often lies not in first-article performance but in batch stability and long-term durability data - the supplier must speak with data, not just samples.

#### Key indicators and selection
Carbon paper selection looks at six groups of parameters: thickness (hundreds of micrometers, thin gives a short gas path and small volume but low strength and water-removal margin); porosity (the 75%+ grade, deciding gas permeability and water removal); areal density and thickness uniformity (affecting assembly and contact); in-plane and through-plane resistivity (the electron channel); gas permeability (the gas channel); and flexural strength (carbon paper is brittle and cannot be folded during clamping or handling). Models with MPL also look at MPL weight, pore size and surface roughness. The upstream constraint is compression: carbon paper is clamped during stack assembly, with compression ratio usually designed on the 20%–30% order (per stack design) - too little compression gives high contact resistance, too much blocks the pores. So carbon paper selection is never about one sheet of paper but is set together with the stack's clamping force, channel structure and water management strategy.

### 使用场景
**什么时候用**

- Fuel cell gas diffusion layer (GDL)
- Anode diffusion layer of water electrolysis
- Electrode substrate of flow batteries
- Cathode (HER) diffusion layer of water electrolysis - similar to the anode side with milder conditions
- Diffusion layer of direct methanol fuel cells - gas and liquid phases coexist, demanding more of hydrophobicity and water removal

**什么时候不用**

- Low strength (carbon paper is brittle) - PTFE hydrophobic treatment + microporous layer required
- Import dependence (Toray/SGL dominant)
- High-compression, strong-vibration occasions - carbon paper is brittle and weak in bending, needing extra structural protection
- Disposable electrochemical devices extremely sensitive to cost - pricier than ordinary carbon cloth and carbon felt

### 容易混淆
- vs **cfrp**：Carbon fiber "high-strength structural filament", carbon paper "low-density porous functional paper" - same raw material, different form.
- vs **mnzn**：MnZn ferrite "magnetic permeability", carbon paper "porous conduction + gas permeability" - different physical dimensions of functional materials.
- vs **carbon cloth**：Carbon paper is a wet-laid web of short fibers, with uniform pores and a flat surface, suited to thin GDLs; carbon cloth is a woven fabric of continuous fibers, flexible and crease-resistant but rougher and thicker - the forming routes of "paper" and "cloth" differ; choose per the trade-off between flatness and flexibility.

### 选择题
Why is carbon paper "both breathable and conductive"?
- A. A conductive layer is coated on the surface while the interior keeps pores for gas
- B. After high-temperature carbonization it becomes a semiconductor and current tunnels through the pores
- C. Carbon fibers interweave randomly into a porous web: 75%+ porosity for gas permeability, the carbon fibers themselves conduct
- D. Half of the paper base is conductive and half insulating

答案: C

解析: Carbon fibers interweave randomly into a porous web - porosity 75%+ lets gas diffuse freely; the carbon fibers themselves conduct - electrons travel along the fiber network to the catalytic layer.

### 接下来学什么
- [[cfrp]] —— the carbon fiber product contrast
- [[mnzn]] —— the ferrite boundary

### 来源
- Common industry practice (as of 2026-10)
