## 466. Aluminum-Lithium Alloy 2195

- id: `al-li`
- 主题: `t1`
- 分类: `c4`

### 是什么
2195 is an Al-Cu-Li (aluminum-copper-lithium) aerospace aluminum alloy whose nominal composition is roughly an aluminum base with about 4% copper, about 1% lithium, a little magnesium and silver and a trace of zirconium; it is a weldable, age-hardenable high-strength Al-Li alloy. Its selling point is written on the elemental ledger: lithium is the lightest metal, and each 1% addition cuts density by about 3% and raises Young's modulus by about 6%, so one structure can be both lighter and stiffer; copper and magnesium carry the age hardening, silver promotes precipitation and improves the strength-toughness balance, and zirconium pins grain boundaries as fine dispersoids to suppress grain coarsening in the weld heat-affected zone. It sits at the end of the aluminum weight-saving chain —— lighter than 2219 and weldable unlike 7075 —— and has therefore become the workhorse material for the cryogenic tanks of large launch vehicles, and is also used in aerospace forgings and thick-plate structures. Delivery is mainly thick plate and forging stock, mostly in the solution treated plus cold worked plus artificially aged (T8 type) condition.

### 别名
2195, aluminum-lithium alloy, Al-Li aerospace alloy

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="2195 aluminum-lithium alloy schematic: weight reduction limit for space tanks"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">2195: aluminum's weight limit</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">1% Li: 3% lighter, 6% stiffer</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Rocket fuel tank material</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Cu-Mg-Ag offset Li brittleness</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">2195 Al-Li alloy: space tank weight limit</text></svg>
```

### 一句话
Lithium: 3% less weight, 6% more modulus —— the weight-saving limit of aluminum for rocket tanks.

### 演示注解
Figure note: 1% Li gives 3% less weight and 6% more modulus.

### 组成结构
```html
<div class="dk-flow" style="max-width:560px">
<div class="dk-stage" data-ap="1"><b>Li</b><small>Li about 1%</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="2"><b>Cu</b><small>Cu 4%</small></div><div class="dk-arr">→</div><div class="dk-stage" data-ap="3"><b>Zr</b><small>Zr refines</small></div>
</div>
```

1. Li：About 1% —— the core element for 3% less weight and 6% more modulus
2. Cu：About 4% —— the main aging strengthener, holding up matrix strength
3. Zr：Trace zirconium —— pins grain boundaries, resists coarse grains in the weld zone

### 正文分点
#### The Double Magic of Lithium
Lithium has a density of about 0.53 g/cm³ and is the lightest metallic element; dissolved into aluminum it adds almost no weight yet props the lattice stiffer: lithium atoms are close in size to aluminum atoms, and in solid solution they raise the bonding strength, so Young's modulus moves up. The engineering rule of thumb is that each 1% of lithium cuts density by about 3% and raises modulus by about 6% —— for a rocket that is a double gain: the structure gets lighter, so payload efficiency rises; the stiffness gets higher, so the tank wall resists buckling better and wall thickness can be trimmed further. Aluminum-lithium alloys were expected to do great things in the 80s of the 20th century, but early grades had poor toughness, strong anisotropy and bad weldability, and they ebbed for a while; the 2195 generation only truly landed in aerospace after the copper, magnesium and silver ratios and the zirconium grain control covered those weaknesses.

#### Balancing Many Elements
The hard part with Al-Li alloys is that the more lithium you add, the lighter it gets and the more brittle. Lithium has limited solubility in aluminum, and excess lithium precipitates coarse δ′ (Al3Li) particles; dislocations shear through them and soften the alloy locally, deformation concentrates in narrow bands, and macroscopically you get brittleness and low ductility. The 2195 recipe is a balancing act: about 4% copper forms strengthening phases such as T1 (Al2CuLi) together with lithium, and the T1 platelets are an efficient strengthening source; about 0.4% magnesium raises solubility and strength; a trace of silver lowers the nucleation barrier of T1 and makes precipitation more uniform; zirconium forms Al3Zr dispersoids that pin the grain boundaries. The result is a combination of high strength, age hardenability and acceptable toughness. The composition window is narrow, and a small heat-to-heat difference shifts properties and anisotropy, so metallurgical control of aerospace Al-Li is far stricter than for ordinary aluminum alloys.

#### The Boost from Friction Stir Welding
Al-Li alloys suffer badly with fusion welding: lithium burns off at high temperature, welds tend to show porosity and hot cracks, and grain coarsening in the heat-affected zone drops strength sharply. Friction stir welding (FSW) stirs the metal into a plastic state with a rotating tool and consolidates it without melting and without filler wire; the heat input is low, there is no porosity, and the weld is fine recrystallized grains, so joint efficiency comes out high —— commonly more than seven-tenths of the parent metal (per procedure qualification). That is also why the zirconium in 2195 matters: Al3Zr particles pin grain boundaries during the weld thermal cycle and suppress coarsening in the heat-affected zone, so the FSW joint does not become the weak link of the whole tank. The longitudinal and circumferential seams of the barrel sections and the transition to the tank dome can therefore be built as FSW production without overall post-weld solution treatment and aging —— that is the process foundation that lets a reusable tank be built and inspected again and again.

#### Cryogenic Service and Tank Structure
A rocket tank holds liquid oxygen (about -183°C) and liquid hydrogen (about -253°C), and the material must neither fracture brittlely nor lose strength and toughness at deep cryogenic temperature. Al-Li alloys gain strength at low temperature without toughness collapsing, and the cryogenic fracture toughness of 2195 is enough to carry the tank's pressurization cycles and flight loads, which is the precondition for using it in a cryogenic tank. Structurally the tank is a thin-walled, stiffened pressure shell: internal pressure acts together with axial compression, so panel buckling, circumferential seam strength and stress concentration in the dome transition zone are the key issues; the high modulus of 2195 makes panels better at resisting buckling and still stable after thinning. Anisotropy is an account the design must include: thick plate has different properties along the longitudinal, transverse and short-transverse directions, allowable values must be taken from the weakest orientation, and forming and welding change local properties again. Cryogenic properties and joint efficiency must be checked together.

### 使用场景
**什么时候用**

- Rocket cryogenic fuel tanks
- Aerospace structural forgings and thick plate
- Weight-sensitive aircraft structures
Tank barrel sections and domes of reusable launch vehicles (FSW joined, verified to cyclic loads)
Large load-bearing panels and forged rings that need high modulus and low density

**什么时候不用**

- Ordinary industrial structures —— cost-effectiveness is not in its favor
Structures serving long-term above about 150°C —— aluminum alloys have limited heat resistance; switch to titanium or steel by temperature
Production lines without FSW and heat-treat capability —— the process threshold is high and conventional 2219 is steadier

### 容易混淆
- vs **al-2219**：2219 is the conventional tank aluminum (mature process), while 2195 saves 5%+ of weight with higher stiffness —— "mature and steady" versus "the lightweight limit".
- vs **al-7075**：7075 is stronger but has a high welding scrap rate, while 2195 is mature in friction stir welding —— "unweldable high strength" versus "weldable light strength".
- vs **al-5083**：5083 Al-Mg alloy welds well and costs little, but its strength is only about half that of 2195 and its modulus is lower —— the two routes for cryogenic tank selection: "mature and low cost" versus "the lightweight limit".

### 选择题
Why is lithium aluminum's weight-saving magic?
- A. 2195 is pure aluminum plus lithium
- B. Lithium makes aluminum harder, not lighter
- C. 2195 is a multi-element Al-Cu-Li alloy —— lithium saves weight while copper, magnesium and silver keep toughness and weldability
- D. 2195 cannot be used at cryogenic temperature

答案: C

解析: Lithium is the lightest metallic element (density 0.53) —— each 1% in solid solution saves about 3% of weight and also raises Young's modulus by 6%: less weight and more stiffness in one move.

### 接下来学什么
- [[al-2219]] —— 2219 comparison
- [[al-7075]] —— 7075 comparison

### 来源
- Industry consensus (as of 2026-11)
