## 1852. Reverse Osmosis Membrane

- id: `ro-membrane`
- 主题: `t7`

### 是什么
Reverse osmosis membrane is the desalting membrane of a polyamide composite membrane - "letting only water molecules through and no salt ions": the core membrane of seawater desalination and pure water production, the "king of fine filtration" among water treatment membranes. It is usually not a homogeneous membrane: what really separates is an aromatic polyamide (PA) ultrathin active layer about 0.2 μm thick, below it a porous polysulfone support layer tens of micrometers thick, and below that a nonwoven reinforcement layer - the extremely thin active layer does the "selecting", the thick support does the "pressure bearing". Separation relies not on sieve pores but on "solution-diffusion": water molecules preferentially dissolve into the polyamide and diffuse along a hydrogen-bond network, while salt ions, with large hydrated radii and repelled by the membrane surface charge, cannot pass. The engineering form is the spiral-wound element: flat membranes rolled into a spiral and loaded into a pressure vessel, where one element can reach a membrane area of tens of square meters.

### 别名
RO membrane, polyamide composite membrane, seawater desalination membrane

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Reverse osmosis membrane: the polyamide composite membrane blocks salt and passes water, the core of seawater desalination"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">RO membrane: king of fine filtration</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Polyamide composite: salt out, water through</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Selective permeation: rejection 99.5%+</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Core of seawater desalination and pure water</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Reverse osmosis membrane related systems (general)</text></svg>
```

### 一句话
The core membrane of seawater desalination and pure water production, the "king of fine filtration" among water treatment membranes.

### 演示注解
Figure note: a polyamide composite membrane - salt blocked, water passes.

### 正文分点
#### The "selective permeation" of the polyamide composite membrane
Water molecules cross the polyamide layer by hydrogen-bond diffusion - Na⁺ and Cl⁻ have large hydrated radii and are also blocked by Donnan repulsion. More precisely, reverse osmosis is a "solution-diffusion" process: water first adsorbs and dissolves into the free volume of the polyamide on the high-pressure side, then diffuses along hydrogen-bond channels between chain segments to the low-pressure side; salt ions not only carry a thick hydration shell but must also overcome the repulsion of fixed charges on the membrane surface, so the salt passage rate is extremely low. Salt rejection is not "sifted by pores" but "produced by the difference in dissolution and diffusion rates": as temperature rises, water molecules diffuse faster, flux rises but salt rejection falls slightly - a rule to watch during operation.

#### The physical source of the operating pressure
Seawater desalination operates at 55–80 bar - this pressure is there to overcome the osmotic pressure difference, squeezing pure water across while leaving brine behind. Seawater osmotic pressure is around the 25 bar level, but pressurizing to osmotic pressure alone is not enough: flux that drives water through the membrane must also be provided, along with compensation for pressure drop on the brine side and concentration polarization, so actual operating pressure is often 2–3 times the osmotic pressure. Brackish water has an osmotic pressure of only a few bar and an operating pressure often in the teens of bar, with far lower energy consumption. Energy recovery is the key to seawater desalination: high-pressure brine leaves carrying a large amount of pressure energy, and after recovery with a pressure exchanger the energy per ton of water can be pressed to the 3–4 kWh level - "can pump it" and "can afford it" are the same engineering problem.

#### Membrane fouling and chemical cleaning
Membrane fouling comes from scaling, organics and microorganisms - periodic chemical cleaning restores flux, and the cleaning cycle decides operating cost. Scaling is mainly calcium carbonate, calcium sulfate and silicate: antiscalant is dosed into the feed and recovery is controlled so that the brine side does not cross the solubility product; organics and microorganisms are kept in front of the membrane by pretreatment (coagulation, ultrafiltration, disinfection). There is also "concentration polarization": the salt concentration at the membrane surface is higher than in the bulk, which both lowers flux and accelerates scaling, so spiral-wound elements must ensure enough crossflow velocity. Cleaning chemicals split into acid cleaning (inorganic scale) and alkaline cleaning (organics); the membrane itself fears chlorine - polyamide is sensitive to residual chlorine, so the feed usually must be dechlorinated first, a line that must be held in operation.

#### The three-layer composite structure
The three layers of the composite membrane each do their job: on top is the aromatic polyamide active layer, about 0.2 μm thick, formed by interfacial polymerization of m-phenylenediamine and trimesoyl chloride on the support layer - this layer sets salt rejection and flux and is also the most delicate, fearing chlorine and strong oxidants; in the middle is the porous polysulfone support layer, tens of micrometers thick, providing mechanical strength and letting water pass smoothly, with pores at the nanometer scale that must not "jam" the water flow; the bottom layer is polyester nonwoven, responsible for overall pressure resistance and dimensional stability during winding. The three layers are the classic stack of "ultrathin functional layer + porous transition layer + fiber reinforcement layer", and that is why a composite membrane can achieve high rejection, high flux and high pressure resistance at once - a single material can hardly have all three.

### 使用场景
**什么时候用**

- Seawater desalination plants (SWRO)
- Pure water/ultrapure water production
- Brackish water and industrial wastewater reuse
- Final-stage desalting in ultrapure water production for electronics and pharma
- Concentration and volume reduction of hard-to-treat water such as landfill leachate and high-salinity wastewater (fouling-resistant configurations such as disc-tube are common)

**什么时候不用**

- High temperature (>45°C) - membrane hydrolysis
- Highly fouling water sources (pretreatment required)
- Systems whose feed contains residual chlorine or strong oxidants - the polyamide active layer is oxidatively degraded, so dechlorination must come first
- Occasions that must retain some minerals (such as drinking mineral water) - RO strips beneficial ions too, so post-mineralization is needed

### 容易混淆
- vs **pvdf-uf**：Ultrafiltration membranes "physically sieve out particles", RO membranes "block ions by solution-diffusion" - two generations of membranes, sieving versus solution-diffusion.
- vs **dialysis-membrane**：Dialysis membranes handle molecules in blood purification, RO membranes handle salt ions in water treatment - the medical and water-treatment branches of the membrane family.
- vs **nanofiltration membrane (NF)**：Both are pressure-driven membranes, and the boundary is "block multivalent, pass monovalent" - nanofiltration retains divalent ions (calcium, magnesium, sulfate) strongly and partially passes monovalent ions, at lower operating pressure than RO; RO blocks almost all ions. Use RO to "desalinate", NF to "soften, separate salts, retain some minerals".

### 选择题
Why can reverse osmosis "let water through and not salt"?
- A. High pressure crushes salt ions into smaller particles
- B. Membrane pores only allow neutral molecules through, charged ions are all blocked
- C. Salt ions are catalytically decomposed into gas at the membrane surface
- D. The polyamide active layer permeates selectively: water crosses by hydrogen-bond diffusion, salt ions are blocked by their large hydrated radius + charge repulsion

答案: D

解析: The "selective permeation" of the polyamide active layer - water molecules cross the membrane by hydrogen-bond diffusion, and salt ions are blocked by their large hydrated radius + charge repulsion.

### 接下来学什么
- [[pvdf-uf]] —— the boundary with ultrafiltration
- [[dialysis-membrane]] —— the medical membrane contrast

### 来源
- Common industry practice (as of 2026-11)
