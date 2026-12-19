## 1864. Platinum on Carbon Catalyst

- id: `ptc-catalyst`
- 主题: `t7`

### 是什么
Platinum on carbon catalyst (Pt/C) is an electrocatalyst of platinum nanoparticles supported on carbon black - the chemical referee of fuel cells: a dual-function catalytic layer for hydrogen oxidation and oxygen reduction, and the biggest cost item of a fuel cell. Its working mode is to "invite" reactants onto the electrode surface: platinum nanoparticles provide active sites, split H₂ into protons and electrons, and activate O₂ into reactive oxygen-containing intermediates, so that the reaction can run. Why platinum is indispensable is that platinum's d-band binds intermediates "neither too strongly nor too weakly", landing right at the peak of catalytic activity. The common commercial form is black powder with platinum mass fractions in the 20%–60% range, dispersed into an ionomer solution to make a slurry and coated onto both sides of the proton exchange membrane.

### 别名
Pt/C catalyst, fuel cell catalyst, platinum on carbon

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Pt/C catalyst: platinum nanoparticles on carbon black, the catalytic layer of fuel cells"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Pt/C catalyst: the fuel cell's chemical referee</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Pt nanoparticles on carbon black · dual function</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Sabatier optimum from the d-band structure</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Biggest cost item of fuel cells</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Common industry practice (as of 2026-10)</text></svg>
```

### 一句话
A dual-function catalytic layer for hydrogen oxidation and oxygen reduction, the biggest cost item of a fuel cell.

### 演示注解
Figure note: Pt nanoparticles on carbon black · dual-function catalysis.

### 正文分点
#### The d-band electronic structure of Pt
Catalytic activity can be summed up by the Sabatier principle: the adsorption of reaction intermediates on the catalyst surface must be neither too strong (or they occupy sites and do not leave - poisoning) nor too weak (or reactants are not activated). Platinum's d-band center sits at a moderate position, adsorption of hydrogen and oxygen intermediates lands near the optimum, so both hydrogen oxidation and oxygen reduction run, making platinum the default catalyst of fuel cells. This principle also explains why cheaper metals are not used: iron and nickel adsorb too strongly or too weakly, copper is unstable in acidic environment, and silver's oxygen reduction activity is insufficient. Of course "optimum" is relative - alloying (PtCo, PtNi) can push it further by tuning the d-band center, which is also an important direction of platinum reduction.

#### Lowering catalyst loading (0.1→0.05 mg/cm²)
The big cost of a fuel cell is platinum: stack platinum usage is counted in milligrams per square centimeter of membrane electrode, and the industry has pressed from the early 0.1 mg/cm² level all the way toward the 0.05 mg/cm² level (original card values, cost-down direction). Lowering the loading is not simply putting less: with less platinum the active sites per unit area decrease, so the utilization of every platinum particle must be squeezed to the limit - particles made small (2–5 nm), dispersion made uniform, and the support's conduction and mass-transport channels well designed. Going further are alloying and core-shell structures: PtCo and PtNi use non-noble metals to tune the electronic structure and raise mass activity per platinum; core-shell structures make platinum a thin shell with a cheap metal core to save more platinum. The price is durability - alloying elements dissolve, cores collapse, and low platinum versus long life is a pair that must be balanced.

#### The role of the carbon support
Platinum nanoparticles agglomerate by themselves, so they must be "spread" on a support: carbon black has large specific surface, good conduction and low price, and is the current mainstream support. The carbon support does four things: disperses platinum particles and prevents agglomeration; provides electron channels to conduct the electrons produced by the reaction away; provides pore channels so gas and protons get in and water gets out; and must itself resist corrosion at high potential. The common support is a carbon black such as Vulcan XC-72, with specific surface on the order of about 200–250 m²/g; higher-surface Ketjenblack can improve dispersion, but pore channels and corrosion resistance must be rebalanced. The support is not "the fancier the better": graphitized carbon resists corrosion better but has lower specific surface and poorer dispersion; carbon nanotubes and graphene conduct well, while cost and dispersion process are the threshold. Choosing a support is essentially a trade-off among dispersion, mass transport and durability.

#### Key indicators and selection
Pt/C selection looks at four groups of numbers: platinum mass fraction decides slurry formulation and cost; particle size distribution looks at the 2–5 nm grade, where smaller is higher utilization but easier dissolution and agglomeration; electrochemical active surface area ECSA in m²/g Pt measures how many usable active sites there are; mass activity in A/mg Pt measures the catalytic ability per unit platinum. On durability the industry looks at ECSA retention and voltage decay after accelerated aging; platinum particle dissolution and redeposition plus carbon support corrosion make ECSA decline gradually, which is the core contradiction of durability design. So the combination of "high-surface carbon plus small platinum particles" has the best activity but is more fragile in durability; low platinum and long life must be designed together through alloy, support and electrode structure. Acceptance samples ECSA per batch, consistent with the items in the engineering drawing requirements.

### 使用场景
**什么时候用**

- Catalytic layer of hydrogen fuel cell stacks
- PEM electrolyzer anodes (OER)
- Direct methanol fuel cells
- Cathode oxygen reduction layer (ORR) of fuel cell membrane electrodes - Pt/C's main battlefield
- Electrochemical sensors and gas detection electrodes - small usage, high value scenarios

**什么时候不用**

- Platinum is expensive (40%+ of fuel cell cost)
- CO poisoning (CO in reformed hydrogen poisons Pt)
- Alkaline electrolyzers and alkaline fuel cells - non-noble nickel-based catalysts can be used instead
- Cost-extremely-sensitive large-scale commercial scenarios - platinum usage remains the big item even pressed to the limit, requiring system-level coordinated cost reduction

### 容易混淆
- vs **silver-paste**：Silver paste "photovoltaic conduction", Pt/C "fuel cell catalysis" - different functional applications of precious metals.
- vs **graphene**：Graphene "two-dimensional carbon support at research stage", carbon black "mature support, industry standard" - the generations of support technology.
- vs **pt-ru (PtRu catalyst)**：Pt/C focuses on hydrogen oxidation and oxygen reduction; PtRu is a CO-poisoning-resistant anode catalyst - when reformed hydrogen contains CO, ruthenium oxidizes the CO away; both are platinum-based, but "ruthenium addition" is for poisoning resistance, so do not take PtRu as an upgraded Pt/C.

### 选择题
Why does a fuel cell use Pt rather than other metals to catalyze hydrogen oxidation/oxygen reduction?
- A. Pt has the highest conductivity, so electron transport is fastest
- B. Pt's d-band adsorption of hydrogen/oxygen intermediates is "exactly not too strong" - the Sabatier principle optimum
- C. Pt is chemically inert and will not be corroded by the electrolyte
- D. Pt is the only metal that can adsorb hydrogen gas

答案: B

解析: Pt's d-band electronic structure "adsorbs hydrogen/oxygen intermediates but not too strongly" - the optimum of the Sabatier principle; other metals either adsorb too strongly (poisoning) or too weakly (no reaction).

### 接下来学什么
- [[silver-paste]] —— the silver paste contrast
- [[graphene]] —— the carbon support extension

### 来源
- Common industry practice (as of 2026-10)
