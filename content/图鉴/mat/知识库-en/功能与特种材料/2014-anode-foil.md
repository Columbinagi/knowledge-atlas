## 2014. Capacitor Anode Aluminum Foil

- id: `anode-foil`
- 主题: `t7`

### 是什么
Capacitor anode aluminium foil is the capacitor aluminium foil that has been etched for surface expansion and formed —— turning one square centimetre into hundreds of square centimetres of dielectric carrier, for the capacitance and the withstand voltage of the capacitor both live on this foil. An aluminium electrolytic capacitor is a foil-type structure: anode foil, electrolytic paper and cathode foil are wound into a core and soaked in electrolyte, and the aluminium oxide film on the anode foil surface is the dielectric. The difference from ordinary aluminium foil lies in two processes —— first etch the surface, eating the smooth surface into tunnel pits and enlarging the specific surface dozens to hundreds of times; then form the film, anodizing a dense aluminium oxide. It is therefore a functional material that is three in one: aluminium body plus porous structure plus dielectric film —— capacitance looks at the expansion ratio, withstand voltage at the film thickness.

### 别名
Etched foil, formed foil, capacitor aluminium foil (anode)

### 图解

```html
<svg viewBox="0 0 400 225" role="img" style="width:100%;max-width:420px;height:auto" aria-label="Capacitor aluminium foil system overview (general)"><text x="200" y="18" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-2)">Anode foil: the dielectric carrier</text><rect x="60" y="40" width="280" height="60" rx="6" fill="var(--bg-soft)" stroke="var(--border)"/><text x="200" y="75" text-anchor="middle" font-size="12" fill="var(--text-2)">Etching —— hundreds of times the surface</text><rect x="14" y="120" width="372" height="24" rx="6" fill="var(--surface)" stroke="var(--border)"/><text x="200" y="137" text-anchor="middle" font-size="12" fill="var(--text-2)">Forming —— film grows linearly with volts</text><rect x="14" y="160" width="372" height="22" rx="6" fill="var(--brand)"/><text x="200" y="175" text-anchor="middle" font-size="12" fill="var(--on-brand)">Etching gives capacitance · forming gives voltage</text><text x="200" y="212" text-anchor="middle" font-size="12" fill="var(--text-3)">Anode films, cathode conducts, wound as a core</text></svg>
```

### 一句话
The dielectric carrier of a capacitor, etched for expansion and formed into film, with capacitance and withstand voltage all on the foil

### 演示注解
Figure note: etching —— the specific surface enlarged hundreds of times.

### 正文分点

#### Etching: the first lever of capacitance
High-purity aluminium foil is etched in a chloride system with an applied current, tunnel pits driving vertically into the foil body along the cube texture —— the specific surface grows dozens to hundreds of times, and capacitance is proportional to the expansion ratio. The etching process (direct or alternating current, pore diameter and pore density) is the first watershed of anode foil technology. Tunnel pits must be straight, dense and not collapsing: the straighter and deeper the pits, the more dielectric area fits per unit area; but the harder the etching, the lower the mechanical strength of the foil and the more easily it breaks in winding. Etching therefore finds a window between specific capacitance and strength, controlled jointly by aluminium purity, texture and electrolyte formulation.

#### Forming: the definer of withstand voltage
After etching the foil is anodized in a boric acid or ammonium adipate electrolyte under applied voltage, growing a dense aluminium oxide dielectric film on the surface —— film thickness grows nearly linearly with forming voltage (about one point four nanometres per volt), and the working voltage is defined by the forming voltage; the higher the forming voltage, the thicker the film and the higher the withstand voltage. The film grows layer by layer according to the electrolyte and the voltage, and its density and breakdown strength depend on the electrolyte system and the forming curve. Thicker is not better: as film thickness rises the capacitance per unit area falls inversely —— which is the root of the lower specific capacitance of high-voltage foil. After forming there is still heat treatment and re-forming to patch defects, and a film that takes moisture hydrates and degrades.

#### Capacitance grading and anode-cathode pairing
Low-voltage foil has fine dense pits and high specific capacitance (small volume, large capacitance); high-voltage foil has a thick film and coarse sparse pits (high withstand voltage) —— supplied by voltage grade; the cathode foil on the other side is only etched without a thick film (conduction is its job), and anode film plus cathode conduction are paired into a capacitor core. Specific capacitance is usually measured in microfarads per square centimetre, and low-voltage foil can be an order of magnitude above high-voltage foil (indicative, varying by specification). When selecting, anode and cathode are paired by working voltage and capacitance: the anode sets the withstand voltage and the capacitance ceiling, the cathode leads the current out and must have low contact resistance; electrolytic paper soaked in electrolyte sits in between, and only the three wound into a core make one capacitor.

#### Reading the spec and usage cautions
Selecting anode foil mainly looks at three things: working voltage, capacitance and volume, and life requirement. Working voltage sets the forming voltage grade (with margin left), capacitance and volume demand set the specific capacitance grade, and life requirement sets the control level of purity and film quality —— the electrolyte slowly attacks the dielectric film, and foil purity and forming quality directly affect life. Purchasing specifications usually state forming voltage, specific capacitance, thickness and width, and provide leakage current, withstand voltage and appearance data per lot. On the user side: too much winding tension bruises the pit structure, the formed film at the lead weld is destroyed and needs re-forming to repair, and the exact process follows the capacitor maker's documents.

### 使用场景
**什么时候用**

- Aluminium electrolytic capacitors —— the workhorse filter element of power supplies, inverters and energy storage
- Medium and high voltage capacitors —— the device family where forming voltage sets the working voltage
- Pulse energy storage such as flash lamps and audio crossovers —— the electrolytic route for large capacitance in small volume

**什么时候不用**

- Film and ceramic capacitors —— completely different dielectric systems that use no anode foil
- High-frequency, large-capacitance occasions —— the frequency behaviour and life boundary of aluminium electrolytics must be assessed
- Occasions needing non-polarity or high ripple tolerance —— an aluminium electrolytic is polar and fails when reversed

### 容易混淆
- vs **battery-al-foil**：Battery aluminium foil is rolled thin and surface-roughened with carbon to be a current collector (the carrier plate of the active material), while anode foil is etched for expansion and formed into the dielectric body itself (the energy storage carrier of the capacitor element) —— both are electronic aluminium foil, one is the road and the other is the film.
- vs **li-cu-foil**：Lithium battery copper foil is an anode current collector (conducting, storing nothing), anode foil is the capacitor element itself (the oxide film is the dielectric) —— as device roles, one is a wire and the other a capacitor core.
- vs **al-1050**：1050 commercial pure aluminium is raw material —— rolled into high-purity aluminium foil, guaranteeing only composition and surface; anode foil is a deeply processed functional part —— the same coil of base material, etched for expansion and formed, becomes a capacitor carrier with a dielectric film, and what is sold is specific capacitance and withstand voltage rather than aluminium itself.

### 选择题
Why must anode foil be etched for expansion before forming, and what does each step decide?
- A. Forming is only for a good-looking surface
- B. Forming is to make welding easier
- C. Etching for expansion sets the capacitance ceiling (specific surface), and forming grows the aluminium oxide dielectric film that sets the withstand voltage —— each step governs one core metric, and neither can be dropped
- D. Etching is to reduce weight

答案: C

解析: Etching for expansion eats tunnel pits into the foil and enlarges the specific surface dozens to hundreds of times —— it sets the capacitance ceiling; forming grows a dense oxide film under applied voltage, with film thickness rising linearly with voltage —— it sets the withstand voltage grade. Expansion gives capacitance, forming gives withstand voltage, each governing one core metric.

### 接下来学什么
- [[battery-al-foil]] —— the rolled route comparison —— cathode collector battery aluminium foil
- [[li-cu-foil]] —— the current collector comparison —— ultra-thin lithium battery copper foil

### 来源
- Industry consensus (as of 2026-11)
