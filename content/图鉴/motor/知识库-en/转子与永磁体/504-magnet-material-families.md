## 504. Magnet Material Families

- id: `magnet-material-families`
- 主题: `t5`

### 你可能会说

> What are the "magnets" in a motor actually made of? Why are some cheap and others absurdly expensive — how many material families are there?

### 是什么
A permanent magnet keeps its own field after being magnetized; engineering sorts them into three families: ferrite (cheap, weak field, temperature-stable), neodymium-iron-boron (strongest field, the automotive mainstream), and samarium-cobalt (excellent at high temperature, expensive and brittle) — choosing a family is choosing the ratio of field strength to temperature endurance. The three families are not good against bad but three bundles of cost: field strength costs money, heat resistance costs toughness, cheapness costs volume.

### 别名
Permanent magnet materials、Three magnet classes、Ferrite/NdFeB/SmCo、Magnet material classification

### 正文分点
#### What a permanent magnet is
When a piece of iron is "combed" by a strong field, the alignment of its countless microscopic domains — tiny regions pointing the same way — gets locked, and after the external field is removed it still carries a field of its own — that is a permanent magnet. How well and how strongly the lock holds is decided by microstructure; the next cards (remanence, coercivity, demag curve) complete that language.

#### Portraits of the three families
Ferrite: an iron-oxide ceramic with strontium or barium — a weak field (remanence around 0.4 T) but extremely cheap, oxidation-proof and temperature-stable; the workhorse of fridge magnets, small appliances and micro motors. NdFeB: an alloy of rare-earth neodymium with iron and boron — the strongest field (remanence 1.1–1.4 T) and highest volumetric density; the mainstream for automotive drives, servos and wind; needs plating against rust and grade selection against heat. SmCo: samarium with cobalt — the best high-temperature performer (some grades to around 250 ℃) with a small temperature coefficient; for aerospace, oil wells and defense; costly, brittle, hard to machine.

#### Why automotive picks NdFeB
For the same torque, NdFeB takes a fraction of ferrite's volume — under the hood every liter counts, and volumetric density outranks everything; although pricier, per newton-meter of torque the magnet volume cost still wins. Its heat weakness is patched by grade families (SH/UH) and thermal management (see [[magnet-grade-families|Magnet Grade Families]]).

#### How to enter this chain
One sentence to memorize: the family sets the "ceiling", the grade family sets the "heat", remanence and coercivity are the "two legs". Then read [[magnet-grade-families|Magnet Grade Families]] → [[remanence-and-coercivity|Remanence and Coercivity]] → [[demag-curve-working-point|Demagnetization Curve and Working Point]], each starting from a picture.

#### Key magnetic numbers: how to read a grade table
A magnet datasheet speaks in four quantities: remanence Br (T), coercivity Hcb and intrinsic coercivity Hcj (kA/m), and maximum energy product (BH)max (kJ/m³; the industry also uses MGOe, 1 MGOe ≈ 7.96 kJ/m³). Typical magnitudes: sintered NdFeB N35 has Br around 1.18–1.23 T and (BH)max around 267–291 kJ/m³ (33.5–36.5 MGOe), N42 around Br 1.29–1.33 T and (BH)max 318–342 kJ/m³, with an N-series maximum working temperature of typically 80 ℃; ferrite has Br around 0.38–0.44 T and (BH)max around 27–35 kJ/m³; Sm2Co17 has Br around 1.02–1.12 T and (BH)max around 207–239 kJ/m³, SmCo5 Br around 0.90–1.00 T and (BH)max around 159–191 kJ/m³ (all typical maker values, varying with maker and grade). The temperature coefficient αBr matters too: about -0.11 to -0.13 %/℃ for NdFeB, -0.03 to -0.04 %/℃ for Sm2Co17 and -0.05 to -0.07 %/℃ for SmCo5 (typical). These are measured per GB/T 3217-2013 Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties, and sample shape plus open/closed-circuit conditions affect the result — when supplier data will not reconcile, check the test conditions before doubting the material. Grade naming is standardized as well: GB/T 13560-2017 Sintered neodymium iron boron permanent magnets builds a grade from manufacturing feature, base name and magnetic characteristics, e.g. S-NdFeB-380/96 means a nominal (BH)max of 380 kJ/m³ and a minimum Hcj of 960 kA/m; commercial names such as N35 or 42SH are trade grades, so map them against the maker's datasheet.

#### The three families compared: volume and cost at one torque
For the same torque the magnet volume scales roughly inversely with (BH)max: 267–420 kJ/m³ for NdFeB against 27–35 kJ/m³ for ferrite is about eight to ten times (estimated from typical values), so NdFeB needs a fraction of ferrite's volume — automotive picks it to trade volume for cost. The price sits at both ends: temperature and money. NdFeB's Curie point is around 310–380 ℃ and Hcj falls fast above the grade's working temperature, so grade families and thermal management must cover it; ferrite has a Curie point around 450 ℃ and αBr around -0.2 %/℃ — a large coefficient on a small base, which actually makes hot margins easy to compute; SmCo has a Curie point around 700–800 ℃ and the smallest coefficient, at the cost of expensive cobalt and brittleness. Cost must be read per basis: ferrite is cheapest by weight, NdFeB is an order of magnitude dearer per unit energy product and moves with rare-earth prices, SmCo dearest (typical magnitudes, market-dependent). Choosing a family means cutting one corner of the volume–temperature–cost triangle first.

#### Processing and protection: why NdFeB rusts and SmCo chips
Sintered NdFeB is a powder-metallurgy compact with a neodymium-rich grain-boundary phase that oxidizes readily, so it must be plated (NiCuNi, epoxy, zinc-aluminium and so on); once the coating is breached, corrosion starts at the breach, the magnet powders and both magnetic performance and dimensions change. SmCo is also sintered and even more brittle, with bending strength typically in the 100–180 MPa range, so long and thin parts chip easily during clamping and pressing. Ferrite is a ceramic: brittle but cheap, high in resistivity (low eddy loss) and temperature-stable, and can be pressed into tiles or blocks. One protection item is often missed: the heat class of coatings, adhesives and slot insulation must be checked against the letter grades of GB/T 11021-2014 Electrical insulation — Thermal evaluation and designation (class H, for instance, corresponds to 180 ℃), and the magnet's working temperature must be read together with that whole chain of materials, not on its own.

#### Failure modes and field criteria
Coating failure and corrosion: rust spots, blistering and flaking on the magnet surface, and in severe cases reddish-brown powder visible in the air gap; the criterion is visual inspection plus salt-spray or damp-heat testing (per customer specification), accompanied by a falling back-EMF — an NdFeB magnet corroded to powder also puts debris in the gap with a rubbing risk. Thermal demagnetization: above the grade's working temperature Hcj drops fast and the loss becomes irreversible; symptoms are more current at the same torque, lower back-EMF and faster temperature rise; the criterion is open-circuit back-EMF clearly below the batch's ex-works value (the industry commonly screens at 5%, per maker specification), with discoloured magnet faces on teardown. Chipping and cracking: both sintered NdFeB and SmCo are brittle, and handling knocks or interference pressing can chip them; a common acceptance criterion is a chip larger than 10% of the magnet thickness or a through crack, which scraps the part (a typical criterion, per maker specification).

#### How to use the standard clauses
Three standards carry the selection stage: GB/T 13560-2017 governs the grade composition and magnetic property tiers of sintered NdFeB — reading it is how you know what each segment of S-NdFeB-xxx/xx says; GB/T 3217-2013 governs how Br, Hcb, Hcj and (BH)max are measured, the common yardstick when supplier data disagree; GB/T 11021-2014 governs the heat class of coatings and insulation, tying the magnet temperature to neighbouring materials. The individual ferrite and SmCo standards are beyond this card; for selection, supplier datasheets and customer specifications rule.

#### Common variants (typology)
Ferrite: strontium ferrite (SrO·6Fe2O3, the mainstream) and barium ferrite; dry pressing (cheap, lower density) and wet pressing (field-aligned, higher performance); isotropic and anisotropic (aligned). NdFeB: sintered (mainstream, high energy product) and bonded (better dimensional accuracy, lower magnetic performance); the N/H/SH/UH/EH grade families tiered by Hcj (expanded in [[magnet-grade-families|Magnet Grade Families]]); grain-boundary diffusion adds a little dysprosium or terbium to raise Hcj and save heavy rare earth. SmCo: SmCo5 (first generation, lower Br, high Hcj) and Sm2Co17 (second generation, higher Br and energy product, smaller temperature coefficient). Further back sits AlNiCo: excellent temperature stability and fair Br but very low Hcj, easily demagnetized and hard to recover — used in instruments and sensors, essentially absent from motor main circuits. However the variant, three things stay: Br sets the torque ceiling, Hcj sets demagnetization withstand, and the temperature coefficient sets the hot margin.

Boundary: this card gives only the map of the three families and how to read a datasheet; grade tiers belong to [[magnet-grade-families|Magnet Grade Families]], the physics of remanence and coercivity to [[remanence-and-coercivity|Remanence and Coercivity]], the energy-product arithmetic to [[energy-product-bhmax|Energy Product]], and heat and demagnetization to [[temperature-effects-on-magnets|Temperature Effects on Magnets]].

### 图解

```html
<svg viewBox="0 0 400 225" role="img" aria-label="Remanence bars for three magnet families (chart view): ferrite around 0.4 T is lowest, NdFeB 1.1 to 1.4 T highest, SmCo in between">
  <g font-size="13" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif">
    <line x1="40" y1="170" x2="360" y2="170" stroke="var(--gray-4)" stroke-width="1.6"/>
    <rect x="68" y="136" width="64" height="34" fill="var(--green)"/>
    <rect x="168" y="50" width="64" height="120" fill="var(--brand)"/>
    <rect x="268" y="84" width="64" height="86" fill="var(--orange)"/>
    <text x="100" y="128" font-size="12" text-anchor="middle" fill="var(--text-2)">0.4 T</text>
    <text x="200" y="42" font-size="12" text-anchor="middle" fill="var(--text-2)">1.1–1.4 T</text>
    <text x="300" y="76" font-size="12" text-anchor="middle" fill="var(--text-2)">mid-high</text>
    <text x="100" y="190" font-size="13" text-anchor="middle" fill="var(--text-2)">Ferrite</text>
    <text x="200" y="190" font-size="13" text-anchor="middle" fill="var(--text-2)">NdFeB</text>
    <text x="300" y="190" font-size="13" text-anchor="middle" fill="var(--text-2)">SmCo</text>
    <line x1="100" y1="178" x2="100" y2="171" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="200" y1="178" x2="200" y2="171" stroke="var(--gray-4)" stroke-width="1"/>
    <line x1="300" y1="178" x2="300" y2="171" stroke="var(--gray-4)" stroke-width="1"/>
  </g>
</svg>
```

### 一句话
Remanence bars: NdFeB highest, ferrite lowest, SmCo in between.

### 演示注解

Figure note: chart view — remanence of three magnet families compared.

### 使用场景
**什么时候用**
- Starting a magnet-material choice by drawing the family boundary first
- Explaining "why this black block" to non-specialist colleagues
- Comparing magnet differences across appliances, vehicles and aerospace

**什么时候不用**
- NdFeB is fixed and you need a grade — the grade-families card
- Working points and demag margin — the demag-curve card
- Magnet manufacturing and magnetizing — the materials topic

### 主线位置
当前: 3
标题: 拆解部件
说明: First card of the magnet physics chain: families, then grades, then physical quantities

1. Grasp permanence —— locked domains keep a field without power
2. Name the families —— ferrite cheap, NdFeB strongest, SmCo heat-proof
3. Keep the logic —— density first → automotive takes NdFeB
4. Follow the chain —— grades, then remanence/coercivity, then the curve

### 容易混淆
- vs **Electromagnet/winding**：a winding has a field only while powered; a permanent magnet keeps its field unpowered — different excitation.
- vs **Hard and soft magnetic**：silicon steel is soft magnetic (easy to magnetize and demagnetize, for conduction); magnets are hard (locked in, for supply) — one word apart, opposite jobs.
- vs **Grades (N35 and so on)**：family is "which alloy", grade is "performance and heat tiers within that alloy" — family first, grade second.

### 选择题
A low-cost fan motor is volume-insensitive and demands maintenance-free long life. The most economical magnet choice?
- A. High-grade NdFeB
- B. SmCo
- C. Ferrite
- D. AlNiCo
答案: C
解析: With volume off the table, ferrite's rock-bottom cost and temperature stability win; NdFeB and SmCo premiums pay off only when density or heat rules.

### 接下来学什么
- [[magnet-grade-families]] —— the grade tiers by heat within one family
- [[remanence-and-coercivity]] —— the two basic quantities describing strength

### 来源
- 《现代永磁电机理论与设计》Modern Permanent Magnet Machines: Theory and Design, 1st ed. (1997; 2016 reprint), Ch. 2 "Performance and Selection of Permanent-Magnet Materials": Tang Renyuan et al., China Machine Press, ISBN 978-7-111-52537-0
- 《电磁学》Electromagnetics, 4th ed., Ch. 6 "Magnetic Media": Zhao Kaihua and Chen Ximou, Higher Education Press, 2018, ISBN 978-7-04-049971-1
- GB/T 13560-2017《烧结钕铁硼永磁材料》Sintered neodymium iron boron permanent magnets: Standardization Administration of China, 2017 (grade composition and magnetic property tiers)
- GB/T 3217-2013《永磁（硬磁）材料 磁性试验方法》Permanent magnet (magnetically hard) materials — Methods of measurement of magnetic properties: Standardization Administration of China, 2013 (measurement basis for Br, Hcb, Hcj and (BH)max)
- GB/T 11021-2014《电气绝缘 耐热性和表示方法》Electrical insulation — Thermal evaluation and designation: Standardization Administration of China, 2014 (heat classes of coatings and insulation systems)
