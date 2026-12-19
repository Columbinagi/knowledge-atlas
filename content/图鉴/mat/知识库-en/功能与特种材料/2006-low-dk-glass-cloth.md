## 2006. Low-Dk Glass Fabric

- id: `low-dk-glass-cloth`
- 主题: `t7`

### 是什么
Low-Dk electronic glass fabric is the low Dk, low Df reinforcing glass textile formulated for high-speed digital circuit copper clad laminate. Copper clad laminate is pressed from resin, glass fabric and copper foil, and the glass cloth takes about half the board volume; a considerable part of the electromagnetic field of the signal lines falls in the glass and the resin, so the dielectric properties of the glass are written directly into the Dk and Df of the whole board. The higher the signal frequency, the more sensitive dielectric loss and propagation delay become; traditional E glass fabric has Dk about 6, far from low-loss resin, and the propagation speed in the glass zone and in the resin zone disagree, which brings skew. Low-Dk glass fabric presses Dk to around 4.5 by composition adjustment while keeping low CTE and weavability, and is the skeleton material of AI server high-speed boards.

### 别名
Low-Dk glass cloth, high-speed CCL glass fabric, low-permittivity glass fabric

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Low-Dk electronic glass fabric: composition tuning and dielectric metrics"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Low-Dk glass fabric: the signal track</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">More SiO2 · fewer polar oxides</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Dk 6 down to 4.5 · Df falls too</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">AI server CCL reinforcement</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Glass and resin must both pass spec</text></svg>
```

### 一句话
Low Dk, low Df glass fabric, the reinforcing skeleton of AI server high-speed copper clad laminate.

### 演示注解
Figure note: higher SiO2, lower polar oxides.

### 正文分点

#### Why Dk and Df are the bottleneck
Dk is the dielectric constant and sets how fast a signal propagates in the medium: the larger Dk is, the longer the delay per unit length, and the timing margin of a high-speed link is eaten away. Df is the loss factor and sets how much signal energy the medium absorbs: the higher the frequency, the larger the attenuation caused by the same Df, especially visible on long links and high layer-count boards. Glass fabric takes about half the volume of a copper clad laminate, a considerable part of the signal line's electric field falls on the glass fiber, and the Dk and Df of the glass enter the whole-board metrics by weighting. When a high-speed board is upgraded, the glass fabric is therefore the first variable to move, not an auxiliary material remembered at the end.

#### The chemistry of glass composition
Traditional E glass contains more polar oxides of calcium, boron and aluminium, and its dielectric constant is on the high side. The low-Dk glass idea is to raise the silicon dioxide share and press down the polar oxide content, so that the glass network is emptier and the polarization weaker, and Dk falls from about 6 to around 4.5 with Df coming down together. Changing the composition is not as simple as changing a recipe table: glass with high silicon dioxide and little alkaline earth metal melts at a higher temperature and has greater viscosity, and both drawing and weaving are more demanding; composition design compromises among dielectric properties, meltability and cost. Several commercial low-Dk glass systems already exist in the industry, and the exact grades and metrics follow the supplier's documents.

#### CTE and reliability
A copper clad laminate has to pass reflow soldering, the temperature rushing from room temperature to two hundred-odd degrees and back down, and the copper, the resin and the glass fabric have different coefficients of thermal expansion, so the board warps and the copper in the holes is pulled apart. The low CTE of glass fabric is the skeleton that holds the whole board's expansion: the higher the glass share and the lower the CTE, the better the dimensional stability. A low-Dk formula must press down the polar oxides while keeping CTE from rising and heat resistance from falling, which is the hard part of formula design —— dielectric and reliability are judged together, and looking at the Dk number alone easily picks wrong. High layer-count boards also look at the thickness uniformity and impregnation of the glass fabric; resin that does not soak through leaves voids.

#### Working with the resin
The whole-board Dk is a weighted result of glass, resin and copper foil; however low the glass cloth is, a high-loss resin wastes it. High-speed boards usually pair with low-loss systems such as hydrocarbon resin and modified polyphenylene ether (PPE/PPO); the resin's Dk is around 3 and the glass Dk around 4.5, and only when the two are close can the whole-board Dk be held at the target band; if glass Dk 6 and resin Dk 3, the propagation speed differs widely between the glass zone and the resin zone, and the signal produces skew and reflection at the interfaces. Conversely, however low-loss the resin, it cannot make up for the dielectric shortfall of the glass cloth, and the whole-board metric is always dragged down by the weaker side. Glass and resin must be evaluated as a pair: first fix the target whole-board Dk and Df, then work backwards to the metrics of each side.

#### Weaving and specifications
Electronic glass fabric is classed by thickness and gram weight into thin cloth and thick cloth, and by weave into plain weave and twill; twill is softer and impregnates well, plain weave is dimensionally stable. The filament diameter and twist of the yarn affect the smoothness of the cloth surface and resin wetting; heavy twist and much fuzz make dielectric consistency worse. Spread cloth flattens the yarn and opens the fibers apart, reducing the resin-rich zones at the warp and weft crossings and pressing down the Dk fluctuation caused by the weave effect —— high-speed boards are especially sensitive to this. Specification selection interlocks with the resin system, the target dielectric thickness and the impedance design; surface stains, broken filaments and wrinkles are inspected against the appearance standard, and the exact grades follow the supplier's specification sheet.

### 使用场景
**什么时候用**

- High-speed digital copper clad laminate of AI servers and switches
- The reinforcement of millimeter-wave and high-frequency RF laminates
- Low CTE package substrates (with expansion matching in view)
- High-speed optical modules and switch backplanes —— long links, high rates, dielectric loss eats the margin directly
- High layer-count thin boards and HDI —— many layers, thin dielectric, glass cloth consistency more critical
**什么时候不用**

- Ordinary low-speed consumer laminates (E glass fabric suffices; a low-Dk recipe is an unnecessary premium)
- Structural load-bearing occasions (electronic-grade fabric is designed by dielectric and surface, and carries no structural load)
- Changing only the glass cloth without a matching low-loss resin —— whole-board Dk and Df are set by the weighting of glass and resin, and a one-sided upgrade misses the target

### 容易混淆
- vs **fr4**：FR-4 copper clad laminate (1768) is about the composite of resin and glass fiber as a whole, while this card is about the upgraded grade of its glass reinforcement —— traditional E glass fabric has high Dk, and high-speed boards must switch to a low-Dk glass recipe.
- vs **quartz-fiber**：Quartz fiber (1448) is pure SiO2 fiber with the lowest Dk but a high cost, mostly used in high-end RF boards; low-Dk glass fabric approaches its performance with a modified recipe while holding cost —— the realistic choice for volume high-speed boards.
- vs **E glass fabric**：E glass is the glass system of general electronic cloth with Dk about 6; low-Dk glass fabric is a generation with the glass recipe changed inside the same weaving system, pressing Dk to around 4.5 —— similar in appearance, different dielectric grade, and purchasing must go by grade and dielectric report.

### 选择题
Why must high-speed copper clad laminate replace traditional E glass fabric?
- A. E glass fabric is not strong enough and breaks easily
- B. E glass fabric does not resist high temperature and deforms during soldering
- C. E glass Dk is on the high side, the signal propagation speed in the glass zone and the resin zone disagree, bringing skew and loss —— low-Dk glass presses the difference between the two zones smaller
- D. E glass fabric is too heavy and hurts machine weight reduction

答案: C

解析: E glass Dk is about 6, a wide gap from low-loss resin (about 3), so the signal propagation speed in the glass fiber zone and the resin zone disagree and skew and loss rise; low-Dk glass presses Dk to around 4.5, narrowing the difference between the two zones and reaching whole-board spec together with low-loss resin.

### 接下来学什么
- [[fr4]] —— whole-board comparison —— the composite of resin and glass fiber
- [[quartz-fiber]] —— the pure SiO2 high-end line —— quartz fiber

### 来源
- Industry consensus (as of 2026-11)
