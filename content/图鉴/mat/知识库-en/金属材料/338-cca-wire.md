## 338. Copper Clad Aluminum Wire

- id: `cca-wire`
- 主题: `t1`
- 分类: `c5`

### 是什么
Copper clad aluminum wire (CCA) is a conductor made by cladding an aluminum rod with copper strip and then drawing it into a composite — the surface is a ring of copper (10%–15% of the cross section), the core is aluminum, and at the same diameter it weighs about four tenths of a pure copper wire, with lower material cost as well. It belongs among bimetallic composite conductors and relies on the skin effect that makes high-frequency current travel in the surface layer: at radio frequencies the current flows almost entirely inside the copper layer and performance approaches pure copper; under direct current the high resistivity of the aluminum core exposes the weakness. The typical form is a single round wire, with stranded versions too, used mainly for coaxial cable inner conductors, leaky cable, loudspeaker voice coil wire and weight-saving windings. It is not cheap pure copper but an equivalent substitute for specific frequency bands and weight-sensitive cases — without that premise made clear, it is easily misused.

### 别名
CCA wire, copper aluminum composite wire, copper-clad aluminum wire

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Copper clad aluminum: a copper layer of 10%-15% of the cross section carries conduction and solderability, the aluminum core cuts about 60% of the weight — skin effect keeps RF performance near pure copper; high DC resistance and low strength rule out heavy windings and power lines"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Copper clad aluminum: copper skin, aluminum core</text><circle cx="120" cy="90" r="44" fill="var(--bg-soft)" stroke="var(--border)"/><circle cx="120" cy="90" r="15" fill="var(--brand)"/><text x="120" y="152" text-anchor="middle" font-size="12" fill="var(--text-3)">Cu layer 10%–15% · Al core</text><circle cx="280" cy="90" r="44" fill="var(--surface)" stroke="var(--border)"/><text x="280" y="80" text-anchor="middle" font-size="12" fill="var(--text-2)">RF current in the skin</text><text x="280" y="98" text-anchor="middle" font-size="12" fill="var(--text-3)">Skin depth below Cu layer</text><text x="280" y="112" text-anchor="middle" font-size="12" fill="var(--text-3)">→ RF close to pure copper</text><line x1="176" y1="90" x2="232" y2="90" stroke="var(--border)" stroke-width="1.5"/><rect x="14" y="168" width="372" height="24" rx="6" fill="var(--brand)"/><text x="200" y="184" text-anchor="middle" font-size="12" fill="var(--on-brand)">Coax inner conductor · voice coil wire · light-weight cases</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">DC resistance about 1.5× copper, low tensile — not for heavy power or strong windings</text></svg>
```

### 一句话
The copper layer handles the face (solderability, RF skin performance) and the aluminum core handles the substance (about 60% lighter at the same diameter, lower cost) — the economical answer that is equivalent to pure copper in RF and voice coil cases.

### 演示注解
Figure note: the left circle is the sandwich cross section of copper clad aluminum, the right circle explains why the skin effect brings high-frequency performance close to pure copper; the bottom line points out the weak spots in DC resistance and strength.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Cu layer</b><small>10%–15% of section</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="2"><b>Al core</b><small>Lighter, lower cost</small></div>
<div class="dk-arr">→</div>
<div class="dk-stage" data-ap="3"><b>Composite draw</b><small>Metallurgical Cu-Al bond</small></div>
</div>
```

1. Cu layer (10%–15% of the cross section)：provides solderability, a corrosion-resistant surface and the high-frequency skin conduction layer
2. Al core (85%–90% of the cross section)：carries the section, about 60% lighter at the same diameter and lower in material cost
3. Composite drawing (hot extrusion + multiple drawing passes)：the copper-aluminum interface forms an intermetallic bond layer and does not delaminate under repeated drawing

### 正文分点
#### The Skin Effect Is Its Theoretical Backing
High-frequency current concentrates in the surface layer of a conductor, and the higher the frequency the shallower the skin depth — a conclusion from the electromagnetic field equations, not a material property. In the band where RF cables work, the skin depth is often only tens of micrometers or less, smaller than the copper layer of CCA; so the current in practice all travels in the copper layer, the aluminum core barely takes part, and insertion loss and characteristic impedance both come close to pure copper wire of the same specification. That is the first principle behind CCA replacing pure copper in CATV coaxial cables and leaky cable inner conductors. Conversely, the lower the frequency the deeper the skin depth, the larger the share the aluminum core takes, and the more the performance looks like aluminum — so whether it can be used is a question of the working band first, and copper layer thickness second.

#### The True Colors Under Direct Current
Under direct current or at low frequency the current distributes evenly over the whole cross section, aluminum's resistivity is about 1.6 times that of copper, and the DC resistance of CCA at the same diameter is about 1.5 times that of pure copper wire (the smaller the copper share, the bigger the gap). That means more loss and higher temperature rise at the same current; for motor windings, transformer coils and power cables the cross section has to be enlarged, and the weight and volume advantage is eaten away. CCA tensile strength is also lower than pure copper, and the core breaks easily under repeated bending and vibration. In one line: high frequency behaves like copper, direct current like aluminum; signals and RF are fine, power transmission and heavy windings are not.

#### The Bond Layer Is the Process Gatekeeper
Copper and aluminum form brittle intermetallic compounds at high temperature, and the thicker the interface the more brittle it becomes; the cladding process has to find a window in temperature, deformation and time that lets the interface form a thin, continuous metallurgical bond without growing the compounds thick. Good CCA survives repeated bending, coiling and stripping without delaminating, with the copper layer and the aluminum core acting as one body; poor CCA lifts its copper layer after a few bends, and when soldering the copper layer peels off and exposes the aluminum core, so the joint fails at once. The split reputation of CCA among buyers comes down to this interface. Beyond copper share and DC resistance, acceptance should add a repeated bend or coiling test, which screens out batches with a poor process far better than looks and dimensions alone.

#### Copper Ratio and Grades
CCA is graded by the volume share of copper in the cross section, commonly in 10% and 15% classes, and sometimes stated as copper layer thickness: the thicker the copper the closer the high-frequency performance to pure copper, and the better the solderability and corrosion resistance, at a rising cost. The 10% class goes mostly to RF and voice coil wire with relaxed loss requirements, the 15% class to more loss-sensitive cases. In selection, distinguish copper share from copper layer thickness — the two convert at a given diameter but shares cannot be compared directly across different diameters. The copper layer must also be continuous, concentric and free of exposed aluminum, since a break point brings electrochemical corrosion and local overheating. Do not just ask how much copper a CCA has; ask which share basis, the minimum copper layer thickness and the bond strength acceptance method.

### 使用场景
**什么时候用**

- Inner conductors of coaxial and leaky cables (RF)
- Loudspeaker voice coil wire, car audio wiring and other light windings
- Weight-sensitive mobile cables — weighing about four tenths of copper at the same diameter, so harnesses and moving parts carry less

**什么时候不用**

- Motor main windings and transformers — DC resistance and strength fall short
- Power transmission and distribution grids — aluminum strand and ACSR have their own system
- Cases needing high tensile strength and repeated bending — copper clad steel or pure copper strand is steadier

### 容易混淆
- vs **cu-foil**：both are composite or thin forms of copper — foil spreads copper thin, CCA wraps copper thin; both do copper's job with the least copper.
- vs **t2-copper**：pure copper works everywhere but is heavy and costly; CCA defends only the high-frequency light cases — if pure copper works, use pure copper is the default, and CCA is the concession on cost and weight.
- vs **ccs-wire**：copper clad steel takes the strength route — a steel core has high tensile strength and poorer conductivity, for overhead lines, load-bearing members and semi-rigid inner conductors; copper clad aluminum takes the conduction route — an aluminum core conducts acceptably and is weak, for RF and voice coil wire. Holding the load and transmitting the signal are different jobs.

### 选择题
Why is CCA almost lossless in performance when replacing pure copper as a CATV coaxial cable inner conductor?
- A. CCA has the same conductivity as pure copper
- B. The skin depth at the transmission band is smaller than the copper layer thickness, so the current runs only in the surface copper — high-frequency impedance behavior matches pure copper wire almost exactly
- C. The aluminum core has lower resistivity
- D. The copper layer has no resistance

答案: B

解析: RF transmission loss is set by the skin layer, and the copper layer of CCA covers the skin depth of that band — performance near pure copper with much less weight and cost; switch to direct current and the account reverses at once.

### 接下来学什么
- [[t2-copper]] —— the all-round but heavy pure copper
- [[al-5052]] —— the lightweight aluminum comparison
- [[cu-foil]] —— another form of copper (foil)

### 来源
- Industry-general scope (as of 2026-10)
